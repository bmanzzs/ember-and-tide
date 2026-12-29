import * as THREE from 'three';
import type { ActNumber, PlatformDef, PropDef, PuzzleRuntime, RampDef } from '../types';
import { getGameTextures } from './textures';
import { createWaterfallMaterial } from './shaders';

export interface AnimatedProp {
  mesh: THREE.Object3D;
  kind: 'sway' | 'jellyfish' | 'spin' | 'bob' | 'waterfall';
  phase: number;
  baseY: number;
  mat?: THREE.ShaderMaterial;
}

export interface PuzzleVisual {
  id: string;
  root: THREE.Group;
  flame?: THREE.Object3D;
  water?: THREE.Object3D;
  barrier?: THREE.Object3D;
  crystal?: THREE.Object3D;
  light?: THREE.PointLight;
  waterfallMat?: THREE.ShaderMaterial;
  bellBody?: THREE.Object3D;
  ringMesh?: THREE.Mesh;
}

function getPlatformMaterial(kind: PlatformDef['kind'], act: ActNumber): THREE.MeshStandardMaterial {
  const tex = getGameTextures();
  switch (kind) {
    case 'moss':
      return new THREE.MeshStandardMaterial({
        map: tex.mossStone,
        bumpMap: tex.flagstoneBump,
        bumpScale: 0.14,
        roughness: 0.76,
      });
    case 'stained':
      return new THREE.MeshStandardMaterial({
        map: tex.stainedGlass,
        emissiveMap: tex.stainedGlass,
        emissive: new THREE.Color(0xffaa66),
        emissiveIntensity: 0.42,
        roughness: 0.25,
        metalness: 0.15,
      });
    case 'marble':
      return new THREE.MeshStandardMaterial({
        map: tex.moonMarble,
        bumpMap: tex.flagstoneBump,
        bumpScale: 0.08,
        roughness: 0.35,
        metalness: 0.12,
      });
    case 'gold':
    case 'gear':
    case 'elevator':
      return new THREE.MeshStandardMaterial({
        map: tex.goldAstrolabe,
        roughness: 0.68,
        metalness: 0.28,
      });
    case 'obsidian':
      return new THREE.MeshStandardMaterial({
        map: tex.obsidian,
        emissiveMap: tex.obsidian,
        emissive: new THREE.Color(0x9b59ff),
        emissiveIntensity: 0.35,
        roughness: 0.36,
        metalness: 0.25,
      });
    case 'ice_bridge':
      return new THREE.MeshStandardMaterial({
        map: tex.iceCrystal,
        emissive: new THREE.Color(0x3ce8ff),
        emissiveIntensity: 0.38,
        roughness: 0.16,
        metalness: 0.1,
        transparent: true,
        opacity: 0.88,
      });
    case 'barge':
      return new THREE.MeshStandardMaterial({
        map: tex.woodDeck,
        roughness: 0.68,
        metalness: 0.1,
      });
    case 'bridge':
      return new THREE.MeshStandardMaterial({
        map: act === 3 ? tex.moonMarble : tex.flagstone,
        bumpMap: tex.flagstoneBump,
        bumpScale: 0.12,
        roughness: 0.6,
        color: act === 2 ? 0x9b8da8 : 0xefe3ce,
      });
    default:
      return new THREE.MeshStandardMaterial({
        map: act === 3 ? tex.moonMarble : act === 1 ? tex.mossStone : tex.flagstone,
        bumpMap: tex.flagstoneBump,
        bumpScale: 0.14,
        roughness: 0.68,
        color: act === 2 ? 0x8d8299 : act === 4 ? 0xf2e8d8 : 0xf4ebd9,
      });
  }
}

/**
 * Builds a gorgeous sculpted floating island with beveled rim trim and tapered craggy rock underside
 */
export function buildPlatformMesh(def: PlatformDef, act: ActNumber): THREE.Group {
  const group = new THREE.Group();
  group.position.set(def.x, def.y, def.z);

  const topMat = getPlatformMaterial(def.kind, act);
  // Tile stonework proportionally to island size so masonry stays crisp and architectural!
  if (topMat.map && def.kind !== 'stained' && def.kind !== 'gold' && def.kind !== 'gear') {
    const clonedMap = topMat.map.clone();
    clonedMap.needsUpdate = true;
    const spanX = def.shape === 'cylinder' ? (def.radius ?? def.w * 0.5) * 2 : def.w;
    const spanZ = def.shape === 'cylinder' ? (def.radius ?? def.d * 0.5) * 2 : def.d;
    clonedMap.repeat.set(Math.max(1, Math.round(spanX / 7)), Math.max(1, Math.round(spanZ / 7)));
    topMat.map = clonedMap;
  }
  const rimCol =
    act === 1 ? 0xd8c39b : act === 2 ? 0xc47e42 : act === 3 ? 0x3eb0c9 : act === 4 ? 0xdab45c : 0xcfa368;
  const rockCol =
    act === 1 ? 0x5c5349 : act === 2 ? 0x2c2233 : act === 3 ? 0x132742 : act === 4 ? 0x453b5c : 0x261d33;

  const rimMat = new THREE.MeshStandardMaterial({ color: rimCol, roughness: 0.45, metalness: 0.42 });
  const rockMat = new THREE.MeshStandardMaterial({ color: rockCol, roughness: 0.9, flatShading: true });

  if (def.shape === 'cylinder') {
    const r = def.radius ?? def.w * 0.5;
    const h = def.h;

    const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, h, 28), topMat);
    top.position.y = -h * 0.5;
    top.receiveShadow = true;
    top.castShadow = true;
    group.add(top);

    // Ornate carved rim
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.14, 8, 36), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.05;
    group.add(rim);

    // Tapered floating island rock underside (skip for thin dynamic bridges/gears)
    if (def.kind !== 'gear' && def.kind !== 'ice_bridge' && def.kind !== 'obsidian' && def.kind !== 'elevator') {
      const underDepth = Math.min(12, Math.max(4.5, r * 0.72));
      const under = new THREE.Mesh(new THREE.ConeGeometry(r * 0.92, underDepth, 11), rockMat);
      under.rotation.x = Math.PI;
      under.position.y = -h - underDepth * 0.5 + 0.2;
      group.add(under);
    }

    if (def.kind === 'gear') {
      // Rotating brass clockwork gear arm bridge!
      const len = def.gearLength ?? 15;
      const bw = def.gearWidth ?? 3.4;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(len, 0.65, bw), topMat);
      arm.position.y = -0.32;
      arm.receiveShadow = true;
      arm.castShadow = true;
      group.add(arm);

      // Brass gear teeth around central hub
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.75, 0.7), rimMat);
        tooth.position.set(Math.cos(a) * (r + 0.35), -0.35, Math.sin(a) * (r + 0.35));
        tooth.rotation.y = -a;
        group.add(tooth);
      }
    }

    if (def.kind === 'elevator') {
      // Glowing floating celestial lift platform with 4 corner brass pillars
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 3.2, 8), rimMat);
        post.position.set(Math.cos(a) * (r - 0.8), 1.6, Math.sin(a) * (r - 0.8));
        group.add(post);
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffb342, emissiveIntensity: 2.0 }),
        );
        orb.position.set(Math.cos(a) * (r - 0.8), 3.35, Math.sin(a) * (r - 0.8));
        group.add(orb);
      }
    }
  } else {
    const { w, d, h } = def;
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), topMat);
    top.position.y = -h * 0.5;
    top.receiveShadow = true;
    top.castShadow = true;
    group.add(top);

    // Subtle stone trim border strips
    const trimH = 0.22;
    const trimA = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, trimH, d + 0.24), rimMat);
    trimA.position.y = -trimH * 0.5 - 0.04;
    trimA.receiveShadow = true;
    group.add(trimA);

    if (def.kind === 'barge') {
      // Gilded Venetian Foundry Rail-Barge hull + prow lantern!
      const prow = new THREE.Mesh(new THREE.ConeGeometry(w * 0.52, 3.4, 4), rimMat);
      prow.rotation.x = -Math.PI / 2;
      prow.rotation.y = Math.PI / 4;
      prow.position.set(0, -0.3, -d * 0.5 - 1.5);
      group.add(prow);

      const railGeo = new THREE.BoxGeometry(0.22, 0.72, d - 0.6);
      const railL = new THREE.Mesh(railGeo, rimMat);
      railL.position.set(-w * 0.5 + 0.15, 0.36, 0);
      const railR = new THREE.Mesh(railGeo, rimMat);
      railR.position.set(w * 0.5 - 0.15, 0.36, 0);
      group.add(railL, railR);
    } else if (def.kind !== 'ice_bridge' && def.kind !== 'obsidian' && def.kind !== 'bridge') {
      // Tapered floating rock underside for main islands
      const underDepth = Math.min(11, Math.max(4, Math.min(w, d) * 0.52));
      const under = new THREE.Mesh(
        new THREE.CylinderGeometry(Math.min(w, d) * 0.55, 0.9, underDepth, 7),
        rockMat,
      );
      under.scale.set(w / Math.min(w, d) * 0.82, 1, d / Math.min(w, d) * 0.82);
      under.position.y = -h - underDepth * 0.5 + 0.2;
      group.add(under);
    }
  }

  return group;
}

export function buildRampMesh(def: RampDef, act: ActNumber): THREE.Group {
  const g = new THREE.Group();
  const mat = getPlatformMaterial(def.kind, act);
  const steps = Math.max(5, Math.round(Math.abs(def.yEnd - def.yStart) * 3.5));

  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const tm = (t0 + t1) * 0.5;
    const stepY = def.yStart + (def.yEnd - def.yStart) * tm;
    const stepH = Math.max(0.5, stepY - Math.min(def.yStart, def.yEnd) + 0.8);

    const sw = def.axis === 'x' ? def.w / steps + 0.12 : def.w;
    const sd = def.axis === 'z' ? def.d / steps + 0.12 : def.d;
    const sx = def.axis === 'x' ? def.x - def.w * 0.5 + def.w * tm : def.x;
    const sz = def.axis === 'z' ? def.z - def.d * 0.5 + def.d * tm : def.z;

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sw, stepH, sd), mat);
    mesh.position.set(sx, stepY - stepH * 0.5, sz);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    g.add(mesh);
  }
  return g;
}

export function buildPropMesh(def: PropDef, act: ActNumber, animatedOut: AnimatedProp[]): THREE.Group {
  const g = new THREE.Group();
  g.position.set(def.x, def.y, def.z);
  g.rotation.y = def.rotY ?? 0;
  const s = def.scale ?? 1;
  g.scale.setScalar(s);

  const tex = getGameTextures();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: act === 3 ? tex.moonMarble : tex.flagstone,
    color: act === 2 ? 0x7e738c : act === 3 ? 0x99bdd9 : 0xede0c8,
    roughness: 0.72,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xdcb25a,
    roughness: 0.28,
    metalness: 0.78,
  });

  if (def.kind === 'blossom_tree') {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4f3227, roughness: 0.88 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.44, 2.9, 10), trunkMat);
    trunk.position.y = 1.45;
    trunk.rotation.z = 0.08;
    trunk.castShadow = true;
    g.add(trunk);

    // Expressive gnarled side branches
    const branchL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 1.4, 7), trunkMat);
    branchL.position.set(-0.55, 2.35, 0.15);
    branchL.rotation.z = 0.65;
    const branchR = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 1.3, 7), trunkMat);
    branchR.position.set(0.55, 2.45, -0.15);
    branchR.rotation.z = -0.6;
    g.add(branchL, branchR);

    const canopy = new THREE.Group();
    canopy.position.set(0.05, 3.05, 0);
    const blossomHex = def.colorHex ?? (act === 1 ? 0xf27da8 : 0xf5be6b);
    const deepCol = new THREE.Color(blossomHex).multiplyScalar(0.76);
    const brightCol = new THREE.Color(blossomHex).lerp(new THREE.Color(0xfff0f5), 0.38);

    const shadowLeafMat = new THREE.MeshStandardMaterial({
      color: deepCol,
      roughness: 0.78,
    });
    const sunlitLeafMat = new THREE.MeshStandardMaterial({
      color: brightCol,
      emissive: blossomHex,
      emissiveIntensity: 0.08,
      roughness: 0.68,
    });
    const puffs: [number, number, number, number, boolean][] = [
      [0, 0.2, 0, 1.48, false],
      [-1.12, -0.18, 0.42, 1.05, false],
      [1.06, -0.1, -0.35, 1.12, false],
      [-0.5, 0.45, -0.82, 0.96, false],
      [0.18, 0.96, 0.25, 1.02, true],
      [-0.78, 0.56, 0.48, 0.85, true],
      [0.86, 0.52, 0.22, 0.82, true],
    ];
    for (const [px, py, pz, pr, isSunlit] of puffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(pr, 14, 10), isSunlit ? sunlitLeafMat : shadowLeafMat);
      m.scale.set(1.12, 0.82, 1.06);
      m.position.set(px, py, pz);
      m.castShadow = true;
      m.receiveShadow = true;
      canopy.add(m);
    }
    g.add(canopy);
    animatedOut.push({ mesh: canopy, kind: 'sway', phase: def.x * 0.4 + def.z * 0.2, baseY: 3.05 });
  } else if (def.kind === 'cypress_tree') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.24, 1.4, 7),
      new THREE.MeshStandardMaterial({ color: 0x4d372c, roughness: 0.9 }),
    );
    trunk.position.y = 0.7;
    g.add(trunk);
    const fol = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 4.6, 9),
      new THREE.MeshStandardMaterial({ color: 0x2c6e58, roughness: 0.72, flatShading: true }),
    );
    fol.position.y = 3.2;
    fol.castShadow = true;
    g.add(fol);
    animatedOut.push({ mesh: fol, kind: 'sway', phase: def.x + def.z, baseY: 3.2 });
  } else if (def.kind === 'arch' || def.kind === 'stained_arch') {
    const colGeo = new THREE.CylinderGeometry(0.42, 0.48, 5.2, 10);
    const colL = new THREE.Mesh(colGeo, stoneMat);
    colL.position.set(-2.6, 2.6, 0);
    colL.castShadow = true;
    const colR = new THREE.Mesh(colGeo, stoneMat);
    colR.position.set(2.6, 2.6, 0);
    colR.castShadow = true;
    const archTop = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.42, 10, 24, Math.PI), stoneMat);
    archTop.position.set(0, 5.1, 0);
    archTop.castShadow = true;
    g.add(colL, colR, archTop);

    if (def.kind === 'stained_arch') {
      const rose = new THREE.Mesh(
        new THREE.CircleGeometry(2.25, 24, 0, Math.PI),
        new THREE.MeshStandardMaterial({
          map: tex.stainedGlass,
          emissiveMap: tex.stainedGlass,
          emissive: new THREE.Color(act === 3 ? 0x45e2f5 : 0xf59d42),
          emissiveIntensity: 0.68,
          transparent: true,
          opacity: 0.9,
          side: THREE.DoubleSide,
        }),
      );
      rose.position.set(0, 5.1, 0);
      g.add(rose);
    }
  } else if (def.kind === 'pillar') {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 1.4), stoneMat);
    base.position.y = 0.25;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 4.4, 10), stoneMat);
    shaft.position.y = 2.6;
    shaft.castShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.3), stoneMat);
    cap.position.y = 4.95;
    g.add(base, shaft, cap);
  } else if (def.kind === 'lantern') {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 2.8, 8), brassMat);
    post.position.y = 1.4;
    const lampCol = def.colorHex ?? (act === 3 ? 0x55f5ff : 0xffb857);
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: lampCol, emissive: lampCol, emissiveIntensity: 1.35 }),
    );
    orb.position.y = 3.05;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.42, 6), brassMat);
    roof.position.y = 3.48;
    g.add(post, orb, roof);
  } else if (def.kind === 'jellyfish') {
    const jCol = def.colorHex ?? 0x45f5ee;
    const bell = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
      new THREE.MeshStandardMaterial({
        color: jCol,
        emissive: jCol,
        emissiveIntensity: 0.95,
        transparent: true,
        opacity: 0.76,
        side: THREE.DoubleSide,
      }),
    );
    g.add(bell);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const tent = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.015, 2.8, 6),
        new THREE.MeshBasicMaterial({ color: 0xb0ffff, transparent: true, opacity: 0.65 }),
      );
      tent.position.set(Math.cos(a) * 0.65, -1.35, Math.sin(a) * 0.65);
      g.add(tent);
    }
    animatedOut.push({ mesh: g, kind: 'jellyfish', phase: def.x * 0.7 + def.z, baseY: def.y });
  } else if (def.kind === 'coral_cluster') {
    const cCol = def.colorHex ?? 0x3ef2d6;
    const cMat = new THREE.MeshStandardMaterial({
      color: cCol,
      emissive: cCol,
      emissiveIntensity: 0.85,
      roughness: 0.4,
    });
    for (let i = 0; i < 5; i++) {
      const h = 1.0 + (i % 3) * 0.65;
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.24, h, 7), cMat);
      branch.position.set(Math.cos(i * 1.4) * 0.45, h * 0.5, Math.sin(i * 1.4) * 0.45);
      branch.rotation.z = (i - 2) * 0.16;
      g.add(branch);
    }
  } else if (def.kind === 'astrolabe_ring') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.28, 10, 64), brassMat);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.18, 8, 48), brassMat);
    ring2.rotation.x = Math.PI * 0.35;
    g.add(ring, ring2);
    animatedOut.push({ mesh: g, kind: 'spin', phase: def.x * 0.3, baseY: def.y });
  } else if (def.kind === 'crystal_spire') {
    const col = def.colorHex ?? (act === 5 ? 0xffb347 : 0x52f2ff);
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.75, 4.4, 6),
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.65,
        roughness: 0.22,
        metalness: 0.15,
      }),
    );
    spire.position.y = 2.2;
    g.add(spire);
  } else if (def.kind === 'waterfall_decor') {
    const wfMat = createWaterfallMaterial();
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 16), wfMat);
    curtain.position.y = -7.5;
    g.add(curtain);
    animatedOut.push({ mesh: curtain, kind: 'waterfall', phase: 0, baseY: -7.5, mat: wfMat });
  } else if (def.kind === 'ruin_wall') {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.8, 0.7), stoneMat);
    wall.position.y = 1.4;
    wall.castShadow = true;
    wall.receiveShadow = true;
    g.add(wall);
  } else if (def.kind === 'statue') {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 1.2, 8), stoneMat);
    ped.position.y = 0.6;
    const ob = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), brassMat);
    ob.position.y = 2.4;
    g.add(ped, ob);
    animatedOut.push({ mesh: ob, kind: 'bob', phase: def.x, baseY: 2.4 });
  }

  return g;
}

export function buildPuzzleVisual(p: PuzzleRuntime): PuzzleVisual {
  const root = new THREE.Group();
  root.position.set(p.x, p.y, p.z);
  const vis: PuzzleVisual = { id: p.id, root };
  const tex = getGameTextures();

  const stoneMat = new THREE.MeshStandardMaterial({ map: tex.flagstone, roughness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdfb45a, roughness: 0.3, metalness: 0.78 });

  if (p.kind === 'brazier') {
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.6, 1.05, 10), brassMat);
    bowl.position.y = 0.52;
    bowl.castShadow = true;
    root.add(bowl);

    const flame = new THREE.Group();
    const f1 = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: 0xffa638, emissive: 0xff771c, emissiveIntensity: 2.6 }),
    );
    f1.position.y = 1.55;
    flame.add(f1);
    flame.visible = p.activated;
    root.add(flame);
    vis.flame = flame;

    const light = new THREE.PointLight(0xff8c32, p.activated ? 7 : 0, 18, 1.5);
    light.position.y = 2.2;
    root.add(light);
    vis.light = light;
  } else if (p.kind === 'aqueduct') {
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.72, 14), stoneMat);
    basin.position.y = 0.36;
    root.add(basin);

    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.12, 0.25, 14),
      new THREE.MeshStandardMaterial({
        color: 0x45f5ee,
        emissive: 0x1fc4d6,
        emissiveIntensity: 1.6,
        roughness: 0.15,
      }),
    );
    water.position.y = 0.68;
    water.visible = p.activated;
    root.add(water);
    vis.water = water;
  } else if (p.kind === 'waterfall') {
    const wfMat = createWaterfallMaterial();
    const stream = new THREE.Mesh(new THREE.BoxGeometry(p.w, 0.55, p.d), wfMat);
    stream.position.y = -0.22;
    root.add(stream);
    vis.waterfallMat = wfMat;
    vis.water = stream;
  } else if (p.kind === 'ice_seal') {
    const crystal = new THREE.Mesh(
      new THREE.BoxGeometry(p.w, 2.8, p.d),
      new THREE.MeshStandardMaterial({
        map: tex.iceCrystal,
        emissive: 0x55e8ff,
        emissiveIntensity: 0.7,
        transparent: true,
        opacity: 0.85,
      }),
    );
    crystal.position.y = 1.4;
    root.add(crystal);
    vis.barrier = crystal;
  } else if (p.kind === 'magma_pool') {
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(p.w, 0.45, p.d),
      new THREE.MeshStandardMaterial({
        color: 0xff5a14,
        emissive: 0xff6214,
        emissiveIntensity: 1.8,
        roughness: 0.35,
      }),
    );
    pool.position.y = -0.22;
    root.add(pool);
    vis.water = pool;

    const crust = new THREE.Mesh(
      new THREE.BoxGeometry(p.w, 0.52, p.d),
      new THREE.MeshStandardMaterial({
        map: tex.obsidian,
        emissiveMap: tex.obsidian,
        emissive: 0x9c66ff,
        emissiveIntensity: 0.65,
        roughness: 0.3,
      }),
    );
    crust.position.y = -0.2;
    crust.visible = false;
    root.add(crust);
    vis.crystal = crust;
  } else if (p.kind === 'plate') {
    const col = p.requiresRole === 'ember' ? 0xff9b38 : p.requiresRole === 'tide' ? 0x45f5ee : 0xffe08a;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(p.radius, p.radius + 0.15, 0.2, 18), stoneMat);
    base.position.y = 0.1;
    const rune = new THREE.Mesh(
      new THREE.PlaneGeometry(p.radius * 2.1, p.radius * 2.1),
      new THREE.MeshBasicMaterial({
        map: tex.glowRune,
        color: col,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    rune.rotation.x = -Math.PI / 2;
    rune.position.y = 0.24;
    root.add(base, rune);
    vis.ringMesh = rune;
  } else if (p.kind === 'prism_emitter') {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.9, 1.5, 10), brassMat);
    ped.position.y = 0.75;
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({ color: 0xffcf54, emissive: 0xff9c24, emissiveIntensity: 2.3 }),
    );
    orb.position.y = 1.9;
    root.add(ped, orb);
    vis.crystal = orb;
  } else if (p.kind === 'prism_receiver') {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.95, 1.4, 8), stoneMat);
    ped.position.y = 0.7;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshStandardMaterial({
        color: 0x89c4ff,
        emissive: 0x3ef0ff,
        emissiveIntensity: 0.4,
        roughness: 0.15,
      }),
    );
    gem.position.y = 2.0;
    root.add(ped, gem);
    vis.crystal = gem;
  } else if (p.kind === 'bell') {
    const frameL = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 3.6, 8), stoneMat);
    frameL.position.set(-1.1, 1.8, 0);
    const frameR = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 3.6, 8), stoneMat);
    frameR.position.set(1.1, 1.8, 0);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.26, 0.35), brassMat);
    bar.position.y = 3.55;
    const bellBody = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.55, 14), brassMat);
    bellBody.position.y = 2.55;
    root.add(frameL, frameR, bar, bellBody);
    vis.bellBody = bellBody;
  } else if (p.kind === 'gear_control') {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 1.2, 12), brassMat);
    ped.position.y = 0.6;
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.14, 8, 16), brassMat);
    wheel.position.y = 1.65;
    root.add(ped, wheel);
    vis.crystal = wheel;
  } else if (p.kind === 'coral_chime') {
    const col = 0x45f5ee;
    const chime = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 2.6, 7),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.65 }),
    );
    chime.position.y = 1.3;
    root.add(chime);
    vis.crystal = chime;
  } else if (p.kind === 'gate') {
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.2, 0.9), stoneMat);
    postL.position.set(-p.w * 0.5, 2.1, 0);
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.2, 0.9), stoneMat);
    postR.position.set(p.w * 0.5, 2.1, 0);
    const barrier = new THREE.Group();
    barrier.position.y = 1.85;
    const veil = new THREE.Mesh(
      new THREE.PlaneGeometry(p.w - 0.7, 3.5),
      new THREE.MeshBasicMaterial({
        map: tex.glowRune,
        color: 0xffb347,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    barrier.add(veil);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xdfb45a,
      emissive: 0xe68422,
      emissiveIntensity: 0.55,
      roughness: 0.4,
      metalness: 0.65,
    });
    const barCount = Math.max(3, Math.round(p.w / 1.4));
    for (let i = 0; i < barCount; i++) {
      const bx = -p.w * 0.42 + (i / Math.max(1, barCount - 1)) * (p.w * 0.84);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.5, 8), barMat);
      bar.position.x = bx;
      barrier.add(bar);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.6, 0.32, 0.65), brassMat);
    lintel.position.y = 3.95;
    root.add(postL, postR, lintel, barrier);
    vis.barrier = barrier;
  } else if (p.kind === 'relic') {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, 0.75, 10), stoneMat);
    ped.position.y = 0.37;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffe478,
        emissive: 0xffaa2b,
        emissiveIntensity: 2.6,
        metalness: 0.4,
        roughness: 0.1,
      }),
    );
    gem.position.y = 1.65;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.88, 0.045, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x7ef7ff }),
    );
    halo.position.y = 1.65;
    root.add(ped, gem, halo);
    vis.crystal = gem;
    vis.flame = halo;
  } else if (p.kind === 'portal' || p.kind === 'beacon') {
    const isBeacon = p.kind === 'beacon';
    const r = isBeacon ? 2.8 : 2.1;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.45, 0.45, 24), brassMat);
    base.position.y = 0.22;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(r, 0.24, 10, 32, Math.PI), brassMat);
    arch.position.y = 0.4;
    const rune = new THREE.Mesh(
      new THREE.PlaneGeometry(r * 2.4, r * 2.4),
      new THREE.MeshBasicMaterial({
        map: tex.glowRune,
        color: isBeacon ? 0xffe484 : 0x5ff5ff,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    rune.rotation.x = -Math.PI / 2;
    rune.position.y = 0.5;
    const pillarBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, r * 0.75, isBeacon ? 42 : 12, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: isBeacon ? 0xffe08a : 0x6bf5ff,
        transparent: true,
        opacity: isBeacon ? 0.18 : 0.22,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );
    pillarBeam.position.y = isBeacon ? 21 : 6;
    root.add(base, arch, rune, pillarBeam);
    vis.ringMesh = rune;
    vis.flame = pillarBeam;
  } else if (p.kind === 'barge_furnace' || p.kind === 'barge_valve') {
    const isFurnace = p.kind === 'barge_furnace';
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 1.5, 12),
      isFurnace ? brassMat : new THREE.MeshStandardMaterial({ color: 0x3f88a8, metalness: 0.65, roughness: 0.3 }),
    );
    body.position.y = 0.75;
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 12, 10),
      new THREE.MeshStandardMaterial({
        color: isFurnace ? 0xff922e : 0x52f2ff,
        emissive: isFurnace ? 0xff6b14 : 0x2de8ff,
        emissiveIntensity: 2.0,
      }),
    );
    glow.position.y = 1.6;
    root.add(body, glow);
    vis.crystal = glow;
  }

  return vis;
}

export function updatePuzzleVisual(vis: PuzzleVisual, p: PuzzleRuntime, time: number): void {
  vis.root.position.set(p.x, p.y, p.z);

  if (p.kind === 'brazier') {
    if (vis.flame) {
      vis.flame.visible = p.activated;
      if (p.activated) {
        vis.flame.scale.set(1, 0.92 + Math.sin(time * 10 + p.x) * 0.15, 1);
      }
    }
    if (vis.light) vis.light.intensity = p.activated ? 7.5 + Math.sin(time * 9) * 1.2 : 0;
  } else if (p.kind === 'aqueduct') {
    if (vis.water) vis.water.visible = p.activated;
  } else if (p.kind === 'waterfall') {
    if (vis.waterfallMat) {
      vis.waterfallMat.uniforms.uTime.value = time;
      vis.waterfallMat.uniforms.uFrozen.value = p.activated ? 1.0 : 0.0;
    }
  } else if (p.kind === 'ice_seal') {
    if (vis.barrier) {
      vis.barrier.visible = !p.activated;
      const scale = Math.max(0.05, 1 - p.progress);
      vis.barrier.scale.set(1, scale, 1);
    }
  } else if (p.kind === 'magma_pool') {
    if (vis.crystal) vis.crystal.visible = p.activated;
    if (vis.water) vis.water.visible = !p.activated;
  } else if (p.kind === 'plate') {
    if (vis.ringMesh) {
      vis.ringMesh.rotation.z = time * (p.activated ? 2.4 : 0.45);
      (vis.ringMesh.material as THREE.MeshBasicMaterial).opacity = p.activated ? 1.0 : 0.48;
    }
  } else if (p.kind === 'prism_receiver' && vis.crystal) {
    vis.crystal.rotation.y = time * (p.activated ? 3.5 : 0.8);
    const mat = (vis.crystal as THREE.Mesh).material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = p.activated || p.litByBeam ? 2.8 : 0.45;
  } else if (p.kind === 'prism_emitter' && vis.crystal) {
    vis.crystal.rotation.y = time * 1.6;
  } else if (p.kind === 'bell' && vis.bellBody) {
    vis.bellBody.rotation.z = p.timer > 0 ? Math.sin(time * 22) * 0.35 * Math.min(1, p.timer) : 0;
  } else if (p.kind === 'gear_control' && vis.crystal) {
    vis.crystal.rotation.z = time * (p.activated ? 0.1 : 1.8);
  } else if (p.kind === 'coral_chime' && vis.crystal) {
    const mat = (vis.crystal as THREE.Mesh).material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = p.activated ? 2.8 : 0.65;
  } else if (p.kind === 'gate' && vis.barrier) {
    const targetY = p.activated ? -2.4 : 1.85;
    vis.barrier.position.y += (targetY - vis.barrier.position.y) * 0.14;
    vis.barrier.visible = !p.activated || vis.barrier.position.y > -1.9;
  } else if (p.kind === 'relic') {
    vis.root.visible = !p.activated;
    if (vis.crystal) {
      vis.crystal.rotation.y = time * 2.1;
      vis.crystal.position.y = 1.65 + Math.sin(time * 2.8) * 0.22;
    }
    if (vis.flame) {
      vis.flame.rotation.x = time * 1.4;
      vis.flame.rotation.y = time * 1.9;
    }
  } else if (p.kind === 'portal' || p.kind === 'beacon') {
    if (vis.ringMesh) vis.ringMesh.rotation.z = time * (p.activated ? 1.8 : 0.45);
    if (vis.flame) {
      const m = (vis.flame as THREE.Mesh).material as THREE.MeshBasicMaterial;
      m.opacity = p.activated ? 0.48 + Math.sin(time * 4) * 0.12 : 0.12;
    }
  } else if ((p.kind === 'barge_furnace' || p.kind === 'barge_valve') && vis.crystal) {
    vis.crystal.scale.setScalar(0.9 + Math.sin(time * 6) * 0.14 + p.heat * 0.25);
  }
}
