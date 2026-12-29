import type { EnemyKind, EnemySpawnDef, EnemyState, PlayerState, Projectile } from '../types';

let nextEnemyId = 1;

export function createEnemy(def: EnemySpawnDef): EnemyState {
  const stats: Record<EnemyKind, { hp: number; radius: number; shielded?: boolean }> = {
    moss_sprite: { hp: 52, radius: 0.75 },
    shell_crab: { hp: 105, radius: 0.95 },
    briar_stalker: { hp: 78, radius: 0.85 },
    cinder_wisp: { hp: 64, radius: 0.72 },
    magma_beetle: { hp: 135, radius: 1.15 },
    glass_knight: { hp: 120, radius: 0.95, shielded: true },
    manta_shade: { hp: 76, radius: 0.95 },
    frost_sentinel: { hp: 130, radius: 1.0 },
  };
  const s = stats[def.kind];
  return {
    id: nextEnemyId++,
    kind: def.kind,
    x: def.x,
    y: def.y,
    z: def.z,
    vx: 0,
    vy: 0,
    vz: 0,
    facing: 0,
    hp: s.hp,
    maxHp: s.hp,
    radius: s.radius,
    wetTimer: 0,
    burnTimer: 0,
    frozenTimer: 0,
    quenchedTimer: 0,
    stunTimer: 0,
    shielded: Boolean(s.shielded),
    attackCd: 1.2 + Math.random() * 1.2,
    telegraphTimer: 0,
    telegraphX: 0,
    telegraphZ: 0,
    hitFlash: 0,
    animTime: Math.random() * 10,
    dead: false,
  };
}

export interface EnemyUpdateHooks {
  spawnProjectile: (p: Omit<Projectile, 'id'>) => void;
  damagePlayer: (p: PlayerState, amount: number, kx: number, kz: number) => void;
  getGroundHeight: (x: number, z: number, currentY: number) => number | null;
  emitSfx: (kind: string, x: number, y: number, z: number) => void;
}

export function updateEnemies(
  dt: number,
  enemies: EnemyState[],
  players: PlayerState[],
  hooks: EnemyUpdateHooks,
): void {
  const alivePlayers = players.filter((p) => !p.downed);

  for (const e of enemies) {
    if (e.dead) continue;
    e.animTime += dt;
    e.hitFlash = Math.max(0, e.hitFlash - dt * 5);
    e.wetTimer = Math.max(0, e.wetTimer - dt);
    e.quenchedTimer = Math.max(0, e.quenchedTimer - dt);
    e.stunTimer = Math.max(0, e.stunTimer - dt);

    if (e.burnTimer > 0) {
      e.burnTimer = Math.max(0, e.burnTimer - dt);
      e.hp -= 6.5 * dt;
      if (e.hp <= 0) {
        e.dead = true;
        continue;
      }
    }

    if (e.frozenTimer > 0) {
      e.frozenTimer = Math.max(0, e.frozenTimer - dt);
      e.vx *= Math.exp(-dt * 8);
      e.vz *= Math.exp(-dt * 8);
      continue;
    }

    if (e.stunTimer > 0) {
      e.vx *= Math.exp(-dt * 6);
      e.vz *= Math.exp(-dt * 6);
      e.x += e.vx * dt;
      e.z += e.vz * dt;
      continue;
    }

    // Pick nearest standing player
    let target: PlayerState | null = null;
    let bestD = Infinity;
    for (const p of alivePlayers) {
      const d = Math.hypot(p.x - e.x, p.z - e.z);
      if (d < bestD) {
        bestD = d;
        target = p;
      }
    }
    if (!target) continue;

    const dx = target.x - e.x;
    const dz = target.z - e.z;
    const dist = Math.max(0.01, Math.hypot(dx, dz));
    const nx = dx / dist;
    const nz = dz / dist;

    // Smoothly turn toward target (slow for glass knight so players can flank its frontal shield!)
    const desiredAngle = Math.atan2(dx, dz);
    let diff = desiredAngle - e.facing;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const turnRate = e.kind === 'glass_knight' ? 1.8 : 6.0;
    e.facing += Math.max(-turnRate * dt, Math.min(turnRate * dt, diff));

    // Telegraph execution
    if (e.telegraphTimer > 0) {
      e.telegraphTimer -= dt;
      e.vx *= Math.exp(-dt * 7);
      e.vz *= Math.exp(-dt * 7);
      if (e.telegraphTimer <= 0) {
        if (e.kind === 'briar_stalker' || e.kind === 'magma_beetle' || e.kind === 'shell_crab') {
          const lunge = e.kind === 'briar_stalker' ? 16 : 12;
          e.vx = Math.sin(e.facing) * lunge;
          e.vz = Math.cos(e.facing) * lunge;
          hooks.emitSfx('lunge', e.x, e.y, e.z);
        } else if (e.kind === 'frost_sentinel') {
          // Radial frost burst of 5 orbs
          for (let i = 0; i < 5; i++) {
            const a = e.facing + (i - 2) * 0.42;
            hooks.spawnProjectile({
              owner: 'enemy',
              element: 'frost',
              x: e.x,
              y: e.y + 1.2,
              z: e.z,
              vx: Math.sin(a) * 10.5,
              vy: 0,
              vz: Math.cos(a) * 10.5,
              radius: 0.44,
              damage: 13,
              life: 2.6,
              deflectable: i === 2,
              deflected: false,
            });
          }
          hooks.emitSfx('enemy_cast', e.x, e.y, e.z);
        } else {
          // Ranged deflectable elemental orb!
          const elem =
            e.kind === 'cinder_wisp' ? 'fire' : e.kind === 'manta_shade' ? 'lunar' : 'arcane';
          hooks.spawnProjectile({
            owner: 'enemy',
            element: elem,
            x: e.x,
            y: e.y + 1.2,
            z: e.z,
            vx: nx * 11.5,
            vy: 0,
            vz: nz * 11.5,
            radius: 0.48,
            damage: 12,
            life: 2.8,
            deflectable: true,
            deflected: false,
          });
          hooks.emitSfx('enemy_cast', e.x, e.y, e.z);
        }
      }
    } else {
      // Standard movement by archetype
      const ranged = e.kind === 'moss_sprite' || e.kind === 'cinder_wisp' || e.kind === 'manta_shade';
      const speed =
        e.kind === 'briar_stalker'
          ? 5.6
          : e.kind === 'manta_shade'
            ? 5.2
            : e.kind === 'magma_beetle' || e.kind === 'frost_sentinel'
              ? 2.8
              : 3.8;

      if (ranged) {
        const pref = 9.0;
        const radial = dist > pref + 2 ? 1 : dist < pref - 2 ? -0.6 : 0;
        const strafe = Math.sin(e.animTime * 1.4 + e.id) * 0.75;
        e.vx += ((nx * radial - nz * strafe) * speed - e.vx) * Math.min(1, dt * 4);
        e.vz += ((nz * radial + nx * strafe) * speed - e.vz) * Math.min(1, dt * 4);
      } else {
        e.vx += (nx * speed - e.vx) * Math.min(1, dt * 4.5);
        e.vz += (nz * speed - e.vz) * Math.min(1, dt * 4.5);
      }

      e.attackCd -= dt;
      if (e.attackCd <= 0 && dist < (ranged ? 17 : 7.5)) {
        e.telegraphTimer = 0.55;
        e.attackCd = ranged ? 2.6 : 2.9;
      }
    }

    // Soft enemy-enemy separation
    for (const o of enemies) {
      if (o === e || o.dead) continue;
      const sx = e.x - o.x;
      const sz = e.z - o.z;
      const sd = Math.hypot(sx, sz);
      const minD = e.radius + o.radius + 0.35;
      if (sd > 0.001 && sd < minD) {
        const push = (minD - sd) * 4 * dt;
        e.vx += (sx / sd) * push;
        e.vz += (sz / sd) * push;
      }
    }

    const nextX = e.x + e.vx * dt;
    const nextZ = e.z + e.vz * dt;
    const hover = e.kind === 'cinder_wisp' || e.kind === 'manta_shade';
    const gH = hooks.getGroundHeight(nextX, nextZ, e.y);
    if (gH !== null) {
      e.x = nextX;
      e.z = nextZ;
      e.y += (gH - e.y) * Math.min(1, dt * 10);
    } else if (hover) {
      e.x = nextX;
      e.z = nextZ;
    } else {
      // Keep grounded enemies safely on islands
      e.vx *= -0.4;
      e.vz *= -0.4;
    }

    // Melee contact damage
    for (const p of alivePlayers) {
      const pd = Math.hypot(p.x - e.x, p.z - e.z);
      if (pd < e.radius + 0.72 && Math.abs(p.y - e.y) < 1.6) {
        hooks.damagePlayer(p, 11, (p.x - e.x) / Math.max(0.1, pd), (p.z - e.z) / Math.max(0.1, pd));
      }
    }
  }
}
