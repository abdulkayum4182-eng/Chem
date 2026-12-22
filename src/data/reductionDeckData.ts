export type AppPage = 1 | 2 | 3;

export type CarbonylSubstrateId = 'aldehyde' | 'ketone';
export type AcylSubstrateId = 'acid-chloride' | 'ester' | 'anhydride';
export type EquivalenceMode = '1eq' | 'excess';
export type NitrogenAcidSubstrateId = 'nitrile' | 'carboxylic-acid' | 'amide' | 'worked-example';
export type HydrideFilterId =
  | 'all'
  | 'aldehyde-ketone'
  | 'acid-halide'
  | 'ester'
  | 'carboxylic-acid'
  | 'amide-nitrile';

export const DECK_PALETTE = {
  carbon: '#243B63', // Indigo-slate: substrate R—C skeleton
  oxygen: '#C63646', // Crimson: =O, —OH, and leaving groups (—Cl, —OR, —OCOR)
  nucleophile: '#6D3FB5', // Violet: incoming Rδ- / H- nucleophiles & metals
  nitrogen: '#0C8262', // Emerald: N, C≡N, NH2, imines, amines
  hydrogen: '#B85D08', // Amber: tracked H atoms & aqueous H2O workup
  electrons: '#0280C2', // Cerulean: curved arrows & formal charges
  arrow: '#B83988', // Signature reaction arrow
  inkPrimary: '#1E2D45',
  inkMuted: '#53647D',
} as const;

export interface GrignardRecapRow {
  substrate: string;
  formula: string;
  product: string;
  mechanism: string;
  note: string;
}

export const GRIGNARD_RECAP_ROWS: readonly GrignardRecapRow[] = [
  {
    substrate: 'Formaldehyde',
    formula: 'H—CHO',
    product: '1° Alcohol',
    mechanism: 'Nu⁻ Addition',
    note: 'Single addition followed by H₂O workup yields R—CH₂—OH.',
  },
  {
    substrate: 'Other Aldehydes',
    formula: 'R—CHO',
    product: '2° Alcohol',
    mechanism: 'Nu⁻ Addition',
    note: '1 eq or excess gives the same 2° alcohol after hydrolysis.',
  },
  {
    substrate: 'Ketone',
    formula: 'R₂C=O',
    product: '3° Alcohol',
    mechanism: 'Nu⁻ Addition',
    note: 'Adds one R group to the carbonyl carbon; stops at alkoxide.',
  },
  {
    substrate: 'Acid Chloride / Ester',
    formula: 'R—COCl / R—COOR′',
    product: 'Ketone (1 eq) → 3° Alcohol (excess)',
    mechanism: 'SₙAE → Nu⁻ Addition',
    note: 'Leaving group departs first; excess RMgX adds a second time.',
  },
  {
    substrate: 'Acid Anhydride',
    formula: '(RCO)₂O',
    product: '3° Alcohol + RCOOH',
    mechanism: 'SₙAE → Nu⁻ Addition',
    note: 'Consumes 2 mol Rᵟ⁻; departing RCOO⁻ resists further Grignard attack.',
  },
  {
    substrate: 'Nitrile',
    formula: 'R—C≡N',
    product: 'Ketone',
    mechanism: 'Nu⁻ Addition',
    note: 'Stops at imine anion (R₂C=N⊖); H₂O hydrolysis gives ketone.',
  },
  {
    substrate: 'Carboxylic Acid / Amide',
    formula: 'R—COOH / R—CONH₂',
    product: 'R—H + Salt (No C–C bond)',
    mechanism: 'Acid–Base',
    note: 'Acidic proton quenches RMgX immediately before carbonyl attack.',
  },
] as const;

export interface ElectronegativityItem {
  symbol: string;
  value: number;
  reagent: string;
  tier: 'carbon' | 'hard' | 'soft';
}

export const ORGANOMETALLIC_EN_SCALE: readonly ElectronegativityItem[] = [
  { symbol: 'C', value: 2.5, reagent: 'Carbon reference', tier: 'carbon' },
  { symbol: 'Na', value: 0.9, reagent: 'RNa', tier: 'hard' },
  { symbol: 'Li', value: 1.0, reagent: 'RLi', tier: 'hard' },
  { symbol: 'Mg', value: 1.3, reagent: 'RMgX', tier: 'hard' },
  { symbol: 'Cu', value: 2.0, reagent: 'R₂CuLi (Gilman)', tier: 'soft' },
  { symbol: 'Zn', value: 2.2, reagent: 'R₂Zn', tier: 'soft' },
  { symbol: 'Hg', value: 2.3, reagent: 'R₂Cd / R₂Hg', tier: 'soft' },
] as const;

export interface OrganometallicPrepItem {
  id: number;
  category: 'direct' | 'transmetallation';
  reactants: string;
  conditions?: string;
  products: string;
  label?: string;
}

export const ORGANOMETALLIC_PREPS: readonly OrganometallicPrepItem[] = [
  {
    id: 1,
    category: 'direct',
    reactants: 'R—X + Mg',
    conditions: 'dry Et₂O',
    products: 'Rᵟ⁻—Mg⁺X',
    label: 'Grignard reagent',
  },
  {
    id: 2,
    category: 'direct',
    reactants: 'R—X + 2 Li',
    conditions: 'inert solvent',
    products: 'R⊖Li⊕ + LiX',
    label: 'Organolithium',
  },
  {
    id: 3,
    category: 'transmetallation',
    reactants: '2 RLi + CuX',
    products: 'R₂CuLi + LiX',
    label: 'Gilman reagent',
  },
  {
    id: 4,
    category: 'transmetallation',
    reactants: '2 RMgX + CdCl₂',
    products: 'R₂Cd + 2 MgXCl',
    label: 'Dialkylcadmium',
  },
  {
    id: 5,
    category: 'transmetallation',
    reactants: 'RMgX + CuX',
    products: 'R—Cu + MgX₂',
    label: 'Organocopper',
  },
] as const;

export interface HydrideAgentSpec {
  id: 'lah' | 'sbh' | 'b2h6' | 'dibal';
  name: string;
  shortName: string;
  formula: string;
  solvent: string;
  character: 'Nucleophilic' | 'Electrophilic';
  selectivity: string;
  scopeSummary: string;
  specialNote: string;
  reduces: Record<Exclude<HydrideFilterId, 'all'>, string>;
}

export const HYDRIDE_AGENTS: readonly HydrideAgentSpec[] = [
  {
    id: 'lah',
    name: 'Lithium Aluminum Hydride',
    shortName: 'LiAlH₄ (LAH)',
    formula: 'Li⁺ [AlH₄]⁻',
    solvent: 'Polar aprotic (THF / Et₂O)',
    character: 'Nucleophilic',
    selectivity: 'Non-selective (strong)',
    scopeSummary: 'Reduces all polar C=O groups to alcohols and N-groups to amines.',
    specialNote: 'Reacts violently with protic solvents; always add H₂O in a separate workup step.',
    reduces: {
      'aldehyde-ketone': '1° / 2° Alcohol',
      'acid-halide': '1° Alcohol',
      ester: '1° Alcohol (×2)',
      'carboxylic-acid': '1° Alcohol',
      'amide-nitrile': '1° Amine',
    },
  },
  {
    id: 'sbh',
    name: 'Sodium Borohydride',
    shortName: 'NaBH₄ (SBH)',
    formula: 'Na⁺ [BH₄]⁻',
    solvent: 'Polar protic (MeOH / EtOH)',
    character: 'Nucleophilic',
    selectivity: 'Mild & chemoselective',
    scopeSummary: 'Reduces acid halides, aldehydes, ketones, and 1°/2° imines only.',
    specialNote: 'Stronger LiBH₄ (LBH) extends this scope to esters as well.',
    reduces: {
      'aldehyde-ketone': '1° / 2° Alcohol',
      'acid-halide': '1° Alcohol',
      ester: 'No reaction (use LiBH₄)',
      'carboxylic-acid': 'No reaction',
      'amide-nitrile': 'Imines only (no amide/nitrile)',
    },
  },
  {
    id: 'b2h6',
    name: 'Diborane in THF',
    shortName: 'B₂H₆ (BH₃·THF)',
    formula: 'H₂B(μ-H)₂BH₂',
    solvent: 'Polar aprotic (THF)',
    character: 'Electrophilic',
    selectivity: 'Chemoselective (electron-rich first)',
    scopeSummary: 'Reduces carboxylic acids, alkenes, amides, and nitriles; spares acid halides.',
    specialNote: 'Reactivity order: R—COOH > Alkene > Ketone / Nitrile; ideal when preserving R—COCl.',
    reduces: {
      'aldehyde-ketone': '1° / 2° Alcohol',
      'acid-halide': 'No reaction (spared)',
      ester: 'Slow → 1° Alcohol',
      'carboxylic-acid': '1° Alcohol (fastest)',
      'amide-nitrile': '1° Amine',
    },
  },
  {
    id: 'dibal',
    name: 'Diisobutylaluminum Hydride',
    shortName: 'DIBAL-H',
    formula: 'AlH(i-Bu)₂',
    solvent: 'Non-polar (Toluene / Hexane)',
    character: 'Electrophilic',
    selectivity: 'Single H⁻ transfer at −78 °C',
    scopeSummary: 'Stops cleanly at aldehydes from esters and nitriles at low temperature.',
    specialNote: 'Reactivity: R—COOR′ > R—COOH; cold temperature prevents over-reduction.',
    reduces: {
      'aldehyde-ketone': '1° / 2° Alcohol',
      'acid-halide': 'Aldehyde (−78 °C)',
      ester: 'Aldehyde (−78 °C)',
      'carboxylic-acid': 'Aldehyde / Alcohol',
      'amide-nitrile': 'Aldehyde (from R—CN)',
    },
  },
] as const;

export const HYDRIDE_FILTER_OPTIONS: readonly {
  id: HydrideFilterId;
  label: string;
}[] = [
  { id: 'all', label: 'All Groups' },
  { id: 'aldehyde-ketone', label: 'Aldehyde / Ketone' },
  { id: 'acid-halide', label: 'Acid Halide' },
  { id: 'ester', label: 'Ester' },
  { id: 'carboxylic-acid', label: 'Carboxylic Acid' },
  { id: 'amide-nitrile', label: 'Amide / Nitrile' },
] as const;

export const SCHLENK_EQUILIBRIUM_TEXT = '2 RMgX ⇌ R₂Mg + MgX₂ ⇌ Dimer';

export function parsePageParam(search: string): AppPage {
  const params = new URLSearchParams(search);
  const page = params.get('page');
  if (page === '3' || page === 'oxidation') {
    return 3;
  }
  if (page === '2' || page === 'wolff-kishner' || params.get('inspect3d') === '1') {
    return 2;
  }
  return 1;
}

export function getNextPage(current: AppPage): AppPage {
  if (current === 1) return 2;
  if (current === 2) return 3;
  return 3;
}

export function getPrevPage(current: AppPage): AppPage {
  if (current === 3) return 2;
  if (current === 2) return 1;
  return 1;
}
