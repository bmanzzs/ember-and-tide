import type { PlayerInput, PlayerRole, SimEvent, UpgradeId } from '../types';
import type { NetSnapshot } from '../sim/simulation';

export type NetRole = 'offline' | 'host' | 'guest';

export type NetPacket =
  | { t: 'hello'; name: string; role: PlayerRole }
  | { t: 'start'; hostRole: PlayerRole; zoneIndex: number }
  | { t: 'input'; inp: PlayerInput }
  | { t: 'snap'; snap: NetSnapshot }
  | { t: 'events'; events: SimEvent[] }
  | { t: 'upgrade'; id: UpgradeId }
  | { t: 'role_swap'; hostRole: PlayerRole }
  | { t: 'ping'; ts: number }
  | { t: 'pong'; ts: number };

const ICE_SERVERS: RTCIceServer[] = [
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] },
];

const MQTT_BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];

const ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateRoomCode(): string {
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += ROOM_CHARS[Math.floor(Math.random() * ROOM_CHARS.length)];
  }
  return out;
}

/**
 * Pure-JS lightweight authenticated stream cipher + MAC derived from the Room Code.
 * Works identically across https://, http://localhost, AND file:// (unlike crypto.subtle!).
 */
function fnv32(str: string, seed = 2166136261): number {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function keystreamByte(keySeed: number, nonce: number, idx: number): number {
  let x = (keySeed ^ Math.imul(nonce + 1, 2654435761) ^ Math.imul(idx + 17, 2246822519)) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 3266489917) >>> 0;
  x ^= x >>> 16;
  return x & 255;
}

const enc8 = new TextEncoder();
const dec8 = new TextDecoder();

function sealMessage(roomCode: string, payloadObj: unknown): Uint8Array {
  const plain = enc8.encode(JSON.stringify(payloadObj));
  const keySeed = fnv32('ET-ROOM-V1:' + roomCode);
  const nonce = (Math.random() * 0xffffffff) >>> 0;
  const out = new Uint8Array(8 + plain.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, nonce, false);

  let mac = keySeed ^ nonce;
  for (let i = 0; i < plain.length; i++) {
    const c = plain[i] ^ keystreamByte(keySeed, nonce, i);
    out[8 + i] = c;
    mac = Math.imul(mac ^ c, 16777619) >>> 0;
  }
  dv.setUint32(4, mac, false);
  return out;
}

function openMessage(roomCode: string, bytes: Uint8Array): unknown | null {
  if (bytes.length < 9) return null;
  const keySeed = fnv32('ET-ROOM-V1:' + roomCode);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const nonce = dv.getUint32(0, false);
  const expectedMac = dv.getUint32(4, false);

  let mac = keySeed ^ nonce;
  const plain = new Uint8Array(bytes.length - 8);
  for (let i = 0; i < plain.length; i++) {
    const c = bytes[8 + i];
    mac = Math.imul(mac ^ c, 16777619) >>> 0;
    plain[i] = c ^ keystreamByte(keySeed, nonce, i);
  }
  if (mac !== expectedMac) return null;
  try {
    return JSON.parse(dec8.decode(plain));
  } catch {
    return null;
  }
}

function toBase64(u8: Uint8Array): string {
  let s = '';
  for (let i = 0; i < u8.length; i += 4096) {
    s += String.fromCharCode(...u8.subarray(i, i + 4096));
  }
  return btoa(s);
}

function fromBase64(b64: string): Uint8Array {
  const bin = atob(b64);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8;
}

/**
 * Minimal MQTT 3.1.1 over WebSocket client for zero-backend cross-country signaling + relay fallback
 */
class MiniMqtt {
  private ws: WebSocket | null = null;
  private buf = new Uint8Array(0);
  private pingTimer: number | null = null;
  private closed = false;
  public ready = false;

  constructor(
    private url: string,
    private subTopic: string,
    private onPayload: (bytes: Uint8Array) => void,
    private onReady: () => void,
  ) {
    this.connect();
  }

  private connect(): void {
    if (this.closed) return;
    try {
      this.ws = new WebSocket(this.url, 'mqtt');
      this.ws.binaryType = 'arraybuffer';
    } catch {
      return;
    }
    this.ws.onopen = () => {
      const cid = enc8.encode('et' + Math.random().toString(36).slice(2, 10));
      this.sendRaw(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 50, 0, cid.length, ...cid]);
    };
    this.ws.onmessage = (e) => this.feed(new Uint8Array(e.data as ArrayBuffer));
    this.ws.onclose = () => {
      this.ready = false;
      if (this.pingTimer !== null) clearInterval(this.pingTimer);
      if (!this.closed) setTimeout(() => this.connect(), 4500);
    };
    this.ws.onerror = () => {};
  }

  private sendRaw(header: number, body: number[] | Uint8Array): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const b = body instanceof Uint8Array ? body : Uint8Array.from(body);
    const lenBytes: number[] = [];
    let n = b.length;
    do {
      let d = n & 127;
      n >>= 7;
      if (n) d |= 128;
      lenBytes.push(d);
    } while (n);
    const pkt = new Uint8Array(1 + lenBytes.length + b.length);
    pkt[0] = header;
    pkt.set(lenBytes, 1);
    pkt.set(b, 1 + lenBytes.length);
    this.ws.send(pkt);
  }

  private feed(chunk: Uint8Array): void {
    const merged = new Uint8Array(this.buf.length + chunk.length);
    merged.set(this.buf);
    merged.set(chunk, this.buf.length);
    let p = 0;
    while (merged.length - p >= 2) {
      let n = 0;
      let shift = 0;
      let q = p + 1;
      let ok = false;
      while (q < merged.length && shift < 28) {
        const c = merged[q++];
        n |= (c & 127) << shift;
        shift += 7;
        if (!(c & 128)) {
          ok = true;
          break;
        }
      }
      if (!ok || merged.length - q < n) break;
      const ty = merged[p] >> 4;
      const body = merged.subarray(q, q + n);
      p = q + n;
      if (ty === 2) {
        // CONNACK -> subscribe
        const t = enc8.encode(this.subTopic);
        this.sendRaw(0x82, [0, 1, t.length >> 8, t.length & 255, ...t, 0]);
        this.pingTimer = window.setInterval(() => this.sendRaw(0xc0, []), 22000);
      } else if (ty === 9) {
        this.ready = true;
        this.onReady();
      } else if (ty === 3) {
        const tl = (body[0] << 8) | body[1];
        this.onPayload(body.slice(2 + tl));
      }
    }
    this.buf = merged.slice(p);
  }

  public publish(topic: string, data: Uint8Array): void {
    if (!this.ready) return;
    const t = enc8.encode(topic);
    const body = new Uint8Array(2 + t.length + data.length);
    body[0] = t.length >> 8;
    body[1] = t.length & 255;
    body.set(t, 2);
    body.set(data, 2 + t.length);
    this.sendRaw(0x30, body);
  }

  public close(): void {
    this.closed = true;
    this.ready = false;
    if (this.pingTimer !== null) clearInterval(this.pingTimer);
    try {
      this.ws?.close();
    } catch {}
  }
}

export interface CoopNetCallbacks {
  onStatus: (status: string, connected: boolean, transport: string) => void;
  onPacket: (pkt: NetPacket) => void;
  onPeerLost: () => void;
}

/**
 * Zero-Backend Online Co-op Transport:
 * 1. Same-PC BroadcastChannel (0ms for local testing / 2 tabs)
 * 2. Cross-Country Direct WebRTC DataChannel (signaled via encrypted MQTT WSS + PeerJS WSS)
 * 3. Automatic Encrypted MQTT Relay fallback if NAT/Firewall blocks direct P2P!
 */
export class CoopNetwork {
  public role: NetRole = 'offline';
  public roomCode = '';
  public connected = false;
  public transport = 'offline';
  public pingMs = 0;

  private bc: BroadcastChannel | null = null;
  private mqtts: MiniMqtt[] = [];
  private peerWs: WebSocket | null = null;
  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private useRelay = false;
  private myId = 'u' + Math.random().toString(36).slice(2, 9);
  private topicBase = '';
  private seenIds = new Set<string>();
  private beatTimer: number | null = null;
  private startedAt = 0;
  private lastRecvAt = 0;

  constructor(private cb: CoopNetCallbacks) {}

  public host(code?: string): string {
    this.disconnect();
    this.role = 'host';
    this.roomCode = (code ?? generateRoomCode()).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    this.beginSession();
    this.cb.onStatus(`Room ${this.roomCode} open. Waiting for brother…`, false, 'signaling');
    return this.roomCode;
  }

  public join(code: string): void {
    this.disconnect();
    this.role = 'guest';
    this.roomCode = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (this.roomCode.length < 3) {
      this.cb.onStatus('Enter a valid Room Code.', false, 'offline');
      this.role = 'offline';
      return;
    }
    this.beginSession();
    this.cb.onStatus(`Searching for room ${this.roomCode}…`, false, 'signaling');
  }

  private beginSession(): void {
    this.startedAt = performance.now();
    this.lastRecvAt = performance.now();
    this.connected = false;
    this.useRelay = false;
    this.seenIds.clear();
    const roomHash = fnv32('ET-TOPIC:' + this.roomCode).toString(36);
    this.topicBase = `embertide/v1/${roomHash}`;

    // 1. Same-origin BroadcastChannel (instant same-PC 2-tab co-op!)
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.bc = new BroadcastChannel(`ember-tide-room-${this.roomCode}`);
        this.bc.onmessage = (e) => {
          const d = e.data;
          if (!d || d.from === this.myId) return;
          if (d.kind === 'bc_knock' && this.role === 'host') {
            this.bc?.postMessage({ from: this.myId, kind: 'bc_welcome' });
            this.markConnected('local-tab');
          } else if (d.kind === 'bc_welcome' && this.role === 'guest') {
            this.markConnected('local-tab');
          } else if (d.kind === 'bc_pkt') {
            this.lastRecvAt = performance.now();
            this.cb.onPacket(d.pkt as NetPacket);
          }
        };
        if (this.role === 'guest') {
          this.bc.postMessage({ from: this.myId, kind: 'bc_knock' });
        }
      } catch {}
    }

    // 2. Public MQTT-over-WSS brokers for cross-country signaling + automatic relay fallback
    const subChannel = `${this.topicBase}/${this.role === 'host' ? 'to_host' : 'to_guest'}`;
    this.mqtts = MQTT_BROKERS.map(
      (url) =>
        new MiniMqtt(
          url,
          subChannel,
          (bytes) => this.handleBrokerMessage(bytes),
          () => {
            if (this.role === 'guest' && !this.connected) {
              this.sendSignal({ k: 'join' });
            }
          },
        ),
    );

    // 3. PeerJS WebSocket matchmaking as extra signaling redundancy
    try {
      const pjId = `et${roomHash}${this.role === 'host' ? 'h' : 'g'}`;
      const ws = (this.peerWs = new WebSocket(
        `wss://0.peerjs.com/peerjs?key=peerjs&id=${pjId}&token=${this.myId}&version=1.5.4`,
      ));
      ws.onmessage = (ev) => {
        try {
          const m = JSON.parse(String(ev.data));
          if (m.type === 'OPEN' && this.role === 'guest' && !this.connected) {
            this.sendSignal({ k: 'join' });
          } else if (m.type === 'OFFER' && m.payload?.d) {
            this.handleBrokerMessage(fromBase64(m.payload.d));
          }
        } catch {}
      };
      ws.onerror = () => {};
    } catch {}

    // Periodic heartbeat, retry, and automatic MQTT relay fallback
    this.beatTimer = window.setInterval(() => this.heartbeat(), 1200);
  }

  private markConnected(transport: string): void {
    const was = this.connected;
    this.connected = true;
    this.transport = transport;
    this.lastRecvAt = performance.now();
    if (!was) {
      const label =
        transport === 'local-tab'
          ? `Connected (Local Tab) — Room ${this.roomCode}`
          : transport === 'webrtc'
            ? `Connected Direct P2P — Room ${this.roomCode}`
            : `Connected via Encrypted Relay — Room ${this.roomCode}`;
      this.cb.onStatus(label, true, transport);
    }
  }

  private sendSignal(sig: Record<string, unknown>): void {
    const envelope = { ...sig, from: this.myId, mid: Math.random().toString(36).slice(2, 9) };
    const sealed = sealMessage(this.roomCode, envelope);
    const pubTopic = `${this.topicBase}/${this.role === 'host' ? 'to_guest' : 'to_host'}`;
    for (const mq of this.mqtts) mq.publish(pubTopic, sealed);

    if (this.peerWs && this.peerWs.readyState === WebSocket.OPEN) {
      const roomHash = fnv32('ET-TOPIC:' + this.roomCode).toString(36);
      const dst = `et${roomHash}${this.role === 'host' ? 'g' : 'h'}`;
      try {
        this.peerWs.send(JSON.stringify({ type: 'OFFER', dst, payload: { d: toBase64(sealed) } }));
      } catch {}
    }
  }

  private async handleBrokerMessage(bytes: Uint8Array): Promise<void> {
    const msg = openMessage(this.roomCode, bytes) as Record<string, unknown> | null;
    if (!msg || msg.from === this.myId) return;
    const mid = String(msg.mid ?? '');
    if (mid && this.seenIds.has(mid)) return;
    if (mid) {
      this.seenIds.add(mid);
      if (this.seenIds.size > 400) this.seenIds.clear();
    }

    if (msg.k === 'relay_pkt') {
      this.lastRecvAt = performance.now();
      if (!this.connected) {
        this.useRelay = true;
        this.markConnected('mqtt-relay');
      }
      this.cb.onPacket(msg.pkt as NetPacket);
      return;
    }

    if (this.transport === 'local-tab') return;

    if (this.role === 'host' && msg.k === 'join') {
      await this.startWebRtcOffer();
    } else if (this.role === 'guest' && msg.k === 'offer' && typeof msg.sdp === 'string') {
      await this.answerWebRtcOffer(msg.sdp);
    } else if (this.role === 'host' && msg.k === 'answer' && typeof msg.sdp === 'string' && this.pc) {
      if (this.pc.signalingState === 'have-local-offer') {
        try {
          await this.pc.setRemoteDescription({ type: 'answer', sdp: msg.sdp });
          this.cb.onStatus('Brother found! Linking direct P2P…', false, 'signaling');
        } catch {}
      }
    } else if (msg.k === 'use_relay') {
      this.useRelay = true;
      this.markConnected('mqtt-relay');
      if (this.role === 'host') this.sendSignal({ k: 'relay_ack' });
    } else if (msg.k === 'relay_ack') {
      this.useRelay = true;
      this.markConnected('mqtt-relay');
    }
  }

  private async startWebRtcOffer(): Promise<void> {
    try {
      this.pc?.close();
      const pc = (this.pc = new RTCPeerConnection({ iceServers: ICE_SERVERS }));
      const dc = (this.dc = pc.createDataChannel('embertide', { ordered: false, maxRetransmits: 2 }));
      this.bindDataChannel(dc);

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await this.waitForIceComplete(pc, 2200);
      if (pc.localDescription?.sdp) {
        this.sendSignal({ k: 'offer', sdp: pc.localDescription.sdp });
      }
    } catch {}
  }

  private async answerWebRtcOffer(remoteSdp: string): Promise<void> {
    try {
      this.pc?.close();
      const pc = (this.pc = new RTCPeerConnection({ iceServers: ICE_SERVERS }));
      pc.ondatachannel = (ev) => {
        this.dc = ev.channel;
        this.bindDataChannel(ev.channel);
      };
      await pc.setRemoteDescription({ type: 'offer', sdp: remoteSdp });
      const ans = await pc.createAnswer();
      await pc.setLocalDescription(ans);
      await this.waitForIceComplete(pc, 2200);
      if (pc.localDescription?.sdp) {
        this.sendSignal({ k: 'answer', sdp: pc.localDescription.sdp });
      }
    } catch {}
  }

  private waitForIceComplete(pc: RTCPeerConnection, timeoutMs: number): Promise<void> {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') return resolve();
      const t = window.setTimeout(resolve, timeoutMs);
      pc.onicegatheringstatechange = () => {
        if (pc.iceGatheringState === 'complete') {
          clearTimeout(t);
          resolve();
        }
      };
    });
  }

  private bindDataChannel(dc: RTCDataChannel): void {
    dc.onopen = () => {
      this.useRelay = false;
      this.markConnected('webrtc');
    };
    dc.onmessage = (ev) => {
      this.lastRecvAt = performance.now();
      try {
        const pkt = JSON.parse(String(ev.data)) as NetPacket;
        if (pkt.t === 'ping') {
          this.send({ t: 'pong', ts: pkt.ts });
        } else if (pkt.t === 'pong') {
          this.pingMs = Math.round(performance.now() - pkt.ts);
        } else {
          this.cb.onPacket(pkt);
        }
      } catch {}
    };
    dc.onclose = () => {
      if (this.transport === 'webrtc') {
        this.connected = false;
        this.cb.onPeerLost();
      }
    };
  }

  private heartbeat(): void {
    const now = performance.now();
    if (!this.connected) {
      if (this.role === 'guest') {
        this.bc?.postMessage({ from: this.myId, kind: 'bc_knock' });
        this.sendSignal({ k: 'join' });
        // After 6.5s of waiting for direct WebRTC, promote encrypted MQTT relay automatically!
        if (now - this.startedAt > 6500 && this.mqtts.some((m) => m.ready)) {
          this.sendSignal({ k: 'use_relay' });
        }
      }
      return;
    }

    this.send({ t: 'ping', ts: now });

    // Detect clean disconnect if silent > 15s
    if (now - this.lastRecvAt > 15000) {
      this.connected = false;
      this.cb.onStatus('Connection interrupted — attempting reconnect…', false, 'reconnecting');
      this.cb.onPeerLost();
    }
  }

  public send(pkt: NetPacket): void {
    if (!this.connected) return;
    if (this.transport === 'local-tab' && this.bc) {
      this.bc.postMessage({ from: this.myId, kind: 'bc_pkt', pkt });
      return;
    }
    if (this.dc && this.dc.readyState === 'open') {
      try {
        this.dc.send(JSON.stringify(pkt));
        return;
      } catch {}
    }
    if (this.useRelay) {
      this.sendSignal({ k: 'relay_pkt', pkt });
    }
  }

  public disconnect(): void {
    this.role = 'offline';
    this.connected = false;
    this.transport = 'offline';
    this.useRelay = false;
    if (this.beatTimer !== null) clearInterval(this.beatTimer);
    this.beatTimer = null;
    try { this.bc?.close(); } catch {}
    this.bc = null;
    for (const mq of this.mqtts) mq.close();
    this.mqtts = [];
    try { this.peerWs?.close(); } catch {}
    this.peerWs = null;
    try { this.dc?.close(); } catch {}
    try { this.pc?.close(); } catch {}
    this.dc = null;
    this.pc = null;
  }
}
