import type { ActNumber } from '../types';

const ACT_SCALES: Record<ActNumber, number[]> = {
  1: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99], // D major pentatonic + 6th (warm sunlit orchard)
  2: [220.0, 233.08, 293.66, 329.63, 349.23, 440.0, 466.16, 587.33],  // A Phrygian (dramatic foundry)
  3: [164.81, 196.0, 246.94, 293.66, 369.99, 440.0, 493.88, 587.33],  // E minor9 bioluminescent harp
  4: [261.63, 293.66, 329.63, 369.99, 392.0, 493.88, 523.25, 659.25], // C Lydian celestial spire
  5: [196.0, 220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 587.33],    // G harmonic dawn & eclipse
};

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  public musicVolume = 0.42;
  public sfxVolume = 0.65;
  public muted = false;

  private currentAct: ActNumber = 1;
  private bossActive = false;
  private stepIdx = 0;
  private musicTimer: number | null = null;
  private started = false;

  public unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
      this.startMusicLoop();
    } catch {}
  }

  public applyVolumes(): void {
    if (!this.masterGain || !this.musicGain || !this.sfxGain || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, t, 0.04);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.32, t, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.48, t, 0.05);
  }

  public setTheme(act: ActNumber, bossActive: boolean): void {
    this.currentAct = act;
    this.bossActive = bossActive;
  }

  private startMusicLoop(): void {
    if (this.started) return;
    this.started = true;
    const tick = () => {
      if (this.ctx && this.ctx.state === 'running' && !this.muted && this.musicVolume > 0.01) {
        this.playMusicBeat();
      }
      const tempoMs = this.bossActive ? 290 : 480;
      this.musicTimer = window.setTimeout(tick, tempoMs);
    };
    tick();
  }

  private playMusicBeat(): void {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const scale = ACT_SCALES[this.currentAct];
    const pattern = this.bossActive ? [0, 2, 4, 3, 5, 4, 2, 7] : [0, 2, 4, 6, 4, 3, 5, 2];
    const deg = pattern[this.stepIdx % pattern.length];
    const freq = scale[deg % scale.length];

    // Soft plucked harp / marimba / celesta melody note
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = this.currentAct === 3 ? 'sine' : this.currentAct === 2 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (this.bossActive ? 0.55 : 1.15));

    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 1.25);

    // Warm harmonic pad every 8 beats
    if (this.stepIdx % 8 === 0) {
      const rootFreq = scale[0] * 0.5;
      for (const mult of [1, 1.5]) {
        const pad = this.ctx.createOscillator();
        const pg = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = this.bossActive ? 680 : 460;
        pad.type = 'triangle';
        pad.frequency.setValueAtTime(rootFreq * mult, now);

        pg.gain.setValueAtTime(0.0001, now);
        pg.gain.linearRampToValueAtTime(0.13, now + 0.45);
        pg.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

        pad.connect(filter);
        filter.connect(pg);
        pg.connect(this.musicGain);
        pad.start(now);
        pad.stop(now + 3.7);
      }
    }

    // Subtle heroic bass pulse during Boss Fights
    if (this.bossActive && this.stepIdx % 2 === 0) {
      const bass = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(scale[0] * 0.5, now);
      bass.frequency.exponentialRampToValueAtTime(scale[0] * 0.25, now + 0.18);
      bg.gain.setValueAtTime(0.24, now);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      bass.connect(bg);
      bg.connect(this.musicGain);
      bass.start(now);
      bass.stop(now + 0.24);
    }

    this.stepIdx++;
  }

  public playSfx(kind: string): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const tone = (
      f0: number,
      f1: number,
      dur: number,
      type: OscillatorType = 'sine',
      vol = 0.22,
      delay = 0,
    ) => {
      if (!this.ctx || !this.sfxGain) return;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, now + delay);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + delay + dur);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(now + delay);
      o.stop(now + delay + dur + 0.02);
    };

    const noiseBurst = (dur: number, filterFreq: number, vol = 0.18) => {
      if (!this.ctx || !this.sfxGain) return;
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = filterFreq;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.sfxGain);
      src.start(now);
    };

    switch (kind) {
      case 'ember_bolt':
        tone(420, 175, 0.14, 'sawtooth', 0.12);
        noiseBurst(0.09, 1200, 0.1);
        break;
      case 'tide_orb':
        tone(540, 880, 0.14, 'sine', 0.16);
        tone(720, 420, 0.12, 'triangle', 0.08, 0.03);
        break;
      case 'pyre_slam':
        tone(170, 45, 0.38, 'sawtooth', 0.28);
        noiseBurst(0.28, 700, 0.24);
        break;
      case 'frost_nova':
        tone(980, 1480, 0.25, 'sine', 0.18);
        tone(1320, 1760, 0.32, 'triangle', 0.14, 0.04);
        break;
      case 'steam_blast':
        tone(150, 42, 0.45, 'triangle', 0.34);
        noiseBurst(0.42, 2200, 0.28);
        tone(587, 880, 0.24, 'sine', 0.16, 0.04);
        break;
      case 'crystal_shatter':
        [1046, 1318, 1568, 2093].forEach((f, i) => tone(f, f * 1.06, 0.28, 'triangle', 0.16, i * 0.025));
        noiseBurst(0.18, 4200, 0.16);
        break;
      case 'obsidian_quench':
        noiseBurst(0.38, 2800, 0.24);
        tone(220, 78, 0.32, 'triangle', 0.24);
        break;
      case 'deflect':
        tone(440, 880, 0.38, 'triangle', 0.26);
        tone(660, 1320, 0.42, 'sine', 0.22, 0.03);
        break;
      case 'bell_ring':
        tone(392, 390, 1.4, 'sine', 0.32);
        tone(784, 780, 1.1, 'triangle', 0.18);
        tone(1176, 1170, 0.7, 'sine', 0.1);
        break;
      case 'dash':
        noiseBurst(0.12, 1600, 0.14);
        tone(300, 580, 0.12, 'sine', 0.1);
        break;
      case 'geyser':
        tone(220, 920, 0.35, 'sine', 0.2);
        noiseBurst(0.32, 2000, 0.18);
        break;
      case 'ping':
        tone(659, 987, 0.18, 'sine', 0.18);
        tone(987, 1318, 0.22, 'sine', 0.15, 0.08);
        break;
      case 'puzzle_ok':
      case 'gate_open':
      case 'chime':
        [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, f, 0.42, 'sine', 0.16, i * 0.06));
        break;
      case 'relic':
      case 'revive':
      case 'victory_chime':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
          tone(f, f, 0.65, 'triangle', 0.18, i * 0.08),
        );
        break;
      case 'boss_roar':
      case 'boss_slam':
        tone(110, 38, 0.55, 'sawtooth', 0.28);
        noiseBurst(0.35, 420, 0.22);
        break;
      case 'boss_orb':
      case 'enemy_cast':
        tone(360, 220, 0.22, 'triangle', 0.15);
        break;
      case 'player_hit':
      case 'downed':
        tone(190, 82, 0.26, 'sawtooth', 0.24);
        break;
      case 'enemy_death':
        tone(340, 120, 0.2, 'triangle', 0.16);
        break;
      default:
        tone(440, 520, 0.12, 'sine', 0.1);
        break;
    }
  }
}
