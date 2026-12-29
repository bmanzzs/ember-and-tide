import type { ActNumber } from '../types';

export interface ActPalette {
  act: ActNumber;
  name: string;
  skyTop: number;
  skyMid: number;
  skyHorizon: number;
  sunColor: number;
  sunDirection: [number, number, number];
  sunIntensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  rimColor: number;
  fogColor: number;
  fogNear: number;
  fogFar: number;
  waterDeep: number;
  waterShallow: number;
  waterFoam: number;
  stoneTint: number;
  accentWarm: number;
  accentCool: number;
  bloomStrength: number;
  bloomThreshold: number;
  ambientParticleColor: number;
  ambientParticleKind: 'petals' | 'embers' | 'spores' | 'sparks' | 'eclipse';
  auroraIntensity: number;
  starIntensity: number;
  eclipseFactor: number;
}

export const ACT_PALETTES: Record<ActNumber, ActPalette> = {
  1: {
    act: 1,
    name: 'The Sunken Orchard',
    skyTop: 0x16496b,
    skyMid: 0x3b8ca8,
    skyHorizon: 0xf4bd84,
    sunColor: 0xffdfad,
    sunDirection: [28, 38, -28],
    sunIntensity: 1.75,
    hemiSky: 0x7ac7de,
    hemiGround: 0x4f3e2c,
    hemiIntensity: 0.78,
    rimColor: 0xffa670,
    fogColor: 0x739eab,
    fogNear: 68,
    fogFar: 215,
    waterDeep: 0x05384d,
    waterShallow: 0x128194,
    waterFoam: 0xaef5ef,
    stoneTint: 0xe6dac2,
    accentWarm: 0xff8c42,
    accentCool: 0x3be0d6,
    bloomStrength: 0.36,
    bloomThreshold: 1.08,
    ambientParticleColor: 0xffa8cc,
    ambientParticleKind: 'petals',
    auroraIntensity: 0.0,
    starIntensity: 0.04,
    eclipseFactor: 0.0,
  },
  2: {
    act: 2,
    name: 'The Glassworks Foundry',
    skyTop: 0x100c24,
    skyMid: 0x451f3e,
    skyHorizon: 0xd96832,
    sunColor: 0xff944d,
    sunDirection: [-24, 30, -34],
    sunIntensity: 1.65,
    hemiSky: 0x6c4c78,
    hemiGround: 0x471b10,
    hemiIntensity: 0.72,
    rimColor: 0xff6229,
    fogColor: 0x2e1726,
    fogNear: 62,
    fogFar: 200,
    waterDeep: 0x1a0605,
    waterShallow: 0xd9430e,
    waterFoam: 0xffc642,
    stoneTint: 0x625a70,
    accentWarm: 0xff7324,
    accentCool: 0x4de6ff,
    bloomStrength: 0.44,
    bloomThreshold: 1.06,
    ambientParticleColor: 0xff9b38,
    ambientParticleKind: 'embers',
    auroraIntensity: 0.06,
    starIntensity: 0.35,
    eclipseFactor: 0.0,
  },
  3: {
    act: 3,
    name: 'The Moonlit Cathedral',
    skyTop: 0x04091a,
    skyMid: 0x0a1c3b,
    skyHorizon: 0x144863,
    sunColor: 0x9cd8f7,
    sunDirection: [18, 36, -38],
    sunIntensity: 1.45,
    hemiSky: 0x3b9ec2,
    hemiGround: 0x0d1b30,
    hemiIntensity: 0.74,
    rimColor: 0x2de8cc,
    fogColor: 0x091930,
    fogNear: 62,
    fogFar: 205,
    waterDeep: 0x041026,
    waterShallow: 0x0c4f6e,
    waterFoam: 0x5ff5e0,
    stoneTint: 0x7e9cb8,
    accentWarm: 0xffa94d,
    accentCool: 0x2cf2d4,
    bloomStrength: 0.46,
    bloomThreshold: 1.06,
    ambientParticleColor: 0x52ffe4,
    ambientParticleKind: 'spores',
    auroraIntensity: 0.95,
    starIntensity: 1.0,
    eclipseFactor: 0.0,
  },
  4: {
    act: 4,
    name: 'The Cloud-Clockwork Spire',
    skyTop: 0x181236,
    skyMid: 0x44336e,
    skyHorizon: 0xd99e68,
    sunColor: 0xffdc8f,
    sunDirection: [-30, 34, -30],
    sunIntensity: 1.65,
    hemiSky: 0x8d7dc9,
    hemiGround: 0x4a3526,
    hemiIntensity: 0.76,
    rimColor: 0xffcf5c,
    fogColor: 0x4b3b66,
    fogNear: 66,
    fogFar: 215,
    waterDeep: 0x1f183b,
    waterShallow: 0x5d4c85,
    waterFoam: 0xebba88,
    stoneTint: 0xd8cebc,
    accentWarm: 0xffbe42,
    accentCool: 0x6ce8ff,
    bloomStrength: 0.38,
    bloomThreshold: 1.12,
    ambientParticleColor: 0xffdf7a,
    ambientParticleKind: 'sparks',
    auroraIntensity: 0.35,
    starIntensity: 0.55,
    eclipseFactor: 0.15,
  },
  5: {
    act: 5,
    name: 'The Shattered Sundial',
    skyTop: 0x050412,
    skyMid: 0x1f1030,
    skyHorizon: 0xa64230,
    sunColor: 0xffc675,
    sunDirection: [24, 42, 18],
    sunIntensity: 1.48,
    hemiSky: 0x5b78b8,
    hemiGround: 0x3b1b16,
    hemiIntensity: 0.7,
    rimColor: 0x45e8e0,
    fogColor: 0x180e24,
    fogNear: 66,
    fogFar: 220,
    waterDeep: 0x070617,
    waterShallow: 0x1d2e57,
    waterFoam: 0xe6b467,
    stoneTint: 0xc9c0b8,
    accentWarm: 0xff8c32,
    accentCool: 0x38e8e8,
    bloomStrength: 0.42,
    bloomThreshold: 1.18,
    ambientParticleColor: 0xffd580,
    ambientParticleKind: 'eclipse',
    auroraIntensity: 0.95,
    starIntensity: 1.0,
    eclipseFactor: 1.0,
  },
};

export const DAWN_EPILOGUE_PALETTE: ActPalette = {
  act: 5,
  name: 'The Restored Sundial',
  skyTop: 0x225a8a,
  skyMid: 0xd98477,
  skyHorizon: 0xfad28e,
  sunColor: 0xffe6ad,
  sunDirection: [22, 40, 16],
  sunIntensity: 1.52,
  hemiSky: 0xf2c5a2,
  hemiGround: 0x506e80,
  hemiIntensity: 0.8,
  rimColor: 0x5ce8de,
  fogColor: 0xd9a88b,
  fogNear: 72,
  fogFar: 230,
  waterDeep: 0x124566,
  waterShallow: 0x3296a6,
  waterFoam: 0xffd89e,
  stoneTint: 0xebe0cc,
  accentWarm: 0xffb347,
  accentCool: 0x4ef2e8,
  bloomStrength: 0.36,
  bloomThreshold: 1.15,
  ambientParticleColor: 0xffe494,
  ambientParticleKind: 'petals',
  auroraIntensity: 0.35,
  starIntensity: 0.12,
  eclipseFactor: 0.0,
};
