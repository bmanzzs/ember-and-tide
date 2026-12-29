import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ACT_PALETTES, DAWN_EPILOGUE_PALETTE, type ActPalette } from '../art/palettes';
import { createSkyDomeMaterial } from '../art/shaders';
import type { ActNumber, GraphicsQuality } from '../types';

export class GameRenderer {
  public renderer: THREE.WebGLRenderer;
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public composer: EffectComposer;
  public bloomPass: UnrealBloomPass;

  public sunLight: THREE.DirectionalLight;
  public rimLight: THREE.DirectionalLight;
  public hemiLight: THREE.HemisphereLight;
  public skyMat: THREE.ShaderMaterial;
  public skyMesh: THREE.Mesh;

  private camTarget = new THREE.Vector3(0, 1, 0);
  private camPos = new THREE.Vector3(0, 22, 23);
  private shakeAmp = 0;
  private quality: GraphicsQuality = 'high';
  private activePalette: ActPalette = ACT_PALETTES[1];

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.98;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(this.activePalette.fogColor, this.activePalette.fogNear, this.activePalette.fogFar);

    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.5, 440);
    this.camera.position.copy(this.camPos);

    // Sky Dome
    this.skyMat = createSkyDomeMaterial();
    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(260, 32, 24), this.skyMat);
    this.skyMesh.frustumCulled = false;
    this.scene.add(this.skyMesh);

    // Three-point stylized lighting
    this.hemiLight = new THREE.HemisphereLight(
      this.activePalette.hemiSky,
      this.activePalette.hemiGround,
      this.activePalette.hemiIntensity,
    );
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(this.activePalette.sunColor, this.activePalette.sunIntensity);
    this.sunLight.position.set(...this.activePalette.sunDirection);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 140;
    const d = 38;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.rimLight = new THREE.DirectionalLight(this.activePalette.rimColor, 0.85);
    this.rimLight.position.set(-28, 18, -32);
    this.scene.add(this.rimLight);

    // Post-processing with selective UnrealBloomPass + OutputPass
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      this.activePalette.bloomStrength,
      0.42,
      this.activePalette.bloomThreshold,
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    window.addEventListener('resize', () => this.onResize());
  }

  setQuality(q: GraphicsQuality): void {
    this.quality = q;
    const dpr = window.devicePixelRatio || 1;
    if (q === 'ultra') {
      this.renderer.setPixelRatio(Math.min(dpr, 2));
      this.renderer.shadowMap.enabled = true;
      this.bloomPass.enabled = true;
    } else if (q === 'high') {
      this.renderer.setPixelRatio(Math.min(dpr, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.bloomPass.enabled = true;
    } else {
      this.renderer.setPixelRatio(1);
      this.renderer.shadowMap.enabled = false;
      this.bloomPass.enabled = false;
    }
    this.onResize();
  }

  getQuality(): GraphicsQuality {
    return this.quality;
  }

  applyActPalette(act: ActNumber, epilogue = false): ActPalette {
    const p = epilogue ? DAWN_EPILOGUE_PALETTE : ACT_PALETTES[act];
    this.activePalette = p;

    this.skyMat.uniforms.uTopColor.value.setHex(p.skyTop);
    this.skyMat.uniforms.uMidColor.value.setHex(p.skyMid);
    this.skyMat.uniforms.uHorizonColor.value.setHex(p.skyHorizon);
    this.skyMat.uniforms.uSunColor.value.setHex(p.sunColor);
    if (p.eclipseFactor > 0.2 || epilogue) {
      // Keep the dramatic Eclipse / Dawn Sun framed right above the northern horizon!
      this.skyMat.uniforms.uSunDir.value.set(0.06, 0.2, -0.97).normalize();
    } else {
      this.skyMat.uniforms.uSunDir.value.set(...p.sunDirection).normalize();
    }
    this.skyMat.uniforms.uAurora.value = p.auroraIntensity;
    this.skyMat.uniforms.uStars.value = p.starIntensity;
    this.skyMat.uniforms.uEclipse.value = p.eclipseFactor;

    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = p.sunIntensity;
    this.hemiLight.color.setHex(p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;
    this.rimLight.color.setHex(p.rimColor);

    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color.setHex(p.fogColor);
      this.scene.fog.near = p.fogNear;
      this.scene.fog.far = p.fogFar;
    }

    this.bloomPass.strength = p.bloomStrength;
    this.bloomPass.threshold = p.bloomThreshold;
    return p;
  }

  addShake(amount: number): void {
    this.shakeAmp = Math.min(1.4, Math.max(this.shakeAmp, amount));
  }

  updateCameraFollow(
    dt: number,
    localX: number,
    localY: number,
    localZ: number,
    partnerX: number,
    partnerZ: number,
    aimX: number,
    aimZ: number,
    orbitMode: boolean,
    time: number,
    zoomOut = 0,
  ): void {
    this.skyMat.uniforms.uTime.value = time;

    if (orbitMode) {
      const r = 24 + zoomOut * 5;
      const a = Math.sin(time * 0.14) * 0.55;
      const tx = localX;
      const ty = localY + 2.4;
      const tz = localZ - 8;
      this.camTarget.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 3));
      const desiredPos = new THREE.Vector3(tx + Math.sin(a) * r, ty + 9.2, tz + Math.cos(a) * r);
      this.camPos.lerp(desiredPos, Math.min(1, dt * 2.5));
    } else {
      // Gently bias camera toward brother when close, plus slight mouse look-ahead
      const distPartner = Math.hypot(partnerX - localX, partnerZ - localZ);
      const partnerPull = distPartner < 22 ? 0.24 : Math.max(0, 0.24 * (1 - (distPartner - 22) / 14));
      const aimDx = THREE.MathUtils.clamp(aimX - localX, -10, 10) * 0.11;
      const aimDz = THREE.MathUtils.clamp(aimZ - localZ, -10, 10) * 0.11;

      const tx = localX + (partnerX - localX) * partnerPull + aimDx;
      const ty = localY + 1.8;
      const tz = localZ + (partnerZ - localZ) * partnerPull + aimDz - 4.0;

      const dynamicZoom = (distPartner < 24 ? Math.max(0, (distPartner - 10) * 0.22) : 2.0) + zoomOut * 4.2;
      const desiredTarget = new THREE.Vector3(tx, ty, tz);
      const desiredPos = new THREE.Vector3(tx, ty + 11.8 + dynamicZoom * 0.5, tz + 24.4 + dynamicZoom * 0.78);

      const lerpAlpha = 1 - Math.exp(-dt * 6.5);
      this.camTarget.lerp(desiredTarget, lerpAlpha);
      this.camPos.lerp(desiredPos, lerpAlpha);
    }

    // Apply crisp screen shake
    let sx = 0, sy = 0, sz = 0;
    if (this.shakeAmp > 0.005) {
      sx = (Math.random() - 0.5) * this.shakeAmp;
      sy = (Math.random() - 0.5) * this.shakeAmp * 0.6;
      sz = (Math.random() - 0.5) * this.shakeAmp;
      this.shakeAmp *= Math.exp(-dt * 11);
    } else {
      this.shakeAmp = 0;
    }

    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z + sz);
    this.camera.lookAt(this.camTarget);

    // Keep sky dome & directional shadow frustum centered around active view
    this.skyMesh.position.copy(this.camTarget);
    const [dx, dy, dz] = this.activePalette.sunDirection;
    this.sunLight.position.set(this.camTarget.x + dx, this.camTarget.y + dy, this.camTarget.z + dz);
    this.sunLight.target.position.copy(this.camTarget);
  }

  getFocusPoint(): THREE.Vector3 {
    return this.camTarget;
  }

  render(): void {
    if (this.quality === 'balanced') {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.composer.render();
    }
  }

  private onResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }
}
