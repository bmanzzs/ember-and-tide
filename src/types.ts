export type PlayerRole = 'ember' | 'tide';

export type GraphicsQuality = 'ultra' | 'high' | 'balanced';

export type GameMode = 'menu' | 'lobby' | 'playing' | 'shrine' | 'transition' | 'victory';

export type ActNumber = 1 | 2 | 3 | 4 | 5;

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface PlayerInput {
  moveX: number; // -1..1 screen right
  moveZ: number; // -1..1 screen down
  aimX: number;  // world X
  aimZ: number;  // world Z
  primaryDown: boolean;
  primaryPressed: boolean;
  skillPressed: boolean;
  dashPressed: boolean;
  bondDown: boolean;
  interactPressed: boolean;
  pingPressed: boolean;
}

export interface PlayerState {
  role: PlayerRole;
  name: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: number;
  aimX: number;
  aimZ: number;
  hp: number;
  maxHp: number;
  shield: number;
  energy: number;
  maxEnergy: number;
  dashCd: number;
  dashTime: number;
  dashDirX: number;
  dashDirZ: number;
  skillCd: number;
  skillMaxCd: number;
  primaryCd: number;
  comboStep: number;
  comboResetTimer: number;
  channeling: boolean;
  channelTime: number;
  bonding: boolean;
  downed: boolean;
  reviveProgress: number;
  invuln: number;
  hitFlash: number;
  grounded: boolean;
  safeX: number;
  safeY: number;
  safeZ: number;
  animTime: number;
  castAnim: number;
  slamAnim: number;
  emoteTimer: number;
  isAI: boolean;
  connected: boolean;
}

export type PlatformKind =
  | 'stone'
  | 'moss'
  | 'bridge'
  | 'stained'
  | 'marble'
  | 'gold'
  | 'obsidian'
  | 'ice_bridge'
  | 'barge'
  | 'elevator'
  | 'gear';

export interface PlatformDef {
  id: string;
  shape: 'box' | 'cylinder';
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  radius?: number;
  kind: PlatformKind;
  initiallyActive?: boolean;
  tidal?: boolean;
  gearSpeed?: number;
  gearInitialAngle?: number;
  gearLength?: number;
  gearWidth?: number;
  gearTargetAngle?: number;
  linkedTo?: string;
}

export interface RampDef {
  id: string;
  x: number;
  z: number;
  w: number;
  d: number;
  yStart: number;
  yEnd: number;
  axis: 'x' | 'z'; // direction of ascent (+x or +z or -z via yStart/yEnd)
  kind: PlatformKind;
}

export type PuzzleKind =
  | 'brazier'
  | 'aqueduct'
  | 'waterfall'
  | 'ice_seal'
  | 'magma_pool'
  | 'plate'
  | 'prism_emitter'
  | 'prism_receiver'
  | 'bell'
  | 'gear_control'
  | 'coral_chime'
  | 'gate'
  | 'relic'
  | 'portal'
  | 'beacon'
  | 'barge_furnace'
  | 'barge_valve';

export interface PuzzleDef {
  id: string;
  kind: PuzzleKind;
  x: number;
  y: number;
  z: number;
  w?: number;
  d?: number;
  radius?: number;
  dirX?: number;
  dirZ?: number;
  requiresRole?: PlayerRole | 'any';
  linkedIds?: string[];
  targetPlatformId?: string;
  relicIndex?: number;
  label?: string;
  hint?: string;
}

export interface PuzzleRuntime {
  id: string;
  kind: PuzzleKind;
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  radius: number;
  dirX: number;
  dirZ: number;
  requiresRole: PlayerRole | 'any';
  linkedIds: string[];
  targetPlatformId?: string;
  relicIndex?: number;
  label?: string;
  hint?: string;
  activated: boolean;
  progress: number; // 0..1
  timer: number;    // cooldown or active duration
  heat: number;     // for barge / gear / bell
  litByBeam: boolean;
}

export type PropKind =
  | 'blossom_tree'
  | 'cypress_tree'
  | 'arch'
  | 'pillar'
  | 'lantern'
  | 'stained_arch'
  | 'jellyfish'
  | 'coral_cluster'
  | 'astrolabe_ring'
  | 'ruin_wall'
  | 'crystal_spire'
  | 'waterfall_decor'
  | 'statue';

export interface PropDef {
  kind: PropKind;
  x: number;
  y: number;
  z: number;
  scale?: number;
  rotY?: number;
  colorHex?: number;
}

export type EnemyKind =
  | 'moss_sprite'
  | 'shell_crab'
  | 'briar_stalker'
  | 'cinder_wisp'
  | 'magma_beetle'
  | 'glass_knight'
  | 'manta_shade'
  | 'frost_sentinel';

export interface EnemySpawnDef {
  kind: EnemyKind;
  x: number;
  y: number;
  z: number;
  wave?: number;
}

export interface EnemyState {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: number;
  hp: number;
  maxHp: number;
  radius: number;
  wetTimer: number;
  burnTimer: number;
  frozenTimer: number;
  quenchedTimer: number;
  stunTimer: number;
  shielded: boolean;
  attackCd: number;
  telegraphTimer: number;
  telegraphX: number;
  telegraphZ: number;
  hitFlash: number;
  animTime: number;
  dead: boolean;
}

export type BossKind =
  | 'bellkeeper'
  | 'ignis'
  | 'thalassa'
  | 'twin_wardens'
  | 'solstice';

export interface BossState {
  id: number;
  kind: BossKind;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  facing: number;
  hp: number;
  maxHp: number;
  phase: 1 | 2 | 3;
  maxPhases: 2 | 3;
  radius: number;
  shieldType: 'none' | 'bronze' | 'solar' | 'lunar' | 'mirror';
  shieldHp: number;
  shieldMaxHp: number;
  wetTimer: number;
  burnTimer: number;
  frozenTimer: number;
  staggerTimer: number;
  attackTimer: number;
  attackPattern: number;
  telegraphTimer: number;
  telegraphKind: 'slam' | 'beam' | 'orbs' | 'wave' | 'whirlpool' | 'eclipse' | 'none';
  telegraphAngle: number;
  hitFlash: number;
  animTime: number;
  defeated: boolean;
  // Secondary twin for Act IV Twin Wardens
  twinX?: number;
  twinZ?: number;
  twinHp?: number;
  twinMaxHp?: number;
  twinStagger?: number;
}

export interface WaterPuddle {
  id: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  life: number;
  maxLife: number;
}

export interface SteamGeyser {
  id: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  life: number;
  maxLife: number;
  power: number;
}

export interface FrostPrism {
  id: number;
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirZ: number;
  life: number;
  maxLife: number;
  lit: boolean;
}

export interface FireRing {
  id: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  life: number;
  maxLife: number;
}

export interface Projectile {
  id: number;
  owner: 'ember' | 'tide' | 'enemy' | 'boss';
  element: 'fire' | 'water' | 'frost' | 'solar' | 'lunar' | 'arcane';
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  damage: number;
  life: number;
  deflectable: boolean;
  deflected: boolean;
  piercing?: boolean;
  big?: boolean;
}

export interface BeamSegment {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  color: 'solar' | 'prismatic' | 'hydro' | 'boss';
  width: number;
}

export interface PingMarker {
  id: number;
  role: PlayerRole;
  x: number;
  y: number;
  z: number;
  label: string;
  life: number;
}

export interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  z: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  big?: boolean;
}

export interface UpgradeIdMap {
  geyserMastery: boolean;
  shatterResonance: boolean;
  twinPrisms: boolean;
  obsidianAegis: boolean;
  auroraOvercharge: boolean;
  solarCascade: boolean;
  harmonicAscension: boolean;
  solsticeFury: boolean;
}

export type UpgradeId = keyof UpgradeIdMap;

export interface UpgradeDef {
  id: UpgradeId;
  tier: 1 | 2 | 3 | 4;
  name: string;
  subtitle: string;
  description: string;
  accent: 'ember' | 'tide' | 'harmonic';
}

export interface CampaignStats {
  elapsedSec: number;
  steamBlasts: number;
  crystalShatters: number;
  obsidiansQuenched: number;
  prismHits: number;
  projectilesDeflected: number;
  brotherRevives: number;
  geyserLaunches: number;
  relicsFound: number[];
  enemiesDefeated: number;
  bossesDefeated: number;
}

export interface ZoneDef {
  id: string;
  index: number; // 0..14
  act: ActNumber;
  zoneInAct: 1 | 2 | 3;
  name: string;
  actName: string;
  subtitle: string;
  objective: string;
  waterLevel: number;
  waterKind: 'turquoise' | 'magma' | 'starlight' | 'clouds' | 'eclipse' | 'dawn';
  hasTidalCycle?: boolean;
  hasBarge?: boolean;
  hasElevator?: boolean;
  spawnEmber: Vec3;
  spawnTide: Vec3;
  platforms: PlatformDef[];
  ramps: RampDef[];
  puzzles: PuzzleDef[];
  props: PropDef[];
  waves: EnemySpawnDef[][];
  waveTriggerZ?: number;
  boss?: {
    kind: BossKind;
    name: string;
    subtitle: string;
    x: number;
    y: number;
    z: number;
    triggerRadius?: number;
  };
  shrineAfter?: 1 | 2 | 3 | 4;
  isEpilogue?: boolean;
}

export interface SimEvent {
  type:
    | 'combo'
    | 'sfx'
    | 'vfx'
    | 'banner'
    | 'boss_phase'
    | 'relic'
    | 'zone_complete'
    | 'shrine_open'
    | 'victory'
    | 'ping';
  text?: string;
  subtext?: string;
  kind?: string;
  x?: number;
  y?: number;
  z?: number;
  color?: string;
  value?: number;
}

export interface SaveProgress {
  highestZone: number;
  currentZone: number;
  upgrades: UpgradeIdMap;
  stats: CampaignStats;
  updatedAt: number;
}
