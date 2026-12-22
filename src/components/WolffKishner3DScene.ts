import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ATOM_SPECS,
  computeWolffKishnerKinematics,
  type AtomId,
  type BondPose,
  type CurvedArrowPose,
  type KinematicsFrame,
  type OrbitalLobePose,
  type Vec3,
} from '../data/wolffKishner3DKinematics';
import { PALETTE } from '../data/wolffKishnerGeometry';

// Reusable module-scope math scratch objects (zero per-frame GC)
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vMid = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vPerp1 = new THREE.Vector3();
const _vPerp2 = new THREE.Vector3();
const _vOff = new THREE.Vector3();
const _vP0 = new THREE.Vector3();
const _vP1 = new THREE.Vector3();
const _vP2 = new THREE.Vector3();
const _vPrev = new THREE.Vector3();
const _vCurr = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _fallbackAxis = new THREE.Vector3(0, 0, 1);

const DEFAULT_CAMERA_POS = new THREE.Vector3(2.55, 2.15, 9.7);
const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0.35, 0.32, 0);

const MAX_BOND_SLOTS = 12;
const MAX_ARROW_SLOTS = 3;
const ARROW_SEGMENTS = 16;
const DASH_COUNT = 5;

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, 'rgba(36, 59, 99, 0.34)');
  grad.addColorStop(0.45, 'rgba(36, 59, 99, 0.14)');
  grad.addColorStop(1, 'rgba(36, 59, 99, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAtomLabelTexture(
  symbol: string,
  color: string,
  charge?: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;

  const text = charge ? `${symbol}${charge}` : symbol;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Clean high-contrast pill badge
  const padX = 24;
  ctx.font = '700 40px "Plus Jakarta Sans", system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const boxW = Math.min(148, Math.max(66, metrics.width + padX * 2));
  const boxH = 56;
  const bx = (canvas.width - boxW) / 2;
  const by = (canvas.height - boxH) / 2;
  const r = 18;

  ctx.beginPath();
  ctx.roundRect(bx, by, boxW, boxH, r);
  ctx.fillStyle = 'rgba(246, 249, 253, 0.92)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = charge ? PALETTE.unitElectrons : color;
  ctx.stroke();

  ctx.fillStyle = charge ? PALETTE.unitElectrons : color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTeardropOrbitalGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 at atom center -> 1 at lobe tip
    const y = t * 1.12;
    const radius = Math.sin(Math.pow(t, 0.65) * Math.PI) * 0.42 * (0.35 + 0.65 * t);
    pts.push(new THREE.Vector2(Math.max(0.001, radius), y));
  }
  const geom = new THREE.LatheGeometry(pts, 22);
  geom.computeVertexNormals();
  return geom;
}

interface AtomVisual {
  group: THREE.Group;
  coreMat: THREE.MeshPhysicalMaterial;
  accentMat?: THREE.MeshStandardMaterial;
  labelSprite: THREE.Sprite;
  labelBaseTex: THREE.CanvasTexture;
  labelChargeTex?: THREE.CanvasTexture;
  currentCharge?: string;
}

interface BondSlot {
  group: THREE.Group;
  solidCyls: THREE.Mesh[];
  dashCyls: THREE.Mesh[];
  ferruleStart: THREE.Mesh;
  ferruleEnd: THREE.Mesh;
  mat: THREE.MeshPhysicalMaterial;
}

interface LobeVisual {
  group: THREE.Group;
  lobeMat: THREE.MeshPhysicalMaterial;
  dotMat: THREE.MeshStandardMaterial;
}

interface ArrowSlot {
  group: THREE.Group;
  segments: THREE.Mesh[];
  head: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
}

export interface SceneStateCallback {
  (frame: KinematicsFrame): void;
}

export class WolffKishner3DScene {
  readonly isSoftwareGl: boolean;

  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private envRenderTarget: THREE.WebGLRenderTarget;
  private resizeObserver: ResizeObserver;

  private atoms = new Map<AtomId, AtomVisual>();
  private bondSlots: BondSlot[] = [];
  private lobeVisuals = new Map<string, LobeVisual>();
  private arrowSlots: ArrowSlot[] = [];
  private disposableGeometries: THREE.BufferGeometry[] = [];
  private disposableMaterials: THREE.Material[] = [];
  private disposableTextures: THREE.Texture[] = [];

  private xiCurrent = 0;
  private xiTarget = 0;
  private isPlaying = false;
  private showLabels = true;
  private autoRotate = false;
  private cameraTransitionActive = false;
  private cameraTargetGoal = DEFAULT_CAMERA_TARGET.clone();
  private cameraPosGoal = DEFAULT_CAMERA_POS.clone();

  private frameId = 0;
  private renderBusy = false;
  private renderDirty = false;
  private lastTickTime = 0;
  private disposed = false;
  private onFrameUpdate: SceneStateCallback;
  private lastReportedStage = -1;
  private lastReportedXiInt = -1;

  constructor(container: HTMLElement, onFrameUpdate: SceneStateCallback) {
    this.container = container;
    this.onFrameUpdate = onFrameUpdate;
    this.isSoftwareGl = detectSoftwareGl();

    // 1. Renderer setup (Three.js r160+ software-WebGL safe)
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(320, container.clientWidth || 800);
    const height = Math.max(240, container.clientHeight || 600);
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    // 2. Scene, studio ceramic background & horizon-matched fog
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#E6ECF4');
    this.scene.fog = new THREE.Fog('#E6ECF4', 18, 38);

    // Mandatory RoomEnvironment studio reflections on every device
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // 3. Camera & OrbitControls
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    this.camera.position.copy(DEFAULT_CAMERA_POS);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(DEFAULT_CAMERA_TARGET);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 17.0;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 1.3;
    this.controls.addEventListener('start', () => {
      this.cameraTransitionActive = false;
    });
    this.controls.addEventListener('change', () => {
      this.requestRender();
    });

    // 4. Balanced 3-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight('#F2F7FF', '#C3D0E2', 1.0);
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF6EA', 1.7);
    keyLight.position.set(5.5, 8.5, 7.2);
    if (!this.isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -5.5;
      keyLight.shadow.camera.right = 5.5;
      keyLight.shadow.camera.top = 5.5;
      keyLight.shadow.camera.bottom = -5.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#CBE4FF', 0.9);
    rimLight.position.set(-6.5, 3.8, -5.5);
    this.scene.add(rimLight);

    // 5. Grounded laboratory pedestal + contact shadow plane
    this.buildStudioStage();

    // 6. Pre-allocate all molecular geometry & visual pools (zero per-frame allocations)
    this.buildAtomMeshes();
    this.buildBondPool();
    this.buildOrbitalLobes();
    this.buildCurvedArrowPool();

    // Apply initial pose
    this.applyKinematicsFrame(computeWolffKishnerKinematics(0), true);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    // Resize observer
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.lastTickTime = performance.now();
    this.requestRender();
  }

  private buildStudioStage(): void {
    // Soft radial contact shadow directly beneath the molecule
    const shadowTex = createContactShadowTexture();
    this.disposableTextures.push(shadowTex);

    const shadowPlaneGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
    });
    this.disposableGeometries.push(shadowPlaneGeo);
    this.disposableMaterials.push(shadowPlaneMat);

    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.2, -2.35, 0);
    this.scene.add(shadowPlane);

    // Subtle concentric calibrated laboratory reference rings (offset by +0.02 to prevent Z-fighting)
    const outerRingGeo = new THREE.RingGeometry(2.65, 2.71, 64);
    const innerRingGeo = new THREE.RingGeometry(1.45, 1.49, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#B6C3D6',
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    this.disposableGeometries.push(outerRingGeo, innerRingGeo);
    this.disposableMaterials.push(ringMat);

    const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.set(0.2, -2.33, 0);
    this.scene.add(outerRing);

    const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.set(0.2, -2.33, 0);
    this.scene.add(innerRing);
  }

  private buildAtomMeshes(): void {
    const sphereGeo = new THREE.SphereGeometry(1, 28, 22);
    const collarGeo = new THREE.TorusGeometry(0.96, 0.085, 14, 32);
    const capGeo = new THREE.SphereGeometry(0.32, 16, 12);
    this.disposableGeometries.push(sphereGeo, collarGeo, capGeo);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    for (const spec of ATOM_SPECS) {
      const group = new THREE.Group();

      const coreMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.color),
        roughness: 0.22,
        metalness: 0.06,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14,
        transparent: true,
        opacity: 1,
      });
      this.disposableMaterials.push(coreMat);

      const coreMesh = new THREE.Mesh(sphereGeo, coreMat);
      coreMesh.scale.setScalar(spec.radius);
      coreMesh.castShadow = !this.isSoftwareGl;
      coreMesh.receiveShadow = !this.isSoftwareGl;
      group.add(coreMesh);

      let accentMat: THREE.MeshStandardMaterial | undefined;

      // Composite 3-part geometry for bulky alkyl R groups (varied roughness >= 0.25)
      if (spec.isAlkylGroup) {
        accentMat = new THREE.MeshStandardMaterial({
          color: '#CBD6E6',
          roughness: 0.52,
          metalness: 0.45,
          transparent: true,
          opacity: 1,
        });
        this.disposableMaterials.push(accentMat);

        const collar = new THREE.Mesh(collarGeo, accentMat);
        collar.scale.setScalar(spec.radius);
        collar.rotation.x = Math.PI / 3;
        collar.rotation.y = Math.PI / 5;
        group.add(collar);

        const cap = new THREE.Mesh(capGeo, accentMat);
        cap.scale.setScalar(spec.radius);
        cap.position.set(0, -spec.radius * 0.72, 0);
        group.add(cap);
      }

      // Floating high-contrast symbol sprite
      const baseTex = createAtomLabelTexture(spec.symbol, spec.color);
      baseTex.anisotropy = maxAniso;
      this.disposableTextures.push(baseTex);

      let chargeTex: THREE.CanvasTexture | undefined;
      if (spec.id === 'C' || spec.id === 'O' || spec.id === 'N2' || spec.id === 'Base') {
        const baseSymbol = spec.id === 'Base' ? 'B' : spec.symbol;
        chargeTex = createAtomLabelTexture(baseSymbol, spec.color, '⊖');
        chargeTex.anisotropy = maxAniso;
        this.disposableTextures.push(chargeTex);
      }

      const spriteMat = new THREE.SpriteMaterial({
        map: baseTex,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      this.disposableMaterials.push(spriteMat);

      const sprite = new THREE.Sprite(spriteMat);
      const labelScale = spec.radius < 0.3 ? 0.42 : 0.52;
      sprite.scale.set(labelScale * 1.4, labelScale * 0.84, 1);
      // Place C label beneath central carbon so it never occludes C=O, C=N, H_c1, or carbanion lobe
      const labelOffsetY = spec.id === 'C' ? -(spec.radius + 0.34) : spec.radius + 0.28;
      sprite.position.set(0, labelOffsetY, 0);
      sprite.renderOrder = 20;
      group.add(sprite);

      this.scene.add(group);
      this.atoms.set(spec.id, {
        group,
        coreMat,
        accentMat,
        labelSprite: sprite,
        labelBaseTex: baseTex,
        labelChargeTex: chargeTex,
      });
    }
  }

  private buildBondPool(): void {
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 14, 1, false);
    const ferruleGeo = new THREE.CylinderGeometry(0.115, 0.135, 0.12, 14);
    this.disposableGeometries.push(cylGeo, ferruleGeo);

    const ferruleMat = new THREE.MeshStandardMaterial({
      color: '#D2DBE8',
      roughness: 0.48,
      metalness: 0.5,
    });
    this.disposableMaterials.push(ferruleMat);

    for (let i = 0; i < MAX_BOND_SLOTS; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const mat = new THREE.MeshPhysicalMaterial({
        color: '#6E7F99',
        roughness: 0.34,
        metalness: 0.12,
        clearcoat: 0.35,
        transparent: true,
        opacity: 1,
      });
      this.disposableMaterials.push(mat);

      const solidCyls: THREE.Mesh[] = [];
      for (let k = 0; k < 3; k++) {
        const m = new THREE.Mesh(cylGeo, mat);
        m.castShadow = !this.isSoftwareGl;
        m.visible = false;
        group.add(m);
        solidCyls.push(m);
      }

      const dashCyls: THREE.Mesh[] = [];
      for (let d = 0; d < DASH_COUNT; d++) {
        const m = new THREE.Mesh(cylGeo, mat);
        m.visible = false;
        group.add(m);
        dashCyls.push(m);
      }

      const ferruleStart = new THREE.Mesh(ferruleGeo, ferruleMat);
      const ferruleEnd = new THREE.Mesh(ferruleGeo, ferruleMat);
      group.add(ferruleStart, ferruleEnd);

      this.scene.add(group);
      this.bondSlots.push({
        group,
        solidCyls,
        dashCyls,
        ferruleStart,
        ferruleEnd,
        mat,
      });
    }
  }

  private buildOrbitalLobes(): void {
    const lobeGeo = createTeardropOrbitalGeometry();
    const dotGeo = new THREE.SphereGeometry(0.068, 12, 10);
    this.disposableGeometries.push(lobeGeo, dotGeo);

    const lobeIds = ['lobe-N1', 'lobe-N2-anion', 'lobe-C-carbanion'];
    for (const id of lobeIds) {
      const group = new THREE.Group();
      group.visible = false;

      const lobeMat = new THREE.MeshPhysicalMaterial({
        color: PALETTE.unitElectrons,
        roughness: 0.18,
        metalness: 0.05,
        clearcoat: 0.85,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const dotMat = new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        emissive: new THREE.Color(PALETTE.unitElectrons),
        emissiveIntensity: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.95,
      });
      this.disposableMaterials.push(lobeMat, dotMat);

      const lobeMesh = new THREE.Mesh(lobeGeo, lobeMat);
      lobeMesh.renderOrder = 8;
      group.add(lobeMesh);

      // Pair of electron dots inside the teardrop lobe
      const e1 = new THREE.Mesh(dotGeo, dotMat);
      e1.position.set(-0.11, 0.72, 0);
      const e2 = new THREE.Mesh(dotGeo, dotMat);
      e2.position.set(0.11, 0.72, 0);
      group.add(e1, e2);

      this.scene.add(group);
      this.lobeVisuals.set(id, { group, lobeMat, dotMat });
    }
  }

  private buildCurvedArrowPool(): void {
    const segGeo = new THREE.CylinderGeometry(0.042, 0.042, 1, 8);
    const headGeo = new THREE.ConeGeometry(0.13, 0.3, 12);
    this.disposableGeometries.push(segGeo, headGeo);

    for (let i = 0; i < MAX_ARROW_SLOTS; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const mat = new THREE.MeshStandardMaterial({
        color: PALETTE.unitElectrons,
        emissive: new THREE.Color('#0269A1'),
        emissiveIntensity: 0.22,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        opacity: 1,
      });
      this.disposableMaterials.push(mat);

      const segments: THREE.Mesh[] = [];
      for (let s = 0; s < ARROW_SEGMENTS; s++) {
        const seg = new THREE.Mesh(segGeo, mat);
        group.add(seg);
        segments.push(seg);
      }

      const head = new THREE.Mesh(headGeo, mat);
      group.add(head);

      this.scene.add(group);
      this.arrowSlots.push({ group, segments, head, mat });
    }
  }

  private updateBondSlot(slot: BondSlot, bond: BondPose, frame: KinematicsFrame): void {
    const fromPose = frame.atoms[bond.from];
    const toPose = frame.atoms[bond.to];
    if (!fromPose || !toPose || bond.opacity < 0.02) {
      slot.group.visible = false;
      return;
    }

    _vA.set(fromPose.position[0], fromPose.position[1], fromPose.position[2]);
    _vB.set(toPose.position[0], toPose.position[1], toPose.position[2]);
    _vDir.subVectors(_vB, _vA);
    const dist = _vDir.length();
    if (dist < 0.05) {
      slot.group.visible = false;
      return;
    }

    slot.group.visible = true;
    slot.mat.color.set(bond.color);
    slot.mat.opacity = bond.opacity;
    slot.mat.transparent = bond.opacity < 0.99;

    _vDir.divideScalar(dist);
    _quat.setFromUnitVectors(_up, _vDir);

    // Orthonormal perpendicular basis for double / triple bonds
    if (Math.abs(_vDir.y) < 0.92) {
      _vPerp1.crossVectors(_vDir, _up).normalize();
    } else {
      _vPerp1.crossVectors(_vDir, _fallbackAxis).normalize();
    }
    _vPerp2.crossVectors(_vDir, _vPerp1).normalize();

    if (bond.dashed) {
      for (const m of slot.solidCyls) m.visible = false;
      slot.ferruleStart.visible = false;
      slot.ferruleEnd.visible = false;

      const dashLen = (dist / (DASH_COUNT * 1.85));
      for (let d = 0; d < DASH_COUNT; d++) {
        const t = (d + 0.5) / DASH_COUNT;
        const m = slot.dashCyls[d];
        m.visible = true;
        m.position.lerpVectors(_vA, _vB, t);
        m.quaternion.copy(_quat);
        m.scale.set(0.058, dashLen, 0.058);
      }
      return;
    }

    for (const m of slot.dashCyls) m.visible = false;
    _vMid.addVectors(_vA, _vB).multiplyScalar(0.5);

    if (bond.order === 1) {
      slot.solidCyls[0].visible = true;
      slot.solidCyls[1].visible = false;
      slot.solidCyls[2].visible = false;

      slot.solidCyls[0].position.copy(_vMid);
      slot.solidCyls[0].quaternion.copy(_quat);
      slot.solidCyls[0].scale.set(0.088, dist, 0.088);

      // Show satin metallic ferrules near atom junctions for single bonds
      slot.ferruleStart.visible = bond.opacity > 0.7 && dist > 0.9;
      slot.ferruleEnd.visible = bond.opacity > 0.7 && dist > 0.9;
      slot.ferruleStart.position.lerpVectors(_vA, _vB, 0.28);
      slot.ferruleStart.quaternion.copy(_quat);
      slot.ferruleEnd.position.lerpVectors(_vA, _vB, 0.72);
      slot.ferruleEnd.quaternion.copy(_quat);
    } else if (bond.order === 2) {
      slot.ferruleStart.visible = false;
      slot.ferruleEnd.visible = false;
      const offset = 0.115;

      slot.solidCyls[0].visible = true;
      slot.solidCyls[1].visible = true;
      slot.solidCyls[2].visible = false;

      _vOff.copy(_vPerp1).multiplyScalar(offset);
      slot.solidCyls[0].position.copy(_vMid).add(_vOff);
      slot.solidCyls[0].quaternion.copy(_quat);
      slot.solidCyls[0].scale.set(0.064, dist, 0.064);

      slot.solidCyls[1].position.copy(_vMid).sub(_vOff);
      slot.solidCyls[1].quaternion.copy(_quat);
      slot.solidCyls[1].scale.set(0.064, dist, 0.064);
    } else {
      // Exact triple bond (N≡N) arranged at 120° around the internuclear axis
      slot.ferruleStart.visible = false;
      slot.ferruleEnd.visible = false;
      const offset = 0.115;

      for (let k = 0; k < 3; k++) {
        const ang = (k * 2 * Math.PI) / 3;
        const m = slot.solidCyls[k];
        m.visible = true;
        _vOff
          .copy(_vPerp1)
          .multiplyScalar(Math.cos(ang) * offset)
          .addScaledVector(_vPerp2, Math.sin(ang) * offset);
        m.position.copy(_vMid).add(_vOff);
        m.quaternion.copy(_quat);
        m.scale.set(0.056, dist, 0.056);
      }
    }
  }

  private updateLobe(pose: OrbitalLobePose, frame: KinematicsFrame): void {
    const visual = this.lobeVisuals.get(pose.id);
    if (!visual) return;
    const anchor = frame.atoms[pose.anchor];
    if (!anchor || pose.opacity < 0.02 || anchor.opacity < 0.05) {
      visual.group.visible = false;
      return;
    }

    visual.group.visible = true;
    visual.group.position.set(
      anchor.position[0],
      anchor.position[1],
      anchor.position[2]
    );
    _vDir.set(pose.direction[0], pose.direction[1], pose.direction[2]).normalize();
    visual.group.quaternion.setFromUnitVectors(_up, _vDir);
    visual.group.scale.setScalar(pose.scale);

    visual.lobeMat.opacity = pose.opacity * 0.72;
    visual.dotMat.opacity = Math.min(1, pose.opacity * 1.4);
  }

  private updateArrowSlot(slot: ArrowSlot, arrow: CurvedArrowPose | undefined): void {
    if (!arrow || arrow.opacity < 0.02) {
      slot.group.visible = false;
      return;
    }

    slot.group.visible = true;
    slot.mat.opacity = arrow.opacity;

    _vP0.set(arrow.start[0], arrow.start[1], arrow.start[2]);
    _vP1.set(arrow.control[0], arrow.control[1], arrow.control[2]);
    _vP2.set(arrow.end[0], arrow.end[1], arrow.end[2]);

    // Evaluate quadratic Bezier B(t) = (1-t)^2 P0 + 2(1-t)t P1 + t^2 P2 with zero allocations
    const evalQuad = (t: number, out: THREE.Vector3) => {
      const mt = 1 - t;
      out
        .set(0, 0, 0)
        .addScaledVector(_vP0, mt * mt)
        .addScaledVector(_vP1, 2 * mt * t)
        .addScaledVector(_vP2, t * t);
    };

    evalQuad(0, _vPrev);
    for (let s = 0; s < ARROW_SEGMENTS; s++) {
      const tNext = ((s + 1) / ARROW_SEGMENTS) * 0.92;
      evalQuad(tNext, _vCurr);

      _vDir.subVectors(_vCurr, _vPrev);
      const segLen = _vDir.length();
      const seg = slot.segments[s];

      if (segLen > 1e-4) {
        seg.visible = true;
        seg.position.addVectors(_vPrev, _vCurr).multiplyScalar(0.5);
        _vDir.divideScalar(segLen);
        seg.quaternion.setFromUnitVectors(_up, _vDir);
        seg.scale.set(1, segLen * 1.08, 1);
      } else {
        seg.visible = false;
      }
      _vPrev.copy(_vCurr);
    }

    // Arrowhead cone at end of curve
    evalQuad(0.9, _vPrev);
    evalQuad(1.0, _vCurr);
    _vDir.subVectors(_vCurr, _vPrev).normalize();
    slot.head.position.copy(_vCurr);
    slot.head.quaternion.setFromUnitVectors(_up, _vDir);
  }

  private applyKinematicsFrame(frame: KinematicsFrame, forceCallback = false): void {
    // 1. Update atoms
    for (const [id, pose] of Object.entries(frame.atoms) as [AtomId, { position: Vec3; opacity: number; scale: number; chargeLabel?: string }][]) {
      const visual = this.atoms.get(id);
      if (!visual) continue;

      const visible = pose.opacity > 0.02;
      visual.group.visible = visible;
      if (!visible) continue;

      visual.group.position.set(pose.position[0], pose.position[1], pose.position[2]);
      visual.group.scale.setScalar(pose.scale);
      visual.coreMat.opacity = pose.opacity;
      visual.coreMat.transparent = pose.opacity < 0.99;
      if (visual.accentMat) {
        visual.accentMat.opacity = pose.opacity;
        visual.accentMat.transparent = pose.opacity < 0.99;
      }

      // Label visibility and charge swap
      visual.labelSprite.visible = this.showLabels && pose.opacity > 0.15;
      const spriteMat = visual.labelSprite.material as THREE.SpriteMaterial;
      spriteMat.opacity = pose.opacity;
      if (visual.currentCharge !== pose.chargeLabel) {
        visual.currentCharge = pose.chargeLabel;
        spriteMat.map =
          pose.chargeLabel && visual.labelChargeTex
            ? visual.labelChargeTex
            : visual.labelBaseTex;
        spriteMat.needsUpdate = true;
      }
    }

    // 2. Update bonds
    for (let i = 0; i < MAX_BOND_SLOTS; i++) {
      const bond = frame.bonds[i];
      if (bond) {
        this.updateBondSlot(this.bondSlots[i], bond, frame);
      } else {
        this.bondSlots[i].group.visible = false;
      }
    }

    // 3. Update orbital lobes
    for (const lobe of frame.lobes) {
      this.updateLobe(lobe, frame);
    }

    // 4. Update curved electron-pushing arrows
    for (let i = 0; i < MAX_ARROW_SLOTS; i++) {
      this.updateArrowSlot(this.arrowSlots[i], frame.arrows[i]);
    }

    // Throttle React HUD sync (only when integer xi or stage changes — never 60Hz spam)
    const xiInt = Math.round(frame.xi);
    if (
      forceCallback ||
      xiInt !== this.lastReportedXiInt ||
      frame.stageIndex !== this.lastReportedStage
    ) {
      this.lastReportedXiInt = xiInt;
      this.lastReportedStage = frame.stageIndex;
      this.onFrameUpdate(frame);
    }
  }

  // Public API for React UI controls
  setTargetXi(xi: number, immediate = false): void {
    const clamped = Math.max(0, Math.min(100, xi));
    this.xiTarget = clamped;
    if (immediate) {
      this.xiCurrent = clamped;
      this.applyKinematicsFrame(computeWolffKishnerKinematics(this.xiCurrent), true);
    }
    this.requestRender();
  }

  setPlaying(playing: boolean): void {
    this.isPlaying = playing;
    if (playing && this.xiCurrent >= 99.5) {
      this.xiCurrent = 0;
      this.xiTarget = 0;
    }
    this.lastTickTime = performance.now();
    this.requestRender();
  }

  setShowLabels(show: boolean): void {
    this.showLabels = show;
    this.applyKinematicsFrame(computeWolffKishnerKinematics(this.xiCurrent));
    this.requestRender();
  }

  setAutoRotate(enabled: boolean): void {
    this.autoRotate = !this.isSoftwareGl && enabled;
    this.controls.autoRotate = this.autoRotate;
    this.requestRender();
  }

  resetCamera(): void {
    this.cameraPosGoal.copy(DEFAULT_CAMERA_POS);
    this.cameraTargetGoal.copy(DEFAULT_CAMERA_TARGET);
    if (this.isSoftwareGl) {
      this.camera.position.copy(DEFAULT_CAMERA_POS);
      this.controls.target.copy(DEFAULT_CAMERA_TARGET);
      this.controls.update();
      this.cameraTransitionActive = false;
    } else {
      this.cameraTransitionActive = true;
    }
    this.requestRender();
  }

  private handleResize(): void {
    if (this.disposed) return;
    const width = Math.max(320, this.container.clientWidth);
    const height = Math.max(240, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.requestRender();
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private requestRender(): void {
    if (this.disposed) return;
    if (this.renderBusy) {
      this.renderDirty = true;
      return;
    }
    this.renderBusy = true;
    this.frameId = requestAnimationFrame(() => this.drawFrame());
  }

  private drawFrame(): void {
    if (this.disposed) return;
    this.renderDirty = false;

    const now = performance.now();
    const dt = Math.min(0.08, Math.max(0.001, (now - this.lastTickTime) / 1000));
    this.lastTickTime = now;

    let keepAnimating = false;

    // Advance playback or damped stage jump
    if (this.isPlaying) {
      this.xiCurrent = (this.xiCurrent + dt * 7.8) % 100;
      this.xiTarget = this.xiCurrent;
      this.applyKinematicsFrame(computeWolffKishnerKinematics(this.xiCurrent));
      keepAnimating = true;
    } else if (Math.abs(this.xiCurrent - this.xiTarget) > 0.06) {
      if (this.isSoftwareGl) {
        this.xiCurrent = this.xiTarget;
      } else {
        this.xiCurrent = THREE.MathUtils.damp(this.xiCurrent, this.xiTarget, 8.5, dt);
        if (Math.abs(this.xiCurrent - this.xiTarget) <= 0.08) {
          this.xiCurrent = this.xiTarget;
        } else {
          keepAnimating = true;
        }
      }
      this.applyKinematicsFrame(computeWolffKishnerKinematics(this.xiCurrent));
    }

    // Smooth camera reset damping
    if (this.cameraTransitionActive) {
      this.camera.position.x = THREE.MathUtils.damp(
        this.camera.position.x,
        this.cameraPosGoal.x,
        7,
        dt
      );
      this.camera.position.y = THREE.MathUtils.damp(
        this.camera.position.y,
        this.cameraPosGoal.y,
        7,
        dt
      );
      this.camera.position.z = THREE.MathUtils.damp(
        this.camera.position.z,
        this.cameraPosGoal.z,
        7,
        dt
      );
      this.controls.target.x = THREE.MathUtils.damp(
        this.controls.target.x,
        this.cameraTargetGoal.x,
        7,
        dt
      );
      this.controls.target.y = THREE.MathUtils.damp(
        this.controls.target.y,
        this.cameraTargetGoal.y,
        7,
        dt
      );
      this.controls.target.z = THREE.MathUtils.damp(
        this.controls.target.z,
        this.cameraTargetGoal.z,
        7,
        dt
      );

      if (
        this.camera.position.distanceTo(this.cameraPosGoal) < 0.03 &&
        this.controls.target.distanceTo(this.cameraTargetGoal) < 0.03
      ) {
        this.camera.position.copy(this.cameraPosGoal);
        this.controls.target.copy(this.cameraTargetGoal);
        this.cameraTransitionActive = false;
      } else {
        keepAnimating = true;
      }
    }

    this.controls.update();
    if (this.autoRotate) {
      keepAnimating = true;
    }

    this.renderer.render(this.scene, this.camera);

    const finish = () => {
      if (this.disposed) return;
      this.renderBusy = false;
      if (this.renderDirty || keepAnimating) {
        this.requestRender();
      }
    };

    if (this.isSoftwareGl) {
      this.afterDraw(finish);
    } else {
      finish();
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.envRenderTarget.dispose();

    for (const g of this.disposableGeometries) g.dispose();
    for (const m of this.disposableMaterials) m.dispose();
    for (const t of this.disposableTextures) t.dispose();

    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
