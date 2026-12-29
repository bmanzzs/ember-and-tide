import test from 'node:test';
import assert from 'node:assert/strict';
import { GameSimulation } from '../src/sim/simulation.ts';
import { CAMPAIGN_ZONES, UPGRADES } from '../src/world/campaign.ts';
import type { PlayerInput } from '../src/types.ts';

function idleInput(x = 0, z = 0): PlayerInput {
  return {
    moveX: 0,
    moveZ: 0,
    aimX: x,
    aimZ: z - 5,
    primaryDown: false,
    primaryPressed: false,
    skillPressed: false,
    dashPressed: false,
    bondDown: false,
    interactPressed: false,
    pingPressed: false,
  };
}

test('Campaign has 15 handcrafted zones across 5 Acts with 10 unique Relics and 5 Bosses', () => {
  assert.equal(CAMPAIGN_ZONES.length, 15);
  const acts = new Set(CAMPAIGN_ZONES.map((z) => z.act));
  assert.deepEqual([...acts].sort(), [1, 2, 3, 4, 5]);

  const relics = new Set<number>();
  const bosses: string[] = [];
  for (const z of CAMPAIGN_ZONES) {
    for (const p of z.puzzles) {
      if (p.kind === 'relic' && p.relicIndex !== undefined) relics.add(p.relicIndex);
    }
    if (z.boss) bosses.push(z.boss.kind);
  }
  assert.equal(relics.size, 10, 'Expected 10 unique hidden relics');
  assert.equal(bosses.length, 5, 'Expected 5 bosses across Acts I-V');
  assert.equal(UPGRADES.length, 8, 'Expected 4 tiers x 2 Hearth Shrine upgrades');
});

test('All 15 zones load cleanly with valid ground beneath both spirit spawns', () => {
  const sim = new GameSimulation();
  for (let i = 0; i < CAMPAIGN_ZONES.length; i++) {
    sim.loadZone(i);
    const eGround = sim.getGroundHeight(sim.ember.x, sim.ember.z, sim.ember.y + 0.2);
    const tGround = sim.getGroundHeight(sim.tide.x, sim.tide.z, sim.tide.y + 0.2);
    assert.notEqual(eGround, null, `Ember spawn floating over void in zone ${sim.zone.id}`);
    assert.notEqual(tGround, null, `Tide spawn floating over void in zone ${sim.zone.id}`);
  }
});

test('Core Co-op Combos: Steam Blast + Geyser Launch, Crystal Shatter, Obsidian Quench, Prism Refraction, Aurora Deflect', () => {
  const sim = new GameSimulation();
  sim.loadZone(0);

  // 1. Tide creates a Frost Prism + Water Puddle -> Ember Pyre Slam triggers STEAM DETONATION & spawns Steam Geyser
  sim.ember.x = 0; sim.ember.z = 22;
  sim.tide.x = 2; sim.tide.z = 22;
  const tideSkill = { ...idleInput(0, 20), aimX: 0, aimZ: 20, skillPressed: true };
  sim.step(0.016, idleInput(0, 22), tideSkill, true);
  assert.equal(sim.prisms.length, 1, 'Tide should drop a Frost Prism');
  assert.ok(sim.puddles.length >= 1, 'Tide skill should spawn a Water Puddle');

  const emberSlam = { ...idleInput(0, 20), aimX: 0, aimZ: 20, skillPressed: true };
  sim.step(0.016, emberSlam, idleInput(2, 22), true);
  assert.ok(sim.stats.steamBlasts >= 1, 'Ember Pyre Slam on Tide puddle must trigger Steam Blast');
  assert.ok(sim.geysers.length >= 1, 'Steam Blast must spawn a Steam Geyser');

  // 2. Obsidian Quench in Act II Zone 2-1
  sim.loadZone(3);
  sim.tide.x = 0; sim.tide.z = 17;
  const magmaBridge = sim.platforms.get('p-obs1');
  assert.equal(magmaBridge?.active, false, 'Obsidian bridge starts unquenched');
  sim.step(0.016, idleInput(-3, 20), { ...idleInput(0, 12), aimX: 0, aimZ: 12, skillPressed: true }, true);
  assert.equal(sim.platforms.get('p-obs1')?.active, true, 'Tide should quench magma canal into solid Obsidian bridge');
  assert.ok(sim.stats.obsidiansQuenched >= 1);

  // 3. Prism Refraction in Act II Zone 2-2 (Emitter East -> Tide Frost Prism at (0,12) -> Receiver North at (0,3.5))
  sim.loadZone(4);
  sim.tide.x = 0; sim.tide.z = 16;
  sim.step(0.016, idleInput(-3, 18), { ...idleInput(0, 12), aimX: 0, aimZ: 12, skillPressed: true }, true);
  for (let i = 0; i < 65; i++) {
    sim.step(0.016, idleInput(-3, 18), idleInput(0, 16), true);
  }
  const recv = sim.puzzles.find((p) => p.id === 'recv-1');
  assert.equal(recv?.activated, true, 'Refracted beam through Tide Frost Prism must unlock Crystal Receiver');
  const gate = sim.puzzles.find((p) => p.id === 'gate-pr1');
  assert.equal(gate?.activated, true, 'Crystal Receiver must open linked gate');

  // 4. Aurora Bond Deflection of Boss Orb
  sim.loadZone(2); // Bellkeeper arena
  sim.ember.x = -4; sim.ember.z = 8;
  sim.tide.x = 4; sim.tide.z = 8;
  sim.projectiles.push({
    id: 999,
    owner: 'boss',
    element: 'solar',
    x: 0,
    y: 1.4,
    z: 8,
    vx: 0,
    vy: 0,
    vz: 10,
    radius: 0.9,
    damage: 18,
    life: 3,
    deflectable: true,
    deflected: false,
    big: true,
  });
  sim.step(0.016, { ...idleInput(-4, 8), bondDown: true }, { ...idleInput(4, 8), bondDown: true }, true);
  assert.equal(sim.stats.projectilesDeflected, 1, 'Aurora Bond must deflect boss orb');
});

test('Snapshot export/import cleanly syncs Host state to Guest', () => {
  const host = new GameSimulation();
  const guest = new GameSimulation();
  host.loadZone(8); // Act III Boss Rotunda
  host.ember.x = -5;
  host.tide.x = 6;
  host.stats.steamBlasts = 7;
  const snap = host.exportSnapshot();
  guest.importSnapshot(snap, 'tide');
  assert.equal(guest.zoneIndex, 8);
  assert.equal(guest.ember.x, -5);
  assert.equal(guest.stats.steamBlasts, 7);
});
