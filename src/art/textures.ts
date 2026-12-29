import * as THREE from 'three';

export interface GameTextures {
  flagstone: THREE.CanvasTexture;
  flagstoneBump: THREE.CanvasTexture;
  mossStone: THREE.CanvasTexture;
  stainedGlass: THREE.CanvasTexture;
  obsidian: THREE.CanvasTexture;
  iceCrystal: THREE.CanvasTexture;
  moonMarble: THREE.CanvasTexture;
  goldAstrolabe: THREE.CanvasTexture;
  woodDeck: THREE.CanvasTexture;
  glowRune: THREE.CanvasTexture;
}

let cached: GameTextures | null = null;

function makeCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalize(c: HTMLCanvasElement, repeat = 1, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function seededNoise(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function paintFlagstone(bumpOnly: boolean): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const rand = seededNoise(101);
  ctx.fillStyle = bumpOnly ? '#282828' : '#b7a994';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 4;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 4;
    const offset = (r % 2) * 64;
    for (let col = -1; col <= cols; col++) {
      const x = col * 128 + offset;
      const y = r * rowH;
      const w = 122;
      const h = rowH - 6;
      const v = Math.floor(rand() * 24 - 12);

      if (bumpOnly) {
        ctx.fillStyle = `rgb(${180 + v}, ${180 + v}, ${180 + v})`;
      } else {
        const cr = 228 + v;
        const cg = 216 + v;
        const cb = 195 + v;
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      }
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 3, w, h, 8);
      ctx.fill();

      // Painterly bevel highlight & soft shadow
      ctx.strokeStyle = bumpOnly ? 'rgba(255,255,255,0.45)' : 'rgba(255,248,232,0.5)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 6, y + 6, w - 6, h - 6);

      // Watercolor speckle grain
      for (let s = 0; s < 18; s++) {
        const sx = x + 8 + rand() * (w - 16);
        const sy = y + 8 + rand() * (h - 16);
        const sr = 2 + rand() * 9;
        ctx.fillStyle = bumpOnly
          ? `rgba(120,120,120,${0.08 + rand() * 0.12})`
          : rand() > 0.5
            ? `rgba(255,246,225,${0.08 + rand() * 0.1})`
            : `rgba(135,115,92,${0.06 + rand() * 0.1})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  if (!bumpOnly) {
    // Subtle carved golden inlay trim
    ctx.strokeStyle = 'rgba(218, 178, 98, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 484, 484);
  }
  return c;
}

function paintMossStone(): HTMLCanvasElement {
  const c = paintFlagstone(false);
  const ctx = c.getContext('2d')!;
  const rand = seededNoise(202);

  // Soft painterly emerald & sage moss patches near seams
  for (let i = 0; i < 65; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 12 + rand() * 34;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(${78 + Math.floor(rand() * 35)}, ${158 + Math.floor(rand() * 35)}, ${92 + Math.floor(rand() * 25)}, 0.58)`);
    g.addColorStop(1, 'rgba(65, 132, 82, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny warm sunlight blossom petals resting on the moss
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = rand() > 0.4 ? 'rgba(255, 198, 214, 0.78)' : 'rgba(255, 232, 160, 0.8)';
    ctx.beginPath();
    ctx.ellipse(rand() * 512, rand() * 512, 4, 2.2, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

function paintStainedGlass(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  ctx.fillStyle = '#121324';
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 256;
  const colors = ['#ff8b38', '#ffd257', '#2be8df', '#5878ff', '#d94c7a', '#ffad5c'];

  // Concentric Venetian rose-window stained glass wedges
  const rings = [240, 175, 115, 58];
  rings.forEach((rad, ri) => {
    const segs = ri === 3 ? 8 : 16;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rad, a0, a1);
      ctx.closePath();
      ctx.fillStyle = colors[(i + ri * 2) % colors.length];
      ctx.fill();
      ctx.strokeStyle = '#141521';
      ctx.lineWidth = 6;
      ctx.stroke();
    }
  });

  // Glowing center sun medallion
  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 56);
  grad.addColorStop(0, '#fff7cc');
  grad.addColorStop(0.65, '#ffaa3b');
  grad.addColorStop(1, '#d9483b');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1926';
  ctx.lineWidth = 6;
  ctx.stroke();
  return c;
}

function paintObsidian(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const rand = seededNoise(303);
  ctx.fillStyle = '#1a1526';
  ctx.fillRect(0, 0, 512, 512);

  // Hexagonal cooled basalt cells with iridescent violet-amber glow seams
  const step = 64;
  for (let y = 0; y <= 512 + step; y += step * 0.86) {
    const row = Math.round(y / (step * 0.86));
    for (let x = -step; x <= 512 + step; x += step) {
      const px = x + (row % 2) * (step * 0.5);
      const py = y;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const hx = px + Math.cos(a) * (step * 0.48);
        const hy = py + Math.sin(a) * (step * 0.48);
        if (k === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      const shade = 26 + Math.floor(rand() * 22);
      ctx.fillStyle = `rgb(${shade + 8}, ${shade}, ${shade + 22})`;
      ctx.fill();
      ctx.strokeStyle = rand() > 0.35 ? 'rgba(150, 95, 255, 0.72)' : 'rgba(255, 142, 62, 0.8)';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
  }
  return c;
}

function paintIceCrystal(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const rand = seededNoise(404);
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#a6f8ff');
  grad.addColorStop(0.5, '#62d7f0');
  grad.addColorStop(1, '#bceeff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 48; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 24 + rand() * 68;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.7, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r * 0.7, y);
    ctx.closePath();
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(35,155,195,0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 255, 255, 0.48)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  return c;
}

function paintMoonMarble(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const rand = seededNoise(505);
  ctx.fillStyle = '#1b314d';
  ctx.fillRect(0, 0, 512, 512);

  // Carved marble tiles
  for (let y = 0; y < 512; y += 128) {
    for (let x = 0; x < 512; x += 128) {
      const v = Math.floor(rand() * 20);
      ctx.fillStyle = `rgb(${38 + v}, ${66 + v}, ${98 + v})`;
      ctx.fillRect(x + 3, y + 3, 122, 122);
      ctx.strokeStyle = 'rgba(92, 240, 232, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 8, y + 8, 112, 112);
    }
  }
  // Luminous bioluminescent marble veins
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    let x = rand() * 512;
    let y = rand() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rand() - 0.5) * 140;
      y += (rand() - 0.5) * 140;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(90, 255, 232, 0.42)' : 'rgba(180, 224, 255, 0.22)';
    ctx.lineWidth = 2 + rand() * 3;
    ctx.stroke();
  }
  return c;
}

function paintGoldAstrolabe(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
  grad.addColorStop(0, '#f3d48c');
  grad.addColorStop(0.55, '#c99746');
  grad.addColorStop(1, '#7a5724');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Concentric celestial rings & compass ticks
  ctx.strokeStyle = 'rgba(255, 244, 198, 0.65)';
  [54, 112, 174, 224, 244].forEach((r, idx) => {
    ctx.lineWidth = idx % 2 === 0 ? 5 : 2.5;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const r0 = i % 3 === 0 ? 174 : 210;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0);
    ctx.lineTo(256 + Math.cos(a) * 244, 256 + Math.sin(a) * 244);
    ctx.strokeStyle = 'rgba(72, 42, 12, 0.55)';
    ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.stroke();
  }
  return c;
}

function paintWoodDeck(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(512);
  const rand = seededNoise(606);
  ctx.fillStyle = '#5c3c28';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    const v = Math.floor(rand() * 24 - 12);
    ctx.fillStyle = `rgb(${112 + v}, ${74 + v}, ${46 + v})`;
    ctx.fillRect(0, y + 2, 512, 28);
    ctx.strokeStyle = 'rgba(42, 24, 14, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y + 31);
    ctx.lineTo(512, y + 31);
    ctx.stroke();
  }
  return c;
}

function paintGlowRune(): HTMLCanvasElement {
  const [c, ctx] = makeCanvas(256);
  ctx.clearRect(0, 0, 256, 256);
  const cx = 128;
  const cy = 128;

  const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 120);
  glow.addColorStop(0, 'rgba(255,255,255,0.65)');
  glow.addColorStop(0.55, 'rgba(255,255,255,0.22)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();

  // 8-point compass star inside rune
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
    ctx.lineTo(cx + Math.cos(a) * 102, cy + Math.sin(a) * 102);
    ctx.stroke();
  }
  return c;
}

export function getGameTextures(): GameTextures {
  if (cached) return cached;
  cached = {
    flagstone: finalize(paintFlagstone(false), 1, true),
    flagstoneBump: finalize(paintFlagstone(true), 1, false),
    mossStone: finalize(paintMossStone(), 1, true),
    stainedGlass: finalize(paintStainedGlass(), 1, true),
    obsidian: finalize(paintObsidian(), 1, true),
    iceCrystal: finalize(paintIceCrystal(), 1, true),
    moonMarble: finalize(paintMoonMarble(), 1, true),
    goldAstrolabe: finalize(paintGoldAstrolabe(), 1, true),
    woodDeck: finalize(paintWoodDeck(), 1, true),
    glowRune: finalize(paintGlowRune(), 1, true),
  };
  return cached;
}
