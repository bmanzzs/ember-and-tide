import type { PlayerInput, PlayerRole, PuzzleRuntime } from '../types';
import type { GameSimulation } from './simulation';

/**
 * Intelligent Drop-in/Drop-out Co-op AI Spirit Partner:
 * - Automatically solves role-specific puzzles (Braziers, Aqueducts, Waterfalls, Magma Canals, Twin Plates, Frost Prisms!)
 * - Actively sets up and triggers Steam Blasts & Crystal Shatter combos with the human player
 * - Holds Aurora Bond (E) when deflectable boss orbs approach
 * - Immediately prioritizes rescuing the human if downed
 */
export function computeCompanionInput(sim: GameSimulation, aiRole: PlayerRole): PlayerInput {
  const ai = sim.getPlayer(aiRole);
  const human = sim.getPartner(aiRole);

  const out: PlayerInput = {
    moveX: 0,
    moveZ: 0,
    aimX: ai.x,
    aimZ: ai.z - 5,
    primaryDown: false,
    primaryPressed: false,
    skillPressed: false,
    dashPressed: false,
    bondDown: false,
    interactPressed: false,
    pingPressed: false,
  };

  if (ai.downed) return out;

  const moveToward = (tx: number, tz: number, stopDist = 1.6) => {
    const dx = tx - ai.x;
    const dz = tz - ai.z;
    const d = Math.hypot(dx, dz);
    if (d > stopDist) {
      out.moveX = dx / d;
      out.moveZ = dz / d;
    }
    return d;
  };

  // 1. PRIORITY ONE: Rescue downed human brother!
  if (human.downed) {
    const d = moveToward(human.x, human.z, 2.2);
    out.aimX = human.x;
    out.aimZ = human.z;
    if (d < 13) out.bondDown = true;
    if (d > 7 && ai.dashCd <= 0) out.dashPressed = true;
    return out;
  }

  // 2. Deflect incoming giant Boss Orbs with Aurora Bond!
  const distToHuman = Math.hypot(human.x - ai.x, human.z - ai.z);
  const incomingDeflectable = sim.projectiles.find(
    (p) => (p.owner === 'boss' || p.owner === 'enemy') && p.deflectable && !p.deflected && p.big,
  );
  if (incomingDeflectable && distToHuman < 16) {
    out.bondDown = true;
    out.aimX = incomingDeflectable.x;
    out.aimZ = incomingDeflectable.z;
    moveToward(human.x + 3.5, human.z, 1.5);
    return out;
  }

  // 3. Epilogue Great Beacon
  const beacon = sim.puzzles.find((p) => p.kind === 'beacon' && !p.activated);
  if (beacon) {
    const d = moveToward(beacon.x + (aiRole === 'ember' ? -2 : 2), beacon.z + 1.5, 1.8);
    if (d < 4.5) out.bondDown = true;
    return out;
  }

  // 4. Role-specific Puzzle Assistance!
  const puzzleTarget = findBestPuzzleForAI(sim, aiRole);
  if (puzzleTarget) {
    if (puzzleTarget.kind === 'plate') {
      moveToward(puzzleTarget.x, puzzleTarget.z, 0.5);
      return out;
    }
    if (puzzleTarget.kind === 'prism_receiver' && aiRole === 'tide') {
      // Find matching emitter and drop a Frost Prism at the clean 90-degree intersection!
      const emitter = sim.puzzles.find((p) => p.kind === 'prism_emitter');
      const ix = emitter ? puzzleTarget.x : (ai.x + puzzleTarget.x) * 0.5;
      const iz = emitter ? emitter.z : (ai.z + puzzleTarget.z) * 0.5;
      const d = moveToward(ix, iz + 2.5, 2.4);
      out.aimX = ix;
      out.aimZ = iz;
      if (d < 7.5 && sim.prisms.length === 0 && ai.skillCd <= 0) {
        out.skillPressed = true;
      }
      return out;
    }

    const d = moveToward(puzzleTarget.x, puzzleTarget.z + 3.8, 3.2);
    out.aimX = puzzleTarget.x;
    out.aimZ = puzzleTarget.z;
    if (d < 8.5) {
      if (
        (aiRole === 'tide' && (puzzleTarget.kind === 'waterfall' || puzzleTarget.kind === 'gear_control' || puzzleTarget.kind === 'magma_pool')) ||
        (aiRole === 'ember' && (puzzleTarget.kind === 'brazier' || puzzleTarget.kind === 'ice_seal' || puzzleTarget.kind === 'barge_furnace'))
      ) {
        if (ai.skillCd <= 0 && (puzzleTarget.kind === 'waterfall' || puzzleTarget.kind === 'gear_control' || puzzleTarget.kind === 'ice_seal')) {
          out.skillPressed = true;
        } else {
          out.primaryDown = true;
          out.primaryPressed = true;
        }
      } else {
        out.primaryDown = true;
        out.primaryPressed = true;
      }
    }
    return out;
  }

  // 5. Combat Synergy (enemies & bosses)
  let targetX: number | null = null;
  let targetZ: number | null = null;
  let wantSkill = false;

  // Prefer enemies primed for a Co-op Combo!
  let bestScore = -1;
  for (const e of sim.enemies) {
    if (e.dead) continue;
    const d = Math.hypot(e.x - ai.x, e.z - ai.z);
    if (d > 24) continue;
    let score = 26 - d;
    if (aiRole === 'ember' && (e.frozenTimer > 0 || e.wetTimer > 0)) score += 18;
    if (aiRole === 'tide' && (e.burnTimer > 0 || e.kind === 'magma_beetle' || e.kind === 'cinder_wisp')) score += 16;
    if (score > bestScore) {
      bestScore = score;
      targetX = e.x;
      targetZ = e.z;
      wantSkill =
        (aiRole === 'ember' && (e.frozenTimer > 0 || e.wetTimer > 0) && d < 6.2) ||
        (aiRole === 'tide' && e.wetTimer > 0 && d < 8.0);
    }
  }

  if (targetX === null && sim.boss && !sim.boss.defeated && sim.bossTriggered) {
    targetX = sim.boss.x;
    targetZ = sim.boss.z;
    wantSkill = ai.skillCd <= 0 && Math.hypot(targetX - ai.x, targetZ - ai.z) < 9.5;
  }

  if (targetX !== null && targetZ !== null) {
    const dx = targetX - ai.x;
    const dz = targetZ - ai.z;
    const d = Math.hypot(dx, dz);
    out.aimX = targetX;
    out.aimZ = targetZ;

    // Maintain ideal combat orbit
    const pref = aiRole === 'ember' ? 6.5 : 8.2;
    if (d > pref + 1.5) {
      out.moveX = dx / d;
      out.moveZ = dz / d;
    } else if (d < pref - 2.0) {
      out.moveX = -dx / d;
      out.moveZ = -dz / d;
    } else {
      // Strafe cleanly around enemy
      const s = Math.sin(sim.time * 1.3) >= 0 ? 1 : -1;
      out.moveX = (-dz / d) * s * 0.65;
      out.moveZ = (dx / d) * s * 0.65;
    }

    if (wantSkill && ai.skillCd <= 0) {
      out.skillPressed = true;
    } else if (d < 15) {
      out.primaryDown = true;
      out.primaryPressed = true;
    }
    return out;
  }

  // 6. Follow human brother smoothly (never wander off ledges!)
  const followX = human.x + (aiRole === 'ember' ? -2.6 : 2.6);
  const followZ = human.z + 1.4;
  const df = moveToward(followX, followZ, 2.8);
  out.aimX = human.aimX;
  out.aimZ = human.aimZ;
  if (df > 15 && sim.getGroundHeight(human.x, human.z, human.y) !== null) {
    // Graceful Spirit-Blink catchup if separated by a platform/chasm!
    ai.x = human.x + (aiRole === 'ember' ? -1.8 : 1.8);
    ai.y = human.y;
    ai.z = human.z + 1.0;
  }
  return out;
}

function findBestPuzzleForAI(sim: GameSimulation, aiRole: PlayerRole): PuzzleRuntime | null {
  const human = sim.getPartner(aiRole);
  let best: PuzzleRuntime | null = null;
  let bestD = 22;

  for (const pz of sim.puzzles) {
    if (pz.activated) continue;
    const d = Math.hypot(pz.x - human.x, pz.z - human.z);
    if (d > bestD) continue;

    const matchEmber =
      aiRole === 'ember' &&
      (pz.kind === 'brazier' ||
        pz.kind === 'ice_seal' ||
        (pz.kind === 'plate' && pz.requiresRole === 'ember') ||
        (pz.kind === 'barge_furnace' && pz.heat < 0.4));

    const matchTide =
      aiRole === 'tide' &&
      (pz.kind === 'aqueduct' ||
        pz.kind === 'waterfall' ||
        pz.kind === 'magma_pool' ||
        pz.kind === 'coral_chime' ||
        pz.kind === 'gear_control' ||
        (pz.kind === 'prism_receiver' && sim.prisms.length === 0) ||
        (pz.kind === 'plate' && pz.requiresRole === 'tide') ||
        (pz.kind === 'barge_valve' && pz.heat > 0.45));

    if (matchEmber || matchTide) {
      bestD = d;
      best = pz;
    }
  }
  return best;
}
