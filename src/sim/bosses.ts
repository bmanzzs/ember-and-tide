import type { BossKind, BossState, PlayerState, Projectile } from '../types';

let nextBossId = 100;

export function createBoss(kind: BossKind, name: string, subtitle: string, x: number, y: number, z: number): BossState {
  const cfg: Record<
    BossKind,
    { hp: number; phases: 2 | 3; radius: number; shieldType: BossState['shieldType']; shieldHp: number }
  > = {
    bellkeeper: { hp: 560, phases: 2, radius: 2.7, shieldType: 'bronze', shieldHp: 140 },
    ignis: { hp: 780, phases: 3, radius: 2.9, shieldType: 'solar', shieldHp: 150 },
    thalassa: { hp: 860, phases: 3, radius: 3.0, shieldType: 'mirror', shieldHp: 160 },
    twin_wardens: { hp: 540, phases: 2, radius: 2.3, shieldType: 'solar', shieldHp: 110 },
    solstice: { hp: 1280, phases: 3, radius: 3.1, shieldType: 'lunar', shieldHp: 180 },
  };
  const c = cfg[kind];
  const base: BossState = {
    id: nextBossId++,
    kind,
    name,
    subtitle,
    x,
    y,
    z,
    vx: 0,
    vz: 0,
    facing: 0,
    hp: c.hp,
    maxHp: c.hp,
    phase: 1,
    maxPhases: c.phases,
    radius: c.radius,
    shieldType: c.shieldType,
    shieldHp: c.shieldHp,
    shieldMaxHp: c.shieldHp,
    wetTimer: 0,
    burnTimer: 0,
    frozenTimer: 0,
    staggerTimer: 0,
    attackTimer: 2.2,
    attackPattern: 0,
    telegraphTimer: 0,
    telegraphKind: 'none',
    telegraphAngle: 0,
    hitFlash: 0,
    animTime: 0,
    defeated: false,
  };

  if (kind === 'twin_wardens') {
    base.twinX = x + 12;
    base.twinZ = z;
    base.twinHp = 540;
    base.twinMaxHp = 540;
    base.twinStagger = 0;
  }

  return base;
}

export interface BossUpdateHooks {
  arenaCenterX: number;
  arenaCenterZ: number;
  arenaRadius: number;
  spawnProjectile: (p: Omit<Projectile, 'id'>) => void;
  damagePlayer: (p: PlayerState, amount: number, kx: number, kz: number) => void;
  emitPhaseBanner: (title: string, sub: string) => void;
  emitVfx: (kind: string, x: number, y: number, z: number) => void;
  emitSfx: (kind: string, x: number, y: number, z: number) => void;
}

export function updateBoss(
  dt: number,
  b: BossState,
  players: PlayerState[],
  hooks: BossUpdateHooks,
): void {
  if (b.defeated) return;
  b.animTime += dt;
  b.hitFlash = Math.max(0, b.hitFlash - dt * 5);
  b.wetTimer = Math.max(0, b.wetTimer - dt);
  b.burnTimer = Math.max(0, b.burnTimer - dt);
  b.frozenTimer = Math.max(0, b.frozenTimer - dt);

  // Check phase transitions
  const totalHp = b.kind === 'twin_wardens' ? Math.max(0, b.hp) + Math.max(0, b.twinHp ?? 0) : b.hp;
  const totalMax = b.kind === 'twin_wardens' ? b.maxHp + (b.twinMaxHp ?? 0) : b.maxHp;
  const ratio = totalHp / Math.max(1, totalMax);

  if (b.phase === 1 && ratio < (b.maxPhases === 3 ? 0.68 : 0.52)) {
    b.phase = 2;
    b.staggerTimer = 0;
    if (b.kind === 'solstice') {
      b.shieldType = 'solar';
      b.shieldHp = b.shieldMaxHp;
      hooks.emitPhaseBanner('PHASE II — SHATTERED ORBIT', 'Break Solar/Lunar wards & refract Prisms!');
    } else if (b.kind === 'ignis') {
      b.shieldType = 'solar';
      b.shieldHp = b.shieldMaxHp;
      hooks.emitPhaseBanner('PHASE II — MOLTEN SUN VOLLEY', 'Hold Aurora Bond (E) together to deflect Sun Orbs!');
    } else if (b.kind === 'thalassa') {
      b.shieldType = 'mirror';
      b.shieldHp = b.shieldMaxHp;
      hooks.emitPhaseBanner('PHASE II — STARLIGHT MAELSTROM', 'Refract Ember’s beam through Tide’s Frost Prism!');
    } else if (b.kind === 'bellkeeper') {
      b.shieldType = 'bronze';
      b.shieldHp = b.shieldMaxHp;
      hooks.emitPhaseBanner('PHASE II — RESONANT CHIME', 'Ring the Brass Bells or trigger Steam Blasts!');
    } else {
      hooks.emitPhaseBanner('PHASE II — CLOCKWORK OVERDRIVE', 'Synchronize your combos to shatter both Wardens!');
    }
    hooks.emitVfx('boss_phase', b.x, b.y + 2, b.z);
    hooks.emitSfx('boss_roar', b.x, b.y, b.z);
  } else if (b.phase === 2 && b.maxPhases === 3 && ratio < 0.34) {
    b.phase = 3;
    if (b.kind === 'solstice') {
      b.shieldType = 'none';
      b.shieldHp = 0;
      hooks.emitPhaseBanner('PHASE III — HARMONIC OVERDRIVE!', 'Deflect the Twin Eclipse Orbs with Aurora Bond (E)!');
    } else {
      b.shieldHp = b.shieldMaxHp * 0.7;
      hooks.emitPhaseBanner('FINAL PHASE — APEX FURY', 'Unleash every Elemental Combo!');
    }
    hooks.emitVfx('boss_phase', b.x, b.y + 2, b.z);
    hooks.emitSfx('boss_roar', b.x, b.y, b.z);
  }

  if (b.staggerTimer > 0) {
    b.staggerTimer -= dt;
    return;
  }

  const alivePlayers = players.filter((p) => !p.downed);
  if (alivePlayers.length === 0) return;

  // Pick focus player
  const target = alivePlayers[Math.floor(b.animTime * 0.25) % alivePlayers.length];
  const dx = target.x - b.x;
  const dz = target.z - b.z;
  const dist = Math.max(0.01, Math.hypot(dx, dz));
  b.facing = Math.atan2(dx, dz);

  // Graceful orbiting / stalking movement inside arena
  const orbitR = b.kind === 'bellkeeper' ? 6.5 : 8.5;
  const orbitSpeed = 0.42 + b.phase * 0.14;
  const desiredX = hooks.arenaCenterX + Math.cos(b.animTime * orbitSpeed) * orbitR;
  const desiredZ = hooks.arenaCenterZ + Math.sin(b.animTime * orbitSpeed) * orbitR;
  b.x += (desiredX - b.x) * Math.min(1, dt * 1.4);
  b.z += (desiredZ - b.z) * Math.min(1, dt * 1.4);

  // Twin Warden (Mare) orbits opposite Sol!
  if (b.kind === 'twin_wardens' && b.twinX !== undefined && b.twinZ !== undefined && (b.twinHp ?? 0) > 0) {
    const tDesX = hooks.arenaCenterX - Math.cos(b.animTime * orbitSpeed) * orbitR;
    const tDesZ = hooks.arenaCenterZ - Math.sin(b.animTime * orbitSpeed) * orbitR;
    b.twinX += (tDesX - b.twinX) * Math.min(1, dt * 1.6);
    b.twinZ += (tDesZ - b.twinZ) * Math.min(1, dt * 1.6);
  }

  // Telegraph & Attack execution
  if (b.telegraphTimer > 0) {
    b.telegraphTimer -= dt;
    if (b.telegraphTimer <= 0) {
      executeBossAttack(b, target, alivePlayers, hooks);
      b.telegraphKind = 'none';
    }
  } else {
    b.attackTimer -= dt;
    if (b.attackTimer <= 0) {
      b.attackPattern = (b.attackPattern + 1) % 3;
      if (b.attackPattern === 0) {
        b.telegraphKind = 'orbs';
        b.telegraphTimer = 0.85;
      } else if (b.attackPattern === 1) {
        b.telegraphKind = 'wave';
        b.telegraphTimer = 0.95;
      } else {
        b.telegraphKind = b.kind === 'solstice' ? 'eclipse' : 'slam';
        b.telegraphTimer = 1.05;
      }
      b.telegraphAngle = b.facing;
      b.attackTimer = Math.max(1.7, 3.2 - b.phase * 0.45);
      hooks.emitSfx('boss_charge', b.x, b.y, b.z);
    }
  }

  // Contact knockback
  for (const p of alivePlayers) {
    const pd = Math.hypot(p.x - b.x, p.z - b.z);
    if (pd < b.radius + 0.8 && Math.abs(p.y - b.y) < 2.5) {
      hooks.damagePlayer(p, 14, (p.x - b.x) / Math.max(0.1, pd), (p.z - b.z) / Math.max(0.1, pd));
    }
    if (b.kind === 'twin_wardens' && b.twinX !== undefined && b.twinZ !== undefined && (b.twinHp ?? 0) > 0) {
      const td = Math.hypot(p.x - b.twinX, p.z - b.twinZ);
      if (td < 2.4) {
        hooks.damagePlayer(p, 13, (p.x - b.twinX) / Math.max(0.1, td), (p.z - b.twinZ) / Math.max(0.1, td));
      }
    }
  }
}

function executeBossAttack(
  b: BossState,
  target: PlayerState,
  alivePlayers: PlayerState[],
  hooks: BossUpdateHooks,
): void {
  const elem =
    b.kind === 'ignis' ? 'solar' : b.kind === 'thalassa' ? 'lunar' : b.kind === 'solstice' ? (b.phase === 1 ? 'lunar' : 'solar') : 'arcane';

  if (b.telegraphKind === 'orbs') {
    // Launch glowing giant DEFLECTABLE boss orbs! Stretching Aurora Bond bounces them straight back!
    const count = b.phase === 3 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const tp = alivePlayers[i % alivePlayers.length];
      const dx = tp.x - b.x;
      const dz = tp.z - b.z;
      const d = Math.max(0.1, Math.hypot(dx, dz));
      hooks.spawnProjectile({
        owner: 'boss',
        element: i === 0 ? 'solar' : 'lunar',
        x: b.x,
        y: b.y + 1.6,
        z: b.z,
        vx: (dx / d) * 10.5,
        vy: 0,
        vz: (dz / d) * 10.5,
        radius: 0.92,
        damage: 18,
        life: 4.5,
        deflectable: true,
        deflected: false,
        big: true,
      });
    }
    hooks.emitSfx('boss_orb', b.x, b.y, b.z);
  } else if (b.telegraphKind === 'wave') {
    // Radial fan of elemental projectiles (every 3rd is deflectable!)
    const spokes = 8 + b.phase * 2;
    for (let i = 0; i < spokes; i++) {
      const a = b.telegraphAngle + (i / spokes) * Math.PI * 2;
      hooks.spawnProjectile({
        owner: 'boss',
        element: elem,
        x: b.x,
        y: b.y + 1.2,
        z: b.z,
        vx: Math.sin(a) * (8.5 + b.phase * 1.1),
        vy: 0,
        vz: Math.cos(a) * (8.5 + b.phase * 1.1),
        radius: 0.55,
        damage: 14,
        life: 3.4,
        deflectable: i % 3 === 0,
        deflected: false,
      });
    }
    if (b.kind === 'twin_wardens' && b.twinX !== undefined && b.twinZ !== undefined && (b.twinHp ?? 0) > 0) {
      for (let i = 0; i < 6; i++) {
        const a = -b.telegraphAngle + (i / 6) * Math.PI * 2;
        hooks.spawnProjectile({
          owner: 'boss',
          element: 'frost',
          x: b.twinX,
          y: b.y + 1.2,
          z: b.twinZ,
          vx: Math.sin(a) * 9.5,
          vy: 0,
          vz: Math.cos(a) * 9.5,
          radius: 0.52,
          damage: 13,
          life: 3.2,
          deflectable: i % 2 === 0,
          deflected: false,
        });
      }
    }
    hooks.emitVfx('boss_wave', b.x, b.y + 0.5, b.z);
    hooks.emitSfx('boss_slam', b.x, b.y, b.z);
  } else {
    // Ground slam / Eclipse burst + radial shockwave
    hooks.emitVfx('boss_slam', b.x, b.y + 0.3, b.z);
    hooks.emitSfx('boss_slam', b.x, b.y, b.z);
    const slamR = b.radius * 2.8;
    for (const p of alivePlayers) {
      const d = Math.hypot(p.x - b.x, p.z - b.z);
      if (d < slamR && p.y - b.y < 2.2) {
        hooks.damagePlayer(p, 18, (p.x - b.x) / Math.max(0.1, d), (p.z - b.z) / Math.max(0.1, d));
      }
    }
    // Solstice also flips Solar/Lunar shield polarity on slam in Phase 1-2!
    if (b.kind === 'solstice' && b.phase < 3 && b.shieldHp <= 0) {
      b.shieldType = b.shieldType === 'solar' ? 'lunar' : 'solar';
      b.shieldHp = b.shieldMaxHp * 0.75;
    }
    // Also fire 2 aimed orbs toward target
    const dx = target.x - b.x;
    const dz = target.z - b.z;
    const baseA = Math.atan2(dx, dz);
    for (const off of [-0.28, 0.28]) {
      const a = baseA + off;
      hooks.spawnProjectile({
        owner: 'boss',
        element: elem,
        x: b.x,
        y: b.y + 1.4,
        z: b.z,
        vx: Math.sin(a) * 11,
        vy: 0,
        vz: Math.cos(a) * 11,
        radius: 0.65,
        damage: 15,
        life: 3.2,
        deflectable: true,
        deflected: false,
      });
    }
  }
}
