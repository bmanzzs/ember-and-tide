import type {
  BeamSegment,
  BossState,
  CampaignStats,
  EnemyState,
  FireRing,
  FloatingCallout,
  FrostPrism,
  PingMarker,
  PlayerInput,
  PlayerRole,
  PlayerState,
  Projectile,
  PuzzleRuntime,
  SimEvent,
  SteamGeyser,
  UpgradeId,
  UpgradeIdMap,
  WaterPuddle,
  ZoneDef,
} from '../types';
import { CAMPAIGN_ZONES } from '../world/campaign.ts';
import { createEnemy, updateEnemies } from './enemies.ts';
import { createBoss, updateBoss } from './bosses.ts';

export interface PlatformRuntime {
  id: string;
  x: number;
  y: number;
  z: number;
  active: boolean;
  angle: number;
  locked: boolean;
  heatBoost: number;
}

export interface NetSnapshot {
  zoneIndex: number;
  time: number;
  waterOffsetY: number;
  bargeProgress: number;
  beaconLit: boolean;
  ember: PlayerState;
  tide: PlayerState;
  platforms: Array<[string, PlatformRuntime]>;
  puzzles: PuzzleRuntime[];
  enemies: EnemyState[];
  boss: BossState | null;
  puddles: WaterPuddle[];
  geysers: SteamGeyser[];
  prisms: FrostPrism[];
  fireRings: FireRing[];
  projectiles: Projectile[];
  beams: BeamSegment[];
  pings: PingMarker[];
  upgrades: UpgradeIdMap;
  stats: CampaignStats;
}

export function createDefaultUpgrades(): UpgradeIdMap {
  return {
    geyserMastery: false,
    shatterResonance: false,
    twinPrisms: false,
    obsidianAegis: false,
    auroraOvercharge: false,
    solarCascade: false,
    harmonicAscension: false,
    solsticeFury: false,
  };
}

export function createDefaultStats(): CampaignStats {
  return {
    elapsedSec: 0,
    steamBlasts: 0,
    crystalShatters: 0,
    obsidiansQuenched: 0,
    prismHits: 0,
    projectilesDeflected: 0,
    brotherRevives: 0,
    geyserLaunches: 0,
    relicsFound: [],
    enemiesDefeated: 0,
    bossesDefeated: 0,
  };
}

let nextDynId = 1;

export class GameSimulation {
  public zoneIndex = 0;
  public zone: ZoneDef = CAMPAIGN_ZONES[0];
  public time = 0;
  public waterOffsetY = 0;

  public ember: PlayerState;
  public tide: PlayerState;

  public platforms = new Map<string, PlatformRuntime>();
  public puzzles: PuzzleRuntime[] = [];
  public enemies: EnemyState[] = [];
  public boss: BossState | null = null;
  public bossTriggered = false;
  public currentWaveIndex = 0;
  public waveStarted = false;

  public puddles: WaterPuddle[] = [];
  public geysers: SteamGeyser[] = [];
  public prisms: FrostPrism[] = [];
  public fireRings: FireRing[] = [];
  public projectiles: Projectile[] = [];
  public beams: BeamSegment[] = [];
  public pings: PingMarker[] = [];
  public callouts: FloatingCallout[] = [];

  public upgrades: UpgradeIdMap = createDefaultUpgrades();
  public stats: CampaignStats = createDefaultStats();

  public bargeZ = 32;
  public bargeDocked = false;
  public bargeProgress = 0;
  public beaconLit = false;
  public beaconCharge = 0;
  public bondActive = false;
  public bothBonding = false;
  public wipeTimer = 0;
  public portalCooldown = 0;
  public zoneJustChanged = false;

  public pendingEvents: SimEvent[] = [];

  constructor() {
    this.ember = this.makePlayer('ember', 'Ember', 0, 0, 0);
    this.tide = this.makePlayer('tide', 'Tide', 0, 0, 0);
    this.loadZone(0);
  }

  private makePlayer(role: PlayerRole, name: string, x: number, y: number, z: number): PlayerState {
    const maxHp = this.upgrades.harmonicAscension ? 140 : 100;
    return {
      role,
      name,
      x,
      y,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      facing: Math.PI,
      aimX: x,
      aimZ: z - 6,
      hp: maxHp,
      maxHp,
      shield: 0,
      energy: 100,
      maxEnergy: 100,
      dashCd: 0,
      dashTime: 0,
      dashDirX: 0,
      dashDirZ: -1,
      skillCd: 0,
      skillMaxCd: 3.4,
      primaryCd: 0,
      comboStep: 0,
      comboResetTimer: 0,
      channeling: false,
      channelTime: 0,
      bonding: false,
      downed: false,
      reviveProgress: 0,
      invuln: 0,
      hitFlash: 0,
      grounded: true,
      safeX: x,
      safeY: y,
      safeZ: z,
      animTime: 0,
      castAnim: 0,
      slamAnim: 0,
      emoteTimer: 0,
      isAI: false,
      connected: true,
    };
  }

  public getPlayer(role: PlayerRole): PlayerState {
    return role === 'ember' ? this.ember : this.tide;
  }

  public getPartner(role: PlayerRole): PlayerState {
    return role === 'ember' ? this.tide : this.ember;
  }

  public loadZone(index: number): void {
    const clamped = Math.max(0, Math.min(CAMPAIGN_ZONES.length - 1, index));
    this.zoneIndex = clamped;
    this.zone = CAMPAIGN_ZONES[clamped];
    this.zoneJustChanged = true;

    this.platforms.clear();
    for (const p of this.zone.platforms) {
      this.platforms.set(p.id, {
        id: p.id,
        x: p.x,
        y: p.y,
        z: p.z,
        active: p.initiallyActive !== false,
        angle: p.gearInitialAngle ?? 0,
        locked: false,
        heatBoost: 0,
      });
    }

    this.puzzles = this.zone.puzzles.map((p) => ({
      id: p.id,
      kind: p.kind,
      x: p.x,
      y: p.y,
      z: p.z,
      w: p.w ?? 3,
      d: p.d ?? 3,
      radius: p.radius ?? 1.6,
      dirX: p.dirX ?? 1,
      dirZ: p.dirZ ?? 0,
      requiresRole: p.requiresRole ?? 'any',
      linkedIds: p.linkedIds ?? [],
      targetPlatformId: p.targetPlatformId,
      relicIndex: p.relicIndex,
      label: p.label,
      hint: p.hint,
      activated: p.kind === 'relic' && p.relicIndex !== undefined && this.stats.relicsFound.includes(p.relicIndex),
      progress: 0,
      timer: 0,
      heat: 0,
      litByBeam: false,
    }));

    this.enemies = [];
    this.currentWaveIndex = 0;
    this.waveStarted = false;
    this.boss = null;
    this.bossTriggered = false;
    if (this.zone.boss) {
      this.boss = createBoss(
        this.zone.boss.kind,
        this.zone.boss.name,
        this.zone.boss.subtitle,
        this.zone.boss.x,
        this.zone.boss.y,
        this.zone.boss.z,
      );
      this.bossTriggered = !this.zone.hasBarge && this.zone.waves.length === 0;
    }

    this.puddles = [];
    this.geysers = [];
    this.prisms = [];
    this.fireRings = [];
    this.projectiles = [];
    this.beams = [];
    this.pings = [];
    this.callouts = [];

    this.bargeZ = 32;
    this.bargeDocked = false;
    this.bargeProgress = 0;
    this.beaconLit = false;
    this.beaconCharge = 0;
    this.wipeTimer = 0;
    this.portalCooldown = 1.6;

    const maxHp = this.upgrades.harmonicAscension ? 140 : 100;
    this.resetPlayerAt(this.ember, this.zone.spawnEmber.x, this.zone.spawnEmber.y, this.zone.spawnEmber.z, maxHp);
    this.resetPlayerAt(this.tide, this.zone.spawnTide.x, this.zone.spawnTide.y, this.zone.spawnTide.z, maxHp);
  }

  private resetPlayerAt(p: PlayerState, x: number, y: number, z: number, maxHp: number): void {
    p.x = x; p.y = y; p.z = z;
    p.vx = 0; p.vy = 0; p.vz = 0;
    p.safeX = x; p.safeY = y; p.safeZ = z;
    p.maxHp = maxHp;
    p.hp = maxHp;
    p.energy = 100;
    p.dashCd = 0;
    p.dashTime = 0;
    p.skillCd = 0;
    p.primaryCd = 0;
    p.channeling = false;
    p.channelTime = 0;
    p.downed = false;
    p.reviveProgress = 0;
    p.invuln = 1.0;
    p.grounded = true;
    p.facing = Math.PI;
  }

  public unlockUpgrade(id: UpgradeId): void {
    this.upgrades[id] = true;
    if (id === 'harmonicAscension') {
      this.ember.maxHp = 140;
      this.tide.maxHp = 140;
      this.ember.hp = Math.min(140, this.ember.hp + 40);
      this.tide.hp = Math.min(140, this.tide.hp + 40);
    }
  }

  public addCallout(x: number, y: number, z: number, text: string, color: string, big = false): void {
    this.callouts.push({
      id: nextDynId++,
      x,
      y,
      z,
      text,
      color,
      life: big ? 1.5 : 1.05,
      maxLife: big ? 1.5 : 1.05,
      big,
    });
  }

  private emit(ev: SimEvent): void {
    this.pendingEvents.push(ev);
  }

  public flushEvents(): SimEvent[] {
    const out = this.pendingEvents;
    this.pendingEvents = [];
    return out;
  }

  public step(dt: number, emberInput: PlayerInput, tideInput: PlayerInput, activePlay: boolean): void {
    const stepDt = Math.min(dt, 0.05);
    this.time += stepDt;
    if (activePlay && !this.beaconLit) {
      this.stats.elapsedSec += stepDt;
    }
    this.portalCooldown = Math.max(0, this.portalCooldown - stepDt);

    // Tidal water wave oscillation in Act III
    if (this.zone.hasTidalCycle) {
      this.waterOffsetY = Math.sin(this.time * 0.55) * 1.15;
    } else {
      this.waterOffsetY = 0;
    }

    // Update moving / rotating platforms (Gears & Foundry Barge)
    this.updateDynamicPlatforms(stepDt);

    // Clear ephemeral beams for fresh recalculation
    this.beams = [];

    // Update players
    this.updatePlayer(this.ember, emberInput, stepDt);
    this.updatePlayer(this.tide, tideInput, stepDt);

    // Check dual-wipe graceful respawn
    if (this.ember.downed && this.tide.downed) {
      this.wipeTimer += stepDt;
      if (this.wipeTimer >= 1.8) {
        this.wipeTimer = 0;
        this.loadZone(this.zoneIndex);
        this.emit({ type: 'banner', text: 'SPIRITS REKINDLED', subtext: 'Try again together!' });
        return;
      }
    } else {
      this.wipeTimer = 0;
    }

    // Aurora Bond Tether (deflection, clothesline, revive, speed synergy)
    this.updateAuroraBond(stepDt);

    // Beams (Ember Solar Beam + Puzzle Prism Emitters + Tide Frost Prism refraction!)
    this.updateBeams(stepDt);

    // Dynamic world fields (Water Puddles, Steam Geysers, Frost Prisms, Fire Rings)
    this.updateWorldFields(stepDt);

    // Puzzles, Gates, Relics, Portal, Great Beacon
    this.updatePuzzles(stepDt);

    // Enemy Waves & Boss triggers
    this.updateWavesAndBoss(stepDt);

    // Projectiles (collision, combos, deflection!)
    this.updateProjectiles(stepDt);

    // Decay pings & floating callouts
    for (let i = this.pings.length - 1; i >= 0; i--) {
      this.pings[i].life -= stepDt;
      if (this.pings[i].life <= 0) this.pings.splice(i, 1);
    }
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      this.callouts[i].life -= stepDt;
      this.callouts[i].y += stepDt * 1.4;
      if (this.callouts[i].life <= 0) this.callouts.splice(i, 1);
    }
  }

  private updateDynamicPlatforms(dt: number): void {
    // Rotating Brass Gear Bridges (Act IV)
    for (const def of this.zone.platforms) {
      const rt = this.platforms.get(def.id);
      if (!rt) continue;

      if (def.kind === 'gear') {
        if (rt.locked) {
          // Smoothly snap cleanly to North-South target alignment so crossing feels crisp!
          const target = def.gearTargetAngle ?? Math.PI / 2;
          let diff = target - rt.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          rt.angle += diff * Math.min(1, dt * 8);
        } else {
          const speed = (def.gearSpeed ?? 0.7) * (1 + rt.heatBoost * 1.8);
          rt.angle += speed * dt;
          rt.heatBoost = Math.max(0, rt.heatBoost - dt * 0.6);
        }
      }

      if (def.kind === 'barge' && !this.bargeDocked) {
        const playersOnBarge =
          Math.abs(this.ember.z - rt.z) < 7.2 || Math.abs(this.tide.z - rt.z) < 7.2;
        if (playersOnBarge) {
          const furnace = this.puzzles.find((p) => p.kind === 'barge_furnace');
          const valve = this.puzzles.find((p) => p.kind === 'barge_valve');
          const boost = furnace ? 1 + furnace.heat * 1.35 : 1;
          const speed = 2.6 * boost;
          const dz = -speed * dt;
          const nextZ = Math.max(-5.5, rt.z + dz);
          const actualDz = nextZ - rt.z;
          rt.z = nextZ;
          this.bargeZ = nextZ;
          this.bargeProgress = Math.min(1, (32 - rt.z) / (32 - -5.5));

          // Carry players & barge stations smoothly with the barge!
          for (const pl of [this.ember, this.tide]) {
            if (Math.abs(pl.z - (rt.z - actualDz)) < 7.2 && Math.abs(pl.x) < 6) {
              pl.z += actualDz;
              pl.safeZ = pl.z;
            }
          }
          if (furnace) {
            furnace.z = rt.z - 2;
            furnace.heat = Math.max(0, furnace.heat - dt * 0.25);
          }
          if (valve) {
            valve.z = rt.z - 2;
            valve.heat = Math.min(1, valve.heat + dt * 0.08 * boost);
          }
          if (rt.z <= -5.4) {
            this.bargeDocked = true;
            this.bossTriggered = true;
            this.emit({
              type: 'banner',
              text: 'KILN SANCTUARY REACHED',
              subtext: 'Ignis-VI awakens ahead!',
            });
          }
        }
      }
    }
  }

  public getGroundHeight(x: number, z: number, currentY: number): number | null {
    let bestY: number | null = null;

    for (const def of this.zone.platforms) {
      const rt = this.platforms.get(def.id);
      if (!rt || !rt.active) continue;

      let inside = false;
      if (def.shape === 'cylinder') {
        const dx = x - rt.x;
        const dz = z - rt.z;
        const r = def.radius ?? def.w * 0.5;
        if (dx * dx + dz * dz <= (r + 0.35) * (r + 0.35)) {
          inside = true;
        }
        // Rotating gear bridge arm check in local rotated frame!
        if (!inside && def.kind === 'gear') {
          const c = Math.cos(-rt.angle);
          const s = Math.sin(-rt.angle);
          const lx = dx * c - dz * s;
          const lz = dx * s + dz * c;
          const halfLen = (def.gearLength ?? 14.5) * 0.5 + 0.35;
          const halfW = (def.gearWidth ?? 4.0) * 0.5 + 0.35;
          if (Math.abs(lx) <= halfLen && Math.abs(lz) <= halfW) {
            inside = true;
          }
        }
      } else {
        if (
          Math.abs(x - rt.x) <= def.w * 0.5 + 0.32 &&
          Math.abs(z - rt.z) <= def.d * 0.5 + 0.32
        ) {
          inside = true;
        }
      }

      if (inside) {
        const surfY = rt.y;
        // Allow stepping onto surfaces at or below currentY + 1.05
        if (surfY <= currentY + 1.05 && (bestY === null || surfY > bestY)) {
          bestY = surfY;
        }
      }
    }

    // Check smooth stair ramps
    for (const r of this.zone.ramps) {
      if (Math.abs(x - r.x) <= r.w * 0.5 + 0.3 && Math.abs(z - r.z) <= r.d * 0.5 + 0.3) {
        const t =
          r.axis === 'x'
            ? Math.max(0, Math.min(1, (x - (r.x - r.w * 0.5)) / r.w))
            : Math.max(0, Math.min(1, (z - (r.z - r.d * 0.5)) / r.d));
        const rampY = r.yStart + (r.yEnd - r.yStart) * t;
        if (rampY <= currentY + 1.15 && (bestY === null || rampY > bestY)) {
          bestY = rampY;
        }
      }
    }

    return bestY;
  }

  private isBlockedByBarrier(x: number, z: number): boolean {
    for (const pz of this.puzzles) {
      if ((pz.kind === 'gate' || pz.kind === 'ice_seal') && !pz.activated) {
        if (
          Math.abs(x - pz.x) < pz.w * 0.5 + 0.55 &&
          Math.abs(z - pz.z) < pz.d * 0.5 + 0.55
        ) {
          return true;
        }
      }
    }
    return false;
  }

  private updatePlayer(p: PlayerState, inp: PlayerInput, dt: number): void {
    p.invuln = Math.max(0, p.invuln - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt * 5);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.skillCd = Math.max(0, p.skillCd - dt);
    p.primaryCd = Math.max(0, p.primaryCd - dt);
    p.castAnim = Math.max(0, p.castAnim - dt * 4.5);
    p.slamAnim = Math.max(0, p.slamAnim - dt * 3.5);
    p.emoteTimer = Math.max(0, p.emoteTimer - dt);
    p.comboResetTimer = Math.max(0, p.comboResetTimer - dt);
    if (p.comboResetTimer <= 0) p.comboStep = 0;

    // Harmonic Overdrive during Final Boss Phase 3!
    const overdrive = this.boss?.kind === 'solstice' && this.boss.phase === 3;
    const regenRate = (this.upgrades.harmonicAscension ? 26 : 19) * (overdrive ? 1.7 : 1);
    if (!p.channeling) {
      p.energy = Math.min(p.maxEnergy, p.energy + regenRate * dt);
    }

    if (p.downed) {
      p.bonding = false;
      p.channeling = false;
      p.vx *= Math.exp(-dt * 6);
      p.vz *= Math.exp(-dt * 6);
      return;
    }

    p.aimX = inp.aimX;
    p.aimZ = inp.aimZ;
    p.bonding = inp.bondDown;

    // Contextual Ping (Q)
    if (inp.pingPressed) {
      const label = p.role === 'ember' ? 'Ember: Here!' : 'Tide: Combo!';
      this.pings.push({
        id: nextDynId++,
        role: p.role,
        x: inp.aimX,
        y: p.y + 0.2,
        z: inp.aimZ,
        label,
        life: 3.5,
      });
      this.emit({ type: 'ping', kind: p.role, x: inp.aimX, y: p.y, z: inp.aimZ, text: label });
      this.emit({ type: 'sfx', kind: 'ping', x: inp.aimX, y: p.y, z: inp.aimZ });
    }

    // Movement & Dash
    const baseSpeed = (this.bothBonding ? 10.6 : 8.6) * (overdrive ? 1.15 : 1);
    const moveMag = Math.hypot(inp.moveX, inp.moveZ);
    if (moveMag > 0.05) {
      p.animTime += dt * (0.7 + moveMag * 0.6);
    }

    if (inp.dashPressed && p.dashCd <= 0) {
      const dirX = moveMag > 0.1 ? inp.moveX / moveMag : Math.sin(p.facing);
      const dirZ = moveMag > 0.1 ? inp.moveZ / moveMag : Math.cos(p.facing);
      p.dashDirX = dirX;
      p.dashDirZ = dirZ;
      p.dashTime = 0.21;
      p.dashCd = this.upgrades.harmonicAscension ? 0.65 : 0.88;
      p.invuln = Math.max(p.invuln, 0.28);
      if (p.grounded) p.vy = Math.max(p.vy, 3.2);
      this.emit({ type: 'vfx', kind: p.role === 'ember' ? 'dash_ember' : 'dash_tide', x: p.x, y: p.y + 0.5, z: p.z });
      this.emit({ type: 'sfx', kind: 'dash', x: p.x, y: p.y, z: p.z });
    }

    if (p.dashTime > 0) {
      p.dashTime -= dt;
      const dashSpd = this.bondActive ? 23 : 19.5;
      p.vx = p.dashDirX * dashSpd;
      p.vz = p.dashDirZ * dashSpd;
    } else {
      const slow = p.channeling ? 0.58 : 1.0;
      const tvx = inp.moveX * baseSpeed * slow;
      const tvz = inp.moveZ * baseSpeed * slow;
      const accel = p.grounded ? 14 : 6;
      p.vx += (tvx - p.vx) * Math.min(1, dt * accel);
      p.vz += (tvz - p.vz) * Math.min(1, dt * accel);
    }

    // Apply horizontal motion with barrier check
    const nextX = p.x + p.vx * dt;
    const nextZ = p.z + p.vz * dt;
    if (!this.isBlockedByBarrier(nextX, p.z)) p.x = nextX;
    if (!this.isBlockedByBarrier(p.x, nextZ)) p.z = nextZ;

    // Gravity & Grounding
    p.vy -= 26 * dt;
    p.y += p.vy * dt;

    const gH = this.getGroundHeight(p.x, p.z, p.y);
    if (gH !== null && p.y <= gH + 0.08 && p.vy <= 0.5) {
      p.y = gH;
      p.vy = 0;
      p.grounded = true;
      // Record safe respawn ledge (not on fragile temporary bridges if close to edge)
      p.safeX = p.x;
      p.safeY = gH;
      p.safeZ = p.z;
    } else {
      p.grounded = false;
    }

    // Graceful fall recovery (zero frustration!)
    if (p.y < this.zone.waterLevel - 1.6) {
      p.x = p.safeX;
      p.y = p.safeY + 0.6;
      p.z = p.safeZ;
      p.vx = 0;
      p.vy = 0;
      p.vz = 0;
      p.invuln = 1.2;
      p.hp = Math.max(12, p.hp - 8);
      this.emit({ type: 'vfx', kind: 'splash', x: p.x, y: p.y, z: p.z });
      this.emit({ type: 'sfx', kind: 'splash', x: p.x, y: p.y, z: p.z });
    }

    // Face cursor when attacking/channeling, else face movement direction
    const aimDx = p.aimX - p.x;
    const aimDz = p.aimZ - p.z;
    if (inp.primaryDown || inp.skillPressed || p.castAnim > 0) {
      if (Math.hypot(aimDx, aimDz) > 0.1) p.facing = Math.atan2(aimDx, aimDz);
    } else if (moveMag > 0.1) {
      p.facing = Math.atan2(inp.moveX, inp.moveZ);
    }

    // Primary Cast (Tap = 3-hit Bolt/Orb Combo; Hold > 0.24s = Solar Beam / Hydro Stream!)
    if (inp.primaryDown) {
      p.channelTime += dt;
      if (p.channelTime > 0.24 && p.energy > 4) {
        p.channeling = true;
        p.energy = Math.max(0, p.energy - 14 * dt);
      } else {
        p.channeling = false;
      }
      if (!p.channeling && p.primaryCd <= 0) {
        this.firePrimaryCombo(p);
      }
    } else {
      p.channelTime = 0;
      p.channeling = false;
    }

    // Signature Elemental Skill (Right Click!)
    if (inp.skillPressed && p.skillCd <= 0) {
      if (p.role === 'ember') {
        this.castPyreSlam(p);
      } else {
        this.castFrostPrismNova(p);
      }
    }

    // Interactive station tap (E / F) for Bells or Beacon
    if (inp.interactPressed) {
      for (const pz of this.puzzles) {
        if (pz.kind === 'bell' && Math.hypot(p.x - pz.x, p.z - pz.z) < 4.5 && pz.timer <= 0) {
          this.ringBell(pz);
        }
      }
    }
  }

  private firePrimaryCombo(p: PlayerState): void {
    const dx = p.aimX - p.x;
    const dz = p.aimZ - p.z;
    const len = Math.max(0.01, Math.hypot(dx, dz));
    const baseAngle = Math.atan2(dx, dz);

    p.castAnim = 1.0;
    p.primaryCd = p.comboStep === 2 ? 0.34 : 0.21;
    p.comboResetTimer = 0.9;
    const isFinisher = p.comboStep === 2;
    p.comboStep = (p.comboStep + 1) % 3;

    const angles = isFinisher ? [-0.22, 0, 0.22] : [0];
    for (const off of angles) {
      const a = baseAngle + off;
      const spd = p.role === 'ember' ? 21 : 19;
      this.projectiles.push({
        id: nextDynId++,
        owner: p.role,
        element: p.role === 'ember' ? 'fire' : 'water',
        x: p.x + Math.sin(a) * 0.7,
        y: p.y + 1.15,
        z: p.z + Math.cos(a) * 0.7,
        vx: Math.sin(a) * spd,
        vy: 0,
        vz: Math.cos(a) * spd,
        radius: isFinisher ? 0.56 : 0.42,
        damage: isFinisher ? 20 : 15,
        life: 1.35,
        deflectable: false,
        deflected: false,
        big: isFinisher,
      });
    }

    // Tide's 3rd combo hit spawns a shimmering Water Puddle near the target point!
    if (p.role === 'tide' && isFinisher) {
      const dist = Math.min(7.5, len);
      const px = p.x + Math.sin(baseAngle) * dist;
      const pz = p.z + Math.cos(baseAngle) * dist;
      this.spawnPuddle(px, p.y, pz, this.upgrades.solarCascade ? 3.8 : 2.9);
    }

    this.emit({ type: 'sfx', kind: p.role === 'ember' ? 'ember_bolt' : 'tide_orb', x: p.x, y: p.y, z: p.z });
  }

  private castPyreSlam(p: PlayerState): void {
    const overdrive = this.boss?.kind === 'solstice' && this.boss.phase === 3;
    p.skillMaxCd = overdrive ? 1.8 : 3.0;
    p.skillCd = p.skillMaxCd;
    p.slamAnim = 1.0;

    // Snappy forward lunge toward aim
    const dx = p.aimX - p.x;
    const dz = p.aimZ - p.z;
    const dist = Math.min(5.2, Math.hypot(dx, dz));
    const a = Math.atan2(dx, dz);
    const tx = p.x + Math.sin(a) * dist;
    const tz = p.z + Math.cos(a) * dist;
    if (!this.isBlockedByBarrier(tx, tz) && this.getGroundHeight(tx, tz, p.y + 0.5) !== null) {
      p.x = tx;
      p.z = tz;
    }

    const radius = 5.2;
    this.emit({ type: 'vfx', kind: 'pyre_slam', x: p.x, y: p.y, z: p.z });
    this.emit({ type: 'sfx', kind: 'pyre_slam', x: p.x, y: p.y, z: p.z });

    if (this.upgrades.solarCascade) {
      this.fireRings.push({
        id: nextDynId++,
        x: p.x,
        y: p.y,
        z: p.z,
        radius: 4.5,
        life: 5.5,
        maxLife: 5.5,
      });
    }

    // Check Water Puddles -> MASSIVE STEAM DETONATION + STEAM GEYSER!!
    let triggeredPuddleSteam = false;
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      const pud = this.puddles[i];
      if (Math.hypot(pud.x - p.x, pud.z - p.z) < radius + pud.radius) {
        this.triggerSteamDetonation(pud.x, pud.y, pud.z, true);
        this.puddles.splice(i, 1);
        triggeredPuddleSteam = true;
      }
    }

    // Damage enemies & trigger Steam / Crystal Shatter combos!
    for (const e of this.enemies) {
      if (e.dead) continue;
      if (Math.hypot(e.x - p.x, e.z - p.z) < radius + e.radius) {
        this.applyElementalHitToEnemy(e, 'fire', 34, true, p.x, p.z);
      }
    }

    // Damage boss
    if (this.boss && !this.boss.defeated && this.bossTriggered) {
      this.applyElementalHitToBoss(this.boss, 'fire', 42, true, p.x, p.z);
    }

    // Interact with fire puzzles (Braziers, Ice Seals, Bells, Barge Furnace, Gear Heat)
    for (const pz of this.puzzles) {
      const d = Math.hypot(pz.x - p.x, pz.z - p.z);
      if (pz.kind === 'brazier' && d < radius + 1.2 && !pz.activated) {
        pz.activated = true;
        this.emit({ type: 'vfx', kind: 'brazier_lit', x: pz.x, y: pz.y + 1, z: pz.z });
        this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
        this.addCallout(pz.x, pz.y + 2.4, pz.z, 'BRAZIER LIT!', '#ffb347');
      } else if (pz.kind === 'ice_seal' && d < radius + 2.2 && !pz.activated) {
        pz.progress = 1;
        pz.activated = true;
        this.emit({ type: 'vfx', kind: 'steam', x: pz.x, y: pz.y + 1, z: pz.z });
        this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
        this.addCallout(pz.x, pz.y + 2.4, pz.z, 'SEAL MELTED!', '#ffb347');
      } else if (pz.kind === 'bell' && d < radius + 1.8 && pz.timer <= 0) {
        this.ringBell(pz);
      } else if (pz.kind === 'barge_furnace' && d < radius + 1.5) {
        pz.heat = Math.min(1, pz.heat + 0.65);
        this.addCallout(pz.x, pz.y + 2.2, pz.z, 'FURNACE STOKED!', '#ff9238');
      } else if (pz.kind === 'gear_control' && d < radius + 1.5 && pz.targetPlatformId) {
        const plat = this.platforms.get(pz.targetPlatformId);
        if (plat) {
          plat.locked = false;
          plat.heatBoost = 1.0;
          pz.activated = false;
          this.addCallout(pz.x, pz.y + 2.2, pz.z, 'GEAR SPUN!', '#ffbe42');
        }
      }
    }

    // If Ember slams right beside Tide while Tide is wet/channeling, still give a small thermal puff!
    if (!triggeredPuddleSteam && Math.hypot(this.tide.x - p.x, this.tide.z - p.z) < 4.0) {
      this.spawnGeyser(p.x, p.y, p.z);
    }
  }

  private castFrostPrismNova(p: PlayerState): void {
    const overdrive = this.boss?.kind === 'solstice' && this.boss.phase === 3;
    p.skillMaxCd = overdrive ? 1.8 : 3.0;
    p.skillCd = p.skillMaxCd;
    p.castAnim = 1.0;

    // Place Frost Prism at cursor (clamped within 9 units of Tide)
    const dx = p.aimX - p.x;
    const dz = p.aimZ - p.z;
    const rawDist = Math.hypot(dx, dz);
    const clampedDist = Math.min(9.0, rawDist);
    const a = Math.atan2(dx, dz);
    const px = p.x + Math.sin(a) * clampedDist;
    const pz = p.z + Math.cos(a) * clampedDist;

    // Auto-orient the Frost Prism smartly toward nearest unactivated Prism Receiver OR Boss OR Tide's aim direction!
    let dirX = Math.sin(a);
    let dirZ = Math.cos(a);
    let bestRecvDist = 26;
    for (const rec of this.puzzles) {
      if (rec.kind === 'prism_receiver' && !rec.activated) {
        const rd = Math.hypot(rec.x - px, rec.z - pz);
        if (rd < bestRecvDist) {
          bestRecvDist = rd;
          dirX = (rec.x - px) / Math.max(0.1, rd);
          dirZ = (rec.z - pz) / Math.max(0.1, rd);
        }
      }
    }
    if (bestRecvDist === 26 && this.boss && !this.boss.defeated && this.bossTriggered) {
      const bd = Math.hypot(this.boss.x - px, this.boss.z - pz);
      if (bd < 24) {
        dirX = (this.boss.x - px) / Math.max(0.1, bd);
        dirZ = (this.boss.z - pz) / Math.max(0.1, bd);
      }
    }

    const maxPrisms = this.upgrades.twinPrisms ? 2 : 1;
    while (this.prisms.length >= maxPrisms) {
      this.prisms.shift();
    }
    this.prisms.push({
      id: nextDynId++,
      x: px,
      y: p.y,
      z: pz,
      dirX,
      dirZ,
      life: 16.0,
      maxLife: 16.0,
      lit: false,
    });

    const novaR = 5.6;
    this.emit({ type: 'vfx', kind: 'frost_nova', x: px, y: p.y, z: pz });
    this.emit({ type: 'sfx', kind: 'frost_nova', x: px, y: p.y, z: pz });

    // Freeze soaked enemies (and chill/soak dry ones!)
    for (const e of this.enemies) {
      if (e.dead) continue;
      if (Math.hypot(e.x - px, e.z - pz) < novaR + e.radius) {
        this.applyElementalHitToEnemy(e, 'frost', 26, true, px, pz);
      }
    }

    if (this.boss && !this.boss.defeated && this.bossTriggered) {
      this.applyElementalHitToBoss(this.boss, 'frost', 30, true, px, pz);
    }

    // Also spawn a Water Puddle beneath the nova for instant Steam combos!
    this.spawnPuddle(px, p.y, pz, this.upgrades.solarCascade ? 3.8 : 3.0);

    // Interact with Tide/Frost puzzles: Waterfalls -> Ice Bridges, Gear Controls -> LOCKED, Coral Chimes, Aqueducts, Bells!
    for (const pzObj of this.puzzles) {
      const d = Math.hypot(pzObj.x - px, pzObj.z - pz);
      if (pzObj.kind === 'waterfall' && d < Math.max(pzObj.w, pzObj.d) * 0.65 + novaR && !pzObj.activated) {
        pzObj.activated = true;
        if (pzObj.targetPlatformId) {
          const plat = this.platforms.get(pzObj.targetPlatformId);
          if (plat) plat.active = true;
        }
        this.emit({ type: 'vfx', kind: 'frost_nova', x: pzObj.x, y: pzObj.y, z: pzObj.z });
        this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pzObj.x, y: pzObj.y, z: pzObj.z });
        this.addCallout(pzObj.x, pzObj.y + 2.2, pzObj.z, 'ICE BRIDGE FROZEN!', '#6bf5ff', true);
      } else if (pzObj.kind === 'gear_control' && d < novaR + 2.0 && pzObj.targetPlatformId) {
        const plat = this.platforms.get(pzObj.targetPlatformId);
        if (plat) {
          plat.locked = true;
          pzObj.activated = true;
          this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pzObj.x, y: pzObj.y, z: pzObj.z });
          this.addCallout(pzObj.x, pzObj.y + 2.2, pzObj.z, 'GEAR BRIDGE LOCKED!', '#6bf5ff', true);
        }
      } else if (pzObj.kind === 'coral_chime' && d < novaR + 1.8 && !pzObj.activated) {
        pzObj.activated = true;
        this.emit({ type: 'sfx', kind: 'chime', x: pzObj.x, y: pzObj.y, z: pzObj.z });
        this.addCallout(pzObj.x, pzObj.y + 2.2, pzObj.z, 'CHIME RESONATED!', '#45f5ee');
      } else if (pzObj.kind === 'aqueduct' && d < novaR + 1.8 && !pzObj.activated) {
        pzObj.activated = true;
        this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pzObj.x, y: pzObj.y, z: pzObj.z });
        this.addCallout(pzObj.x, pzObj.y + 2.2, pzObj.z, 'BASIN FILLED!', '#45f5ee');
      } else if (pzObj.kind === 'magma_pool' && d < Math.max(pzObj.w, pzObj.d) * 0.6 + novaR && !pzObj.activated) {
        this.quenchMagmaPool(pzObj);
      } else if (pzObj.kind === 'bell' && d < novaR + 1.5 && pzObj.timer <= 0) {
        this.ringBell(pzObj);
      } else if (pzObj.kind === 'barge_valve' && d < novaR + 1.8) {
        pzObj.heat = 0;
        this.addCallout(pzObj.x, pzObj.y + 2.2, pzObj.z, 'VALVE COOLED!', '#45f5ee');
      }
    }
  }

  private spawnPuddle(x: number, y: number, z: number, radius: number): void {
    if (this.puddles.length >= 6) this.puddles.shift();
    this.puddles.push({
      id: nextDynId++,
      x,
      y,
      z,
      radius,
      life: 9.5,
      maxLife: 9.5,
    });
  }

  private spawnGeyser(x: number, y: number, z: number): void {
    if (this.geysers.length >= 4) this.geysers.shift();
    this.geysers.push({
      id: nextDynId++,
      x,
      y,
      z,
      radius: this.upgrades.geyserMastery ? 3.2 : 2.3,
      life: 6.5,
      maxLife: 6.5,
      power: this.upgrades.geyserMastery ? 16.5 : 13.5,
    });
  }

  private grantObsidianAegis(): void {
    if (!this.upgrades.obsidianAegis) return;
    this.ember.shield = Math.min(35, Math.max(this.ember.shield, 25));
    this.tide.shield = Math.min(35, Math.max(this.tide.shield, 25));
  }

  private grantSolsticeEnergy(): void {
    if (!this.upgrades.solsticeFury) return;
    this.ember.energy = Math.min(100, this.ember.energy + 30);
    this.tide.energy = Math.min(100, this.tide.energy + 30);
  }

  public triggerSteamDetonation(x: number, y: number, z: number, spawnGeyserToo: boolean): void {
    this.stats.steamBlasts++;
    const mult = this.upgrades.solsticeFury ? 1.5 : 1.0;
    const dmg = 58 * mult;
    const rad = this.upgrades.geyserMastery ? 7.2 : 5.8;

    this.emit({ type: 'vfx', kind: 'steam_blast', x, y, z });
    this.emit({ type: 'sfx', kind: 'steam_blast', x, y, z });
    this.emit({ type: 'combo', text: 'STEAM DETONATION!', color: '#99f8ff' });
    this.addCallout(x, y + 2.4, z, 'STEAM BLAST!', '#99f8ff', true);

    if (spawnGeyserToo) this.spawnGeyser(x, y, z);
    this.grantObsidianAegis();
    this.grantSolsticeEnergy();

    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - x, e.z - z);
      if (d < rad + e.radius) {
        e.hp -= dmg;
        e.hitFlash = 1;
        e.stunTimer = Math.max(e.stunTimer, 1.3);
        e.shielded = false;
        const nx = (e.x - x) / Math.max(0.1, d);
        const nz = (e.z - z) / Math.max(0.1, d);
        e.vx += nx * 11;
        e.vz += nz * 11;
        if (e.hp <= 0) this.killEnemy(e);
      }
    }

    if (this.boss && !this.boss.defeated && this.bossTriggered) {
      const d = Math.hypot(this.boss.x - x, this.boss.z - z);
      if (d < rad + this.boss.radius + 1.2) {
        if (this.boss.shieldType === 'bronze' || this.boss.shieldType === 'solar') {
          this.boss.shieldHp = Math.max(0, this.boss.shieldHp - 95 * mult);
          if (this.boss.shieldHp <= 0) {
            this.boss.staggerTimer = 3.2;
            this.addCallout(this.boss.x, this.boss.y + 4, this.boss.z, 'ARMOR CRACKED!', '#ffe08a', true);
          }
        }
        this.boss.hp -= dmg * 1.15;
        this.boss.hitFlash = 1;
        this.checkBossDefeated();
      }
    }
  }

  private triggerCrystalShatter(x: number, y: number, z: number, primaryEnemy?: EnemyState): void {
    this.stats.crystalShatters++;
    const mult = (this.upgrades.shatterResonance ? 1.45 : 1.0) * (this.upgrades.solsticeFury ? 1.5 : 1.0);
    const dmg = 95 * mult;

    this.emit({ type: 'vfx', kind: 'crystal_shatter', x, y, z });
    this.emit({ type: 'sfx', kind: 'crystal_shatter', x, y, z });
    this.emit({ type: 'combo', text: 'CRYSTAL SHATTER 3x!', color: '#7ef7ff' });
    this.addCallout(x, y + 2.6, z, 'SHATTER 3x!', '#7ef7ff', true);
    this.grantSolsticeEnergy();

    if (primaryEnemy && !primaryEnemy.dead) {
      primaryEnemy.frozenTimer = 0;
      primaryEnemy.shielded = false;
      primaryEnemy.hp -= dmg;
      primaryEnemy.hitFlash = 1;
      if (primaryEnemy.hp <= 0) this.killEnemy(primaryEnemy);
    }

    // Secondary AoE shatter shards
    const shardRad = this.upgrades.shatterResonance ? 7.0 : 4.2;
    for (const e of this.enemies) {
      if (e.dead || e === primaryEnemy) continue;
      if (Math.hypot(e.x - x, e.z - z) < shardRad) {
        e.hp -= dmg * 0.45;
        e.hitFlash = 1;
        e.wetTimer = 5.0;
        if (e.hp <= 0) this.killEnemy(e);
      }
    }
  }

  private quenchMagmaPool(pz: PuzzleRuntime): void {
    pz.activated = true;
    pz.progress = 1;
    this.stats.obsidiansQuenched++;
    if (pz.targetPlatformId) {
      const plat = this.platforms.get(pz.targetPlatformId);
      if (plat) plat.active = true;
    }
    this.grantObsidianAegis();
    this.emit({ type: 'vfx', kind: 'obsidian_quench', x: pz.x, y: pz.y, z: pz.z });
    this.emit({ type: 'sfx', kind: 'obsidian_quench', x: pz.x, y: pz.y, z: pz.z });
    this.emit({ type: 'combo', text: 'OBSIDIAN BRIDGE QUENCHED!', color: '#b878ff' });
    this.addCallout(pz.x, pz.y + 2.2, pz.z, 'OBSIDIAN FORGED!', '#c494ff', true);
  }

  private ringBell(pz: PuzzleRuntime): void {
    pz.timer = 4.5;
    this.emit({ type: 'vfx', kind: 'bell_ring', x: pz.x, y: pz.y + 2, z: pz.z });
    this.emit({ type: 'sfx', kind: 'bell_ring', x: pz.x, y: pz.y, z: pz.z });
    this.addCallout(pz.x, pz.y + 3.8, pz.z, 'RESONANT CHIME!', '#ffe08a', true);

    // Stun Bellkeeper & shatter its bronze ward!
    if (this.boss && !this.boss.defeated && this.boss.kind === 'bellkeeper') {
      this.boss.shieldHp = 0;
      this.boss.staggerTimer = 4.0;
      this.boss.hp -= 55;
      this.boss.hitFlash = 1;
      this.addCallout(this.boss.x, this.boss.y + 4.4, this.boss.z, 'BELL STUNNED!', '#ffe08a', true);
      this.checkBossDefeated();
    }
  }

  private applyElementalHitToEnemy(
    e: EnemyState,
    element: 'fire' | 'water' | 'frost' | 'prismatic',
    rawDamage: number,
    isHeavy: boolean,
    fromX: number,
    fromZ: number,
  ): void {
    // Glass Knight frontal shield check (flank, heavy combo, or Prismatic Beam bypasses it!)
    if (e.shielded && element !== 'prismatic' && !isHeavy) {
      const toHitX = fromX - e.x;
      const toHitZ = fromZ - e.z;
      const dot = toHitX * Math.sin(e.facing) + toHitZ * Math.cos(e.facing);
      if (dot > 0.35) {
        this.addCallout(e.x, e.y + 2.2, e.z, 'BLOCKED! FLANK OR PRISM', '#8ef7ff');
        this.emit({ type: 'sfx', kind: 'clang', x: e.x, y: e.y, z: e.z });
        return;
      }
    }

    // Co-op Elemental Chemistry!!
    if (element === 'fire' && e.frozenTimer > 0) {
      this.triggerCrystalShatter(e.x, e.y, e.z, e);
      return;
    }
    if (element === 'fire' && e.wetTimer > 0) {
      e.wetTimer = 0;
      this.triggerSteamDetonation(e.x, e.y, e.z, isHeavy);
      return;
    }
    if ((element === 'water' || element === 'frost') && e.burnTimer > 0) {
      e.burnTimer = 0;
      this.triggerSteamDetonation(e.x, e.y, e.z, false);
      return;
    }

    let dmg = rawDamage;
    if (e.kind === 'cinder_wisp' && element === 'fire') dmg *= 0.25;
    if (e.kind === 'cinder_wisp' && (element === 'water' || element === 'frost')) dmg *= 1.8;
    if (e.kind === 'frost_sentinel' && (element === 'water' || element === 'frost')) dmg *= 0.35;
    if (e.kind === 'frost_sentinel' && element === 'fire') {
      dmg *= 1.6;
      e.wetTimer = 5.0; // melting frost sentinel soaks it for an immediate Steam Blast!
    }
    if (e.kind === 'magma_beetle' && (element === 'water' || element === 'frost')) {
      if (e.quenchedTimer <= 0) {
        e.quenchedTimer = 7.0;
        this.stats.obsidiansQuenched++;
        this.emit({ type: 'vfx', kind: 'obsidian_quench', x: e.x, y: e.y, z: e.z });
        this.addCallout(e.x, e.y + 2.4, e.z, 'SHELL QUENCHED!', '#c494ff');
      }
    }
    if (e.kind === 'magma_beetle' && e.quenchedTimer > 0 && element === 'fire') {
      dmg *= 2.2;
    }
    if (element === 'prismatic') {
      e.shielded = false;
      dmg *= 1.45;
    }

    if (element === 'water') e.wetTimer = 6.5;
    if (element === 'fire') e.burnTimer = 4.0;
    if (element === 'frost') {
      if (e.wetTimer > 0 || isHeavy) {
        e.frozenTimer = 4.5;
        e.wetTimer = 0;
        this.addCallout(e.x, e.y + 2.4, e.z, 'FROZEN!', '#8ef7ff');
      } else {
        e.wetTimer = 6.0;
      }
    }

    e.hp -= dmg;
    e.hitFlash = 1.0;
    if (e.hp <= 0) this.killEnemy(e);
  }

  private killEnemy(e: EnemyState): void {
    if (e.dead) return;
    e.dead = true;
    this.stats.enemiesDefeated++;
    this.emit({ type: 'vfx', kind: 'enemy_death', x: e.x, y: e.y + 1, z: e.z });
    this.emit({ type: 'sfx', kind: 'enemy_death', x: e.x, y: e.y, z: e.z });
  }

  private applyElementalHitToBoss(
    b: BossState,
    element: 'fire' | 'water' | 'frost' | 'prismatic' | 'deflect',
    rawDamage: number,
    isHeavy: boolean,
    fromX: number,
    fromZ: number,
  ): void {
    // Check Twin Warden (Mare) hit if Act IV Boss
    if (b.kind === 'twin_wardens' && b.twinX !== undefined && b.twinZ !== undefined && (b.twinHp ?? 0) > 0) {
      const dTwin = Math.hypot(fromX - b.twinX, fromZ - b.twinZ);
      const dMain = Math.hypot(fromX - b.x, fromZ - b.z);
      if (dTwin < dMain && dTwin < 9) {
        const mult = element === 'fire' || element === 'prismatic' || element === 'deflect' ? 1.55 : 0.45;
        b.twinHp = Math.max(0, (b.twinHp ?? 0) - rawDamage * mult);
        b.hitFlash = 1;
        this.checkBossDefeated();
        return;
      }
    }

    if (element === 'deflect') {
      const mult = this.upgrades.auroraOvercharge ? 2.0 : 1.0;
      b.shieldHp = Math.max(0, b.shieldHp - 130 * mult);
      b.hp -= rawDamage * mult;
      b.staggerTimer = Math.max(b.staggerTimer, 2.8);
      b.hitFlash = 1;
      this.addCallout(b.x, b.y + 4.4, b.z, 'DEFLECT STAGGER!', '#ffe08a', true);
      this.checkBossDefeated();
      return;
    }

    // Boss Elemental Chemistry!
    if (element === 'fire' && b.wetTimer > 0) {
      b.wetTimer = 0;
      this.triggerSteamDetonation(b.x, b.y + 1.2, b.z, isHeavy);
      return;
    }
    if ((element === 'water' || element === 'frost') && b.burnTimer > 0) {
      b.burnTimer = 0;
      this.triggerSteamDetonation(b.x, b.y + 1.2, b.z, false);
      return;
    }

    if (element === 'water' || element === 'frost') b.wetTimer = 5.5;
    if (element === 'fire') b.burnTimer = 4.5;

    let dmg = rawDamage;
    if (b.staggerTimer > 0) dmg *= 1.5;

    // Polarity Ward Mechanics!
    if (b.shieldType !== 'none' && b.shieldHp > 0) {
      const breaksShield =
        (b.shieldType === 'solar' && (element === 'water' || element === 'frost' || element === 'prismatic')) ||
        (b.shieldType === 'lunar' && (element === 'fire' || element === 'prismatic')) ||
        (b.shieldType === 'mirror' && element === 'prismatic') ||
        (b.shieldType === 'bronze' && isHeavy);

      if (breaksShield) {
        b.shieldHp = Math.max(0, b.shieldHp - rawDamage * 1.4);
        dmg *= 0.8;
        if (b.shieldHp <= 0) {
          b.staggerTimer = 3.2;
          this.emit({ type: 'vfx', kind: 'crystal_shatter', x: b.x, y: b.y + 2, z: b.z });
          this.addCallout(b.x, b.y + 4.5, b.z, 'WARD SHATTERED!', '#ffe08a', true);
        }
      } else {
        dmg *= 0.35;
      }
    }

    b.hp -= dmg;
    b.hitFlash = 1;
    this.checkBossDefeated();
  }

  private checkBossDefeated(): void {
    if (!this.boss || this.boss.defeated) return;
    const defeated =
      this.boss.kind === 'twin_wardens'
        ? this.boss.hp <= 0 && (this.boss.twinHp ?? 0) <= 0
        : this.boss.hp <= 0;
    if (defeated) {
      this.boss.hp = 0;
      this.boss.defeated = true;
      this.stats.bossesDefeated++;
      this.emit({ type: 'vfx', kind: 'boss_defeat', x: this.boss.x, y: this.boss.y + 2, z: this.boss.z });
      this.emit({ type: 'sfx', kind: 'victory_chime', x: this.boss.x, y: this.boss.y, z: this.boss.z });
      this.emit({
        type: 'banner',
        text: `${this.boss.name} VANQUISHED!`,
        subtext: 'Step onto the Sundial Portal ahead!',
      });
    }
  }

  private updateAuroraBond(dt: number): void {
    const dist = Math.hypot(this.ember.x - this.tide.x, this.ember.z - this.tide.z);
    const eitherBonding = (this.ember.bonding || this.tide.bonding) && dist < 18.5;
    this.bothBonding = this.ember.bonding && this.tide.bonding && dist < 18.5;
    this.bondActive = eitherBonding;

    // Revive downed brother via proximity OR Aurora Tether winch!
    for (const [rescuer, downed] of [
      [this.ember, this.tide],
      [this.tide, this.ember],
    ] as [PlayerState, PlayerState][]) {
      if (downed.downed && !rescuer.downed) {
        const d = Math.hypot(rescuer.x - downed.x, rescuer.z - downed.z);
        if (d < 4.5 || (rescuer.bonding && d < 15)) {
          // Winch brother gently toward rescuer when bonding!
          if (rescuer.bonding && d > 2.6) {
            const nx = (rescuer.x - downed.x) / d;
            const nz = (rescuer.z - downed.z) / d;
            downed.x += nx * 7.5 * dt;
            downed.z += nz * 7.5 * dt;
          }
          downed.reviveProgress += dt * (rescuer.bonding ? 0.72 : 0.55);
          if (downed.reviveProgress >= 1) {
            downed.downed = false;
            downed.reviveProgress = 0;
            downed.hp = Math.round(downed.maxHp * 0.65);
            downed.invuln = 2.0;
            this.stats.brotherRevives++;
            this.emit({ type: 'vfx', kind: 'revive', x: downed.x, y: downed.y + 1, z: downed.z });
            this.emit({ type: 'sfx', kind: 'revive', x: downed.x, y: downed.y, z: downed.z });
            this.emit({ type: 'combo', text: 'BROTHER RESCUED!', color: '#ffe08a' });
            this.addCallout(downed.x, downed.y + 2.6, downed.z, 'REVIVED!', '#ffe08a', true);
          }
        } else {
          downed.reviveProgress = Math.max(0, downed.reviveProgress - dt * 0.25);
        }
      }
    }

    if (!this.bondActive || this.ember.downed || this.tide.downed) return;

    // 1. AURORA DEFLECT: Any deflectable enemy/boss projectile crossing the braided tether bounces back!
    for (const proj of this.projectiles) {
      if ((proj.owner !== 'enemy' && proj.owner !== 'boss') || !proj.deflectable || proj.deflected) continue;
      const segD = distPointToSegment2D(proj.x, proj.z, this.ember.x, this.ember.z, this.tide.x, this.tide.z);
      if (segD < proj.radius + 0.95) {
        proj.deflected = true;
        proj.owner = 'ember';
        proj.life = 3.2;
        proj.damage = proj.big ? 115 : 58;
        // Aim straight back at boss or nearest enemy!
        let tx = proj.x - proj.vx;
        let tz = proj.z - proj.vz;
        if (this.boss && !this.boss.defeated && this.bossTriggered) {
          tx = this.boss.x;
          tz = this.boss.z;
        }
        const dx = tx - proj.x;
        const dz = tz - proj.z;
        const l = Math.max(0.1, Math.hypot(dx, dz));
        proj.vx = (dx / l) * 24;
        proj.vz = (dz / l) * 24;
        this.stats.projectilesDeflected++;
        this.emit({ type: 'vfx', kind: 'deflect', x: proj.x, y: proj.y, z: proj.z });
        this.emit({ type: 'sfx', kind: 'deflect', x: proj.x, y: proj.y, z: proj.z });
        this.emit({ type: 'combo', text: 'AURORA DEFLECT!', color: '#ffe48a' });
        this.addCallout(proj.x, proj.y + 1.8, proj.z, 'DEFLECTED!', '#ffe48a', true);
      }
    }

    // 2. CLOTHESLINE / AURORA OVERCHARGE: Trip & zap enemies caught across the ribbon!
    for (const e of this.enemies) {
      if (e.dead) continue;
      const segD = distPointToSegment2D(e.x, e.z, this.ember.x, this.ember.z, this.tide.x, this.tide.z);
      if (segD < e.radius + 0.55) {
        if (e.stunTimer <= 0) {
          e.stunTimer = 1.1;
          e.shielded = false;
          this.addCallout(e.x, e.y + 2.2, e.z, 'TRIPPED!', '#ffe08a');
        }
        if (this.upgrades.auroraOvercharge) {
          e.hp -= 38 * dt;
          e.hitFlash = 0.6;
          if (e.hp <= 0) this.killEnemy(e);
        }
      }
    }
  }

  private updateBeams(dt: number): void {
    for (const pr of this.prisms) pr.lit = false;
    for (const pz of this.puzzles) pz.litByBeam = false;

    // 1. Tide continuous Hydro Stream (quenches lava, fills aqueducts, soaks foes)
    if (this.tide.channeling && !this.tide.downed) {
      const dx = this.tide.aimX - this.tide.x;
      const dz = this.tide.aimZ - this.tide.z;
      const l = Math.max(0.01, Math.hypot(dx, dz));
      const nx = dx / l;
      const nz = dz / l;
      const len = 11.5;
      const x2 = this.tide.x + nx * len;
      const z2 = this.tide.z + nz * len;
      this.beams.push({
        x1: this.tide.x,
        y1: this.tide.y + 1.25,
        z1: this.tide.z,
        x2,
        y2: this.tide.y + 1.0,
        z2,
        color: 'hydro',
        width: 0.42,
      });

      // Quench Magma Pools & Fill Aqueducts & Cool Barge Valve
      for (const pz of this.puzzles) {
        const d = distPointToSegment2D(pz.x, pz.z, this.tide.x, this.tide.z, x2, z2);
        if (pz.kind === 'magma_pool' && d < Math.max(pz.w, pz.d) * 0.55 && !pz.activated) {
          pz.progress = Math.min(1, pz.progress + dt * 1.4);
          if (pz.progress >= 1) this.quenchMagmaPool(pz);
        } else if (pz.kind === 'aqueduct' && d < 2.2 && !pz.activated) {
          pz.activated = true;
          this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
          this.addCallout(pz.x, pz.y + 2.2, pz.z, 'BASIN FILLED!', '#45f5ee');
        } else if (pz.kind === 'barge_valve' && d < 2.2) {
          pz.heat = Math.max(0, pz.heat - dt * 1.6);
        }
      }

      // Soak & damage enemies along Hydro Stream
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (distPointToSegment2D(e.x, e.z, this.tide.x, this.tide.z, x2, z2) < e.radius + 0.85) {
          this.applyElementalHitToEnemy(e, 'water', 26 * dt, false, this.tide.x, this.tide.z);
        }
      }
      if (this.boss && !this.boss.defeated && this.bossTriggered) {
        if (distPointToSegment2D(this.boss.x, this.boss.z, this.tide.x, this.tide.z, x2, z2) < this.boss.radius + 0.9) {
          this.applyElementalHitToBoss(this.boss, 'water', 28 * dt, false, this.tide.x, this.tide.z);
        }
      }
    }

    // 2. Solar Beam Sources: Ember channeling + Zone Prism Emitters!
    const solarSources: Array<{ x: number; y: number; z: number; dx: number; dz: number; fromPlayer: boolean }> = [];
    if (this.ember.channeling && !this.ember.downed) {
      const dx = this.ember.aimX - this.ember.x;
      const dz = this.ember.aimZ - this.ember.z;
      const l = Math.max(0.01, Math.hypot(dx, dz));
      solarSources.push({
        x: this.ember.x,
        y: this.ember.y + 1.25,
        z: this.ember.z,
        dx: dx / l,
        dz: dz / l,
        fromPlayer: true,
      });
    }
    for (const pz of this.puzzles) {
      if (pz.kind === 'prism_emitter') {
        solarSources.push({
          x: pz.x,
          y: pz.y + 1.9,
          z: pz.z,
          dx: pz.dirX,
          dz: pz.dirZ,
          fromPlayer: false,
        });
      }
    }

    for (const src of solarSources) {
      this.traceSolarRay(src.x, src.y, src.z, src.dx, src.dz, 24, 0, src.fromPlayer, dt, new Set());
    }
  }

  private traceSolarRay(
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dz: number,
    maxLen: number,
    bounceDepth: number,
    fromPlayer: boolean,
    dt: number,
    visitedPrisms: Set<number>,
  ): void {
    // Check if ray intersects a Tide Frost Prism!
    let hitPrism: FrostPrism | null = null;
    let bestT = maxLen;

    for (const pr of this.prisms) {
      if (visitedPrisms.has(pr.id)) continue;
      const rx = pr.x - ox;
      const rz = pr.z - oz;
      const proj = rx * dx + rz * dz;
      if (proj > 0.5 && proj < bestT) {
        const perp = Math.abs(rx * -dz + rz * dx);
        if (perp < 1.9) {
          bestT = proj;
          hitPrism = pr;
        }
      }
    }

    const x2 = ox + dx * bestT;
    const z2 = oz + dz * bestT;
    const isPrismatic = bounceDepth > 0;

    this.beams.push({
      x1: ox,
      y1: oy,
      z1: oz,
      x2,
      y2: oy,
      z2,
      color: isPrismatic ? 'prismatic' : 'solar',
      width: isPrismatic ? 0.52 : 0.34,
    });

    // Check Prism Receivers, Ice Seals, Braziers along beam
    for (const pz of this.puzzles) {
      const segD = distPointToSegment2D(pz.x, pz.z, ox, oz, x2, z2);
      if (pz.kind === 'prism_receiver' && segD < pz.radius + 0.65 && (isPrismatic || fromPlayer)) {
        pz.litByBeam = true;
        if (!pz.activated) {
          pz.progress += dt * 1.3;
          if (pz.progress >= 1) {
            pz.activated = true;
            this.stats.prismHits++;
            this.emit({ type: 'vfx', kind: 'prism_unlock', x: pz.x, y: pz.y + 2, z: pz.z });
            this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
            this.emit({ type: 'combo', text: 'PRISM REFRACTION!', color: '#7ef7ff' });
            this.addCallout(pz.x, pz.y + 2.5, pz.z, 'PRISM UNLOCKED!', '#7ef7ff', true);
            // In Final Boss Phase 2, unlocking arena Prism Receivers staggers Solstice!
            if (this.boss && !this.boss.defeated && this.boss.kind === 'solstice') {
              this.boss.shieldHp = 0;
              this.boss.staggerTimer = 3.8;
              this.boss.hp -= 120;
              this.addCallout(this.boss.x, this.boss.y + 4.4, this.boss.z, 'ECLIPSE OVERLOADED!', '#ffe08a', true);
              this.checkBossDefeated();
            }
          }
        }
      } else if (pz.kind === 'brazier' && segD < 1.8 && !pz.activated) {
        pz.activated = true;
        this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
      } else if (pz.kind === 'ice_seal' && segD < 2.2 && !pz.activated) {
        pz.progress = Math.min(1, pz.progress + dt * 1.4);
        if (pz.progress >= 1) {
          pz.activated = true;
          this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
        }
      }
    }

    // Damage enemies & bosses along beam (Refracted Prismatic Beam deals HUGE shield-piercing DPS!)
    const dps = isPrismatic ? 78 : fromPlayer ? 36 : 0;
    if (dps > 0) {
      for (const e of this.enemies) {
        if (e.dead) continue;
        if (distPointToSegment2D(e.x, e.z, ox, oz, x2, z2) < e.radius + 0.7) {
          this.applyElementalHitToEnemy(e, isPrismatic ? 'prismatic' : 'fire', dps * dt, false, ox, oz);
        }
      }
      if (this.boss && !this.boss.defeated && this.bossTriggered) {
        if (distPointToSegment2D(this.boss.x, this.boss.z, ox, oz, x2, z2) < this.boss.radius + 0.8) {
          this.applyElementalHitToBoss(this.boss, isPrismatic ? 'prismatic' : 'fire', dps * dt, false, ox, oz);
        }
      }
    }

    // Recurse refraction through Frost Prism!
    if (hitPrism && bounceDepth < 3) {
      hitPrism.lit = true;
      visitedPrisms.add(hitPrism.id);
      this.traceSolarRay(hitPrism.x, oy, hitPrism.z, hitPrism.dirX, hitPrism.dirZ, 26, bounceDepth + 1, true, dt, visitedPrisms);
    }
  }

  private updateWorldFields(dt: number): void {
    for (let i = this.puddles.length - 1; i >= 0; i--) {
      const pud = this.puddles[i];
      pud.life -= dt;
      for (const e of this.enemies) {
        if (!e.dead && Math.hypot(e.x - pud.x, e.z - pud.z) < pud.radius + e.radius) {
          e.wetTimer = Math.max(e.wetTimer, 4.0);
        }
      }
      if (pud.life <= 0) this.puddles.splice(i, 1);
    }

    for (let i = this.geysers.length - 1; i >= 0; i--) {
      const g = this.geysers[i];
      g.life -= dt;
      // Launch players joyfully skyward!
      for (const pl of [this.ember, this.tide]) {
        if (!pl.downed && pl.vy <= 2.5 && Math.hypot(pl.x - g.x, pl.z - g.z) < g.radius && Math.abs(pl.y - g.y) < 2.2) {
          pl.vy = g.power;
          pl.grounded = false;
          this.stats.geyserLaunches++;
          if (this.upgrades.geyserMastery) {
            pl.hp = Math.min(pl.maxHp, pl.hp + 14);
          }
          this.emit({ type: 'sfx', kind: 'geyser', x: g.x, y: g.y, z: g.z });
          this.addCallout(pl.x, pl.y + 2.2, pl.z, 'GEYSER LAUNCH!', '#99f8ff');
        }
      }
      if (g.life <= 0) this.geysers.splice(i, 1);
    }

    for (let i = this.prisms.length - 1; i >= 0; i--) {
      this.prisms[i].life -= dt;
      if (this.prisms[i].life <= 0) this.prisms.splice(i, 1);
    }

    for (let i = this.fireRings.length - 1; i >= 0; i--) {
      const r = this.fireRings[i];
      r.life -= dt;
      for (const e of this.enemies) {
        if (!e.dead && Math.hypot(e.x - r.x, e.z - r.z) < r.radius + e.radius) {
          e.burnTimer = Math.max(e.burnTimer, 3.0);
          e.hp -= 20 * dt;
          if (e.hp <= 0) this.killEnemy(e);
        }
      }
      if (r.life <= 0) this.fireRings.splice(i, 1);
    }
  }

  private updatePuzzles(dt: number): void {
    const byId = new Map(this.puzzles.map((p) => [p.id, p]));

    for (const pz of this.puzzles) {
      if (pz.timer > 0) pz.timer = Math.max(0, pz.timer - dt);

      if (pz.kind === 'plate') {
        const emberOn = !this.ember.downed && Math.hypot(this.ember.x - pz.x, this.ember.z - pz.z) < pz.radius + 0.6;
        const tideOn = !this.tide.downed && Math.hypot(this.tide.x - pz.x, this.tide.z - pz.z) < pz.radius + 0.6;
        const ok =
          pz.requiresRole === 'ember' ? emberOn : pz.requiresRole === 'tide' ? tideOn : emberOn || tideOn;
        if (ok) {
          pz.activated = true; // Latch on once stepped on together or keep smooth!
        }
      } else if (pz.kind === 'gate' && !pz.activated) {
        const allOk = pz.linkedIds.length > 0 && pz.linkedIds.every((id) => byId.get(id)?.activated);
        if (allOk) {
          pz.activated = true;
          if (pz.targetPlatformId) {
            const plat = this.platforms.get(pz.targetPlatformId);
            if (plat) plat.active = true;
          }
          this.emit({ type: 'vfx', kind: 'gate_open', x: pz.x, y: pz.y + 1.5, z: pz.z });
          this.emit({ type: 'sfx', kind: 'gate_open', x: pz.x, y: pz.y, z: pz.z });
          this.addCallout(pz.x, pz.y + 2.8, pz.z, 'WAY UNLOCKED!', '#ffe08a', true);
        }
      } else if (pz.kind === 'relic' && !pz.activated) {
        const nearE = Math.hypot(this.ember.x - pz.x, this.ember.z - pz.z) < 2.2;
        const nearT = Math.hypot(this.tide.x - pz.x, this.tide.z - pz.z) < 2.2;
        if (nearE || nearT) {
          pz.activated = true;
          if (pz.relicIndex !== undefined && !this.stats.relicsFound.includes(pz.relicIndex)) {
            this.stats.relicsFound.push(pz.relicIndex);
          }
          // Heal both spirits on relic pickup!
          this.ember.hp = Math.min(this.ember.maxHp, this.ember.hp + 30);
          this.tide.hp = Math.min(this.tide.maxHp, this.tide.hp + 30);
          this.emit({
            type: 'relic',
            text: pz.label ?? 'Ancient Relic Found!',
            subtext: `${this.stats.relicsFound.length} / 10 Relics Discovered`,
            x: pz.x,
            y: pz.y + 1.5,
            z: pz.z,
          });
          this.emit({ type: 'sfx', kind: 'relic', x: pz.x, y: pz.y, z: pz.z });
        }
      } else if (pz.kind === 'portal') {
        const combatClear = this.isZoneCombatClear();
        pz.activated = combatClear;
        if (combatClear && this.portalCooldown <= 0) {
          const nearE = Math.hypot(this.ember.x - pz.x, this.ember.z - pz.z) < pz.radius + 0.6;
          const nearT = Math.hypot(this.tide.x - pz.x, this.tide.z - pz.z) < pz.radius + 0.6;
          if (nearE || nearT) {
            this.portalCooldown = 4.0;
            if (this.zone.shrineAfter) {
              this.emit({ type: 'shrine_open', value: this.zone.shrineAfter });
            } else {
              this.emit({ type: 'zone_complete', value: this.zoneIndex + 1 });
            }
          }
        }
      } else if (pz.kind === 'beacon' && !this.beaconLit) {
        const nearE = Math.hypot(this.ember.x - pz.x, this.ember.z - pz.z) < 5.5;
        const nearT = Math.hypot(this.tide.x - pz.x, this.tide.z - pz.z) < 5.5;
        if ((nearE || nearT) && (this.ember.bonding || this.tide.bonding || (nearE && nearT))) {
          this.beaconCharge += dt * 0.55;
          pz.progress = Math.min(1, this.beaconCharge);
          if (this.beaconCharge >= 1) {
            this.beaconLit = true;
            pz.activated = true;
            this.emit({ type: 'vfx', kind: 'beacon_ignite', x: pz.x, y: pz.y + 2, z: pz.z });
            this.emit({ type: 'sfx', kind: 'victory_chime', x: pz.x, y: pz.y, z: pz.z });
            this.emit({ type: 'victory' });
          }
        }
      }
    }
  }

  public isZoneCombatClear(): boolean {
    const aliveEnemies = this.enemies.some((e) => !e.dead);
    const wavesRemaining = this.currentWaveIndex < this.zone.waves.length;
    const bossAlive = this.boss !== null && !this.boss.defeated;
    return !aliveEnemies && !wavesRemaining && !bossAlive;
  }

  private updateWavesAndBoss(dt: number): void {
    // Trigger combat waves when either player crosses waveTriggerZ
    if (!this.waveStarted && this.zone.waves.length > 0) {
      const trig = this.zone.waveTriggerZ ?? 999;
      if (this.ember.z <= trig || this.tide.z <= trig) {
        this.waveStarted = true;
        this.spawnNextWave();
      }
    } else if (this.waveStarted && this.currentWaveIndex < this.zone.waves.length) {
      if (!this.enemies.some((e) => !e.dead)) {
        this.spawnNextWave();
      }
    }

    // Trigger boss when waves clear (or when player nears boss on barge/arena)
    if (this.boss && !this.bossTriggered) {
      const noWavesLeft = this.currentWaveIndex >= this.zone.waves.length && !this.enemies.some((e) => !e.dead);
      const dist = Math.min(
        Math.hypot(this.ember.x - this.boss.x, this.ember.z - this.boss.z),
        Math.hypot(this.tide.x - this.boss.x, this.tide.z - this.boss.z),
      );
      if (noWavesLeft && dist < (this.zone.boss?.triggerRadius ?? 28)) {
        this.bossTriggered = true;
        this.emit({ type: 'banner', text: this.boss.name, subtext: this.boss.subtitle });
        this.emit({ type: 'sfx', kind: 'boss_roar', x: this.boss.x, y: this.boss.y, z: this.boss.z });
      }
    }

    // Update living enemies
    updateEnemies(dt, this.enemies, [this.ember, this.tide], {
      spawnProjectile: (p) => this.projectiles.push({ ...p, id: nextDynId++ }),
      damagePlayer: (pl, amt, kx, kz) => this.damagePlayer(pl, amt, kx, kz),
      getGroundHeight: (x, z, y) => this.getGroundHeight(x, z, y),
      emitSfx: (kind, x, y, z) => this.emit({ type: 'sfx', kind, x, y, z }),
    });

    // Clean dead enemies after brief removal
    this.enemies = this.enemies.filter((e) => !e.dead);

    // Update boss
    if (this.boss && this.bossTriggered && !this.boss.defeated) {
      const arenaX = this.zone.boss?.x ?? 0;
      const arenaZ = (this.zone.boss?.z ?? 0) + 4;
      updateBoss(dt, this.boss, [this.ember, this.tide], {
        arenaCenterX: arenaX,
        arenaCenterZ: arenaZ,
        arenaRadius: 17,
        spawnProjectile: (p) => this.projectiles.push({ ...p, id: nextDynId++ }),
        damagePlayer: (pl, amt, kx, kz) => this.damagePlayer(pl, amt, kx, kz),
        emitPhaseBanner: (title, sub) => this.emit({ type: 'boss_phase', text: title, subtext: sub }),
        emitVfx: (kind, x, y, z) => this.emit({ type: 'vfx', kind, x, y, z }),
        emitSfx: (kind, x, y, z) => this.emit({ type: 'sfx', kind, x, y, z }),
      });
    }
  }

  private spawnNextWave(): void {
    const wave = this.zone.waves[this.currentWaveIndex];
    if (!wave) return;
    this.currentWaveIndex++;
    for (const def of wave) {
      const e = createEnemy(def);
      if (this.zone.hasBarge) {
        e.z = this.bargeZ - 4;
      }
      this.enemies.push(e);
      this.emit({ type: 'vfx', kind: 'spawn', x: e.x, y: e.y + 0.5, z: e.z });
    }
    this.emit({ type: 'sfx', kind: 'wave_horn', x: 0, y: 0, z: 0 });
  }

  private damagePlayer(p: PlayerState, amount: number, kx: number, kz: number): void {
    if (p.invuln > 0 || p.downed || p.dashTime > 0) return;
    p.invuln = 0.65;
    p.hitFlash = 1.0;

    let rem = amount;
    if (p.shield > 0) {
      const absorbed = Math.min(p.shield, rem);
      p.shield -= absorbed;
      rem -= absorbed;
    }
    p.hp = Math.max(0, p.hp - rem);
    p.vx += kx * 7.5;
    p.vz += kz * 7.5;

    this.emit({ type: 'sfx', kind: 'player_hit', x: p.x, y: p.y, z: p.z });
    if (p.hp <= 0) {
      p.downed = true;
      p.reviveProgress = 0;
      this.addCallout(p.x, p.y + 2.5, p.z, 'DOWNED! HOLD E TO RESCUE', '#ff7070', true);
      this.emit({ type: 'sfx', kind: 'downed', x: p.x, y: p.y, z: p.z });
    }
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.z += pr.vz * dt;
      if (pr.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }

      if (pr.owner === 'ember' || pr.owner === 'tide') {
        let hit = false;

        // Check puzzle targets
        for (const pz of this.puzzles) {
          const d = Math.hypot(pr.x - pz.x, pr.z - pz.z);
          if (pz.kind === 'brazier' && pr.element === 'fire' && d < 1.7 && !pz.activated) {
            pz.activated = true;
            this.emit({ type: 'vfx', kind: 'brazier_lit', x: pz.x, y: pz.y + 1, z: pz.z });
            this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
            this.addCallout(pz.x, pz.y + 2.2, pz.z, 'BRAZIER LIT!', '#ffb347');
            hit = true;
          } else if (pz.kind === 'aqueduct' && pr.element === 'water' && d < 1.9 && !pz.activated) {
            pz.activated = true;
            this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
            this.addCallout(pz.x, pz.y + 2.2, pz.z, 'BASIN FILLED!', '#45f5ee');
            hit = true;
          } else if (pz.kind === 'ice_seal' && pr.element === 'fire' && d < 2.2 && !pz.activated) {
            pz.progress += 0.35;
            if (pz.progress >= 1) {
              pz.activated = true;
              this.emit({ type: 'sfx', kind: 'puzzle_ok', x: pz.x, y: pz.y, z: pz.z });
              this.addCallout(pz.x, pz.y + 2.2, pz.z, 'SEAL MELTED!', '#ffb347');
            }
            hit = true;
          } else if (pz.kind === 'coral_chime' && pr.element === 'water' && d < 1.9 && !pz.activated) {
            pz.activated = true;
            this.emit({ type: 'sfx', kind: 'chime', x: pz.x, y: pz.y, z: pz.z });
            this.addCallout(pz.x, pz.y + 2.2, pz.z, 'CHIME RESONATED!', '#45f5ee');
            hit = true;
          } else if (pz.kind === 'bell' && d < 2.1 && pz.timer <= 0) {
            this.ringBell(pz);
            hit = true;
          } else if (pz.kind === 'barge_furnace' && pr.element === 'fire' && d < 1.9) {
            pz.heat = Math.min(1, pz.heat + 0.3);
            hit = true;
          } else if (pz.kind === 'barge_valve' && pr.element === 'water' && d < 1.9) {
            pz.heat = Math.max(0, pz.heat - 0.35);
            hit = true;
          } else if (pz.kind === 'magma_pool' && pr.element === 'water' && d < Math.max(pz.w, pz.d) * 0.55 && !pz.activated) {
            pz.progress += 0.25;
            if (pz.progress >= 1) this.quenchMagmaPool(pz);
            hit = true;
          }
        }

        // Ember bolt striking a Water Puddle -> STEAM BLAST!
        if (!hit && pr.element === 'fire') {
          for (let j = this.puddles.length - 1; j >= 0; j--) {
            const pud = this.puddles[j];
            if (Math.hypot(pr.x - pud.x, pr.z - pud.z) < pud.radius * 0.85) {
              this.triggerSteamDetonation(pud.x, pud.y, pud.z, true);
              this.puddles.splice(j, 1);
              hit = true;
              break;
            }
          }
        }

        // Hit enemies
        if (!hit) {
          for (const e of this.enemies) {
            if (e.dead) continue;
            if (Math.hypot(pr.x - e.x, pr.z - e.z) < pr.radius + e.radius) {
              const elem = pr.deflected ? 'prismatic' : pr.element === 'fire' ? 'fire' : 'water';
              this.applyElementalHitToEnemy(e, elem, pr.damage, Boolean(pr.big), pr.x - pr.vx, pr.z - pr.vz);
              this.emit({ type: 'vfx', kind: pr.element === 'fire' ? 'hit_fire' : 'hit_water', x: pr.x, y: pr.y, z: pr.z });
              hit = true;
              break;
            }
          }
        }

        // Hit boss
        if (!hit && this.boss && !this.boss.defeated && this.bossTriggered) {
          const hitMain = Math.hypot(pr.x - this.boss.x, pr.z - this.boss.z) < pr.radius + this.boss.radius;
          const hitTwin =
            this.boss.kind === 'twin_wardens' &&
            this.boss.twinX !== undefined &&
            this.boss.twinZ !== undefined &&
            (this.boss.twinHp ?? 0) > 0 &&
            Math.hypot(pr.x - this.boss.twinX, pr.z - this.boss.twinZ) < pr.radius + 2.3;
          if (hitMain || hitTwin) {
            const elem = pr.deflected ? 'deflect' : pr.element === 'fire' ? 'fire' : 'water';
            this.applyElementalHitToBoss(this.boss, elem, pr.damage, Boolean(pr.big), pr.x, pr.z);
            this.emit({ type: 'vfx', kind: pr.element === 'fire' ? 'hit_fire' : 'hit_water', x: pr.x, y: pr.y, z: pr.z });
            hit = true;
          }
        }

        if (hit && !pr.piercing) {
          this.projectiles.splice(i, 1);
        }
      } else {
        // Enemy / Boss projectile vs players
        for (const pl of [this.ember, this.tide]) {
          if (pl.downed) continue;
          if (Math.hypot(pr.x - pl.x, pr.z - pl.z) < pr.radius + 0.65 && Math.abs(pr.y - (pl.y + 1)) < 1.8) {
            const l = Math.max(0.1, Math.hypot(pr.vx, pr.vz));
            this.damagePlayer(pl, pr.damage, pr.vx / l, pr.vz / l);
            this.projectiles.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  public exportSnapshot(): NetSnapshot {
    return {
      zoneIndex: this.zoneIndex,
      time: this.time,
      waterOffsetY: this.waterOffsetY,
      bargeProgress: this.bargeProgress,
      beaconLit: this.beaconLit,
      ember: { ...this.ember },
      tide: { ...this.tide },
      platforms: [...this.platforms.entries()].map(([k, v]) => [k, { ...v }]),
      puzzles: this.puzzles.map((p) => ({ ...p })),
      enemies: this.enemies.map((e) => ({ ...e })),
      boss: this.boss ? { ...this.boss } : null,
      puddles: this.puddles.map((p) => ({ ...p })),
      geysers: this.geysers.map((g) => ({ ...g })),
      prisms: this.prisms.map((p) => ({ ...p })),
      fireRings: this.fireRings.map((r) => ({ ...r })),
      projectiles: this.projectiles.map((p) => ({ ...p })),
      beams: this.beams.map((b) => ({ ...b })),
      pings: this.pings.map((p) => ({ ...p })),
      upgrades: { ...this.upgrades },
      stats: { ...this.stats, relicsFound: [...this.stats.relicsFound] },
    };
  }

  public importSnapshot(snap: NetSnapshot, localRole: PlayerRole): void {
    if (snap.zoneIndex !== this.zoneIndex) {
      this.loadZone(snap.zoneIndex);
    }
    this.time = snap.time;
    this.waterOffsetY = snap.waterOffsetY;
    this.bargeProgress = snap.bargeProgress;
    this.beaconLit = snap.beaconLit;

    // Smooth blend for local player to absorb cross-country ping jitter, direct crisp sync for remote
    const mergePlayer = (dst: PlayerState, src: PlayerState, isLocal: boolean) => {
      if (isLocal && Math.hypot(dst.x - src.x, dst.z - src.z) < 4.5) {
        const alpha = 0.42;
        const oldX = dst.x, oldY = dst.y, oldZ = dst.z;
        Object.assign(dst, src);
        dst.x = oldX + (src.x - oldX) * alpha;
        dst.y = oldY + (src.y - oldY) * alpha;
        dst.z = oldZ + (src.z - oldZ) * alpha;
      } else {
        Object.assign(dst, src);
      }
    };
    mergePlayer(this.ember, snap.ember, localRole === 'ember');
    mergePlayer(this.tide, snap.tide, localRole === 'tide');

    this.platforms = new Map(snap.platforms);
    this.puzzles = snap.puzzles;
    this.enemies = snap.enemies;
    this.boss = snap.boss;
    this.bossTriggered = snap.boss !== null;
    this.puddles = snap.puddles;
    this.geysers = snap.geysers;
    this.prisms = snap.prisms;
    this.fireRings = snap.fireRings;
    this.projectiles = snap.projectiles;
    this.beams = snap.beams;
    this.pings = snap.pings;
    this.upgrades = snap.upgrades;
    this.stats = snap.stats;
    this.bondActive = (this.ember.bonding || this.tide.bonding) && Math.hypot(this.ember.x - this.tide.x, this.ember.z - this.tide.z) < 18.5;
  }
}

function distPointToSegment2D(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz;
  if (lenSq < 1e-6) return Math.hypot(px - ax, pz - az);
  const t = Math.max(0, Math.min(1, ((px - ax) * abx + (pz - az) * abz) / lenSq));
  return Math.hypot(px - (ax + abx * t), pz - (az + abz * t));
}
