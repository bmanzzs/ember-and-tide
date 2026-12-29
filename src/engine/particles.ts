import * as THREE from 'three';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  gravity: number;
  drag: number;
  life: number;
  maxLife: number;
  sizeStart: number;
  sizeEnd: number;
  r: number;
  g: number;
  b: number;
}

interface ShockRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  maxScale: number;
}

const MAX_PARTICLES = 1400;

export class ParticleSystem {
  private particles: Particle[] = [];
  private cursor = 0;
  private geo: THREE.BufferGeometry;
  private positions: Float32Array;
  private colors: Float32Array;
  private sizes: Float32Array;
  private points: THREE.Points;

  private rings: ShockRing[] = [];
  private ringGeo: THREE.RingGeometry;
  private scene: THREE.Scene;

  // Ambient drifting weather motes (petals, embers, spores, sparks)
  private ambientCount = 220;
  private ambientPos: Float32Array;
  private ambientVel: Float32Array;
  private ambientGeo: THREE.BufferGeometry;
  private ambientMat: THREE.PointsMaterial;
  private ambientPoints: THREE.Points;
  private ambientKind: 'petals' | 'embers' | 'spores' | 'sparks' | 'eclipse' = 'petals';

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0, y: -999, z: 0,
        vx: 0, vy: 0, vz: 0,
        gravity: 0, drag: 0.98,
        life: 0, maxLife: 1,
        sizeStart: 0.5, sizeEnd: 0,
        r: 1, g: 1, b: 1,
      });
    }

    this.positions = new Float32Array(MAX_PARTICLES * 3);
    this.colors = new Float32Array(MAX_PARTICLES * 3);
    this.sizes = new Float32Array(MAX_PARTICLES);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.positions[i * 3 + 1] = -999;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      vertexShader: /* glsl */ `
        attribute float size;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(size * (320.0 / max(-mvPosition.z, 1.0)), 1.0, 96.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 1.75);
          gl_FragColor = vec4(vColor * (0.9 + soft * 0.7), soft);
        }
      `,
    });

    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);

    this.ringGeo = new THREE.RingGeometry(0.76, 1.0, 40);
    this.ringGeo.rotateX(-Math.PI / 2);

    // Ambient weather particles
    this.ambientPos = new Float32Array(this.ambientCount * 3);
    this.ambientVel = new Float32Array(this.ambientCount * 3);
    for (let i = 0; i < this.ambientCount; i++) {
      this.ambientPos[i * 3] = (Math.random() - 0.5) * 65;
      this.ambientPos[i * 3 + 1] = Math.random() * 20;
      this.ambientPos[i * 3 + 2] = (Math.random() - 0.5) * 65;
      this.ambientVel[i * 3] = (Math.random() - 0.5) * 1.4;
      this.ambientVel[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
      this.ambientVel[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    this.ambientGeo = new THREE.BufferGeometry();
    this.ambientGeo.setAttribute('position', new THREE.BufferAttribute(this.ambientPos, 3));

    // Soft circular glowing petal / spore sprite texture (never hard WebGL squares!)
    const sprCanvas = document.createElement('canvas');
    sprCanvas.width = 64;
    sprCanvas.height = 64;
    const sctx = sprCanvas.getContext('2d')!;
    const grad = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.75)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 64, 64);
    const sprTex = new THREE.CanvasTexture(sprCanvas);

    this.ambientMat = new THREE.PointsMaterial({
      color: 0xffb7d5,
      map: sprTex,
      size: 0.62,
      transparent: true,
      opacity: 0.85,
      alphaTest: 0.02,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.ambientPoints = new THREE.Points(this.ambientGeo, this.ambientMat);
    this.ambientPoints.frustumCulled = false;
    scene.add(this.ambientPoints);
  }

  setAmbientTheme(colorHex: number, kind: 'petals' | 'embers' | 'spores' | 'sparks' | 'eclipse'): void {
    this.ambientKind = kind;
    this.ambientMat.color.setHex(colorHex);
    this.ambientMat.size = kind === 'petals' ? 0.52 : kind === 'spores' ? 0.44 : 0.36;
  }

  spawn(opts: {
    x: number; y: number; z: number;
    vx?: number; vy?: number; vz?: number;
    gravity?: number; drag?: number;
    life?: number; sizeStart?: number; sizeEnd?: number;
    color: number;
  }): void {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;
    const c = new THREE.Color(opts.color);
    p.active = true;
    p.x = opts.x; p.y = opts.y; p.z = opts.z;
    p.vx = opts.vx ?? 0; p.vy = opts.vy ?? 0; p.vz = opts.vz ?? 0;
    p.gravity = opts.gravity ?? 0;
    p.drag = opts.drag ?? 0.96;
    p.life = opts.life ?? 0.6;
    p.maxLife = p.life;
    p.sizeStart = opts.sizeStart ?? 0.8;
    p.sizeEnd = opts.sizeEnd ?? 0.05;
    p.r = c.r; p.g = c.g; p.b = c.b;
  }

  burst(
    x: number, y: number, z: number,
    count: number,
    colorA: number,
    colorB: number,
    speed = 7,
    upBias = 3.5,
    size = 0.9,
    life = 0.65,
    gravity = -8,
  ): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.75);
      const col = i % 2 === 0 ? colorA : colorB;
      this.spawn({
        x: x + (Math.random() - 0.5) * 0.5,
        y: y + Math.random() * 0.4,
        z: z + (Math.random() - 0.5) * 0.5,
        vx: Math.cos(a) * spd,
        vy: upBias * (0.4 + Math.random() * 0.9),
        vz: Math.sin(a) * spd,
        gravity,
        drag: 0.95,
        life: life * (0.65 + Math.random() * 0.6),
        sizeStart: size * (0.7 + Math.random() * 0.6),
        sizeEnd: 0.05,
        color: col,
      });
    }
  }

  steamBlast(x: number, y: number, z: number): void {
    this.burst(x, y + 0.5, z, 38, 0xffffff, 0x7ef7ff, 11, 8.5, 1.5, 0.95, -2.5);
    this.burst(x, y + 0.5, z, 22, 0xffaa42, 0xffe494, 9, 6.0, 1.1, 0.75, -4);
    this.ring(x, y + 0.2, z, 0x99f8ff, 6.2, 0.45);
    this.ring(x, y + 0.3, z, 0xffb347, 4.4, 0.35);
  }

  crystalShatter(x: number, y: number, z: number): void {
    this.burst(x, y + 0.7, z, 42, 0x7ff5ff, 0xe8fdff, 13, 7.5, 1.05, 0.85, -14);
    this.burst(x, y + 0.7, z, 18, 0xffc66e, 0xffffff, 8, 5, 0.9, 0.65, -8);
    this.ring(x, y + 0.2, z, 0x8ef7ff, 5.5, 0.38);
  }

  obsidianQuench(x: number, y: number, z: number): void {
    this.burst(x, y + 0.4, z, 28, 0xc7f9ff, 0xb878ff, 6.5, 7.5, 1.3, 0.9, -1.5);
    this.ring(x, y + 0.15, z, 0x9a6eff, 4.2, 0.42);
  }

  fireworks(x: number, y: number, z: number): void {
    const palette = [0xffa942, 0x45f5ee, 0xff75b8, 0xffe778, 0x8e7aff];
    const c1 = palette[Math.floor(Math.random() * palette.length)];
    const c2 = palette[Math.floor(Math.random() * palette.length)];
    this.burst(x, y, z, 48, c1, c2, 13, 6, 1.25, 1.35, -5.5);
    this.ring(x, y, z, c1, 7.5, 0.65);
  }

  ring(x: number, y: number, z: number, colorHex: number, maxScale = 4.5, duration = 0.42): void {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(0.35);
    this.scene.add(mesh);
    this.rings.push({ mesh, mat, life: duration, maxLife: duration, maxScale });
  }

  update(dt: number, focusX: number, focusY: number, focusZ: number, time: number): void {
    const pos = this.positions;
    const col = this.colors;
    const sizes = this.sizes;

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        pos[i * 3 + 1] = -999;
        sizes[i] = 0;
        continue;
      }
      p.vy += p.gravity * dt;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy *= damp;
      p.vz *= damp;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      const t = 1 - p.life / p.maxLife;
      const fade = p.life / p.maxLife;
      pos[i * 3] = p.x;
      pos[i * 3 + 1] = p.y;
      pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r * fade;
      col[i * 3 + 1] = p.g * fade;
      col[i * 3 + 2] = p.b * fade;
      sizes[i] = p.sizeStart * (1 - t) + p.sizeEnd * t;
    }

    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.size as THREE.BufferAttribute).needsUpdate = true;

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.rings.splice(i, 1);
      } else {
        const t = 1 - r.life / r.maxLife;
        const ease = 1 - Math.pow(1 - t, 3);
        r.mesh.scale.setScalar(0.35 + ease * r.maxScale);
        r.mat.opacity = (1 - t) * 0.85;
      }
    }

    // Update ambient weather around camera focus
    const ap = this.ambientPos;
    const av = this.ambientVel;
    for (let i = 0; i < this.ambientCount; i++) {
      const idx = i * 3;
      if (this.ambientKind === 'petals') {
        ap[idx] += (Math.sin(time * 0.9 + i) * 0.9 + 1.1) * dt;
        ap[idx + 1] -= (0.9 + (i % 5) * 0.15) * dt;
        ap[idx + 2] += Math.cos(time * 0.7 + i * 1.3) * 0.8 * dt;
      } else if (this.ambientKind === 'embers') {
        ap[idx] += Math.sin(time * 1.5 + i) * 1.2 * dt;
        ap[idx + 1] += (1.6 + (i % 4) * 0.45) * dt;
        ap[idx + 2] += Math.cos(time * 1.2 + i) * 1.1 * dt;
      } else if (this.ambientKind === 'spores') {
        ap[idx] += Math.sin(time * 0.55 + i * 0.7) * 0.65 * dt;
        ap[idx + 1] += Math.cos(time * 0.65 + i) * 0.45 * dt;
        ap[idx + 2] += Math.cos(time * 0.5 + i * 0.9) * 0.65 * dt;
      } else {
        ap[idx] += av[idx] * 1.6 * dt;
        ap[idx + 1] += Math.sin(time * 1.4 + i) * 0.9 * dt;
        ap[idx + 2] += av[idx + 2] * 1.6 * dt;
      }

      // Wrap smoothly within box centered on focus
      const half = 34;
      if (ap[idx] - focusX > half) ap[idx] -= half * 2;
      if (ap[idx] - focusX < -half) ap[idx] += half * 2;
      if (ap[idx + 2] - focusZ > half) ap[idx + 2] -= half * 2;
      if (ap[idx + 2] - focusZ < -half) ap[idx + 2] += half * 2;
      if (ap[idx + 1] < focusY - 3) ap[idx + 1] = focusY + 19;
      if (ap[idx + 1] > focusY + 21) ap[idx + 1] = focusY - 1;
    }
    (this.ambientGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}
