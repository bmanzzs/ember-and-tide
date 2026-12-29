import * as THREE from 'three';
import type { PlayerRole, PlayerState } from '../types';
import { getGameTextures } from './textures';

export interface CharacterRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  scarfA: THREE.Mesh;
  scarfB: THREE.Mesh;
  halo: THREE.Mesh;
  orb: THREE.Mesh;
  staff: THREE.Group;
  light: THREE.PointLight;
  groundRing: THREE.Mesh;
  shieldDome: THREE.Mesh;
  downedLantern: THREE.Group;
  hitMat: THREE.MeshStandardMaterial;
  baseColorHex: number;
}

/**
 * Sculpted stylized spirit figurines inspired by Journey, Tunic, and Ori:
 * - Ember: Warm crimson-gold layered forge cloak, glowing brass lantern hood, solar halo, Sun-Forge Staff
 * - Tide: Luminous deep-teal & seafoam layered cloak, pearl crescent hood, lunar halo, Tidal Crystal Staff
 */
export function createCharacterRig(role: PlayerRole): CharacterRig {
  const isEmber = role === 'ember';
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const primaryCol = isEmber ? 0xd94826 : 0x16869c;
  const trimCol = isEmber ? 0xffbf47 : 0x7ef7f0;
  const glowCol = isEmber ? 0xff9d3b : 0x45f5ee;
  const darkCol = isEmber ? 0x3b1815 : 0x0d2638;

  const cloakMat = new THREE.MeshStandardMaterial({
    color: primaryCol,
    roughness: 0.58,
    metalness: 0.12,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: trimCol,
    roughness: 0.3,
    metalness: 0.65,
    emissive: glowCol,
    emissiveIntensity: 0.32,
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: darkCol,
    roughness: 0.75,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: glowCol,
    emissive: glowCol,
    emissiveIntensity: 1.25,
    roughness: 0.18,
  });

  // Lower flowing cloak robe (flared silhouette)
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 1.08, 14), cloakMat);
  robe.position.y = 0.62;
  robe.castShadow = true;
  robe.receiveShadow = true;
  bodyGroup.add(robe);

  // Decorative hem ring
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.055, 8, 20), trimMat);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.14;
  bodyGroup.add(hem);

  // Layered shoulder mantle
  const mantle = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.52, 14), cloakMat);
  mantle.position.y = 1.18;
  mantle.castShadow = true;
  bodyGroup.add(mantle);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 8, 16), trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.32;
  bodyGroup.add(collar);

  // Expressive face/head inside lantern hood
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), innerMat);
  head.position.y = 1.56;
  bodyGroup.add(head);

  // Hood / Crown Silhouette
  if (isEmber) {
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.66, 12), cloakMat);
    hood.position.set(0, 1.82, -0.05);
    hood.rotation.x = -0.22;
    hood.castShadow = true;
    bodyGroup.add(hood);

    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.04, 8, 16, Math.PI), trimMat);
    brow.position.set(0, 1.66, 0.06);
    brow.rotation.z = Math.PI;
    bodyGroup.add(brow);
  } else {
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.65), cloakMat);
    hood.position.set(0, 1.62, -0.03);
    hood.castShadow = true;
    bodyGroup.add(hood);

    // Sculpted Sea-Glass Crescent Crown
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 8, 18, Math.PI * 1.35), glowMat);
    crescent.position.set(0, 1.98, 0.04);
    crescent.rotation.z = -Math.PI * 0.18;
    bodyGroup.add(crescent);
  }

  // Two bright expressive glowing eyes
  const eyeGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, glowMat);
  eyeL.position.set(-0.11, 1.58, 0.26);
  const eyeR = new THREE.Mesh(eyeGeo, glowMat);
  eyeR.position.set(0.11, 1.58, 0.26);
  bodyGroup.add(eyeL, eyeR);

  // Flowing twin scarf tails behind the traveler
  const scarfGeo = new THREE.BoxGeometry(0.16, 0.05, 0.85);
  scarfGeo.translate(0, 0, -0.42);
  const scarfA = new THREE.Mesh(scarfGeo, trimMat);
  scarfA.position.set(-0.14, 1.3, -0.22);
  const scarfB = new THREE.Mesh(scarfGeo, cloakMat);
  scarfB.position.set(0.14, 1.24, -0.22);
  bodyGroup.add(scarfA, scarfB);

  // Floating Elemental Halo behind shoulders
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.035, 8, 28),
    glowMat,
  );
  halo.position.set(0, 1.55, -0.34);
  bodyGroup.add(halo);

  // Orbiting shoulder elemental sprite orb
  const orb = new THREE.Mesh(
    isEmber ? new THREE.OctahedronGeometry(0.14, 0) : new THREE.IcosahedronGeometry(0.14, 0),
    glowMat,
  );
  orb.position.set(isEmber ? -0.68 : 0.68, 1.68, 0.1);
  bodyGroup.add(orb);

  // Ornate Elemental Staff held in right hand
  const staff = new THREE.Group();
  staff.position.set(0.56, 1.02, 0.24);
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.04, 1.65, 8),
    new THREE.MeshStandardMaterial({ color: isEmber ? 0x6b3a1f : 0x26596e, roughness: 0.45, metalness: 0.4 }),
  );
  shaft.rotation.x = 0.28;
  staff.add(shaft);

  const staffRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.032, 8, 18), trimMat);
  staffRing.position.set(0, 0.86, 0.24);
  staff.add(staffRing);

  const staffGem = new THREE.Mesh(
    isEmber ? new THREE.OctahedronGeometry(0.16, 0) : new THREE.OctahedronGeometry(0.15, 1),
    glowMat,
  );
  staffGem.position.set(0, 0.86, 0.24);
  staff.add(staffGem);
  bodyGroup.add(staff);

  // Ground luminous identification halo
  const tex = getGameTextures();
  const ringMat = new THREE.MeshBasicMaterial({
    map: tex.glowRune,
    color: glowCol,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const groundRing = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 2.15), ringMat);
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.06;
  root.add(groundRing);

  // Temporary Obsidian Aegis Shield Dome
  const shieldDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 18, 14),
    new THREE.MeshBasicMaterial({
      color: isEmber ? 0xffb347 : 0x52f2ff,
      transparent: true,
      opacity: 0.24,
      wireframe: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  shieldDome.position.y = 1.05;
  shieldDome.visible = false;
  root.add(shieldDome);

  // Downed State: Floating Glass Soul-Lantern waiting for Brother Rescue
  const downedLantern = new THREE.Group();
  const lCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), glowMat);
  lCore.position.y = 0.9;
  const lCage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.38, 0.9, 6, 1, true),
    new THREE.MeshStandardMaterial({ color: trimCol, metalness: 0.75, roughness: 0.25, wireframe: true }),
  );
  lCage.position.y = 0.9;
  const lBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.42, 7.5, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: glowCol,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
  lBeacon.position.y = 4.2;
  downedLantern.add(lCore, lCage, lBeacon);
  downedLantern.visible = false;
  root.add(downedLantern);

  // Dynamic local PointLight casting gorgeous colored light onto architecture & water
  const light = new THREE.PointLight(glowCol, 2.4, 11, 1.8);
  light.position.set(0, 1.8, 0.2);
  root.add(light);

  return {
    root,
    bodyGroup,
    scarfA,
    scarfB,
    halo,
    orb,
    staff,
    light,
    groundRing,
    shieldDome,
    downedLantern,
    hitMat: cloakMat,
    baseColorHex: primaryCol,
  };
}

export function updateCharacterRig(rig: CharacterRig, state: PlayerState, time: number): void {
  rig.root.position.set(state.x, state.y, state.z);

  if (state.downed) {
    rig.bodyGroup.visible = false;
    rig.downedLantern.visible = true;
    rig.downedLantern.position.y = Math.sin(time * 3.5) * 0.22;
    rig.downedLantern.rotation.y = time * 1.4;
    rig.light.intensity = 2.6 + Math.sin(time * 7) * 1.2;
    return;
  }

  rig.bodyGroup.visible = true;
  rig.downedLantern.visible = false;

  // Smooth facing
  rig.bodyGroup.rotation.y = state.facing;

  const speed = Math.hypot(state.vx, state.vz);
  const runFactor = Math.min(1, speed / 9);

  // Expressive bounce & forward lean when running or dashing
  const bob = state.grounded ? Math.abs(Math.sin(state.animTime * 9.5)) * 0.14 * runFactor : 0.08;
  rig.bodyGroup.position.y = bob + (state.dashTime > 0 ? 0.16 : 0);
  rig.bodyGroup.rotation.x = runFactor * 0.16 + (state.dashTime > 0 ? 0.28 : 0);

  // Squash & stretch on slam or dash
  if (state.slamAnim > 0) {
    const s = Math.sin(state.slamAnim * Math.PI);
    rig.bodyGroup.scale.set(1 + s * 0.22, 1 - s * 0.22, 1 + s * 0.22);
  } else if (state.dashTime > 0) {
    rig.bodyGroup.scale.set(0.88, 1.12, 1.18);
  } else {
    rig.bodyGroup.scale.set(1, 1, 1);
  }

  // Fluttering scarf ribbons
  const flutter = 0.22 + runFactor * 0.55;
  rig.scarfA.rotation.x = -0.35 + Math.sin(time * 9 + 0.5) * flutter * 0.4;
  rig.scarfA.rotation.y = Math.cos(time * 7) * 0.28 * flutter;
  rig.scarfB.rotation.x = -0.25 + Math.cos(time * 8.5) * flutter * 0.45;
  rig.scarfB.rotation.y = Math.sin(time * 6.5) * 0.3 * flutter;

  // Orbiting shoulder sprite & halo
  rig.halo.rotation.z = time * (state.channeling || state.bonding ? 2.6 : 0.7);
  const orbAngle = time * 2.2 + (state.role === 'ember' ? 0 : Math.PI);
  rig.orb.position.set(Math.cos(orbAngle) * 0.72, 1.62 + Math.sin(time * 3.4) * 0.14, Math.sin(orbAngle) * 0.52);
  rig.orb.rotation.y = time * 2.4;

  // Staff casting animation
  const castPush = state.castAnim > 0 ? Math.sin(state.castAnim * Math.PI) * 0.45 : 0;
  const channelRaise = state.channeling ? 0.35 : 0;
  rig.staff.rotation.x = castPush + channelRaise;
  rig.staff.position.z = 0.24 + castPush * 0.5;

  // Ground rune rotation & shield dome
  rig.groundRing.rotation.z = time * (state.role === 'ember' ? 0.45 : -0.45);
  rig.shieldDome.visible = state.shield > 0.5;
  if (rig.shieldDome.visible) {
    rig.shieldDome.rotation.y = time * 1.1;
  }

  // Hit flash feedback
  if (state.hitFlash > 0) {
    rig.hitMat.emissive.setHex(0xffffff);
    rig.hitMat.emissiveIntensity = state.hitFlash * 2.5;
  } else {
    rig.hitMat.emissive.setHex(0x000000);
    rig.hitMat.emissiveIntensity = 0;
  }

  rig.light.intensity = state.channeling || state.bonding ? 3.8 : 2.3;
}

export function createAimReticle(role: PlayerRole): THREE.Group {
  const g = new THREE.Group();
  const color = role === 'ember' ? 0xffb347 : 0x52f5ff;
  const outer = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.72, 28),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  outer.rotation.x = -Math.PI / 2;

  const dot = new THREE.Mesh(
    new THREE.CircleGeometry(0.14, 16),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  dot.rotation.x = -Math.PI / 2;
  g.add(outer, dot);
  return g;
}
