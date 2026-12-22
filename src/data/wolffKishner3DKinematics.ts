import { PALETTE, type AtomUnitId } from './wolffKishnerGeometry';

export type Vec3 = readonly [number, number, number];

export type AtomId =
  | 'C'
  | 'R1'
  | 'R2'
  | 'O'
  | 'N1'
  | 'N2'
  | 'Ha'
  | 'Hb'
  | 'Hc'
  | 'Hd'
  | 'H_c1'
  | 'H_c2'
  | 'Base';

export interface AtomSpec {
  id: AtomId;
  symbol: string;
  unit: AtomUnitId;
  color: string;
  radius: number;
  isAlkylGroup?: boolean;
}

export interface AtomPose {
  id: AtomId;
  position: Vec3;
  opacity: number;
  scale: number;
  chargeLabel?: string;
}

export interface BondPose {
  id: string;
  from: AtomId;
  to: AtomId;
  order: 1 | 2 | 3;
  opacity: number;
  dashed: boolean;
  color: string;
}

export interface OrbitalLobePose {
  id: string;
  anchor: AtomId;
  direction: Vec3;
  opacity: number;
  scale: number;
  color: string;
}

export interface CurvedArrowPose {
  id: string;
  start: Vec3;
  control: Vec3;
  end: Vec3;
  opacity: number;
}

export interface Stage3DInfo {
  id: number;
  shortLabel: string;
  stepTag: string;
  title: string;
  hybridization: string;
  angleLabel: string;
  speciesFormula: string;
  targetXi: number;
  description: string;
}

export interface KinematicsFrame {
  xi: number;
  stageIndex: number;
  stage: Stage3DInfo;
  atoms: Record<AtomId, AtomPose>;
  bonds: BondPose[];
  lobes: OrbitalLobePose[];
  arrows: CurvedArrowPose[];
  r1CR2AngleDeg: number;
}

export const ATOM_SPECS: readonly AtomSpec[] = [
  { id: 'C', symbol: 'C', unit: 'carbon', color: PALETTE.unitCarbon, radius: 0.42 },
  {
    id: 'R1',
    symbol: 'R',
    unit: 'carbon',
    color: '#324E7E',
    radius: 0.5,
    isAlkylGroup: true,
  },
  {
    id: 'R2',
    symbol: 'R',
    unit: 'carbon',
    color: '#324E7E',
    radius: 0.5,
    isAlkylGroup: true,
  },
  { id: 'O', symbol: 'O', unit: 'oxygen', color: PALETTE.unitOxygen, radius: 0.4 },
  { id: 'N1', symbol: 'N', unit: 'nitrogen', color: PALETTE.unitNitrogen, radius: 0.39 },
  { id: 'N2', symbol: 'N', unit: 'nitrogen', color: PALETTE.unitNitrogen, radius: 0.39 },
  { id: 'Ha', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'Hb', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'Hc', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'Hd', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'H_c1', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'H_c2', symbol: 'H', unit: 'hydrogen', color: PALETTE.unitHydrogen, radius: 0.24 },
  { id: 'Base', symbol: 'B', unit: 'base', color: PALETTE.unitBase, radius: 0.36 },
] as const;

export const STAGES_3D: readonly Stage3DInfo[] = [
  {
    id: 0,
    shortLabel: '1a · Attack',
    stepTag: 'Step 1a',
    title: 'Nucleophilic Attack on Ketone',
    hybridization: 'sp² → sp³',
    angleLabel: '120° → 109.5°',
    speciesFormula: 'R₂C=O + NH₂—NH₂ → R₂C(OH)—NH—NH₂',
    targetXi: 0,
    description:
      'Hydrazine lone pair attacks the planar sp² carbonyl carbon (120°), pushing π electrons onto oxygen to form the tetrahedral carbinolamine (109.5°).',
  },
  {
    id: 1,
    shortLabel: '1b · Hydrazone',
    stepTag: 'Step 1b',
    title: 'Dehydration to Hydrazone',
    hybridization: 'sp³ → sp²',
    angleLabel: '109.5° → 120°',
    speciesFormula: 'R₂C(OH)—NH—NH₂ → R₂C=N—NH₂ + H₂O',
    targetXi: 38,
    description:
      'Nitrogen lone pair reforms a π bond (C=N), expelling H₂O (104.5° bent) and restoring trigonal planar sp² geometry at carbon.',
  },
  {
    id: 2,
    shortLabel: '2 · Diimide',
    stepTag: 'Step 2',
    title: 'Base Deprotonation & Tautomerization',
    hybridization: 'sp² → sp³',
    angleLabel: '120° → 109.5°',
    speciesFormula: 'R₂C=N—NH₂ + B⊖ → R₂CH—N=NH',
    targetXi: 62,
    description:
      'Strong base B⊖ removes a terminal N—H proton; electron delocalization creates the N=N double bond while carbon protonates into tetrahedral alkyldiimide.',
  },
  {
    id: 3,
    shortLabel: '3a · N₂ Loss',
    stepTag: 'Step 3a',
    title: 'Irreversible N₂ Extrusion',
    hybridization: 'Carbanion sp³',
    angleLabel: 'N≡N 180° ↑',
    speciesFormula: 'R₂CH—N=NH + B⊖ → N₂↑ + R₂CH⊖',
    targetXi: 82,
    description:
      'Second deprotonation drives triple-bonded N≡N gas extrusion (huge entropic driving force), leaving a pyramidal carbanion orbital lobe at carbon.',
  },
  {
    id: 4,
    shortLabel: '3b · Alkane',
    stepTag: 'Step 3b',
    title: 'Carbanion Protonation to Alkane',
    hybridization: 'sp³ Alkane',
    angleLabel: '109.5° Tetrahedral',
    speciesFormula: 'R₂CH⊖ + H₂O → R—CH₂—R',
    targetXi: 100,
    description:
      'The carbanion rapidly abstracts a proton from solvent along the vacated orbital axis to furnish the tetrahedral R—CH₂—R alkane.',
  },
] as const;

// Pure vector math utilities
export function clamp01(t: number): number {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function addVec3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

export function subVec3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

export function scaleVec3(v: Vec3, s: number): Vec3 {
  return [v[0] * s, v[1] * s, v[2] * s];
}

export function lengthVec3(v: Vec3): number {
  return Math.hypot(v[0], v[1], v[2]);
}

export function normalizeVec3(v: Vec3): Vec3 {
  const len = lengthVec3(v);
  if (len < 1e-6) return [0, 1, 0];
  return [v[0] / len, v[1] / len, v[2] / len];
}

export function angleBetweenDeg(a: Vec3, b: Vec3): number {
  const na = normalizeVec3(a);
  const nb = normalizeVec3(b);
  const dot = Math.max(-1, Math.min(1, na[0] * nb[0] + na[1] * nb[1] + na[2] * nb[2]));
  return (Math.acos(dot) * 180) / Math.PI;
}

/**
 * Maps reaction coordinate xi in [0, 100] to the active 5-stage mechanism index (0..4).
 */
export function getStageIndexForXi(xi: number): number {
  if (xi < 22) return 0;
  if (xi < 44) return 1;
  if (xi < 68) return 2;
  if (xi < 88) return 3;
  return 4;
}

// Exact VSEPR basis directions around central carbon C = (0, -0.3, 0)
const C_POS: Vec3 = [0, -0.35, 0];
const R_LEN = 1.62;
const CO_DBL = 1.32;
const CO_SGL = 1.48;
const CN_DBL = 1.34;
const CN_SGL = 1.5;
const NN_SGL = 1.45;
const NN_DBL = 1.26;
const NN_TRP = 1.12;
const CH_LEN = 1.12;
const NH_LEN = 1.04;
const OH_LEN = 0.98;

// Exact trigonal planar (120 deg) unit directions in XY plane
const U_SP2_R1: Vec3 = [-Math.sqrt(3) / 2, -0.5, 0];
const U_SP2_R2: Vec3 = [Math.sqrt(3) / 2, -0.5, 0];
const U_SP2_TOP: Vec3 = [0, 1, 0];

// Exact tetrahedral (109.471 deg) unit directions (R1/R2 in XY plane, Top1/Top2 in YZ plane)
const TET_A = Math.sqrt(2 / 3); // ~0.8164966
const TET_B = Math.sqrt(1 / 3); // ~0.5773503

const U_SP3_R1: Vec3 = [-TET_A, -TET_B, 0];
const U_SP3_R2: Vec3 = [TET_A, -TET_B, 0];
const U_SP3_TOP_BACK: Vec3 = [0, TET_B, -TET_A];
const U_SP3_TOP_FRONT: Vec3 = [0, TET_B, TET_A];

// Rotated tetrahedral frame for carbinolamine (30 deg around Y) so HO sits upper-left and NH-NH2 sits upper-right
function rotateY(v: Vec3, deg: number): Vec3 {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

const CARB_ROT = -32;
const U_CARB_R1 = rotateY(U_SP3_R1, CARB_ROT);
const U_CARB_R2 = rotateY(U_SP3_R2, CARB_ROT);
const U_CARB_O = rotateY(U_SP3_TOP_BACK, CARB_ROT); // upper-left-back
const U_CARB_N1 = rotateY(U_SP3_TOP_FRONT, CARB_ROT); // upper-right-front

/**
 * Pure, deterministic kinematic solver for the Wolff-Kishner reduction mechanism.
 * Evaluates exact 3D atomic positions, VSEPR angles, bond orders, orbital lobes,
 * and curved electron-pushing arrow guides for any reaction coordinate xi in [0, 100].
 */
export function computeWolffKishnerKinematics(rawXi: number): KinematicsFrame {
  const xi = Math.max(0, Math.min(100, rawXi));

  // Smooth stage progress curves
  const tAttack = smoothstep(2, 18, xi); // Ketone -> Carbinolamine
  const tDehydrate = smoothstep(22, 38, xi); // Carbinolamine -> Hydrazone + H2O
  const tDeprot1 = smoothstep(42, 54, xi); // Hydrazone -> Hydrazone Anion (Base abstracts Hc)
  const tTautomer = smoothstep(52, 64, xi); // Hydrazone Anion -> Alkyldiimide (sp2 -> sp3, H_c1 arrives)
  const tDeprot2 = smoothstep(68, 80, xi); // Alkyldiimide -> N2 extrusion + Carbanion (Base abstracts Hd)
  const tN2Leave = smoothstep(74, 96, xi); // N2 triple-bonded gas drifting upward
  const tProtonate2 = smoothstep(85, 98, xi); // Carbanion -> Final sp3 Alkane (H_c2 arrives)

  // ---------------------------------------------------------------------------
  // 1. Carbon Backbone (C, R1, R2) — smooth sp2 (120°) <-> sp3 (109.5°) morphs
  // ---------------------------------------------------------------------------
  const pR1_sp2 = addVec3(C_POS, scaleVec3(U_SP2_R1, R_LEN));
  const pR2_sp2 = addVec3(C_POS, scaleVec3(U_SP2_R2, R_LEN));

  const pR1_carb = addVec3(C_POS, scaleVec3(U_CARB_R1, R_LEN));
  const pR2_carb = addVec3(C_POS, scaleVec3(U_CARB_R2, R_LEN));

  const pR1_sp3 = addVec3(C_POS, scaleVec3(U_SP3_R1, R_LEN));
  const pR2_sp3 = addVec3(C_POS, scaleVec3(U_SP3_R2, R_LEN));

  let pR1: Vec3;
  let pR2: Vec3;
  if (xi <= 20) {
    pR1 = lerpVec3(pR1_sp2, pR1_carb, tAttack);
    pR2 = lerpVec3(pR2_sp2, pR2_carb, tAttack);
  } else if (xi <= 42) {
    pR1 = lerpVec3(pR1_carb, pR1_sp2, tDehydrate);
    pR2 = lerpVec3(pR2_carb, pR2_sp2, tDehydrate);
  } else {
    pR1 = lerpVec3(pR1_sp2, pR1_sp3, tTautomer);
    pR2 = lerpVec3(pR2_sp2, pR2_sp3, tTautomer);
  }

  // ---------------------------------------------------------------------------
  // 2. Carbonyl Oxygen O -> Hydroxyl HO -> Departing H2O
  // ---------------------------------------------------------------------------
  const pO_ketone = addVec3(C_POS, scaleVec3(U_SP2_TOP, CO_DBL));
  const pO_carb = addVec3(C_POS, scaleVec3(U_CARB_O, CO_SGL));
  const pO_waterExit: Vec3 = [-3.6, 2.3, -1.2];

  const pO =
    xi <= 20
      ? lerpVec3(pO_ketone, pO_carb, tAttack)
      : lerpVec3(pO_carb, pO_waterExit, tDehydrate);
  const oOpacity = 1 - smoothstep(37, 45, xi);

  // ---------------------------------------------------------------------------
  // 3. Hydrazine N1—N2 Unit -> Hydrazone -> Alkyldiimide -> Linear N≡N↑
  // ---------------------------------------------------------------------------
  const pN1_start: Vec3 = [1.95, 1.15, 0.95];
  const pN1_carb = addVec3(C_POS, scaleVec3(U_CARB_N1, CN_SGL));
  const pN1_hydrazone = addVec3(C_POS, scaleVec3(U_SP2_TOP, CN_DBL));
  const pN1_diimide = addVec3(C_POS, scaleVec3(U_SP3_TOP_BACK, CN_SGL));
  const pN1_gas: Vec3 = [0.2, 2.32, -0.55];

  let pN1: Vec3;
  if (xi <= 20) {
    pN1 = lerpVec3(pN1_start, pN1_carb, tAttack);
  } else if (xi <= 44) {
    pN1 = lerpVec3(pN1_carb, pN1_hydrazone, tDehydrate);
  } else if (xi <= 72) {
    pN1 = lerpVec3(pN1_hydrazone, pN1_diimide, tTautomer);
  } else {
    pN1 = lerpVec3(pN1_diimide, pN1_gas, tN2Leave);
  }

  // N2 stays bonded to N1 with accurate N-N (1.45) -> N=N (1.26) -> N≡N (1.12) contraction
  const nnVecStart = scaleVec3(normalizeVec3([0.88, 0.25, -0.25]), NN_SGL);
  const nnVecCarb = scaleVec3(normalizeVec3([0.92, 0.2, -0.1]), NN_SGL);
  const nnVecHydrazone = scaleVec3(normalizeVec3([0.92, 0.36, 0.12]), NN_SGL);
  const nnVecDiimide = scaleVec3(normalizeVec3([0.94, 0.34, 0.0]), NN_DBL);
  const nnVecGas = scaleVec3(normalizeVec3([0.95, 0.28, 0.08]), NN_TRP);

  let nnOffset: Vec3;
  if (xi <= 20) {
    nnOffset = lerpVec3(nnVecStart, nnVecCarb, tAttack);
  } else if (xi <= 44) {
    nnOffset = lerpVec3(nnVecCarb, nnVecHydrazone, tDehydrate);
  } else if (xi <= 72) {
    nnOffset = lerpVec3(nnVecHydrazone, nnVecDiimide, tTautomer);
  } else {
    nnOffset = lerpVec3(nnVecDiimide, nnVecGas, smoothstep(72, 84, xi));
  }
  const pN2 = addVec3(pN1, nnOffset);

  // ---------------------------------------------------------------------------
  // 4. Tracked Hydrogens on N1 (Ha, Hb) -> Transfer to O -> Depart as H2O (104.5°)
  // ---------------------------------------------------------------------------
  const pHa_onN1 = addVec3(pN1_start, scaleVec3(normalizeVec3([-0.55, 0.65, 0.5]), NH_LEN));
  const pHa_onO_carb = addVec3(pO_carb, scaleVec3(normalizeVec3([-0.75, 0.58, 0.3]), OH_LEN));
  // Exact 104.5° water bond vectors relative to departing O
  const waterHalfRad = ((104.5 / 2) * Math.PI) / 180;
  const pHa_water = addVec3(
    pO_waterExit,
    scaleVec3([-Math.sin(waterHalfRad), Math.cos(waterHalfRad), 0.12], OH_LEN)
  );
  const pHb_water = addVec3(
    pO_waterExit,
    scaleVec3([Math.sin(waterHalfRad), Math.cos(waterHalfRad), -0.12], OH_LEN)
  );

  const pHa =
    xi <= 20
      ? lerpVec3(pHa_onN1, pHa_onO_carb, smoothstep(8, 19, xi))
      : lerpVec3(pHa_onO_carb, pHa_water, tDehydrate);

  const pHb_start = addVec3(pN1_start, scaleVec3(normalizeVec3([-0.4, -0.78, 0.45]), NH_LEN));
  const pHb_carb = addVec3(pN1_carb, scaleVec3(normalizeVec3([0.15, -0.72, 0.65]), NH_LEN));
  const pHb =
    xi <= 20
      ? lerpVec3(pHb_start, pHb_carb, tAttack)
      : lerpVec3(pHb_carb, pHb_water, smoothstep(23, 36, xi));

  const waterHOpacity = oOpacity;

  // ---------------------------------------------------------------------------
  // 5. Tracked Hydrogens on N2 (Hc, Hd) & Base Catalyst (B⊖)
  // ---------------------------------------------------------------------------
  const hcOffsetOnN2 = scaleVec3(normalizeVec3([0.52, 0.72, 0.45]), NH_LEN);
  const hdOffsetOnN2_sp3 = scaleVec3(normalizeVec3([0.52, -0.58, -0.62]), NH_LEN);
  const hdOffsetOnN2_sp2 = scaleVec3(normalizeVec3([0.52, -0.85, 0.0]), NH_LEN);

  // Base catalyst enters for Step 2 deprotonation (xi 39..57) and Step 3a deprotonation (xi 66..86)
  const pBase_entry1: Vec3 = [4.2, 2.7, 1.3];
  const pBase_attack1 = addVec3(addVec3(pN2, hcOffsetOnN2), [0.85, 0.55, 0.35]);
  const pBase_exit1: Vec3 = [4.4, 3.1, 1.5];

  const pBase_entry2: Vec3 = [4.1, -0.8, 1.2];
  const pBase_attack2 = addVec3(addVec3(pN2, hdOffsetOnN2_sp2), [0.95, -0.4, 0.25]);
  const pBase_exit2: Vec3 = [4.3, -1.6, 1.4];

  let pBase: Vec3;
  let baseOpacity = 0;
  let baseCharge: string | undefined = '⊖';

  if (xi < 60) {
    const tIn1 = smoothstep(39, 46, xi);
    const tOut1 = smoothstep(52, 59, xi);
    pBase =
      xi <= 50
        ? lerpVec3(pBase_entry1, pBase_attack1, tIn1)
        : lerpVec3(pBase_attack1, pBase_exit1, tOut1);
    baseOpacity = smoothstep(39, 43, xi) * (1 - smoothstep(55, 59.5, xi));
    baseCharge = xi < 49 ? '⊖' : undefined;
  } else {
    const tIn2 = smoothstep(66, 73, xi);
    const tOut2 = smoothstep(79, 86, xi);
    pBase =
      xi <= 76
        ? lerpVec3(pBase_entry2, pBase_attack2, tIn2)
        : lerpVec3(pBase_attack2, pBase_exit2, tOut2);
    baseOpacity = smoothstep(66, 70, xi) * (1 - smoothstep(82, 86.5, xi));
    baseCharge = xi < 75 ? '⊖' : undefined;
  }

  // Hc sits on N2 until Base abstracts it during Step 2 (xi 46..54)
  const pHc_onN2 = addVec3(pN2, hcOffsetOnN2);
  const pHc_onBase = addVec3(pBase, [-0.62, -0.4, -0.22]);
  const pHc = lerpVec3(pHc_onN2, pHc_onBase, smoothstep(46, 52, xi));
  const hcOpacity = 1 - smoothstep(55, 59.5, xi);

  // Hd sits on N2 (moving to 120° bent sp2 position in diimide) until Base abstracts it in Step 3a (xi 72..78)
  const hdOffset = lerpVec3(hdOffsetOnN2_sp3, hdOffsetOnN2_sp2, tTautomer);
  const pHd_onN2 = addVec3(pN2, hdOffset);
  const pHd_onBase = addVec3(pBase, [-0.66, 0.28, -0.15]);
  const pHd = lerpVec3(pHd_onN2, pHd_onBase, smoothstep(72, 78, xi));
  const hdOpacity = 1 - smoothstep(82, 86.5, xi);

  // ---------------------------------------------------------------------------
  // 6. Incoming Methylene Hydrogens on Carbon (H_c1 in Step 2, H_c2 in Step 3b)
  // ---------------------------------------------------------------------------
  const pHc1_start: Vec3 = [0.0, 1.5, 3.0];
  const pHc1_bound = addVec3(C_POS, scaleVec3(U_SP3_TOP_FRONT, CH_LEN));
  const pHc1 = lerpVec3(pHc1_start, pHc1_bound, smoothstep(53, 63, xi));
  const hc1Opacity = smoothstep(51, 56, xi);

  const pHc2_start: Vec3 = [-0.4, 1.8, -2.9];
  const pHc2_bound = addVec3(C_POS, scaleVec3(U_SP3_TOP_BACK, CH_LEN));
  const pHc2 = lerpVec3(pHc2_start, pHc2_bound, tProtonate2);
  const hc2Opacity = smoothstep(84, 89, xi);

  // ---------------------------------------------------------------------------
  // 7. Assemble Atom Poses
  // ---------------------------------------------------------------------------
  const atoms: Record<AtomId, AtomPose> = {
    C: {
      id: 'C',
      position: C_POS,
      opacity: 1,
      scale: 1,
      chargeLabel: xi >= 76 && xi <= 92 ? '⊖' : undefined,
    },
    R1: { id: 'R1', position: pR1, opacity: 1, scale: 1 },
    R2: { id: 'R2', position: pR2, opacity: 1, scale: 1 },
    O: {
      id: 'O',
      position: pO,
      opacity: oOpacity,
      scale: 1,
      chargeLabel: xi >= 9 && xi <= 15 ? '⊖' : undefined,
    },
    N1: { id: 'N1', position: pN1, opacity: 1, scale: 1 },
    N2: {
      id: 'N2',
      position: pN2,
      opacity: 1,
      scale: 1,
      chargeLabel: xi >= 49 && xi <= 59 ? '⊖' : undefined,
    },
    Ha: { id: 'Ha', position: pHa, opacity: waterHOpacity, scale: 1 },
    Hb: { id: 'Hb', position: pHb, opacity: waterHOpacity, scale: 1 },
    Hc: { id: 'Hc', position: pHc, opacity: hcOpacity, scale: 1 },
    Hd: { id: 'Hd', position: pHd, opacity: hdOpacity, scale: 1 },
    H_c1: { id: 'H_c1', position: pHc1, opacity: hc1Opacity, scale: 1 },
    H_c2: { id: 'H_c2', position: pHc2, opacity: hc2Opacity, scale: 1 },
    Base: {
      id: 'Base',
      position: pBase,
      opacity: baseOpacity,
      scale: 1,
      chargeLabel: baseCharge,
    },
  };

  // ---------------------------------------------------------------------------
  // 8. Dynamic Bonds (exact single, double, triple orders + partial dashed transitions)
  // ---------------------------------------------------------------------------
  const bonds: BondPose[] = [
    // Conserved Carbon Skeleton R1—C—R2
    {
      id: 'C-R1',
      from: 'C',
      to: 'R1',
      order: 1,
      opacity: 1,
      dashed: false,
      color: PALETTE.unitCarbon,
    },
    {
      id: 'C-R2',
      from: 'C',
      to: 'R2',
      order: 1,
      opacity: 1,
      dashed: false,
      color: PALETTE.unitCarbon,
    },
  ];

  // C=O -> C—O -> breaks during dehydration
  if (xi < 34) {
    const isDouble = xi < 12;
    const isBreaking = xi > 25;
    bonds.push({
      id: 'C-O',
      from: 'C',
      to: 'O',
      order: isDouble ? 2 : 1,
      opacity: isBreaking ? 1 - smoothstep(25, 34, xi) : 1,
      dashed: isBreaking,
      color: PALETTE.unitOxygen,
    });
  }

  // C—N1 (forming in 1a, double in hydrazone, single in diimide, cleaving in 3a)
  if (xi > 6 && xi < 82) {
    const forming = xi < 15;
    const cleaving = xi > 74;
    const isDouble = xi >= 29 && xi <= 57;
    const op = forming
      ? smoothstep(6, 15, xi)
      : cleaving
        ? 1 - smoothstep(74, 82, xi)
        : 1;
    bonds.push({
      id: 'C-N1',
      from: 'C',
      to: 'N1',
      order: isDouble ? 2 : 1,
      opacity: op,
      dashed: forming || cleaving,
      color: PALETTE.unitNitrogen,
    });
  }

  // N1—N2 (single 0..54, double 54..75, triple 75..100!)
  const nnOrder: 1 | 2 | 3 = xi >= 76 ? 3 : xi >= 54 ? 2 : 1;
  bonds.push({
    id: 'N1-N2',
    from: 'N1',
    to: 'N2',
    order: nnOrder,
    opacity: 1,
    dashed: false,
    color: PALETTE.unitNitrogen,
  });

  // N1—Ha (early) -> O—Ha (carbinolamine & water)
  if (xi < 14) {
    bonds.push({
      id: 'N1-Ha',
      from: 'N1',
      to: 'Ha',
      order: 1,
      opacity: 1 - smoothstep(9, 14, xi),
      dashed: xi > 9,
      color: PALETTE.unitHydrogen,
    });
  }
  if (xi > 10 && oOpacity > 0.02) {
    bonds.push({
      id: 'O-Ha',
      from: 'O',
      to: 'Ha',
      order: 1,
      opacity: Math.min(smoothstep(10, 16, xi), oOpacity),
      dashed: xi < 16,
      color: PALETTE.unitOxygen,
    });
  }

  // N1—Hb (0..29) -> O—Hb (water 27..45)
  if (xi < 29) {
    bonds.push({
      id: 'N1-Hb',
      from: 'N1',
      to: 'Hb',
      order: 1,
      opacity: 1 - smoothstep(23, 29, xi),
      dashed: xi > 23,
      color: PALETTE.unitHydrogen,
    });
  }
  if (xi > 26 && oOpacity > 0.02) {
    bonds.push({
      id: 'O-Hb',
      from: 'O',
      to: 'Hb',
      order: 1,
      opacity: Math.min(smoothstep(26, 33, xi), oOpacity),
      dashed: xi < 33,
      color: PALETTE.unitOxygen,
    });
  }

  // N2—Hc (0..50) -> Base—Hc (47..59)
  if (xi < 51) {
    bonds.push({
      id: 'N2-Hc',
      from: 'N2',
      to: 'Hc',
      order: 1,
      opacity: 1 - smoothstep(46, 51, xi),
      dashed: xi > 46,
      color: PALETTE.unitHydrogen,
    });
  }
  if (xi > 46 && hcOpacity > 0.02 && baseOpacity > 0.02) {
    bonds.push({
      id: 'Base-Hc',
      from: 'Base',
      to: 'Hc',
      order: 1,
      opacity: Math.min(smoothstep(46, 51, xi), hcOpacity, baseOpacity),
      dashed: xi < 50,
      color: PALETTE.unitBase,
    });
  }

  // N2—Hd (0..76) -> Base—Hd (73..86)
  if (xi < 77) {
    bonds.push({
      id: 'N2-Hd',
      from: 'N2',
      to: 'Hd',
      order: 1,
      opacity: 1 - smoothstep(72, 77, xi),
      dashed: xi > 72,
      color: PALETTE.unitHydrogen,
    });
  }
  if (xi > 72 && hdOpacity > 0.02 && baseOpacity > 0.02 && xi >= 60) {
    bonds.push({
      id: 'Base-Hd',
      from: 'Base',
      to: 'Hd',
      order: 1,
      opacity: Math.min(smoothstep(72, 77, xi), hdOpacity, baseOpacity),
      dashed: xi < 76,
      color: PALETTE.unitBase,
    });
  }

  // C—H_c1 (Step 2 tautomerization -> alkane)
  if (xi > 54) {
    bonds.push({
      id: 'C-Hc1',
      from: 'C',
      to: 'H_c1',
      order: 1,
      opacity: smoothstep(54, 62, xi),
      dashed: xi < 60,
      color: PALETTE.unitHydrogen,
    });
  }

  // C—H_c2 (Step 3b final protonation -> alkane)
  if (xi > 86) {
    bonds.push({
      id: 'C-Hc2',
      from: 'C',
      to: 'H_c2',
      order: 1,
      opacity: smoothstep(86, 95, xi),
      dashed: xi < 93,
      color: PALETTE.unitHydrogen,
    });
  }

  // ---------------------------------------------------------------------------
  // 9. Translucent 3D Lone-Pair / Carbanion Orbital Lobes
  // ---------------------------------------------------------------------------
  const lobes: OrbitalLobePose[] = [
    // Nucleophilic lone pair on N1 pointing toward carbonyl carbon C
    {
      id: 'lobe-N1',
      anchor: 'N1',
      direction: normalizeVec3(subVec3(C_POS, pN1)),
      opacity: (1 - smoothstep(10, 16, xi)) * 0.62,
      scale: 0.95,
      color: PALETTE.unitElectrons,
    },
    // Formal negative charge lone pair on N2⊖ in hydrazone anion
    {
      id: 'lobe-N2-anion',
      anchor: 'N2',
      direction: normalizeVec3([0.25, 0.92, 0.3]),
      opacity: smoothstep(48, 52, xi) * (1 - smoothstep(57, 61, xi)) * 0.72,
      scale: 1.0,
      color: PALETTE.unitElectrons,
    },
    // Pyramidal carbanion lone-pair orbital lobe on C⊖ along vacated C—N axis
    {
      id: 'lobe-C-carbanion',
      anchor: 'C',
      direction: U_SP3_TOP_BACK,
      opacity: smoothstep(75, 80, xi) * (1 - smoothstep(90, 96, xi)) * 0.8,
      scale: 1.18,
      color: PALETTE.unitElectrons,
    },
  ];

  // ---------------------------------------------------------------------------
  // 10. 3D Curved Electron-Pushing Arrows (Pre-allocated slots, zero GC)
  // ---------------------------------------------------------------------------
  const arrows: CurvedArrowPose[] = [];

  // Step 1a arrows: N1 -> C attack, and C=O pi bond -> O (visible immediately at xi=0)
  const a1aOp = 1 - smoothstep(12, 17, xi);
  if (a1aOp > 0.02) {
    const midCO = lerpVec3(C_POS, pO, 0.52);
    arrows.push(
      {
        id: 'arr-0',
        start: addVec3(pN1, [-0.3, -0.1, -0.15]),
        control: [1.15, 0.95, 1.35],
        end: addVec3(C_POS, [0.35, 0.12, 0.28]),
        opacity: a1aOp,
      },
      {
        id: 'arr-1',
        start: addVec3(midCO, [-0.15, 0, 0.2]),
        control: [-0.95, 0.48, 0.35],
        end: addVec3(pO, [-0.28, 0.12, 0.15]),
        opacity: a1aOp,
      }
    );
  }

  // Step 1b arrows: N1 lone pair -> C=N, and C—OH -> O
  const a1bOp = smoothstep(21, 25, xi) * (1 - smoothstep(32, 37, xi));
  if (a1bOp > 0.02) {
    const midCN = lerpVec3(C_POS, pN1, 0.5);
    const midCO = lerpVec3(C_POS, pO, 0.5);
    arrows.push(
      {
        id: 'arr-0',
        start: addVec3(pN1, [0.1, 0.42, 0.25]),
        control: [0.5, 1.05, 0.95],
        end: addVec3(midCN, [0.05, 0.18, 0.18]),
        opacity: a1bOp,
      },
      {
        id: 'arr-1',
        start: addVec3(midCO, [-0.08, -0.05, 0.15]),
        control: [-1.15, 0.55, -0.35],
        end: addVec3(pO, [-0.15, 0.22, -0.1]),
        opacity: a1bOp,
      }
    );
  }

  // Step 2 arrows: Base -> Hc (first half), then N2⊖ -> N=N & C=N -> C (second half)
  const a2aOp = smoothstep(42, 45, xi) * (1 - smoothstep(50, 53, xi));
  if (a2aOp > 0.02) {
    arrows.push({
      id: 'arr-0',
      start: addVec3(pBase, [-0.32, -0.08, -0.08]),
      control: addVec3(lerpVec3(pBase, pHc, 0.5), [0, 0.55, 0.25]),
      end: addVec3(pHc, [0.22, 0.12, 0.08]),
      opacity: a2aOp,
    });
  }

  const a2bOp = smoothstep(49, 53, xi) * (1 - smoothstep(58, 62, xi));
  if (a2bOp > 0.02) {
    const midNN = lerpVec3(pN1, pN2, 0.5);
    const midCN = lerpVec3(C_POS, pN1, 0.5);
    arrows.push(
      {
        id: 'arr-1',
        start: addVec3(pN2, [0.05, 0.45, 0.12]),
        control: addVec3(midNN, [0.15, 0.85, 0.3]),
        end: addVec3(midNN, [0.0, 0.2, 0.1]),
        opacity: a2bOp,
      },
      {
        id: 'arr-2',
        start: addVec3(midCN, [0.18, 0.05, 0.2]),
        control: [0.65, 0.15, 0.65],
        end: addVec3(C_POS, [0.2, 0.05, 0.35]),
        opacity: a2bOp,
      }
    );
  }

  // Step 3a arrows: Base -> Hd, N2—H -> N≡N, C—N1 -> C⊖
  const a3aOp = smoothstep(69, 72, xi) * (1 - smoothstep(79, 83, xi));
  if (a3aOp > 0.02) {
    const midNN = lerpVec3(pN1, pN2, 0.5);
    const midCN = lerpVec3(C_POS, pN1, 0.5);
    arrows.push(
      {
        id: 'arr-0',
        start: addVec3(pBase, [-0.32, 0.12, -0.05]),
        control: addVec3(lerpVec3(pBase, pHd, 0.5), [0.1, -0.45, 0.35]),
        end: addVec3(pHd, [0.22, -0.08, 0.08]),
        opacity: a3aOp,
      },
      {
        id: 'arr-1',
        start: addVec3(pN2, [0.15, -0.35, 0.12]),
        control: addVec3(midNN, [0.45, -0.55, 0.45]),
        end: addVec3(midNN, [0.02, -0.16, 0.14]),
        opacity: a3aOp,
      },
      {
        id: 'arr-2',
        start: addVec3(midCN, [-0.15, 0.05, 0.18]),
        control: [-0.62, 0.18, -0.15],
        end: addVec3(C_POS, [-0.18, 0.18, -0.22]),
        opacity: a3aOp,
      }
    );
  }

  // Step 3b arrow: Carbanion lobe -> incoming proton H_c2
  const a3bOp = smoothstep(85, 88, xi) * (1 - smoothstep(94, 97, xi));
  if (a3bOp > 0.02) {
    arrows.push({
      id: 'arr-0',
      start: addVec3(C_POS, scaleVec3(U_SP3_TOP_BACK, 0.65)),
      control: [-0.55, 1.35, -1.65],
      end: addVec3(pHc2, [0.12, -0.15, 0.25]),
      opacity: a3bOp,
    });
  }

  const r1CR2AngleDeg = Number(
    angleBetweenDeg(subVec3(pR1, C_POS), subVec3(pR2, C_POS)).toFixed(1)
  );
  const stageIndex = getStageIndexForXi(xi);

  return {
    xi,
    stageIndex,
    stage: STAGES_3D[stageIndex],
    atoms,
    bonds,
    lobes,
    arrows,
    r1CR2AngleDeg,
  };
}
