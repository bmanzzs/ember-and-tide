import * as THREE from 'three';
import './ui/styles.css';
import type { GameMode, PlayerInput, PlayerRole, SaveProgress, SimEvent, UpgradeId } from './types';
import { GameRenderer } from './engine/renderer';
import { ParticleSystem } from './engine/particles';
import { InputManager } from './engine/input';
import { createAimReticle, createCharacterRig, updateCharacterRig } from './art/characters';
import { createAuroraRibbonMaterial } from './art/shaders';
import { createBossVisual, createEnemyVisual, updateBossVisual, updateEnemyVisual, type BossVisual, type EnemyVisual } from './art/entities';
import { buildZoneVisuals, updateZoneVisuals, type BuiltZoneVisuals } from './world/zoneBuilder';
import { CAMPAIGN_ZONES } from './world/campaign';
import { GameSimulation, createDefaultStats, createDefaultUpgrades } from './sim/simulation';
import { computeCompanionInput } from './sim/companionAI';
import { CoopNetwork, type NetPacket } from './net/coopNet';
import { SoundEngine } from './audio/sound';
import { GameHud } from './ui/hud';

const SAVE_KEY = 'ember_and_tide_save_v1';

function loadSave(): SaveProgress | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SaveProgress;
  } catch {
    return null;
  }
}

function writeSave(sim: GameSimulation, highestZone: number): void {
  try {
    const data: SaveProgress = {
      highestZone: Math.max(highestZone, sim.zoneIndex),
      currentZone: sim.zoneIndex,
      upgrades: { ...sim.upgrades },
      stats: { ...sim.stats, relicsFound: [...sim.stats.relicsFound] },
      updatedAt: Date.now(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {}
}

class EmberAndTideApp {
  private renderer: GameRenderer;
  private particles: ParticleSystem;
  private input: InputManager;
  private sound: SoundEngine;
  private sim: GameSimulation;
  private net: CoopNetwork;
  private hud: GameHud;

  private mode: GameMode = 'menu';
  private localRole: PlayerRole = 'ember';
  private highestZone = 0;
  private remoteInput: PlayerInput | null = null;
  private lastSnapSent = 0;
  private lastInputSent = 0;
  private lastFireworkTime = 0;

  // 3D dynamic scene objects
  private builtZone: BuiltZoneVisuals | null = null;
  private emberRig = createCharacterRig('ember');
  private tideRig = createCharacterRig('tide');
  private aimReticle: THREE.Group;
  private auroraMat = createAuroraRibbonMaterial();
  private auroraMesh: THREE.Mesh;

  private enemyVisuals = new Map<number, EnemyVisual>();
  private bossVisual: BossVisual | null = null;
  private dynamicGroup = new THREE.Group();
  private beamGroup = new THREE.Group();

  // Reusable geometries/materials for dynamic world FX
  private puddleGeo = new THREE.CircleGeometry(1, 24);
  private puddleMat = new THREE.MeshBasicMaterial({
    color: 0x38e8ff,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private geyserGeo = new THREE.CylinderGeometry(0.45, 1.05, 5.2, 16, 1, true);
  private geyserMat = new THREE.MeshBasicMaterial({
    color: 0xa6f9ff,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  private prismGeo = new THREE.OctahedronGeometry(0.82, 0);
  private fireRingGeo = new THREE.RingGeometry(0.75, 1.0, 28);
  private projGeo = new THREE.SphereGeometry(1, 12, 10);
  private beamGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  private pingGeo = new THREE.CylinderGeometry(0.12, 0.48, 8, 10, 1, true);

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    const uiLayer = document.getElementById('ui-layer') as HTMLElement;

    this.puddleGeo.rotateX(-Math.PI / 2);
    this.fireRingGeo.rotateX(-Math.PI / 2);
    this.beamGeo.rotateX(Math.PI / 2);

    this.renderer = new GameRenderer(canvas);
    this.particles = new ParticleSystem(this.renderer.scene);
    this.input = new InputManager(canvas);
    this.sound = new SoundEngine();
    this.sim = new GameSimulation();

    this.renderer.scene.add(this.emberRig.root, this.tideRig.root, this.dynamicGroup, this.beamGroup);

    this.aimReticle = createAimReticle(this.localRole);
    this.renderer.scene.add(this.aimReticle);

    // Braided Aurora Bond Ribbon between Ember & Tide
    const ribbonGeo = new THREE.PlaneGeometry(1, 0.95, 16, 1);
    this.auroraMesh = new THREE.Mesh(ribbonGeo, this.auroraMat);
    this.auroraMesh.visible = false;
    this.renderer.scene.add(this.auroraMesh);

    // Restore saved checkpoint metadata
    const saved = loadSave();
    if (saved) {
      this.highestZone = saved.highestZone;
      this.sim.upgrades = { ...createDefaultUpgrades(), ...saved.upgrades };
      this.sim.stats = { ...createDefaultStats(), ...saved.stats };
    }

    this.net = new CoopNetwork({
      onStatus: (status, connected) => {
        this.hud.netStatus = status;
        this.hud.netConnected = connected;
        this.hud.refreshLobby();
        if (connected) {
          this.net.send({ t: 'hello', name: this.localRole, role: this.localRole });
          if (this.net.role === 'host' && this.mode === 'playing') {
            // Drop-in co-op mid-run!!
            this.net.send({ t: 'start', hostRole: this.localRole, zoneIndex: this.sim.zoneIndex });
            this.hud.showBanner('BROTHER DROPPED IN!', 'Live online co-op active!', 2.6);
          }
        }
      },
      onPacket: (pkt) => this.handleNetPacket(pkt),
      onPeerLost: () => {
        this.hud.netConnected = false;
        this.hud.netStatus = 'Brother disconnected — AI Spirit assisting!';
        this.hud.refreshLobby();
        if (this.mode === 'playing') {
          this.hud.showBanner('AI SPIRIT ASSISTING', 'Your brother can rejoin anytime with the Room Code.', 3.0);
        }
      },
    });

    this.hud = new GameHud(uiLayer, {
      onHost: () => this.hostCoop(),
      onJoin: (code) => this.joinCoop(code),
      onPlaySolo: (role, zoneIdx) => this.startSolo(role, zoneIdx),
      onStartHosted: (zoneIdx) => this.startHostedGame(zoneIdx),
      onSelectRole: (role) => this.selectLocalRole(role),
      onCopyInvite: () => this.copyInvite(),
      onBackToMenu: () => this.returnToMenu(),
      onPickUpgrade: (id) => this.pickUpgrade(id),
      onSetQuality: (q) => {
        this.renderer.setQuality(q);
        this.hud.quality = q;
      },
      onToggleMute: () => {
        this.sound.muted = !this.sound.muted;
        this.sound.applyVolumes();
        this.hud.muted = this.sound.muted;
      },
      onRestartZone: () => {
        this.sim.loadZone(this.sim.zoneIndex);
        this.syncZoneScene();
      },
      onTogglePause: () => this.togglePause(),
      onJumpZone: (idx) => {
        this.sim.loadZone(idx);
        this.syncZoneScene();
      },
    });

    this.hud.highestZone = this.highestZone;
    this.hud.savedZone = saved?.currentZone ?? 0;

    // Unlock Web Audio on first user interaction
    const unlockAudio = () => this.sound.unlock();
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && this.mode === 'playing') {
        this.togglePause();
      }
    });

    // Build gorgeous live Act I diorama immediately behind the Title Screen!
    this.syncZoneScene();

    // Support direct invite link ?room=XXXXXX
    const params = new URLSearchParams(window.location.search);
    const inviteRoom = params.get('room');
    if (inviteRoom && inviteRoom.length >= 3) {
      this.joinCoop(inviteRoom);
    }

    // Expose tiny test hook for automated verification without cheating game logic
    (window as unknown as Record<string, unknown>).__EMBER_TIDE__ = {
      getState: () => ({
        mode: this.mode,
        zoneIndex: this.sim.zoneIndex,
        zoneName: this.sim.zone.name,
        localRole: this.localRole,
        netRole: this.net.role,
        netConnected: this.net.connected,
        roomCode: this.net.roomCode,
        ember: { x: this.sim.ember.x, y: this.sim.ember.y, z: this.sim.ember.z, hp: this.sim.ember.hp },
        tide: { x: this.sim.tide.x, y: this.sim.tide.y, z: this.sim.tide.z, hp: this.sim.tide.hp },
        enemies: this.sim.enemies.length,
        boss: this.sim.boss ? { name: this.sim.boss.name, hp: this.sim.boss.hp, phase: this.sim.boss.phase } : null,
        stats: this.sim.stats,
      }),
      jumpZone: (idx: number) => {
        this.sim.loadZone(idx);
        this.syncZoneScene();
        if (this.mode !== 'playing') {
          this.mode = 'playing';
          this.hud.setMode('playing');
          this.input.enabled = true;
        }
      },
      triggerSteamPreview: () => {
        this.sim.triggerSteamDetonation(this.sim.ember.x, this.sim.ember.y, this.sim.ember.z - 2.5, true);
      },
    };

    this.startLoop();
  }

  private hostCoop(): void {
    this.sound.unlock();
    const code = this.net.host();
    this.hud.netRole = 'host';
    this.hud.roomCode = code;
    this.hud.localRole = this.localRole;
    this.mode = 'lobby';
    this.hud.setMode('lobby');
  }

  private joinCoop(code: string): void {
    this.sound.unlock();
    this.net.join(code);
    this.localRole = 'tide';
    this.rebuildReticle();
    this.hud.netRole = 'guest';
    this.hud.roomCode = this.net.roomCode;
    this.hud.localRole = this.localRole;
    this.mode = 'lobby';
    this.hud.setMode('lobby');
  }

  private selectLocalRole(role: PlayerRole): void {
    this.localRole = role;
    this.hud.localRole = role;
    this.rebuildReticle();
    if (this.net.role === 'host' && this.net.connected) {
      this.net.send({ t: 'role_swap', hostRole: role });
    }
    this.hud.refreshLobby();
  }

  private rebuildReticle(): void {
    this.renderer.scene.remove(this.aimReticle);
    this.aimReticle = createAimReticle(this.localRole);
    this.renderer.scene.add(this.aimReticle);
  }

  private copyInvite(): void {
    const isHttp = /^https?:/.test(window.location.protocol);
    const link = isHttp
      ? `${window.location.origin}${window.location.pathname}?room=${this.net.roomCode}`
      : `Room Code: ${this.net.roomCode}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    this.hud.netStatus = `Copied! Share "${this.net.roomCode}" with your brother`;
    this.hud.refreshLobby();
  }

  private startSolo(role: PlayerRole, startZone: number): void {
    this.sound.unlock();
    this.net.disconnect();
    this.localRole = role;
    this.rebuildReticle();
    this.hud.netRole = 'offline';
    this.hud.roomCode = '';
    this.hud.netConnected = false;
    this.hud.localRole = role;

    if (startZone === 0) {
      this.sim.upgrades = createDefaultUpgrades();
      this.sim.stats = createDefaultStats();
    }
    this.sim.loadZone(startZone);
    this.syncZoneScene();
    this.mode = 'playing';
    this.input.enabled = true;
    this.hud.setMode('playing');
    this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.4);
  }

  private startHostedGame(startZone: number): void {
    this.sound.unlock();
    if (startZone === 0) {
      this.sim.upgrades = createDefaultUpgrades();
      this.sim.stats = createDefaultStats();
    }
    this.sim.loadZone(startZone);
    this.syncZoneScene();
    this.mode = 'playing';
    this.input.enabled = true;
    this.hud.setMode('playing');
    this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.4);
    if (this.net.connected) {
      this.net.send({ t: 'start', hostRole: this.localRole, zoneIndex: startZone });
    }
  }

  private returnToMenu(): void {
    this.net.disconnect();
    this.mode = 'menu';
    this.input.enabled = false;
    this.hud.netRole = 'offline';
    this.hud.netConnected = false;
    this.hud.roomCode = '';
    this.sim.loadZone(0);
    this.syncZoneScene();
    this.hud.setMode('menu');
  }

  private togglePause(): void {
    const next = !this.hud.isPaused();
    this.hud.setPaused(next);
    this.input.enabled = !next;
  }

  private pickUpgrade(id: UpgradeId): void {
    this.sim.unlockUpgrade(id);
    this.sound.playSfx('relic');
    if (this.net.role === 'host' && this.net.connected) {
      this.net.send({ t: 'upgrade', id });
    } else if (this.net.role === 'guest' && this.net.connected) {
      this.net.send({ t: 'upgrade', id });
    }
    const nextZone = Math.min(CAMPAIGN_ZONES.length - 1, this.sim.zoneIndex + 1);
    this.sim.loadZone(nextZone);
    this.syncZoneScene();
    writeSave(this.sim, this.highestZone);
    this.mode = 'playing';
    this.input.enabled = true;
    this.hud.setMode('playing');
    this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.6);
  }

  private handleNetPacket(pkt: NetPacket): void {
    if (pkt.t === 'role_swap') {
      if (this.net.role === 'guest') {
        this.localRole = pkt.hostRole === 'ember' ? 'tide' : 'ember';
        this.hud.localRole = this.localRole;
        this.rebuildReticle();
        this.hud.refreshLobby();
      }
    } else if (pkt.t === 'start') {
      this.localRole = pkt.hostRole === 'ember' ? 'tide' : 'ember';
      this.hud.localRole = this.localRole;
      this.rebuildReticle();
      this.sim.loadZone(pkt.zoneIndex);
      this.syncZoneScene();
      this.mode = 'playing';
      this.input.enabled = true;
      this.hud.setMode('playing');
      this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.4);
    } else if (pkt.t === 'input') {
      this.remoteInput = pkt.inp;
    } else if (pkt.t === 'snap' && this.net.role === 'guest') {
      const prevZone = this.sim.zoneIndex;
      this.sim.importSnapshot(pkt.snap, this.localRole);
      if (this.sim.zoneIndex !== prevZone) {
        this.syncZoneScene();
        this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.4);
      }
    } else if (pkt.t === 'events') {
      for (const ev of pkt.events) this.processEvent(ev);
    } else if (pkt.t === 'upgrade') {
      if (this.mode === 'shrine') {
        this.sim.unlockUpgrade(pkt.id);
        const nextZone = Math.min(CAMPAIGN_ZONES.length - 1, this.sim.zoneIndex + 1);
        this.sim.loadZone(nextZone);
        this.syncZoneScene();
        this.mode = 'playing';
        this.input.enabled = true;
        this.hud.setMode('playing');
      }
    }
  }

  private syncZoneScene(): void {
    const zone = this.sim.zone;
    const palette = this.renderer.applyActPalette(zone.act, Boolean(zone.isEpilogue));
    this.particles.setAmbientTheme(palette.ambientParticleColor, palette.ambientParticleKind);
    this.sound.setTheme(zone.act, Boolean(zone.boss));

    // Clear old enemy/boss visuals
    for (const v of this.enemyVisuals.values()) this.renderer.scene.remove(v.root);
    this.enemyVisuals.clear();
    if (this.bossVisual) {
      this.renderer.scene.remove(this.bossVisual.root);
      this.bossVisual = null;
    }

    this.builtZone = buildZoneVisuals(this.renderer.scene, zone, this.sim.puzzles, this.builtZone);
    this.sim.zoneJustChanged = false;
    this.highestZone = Math.max(this.highestZone, zone.index);
    this.hud.highestZone = this.highestZone;
    this.hud.savedZone = zone.index;
  }

  private processEvent(ev: SimEvent): void {
    const x = ev.x ?? 0;
    const y = ev.y ?? 0;
    const z = ev.z ?? 0;

    if (ev.type === 'sfx' && ev.kind) {
      this.sound.playSfx(ev.kind);
    } else if (ev.type === 'combo' && ev.text) {
      this.hud.showComboToast(ev.text, ev.color ?? '#ffe08a');
    } else if (ev.type === 'banner' || ev.type === 'boss_phase') {
      this.hud.showBanner(ev.text ?? '', ev.subtext ?? '', 3.3);
      if (ev.type === 'boss_phase') this.renderer.addShake(0.65);
    } else if (ev.type === 'relic') {
      this.particles.fireworks(x, y + 1, z);
      this.hud.showBanner(ev.text ?? 'Relic Found!', ev.subtext ?? '', 2.8);
    } else if (ev.type === 'vfx') {
      if (ev.kind === 'steam_blast') {
        this.particles.steamBlast(x, y, z);
        this.renderer.addShake(0.6);
      } else if (ev.kind === 'crystal_shatter') {
        this.particles.crystalShatter(x, y, z);
        this.renderer.addShake(0.75);
      } else if (ev.kind === 'obsidian_quench') {
        this.particles.obsidianQuench(x, y, z);
      } else if (ev.kind === 'pyre_slam') {
        this.particles.burst(x, y + 0.4, z, 32, 0xff9d3b, 0xff4c1c, 10, 4.5, 1.15, 0.7, -8);
        this.particles.ring(x, y + 0.15, z, 0xff8c2b, 5.4, 0.38);
        this.renderer.addShake(0.45);
      } else if (ev.kind === 'frost_nova') {
        this.particles.burst(x, y + 0.4, z, 28, 0x6bf5ff, 0xe8fdff, 9, 4.5, 1.0, 0.75, -6);
        this.particles.ring(x, y + 0.15, z, 0x52f2ff, 5.6, 0.4);
      } else if (ev.kind === 'deflect' || ev.kind === 'bell_ring') {
        this.particles.burst(x, y + 1, z, 32, 0xffe48a, 0x6bf5ff, 12, 5, 1.1, 0.7, -5);
        this.particles.ring(x, y + 0.4, z, 0xffe08a, 7.2, 0.48);
        this.renderer.addShake(0.55);
      } else if (ev.kind === 'boss_slam' || ev.kind === 'boss_wave' || ev.kind === 'boss_phase') {
        this.particles.ring(x, y + 0.2, z, 0xff6b3d, 9.5, 0.55);
        this.particles.burst(x, y + 0.8, z, 36, 0xff9238, 0x52f5ff, 12, 6, 1.2, 0.85, -8);
        this.renderer.addShake(0.7);
      } else if (ev.kind === 'boss_defeat' || ev.kind === 'beacon_ignite') {
        this.particles.fireworks(x, y + 2, z);
        this.particles.fireworks(x + 3, y + 3.5, z - 2);
        this.particles.fireworks(x - 3, y + 3.5, z + 2);
        this.renderer.addShake(0.9);
      } else if (ev.kind === 'hit_fire') {
        this.particles.burst(x, y, z, 10, 0xffa638, 0xff5a1c, 6, 3, 0.65, 0.4, -7);
      } else if (ev.kind === 'hit_water') {
        this.particles.burst(x, y, z, 10, 0x45f5ee, 0xc7fcff, 6, 3, 0.65, 0.4, -7);
      } else if (ev.kind === 'dash_ember' || ev.kind === 'dash_tide') {
        const c = ev.kind === 'dash_ember' ? 0xff9a3c : 0x45f5ee;
        this.particles.burst(x, y, z, 12, c, 0xffffff, 4.5, 2.2, 0.7, 0.42, -2);
      } else if (ev.kind === 'enemy_death' || ev.kind === 'gate_open' || ev.kind === 'revive' || ev.kind === 'prism_unlock') {
        this.particles.burst(x, y, z, 24, 0xffe08a, 0x5ff5ff, 8.5, 5.5, 0.95, 0.7, -6);
        this.particles.ring(x, y, z, 0xffe08a, 4.5, 0.42);
      } else {
        this.particles.burst(x, y, z, 14, 0x99f8ff, 0xffffff, 5, 4, 0.75, 0.5, -5);
      }
    } else if (ev.type === 'zone_complete' && typeof ev.value === 'number') {
      if (this.net.role !== 'guest') {
        const nextIdx = Math.min(CAMPAIGN_ZONES.length - 1, ev.value);
        this.sim.loadZone(nextIdx);
        this.syncZoneScene();
        writeSave(this.sim, this.highestZone);
        this.hud.showBanner(this.sim.zone.actName, this.sim.zone.name, 3.6);
      }
    } else if (ev.type === 'shrine_open' && typeof ev.value === 'number') {
      writeSave(this.sim, this.highestZone);
      this.mode = 'shrine';
      this.input.enabled = false;
      this.hud.setMode('shrine', ev.value as 1 | 2 | 3 | 4);
    } else if (ev.type === 'victory') {
      writeSave(this.sim, CAMPAIGN_ZONES.length - 1);
      setTimeout(() => {
        this.mode = 'victory';
        this.input.enabled = false;
        this.hud.setMode('victory');
      }, 2800);
    }
  }

  private renderDynamicWorldObjects(time: number): void {
    // Clear ephemeral dynamic meshes cleanly (small count: puddles, geysers, prisms, projectiles, beams)
    while (this.dynamicGroup.children.length > 0) {
      this.dynamicGroup.remove(this.dynamicGroup.children[0]);
    }
    while (this.beamGroup.children.length > 0) {
      this.beamGroup.remove(this.beamGroup.children[0]);
    }

    // Water Puddles
    for (const p of this.sim.puddles) {
      const m = new THREE.Mesh(this.puddleGeo, this.puddleMat);
      m.position.set(p.x, p.y + 0.07, p.z);
      const pulse = p.radius * (0.94 + Math.sin(time * 4 + p.id) * 0.06);
      m.scale.setScalar(pulse);
      this.dynamicGroup.add(m);
    }

    // Rising Steam Geysers
    for (const g of this.sim.geysers) {
      const m = new THREE.Mesh(this.geyserGeo, this.geyserMat);
      m.position.set(g.x, g.y + 2.6, g.z);
      m.rotation.y = time * 4.5 + g.id;
      m.scale.set(g.radius * 0.65, 1 + Math.sin(time * 8) * 0.12, g.radius * 0.65);
      this.dynamicGroup.add(m);
      if (Math.random() < 0.45) {
        this.particles.spawn({
          x: g.x + (Math.random() - 0.5) * g.radius,
          y: g.y + 0.3,
          z: g.z + (Math.random() - 0.5) * g.radius,
          vy: 7 + Math.random() * 4,
          life: 0.65,
          sizeStart: 1.0,
          sizeEnd: 0.2,
          color: 0xc2fbff,
        });
      }
    }

    // Tide Frost Prisms
    for (const pr of this.sim.prisms) {
      const mat = new THREE.MeshStandardMaterial({
        color: pr.lit ? 0xffe48a : 0x7ef7ff,
        emissive: pr.lit ? 0xffb347 : 0x3ce8ff,
        emissiveIntensity: pr.lit ? 2.8 : 1.7,
        roughness: 0.1,
      });
      const m = new THREE.Mesh(this.prismGeo, mat);
      m.position.set(pr.x, pr.y + 1.4 + Math.sin(time * 3 + pr.id) * 0.16, pr.z);
      m.rotation.y = Math.atan2(pr.dirX, pr.dirZ);
      this.dynamicGroup.add(m);
    }

    // Fire Rings (Solar Cascade upgrade)
    for (const r of this.sim.fireRings) {
      const m = new THREE.Mesh(
        this.fireRingGeo,
        new THREE.MeshBasicMaterial({
          color: 0xff8224,
          transparent: true,
          opacity: 0.68,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      m.position.set(r.x, r.y + 0.1, r.z);
      m.scale.setScalar(r.radius);
      this.dynamicGroup.add(m);
    }

    // Projectiles
    for (const pr of this.sim.projectiles) {
      const col = pr.deflected
        ? 0xffe48a
        : pr.element === 'fire' || pr.element === 'solar'
          ? 0xff922e
          : pr.element === 'water'
            ? 0x45f5ee
            : pr.element === 'frost'
              ? 0xa6f7ff
              : pr.element === 'lunar'
                ? 0x8b7aff
                : 0xff6289;
      const mat = new THREE.MeshBasicMaterial({ color: col });
      const m = new THREE.Mesh(this.projGeo, mat);
      m.position.set(pr.x, pr.y, pr.z);
      m.scale.setScalar(pr.radius);
      this.dynamicGroup.add(m);

      // Deflectable boss/enemy orbs get an unmistakable golden glowing halo so brothers yell "DEFLECT IT!"
      if (pr.deflectable && !pr.deflected) {
        const halo = new THREE.Mesh(
          this.fireRingGeo,
          new THREE.MeshBasicMaterial({
            color: 0xffe48a,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        halo.position.set(pr.x, pr.y, pr.z);
        halo.scale.setScalar(pr.radius * 1.9);
        this.dynamicGroup.add(halo);
      }
    }

    // Solar, Hydro & Prismatic Beams
    for (const b of this.sim.beams) {
      const dx = b.x2 - b.x1;
      const dy = b.y2 - b.y1;
      const dz = b.z2 - b.z1;
      const len = Math.max(0.1, Math.hypot(dx, dy, dz));
      const col =
        b.color === 'prismatic' ? 0x7ef7ff : b.color === 'hydro' ? 0x3ce0ff : b.color === 'solar' ? 0xffb342 : 0xff5252;
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const cyl = new THREE.Mesh(this.beamGeo, mat);
      cyl.position.set((b.x1 + b.x2) * 0.5, (b.y1 + b.y2) * 0.5, (b.z1 + b.z2) * 0.5);
      cyl.lookAt(b.x2, b.y2, b.z2);
      cyl.scale.set(b.width, b.width, len);
      this.beamGroup.add(cyl);
    }

    // 3D Ping Pillars
    for (const pg of this.sim.pings) {
      const col = pg.role === 'ember' ? 0xff9a3c : 0x45f5ee;
      const pillar = new THREE.Mesh(
        this.pingGeo,
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: Math.min(0.55, pg.life * 0.25),
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        }),
      );
      pillar.position.set(pg.x, pg.y + 4, pg.z);
      this.dynamicGroup.add(pillar);
    }

    // Aurora Bond Braided Ribbon between Ember & Tide
    if (this.sim.bondActive && !this.sim.ember.downed && !this.sim.tide.downed) {
      const ex = this.sim.ember.x, ey = this.sim.ember.y + 1.2, ez = this.sim.ember.z;
      const tx = this.sim.tide.x, ty = this.sim.tide.y + 1.2, tz = this.sim.tide.z;
      const len = Math.max(0.2, Math.hypot(tx - ex, ty - ey, tz - ez));
      this.auroraMesh.visible = true;
      this.auroraMesh.position.set((ex + tx) * 0.5, (ey + ty) * 0.5, (ez + tz) * 0.5);
      this.auroraMesh.rotation.set(-Math.PI / 2, 0, -Math.atan2(tz - ez, tx - ex));
      this.auroraMesh.scale.set(len, 1.35, 1);
      this.auroraMat.uniforms.uTime.value = time;
      this.auroraMat.uniforms.uOvercharged.value = this.sim.upgrades.auroraOvercharge ? 1.0 : 0.0;
    } else {
      this.auroraMesh.visible = false;
    }

    // Sync Enemy 3D Visuals
    const activeIds = new Set<number>();
    for (const e of this.sim.enemies) {
      activeIds.add(e.id);
      let vis = this.enemyVisuals.get(e.id);
      if (!vis) {
        vis = createEnemyVisual(e);
        this.enemyVisuals.set(e.id, vis);
        this.renderer.scene.add(vis.root);
      }
      updateEnemyVisual(vis, e, time, this.renderer.camera);
    }
    for (const [id, vis] of this.enemyVisuals) {
      if (!activeIds.has(id)) {
        this.renderer.scene.remove(vis.root);
        this.enemyVisuals.delete(id);
      }
    }

    // Sync Boss 3D Visual
    if (this.sim.boss) {
      if (!this.bossVisual || this.bossVisual.id !== this.sim.boss.id) {
        if (this.bossVisual) this.renderer.scene.remove(this.bossVisual.root);
        this.bossVisual = createBossVisual(this.sim.boss);
        this.renderer.scene.add(this.bossVisual.root);
      }
      updateBossVisual(this.bossVisual, this.sim.boss, time);
    } else if (this.bossVisual) {
      this.renderer.scene.remove(this.bossVisual.root);
      this.bossVisual = null;
    }
  }

  private startLoop(): void {
    let last = performance.now();
    const frame = (now: number) => {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = now * 0.001;

      const isPlaying = this.mode === 'playing' && !this.hud.isPaused();
      const localP = this.sim.getPlayer(this.localRole);
      const partnerP = this.sim.getPartner(this.localRole);

      if (isPlaying) {
        const localInput = this.input.sample(this.renderer.camera, localP.x, localP.y, localP.z);

        // Aim Reticle placement
        this.aimReticle.visible = true;
        this.aimReticle.position.set(localInput.aimX, localP.y + 0.09, localInput.aimZ);
        this.aimReticle.rotation.y = time * 1.4;

        if (this.net.role === 'guest' && this.net.connected) {
          // Guest sends input at 45 Hz and runs smooth local prediction
          if (now - this.lastInputSent > 22) {
            this.lastInputSent = now;
            this.net.send({ t: 'input', inp: localInput });
          }
          // Gentle local movement prediction while waiting for host snapshot
          localP.x += localInput.moveX * 7.5 * dt;
          localP.z += localInput.moveZ * 7.5 * dt;
          localP.aimX = localInput.aimX;
          localP.aimZ = localInput.aimZ;
        } else {
          // Authoritative Simulation (Host or Solo + AI Partner)
          const hasHumanPartner = this.net.role === 'host' && this.net.connected && this.remoteInput !== null;
          partnerP.isAI = !hasHumanPartner;
          localP.isAI = false;

          const partnerInput = hasHumanPartner
            ? this.remoteInput!
            : computeCompanionInput(this.sim, partnerP.role);

          const emberInp = this.localRole === 'ember' ? localInput : partnerInput;
          const tideInp = this.localRole === 'tide' ? localInput : partnerInput;

          this.sim.step(dt, emberInp, tideInp, true);

          const events = this.sim.flushEvents();
          for (const ev of events) this.processEvent(ev);

          if (this.net.role === 'host' && this.net.connected) {
            if (events.length > 0) this.net.send({ t: 'events', events });
            if (now - this.lastSnapSent > 38) {
              this.lastSnapSent = now;
              this.net.send({ t: 'snap', snap: this.sim.exportSnapshot() });
            }
          }
        }

        // Celebratory fireworks after Great Beacon is lit!
        if (this.sim.beaconLit && now - this.lastFireworkTime > 700) {
          this.lastFireworkTime = now;
          this.particles.fireworks((Math.random() - 0.5) * 20, 9 + Math.random() * 6, -12 + (Math.random() - 0.5) * 14);
        }
      } else {
        this.aimReticle.visible = false;
        this.sim.time += dt;
      }

      // Update Character Rigs & Zone Diorama
      updateCharacterRig(this.emberRig, this.sim.ember, time);
      updateCharacterRig(this.tideRig, this.sim.tide, time);

      if (this.builtZone) {
        updateZoneVisuals(
          this.builtZone,
          this.sim.puzzles,
          this.sim.platforms,
          this.sim.waterOffsetY,
          this.sim.zone.waterLevel,
          time,
        );
      }

      this.renderDynamicWorldObjects(time);

      // Update Camera
      const orbitMode = this.mode !== 'playing';
      const bossZoom = this.sim.boss && !this.sim.boss.defeated && this.sim.bossTriggered ? 1.0 : 0.0;
      this.renderer.updateCameraFollow(
        dt,
        localP.x,
        localP.y,
        localP.z,
        partnerP.x,
        partnerP.z,
        localP.aimX,
        localP.aimZ,
        orbitMode,
        time,
        bossZoom,
      );

      const focus = this.renderer.getFocusPoint();
      this.particles.update(dt, focus.x, focus.y, focus.z, time);

      this.hud.pingMs = this.net.pingMs;
      this.hud.updateLiveHud(dt, this.sim, this.renderer.camera, this.input.usingGamepad);

      this.renderer.render();
    };
    requestAnimationFrame(frame);
  }
}

new EmberAndTideApp();
