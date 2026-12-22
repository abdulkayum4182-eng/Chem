/**
 * Need-Based, Mobile-First SVG Chemistry Visual System — Core Types & Semantic Palette.
 *
 * Supports 5 domain-authentic SVG visual archetypes sharing one unified ceramic craft:
 *  1. `transformation` — Annotated single-step site-map / polarity flip / bond disconnection
 *  2. `mechanism`      — Genuine multi-step curved-arrow electron-pushing pathway
 *  3. `compare`        — Split-pathway / side-by-side reagent or site comparator
 *  4. `ladder`         — Ranked structural reactivity ladder OR interactive 5-reagent matrix
 *  5. `gallery`        — Structural isomer & stereocenter grid with chiral (*) stars & tallies
 *
 * Uses role-based semantic color tokens (`backbone`, `reactiveSite`, `reagent`, `incoming`,
 * `proton`, `electrons`) while maintaining backwards-compatible legacy aliases during transition.
 */

export type SemanticChemRole =
  | 'backbone'
  | 'reactiveSite'
  | 'reagent'
  | 'incoming'
  | 'proton'
  | 'electrons';

export type LegacyMechanismUnitId =
  | 'carbon'
  | 'oxygen'
  | 'nucleophile'
  | 'nitrogen'
  | 'hydrogen'
  | 'base'
  | 'leaving';

export type MechanismUnitId = SemanticChemRole | LegacyMechanismUnitId;

export type ViewportMode = 'compact' | 'wide';

export interface MechanismUnitMeta {
  id: MechanismUnitId;
  label: string;
  formulaTag: string;
  color: string;
  tintBg: string;
}

export const MECHANISM_PALETTE = {
  // Dual-theme ceramic / Midnight Plum lab plate surface
  surfaceTop: 'var(--mech-surface-top, #FCF9F4)',
  surfaceBase: 'var(--mech-surface-base, #F5EFE6)',
  surfaceBottom: 'var(--mech-surface-bottom, #ECE4D7)',
  wellTop: 'var(--mech-well-top, #E6DDD0)',
  wellMid: 'var(--mech-well-mid, #ECE4D7)',
  wellBottom: 'var(--mech-well-bottom, #F4EDE2)',
  badgeFill: 'var(--mech-badge-fill, #E9E0D2)',
  badgeStroke: 'var(--mech-badge-stroke, rgba(255, 253, 249, 0.9))',

  // Sculpted section header indicators (kept for legacy MechanismCanvas compatibility)
  reactionPillTop: '#F7B769',
  reactionPillBottom: '#EA983D',
  mechanismPillTop: '#4A9EE8',
  mechanismPillBottom: '#2B7EC9',
  pillInkDark: '#261808',
  pillInkLight: '#F8FBFF',

  // Role-based semantic chemistry colors (WCAG-AA contrast in both Light and Midnight Plum Dark)
  backbone: 'var(--mech-backbone, #2B2133)',
  reactiveSite: 'var(--mech-reactive, #B91C3A)',
  reagent: 'var(--mech-reagent, #0D7A66)',
  incoming: 'var(--mech-incoming, #6D3FB5)',
  proton: 'var(--mech-proton, #B45309)',
  electrons: 'var(--mech-electrons, #0369A1)',

  // Backwards-compatible legacy aliases mapped cleanly onto the semantic roles
  carbon: 'var(--mech-backbone, #2B2133)',
  oxygen: 'var(--mech-reactive, #B91C3A)',
  leaving: 'var(--mech-reactive, #B91C3A)',
  nucleophile: 'var(--mech-incoming, #6D3FB5)',
  nitrogen: 'var(--mech-reagent, #0D7A66)',
  hydrogen: 'var(--mech-proton, #B45309)',
  base: 'var(--mech-incoming, #6D3FB5)',

  // Reaction arrow & neutral ink
  reactionArrow: 'var(--mech-arrow, #A21CAF)',
  stepNumber: 'var(--mech-step, #1D4E89)',
  inkPrimary: 'var(--mech-ink, #241923)',
  inkMuted: 'var(--mech-ink-muted, #5C4B52)',
  monochrome: 'var(--mech-mono, #241923)',
  monochromeMuted: 'var(--mech-mono-muted, #5C4B52)',
} as const;

export const MECHANISM_UNIT_META: Record<MechanismUnitId, MechanismUnitMeta> = {
  // Canonical role-based metadata
  backbone: {
    id: 'backbone',
    label: 'Carbon Skeleton',
    formulaTag: 'R—C',
    color: MECHANISM_PALETTE.backbone,
    tintBg: 'rgba(36, 59, 99, 0.10)',
  },
  reactiveSite: {
    id: 'reactiveSite',
    label: 'Reactive Site / LG',
    formulaTag: 'C—X / C=O',
    color: MECHANISM_PALETTE.reactiveSite,
    tintBg: 'rgba(198, 54, 70, 0.11)',
  },
  reagent: {
    id: 'reagent',
    label: 'Reagent / Catalyst',
    formulaTag: 'Mg / H⁻ / Cat.',
    color: MECHANISM_PALETTE.reagent,
    tintBg: 'rgba(12, 130, 98, 0.11)',
  },
  incoming: {
    id: 'incoming',
    label: 'Nucleophile / New Group',
    formulaTag: 'Nu⊖ / Rᵟ⁻',
    color: MECHANISM_PALETTE.incoming,
    tintBg: 'rgba(109, 63, 181, 0.10)',
  },
  proton: {
    id: 'proton',
    label: 'Tracked H / D / *',
    formulaTag: 'H / D / H₂O',
    color: MECHANISM_PALETTE.proton,
    tintBg: 'rgba(184, 93, 8, 0.11)',
  },
  electrons: {
    id: 'electrons',
    label: 'Electron Flow',
    formulaTag: 'e⁻ / ⊖ / ⊕',
    color: MECHANISM_PALETTE.electrons,
    tintBg: 'rgba(2, 128, 194, 0.10)',
  },

  // Legacy aliases
  carbon: {
    id: 'carbon',
    label: 'Carbon Skeleton',
    formulaTag: 'R—C',
    color: MECHANISM_PALETTE.carbon,
    tintBg: 'rgba(36, 59, 99, 0.10)',
  },
  oxygen: {
    id: 'oxygen',
    label: 'Oxygen / Carbonyl',
    formulaTag: '=O / —OH',
    color: MECHANISM_PALETTE.oxygen,
    tintBg: 'rgba(198, 54, 70, 0.11)',
  },
  leaving: {
    id: 'leaving',
    label: 'Leaving Group',
    formulaTag: '—X / —LG',
    color: MECHANISM_PALETTE.leaving,
    tintBg: 'rgba(198, 54, 70, 0.11)',
  },
  nucleophile: {
    id: 'nucleophile',
    label: 'Nucleophile / Reagent',
    formulaTag: 'Nu⊖ / Rᵟ⁻',
    color: MECHANISM_PALETTE.nucleophile,
    tintBg: 'rgba(109, 63, 181, 0.10)',
  },
  nitrogen: {
    id: 'nitrogen',
    label: 'Nitrogen / Catalyst',
    formulaTag: 'N / CN / :C',
    color: MECHANISM_PALETTE.nitrogen,
    tintBg: 'rgba(12, 130, 98, 0.11)',
  },
  hydrogen: {
    id: 'hydrogen',
    label: 'Tracked H / Workup',
    formulaTag: 'H / D / H₂O',
    color: MECHANISM_PALETTE.hydrogen,
    tintBg: 'rgba(184, 93, 8, 0.11)',
  },
  base: {
    id: 'base',
    label: 'Base / Acid / Δ',
    formulaTag: 'B⊖ / H⁺ / Δ',
    color: MECHANISM_PALETTE.base,
    tintBg: 'rgba(109, 63, 181, 0.10)',
  },
};

const ROLE_EQUIVALENCE: Record<MechanismUnitId, SemanticChemRole> = {
  backbone: 'backbone',
  carbon: 'backbone',
  reactiveSite: 'reactiveSite',
  oxygen: 'reactiveSite',
  leaving: 'reactiveSite',
  reagent: 'reagent',
  nitrogen: 'reagent',
  incoming: 'incoming',
  nucleophile: 'incoming',
  base: 'incoming',
  proton: 'proton',
  hydrogen: 'proton',
  electrons: 'electrons',
};

export interface MechanismUnitOverride {
  id: MechanismUnitId;
  label?: string;
  formulaTag?: string;
}

export type ChargeMark = '-' | '+' | 'd+' | 'd-' | '2-' | 'radical';
export type BondKind = 'single' | 'double' | 'triple' | 'dashed' | 'cleave' | 'wedge' | 'dash';
export type LonePairSide = 'top' | 'bottom' | 'left' | 'right';

export interface LinearSegment {
  text: string;
  unit?: MechanismUnitId;
  charge?: ChargeMark;
  chargePos?: 'top' | 'top-right' | 'bottom';
  lonePair?: LonePairSide;
  /** Marks a stereocenter with a crisp amber * badge above this atom */
  chiralStar?: boolean;
  bondAfter?: BondKind;
  bondUnit?: MechanismUnitId;
  gasUp?: boolean;
  /** Semantic anchor name for curved electron-pushing arrows */
  anchor?: string;
  /** Semantic anchor name on the bond following this segment */
  bondAnchor?: string;
}

export interface GroupLabelSpec {
  text: string;
  unit?: MechanismUnitId;
  charge?: ChargeMark;
  lonePair?: LonePairSide;
  bond?: BondKind;
  bondUnit?: MechanismUnitId;
  anchor?: string;
}

export interface RingSubstituentSpec {
  /** Vertex index: 0 = top (12 o'clock), increasing clockwise */
  vertex: number;
  /** Optional angular offset in degrees around the vertex to separate geminal substituents */
  angleOffsetDeg?: number;
  label: string;
  unit?: MechanismUnitId;
  bond?: BondKind;
  bondUnit?: MechanismUnitId;
  charge?: ChargeMark;
  lonePair?: LonePairSide;
  anchor?: string;
}

export interface SkeletalBondSpec {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind?: BondKind;
  unit?: MechanismUnitId;
  strokeWidth?: number;
  anchor?: string;
}

export interface SkeletalRingCircleSpec {
  cx: number;
  cy: number;
  r: number;
  unit?: MechanismUnitId;
}

export interface SkeletalAtomSpec {
  x: number;
  y: number;
  text: string;
  unit?: MechanismUnitId;
  align?: 'left' | 'center' | 'right';
  halo?: boolean;
  charge?: ChargeMark;
  lonePair?: LonePairSide;
  chiralStar?: boolean;
  fontSize?: number;
  anchor?: string;
}

export type SpeciesNode =
  | {
      kind: 'linear';
      id?: string;
      segments: readonly LinearSegment[];
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
      fontSize?: number;
    }
  | {
      kind: 'carbonyl';
      id?: string;
      left: GroupLabelSpec;
      right: GroupLabelSpec;
      top?: GroupLabelSpec;
      centerText?: string;
      centerCharge?: ChargeMark;
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'tetrahedral';
      id?: string;
      centerText?: string;
      centerUnit?: MechanismUnitId;
      chiralStar?: boolean;
      top?: GroupLabelSpec;
      bottom?: GroupLabelSpec;
      left?: GroupLabelSpec;
      right?: GroupLabelSpec;
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'vCenter';
      id?: string;
      leftR?: string;
      rightR?: string;
      topAtom?: string;
      topUnit?: MechanismUnitId;
      topBond?: BondKind;
      extAtom?: string;
      extUnit?: MechanismUnitId;
      extBond?: BondKind;
      vertexCharge?: ChargeMark;
      topCharge?: ChargeMark;
      extCharge?: ChargeMark;
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'alkene';
      id?: string;
      triple?: boolean;
      leftLabel?: string;
      rightLabel?: string;
      tl?: GroupLabelSpec;
      bl?: GroupLabelSpec;
      tr?: GroupLabelSpec;
      br?: GroupLabelSpec;
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'ring';
      id?: string;
      size: 3 | 4 | 5 | 6;
      aromatic?: boolean;
      doubleEdges?: readonly number[];
      heteroatoms?: Partial<
        Record<
          number,
          { label: string; unit?: MechanismUnitId; charge?: ChargeMark; lonePair?: LonePairSide }
        >
      >;
      substituents?: readonly RingSubstituentSpec[];
      cleaveEdges?: readonly number[];
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'skeletal';
      id?: string;
      /** Bounding width centered around x = 0 */
      width: number;
      /** Bounding height centered around y = 0 (excluding optional subLabel) */
      height: number;
      bonds: readonly SkeletalBondSpec[];
      rings?: readonly SkeletalRingCircleSpec[];
      atoms?: readonly SkeletalAtomSpec[];
      /** Extra non-atom semantic points usable as curvedArrow endpoints */
      anchors?: Readonly<Record<string, { x: number; y: number }>>;
      subLabel?: string;
      subLabelUnit?: MechanismUnitId;
    }
  | {
      kind: 'reagent';
      id?: string;
      text: string;
      unit?: MechanismUnitId;
      charge?: ChargeMark;
      lonePair?: LonePairSide;
      gasUp?: boolean;
      heat?: boolean;
      subLabel?: string;
      anchor?: string;
    }
  | {
      kind: 'plus';
      id?: string;
    }
  | {
      kind: 'arrow';
      id?: string;
      style?: 'forward' | 'equilibrium' | 'no-reaction' | 'dashed';
      top?: string;
      topUnit?: MechanismUnitId;
      topHeat?: boolean;
      bottom?: string;
      bottomUnit?: MechanismUnitId;
      bottomHeat?: boolean;
      width?: number;
    }
  | {
      kind: 'masked';
      id?: string;
      label?: string;
      subLabel?: string;
    }
  | {
      kind: 'badge';
      id?: string;
      title: string;
      subtitle?: string;
      tone?: 'neutral' | 'teal' | 'crimson' | 'violet' | 'amber';
    };

export interface ArrowEndpointRef {
  item: number;
  anchor: string;
  dx?: number;
  dy?: number;
}

export interface CurvedArrowSpec {
  from: ArrowEndpointRef;
  to: ArrowEndpointRef;
  bend?: 'auto' | 'up' | 'down' | number;
  style?: 'full' | 'fishhook';
  label?: string;
  unit?: MechanismUnitId;
}

export interface MechanismRowSpec {
  id: string;
  stepNumber: number;
  title: string;
  items: readonly SpeciesNode[];
  curvedArrows?: readonly CurvedArrowSpec[];
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
}

export interface ReactionSummarySpec {
  items: readonly SpeciesNode[];
  caption?: string;
}

/* ============================================================================
   LEGACY MECHANISM SCENE SPEC (Preserved for Wave 1 transition compatibility)
   ============================================================================ */

export interface MechanismSceneSpec {
  id: string;
  title: string;
  overallReaction?: ReactionSummarySpec;
  units: readonly (MechanismUnitId | MechanismUnitOverride)[];
  rows: readonly MechanismRowSpec[];
  globalNote?: string;
  has3DInspector?: boolean;
}

export interface WorkedExampleVisualSpec extends MechanismSceneSpec {
  revealRowsByStep?: readonly number[];
  maskedHeaderItems?: readonly SpeciesNode[];
}

export type MechanismCanvasVariant = 'lesson' | 'worked-example' | 'mcq-solution';

/* ============================================================================
   5 NEED-BASED SVG VISUAL ARCHETYPES (ChemVisualSpec)
   ============================================================================ */

export interface DipoleIndicatorSpec {
  item: number;
  fromAnchor: string;
  toAnchor: string;
  label?: string;
  tone?: MechanismUnitId;
}

/** Archetype 1: Annotated 1-step transformation, polarity flip, or bond disconnection */
export interface TransformationVisualSpec {
  kind: 'transformation';
  id: string;
  title: string;
  kicker?: string;
  items: readonly SpeciesNode[];
  /** Only genuine atom/bond-to-atom/bond curved arrows (never from arrow text) */
  curvedArrows?: readonly CurvedArrowSpec[];
  /** Optional explicit dipole reversal / polarity vectors above species */
  dipoles?: readonly DipoleIndicatorSpec[];
  /** Optional interactive trace chips — omit for clean chrome-free plates */
  traceLegend?: readonly (MechanismUnitId | MechanismUnitOverride)[];
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
}

/** Archetype 2: Genuine multi-step curved-arrow electron-pushing mechanism */
export interface MechanismVisualSpec {
  kind: 'mechanism';
  id: string;
  title: string;
  kicker?: string;
  overallReaction?: ReactionSummarySpec;
  maskedHeaderItems?: readonly SpeciesNode[];
  revealRowsByStep?: readonly number[];
  rows: readonly MechanismRowSpec[];
  traceLegend?: readonly (MechanismUnitId | MechanismUnitOverride)[];
  globalNote?: string;
  has3DInspector?: boolean;
}

export interface CompareBranchSpec {
  id: string;
  title: string;
  reagentTag?: string;
  verdict: 'favored' | 'blocked' | 'alt';
  verdictLabel: string;
  items: readonly SpeciesNode[];
  curvedArrows?: readonly CurvedArrowSpec[];
  shortNote: string;
}

/** Archetype 3: Split-pathway / side-by-side reagent or site comparator */
export interface CompareVisualSpec {
  kind: 'compare';
  id: string;
  title: string;
  kicker?: string;
  /** Optional shared substrate shown cleanly above the branching paths */
  substrate?: {
    label?: string;
    items: readonly SpeciesNode[];
  };
  branches: readonly CompareBranchSpec[];
  traceLegend?: readonly (MechanismUnitId | MechanismUnitOverride)[];
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
}

export interface RankedRungSpec {
  id: string;
  molecule: SpeciesNode;
  label: string;
  metric?: string;
  /** 0..100 proportional bar length */
  strength: number;
  highlight?: boolean;
  note?: string;
  tone?: SemanticChemRole;
}

export interface MatrixReagentColumn {
  id: string;
  label: string;
  subLabel?: string;
  tone?: SemanticChemRole;
}

export interface MatrixTargetRow {
  id: string;
  molecule: SpeciesNode;
  label: string;
  outcomes: Record<
    string,
    {
      status: 'reacts' | 'partial' | 'inert';
      productLabel: string;
    }
  >;
}

/** Archetype 4: Ranked reactivity/BDE/pKa ladder OR interactive multi-reagent matrix */
export interface LadderVisualSpec {
  kind: 'ladder';
  id: string;
  title: string;
  kicker?: string;
  mode: 'ranked' | 'matrix';
  directionLabel?: string;
  rungs?: readonly RankedRungSpec[];
  exampleStrip?: {
    label?: string;
    items: readonly SpeciesNode[];
  };
  reagents?: readonly MatrixReagentColumn[];
  targets?: readonly MatrixTargetRow[];
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
}

export interface GalleryCardSpec {
  id: string;
  molecule: SpeciesNode;
  name: string;
  /** Number of chiral centers (*) on this structure */
  chiralStars?: number;
  /** e.g. '2 enantiomers', '4 diastereomers', '1 achiral' */
  countBadge: string;
  highlight?: boolean;
  note?: string;
}

export interface GalleryGroupSpec {
  id: string;
  heading: string;
  subtotalLabel: string;
  cards: readonly GalleryCardSpec[];
}

/** Archetype 5: Structural isomer / stereocenter gallery with real skeletal molecules */
export interface GalleryVisualSpec {
  kind: 'gallery';
  id: string;
  title: string;
  kicker?: string;
  groups: readonly GalleryGroupSpec[];
  totalSummary: {
    label: string;
    value: string;
    formula?: string;
  };
  shortCaption: string;
  detailNote?: string;
  trapNote?: string;
}

export type ChemVisualSpec =
  | TransformationVisualSpec
  | MechanismVisualSpec
  | CompareVisualSpec
  | LadderVisualSpec
  | GalleryVisualSpec;

/** Per-beat visual mapping for Concept Lessons (zero Beat-1 spoilers, tailored archetype per beat) */
export interface LessonBeatsVisualSpec {
  id: string;
  /** Visual spec for each beat (index 0 = Beat 1, index 1 = Beat 2, etc.) */
  beats: readonly ChemVisualSpec[];
}

/** Unspoiled progressive Worked Example visual spec (pre-decision + unlocked full visual) */
export interface WorkedExampleVisualStageSpec {
  id: string;
  /** Shown BEFORE the user answers the decision checkpoint (must keep final product masked!) */
  lockedVisual: ChemVisualSpec;
  /** Shown AFTER the user answers the decision checkpoint (full pathway / comparison / mechanism) */
  unlockedVisual: ChemVisualSpec;
}

/* ============================================================================
   LAYOUT & LEGIBILITY CONSTANTS
   ============================================================================ */

export const CAPTION_MAX_CHARS = 210;
export const CANVAS_VIEWBOX_WIDTH = 900;
export const WIDE_CANVAS_WIDTH = 820;
export const COMPACT_CANVAS_WIDTH = 440;
/** Inner CSS width of a ceramic SVG plate inside a 390px iPhone viewport */
export const MOBILE_PLATE_CSS_WIDTH = 348;
/** Minimum acceptable rendered CSS px for primary atom labels on a 390px iPhone */
export const MIN_MOBILE_EFFECTIVE_ATOM_PX = 12.0;

export function normalizeRole(unit: MechanismUnitId | undefined): SemanticChemRole {
  if (!unit) return 'backbone';
  return ROLE_EQUIVALENCE[unit];
}

export function getMechanismUnitColor(
  unit: MechanismUnitId | undefined,
  monochrome = false
): string {
  if (monochrome) return MECHANISM_PALETTE.monochrome;
  if (!unit) return MECHANISM_PALETTE.backbone;
  return MECHANISM_PALETTE[unit];
}

export function getMechanismUnitOpacity(
  unit: MechanismUnitId | readonly MechanismUnitId[] | undefined,
  activeUnit: MechanismUnitId | null
): number {
  if (!activeUnit) return 1;
  const targetRole = normalizeRole(activeUnit);
  if (!unit) return targetRole === 'backbone' ? 1 : 0.18;
  if (typeof unit === 'string') {
    return normalizeRole(unit) === targetRole ? 1 : 0.18;
  }
  return unit.some((u) => normalizeRole(u) === targetRole) ? 1 : 0.18;
}

export function normalizeUnitLegend(
  units: readonly (MechanismUnitId | MechanismUnitOverride)[]
): MechanismUnitMeta[] {
  return units.map((entry) => {
    if (typeof entry === 'string') {
      return MECHANISM_UNIT_META[entry];
    }
    const base = MECHANISM_UNIT_META[entry.id];
    return {
      ...base,
      label: entry.label ?? base.label,
      formulaTag: entry.formulaTag ?? base.formulaTag,
    };
  });
}
