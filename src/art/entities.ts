import * as THREE from 'three';
import type { BossState, EnemyState } from '../types';

export interface EnemyVisual {
  id: number;
  root: THREE.Group;
  body: THREE.Object3D;
  iceCage: THREE.Mesh;
  wetRing: THREE.Mesh;
  burnHalo: THREE.Mesh;
  shieldMesh?: THREE.Mesh;
  hpBarBg: THREE.Mesh;
  hpBarFill: THREE.Mesh;
  telegraphRing: THREE.Mesh;
  primaryMat: THREE.MeshStandardMaterial;
}

export interface BossVisual {
  id: number;
  root: THREE.Group;
  core: THREE.Object3D;
  ringA: THREE.Object3D;
  ringB: THREE.Object3D;
  shieldMesh: THREE.Mesh;
  telegraphMesh: THREE.Mesh;
  twinGroup?: THREE.Group;
  primaryMat: THREE.MeshStandardMaterial;
}

export function createEnemyVisual(e: EnemyState): EnemyVisual {
  const root = new THREE.Group();
  root.position.set(e.x, e.y, e.z);

  const body = new THREE.Group();
  root.add(body);

  const colorMap: Record<EnemyState['kind'], { col: number; em: number }> = {
    moss_sprite: { col: 0x4ba868, em: 0x8ef576 },
    shell_crab: { col: 0xb8763e, em: 0xffaa44 },
    briar_stalker: { col: 0x5c365e, em: 0xff6289 },
    cinder_wisp: { col: 0xff5a1f, em: 0xffb347 },
    magma_beetle: { col: 0x5e1d19, em: 0xff661a },
    glass_knight: { col: 0x4e7aa8, em: 0x7ef2ff },
    manta_shade: { col: 0x193d6b, em: 0x3ef2e0 },
    frost_sentinel: { col: 0x78dcf5, em: 0xa6f7ff },
  };
  const cfg = colorMap[e.kind];
  const primaryMat = new THREE.MeshStandardMaterial({
    color: cfg.col,
    emissive: cfg.em,
    emissiveIntensity: 0.32,
    roughness: 0.42,
    metalness: 0.25,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff5cc });

  let shieldMesh: THREE.Mesh | undefined;

  if (e.kind === 'moss_sprite') {
    const core = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), primaryMat);
    core.position.y = 0.95;
    core.castShadow = true;
    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 0.65, 6),
      new THREE.MeshStandardMaterial({ color: 0xff9ec4, emissive: 0xff6ea8, emissiveIntensity: 0.35 }),
    );
    crown.position.y = 1.62;
    body.add(core, crown);
  } else if (e.kind === 'shell_crab') {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.92, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), primaryMat);
    shell.position.y = 0.45;
    shell.castShadow = true;
    const clawL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.68), primaryMat);
    clawL.position.set(-0.82, 0.45, 0.65);
    const clawR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.68), primaryMat);
    clawR.position.set(0.82, 0.45, 0.65);
    body.add(shell, clawL, clawR);
  } else if (e.kind === 'briar_stalker') {
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.72, 1.45), primaryMat);
    torso.position.y = 0.75;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.85, 6), primaryMat);
    head.rotation.x = Math.PI / 2;
    head.position.set(0, 0.92, 0.95);
    body.add(torso, head);
  } else if (e.kind === 'cinder_wisp') {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), primaryMat);
    core.position.y = 1.55;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.06, 6, 18),
      new THREE.MeshBasicMaterial({ color: 0xffcc55 }),
    );
    ring.position.y = 1.55;
    body.add(core, ring);
  } else if (e.kind === 'magma_beetle') {
    const carapace = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), primaryMat);
    carapace.scale.set(1.05, 0.72, 1.25);
    carapace.position.y = 0.82;
    carapace.castShadow = true;
    const horn = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.95, 6),
      new THREE.MeshStandardMaterial({ color: 0xff922e, emissive: 0xff5a12, emissiveIntensity: 1.6 }),
    );
    horn.rotation.x = Math.PI * 0.35;
    horn.position.set(0, 1.05, 1.15);
    body.add(carapace, horn);
  } else if (e.kind === 'glass_knight') {
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 1.85, 8), primaryMat);
    torso.position.y = 1.05;
    torso.castShadow = true;
    const helm = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), primaryMat);
    helm.position.y = 2.2;
    shieldMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.85, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x99f4ff,
        emissive: 0x45e8ff,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.72,
      }),
    );
    shieldMesh.position.set(0, 1.2, 0.92);
    body.add(torso, helm, shieldMesh);
  } else if (e.kind === 'manta_shade') {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.8, 4), primaryMat);
    wing.rotation.x = Math.PI / 2;
    wing.scale.set(1.3, 1, 0.28);
    wing.position.y = 1.45;
    body.add(wing);
  } else {
    // frost_sentinel
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.82, 2.2, 6), primaryMat);
    tower.position.y = 1.15;
    tower.castShadow = true;
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      new THREE.MeshStandardMaterial({ color: 0xd9fbff, emissive: 0x62f2ff, emissiveIntensity: 1.4 }),
    );
    crystal.position.y = 2.55;
    body.add(tower, crystal);
  }

  // Glowing eyes facing +Z
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), eyeMat);
  eyeL.position.set(-0.2, 1.2, 0.58);
  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), eyeMat);
  eyeR.position.set(0.2, 1.2, 0.58);
  body.add(eyeL, eyeR);

  // Status Overlays: Frozen Ice Cage, Soaked Water Ring, Burning Halo
  const iceCage = new THREE.Mesh(
    new THREE.OctahedronGeometry(e.radius * 1.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0xa6f8ff,
      emissive: 0x4ae8ff,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.56,
      roughness: 0.1,
    }),
  );
  iceCage.position.y = 1.1;
  iceCage.visible = false;
  root.add(iceCage);

  const wetRing = new THREE.Mesh(
    new THREE.RingGeometry(e.radius * 0.9, e.radius * 1.32, 22),
    new THREE.MeshBasicMaterial({
      color: 0x45f5ff,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  wetRing.rotation.x = -Math.PI / 2;
  wetRing.position.y = 0.08;
  wetRing.visible = false;
  root.add(wetRing);

  const burnHalo = new THREE.Mesh(
    new THREE.TorusGeometry(e.radius * 1.05, 0.08, 6, 18),
    new THREE.MeshBasicMaterial({ color: 0xff8c2b, transparent: true, opacity: 0.85 }),
  );
  burnHalo.rotation.x = Math.PI / 2;
  burnHalo.position.y = 1.25;
  burnHalo.visible = false;
  root.add(burnHalo);

  // Attack telegraph warning ring
  const telegraphRing = new THREE.Mesh(
    new THREE.RingGeometry(e.radius * 1.1, e.radius * 1.65, 24),
    new THREE.MeshBasicMaterial({
      color: 0xff4c4c,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  telegraphRing.rotation.x = -Math.PI / 2;
  telegraphRing.position.y = 0.1;
  telegraphRing.visible = false;
  root.add(telegraphRing);

  // World-space crisp HP bar
  const hpBarBg = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 0.2),
    new THREE.MeshBasicMaterial({ color: 0x0b101c, transparent: true, opacity: 0.78, side: THREE.DoubleSide }),
  );
  hpBarBg.position.set(0, 2.85, 0);
  const hpBarFill = new THREE.Mesh(
    new THREE.PlaneGeometry(1.66, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xff6b52, side: THREE.DoubleSide }),
  );
  hpBarFill.position.set(0, 2.85, 0.02);
  root.add(hpBarBg, hpBarFill);

  return {
    id: e.id,
    root,
    body,
    iceCage,
    wetRing,
    burnHalo,
    shieldMesh,
    hpBarBg,
    hpBarFill,
    telegraphRing,
    primaryMat,
  };
}

export function updateEnemyVisual(vis: EnemyVisual, e: EnemyState, time: number, camera: THREE.Camera): void {
  vis.root.position.set(e.x, e.y, e.z);
  vis.body.rotation.y = e.facing;

  const hover = e.kind === 'cinder_wisp' || e.kind === 'manta_shade';
  vis.body.position.y = hover ? Math.sin(time * 4 + e.id) * 0.25 : Math.abs(Math.sin(e.animTime * 7)) * 0.12;

  vis.iceCage.visible = e.frozenTimer > 0;
  vis.wetRing.visible = e.wetTimer > 0 && e.frozenTimer <= 0;
  vis.burnHalo.visible = e.burnTimer > 0;
  if (vis.burnHalo.visible) vis.burnHalo.rotation.z = time * 4;
  if (vis.shieldMesh) vis.shieldMesh.visible = e.shielded;

  vis.telegraphRing.visible = e.telegraphTimer > 0;
  if (vis.telegraphRing.visible) {
    const pulse = 1 + Math.sin(time * 24) * 0.14;
    vis.telegraphRing.scale.setScalar(pulse);
  }

  if (e.hitFlash > 0) {
    vis.primaryMat.emissive.setHex(0xffffff);
    vis.primaryMat.emissiveIntensity = 2.5 * e.hitFlash;
  } else if (e.quenchedTimer > 0) {
    vis.primaryMat.emissive.setHex(0x9b66ff);
    vis.primaryMat.emissiveIntensity = 0.85;
  } else {
    vis.primaryMat.emissiveIntensity = 0.32;
  }

  const showHp = e.hp < e.maxHp;
  vis.hpBarBg.visible = showHp;
  vis.hpBarFill.visible = showHp;
  if (showHp) {
    const ratio = Math.max(0.01, e.hp / e.maxHp);
    vis.hpBarFill.scale.x = ratio;
    vis.hpBarFill.position.x = -(1 - ratio) * 0.83;
    vis.hpBarBg.quaternion.copy(camera.quaternion);
    vis.hpBarFill.quaternion.copy(camera.quaternion);
  }
}

export function createBossVisual(b: BossState): BossVisual {
  const root = new THREE.Group();
  root.position.set(b.x, b.y, b.z);

  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdfb458, roughness: 0.28, metalness: 0.8 });
  let primaryMat = new THREE.MeshStandardMaterial({
    color: 0xc28e48,
    emissive: 0xff9b38,
    emissiveIntensity: 0.5,
    roughness: 0.35,
    metalness: 0.6,
  });

  const core = new THREE.Group();
  const ringA = new THREE.Group();
  const ringB = new THREE.Group();
  root.add(core, ringA, ringB);

  let twinGroup: THREE.Group | undefined;

  if (b.kind === 'bellkeeper') {
    primaryMat = new THREE.MeshStandardMaterial({
      color: 0x6f8252,
      emissive: 0x6b4b1c,
      emissiveIntensity: 0.18,
      roughness: 0.7,
      metalness: 0.32,
    });
    const bell = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4.6, 16), primaryMat);
    bell.position.y = 2.9;
    bell.castShadow = true;
    const clapper = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.05, 0),
      new THREE.MeshStandardMaterial({ color: 0xf0a838, emissive: 0xcc6b14, emissiveIntensity: 0.72, roughness: 0.35 }),
    );
    clapper.position.y = 1.4;
    const crown = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.24, 8, 24), brassMat);
    crown.rotation.x = Math.PI / 2;
    crown.position.y = 5.1;
    core.add(bell, clapper, crown);

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.4, 0.38), brassMat);
      petal.position.set(Math.cos(a) * 3.1, 2.6, Math.sin(a) * 3.1);
      petal.lookAt(0, 2.6, 0);
      ringA.add(petal);
    }
  } else if (b.kind === 'ignis') {
    primaryMat = new THREE.MeshStandardMaterial({
      color: 0xc94218,
      emissive: 0xd95816,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.6,
    });
    const furnace = new THREE.Mesh(new THREE.OctahedronGeometry(2.2, 1), primaryMat);
    furnace.position.y = 3.2;
    core.add(furnace);

    // Winged stained-glass furnace fins
    for (let s of [-1, 1]) {
      const wing = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 1.8, 0.25),
        new THREE.MeshStandardMaterial({
          color: 0xf29f38,
          emissive: 0xd94c14,
          emissiveIntensity: 0.68,
          transparent: true,
          opacity: 0.86,
        }),
      );
      wing.position.set(s * 3.4, 3.6, -0.4);
      wing.rotation.z = s * 0.25;
      ringA.add(wing);
    }
    const halo = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.16, 8, 32), brassMat);
    halo.position.y = 3.2;
    ringB.add(halo);
  } else if (b.kind === 'thalassa') {
    primaryMat = new THREE.MeshStandardMaterial({
      color: 0x1680a6,
      emissive: 0x26c9c2,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.84,
      roughness: 0.2,
    });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(2.9, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
      primaryMat,
    );
    dome.position.y = 3.8;
    const pearl = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({ color: 0xb8f8ff, emissive: 0x3edef5, emissiveIntensity: 1.2 }),
    );
    pearl.position.y = 3.2;
    core.add(dome, pearl);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tent = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.05, 3.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x6cf5ff, emissive: 0x2de0ff, emissiveIntensity: 1.2 }),
      );
      tent.position.set(Math.cos(a) * 1.8, 1.8, Math.sin(a) * 1.8);
      ringA.add(tent);
    }
  } else if (b.kind === 'twin_wardens') {
    // Primary Warden: SOL (Solar Brass)
    primaryMat = new THREE.MeshStandardMaterial({
      color: 0xf59d38,
      emissive: 0xff7b1c,
      emissiveIntensity: 1.2,
      metalness: 0.65,
      roughness: 0.25,
    });
    const bodySol = new THREE.Mesh(new THREE.OctahedronGeometry(1.85, 0), primaryMat);
    bodySol.position.y = 2.6;
    const rSol = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.14, 8, 28), brassMat);
    rSol.position.y = 2.6;
    core.add(bodySol);
    ringA.add(rSol);

    // Twin Warden: MARE (Lunar Frost)
    twinGroup = new THREE.Group();
    const mareMat = new THREE.MeshStandardMaterial({
      color: 0x45e8ff,
      emissive: 0x32d5f5,
      emissiveIntensity: 1.35,
      metalness: 0.45,
      roughness: 0.2,
    });
    const bodyMare = new THREE.Mesh(new THREE.OctahedronGeometry(1.85, 0), mareMat);
    bodyMare.position.y = 2.6;
    const rMare = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.14, 8, 28), mareMat);
    rMare.position.y = 2.6;
    twinGroup.add(bodyMare, rMare);
    root.add(twinGroup);
  } else {
    // FINAL BOSS: SOLSTICE, THE TWIN-CROWNED ECLIPSE
    primaryMat = new THREE.MeshStandardMaterial({
      color: 0x0c0817,
      emissive: 0x261240,
      emissiveIntensity: 0.25,
      roughness: 0.62,
      metalness: 0.32,
    });
    const eclipseSphere = new THREE.Mesh(new THREE.SphereGeometry(2.35, 24, 20), primaryMat);
    eclipseSphere.position.y = 3.8;
    core.add(eclipseSphere);

    const solarRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.22, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0xf59d38, emissive: 0xd96214, emissiveIntensity: 0.85, roughness: 0.4 }),
    );
    solarRing.position.y = 3.8;
    ringA.add(solarRing);

    const lunarRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.18, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x45e8f5, emissive: 0x1ab5cc, emissiveIntensity: 0.85, roughness: 0.4 }),
    );
    lunarRing.position.y = 3.8;
    lunarRing.rotation.x = Math.PI * 0.35;
    ringB.add(lunarRing);
  }

  // Boss Polarity Shield Aura
  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(b.radius * 1.25, 22, 16),
    new THREE.MeshBasicMaterial({
      color: 0xffaa42,
      transparent: true,
      opacity: 0.26,
      wireframe: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  shieldMesh.position.y = 2.8;
  shieldMesh.visible = false;
  root.add(shieldMesh);

  // Boss Attack Telegraph Circle
  const telegraphMesh = new THREE.Mesh(
    new THREE.RingGeometry(b.radius * 1.1, b.radius * 2.5, 40),
    new THREE.MeshBasicMaterial({
      color: 0xff4f3d,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  telegraphMesh.rotation.x = -Math.PI / 2;
  telegraphMesh.position.y = 0.14;
  telegraphMesh.visible = false;
  root.add(telegraphMesh);

  return { id: b.id, root, core, ringA, ringB, shieldMesh, telegraphMesh, twinGroup, primaryMat };
}

export function updateBossVisual(vis: BossVisual, b: BossState, time: number): void {
  vis.root.position.set(b.x, b.y, b.z);
  vis.root.visible = !b.defeated;
  if (b.defeated) return;

  const hoverY = Math.sin(time * 2.2) * 0.35;
  vis.core.position.y = hoverY;
  vis.core.rotation.y = b.facing;

  vis.ringA.rotation.y = time * (b.staggerTimer > 0 ? 0.25 : 1.15);
  vis.ringB.rotation.y = -time * 0.85;
  vis.ringB.rotation.z = Math.sin(time * 0.9) * 0.35;

  if (vis.twinGroup && b.twinX !== undefined && b.twinZ !== undefined) {
    vis.twinGroup.visible = (b.twinHp ?? 0) > 0;
    vis.twinGroup.position.set(b.twinX - b.x, hoverY, b.twinZ - b.z);
    vis.twinGroup.rotation.y = -time * 1.4;
  }

  vis.shieldMesh.visible = b.shieldType !== 'none' && b.shieldHp > 0;
  if (vis.shieldMesh.visible) {
    const sMat = vis.shieldMesh.material as THREE.MeshBasicMaterial;
    if (b.shieldType === 'solar') sMat.color.setHex(0xff922e);
    else if (b.shieldType === 'lunar') sMat.color.setHex(0x45f5ff);
    else if (b.shieldType === 'mirror') sMat.color.setHex(0xc8f8ff);
    else sMat.color.setHex(0xd6a856);
    vis.shieldMesh.rotation.y = time * 0.9;
  }

  vis.telegraphMesh.visible = b.telegraphTimer > 0;
  if (vis.telegraphMesh.visible) {
    vis.telegraphMesh.scale.setScalar(1 + Math.sin(time * 18) * 0.08);
  }

  if (b.hitFlash > 0) {
    vis.primaryMat.emissive.setHex(0xffd28a);
    vis.primaryMat.emissiveIntensity = 0.72;
  } else if (b.staggerTimer > 0) {
    vis.primaryMat.emissive.setHex(0x45e8f5);
    vis.primaryMat.emissiveIntensity = 0.62 + Math.sin(time * 16) * 0.18;
  } else {
    vis.primaryMat.emissive.setHex(b.kind === 'solstice' ? 0x261240 : b.kind === 'bellkeeper' ? 0x6b4b1c : 0xff7b24);
    vis.primaryMat.emissiveIntensity = b.kind === 'solstice' ? 0.25 : b.kind === 'bellkeeper' ? 0.18 : 0.45;
  }
}
