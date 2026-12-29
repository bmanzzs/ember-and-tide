import * as THREE from 'three';

/**
 * Custom stylized GLSL Sky Dome with:
 * - 3-stop painterly horizon-to-zenith gradient
 * - Animated layered cloud wisps
 * - Twinkling starfield
 * - Flowing Aurora Borealis ribbons (Acts III & V)
 * - Radiant Sun / Crescent Moon / Dramatic Solar Eclipse disc (positioned cleanly in horizon view!)
 */
export function createSkyDomeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTopColor: { value: new THREE.Color(0x16496b) },
      uMidColor: { value: new THREE.Color(0x3b8ca8) },
      uHorizonColor: { value: new THREE.Color(0xf4bd84) },
      uSunColor: { value: new THREE.Color(0xffdfad) },
      uSunDir: { value: new THREE.Vector3(0.3, 0.35, -0.88).normalize() },
      uAurora: { value: 0.0 },
      uStars: { value: 0.05 },
      uEclipse: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uAurora;
      uniform float uStars;
      uniform float uEclipse;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.25, 1.0);

        // Smooth 3-stop painterly gradient
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.06, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.18, 0.78, h));

        // Soft warm horizon haze band
        float horizonBand = exp(-abs(h - 0.01) * 10.0);
        col += uHorizonColor * horizonBand * 0.16;

        // Soft drifting painterly clouds
        if (h > -0.05) {
          vec2 cloudUv = dir.xz / (max(h, 0.08) + 0.35) * 1.45;
          float c1 = fbm(cloudUv + vec2(uTime * 0.012, -uTime * 0.007));
          float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.009, uTime * 0.005));
          float cloud = smoothstep(0.48, 0.80, c1 * 0.72 + c2 * 0.32) * smoothstep(-0.02, 0.20, h) * smoothstep(0.88, 0.32, h);
          vec3 cloudCol = mix(uHorizonColor * 0.95, vec3(0.95, 0.92, 0.88), 0.28);
          col = mix(col, cloudCol, cloud * 0.32);
        }

        // Twinkling stars
        if (uStars > 0.01 && h > 0.0) {
          vec2 starGrid = floor(dir.xz / (h + 0.45) * 115.0);
          float s = hash(starGrid);
          if (s > 0.991) {
            float twinkle = 0.55 + 0.45 * sin(uTime * (2.5 + fract(s * 73.1) * 4.0) + s * 60.0);
            float starMask = smoothstep(0.02, 0.25, h) * uStars * twinkle;
            col += vec3(0.85, 0.94, 1.0) * starMask * 1.15;
          }
        }

        // Flowing Aurora Borealis ribbons visible right above the horizon!
        if (uAurora > 0.01 && h > 0.0) {
          vec2 aUv = vec2(atan(dir.x, dir.z) * 2.2, h * 4.2);
          float wave1 = sin(aUv.x * 2.6 + uTime * 0.35 + fbm(aUv * 1.6) * 2.6);
          float wave2 = sin(aUv.x * 4.3 - uTime * 0.24 + fbm(aUv * 2.3 + 4.0) * 2.0);
          float curtain = exp(-abs(h - 0.16 - wave1 * 0.05) * 16.0) * (0.65 + 0.35 * wave2);
          float curtain2 = exp(-abs(h - 0.29 + wave2 * 0.05) * 15.0) * (0.55 + 0.45 * wave1);
          vec3 tealA = vec3(0.14, 0.92, 0.82);
          vec3 goldA = vec3(0.98, 0.62, 0.26);
          vec3 vioA = vec3(0.52, 0.34, 0.96);
          vec3 auroraCol = mix(tealA, mix(vioA, goldA, uEclipse), 0.35 + 0.35 * sin(aUv.x + uTime * 0.2));
          col += auroraCol * (curtain * 0.72 + curtain2 * 0.48) * uAurora * smoothstep(0.0, 0.12, h);
        }

        // Celestial Body: Sun / Moon / Eclipse (HDR-safe so it never blinds bloom!)
        vec3 sDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sDir), 0.0);
        float sunGlow = pow(sunDot, 14.0) * 0.28 + pow(sunDot, 96.0) * 0.45;
        col += uSunColor * sunGlow;

        float angle = acos(clamp(dot(dir, sDir), -1.0, 1.0));
        if (uEclipse > 0.2) {
          float disc = smoothstep(0.095, 0.086, angle);
          float coronaInner = exp(-abs(angle - 0.096) * 52.0);
          float coronaOuter = exp(-abs(angle - 0.118) * 18.0);
          float flare = 0.8 + 0.2 * sin(atan(dir.y - sDir.y, dir.x - sDir.x) * 8.0 + uTime * 1.4);
          vec3 coronaCol = mix(vec3(1.0, 0.56, 0.18), vec3(0.24, 0.92, 0.95), 0.42 + 0.42 * sin(atan(dir.y - sDir.y, dir.x - sDir.x) * 2.0 + uTime * 0.5));
          col = mix(col, vec3(0.015, 0.01, 0.04), disc * uEclipse);
          col += coronaCol * (coronaInner * 1.15 + coronaOuter * 0.42) * flare * uEclipse;
        } else {
          float disc = smoothstep(0.068, 0.056, angle);
          col = mix(col, uSunColor * 1.1, disc);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Jewel-toned stylized water / crisp fissured molten magma / velvety cloud-sea shader
 * Tuned for HDR linear pipeline so water NEVER blows out into white bloom!
 */
export function createSeaMaterial(
  kind: 'turquoise' | 'magma' | 'starlight' | 'clouds' | 'eclipse' | 'dawn',
): THREE.ShaderMaterial {
  const isMagma = kind === 'magma';
  const isCloud = kind === 'clouds';
  const presets = {
    turquoise: { deep: 0x053a50, shallow: 0x117e94, foam: 0x76e8e0, spec: 0xffdf9e },
    magma: { deep: 0x18080b, shallow: 0xc9340a, foam: 0xffb338, spec: 0xffde6b },
    starlight: { deep: 0x030c21, shallow: 0x0a3e5e, foam: 0x45edd8, spec: 0x99ebff },
    clouds: { deep: 0x1c1538, shallow: 0x4e3f78, foam: 0xdba574, spec: 0xffd28a },
    eclipse: { deep: 0x050414, shallow: 0x17254a, foam: 0xde9e52, spec: 0x4ae0de },
    dawn: { deep: 0x0e3e5c, shallow: 0x267e96, foam: 0xf7be86, spec: 0xffe2a8 },
  }[kind];

  return new THREE.ShaderMaterial({
    transparent: !isMagma,
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color(presets.deep) },
      uShallowColor: { value: new THREE.Color(presets.shallow) },
      uFoamColor: { value: new THREE.Color(presets.foam) },
      uSpecColor: { value: new THREE.Color(presets.spec) },
      uIsMagma: { value: isMagma ? 1.0 : 0.0 },
      uIsCloud: { value: isCloud ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uIsMagma;
      uniform float uIsCloud;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float speed = uIsMagma > 0.5 ? 0.5 : (uIsCloud > 0.5 ? 0.4 : 1.1);
        float amp = uIsMagma > 0.5 ? 0.1 : (uIsCloud > 0.5 ? 0.4 : 0.18);
        float w = sin(wp.x * 0.18 + uTime * speed) * cos(wp.z * 0.16 - uTime * speed * 0.85) * amp
                + sin((wp.x + wp.z) * 0.09 - uTime * speed * 0.6) * amp * 0.55;
        wp.y += w;
        vWave = w;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      uniform vec3 uSpecColor;
      uniform float uIsMagma;
      uniform float uIsCloud;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float caustic(vec2 uv, float t) {
        float n1 = noise(uv * 1.4 + vec2(t * 0.35, t * 0.24));
        float n2 = noise(uv * 1.9 - vec2(t * 0.3, -t * 0.28));
        float ridge = 1.0 - abs(n1 - n2);
        return smoothstep(0.76, 0.985, ridge);
      }

      void main() {
        vec2 uv = vWorldPos.xz * 0.28;
        float dist = length(vWorldPos.xz) * 0.0075;

        if (uIsMagma > 0.5) {
          // Crisp cooled obsidian basalt crust with razor-sharp glowing molten veins!
          float warp = noise(uv * 0.85 + vec2(uTime * 0.08, -uTime * 0.05));
          float n1 = noise(uv * 1.65 + warp * 1.15 + vec2(uTime * 0.06, 0.0));
          float n2 = noise(uv * 2.35 - warp * 0.9 - vec2(0.0, uTime * 0.07));
          float crack = 1.0 - abs(n1 - n2);
          float vein = smoothstep(0.80, 0.93, crack);
          float coreHot = smoothstep(0.91, 0.985, crack);
          vec3 crust = uDeepColor * (0.85 + 0.3 * noise(uv * 4.5));
          vec3 col = mix(crust, uShallowColor, vein);
          col = mix(col, uFoamColor * 1.08, coreHot);
          float fade = clamp(1.0 - dist * 0.65, 0.25, 1.0);
          gl_FragColor = vec4(col * fade, 1.0);
          return;
        }

        if (uIsCloud > 0.5) {
          float c1 = noise(uv * 0.38 + vec2(uTime * 0.05, uTime * 0.025));
          float c2 = noise(uv * 0.88 - vec2(uTime * 0.07, -uTime * 0.035));
          float puffs = smoothstep(0.30, 0.78, c1 * 0.65 + c2 * 0.35);
          vec3 col = mix(uDeepColor, uShallowColor, puffs);
          col = mix(col, uFoamColor, smoothstep(0.72, 0.96, puffs) * 0.42);
          float alpha = clamp(0.92 - dist * 0.32, 0.35, 0.94);
          gl_FragColor = vec4(col, alpha);
          return;
        }

        // Crisp shimmering jewel water with delicate thin caustics!
        float c = caustic(uv, uTime) * 0.65 + caustic(uv * 1.65 + 4.2, -uTime * 0.75) * 0.42;
        float swell = noise(uv * 0.42 + uTime * 0.09);
        float depthMix = clamp(0.32 + vWave * 1.05 + swell * 0.22 - dist * 0.42, 0.0, 1.0);
        vec3 col = mix(uDeepColor, uShallowColor, depthMix);
        col += uFoamColor * c * 0.28;

        // Delicate sun/star specular glints (capped cleanly below bloom blowout!)
        float sparkle = pow(max(noise(uv * 3.8 + vec2(uTime * 0.72, -uTime * 0.48)), 0.0), 14.0);
        col += uSpecColor * sparkle * 0.75;

        float alpha = clamp(0.94 - dist * 0.22, 0.55, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom animated Waterfall Curtain Shader
 */
export function createWaterfallMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uFrozen: { value: 0 },
      uColorA: { value: new THREE.Color(0x2cd4e8) },
      uColorB: { value: new THREE.Color(0xbef8ff) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uFrozen;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }

      void main() {
        float flow = mix(uTime * 2.2, 0.0, uFrozen);
        float streak1 = noise(vec2(vUv.x * 10.0, vUv.y * 4.0 + flow));
        float streak2 = noise(vec2(vUv.x * 18.0 + 3.0, vUv.y * 7.0 + flow * 1.4));
        float foam = smoothstep(0.48, 0.86, streak1 * 0.6 + streak2 * 0.4);
        float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        float topMist = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        vec3 col = mix(uColorA, uColorB, foam + uFrozen * 0.3);
        float alpha = (0.58 + foam * 0.28 + uFrozen * 0.24) * edge * (0.45 + 0.55 * topMist);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom braided Gold-and-Teal Aurora Bond Tether Shader
 */
export function createAuroraRibbonMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOvercharged: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOvercharged;
      varying vec2 vUv;
      void main() {
        float waveA = 0.5 + 0.26 * sin(vUv.x * 16.0 - uTime * 7.0);
        float waveB = 0.5 - 0.26 * sin(vUv.x * 16.0 - uTime * 7.0 + 1.1);
        float strandA = exp(-abs(vUv.y - waveA) * 14.0);
        float strandB = exp(-abs(vUv.y - waveB) * 14.0);
        float core = exp(-abs(vUv.y - 0.5) * 6.5) * 0.45;
        vec3 gold = vec3(1.0, 0.62, 0.22);
        vec3 teal = vec3(0.22, 0.95, 1.0);
        vec3 col = gold * strandA * 1.25 + teal * strandB * 1.25 + mix(gold, teal, vUv.x) * core;
        col *= (1.0 + uOvercharged * 0.35);
        float ends = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
        float alpha = clamp((strandA + strandB + core) * ends, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
