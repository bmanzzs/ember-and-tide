import * as THREE from 'three';
import type { PlayerInput } from '../types';

export class InputManager {
  private keys = new Set<string>();
  private mouseNdc = new THREE.Vector2(0, 0);
  private mouseLeftDown = false;
  private mouseRightDown = false;
  private mouseMidDown = false;

  private pendingPrimaryPress = false;
  private pendingSkillPress = false;
  private pendingDashPress = false;
  private pendingInteractPress = false;
  private pendingPingPress = false;

  private raycaster = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private hitPoint = new THREE.Vector3();

  private lastAimX = 0;
  private lastAimZ = -6;
  public usingGamepad = false;
  private prevGpButtons: boolean[] = [];

  public enabled = true;

  constructor(canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', (e) => {
      if (this.isTypingTarget(e.target)) return;
      const code = e.code;
      if (!this.keys.has(code)) {
        if (code === 'Space' || code === 'ShiftLeft' || code === 'ShiftRight') {
          this.pendingDashPress = true;
        }
        if (code === 'KeyJ') this.pendingPrimaryPress = true;
        if (code === 'KeyK') this.pendingSkillPress = true;
        if (code === 'KeyE' || code === 'KeyF') this.pendingInteractPress = true;
        if (code === 'KeyQ') this.pendingPingPress = true;
      }
      this.keys.add(code);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code) && this.enabled) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.mouseLeftDown = false;
      this.mouseRightDown = false;
      this.mouseMidDown = false;
    });

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.usingGamepad = false;
    });

    canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      this.usingGamepad = false;
      if (e.button === 0) {
        this.mouseLeftDown = true;
        this.pendingPrimaryPress = true;
      } else if (e.button === 2) {
        this.mouseRightDown = true;
        this.pendingSkillPress = true;
      } else if (e.button === 1) {
        e.preventDefault();
        this.mouseMidDown = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseLeftDown = false;
      if (e.button === 2) this.mouseRightDown = false;
      if (e.button === 1) this.mouseMidDown = false;
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private isTypingTarget(target: EventTarget | null): boolean {
    if (!target || !(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
  }

  sample(camera: THREE.Camera, playerX: number, playerY: number, playerZ: number): PlayerInput {
    if (!this.enabled) {
      this.clearPending();
      return {
        moveX: 0, moveZ: 0,
        aimX: playerX, aimZ: playerZ - 4,
        primaryDown: false, primaryPressed: false,
        skillPressed: false, dashPressed: false,
        bondDown: false, interactPressed: false, pingPressed: false,
      };
    }

    let moveX = 0;
    let moveZ = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) moveX -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) moveX += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) moveZ -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) moveZ += 1;

    let primaryDown = this.mouseLeftDown || this.keys.has('KeyJ');
    let primaryPressed = this.pendingPrimaryPress;
    let skillPressed = this.pendingSkillPress;
    let dashPressed = this.pendingDashPress;
    let bondDown = this.keys.has('KeyE') || this.mouseMidDown;
    let interactPressed = this.pendingInteractPress;
    let pingPressed = this.pendingPingPress;

    // Poll Gamepad (Xbox / DualSense / standard mapping)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads[0];
    if (gp && gp.connected) {
      const lx = Math.abs(gp.axes[0] ?? 0) > 0.16 ? gp.axes[0] : 0;
      const ly = Math.abs(gp.axes[1] ?? 0) > 0.16 ? gp.axes[1] : 0;
      if (Math.hypot(lx, ly) > 0.16) {
        moveX = lx;
        moveZ = ly;
        this.usingGamepad = true;
      }
      const rx = gp.axes[2] ?? 0;
      const ry = gp.axes[3] ?? 0;
      if (Math.hypot(rx, ry) > 0.25) {
        this.usingGamepad = true;
        this.lastAimX = playerX + rx * 9;
        this.lastAimZ = playerZ + ry * 9;
      } else if (this.usingGamepad && Math.hypot(moveX, moveZ) > 0.2) {
        this.lastAimX = playerX + moveX * 8;
        this.lastAimZ = playerZ + moveZ * 8;
      }

      const btn = (idx: number) => Boolean(gp.buttons[idx]?.pressed || (gp.buttons[idx]?.value ?? 0) > 0.35);
      const just = (idx: number) => btn(idx) && !this.prevGpButtons[idx];

      if (btn(7) || btn(2)) primaryDown = true; // RT or X
      if (just(7) || just(2)) primaryPressed = true;
      if (just(6) || btn(1) && !this.prevGpButtons[1]) skillPressed = true; // LT or B
      if (just(0) || just(4)) dashPressed = true; // A or LB
      if (btn(5)) bondDown = true; // RB
      if (just(5) || just(2)) interactPressed = true;
      if (just(3)) pingPressed = true; // Y

      this.prevGpButtons = gp.buttons.map((_, i) => btn(i));
    }

    const len = Math.hypot(moveX, moveZ);
    if (len > 1) {
      moveX /= len;
      moveZ /= len;
    }

    // Raycast mouse aim onto player's horizontal elevation plane
    if (!this.usingGamepad) {
      this.groundPlane.constant = -playerY;
      this.raycaster.setFromCamera(this.mouseNdc, camera);
      if (this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPoint)) {
        this.lastAimX = this.hitPoint.x;
        this.lastAimZ = this.hitPoint.z;
      }
    }

    this.clearPending();

    return {
      moveX,
      moveZ,
      aimX: this.lastAimX,
      aimZ: this.lastAimZ,
      primaryDown,
      primaryPressed,
      skillPressed,
      dashPressed,
      bondDown,
      interactPressed,
      pingPressed,
    };
  }

  private clearPending(): void {
    this.pendingPrimaryPress = false;
    this.pendingSkillPress = false;
    this.pendingDashPress = false;
    this.pendingInteractPress = false;
    this.pendingPingPress = false;
  }
}
