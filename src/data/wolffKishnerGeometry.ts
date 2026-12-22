export const CANVAS_WIDTH = 903;
export const CANVAS_HEIGHT = 540;

export type AtomUnitId =
  | 'carbon'
  | 'oxygen'
  | 'nitrogen'
  | 'hydrogen'
  | 'base'
  | 'electrons';

export interface AtomUnitInfo {
  id: AtomUnitId;
  label: string;
  formulaTag: string;
  color: string;
  tintBg: string;
  description: string;
}

export const PALETTE = {
  // Soft light neumorphic ceramic/alabaster surfaces
  surfaceBase: '#E8EDF4',
  surfaceLight: '#F1F5FA',
  surfaceInset: '#E1E7F0',
  shadowLight: '#FFFFFF',
  shadowDark: '#BAC4D4',
  shadowDarkDeep: '#A6B3C7',

  // Sculpted header pills (soft neumorphic tinted accents)
  reactionPillTop: '#F7B769',
  reactionPillBottom: '#EA983D',
  mechanismPillTop: '#4A9EE8',
  mechanismPillBottom: '#2B7EC9',
  pillInkDark: '#261808',
  pillInkLight: '#F8FBFF',

  // Summary inset box
  summaryBoxFill: '#E2E8F1',
  summaryBoxStroke: '#F7FAFE',
  summaryBoxInnerShadow: '#B4C0D2',

  // Conserved structural unit atom-mapping colors (WCAG-AA contrast on #E8EDF4)
  unitCarbon: '#243B63', // Deep indigo-slate: R groups & carbonyl C backbone
  unitOxygen: '#C63646', // Vermilion crimson: Carbonyl =O -> HO leaving group
  unitNitrogen: '#0C8262', // Emerald teal: Hydrazine N—N -> N=N -> N2 gas
  unitHydrogen: '#B85D08', // Burnt amber: Tracked H atoms (NH2, HO, BH, CH2)
  unitBase: '#6D3FB5', // Royal violet: Base catalyst (NaOH, B-, -BH, heat)
  unitElectrons: '#0280C2', // Cerulean blue: Curved electron-pushing arrows & charges

  // Signature reaction arrows & step numbers
  reactionArrow: '#B83988',
  stepNumber: '#2F6F9E',
  inkPrimary: '#1E2D45',
  inkMuted: '#53647D',
} as const;

export const ATOM_UNITS: readonly AtomUnitInfo[] = [
  {
    id: 'carbon',
    label: 'Carbon Skeleton',
    formulaTag: 'R—C—R',
    color: PALETTE.unitCarbon,
    tintBg: 'rgba(36, 59, 99, 0.10)',
    description:
      'Conserved ketone backbone (R groups and central carbon) retained all the way to the alkane product.',
  },
  {
    id: 'oxygen',
    label: 'Carbonyl Oxygen',
    formulaTag: '=O → HO',
    color: PALETTE.unitOxygen,
    tintBg: 'rgba(198, 54, 70, 0.11)',
    description:
      'Original carbonyl oxygen converted into the hydroxyl group in Step 1 and eliminated as water.',
  },
  {
    id: 'nitrogen',
    label: 'Hydrazine N₂ Unit',
    formulaTag: 'N—N → N₂↑',
    color: PALETTE.unitNitrogen,
    tintBg: 'rgba(12, 130, 98, 0.11)',
    description:
      'Both nitrogen atoms from hydrazine remain bonded together through hydrazone and azo intermediates before leaving as N₂ gas.',
  },
  {
    id: 'hydrogen',
    label: 'Tracked Hydrogens',
    formulaTag: 'H / H₂',
    color: PALETTE.unitHydrogen,
    tintBg: 'rgba(184, 93, 8, 0.11)',
    description:
      'Mobile protons originating on hydrazine (NH₂) that transfer to oxygen (HO), base (BH), and ultimately yield the methylene CH₂ group.',
  },
  {
    id: 'base',
    label: 'Base & Heat',
    formulaTag: 'NaOH / B⊖, Δ',
    color: PALETTE.unitBase,
    tintBg: 'rgba(109, 63, 181, 0.10)',
    description:
      'Strong base catalyst and thermal energy driving sequential deprotonation and irreversible N₂ extrusion.',
  },
  {
    id: 'electrons',
    label: 'Electron Flow',
    formulaTag: 'e⁻ / ⊖ / δ⁻',
    color: PALETTE.unitElectrons,
    tintBg: 'rgba(2, 128, 194, 0.10)',
    description:
      'Curved electron-pushing arrows, lone-pair shifts, formal negative charges, and partial polarization.',
  },
] as const;

export type SectionId = 'reaction' | 'step1' | 'step2' | 'step3';

export interface SectionInfo {
  id: SectionId;
  label: string;
  title: string;
  summary: string;
  bounds: { x: number; y: number; width: number; height: number };
}

export const MECHANISM_SECTIONS: readonly SectionInfo[] = [
  {
    id: 'reaction',
    label: 'Reaction',
    title: 'Wolff–Kishner Reduction (Overall)',
    summary:
      'Converts a ketone (R₂C=O) into an alkane (R—CH₂—R) using hydrazine (NH₂—NH₂) followed by strong base (NaOH) and heat (Δ).',
    bounds: { x: 297, y: 20, width: 568, height: 100 },
  },
  {
    id: 'step1',
    label: 'Step 1',
    title: '1. Hydrazone Formation',
    summary:
      'Hydrazine attacks the electrophilic carbonyl carbon to form a tetrahedral carbinolamine intermediate, which eliminates water to yield the hydrazone (R₂C=N—NH₂).',
    bounds: { x: 64, y: 155, width: 720, height: 100 },
  },
  {
    id: 'step2',
    label: 'Step 2',
    title: '2. Base-Catalyzed Deprotonation & Isomerization',
    summary:
      'Base (B⊖) with heat (Δ) deprotonates the terminal —NH₂ group (releasing —BH); electron delocalization forms the N=N double bond and protonation at carbon gives the azo intermediate (R₂CH—N=NH).',
    bounds: { x: 64, y: 256, width: 615, height: 118 },
  },
  {
    id: 'step3',
    label: 'Step 3',
    title: '3. N₂ Extrusion & Alkane Formation',
    summary:
      'A second deprotonation of the terminal NH by B⊖ drives irreversible loss of nitrogen gas (N₂↑), generating a carbanion (R₂CH⊖) that rapidly protonates to the alkane (R—CH₂—R).',
    bounds: { x: 64, y: 382, width: 580, height: 116 },
  },
] as const;

export interface Point {
  x: number;
  y: number;
}

/**
 * Computes an SVG path string for a crisp open-V arrowhead centered on (tipX, tipY)
 * pointing in direction `angleDeg` (0 = right, 90 = down, 180 = left, -90 = up).
 */
export function buildOpenArrowheadPath(
  tipX: number,
  tipY: number,
  angleDeg: number,
  wingLength = 10,
  halfSpreadDeg = 35
): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const backAngle1 = toRad(angleDeg + 180 - halfSpreadDeg);
  const backAngle2 = toRad(angleDeg + 180 + halfSpreadDeg);

  const x1 = Number((tipX + wingLength * Math.cos(backAngle1)).toFixed(2));
  const y1 = Number((tipY + wingLength * Math.sin(backAngle1)).toFixed(2));
  const x2 = Number((tipX + wingLength * Math.cos(backAngle2)).toFixed(2));
  const y2 = Number((tipY + wingLength * Math.sin(backAngle2)).toFixed(2));

  return `M ${x1} ${y1} L ${tipX} ${tipY} L ${x2} ${y2}`;
}

/**
 * Computes symmetric inverted-V bond endpoints and R-group label anchors
 * radiating downward from a central carbon vertex (cx, cy).
 */
export function buildInvertedVCoords(
  cx: number,
  cy: number,
  bondDx = 26,
  bondDy = 17,
  labelOffsetX = 9,
  labelOffsetY = 14
): {
  vertex: Point;
  leftEnd: Point;
  rightEnd: Point;
  leftLabel: Point;
  rightLabel: Point;
} {
  return {
    vertex: { x: cx, y: cy },
    leftEnd: { x: cx - bondDx, y: cy + bondDy },
    rightEnd: { x: cx + bondDx, y: cy + bondDy },
    leftLabel: { x: cx - bondDx - labelOffsetX, y: cy + bondDy + labelOffsetY },
    rightLabel: { x: cx + bondDx + labelOffsetX, y: cy + bondDy + labelOffsetY },
  };
}

export function getSectionById(id: SectionId | null): SectionInfo | null {
  if (!id) return null;
  return MECHANISM_SECTIONS.find((section) => section.id === id) ?? null;
}

export function getAdjacentSectionId(
  current: SectionId | null,
  direction: 1 | -1
): SectionId {
  const ids = MECHANISM_SECTIONS.map((s) => s.id);
  if (!current) {
    return direction === 1 ? ids[0] : ids[ids.length - 1];
  }
  const index = ids.indexOf(current);
  const nextIndex = (index + direction + ids.length) % ids.length;
  return ids[nextIndex];
}

export function getAtomUnitById(id: AtomUnitId | null): AtomUnitInfo | null {
  if (!id) return null;
  return ATOM_UNITS.find((u) => u.id === id) ?? null;
}

export function toggleAtomUnit(
  current: AtomUnitId | null,
  target: AtomUnitId
): AtomUnitId | null {
  return current === target ? null : target;
}

/**
 * Returns visual opacity for an SVG element tagged with one or more conserved units
 * when a user isolates a specific structural group in the atom-mapping legend.
 */
export function getUnitOpacity(
  unit: AtomUnitId | readonly AtomUnitId[],
  activeUnit: AtomUnitId | null
): number {
  if (!activeUnit) return 1;
  if (Array.isArray(unit)) {
    return unit.includes(activeUnit) ? 1 : 0.18;
  }
  return unit === activeUnit ? 1 : 0.18;
}
