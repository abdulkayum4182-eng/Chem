/**
 * 100% Client-Side Context-Aware Chemistry Lens Engine
 * - <1 ms deterministic two-signal classifier (Query Shape × Study Zone)
 * - Built-in JEE Organic Chemistry Micro-Atlas (50+ compounds, reagents, intermediates, traps)
 * - Real canonical SMILES strings for live 2D skeletal rendering via smiles-drawer
 * - Free public PubChem PUG-REST & Wikipedia REST API async fallback (zero API keys, zero server saving)
 * - Strict Spoiler-Free Hint Mode in unanswered questions & locked guided examples
 * - Browser-only localStorage cache with dedicated Clear Saved Explanations support
 */

import {
  safeGetItem,
  safeRemoveItem,
  safeSetItem,
  sanitizeRecord,
  STUDY_STORAGE_KEYS,
} from '../utils/storageEngine';
import {
  inferSelectionScope,
  type SelectionScope,
} from '../utils/textSelectionScopes';
import { ALL_QUESTIONS, COURSE_UNITS } from './courseGraph';
import { TEACH_LESSONS } from './teachLessonsData';
import { LESSON_WORKED_EXAMPLES } from './workedExamplesLessons';

export type StudyZone =
  | 'theory'
  | 'example-locked'
  | 'example-open'
  | 'question-locked'
  | 'solution';

export type QueryKind = 'molecule' | 'reagent' | 'concept' | 'sentence';
export type ExplainLens = 'default' | 'mechanism' | 'compare' | 'trap';

export interface ExplainVisualRef {
  kind: 'lesson-beat' | 'worked-example' | 'mcq';
  key: string;
  beatIndex?: number;
  label?: string;
}

export interface SelectionClassification {
  normalizedText: string;
  queryKind: QueryKind;
  isSpoilerLocked: boolean;
  cacheKey: string;
  matchedAtlasKeys: string[];
}

export interface StructuredExplainBlock {
  quickSummary: string;
  keyRule: string;
  pathwaySteps: string[];
  comparisonRows: Array<{ label: string; detail: string }>;
  watchOut: string;
}

export interface StructuredHintLayers {
  focusCue: string;
  principleCue: string;
  safeguardCue: string;
}

export interface ChemistryLensResult {
  cacheKey: string;
  queryText: string;
  zone: StudyZone;
  queryKind: QueryKind;
  selectionScope?: SelectionScope;
  lens: ExplainLens;
  isHintMode: boolean;
  headline: string;
  coreMeaning: string;
  mechanismChain?: string;
  jeeWatchOut?: string;
  compareNote?: string;
  socraticNudge?: string;
  secondNudge?: string;
  structured?: StructuredExplainBlock;
  hintLayers?: StructuredHintLayers;
  detectedEntities?: string[];
  lessonConnections?: Array<{ lessonLabel: string; snippet: string }>;
  visualRef?: ExplainVisualRef;
  smiles?: string;
  formula?: string;
  pka?: string;
  sourceLabel:
    | 'Built-in Atlas'
    | 'Curriculum Index'
    | 'Hint Lens'
    | 'PubChem Live'
    | 'Wikipedia + Atlas'
    | 'Saved Cache';
  fromCache?: boolean;
  needsAsyncHydration?: boolean;
  savedAt: number;
}

interface AtlasEntry {
  id: string;
  aliases: string[];
  kind: 'molecule' | 'reagent' | 'concept';
  headline: string;
  coreMeaning: string;
  hintMeaning: string;
  mechanismChain: string;
  jeeWatchOut?: string;
  compareNote?: string;
  socraticNudge: string;
  smiles?: string;
  formula?: string;
  pka?: string;
}

const CHEMISTRY_ATLAS: readonly AtlasEntry[] = [
  /* ===== UNIT 7: REIMER–TIEMANN, RING EXPANSION & KOLBE ===== */
  {
    id: 'salicylaldehyde',
    aliases: ['salicylaldehyde', '2-hydroxybenzaldehyde', 'o-hydroxybenzaldehyde', 'ortho-hydroxybenzaldehyde'],
    kind: 'molecule',
    headline: 'Salicylaldehyde (2-Hydroxybenzaldehyde)',
    coreMeaning: 'Major ortho-formylation product of phenol in the Reimer–Tiemann reaction (CHCl₃ / aq. NaOH, then H₃O⁺). Intramolecular H-bonding between —OH and —CHO stabilizes the ortho isomer and makes it steam-volatile.',
    hintMeaning: 'An ortho-substituted phenolic aldehyde stabilized by intramolecular H-bonding.',
    mechanismChain: 'Phenoxide + :CCl₂ → ortho-CCl₂⁻ adduct → aq. NaOH hydrolysis → H₃O⁺ → o-HO—C₆H₄—CHO',
    jeeWatchOut: 'Steam-distillable because of intramolecular H-bonding (unlike para-hydroxybenzaldehyde, which forms intermolecular H-bonds).',
    compareNote: 'Switch CHCl₃ to CCl₄/NaOH and the same ortho position becomes salicylic acid (—COOH) instead of —CHO.',
    socraticNudge: 'Check which carbon of phenoxide sits right next to the chelating O⁻ group.',
    smiles: 'Oc1ccccc1C=O',
    formula: 'C₇H₆O₂',
    pka: 'pKa ≈ 8.4',
  },
  {
    id: 'salicylic-acid',
    aliases: ['salicylic acid', '2-hydroxybenzoic acid', 'o-hydroxybenzoic acid'],
    kind: 'molecule',
    headline: 'Salicylic Acid (2-Hydroxybenzoic Acid)',
    coreMeaning: 'Formed via Kolbe–Schmitt carboxylation (PhONa + CO₂ at 400 K, 4–7 atm) or Reimer–Tiemann carboxylation (phenol + CCl₄ / aq. NaOH). Strong ortho H-bonding makes it much more acidic than benzoic acid.',
    hintMeaning: 'An ortho-hydroxy aromatic carboxylic acid that gives brisk CO₂ effervescence with NaHCO₃ AND violet color with neutral FeCl₃.',
    mechanismChain: 'PhONa + CO₂ (400 K) → Na⁺-chelated ortho transition state → H⁺ → 2-hydroxybenzoic acid',
    jeeWatchOut: 'Salicylic acid reacts with aq. NaHCO₃ (because —COOH is stronger than H₂CO₃) AND gives violet color with neutral FeCl₃ (free phenolic —OH).',
    compareNote: 'With Ac₂O/H⁺ it acetylates at —OH → Aspirin; with MeOH/H⁺ it esterifies at —COOH → Oil of Wintergreen.',
    socraticNudge: 'Compare the two functional groups present: which one reacts with Ac₂O vs. MeOH/H⁺?',
    smiles: 'Oc1ccccc1C(=O)O',
    formula: 'C₇H₆O₃',
    pka: 'pKa ≈ 2.97',
  },
  {
    id: 'aspirin',
    aliases: ['aspirin', 'acetylsalicylic acid', '2-acetoxybenzoic acid'],
    kind: 'molecule',
    headline: 'Aspirin (Acetylsalicylic Acid)',
    coreMeaning: 'Synthesized by O-acetylation of salicylic acid’s phenolic —OH using acetic anhydride (Ac₂O / H⁺). Because the phenolic —OH is converted to an ester (—OAc), aspirin fails the neutral FeCl₃ violet test while still dissolving in aq. NaHCO₃.',
    hintMeaning: 'The O-acetylated derivative of salicylic acid where the phenolic —OH is masked as —OCOCH₃.',
    mechanismChain: 'Salicylic acid (phenolic —OH) + Ac₂O / H⁺ → —OCOCH₃ + CH₃COOH',
    jeeWatchOut: 'Diagnostic JEE trap: Aspirin gives CO₂ with NaHCO₃ (free —COOH) but NO violet color with neutral FeCl₃ (no free phenolic —OH).',
    compareNote: 'Unlike Oil of Wintergreen (methyl salicylate), which keeps the phenolic —OH free (FeCl₃ positive, NaHCO₃ negative).',
    socraticNudge: 'Ask which functional group remains free after Ac₂O acetylation: —OH or —COOH?',
    smiles: 'CC(=O)Oc1ccccc1C(=O)O',
    formula: 'C₉H₈O₄',
    pka: 'pKa ≈ 3.5',
  },
  {
    id: 'methyl-salicylate',
    aliases: ['oil of wintergreen', 'methyl salicylate', 'methyl 2-hydroxybenzoate'],
    kind: 'molecule',
    headline: 'Methyl Salicylate (Oil of Wintergreen)',
    coreMeaning: 'Formed by Fischer esterification of salicylic acid’s —COOH group with CH₃OH / conc. H₂SO₄. Its phenolic —OH stays untouched, so it gives a violet FeCl₃ test but does NOT release CO₂ with aq. NaHCO₃.',
    hintMeaning: 'The methyl ester formed when salicylic acid reacts with methanol and acid catalyst.',
    mechanismChain: 'Salicylic acid (—COOH) + MeOH / H⁺ → o-HO—C₆H₄—COOCH₃ + H₂O',
    jeeWatchOut: 'Opposite test profile from Aspirin: Oil of Wintergreen is FeCl₃ (+) and NaHCO₃ (−).',
    compareNote: 'Salol (phenyl salicylate) is formed similarly using PhOH + POCl₃.',
    socraticNudge: 'Check whether MeOH/H⁺ modifies the —COOH group or the phenolic —OH group.',
    smiles: 'COC(=O)c1ccccc1O',
    formula: 'C₈H₈O₃',
    pka: 'pKa ≈ 9.8',
  },
  {
    id: 'dichlorocarbene',
    aliases: [':ccl2', 'ccl2', 'singlet :ccl2', 'dichlorocarbene', 'carbene', 'chcl3 / naoh', 'chcl3/naoh', 'chcl3 + naoh', 'chcl3 / base'],
    kind: 'reagent',
    headline: 'Singlet Dichlorocarbene (:CCl₂)',
    coreMeaning: 'Generated by α-elimination of HCl from CHCl₃ + strong base (OH⁻ → CCl₃⁻ → :CCl₂ + Cl⁻). It is an electrically neutral 6-electron electrophile with a paired sp² lone pair and an empty 2p orbital.',
    hintMeaning: 'A neutral 6-electron electrophile generated via α-elimination of HCl from chloroform in strong base.',
    mechanismChain: 'CHCl₃ + OH⁻ ⇌ CCl₃⁻ + H₂O → (RDS, −Cl⁻) → singlet :CCl₂ (6 e⁻, vacant 2p)',
    jeeWatchOut: 'Because :CCl₂ is a SINGLET carbene, cyclopropanation across alkenes is 100% stereospecific (syn addition: cis-alkene → cis-cyclopropane).',
    compareNote: 'CCl₄ + NaOH cannot form :CCl₂ (no α-H), so it forms a trichloromethyl adduct that hydrolyzes to —COOH instead of —CHO.',
    socraticNudge: 'Count the valence electrons on :CCl₂ — is it acting as an electrophile or a nucleophile?',
    smiles: 'Cl[C]Cl',
    formula: 'CCl₂',
  },
  {
    id: 'ccl4-naoh',
    aliases: ['ccl4 / naoh', 'ccl4/naoh', 'ccl4 + naoh', 'ccl4'],
    kind: 'reagent',
    headline: 'Reimer–Tiemann Carboxylation (CCl₄ / NaOH)',
    coreMeaning: 'Replaces CHCl₃ with CCl₄ in hot aq. NaOH on phenol. The ortho carbon gains a —CCl₃ unit, whose exhaustive basic hydrolysis followed by acidification yields salicylic acid (—COOH) instead of salicylaldehyde.',
    hintMeaning: 'Reagent pair that introduces a trichloromethyl intermediate which hydrolyzes completely to a carboxyl group.',
    mechanismChain: 'Phenoxide + CCl₄ / NaOH → ortho-CCl₃ → OH⁻ hydrolysis → H₃O⁺ → ortho-COOH',
    jeeWatchOut: 'Three chlorines on the benzylic carbon hydrolyze to —C(OH)₃ → —COOH, whereas two chlorines (from CHCl₃) hydrolyze to —CH(OH)₂ → —CHO.',
    compareNote: 'CHCl₃/NaOH → —CHO (salicylaldehyde); CCl₄/NaOH → —COOH (salicylic acid).',
    socraticNudge: 'How many geminal —OH groups replace the chlorines upon hydrolysis of —CCl₃ vs. —CHCl₂?',
    smiles: 'ClC(Cl)(Cl)Cl',
    formula: 'CCl₄',
  },
  {
    id: 'p-cresol',
    aliases: ['p-cresol', 'para-cresol', '4-methylphenol', 'cyclohexadienone', 'unhydrolyzed'],
    kind: 'molecule',
    headline: 'p-Cresol & Blocked-C4 Cyclohexadienone Trap',
    coreMeaning: 'When p-cresol (4-methylphenol) undergoes Reimer–Tiemann, :CCl₂ attacks both ortho C2 (normal salicylaldehyde derivative) AND para C4. Because C4 already carries a —CH₃ (no H to lose for rearomatization), it stops as an isolable 4-methyl-4-(dichloromethyl)cyclohexa-2,5-dienone with the —CHCl₂ group UNHYDROLYZED!',
    hintMeaning: 'A para-substituted phenol whose C4 carbon carries a methyl group and therefore lacks an H atom for rearomatization.',
    mechanismChain: 'p-Cresol anion + :CCl₂ at C4 → 4-Me,4-CHCl₂ cyclohexadienone (no H on C4 → cannot rearomatize or hydrolyze!)',
    jeeWatchOut: 'Famous JEE Advanced trap: In the abnormal dienone product, the —CHCl₂ group is NOT hydrolyzed to —CHO because there is no phenoxide O⁻ resonance to expel Cl⁻!',
    compareNote: 'Contrast with 2,6-dimethylphenol (both ortho blocked, para OPEN with an H) → cleanly rearomatizes to the para-hydroxybenzaldehyde!',
    socraticNudge: 'Check whether the attacked ring carbon still has a hydrogen atom to lose for rearomatization.',
    smiles: 'Cc1ccc(O)cc1',
    formula: 'C₇H₈O',
    pka: 'pKa ≈ 10.3',
  },
  {
    id: '26-dimethylphenol',
    aliases: ['2,6-dimethylphenol', '2,6-xylenol'],
    kind: 'molecule',
    headline: '2,6-Dimethylphenol (Para-Selective RT)',
    coreMeaning: 'Because both ortho positions (C2 and C6) are occupied by —CH₃ groups, :CCl₂ cleanly attacks the open para C4 position (which still has a proton), rearomatizing and hydrolyzing to 4-hydroxy-3,5-dimethylbenzaldehyde.',
    hintMeaning: 'A phenol where both ortho positions are blocked, leaving only the para carbon open with an available H.',
    mechanismChain: '2,6-Dimethylphenoxide + :CCl₂ → para attack at C4 → rearomatize + hydrolyze → para-CHO',
    jeeWatchOut: 'Unlike p-cresol at C4, C4 here has a hydrogen atom, so rearomatization and hydrolysis proceed all the way to —CHO.',
    socraticNudge: 'Which activated positions of phenoxide (ortho or para) remain unblocked here?',
    smiles: 'Cc1cccc(C)c1O',
    formula: 'C₈H₁₀O',
    pka: 'pKa ≈ 10.6',
  },
  {
    id: 'beta-naphthol',
    aliases: ['β-naphthol', 'beta-naphthol', '2-naphthol'],
    kind: 'molecule',
    headline: 'β-Naphthol (C1 Exclusive Electrophilic Attack)',
    coreMeaning: 'In β-naphthol (2-naphthol), Reimer–Tiemann formylation occurs exclusively at C1 (giving 2-hydroxy-1-naphthaldehyde), never at C3. Attack at C1 keeps the adjacent benzene ring’s full 6π aromaticity intact in the Wheland intermediate.',
    hintMeaning: 'A bicyclic naphthol where electrophilic attack at C1 preserves the fused benzene ring’s aromaticity, whereas C3 attack destroys it.',
    mechanismChain: 'β-Naphthoxide + :CCl₂ → C1 attack (retains fused benzene sextet!) → 2-hydroxy-1-naphthaldehyde',
    jeeWatchOut: 'Always pick C1 over C3 on β-naphthol for Reimer–Tiemann, diazo coupling, and nitration!',
    socraticNudge: 'Compare the resonance structures of C1 vs. C3 attack: which keeps the second aromatic ring intact?',
    smiles: 'Oc1ccc2ccccc2c1',
    formula: 'C₁₀H₈O',
    pka: 'pKa ≈ 9.5',
  },
  {
    id: 'pyrrole',
    aliases: ['pyrrole', 'pyrrolide'],
    kind: 'molecule',
    headline: 'Pyrrole (5-Membered Aromatic Heterocycle)',
    coreMeaning: 'Electron-rich 6π aromatic heterocycle (N lone pair delocalized into the ring). With CHCl₃ + strong base, it undergoes BOTH normal C2-formylation (pyrrole-2-carbaldehyde) AND abnormal ring expansion via a [3.1.0] :CCl₂ adduct into 3-chloropyridine.',
    hintMeaning: 'An electron-rich 5-membered N-heterocycle that can undergo cyclopropanation at C2=C3 with :CCl₂.',
    mechanismChain: 'Pyrrole + :CCl₂ (on C2=C3) → [3.1.0] bicyclic adduct → unzip C2—C3 + lose HCl → 3-chloropyridine',
    jeeWatchOut: 'In the abnormal expansion, the carbene carbon inserts BETWEEN C2 and C3, locking the surviving Cl strictly at C3 (meta to N)!',
    compareNote: 'Stronger/less-polar base (KOtBu / dry conditions) favors ring expansion (3-chloropyridine); aq. NaOH gives a mix with pyrrole-2-carbaldehyde.',
    socraticNudge: 'Trace where the inserted :CCl₂ carbon sits relative to N when the C2—C3 bond breaks open.',
    smiles: 'c1cc[nH]c1',
    formula: 'C₄H₅N',
    pka: 'pKa ≈ 17.5',
  },
  {
    id: '3-chloropyridine',
    aliases: ['3-chloropyridine', '3-chloroquinoline', 'ring expansion', 'abnormal ring expansion', '[3.1.0] adduct', 'bicyclic'],
    kind: 'molecule',
    headline: '3-Chloropyridine (Abnormal RT Ring Expansion)',
    coreMeaning: 'Formed when singlet :CCl₂ adds across the C2=C3 double bond of pyrrole to give a strained bicyclo[3.1.0] cyclopropane. The N lone pair pushes open the internal C2—C3 bond while expelling Cl⁻, expanding the 5-ring into a 6-ring with Cl locked strictly at C3.',
    hintMeaning: 'The 6-membered aromatic product of carbene insertion between C2 and C3 of a 5-membered ring.',
    mechanismChain: '5-ring (C2=C3) + :CCl₂ → [3.1.0] adduct → ring-opening + −Cl⁻ → 6-ring with Cl at C3',
    jeeWatchOut: 'Same exact atom-map works for Indole → 3-Chloroquinoline and Cyclopentadiene → Chlorobenzene!',
    compareNote: 'Indole (fused pyrrole) expands identically into 3-chloroquinoline.',
    socraticNudge: 'Number the expanded 6-membered ring starting from N = 1: which position did the :CCl₂ carbon insert into?',
    smiles: 'Clc1cccnc1',
    formula: 'C₅H₄ClN',
  },
  {
    id: 'indole',
    aliases: ['indole'],
    kind: 'molecule',
    headline: 'Indole (Benzopyrrole Ring Expansion)',
    coreMeaning: 'Indole’s 5-membered pyrrole ring reacts with CHCl₃ / strong base via :CCl₂ addition across its C2=C3 double bond. Unzipping the bicyclic cyclopropane with loss of HCl expands it cleanly into 3-chloroquinoline (plus indole-3-carbaldehyde as the normal RT product).',
    hintMeaning: 'A benzene-fused pyrrole whose C2=C3 bond adds :CCl₂ and expands into a 6,6-bicyclic aromatic ring.',
    mechanismChain: 'Indole (C2=C3) + :CCl₂ → [3.1.0] adduct → unzip + −HCl → 3-chloroquinoline',
    jeeWatchOut: 'Chlorine lands strictly at C3 of quinoline — never C2 or C4.',
    socraticNudge: 'Apply the exact same C2=C3 insertion rule as pyrrole to the fused 5-membered ring.',
    smiles: 'c1ccc2[nH]ccc2c1',
    formula: 'C₈H₇N',
    pka: 'pKa ≈ 16.2',
  },
  {
    id: 'cyclopentadiene',
    aliases: ['cyclopentadiene', 'chlorobenzene'],
    kind: 'molecule',
    headline: 'Cyclopentadiene → Chlorobenzene Expansion',
    coreMeaning: 'Cyclopentadiene (unusually acidic, pKa ≈ 16 because its anion is 6π aromatic) reacts with CHCl₃ / strong base via :CCl₂ cyclopropanation followed by ring-opening and HCl loss, yielding aromatic chlorobenzene.',
    hintMeaning: 'A 5-membered diene whose aromatic anion undergoes carbene ring expansion into a 6-membered aryl chloride.',
    mechanismChain: 'Cyclopentadienide + :CCl₂ → bicyclic adduct → ring unzip + −Cl⁻ → chlorobenzene',
    jeeWatchOut: 'Driving force is gaining full 36 kcal/mol benzene aromaticity while relieving cyclopropane strain.',
    socraticNudge: 'What 6-membered aromatic ring forms when a 5-carbon ring gains one C—Cl carbon?',
    smiles: 'C1=CCC=C1',
    formula: 'C₅H₆',
    pka: 'pKa ≈ 16.0',
  },
  {
    id: 'kolbe',
    aliases: ['kolbe', 'kolbe–schmitt', 'kolbe-schmitt', 'phona', 'phok', 'ortho-chelation', 'chelation', '400 k', '200 °c'],
    kind: 'concept',
    headline: 'Kolbe–Schmitt Carboxylation & Counter-Ion Control',
    coreMeaning: 'Heating sodium phenoxide (PhONa) with CO₂ at 400 K (4–7 atm) gives ortho-salicylic acid because the small Na⁺ ion chelates both phenoxide O⁻ and incoming CO₂. Switching to larger K⁺ (PhOK) at higher temperature (~200 °C) breaks tight ortho chelation and favors the thermodynamically less-hindered para-hydroxybenzoic acid.',
    hintMeaning: 'Electrophilic carboxylation of phenoxide with CO₂ where counter-ion size (Na⁺ vs. K⁺) and temperature control ortho vs. para selectivity.',
    mechanismChain: 'Small Na⁺ (400 K) → tight 6-ring ortho chelation → Salicylic acid | Large K⁺ (200 °C) → steric relief → para-HO—C₆H₄—COOH',
    jeeWatchOut: 'JEE classic contrast: PhONa + CO₂ (125–140 °C) → ortho major; PhOK + CO₂ (200 °C) → para major!',
    compareNote: 'Phenol itself is too weakly nucleophilic for weak electrophile CO₂ — converting it to phenoxide (ArO⁻) boosts ring electron density dramatically.',
    socraticNudge: 'Check the metal counter-ion (Na⁺ vs. K⁺) and temperature: does tight ortho chelation hold or break?',
  },
  {
    id: 'phenol',
    aliases: ['phenol', 'phenoxide', 'aro-', 'phoh', 'fecl3', 'neutral fecl3'],
    kind: 'molecule',
    headline: 'Phenol & Phenoxide Ion (ArO⁻)',
    coreMeaning: 'Resonance delocalization of the oxygen lone pair into the benzene ring makes phenol ~10⁶× more acidic than ethanol (pKa ≈ 10) and strongly ortho/para-directing. Converting phenol to phenoxide (ArO⁻) super-activates the ring so even weak electrophiles like :CCl₂ and CO₂ attack rapidly.',
    hintMeaning: 'An aromatic alcohol whose conjugate base (phenoxide) is resonance-stabilized and strongly ortho/para-activating.',
    mechanismChain: 'PhOH + NaOH → PhO⁻ (strong +M donor) → high δ⁻ at ortho & para carbons',
    jeeWatchOut: 'Neutral FeCl₃ gives a characteristic violet/purple complex with free phenolic —OH (and enols), whereas aq. NaHCO₃ does NOT react with simple phenol (pKa 10 > H₂CO₃ 6.4).',
    compareNote: 'Picric acid (2,4,6-trinitrophenol, pKa ≈ 0.4) IS strong enough to liberate CO₂ from NaHCO₃.',
    socraticNudge: 'Remember pKa order: —COOH (~3–5) < H₂CO₃ (~6.4) < Phenol (~10) < ROH (~16).',
    smiles: 'Oc1ccccc1',
    formula: 'C₆H₆O',
    pka: 'pKa ≈ 10.0',
  },

  /* ===== UNITS 1–2: GRIGNARD REAGENTS ===== */
  {
    id: 'grignard',
    aliases: ['grignard', 'rmgx', 'ch3mgbr', 'phmgbr', 'rmgbr', 'active hydrogen', 'acid-base'],
    kind: 'reagent',
    headline: 'Grignard Reagent (R—MgX)',
    coreMeaning: 'Strongly polarized organometallic carbon nucleophile (Rδ⁻—MgXδ⁺) AND a ferocious Brønsted base (pKa of R—H ≈ 45–50). If ANY acidic proton (—OH, —NH, —SH, —COOH, terminal ≡C—H) is present, acid–base protonation ALWAYS outruns carbonyl addition!',
    hintMeaning: 'Acts as both a strong R⁻ nucleophile and an ultra-strong base that reacts instantaneously with acidic protons before adding to carbonyls.',
    mechanismChain: 'Priority 1: Acidic H (—OH/—COOH/≡CH) → R—H alkane | Priority 2: Aldehyde/Ketone → 2°/3° Alcohol | Priority 3: Ester/Acyl Cl (2 eq) → 3° Alcohol',
    jeeWatchOut: 'Always count equivalents! An ester or acid chloride consumes 2 eq of RMgX (first SₙAE → ketone, then addition → 3° alcohol). With an unprotected —OH, the 1st equivalent is wasted quenching —OH!',
    compareNote: 'Gilman reagent (R₂CuLi) stops cleanly at ketones from acid chlorides and does 1,4-conjugate addition on α,β-unsaturated carbonyls.',
    socraticNudge: 'Before attacking any C=O, scan the entire molecule for an acidic proton (—OH, —NH, —COOH, ≡C—H).',
    smiles: 'C[Mg]Br',
    formula: 'RMgX',
    pka: 'Conj. acid pKa ≈ 50',
  },
  {
    id: 'epoxide',
    aliases: ['epoxide', 'oxirane', 'ethylene oxide', 'strained ring'],
    kind: 'molecule',
    headline: 'Epoxide Ring Opening (2-Carbon Homologation)',
    coreMeaning: 'Strained 3-membered cyclic ether (~27 kcal/mol ring strain). Under basic/nucleophilic conditions (RMgX, LiAlH₄, RO⁻), attack occurs via Sₙ2 strictly at the LESS sterically hindered carbon, extending the chain by 2 carbons to give an alcohol.',
    hintMeaning: 'A highly strained 3-membered ether that opens regioselectively at the less substituted carbon under basic/nucleophilic conditions.',
    mechanismChain: 'RMgX (base/Nu⁻) → Sₙ2 at less-hindered epoxide C → H₃O⁺ → R—CH₂—CH₂—OH',
    jeeWatchOut: 'Basic conditions (RMgX / RO⁻) = steric control (less substituted C). Acidic conditions (H⁺ / ROH) = electronic δ⁺ control (more substituted C)!',
    compareNote: 'With ethylene oxide specifically, any RMgX yields a 1° alcohol extended by +2 carbons.',
    socraticNudge: 'Are the conditions basic (steric Sₙ2 control) or acidic (carbocation-like electronic control)?',
    smiles: 'C1CO1',
    formula: 'C₂H₄O',
  },
  {
    id: 'dry-ether',
    aliases: ['dry ether', 'dry thf', 'thf', 'et2o', 'dry et2o', 'diethyl ether'],
    kind: 'reagent',
    headline: 'Dry Aprotic Ether (Et₂O / THF)',
    coreMeaning: 'Aprotic Lewis-base solvent whose oxygen lone pairs coordinate Mg²⁺, stabilizing Grignard and organolithium reagents in solution without donating any acidic proton that would destroy Rδ⁻.',
    hintMeaning: 'An aprotic coordinating solvent chosen specifically because it stabilizes organometallic reagents without quenching them.',
    mechanismChain: 'Mg⁰ + R—X in dry Et₂O/THF → ether O lone pairs solvate R—MgX cleanly (zero H⁺ present)',
    jeeWatchOut: 'Even trace moisture (H₂O) or protic alcohols destroy RMgX instantly to alkane (R—H). THF is a slightly better donor than Et₂O for sluggish aryl chlorides.',
    compareNote: 'Protic solvents (H₂O, MeOH, EtOH) quench RMgX via acid–base reaction; dry Et₂O or THF keep Rδ⁻ alive.',
    socraticNudge: 'Ask whether this solvent has any acidic —OH proton or serves purely as an aprotic Lewis base to solvate Mg²⁺.',
    formula: 'Et₂O / THF',
  },
  {
    id: 'd2o-quench',
    aliases: ['d2o', 'etod', 'heavy water'],
    kind: 'reagent',
    headline: 'D₂O / EtOD (Deuterium Isotope Quench)',
    coreMeaning: 'Isotopic proton donor used during workup: any carbanion equivalent (Rδ⁻—MgX or R—Li) abstracts D⁺ directly, installing a deuterium atom cleanly at the exact carbon that held MgX.',
    hintMeaning: 'An isotopic workup donor that delivers D⁺ strictly to the nucleophilic carbon center once reaction is complete.',
    mechanismChain: 'Rδ⁻—MgX + D₂O → R—D + Mg(OD)X (regiospecific C—D labeling at former C—X site)',
    jeeWatchOut: 'Where did Mg insert first? Remember C—I > C—Br > C—Cl >> C—F for Mg insertion—so with 1 eq Mg on Br—(CH₂)n—Cl, only the C—Br carbon picks up —D after D₂O workup!',
    compareNote: 'H₂O/H₃O⁺ installs —H; D₂O/EtOD installs —D at the exact organometallic carbon.',
    socraticNudge: 'Track which carbon bears the C—Mg bond just before the D₂O quench step.',
    formula: 'D₂O',
  },

  /* ===== UNITS 3–4: HYDRIDES, DISSOLVING METALS & DEOXYGENATION ===== */
  {
    id: 'lialh4',
    aliases: ['lialh4', 'lah', 'lithium aluminium hydride', 'lithium aluminum hydride'],
    kind: 'reagent',
    headline: 'LiAlH₄ (Strong Non-Selective Hydride Donor)',
    coreMeaning: 'Powerful nucleophilic H⁻ donor that reduces almost every polar C=O and C≡N group — aldehydes, ketones, carboxylic acids, esters, acid chlorides, anhydrides, amides (→ amines), and nitriles (→ 1° amines) — while leaving isolated C=C double bonds untouched.',
    hintMeaning: 'A powerhouse hydride reagent that reduces carboxylic acids, esters, amides, and nitriles as well as aldehydes and ketones.',
    mechanismChain: 'AlH₄⁻ delivers nucleophilic H⁻ → tetrahedral alkoxide → reduces —COOH, —COOR, —CONR₂, —CN all the way',
    jeeWatchOut: 'Exception: Cinnamaldehyde / Ph—CH=CH—CHO gets BOTH C=O AND the conjugated C=C reduced by LiAlH₄ (giving 3-phenylpropan-1-ol)! Isolated C=C stays intact.',
    compareNote: 'NaBH₄ is much milder: reduces ONLY aldehydes, ketones, and acid chlorides (leaves esters, acids, amides, and nitriles untouched).',
    socraticNudge: 'Check every carbonyl/nitrile group in the substrate — LiAlH₄ will reduce almost all of them, including esters and acids.',
    formula: 'LiAlH₄',
  },
  {
    id: 'nabh4',
    aliases: ['nabh4', 'sodium borohydride'],
    kind: 'reagent',
    headline: 'NaBH₄ (Mild Chemoselective Hydride)',
    coreMeaning: 'Gentle, protic-solvent-compatible (MeOH/EtOH) hydride donor that selectively reduces aldehydes (→ 1° alcohol), ketones (→ 2° alcohol), and acid chlorides, while leaving esters, carboxylic acids, amides, nitriles, and alkenes untouched.',
    hintMeaning: 'A mild, selective hydride donor that reduces aldehydes and ketones while sparing esters and carboxylic acids.',
    mechanismChain: 'BH₄⁻ in MeOH/EtOH → selectively attacks reactive C=O (aldehydes/ketones) → leaves —COOR & —COOH intact',
    jeeWatchOut: 'Pair NaBH₄ with CeCl₃ (Luche reduction) to guarantee 1,2-reduction of α,β-unsaturated ketones without touching C=C.',
    compareNote: 'LiAlH₄ reduces esters & acids; NaBH₄ spares them.',
    socraticNudge: 'Which functional groups in this molecule are reactive enough for mild NaBH₄ (aldehydes/ketones) vs. too unreactive (esters/acids)?',
    formula: 'NaBH₄',
  },
  {
    id: 'dibal-h',
    aliases: ['dibal-h', 'dibal', 'dibalh', 'diisobutylaluminium hydride'],
    kind: 'reagent',
    headline: 'DIBAL-H at −78 °C (Partial Reduction to Aldehyde)',
    coreMeaning: 'Bulky electrophilic hydride (i-Bu₂AlH). At low temperature (−78 °C, 1 eq), it reduces esters and nitriles cleanly to a stable tetrahedral aluminum complex that hydrolyzes on workup to stop strictly at the ALDEHYDE!',
    hintMeaning: 'A bulky low-temperature hydride that halts reduction of esters and nitriles cleanly at the aldehyde stage.',
    mechanismChain: 'R—COOR′ or R—C≡N + DIBAL-H (−78 °C) → stable Al-chelated hemiacetal/imine → H₃O⁺ → R—CHO',
    jeeWatchOut: 'Temperature matters! At −78 °C (1 eq) esters stop at R—CHO; with excess DIBAL-H at room temperature it over-reduces to R—CH₂OH.',
    compareNote: 'Stephen reduction (SnCl₂/HCl) also converts nitriles → aldehydes, while LiAlH₄ reduces nitriles all the way to R—CH₂NH₂.',
    socraticNudge: 'Notice the low temperature (−78 °C): does the reduction stop at the aldehyde or continue to an alcohol?',
    formula: '(i-Bu)₂AlH',
  },
  {
    id: 'b2h6',
    aliases: ['b2h6', 'bh3', 'diborane', 'bh3/thf'],
    kind: 'reagent',
    headline: 'B₂H₆ / BH₃·THF (Electrophilic Acid-Selective Reduction)',
    coreMeaning: 'Electrophilic hydride (electron-deficient boron) that selectively reduces electron-rich CARBOXYLIC ACIDS (—COOH → —CH₂OH) rapidly while leaving esters (—COOR) and nitro groups untouched — the exact reverse of NaBH₄!',
    hintMeaning: 'An electrophilic reducing agent that preferentially reduces carboxylic acids over esters.',
    mechanismChain: 'R—COOH + BH₃ → acyloxyborane intermediate → rapid selective reduction → R—CH₂OH (spares —COOR)',
    jeeWatchOut: 'Golden JEE selectivity pair: To reduce —COOH in presence of —COOR, use B₂H₆/THF! Note B₂H₆ also hydroborates alkenes.',
    compareNote: 'NaBH₄ spares both —COOH and —COOR; LiAlH₄ reduces both; B₂H₆ picks —COOH over —COOR.',
    socraticNudge: 'Remember B₂H₆ is electrophilic — it seeks the most electron-rich carbonyl (—COOH / amides) before esters.',
    formula: 'B₂H₆',
  },
  {
    id: 'clemmensen',
    aliases: ['clemmensen', 'zn-hg', 'zn(hg)', 'zn-hg / hcl', 'zn(hg)/hcl'],
    kind: 'reagent',
    headline: 'Clemmensen Reduction (Zn–Hg / conc. HCl)',
    coreMeaning: 'Complete deoxygenation of aldehydes and ketones (C=O → —CH₂—) under strongly ACIDIC conditions. Choose Clemmensen when the molecule has base-sensitive groups (esters, lactones, halides) and NO acid-sensitive groups.',
    hintMeaning: 'Converts a carbonyl C=O completely to a —CH₂— methylene group in strongly acidic medium.',
    mechanismChain: 'R₂C=O + Zn(Hg) / conc. HCl → complete C=O deoxygenation → R₂CH₂',
    jeeWatchOut: 'TRAP: Strongly acidic HCl will dehydrate 3° alcohols, cleave ethers/acetals, and protonate/rearrange acid-sensitive alkenes! Use Wolff–Kishner instead for acid-sensitive substrates.',
    compareNote: 'Wolff–Kishner (NH₂NH₂ / KOH, Δ) does the exact same C=O → CH₂ conversion under BASIC conditions.',
    socraticNudge: 'Scan the rest of the molecule for any acid-sensitive group (like an —OH or acetal) that conc. HCl would attack!',
    formula: 'Zn–Hg / HCl',
  },
  {
    id: 'wolff-kishner',
    aliases: ['wolff–kishner', 'wolff-kishner', 'nh2nh2', 'hydrazine', 'koh / glycol'],
    kind: 'reagent',
    headline: 'Wolff–Kishner Reduction (NH₂NH₂ / KOH, Δ)',
    coreMeaning: 'Complete deoxygenation of aldehydes and ketones (C=O → —CH₂—) under strongly BASIC conditions via hydrazone formation and irreversible N₂ gas extrusion. Ideal when acid-sensitive groups (—OH, acetals, alkenes) must survive.',
    hintMeaning: 'Deoxygenates C=O completely to —CH₂— in strongly basic conditions with evolution of N₂ gas.',
    mechanismChain: 'R₂C=O + NH₂NH₂ → hydrazone → KOH / Δ (−N₂ gas) → R₂CH₂',
    jeeWatchOut: 'TRAP: Strong base (KOH, Δ) will hydrolyze esters or trigger E2 elimination on alkyl halides! Use Clemmensen or Mozingo (HSCH₂CH₂SH / Raney Ni) when base-sensitive groups exist.',
    compareNote: 'Clemmensen = Acidic; Wolff–Kishner = Basic; Mozingo (thioacetal + Raney Ni) = Neutral!',
    socraticNudge: 'Check for base-sensitive groups (alkyl halides, esters) before assuming only C=O changes.',
    formula: 'NH₂NH₂ / KOH',
  },
  {
    id: 'red-p-hi',
    aliases: ['red p', 'red p / hi', 'red p/hi', 'red p + hi'],
    kind: 'reagent',
    headline: 'Red P / HI (Exhaustive Deoxygenation to Alkane)',
    coreMeaning: 'The ultimate sledgehammer reducing agent: strips oxygen from alcohols, aldehydes, ketones, AND carboxylic acids all the way to the corresponding parent ALKANE with the same carbon count.',
    hintMeaning: 'An exhaustive reducing system that strips oxygen from alcohols, carbonyls, and carboxylic acids completely to alkanes.',
    mechanismChain: 'R—OH / R—CHO / R₂CO / R—COOH + Red P / HI (Δ) → parent alkane (same C count)',
    jeeWatchOut: 'Carbon chain length does NOT change (unlike soda-lime decarboxylation, which loses 1 carbon!).',
    socraticNudge: 'Count the total carbons in the substrate — Red P / HI keeps the carbon skeleton intact while removing all oxygen.',
    formula: 'Red P / HI',
  },
  {
    id: 'birch',
    aliases: ['birch', 'na / nh3', 'na/liq. nh3', 'dissolving metal', 'bouveault–blanc', 'bouveault-blanc'],
    kind: 'reagent',
    headline: 'Dissolving Metal Reduction (Na / liq. NH₃ or EtOH)',
    coreMeaning: 'Single-electron transfer (SET) from solvated electrons. On internal alkynes (Na/liq. NH₃) it gives strictly TRANS-alkenes; on benzene rings (Birch) EDGs stay on the double bond while EWGs sit on the saturated sp³ carbon; Na/EtOH (Bouveault–Blanc) reduces esters → 1° alcohols.',
    hintMeaning: 'A single-electron transfer reduction that converts internal alkynes to trans-alkenes and partially reduces aromatic rings to 1,4-dienes.',
    mechanismChain: 'e⁻ transfer → radical anion (trans repulsion) → protonation → e⁻ → trans-alkene / 1,4-cyclohexadiene',
    jeeWatchOut: 'Lindlar catalyst (H₂ / Pd-BaSO₄) → CIS-alkene; Birch (Na / liq. NH₃) → TRANS-alkene!',
    compareNote: 'In Birch reduction of substituted benzenes: EDG (—OMe, —Me) stays on sp² C=C; EWG (—COOH) ends up on reduced sp³ CH.',
    socraticNudge: 'Think about electrostatic repulsion in the radical anion intermediate: cis or trans?',
    formula: 'Na / liq. NH₃',
  },

  /* ===== UNITS 5–6: OXIDATIONS, DIAGNOSTIC TESTS & CARBENES ===== */
  {
    id: 'pcc',
    aliases: ['pcc', 'pdc', 'collins', 'pyridinium chlorochromate', 'swern'],
    kind: 'reagent',
    headline: 'PCC / PDC / Swern (Controlled Mild Oxidant)',
    coreMeaning: 'Anhydrous mild oxidants (in CH₂Cl₂) that oxidize 1° alcohols cleanly to ALDEHYDES (stopping before —COOH because no water is present to form the gem-diol!) and 2° alcohols to ketones. 3° alcohols do not react.',
    hintMeaning: 'An anhydrous mild oxidizing agent that stops 1° alcohol oxidation strictly at the aldehyde stage.',
    mechanismChain: '1° R—CH₂OH + PCC / CH₂Cl₂ (anhydrous) → R—CHO (no H₂O → no gem-diol → no over-oxidation!)',
    jeeWatchOut: 'Always check for water! Aqueous Cr(VI) (Jones / K₂Cr₂O₇-H⁺) over-oxidizes 1° alcohols all the way to —COOH; anhydrous PCC/PDC stops at —CHO.',
    compareNote: 'MnO₂ is even more selective: oxidizes ONLY allylic and benzylic alcohols while sparing regular 1°/2° alcohols!',
    socraticNudge: 'Is water present (over-oxidation to —COOH) or is this an anhydrous mild oxidant (stops at —CHO)?',
    formula: 'C₅H₅NH⁺ CrO₃Cl⁻',
  },
  {
    id: 'mno2',
    aliases: ['mno2', 'manganese dioxide', 'active mno2'],
    kind: 'reagent',
    headline: 'Active MnO₂ (Allylic & Benzylic Selective Oxidant)',
    coreMeaning: 'Chemoselective mild oxidant that oxidizes ONLY allylic (C=C—CH—OH) and benzylic (Ar—CH—OH) alcohols to aldehydes/ketones, completely ignoring ordinary saturated aliphatic —OH groups in the same molecule!',
    hintMeaning: 'A highly selective oxidant that reacts only with —OH groups attached directly to an allylic or benzylic carbon.',
    mechanismChain: 'Allylic / Benzylic —CH(OH)— + MnO₂ → conjugated C=O (saturated —OH untouched)',
    jeeWatchOut: 'Top JEE selectivity favorite: when a diol has one benzylic/allylic —OH and one plain aliphatic —OH, MnO₂ oxidizes ONLY the allylic/benzylic one.',
    socraticNudge: 'Inspect each —OH group: is it directly adjacent to a benzene ring (benzylic) or a C=C bond (allylic)?',
    formula: 'MnO₂',
  },
  {
    id: 'hot-cu',
    aliases: ['cu / 573', 'cu, 573', 'hot cu', 'cu / 300', 'dehydrogenation'],
    kind: 'reagent',
    headline: 'Hot Copper Tube (Cu / 573 K)',
    coreMeaning: 'Catalytic dehydrogenation: 1° alcohol → aldehyde (+H₂), 2° alcohol → ketone (+H₂), BUT 3° alcohol has NO α-H, so it undergoes DEHYDRATION instead to give an alkene (+H₂O)!',
    hintMeaning: 'Dehydrogenates 1° and 2° alcohols to carbonyls, but causes 3° alcohols (which lack an α-H) to eliminate water.',
    mechanismChain: '1° ROH → RCHO | 2° ROH → R₂CO | 3° ROH (no α-H) → Alkene + H₂O',
    jeeWatchOut: 'Never say "no reaction" for a 3° alcohol over hot Cu at 573 K — it eliminates H₂O to form the Saytzeff alkene!',
    socraticNudge: 'Check the degree of the alcohol (1°, 2°, or 3°): does its α-carbon have a hydrogen atom?',
    formula: 'Cu / 573 K',
  },
  {
    id: 'popoff',
    aliases: ["popoff", "popoff's rule", "popoff’s rule", "unsymmetrical ketone", "vigorous oxidation"],
    kind: 'concept',
    headline: "Popoff's Rule (Vigorous Ketone Cleavage)",
    coreMeaning: 'Under hot, vigorous oxidation (conc. HNO₃ or hot KMnO₄/H⁺), an unsymmetrical ketone cleaves so the C=O group stays preferentially with the SMALLER alkyl chain (forming a mix of two carboxylic acids via the more-substituted enol).',
    hintMeaning: 'Governs which C—C bond adjacent to C=O breaks during vigorous oxidation of an unsymmetrical ketone.',
    mechanismChain: 'R_small—CO—CH₂—R_large + hot [O] → R_small—COOH + R_large—COOH (C=O stays with smaller alkyl)',
    jeeWatchOut: 'Cyclic ketones cleave without losing carbon count, giving a dicarboxylic acid with the SAME number of carbons (e.g., cyclohexanone → adipic acid)!',
    socraticNudge: 'Compare the two alkyl groups flanking C=O: which one is smaller?',
  },
  {
    id: 'tollens',
    aliases: ['tollens', "tollen's", 'tollen’s', 'silver mirror', '[ag(nh3)2]+', 'ag(nh3)2'],
    kind: 'reagent',
    headline: "Tollens' Reagent ([Ag(NH₃)₂]⁺ / OH⁻)",
    coreMeaning: 'Mild basic Ag⁺ oxidant giving a shiny metallic silver mirror with BOTH aliphatic AND aromatic aldehydes (and formic acid, α-hydroxy ketones, hemiacetals/reducing sugars). Simple ketones do NOT react.',
    hintMeaning: 'A mild silver-ammonia complex that oxidizes both aliphatic and aromatic aldehydes (plus α-hydroxy ketones) to a silver mirror.',
    mechanismChain: 'R—CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R—COO⁻ + 2Ag↓ (silver mirror)',
    jeeWatchOut: 'JEE classic: Benzaldehyde (Ph—CHO) gives a POSITIVE Tollens test, but a NEGATIVE Fehling test! Also α-hydroxy ketones (like fructose/benzoin) enolize in base to give positive Tollens.',
    compareNote: "Fehling's & Benedict's oxidize ONLY aliphatic aldehydes (they fail with aromatic aldehydes like benzaldehyde).",
    socraticNudge: 'Check if the substrate is an aldehyde (aliphatic or aromatic), formic acid, or an α-hydroxy ketone.',
    formula: '[Ag(NH₃)₂]⁺ OH⁻',
  },
  {
    id: 'fehling',
    aliases: ['fehling', "fehling's", 'fehling’s', 'benedict', 'cu2o'],
    kind: 'reagent',
    headline: "Fehling's & Benedict's Test (Cu²⁺ → Cu₂O↓ Red)",
    coreMeaning: 'Alkaline Cu²⁺ complex (tartrate or citrate) that oxidizes ALIPHATIC aldehydes (giving a brick-red Cu₂O precipitate), while AROMATIC aldehydes (like Ph—CHO) and ordinary ketones give NO precipitate.',
    hintMeaning: 'A weaker Cu²⁺ oxidant than Tollens that distinguishes aliphatic aldehydes from aromatic aldehydes.',
    mechanismChain: 'Aliphatic R—CHO + 2Cu²⁺ + 5OH⁻ → R—COO⁻ + Cu₂O↓ (brick red)',
    jeeWatchOut: 'Use Fehling’s test to distinguish acetaldehyde (positive, red ppt) from benzaldehyde (negative!).',
    compareNote: 'Tollens oxidizes BOTH aliphatic & aromatic aldehydes; Fehling oxidizes ONLY aliphatic aldehydes.',
    socraticNudge: 'Is the aldehyde attached to an aliphatic carbon or directly to a benzene ring?',
    formula: 'Cu²⁺ / tartrate, OH⁻',
  },
  {
    id: 'iodoform',
    aliases: ['iodoform', 'haloform', 'i2 / naoh', 'i2/naoh', 'chi3'],
    kind: 'reagent',
    headline: 'Iodoform Test (I₂ / NaOH → CHI₃↓ Yellow)',
    coreMeaning: 'Positive (pale yellow CHI₃ precipitate with antiseptic smell) for any methyl ketone (CH₃—CO—R), acetaldehyde (CH₃CHO), ethanol (CH₃CH₂OH), or secondary methyl carbinol (CH₃—CH(OH)—R).',
    hintMeaning: 'Tests specifically for the CH₃—C(=O)— unit or an alcohol CH₃—CH(OH)— that oxidizes to it in situ.',
    mechanismChain: 'CH₃—CO—R + 3I₂ + 4NaOH → CHI₃↓ (yellow) + R—COONa',
    jeeWatchOut: 'Esters, amides, and acetic acid (CH₃—COOH) have a CH₃—C=O group yet FAIL the iodoform test (their lone pairs donate into C=O / acid gets deprotonated)!',
    socraticNudge: 'Look for either a free CH₃—C=O—R (R = H, alkyl, aryl) OR a CH₃—CH(OH)—R alcohol.',
    formula: 'I₂ / NaOH → CHI₃↓',
  },
  {
    id: 'carbylamine',
    aliases: ['carbylamine', 'isocyanide', 'r-nc', 'rnc'],
    kind: 'concept',
    headline: 'Carbylamine Test (1° Amines Only)',
    coreMeaning: 'Warming ANY 1° amine (aliphatic R—NH₂ or aromatic Ar—NH₂) with CHCl₃ + alc. KOH generates :CCl₂, which converts the 1° amine into a foul-smelling isocyanide (R—N≡C). 2° and 3° amines do NOT give this test!',
    hintMeaning: 'Diagnostic test using CHCl₃ / alc. KOH that reacts strictly with primary amines to give foul-smelling isocyanides.',
    mechanismChain: 'R—NH₂ + :CCl₂ (from CHCl₃/KOH) → −2 HCl → R—N⁺≡C⁻ (isocyanide)',
    jeeWatchOut: 'Requires TWO N—H protons to eliminate 2 HCl — that is why 2° and 3° amines fail completely.',
    socraticNudge: 'Count how many hydrogens are attached directly to nitrogen: only 1° amines (—NH₂) pass.',
  },
  {
    id: 'stereospecific',
    aliases: ['stereospecific', 'syn addition', 'cis-alkene', 'trans-alkene', 'skell'],
    kind: 'concept',
    headline: 'Stereospecific Addition (Skell Rule)',
    coreMeaning: 'In a stereospecific reaction, the stereochemistry of the starting material strictly dictates the stereochemistry of the product. Singlet :CCl₂ adds in one concerted syn step (cis-alkene → 100% cis-cyclopropane; trans → trans), whereas triplet carbenes add stepwise via a diradical that rotates to give a cis/trans mixture.',
    hintMeaning: 'Concerted single-step addition locks the original cis/trans geometry of the alkene into the product.',
    mechanismChain: 'Singlet carbene → concerted 1-step syn cyclopropanation → 100% retention of cis/trans geometry',
    jeeWatchOut: 'Triplet carbene (two unpaired e⁻) needs a spin flip before the 2nd bond closes, allowing C—C rotation → non-stereospecific mixture!',
    socraticNudge: 'Check whether the carbene is singlet (concerted, stereospecific) or triplet (stepwise diradical, loses stereochemistry).',
  },
  {
    id: 'nahco3',
    aliases: ['nahco3', 'sodium bicarbonate', 'bicarbonate', 'effervescence'],
    kind: 'reagent',
    headline: 'Aq. NaHCO₃ Test (Acidity Cutoff: pKa < 6.4)',
    coreMeaning: 'Brisk CO₂ effervescence occurs ONLY if the compound is more acidic than carbonic acid (H₂CO₃, pKa ≈ 6.4): carboxylic acids (—COOH), sulfonic acids (—SO₃H), and heavily nitrated phenols (like picric acid, pKa ≈ 0.4). Simple phenols (pKa ≈ 10) and alcohols do NOT react.',
    hintMeaning: 'Liberates CO₂ gas only with acids stronger than H₂CO₃ (pKa < 6.4), such as carboxylic acids.',
    mechanismChain: 'R—COOH (pKa ~3–5) + HCO₃⁻ → R—COO⁻ + H₂CO₃ → H₂O + CO₂↑',
    jeeWatchOut: 'Great for separating/identifying salicylic acid (positive) vs. simple phenol or oil of wintergreen (negative).',
    socraticNudge: 'Compare the substrate’s pKa against carbonic acid (pKa ≈ 6.4): only stronger acids release CO₂.',
    formula: 'NaHCO₃ (aq)',
    pka: 'H₂CO₃ pKa ≈ 6.4',
  },

  /* ===== UNIT 8: CUMENE PROCESS & BAEYER–VILLIGER OXIDATION ===== */
  {
    id: 'cumene-process',
    aliases: ['cumene', 'cumene hydroperoxide', 'isopropylbenzene', 'hock rearrangement'],
    kind: 'concept',
    headline: 'Cumene Process (Hock Phenol Synthesis)',
    coreMeaning: 'Industrial synthesis of phenol + acetone: benzene + propene (H₃PO₄) gives cumene, air oxidation (O₂) attacks the weak 3° benzylic C—H to give cumene hydroperoxide, and H₃O⁺ triggers a concerted 1,2-phenyl shift onto oxygen followed by hydrolysis.',
    hintMeaning: 'Air oxidizes the weak tertiary benzylic C—H bond to a hydroperoxide, then acid drives a concerted aryl shift onto oxygen.',
    mechanismChain: 'Cumene + O₂ → Ph—C(Me)₂—O—OH + H⁺ → [Ph—O⁺=CMe₂] + H₂O → Ph—OH + Me₂C=O',
    jeeWatchOut: '¹⁸O₂ puts ¹⁸O strictly in PHENOL’s —OH group, whereas H₂¹⁸O hydrolysis puts ¹⁸O strictly in ACETONE’s C=O! Also propene C2 becomes acetone’s C=O carbon.',
    compareNote: 'Phenyl migrates instead of —CH₃ because the benzene ring stabilizes positive charge through a bridged phenonium-like transition state.',
    socraticNudge: 'Trace which oxygen leaves as H₂O and which group shifts onto the inner peroxy oxygen.',
    smiles: 'CC(C)(OO)c1ccccc1',
    formula: 'C₉H₁₂O₂',
  },
  {
    id: 'baeyer-villiger',
    aliases: ['baeyer-villiger', 'baeyer–villiger', 'criegee', 'migratory aptitude', 'caprolactone', 'oxepan-2-one'],
    kind: 'concept',
    headline: 'Baeyer–Villiger Oxidation (Criegee Shift)',
    coreMeaning: 'Peroxyacids (m-CPBA, CF₃CO₃H) add to aldehydes/ketones to form a tetrahedral Criegee intermediate, then insert one oxygen atom adjacent to C=O with 100% retention of stereochemistry at the migrating group.',
    hintMeaning: 'A peroxyacid inserts one oxygen atom next to C=O by migrating the more electron-rich group concertedly.',
    mechanismChain: 'R¹—CO—R² + RCO₃H → Criegee adduct → concerted 1,2-shift (−RCOO⁻) → Ester / Lactone (100% retention)',
    jeeWatchOut: 'Migratory aptitude: H > 3° > 2° ≈ cyclohexyl > Ph > 1° > CH₃. Aldehydes give CARBOXYLIC ACIDS (H shifts!), Ph—CO—Me gives MeCOOPh (Ph > Me), while Ph—CO—tBu gives PhCOOtBu (3° > Ph)!',
    compareNote: '2-Methylcyclohexanone expands to a 7-membered lactone with O inserted next to the more-substituted C2 (—CHMe—) carbon.',
    socraticNudge: 'Check which carbon flanking C=O can stabilize δ⁺ better in the transition state: H > 3° > 2° > Ph > 1° > Me.',
    formula: 'RCO₃H / CH₂Cl₂',
  },
  {
    id: 'mcpba',
    aliases: ['m-cpba', 'mcpba', 'cf3co3h', 'peracid', 'peroxyacid', 'meta-chloroperbenzoic'],
    kind: 'reagent',
    headline: 'Peroxyacids (m-CPBA & CF₃CO₃H)',
    coreMeaning: 'Electrophilic oxygen donors bearing a weak O—O peroxide bond and a good carboxylate leaving group (RCOO⁻). Reactivity scales with leaving-group stability: CF₃CO₃H >> m-CPBA > PhCO₃H > CH₃CO₃H.',
    hintMeaning: 'Electrophilic peroxyacid oxidants whose rate increases when RCOO⁻ is a weaker base (better leaving group).',
    mechanismChain: 'Nucleophilic attack on C=O → Criegee intermediate → RCOO⁻ departs as better-stabilized leaving group',
    jeeWatchOut: 'Stronger electron-withdrawing substituents on the peracid (like —CF₃ in CF₃CO₃H) make the departing carboxylate RCOO⁻ much weaker and speed up Baeyer–Villiger oxidation!',
    compareNote: 'With simple alkenes, m-CPBA performs concerted syn epoxidation; with ketones/aldehydes, it performs Baeyer–Villiger oxygen insertion.',
    socraticNudge: 'Compare the conjugate base stability of the departing carboxylate (CF₃COO⁻ vs. CH₃COO⁻).',
    smiles: 'O=C(OO)c1cccc(Cl)c1',
    formula: 'C₇H₅ClO₃',
  },

  /* ===== UNIT 9: CHECKPOINTS 1–3 (ETHERS, HYDRATION, EPOXIDES, PINACOL & LUCAS) ===== */
  {
    id: 'williamson-ether',
    aliases: ['williamson', 'williamson synthesis', 'williamson ether', 't-buo', 'tert-butoxide'],
    kind: 'concept',
    headline: 'Williamson Ether Synthesis (Sₙ2)',
    coreMeaning: 'Synthesizes unsymmetrical ethers via Sₙ2 attack of an alkoxide/phenoxide (R¹O⁻Na⁺) on an unhindered 1° or methyl halide (R²—X). Putting a 3° or aryl group on R²—X fails via E2 alkene elimination or sp² inertness.',
    hintMeaning: 'Pure Sₙ2 coupling: keep the alkyl halide unhindered (1°/Me) and place bulky 3° or aryl partners on the alkoxide.',
    mechanismChain: 'R¹—O⁻Na⁺ + R²—CH₂X → [Sₙ2 backside attack] → R¹—O—CH₂R² + NaX',
    jeeWatchOut: 'To make tert-butyl ethyl ether, ALWAYS use t-BuO⁻Na⁺ + EtBr (NEVER EtO⁻ + t-BuBr, which undergoes E2 to isobutene!).',
    compareNote: 'Aryl ethers (PhOMe) require PhO⁻Na⁺ + CH₃I, never PhBr + CH₃O⁻.',
    socraticNudge: 'Ask which partner can suffer clean Sₙ2 backside inversion without undergoing E2 elimination.',
    formula: 'R¹O⁻Na⁺ + 1° R²X',
  },
  {
    id: 'hi-ether-cleavage',
    aliases: ['hi', 'conc. hi', 'anhydrous hi', 'phenetole', 'anisole', 'ether cleavage', '413 k', '443 k'],
    kind: 'reagent',
    headline: 'Concentrated HI Ether Cleavage',
    coreMeaning: 'Protonates ethers (R¹—OH⁺—R²) and cleaves the C—O bond via Sₙ2 (I⁻ hits the less hindered alkyl group) unless one carbon forms a stabilized 3°, benzylic, or allylic cation (switching to Sₙ1).',
    hintMeaning: 'Aryl C(sp²)—O never breaks; 3° and benzylic groups steer cleavage to Sₙ1 iodide.',
    mechanismChain: 'R¹—O—R² + HI → R¹—OH⁺—R² → Sₙ2 (smaller R) OR Sₙ1 (3°/benzyl R⁺) → R—I + R′—OH',
    jeeWatchOut: 'Ph—O—Me + HI → PhOH + MeI (Sₙ2), whereas Ph—O—tBu + HI → PhOH + t-BuI (Sₙ1) and PhCH₂—O—Me + 1 eq HI → PhCH₂I + MeOH (benzylic Sₙ1)! Phenol NEVER turns into PhI.',
    compareNote: 'In conc. H₂SO₄ ethanol dehydration, 413 K gives Sₙ2 diethyl ether whereas 443 K gives ethene.',
    socraticNudge: 'Check first if either alkyl partner forms a 3° or benzylic carbocation, then verify sp² aryl C—O stays untouched.',
    formula: 'conc. HI (Sₙ1 / Sₙ2)',
  },
  {
    id: 'omdm-hbo',
    aliases: ['omdm', 'hbo', 'hg(oac)2', 'oxymercuration', 'hydroboration', 'bd3', 'b2h6 / h2o2'],
    kind: 'concept',
    headline: 'Alkene Hydration Triad (H⁺ vs. OMDM vs. HBO)',
    coreMeaning: 'Acidic H₃O⁺ hydrates alkenes with Markovnikov regioselectivity AND carbocation rearrangements; OMDM gives Markovnikov alcohol with ZERO shift; HBO delivers anti-Markovnikov syn addition with retention.',
    hintMeaning: 'OMDM locks a bridged mercurinium ring (no shift), while HBO installs —H and —OH syn at the less substituted carbon.',
    mechanismChain: 'OMDM: Hg(OAc)₂/H₂O → NaBH₄ (Markovnikov, no shift) | HBO: B₂H₆/THF → H₂O₂/OH⁻ (anti-Markovnikov syn)',
    jeeWatchOut: 'On 1-methylcyclohexene, BD₃ followed by H₂O₂/OH⁻ places —D and —OH CIS to each other on C1/C2 — making —OH TRANS to —CH₃ (trans-2-methylcyclohexanol)!',
    compareNote: '3-Methylbut-1-ene gives three different alcohols: 2-methylbutan-2-ol (H⁺), 3-methylbutan-2-ol (OMDM), and 3-methylbutan-1-ol (HBO).',
    socraticNudge: 'Check whether a free carbocation forms (rearrangement?) and which face receives both B and H.',
    formula: 'OMDM / HBO',
  },
  {
    id: 'lucas-test',
    aliases: ['lucas', 'lucas reagent', 'zncl2', 'zncl₂', 'turbidity', 'bredt', 'bredt’s rule', 'norbornan'],
    kind: 'concept',
    headline: 'Lucas Test Kinetics & Carbocation Stability',
    coreMeaning: 'Anhydrous ZnCl₂ / conc. HCl turns alcohols into alkyl chlorides via Sₙ1 rate control. Immediate cloudiness signals 3°, benzylic, or allylic alcohols; 2° turns cloudy in 5–10 min; 1° stays clear at 25 °C.',
    hintMeaning: 'Lucas speed matches carbocation stability: 3° ≈ benzylic ≈ allylic (immediate) > 2° (5–10 min) >> 1° (clear cold).',
    mechanismChain: 'R—OH + ZnCl₂ → [R—O⁺(H)ZnCl₂] → R⁺ (RDS) + Cl⁻ → R—Cl insoluble oil droplets',
    jeeWatchOut: 'Do NOT mistake benzyl alcohol (PhCH₂OH) or allylic alcohols for slow 1°/2° alcohols — their resonance-stabilized cations give IMMEDIATE cloudiness! Meanwhile, Bredt’s rule forbids bridgehead C=C in small [2.2.1] bicycles.',
    compareNote: 'Bredt’s rule blocks bridgehead C=C alkenes, whereas Baeyer–Villiger ester migration at bridgehead C1 is completely allowed.',
    socraticNudge: 'Look for resonance (C=C or Ph) adjacent to the carbinol carbon before classifying an alcohol by 1°/2°/3° alone.',
    formula: 'ZnCl₂ / conc. HCl',
  },
  {
    id: 'pinacol-pinacolone',
    aliases: ['pinacol', 'pinacolone', 'pinacol-pinacolone', 'spiro', 'epoxide', 'oxirane', '2,2-dimethyloxirane'],
    kind: 'concept',
    headline: 'Pinacol Shift & Acid vs. Base Epoxide Opening',
    coreMeaning: 'Pinacol–pinacolone dehydration removes whichever —OH forms the MORE stable carbocation FIRST, then triggers a 1,2-shift (H > Ar > alkyl) from the adjacent carbon. In unsymmetrical epoxides, base attacks less hindered C (Sₙ2) while acid attacks more substituted δ⁺ C.',
    hintMeaning: 'Pinacol picks the most stable carbocation before migratory aptitude; acid flips epoxide attack to the 3°/benzylic carbon.',
    mechanismChain: 'Ph₂C(OH)—C(OH)Me₂ + H⁺ → Ph₂C⁺—C(OH)Me₂ → [1,2-Me shift] → Ph₂(Me)C—C(=O)Me',
    jeeWatchOut: 'In Ph₂C(OH)—C(OH)Me₂, Ph₂C⁺ forms first — so —CH₃ migrates onto Ph₂C⁺ (do NOT migrate Ph!). On 1,1′-bicyclopentyl-1,1′-diol, ring expansion gives spiro[4.5]decan-6-one.',
    compareNote: 'Both acid and base epoxide ring openings invert configuration (anti addition) at whichever ring carbon is attacked.',
    socraticNudge: 'Always check carbocation stability first in Pinacol and δ⁺ buildup in acidic epoxides.',
    formula: 'H₂SO₄, Δ / RO⁻ vs H⁺',
  },

  /* ===== UNIT 9 PART 2: CHECKPOINTS 4–5 (DIOL CLEAVAGE, PHENOLS, VICTOR MEYER & CAPSTONE) ===== */
  {
    id: 'hio4-cleavage',
    aliases: ['hio4', 'io4-', 'pb(oac)4', 'malaprade', 'periodate', 'periodic acid', 'vicinal diol', 'glycol cleavage'],
    kind: 'reagent',
    headline: 'Malaprade Glycol Cleavage (HIO₄ / Pb(OAc)₄)',
    coreMeaning: 'Cleaves 1,2-diols, α-hydroxy carbonyls, and 1,2-diketones cleanly via a 5-membered cyclic periodate/plumbate ester. Each cleaved C—OH bond oxidizes by +2: CH₂OH → HCHO, CH(OH)R → RCHO, CR₂(OH) → R₂CO, and middle CH(OH) (hit twice) → HCOOH.',
    hintMeaning: 'Requires two adjacent oxygens capable of closing a 5-membered cyclic intermediate; each cut C—OH steps up one oxidation level.',
    mechanismChain: 'Cis/syn 1,2-diol + HIO₄ → cyclic 5-ring periodate ester → concerted 6e⁻ C—C cleavage → two C=O fragments (+ HIO₃)',
    jeeWatchOut: 'Locked trans-decalin or rigid trans-bicyclic diols CANNOT span the 5-membered ester with HIO₄ (Pb(OAc)₄ works via stepwise oxidation!), and 1,3-diols are completely unreactive toward HIO₄.',
    compareNote: 'For pinacol (2,3-dimethylbutane-2,3-diol): dil. H₂SO₄ rearranges it to 6C pinacolone, whereas HIO₄ snips the C2—C3 bond into two 3C acetone molecules.',
    socraticNudge: 'Check first whether the two oxygen groups sit on ADJACENT carbons (1,2) and can adopt a coplanar/cis bite angle.',
    formula: 'HIO₄ / Pb(OAc)₄',
  },
  {
    id: 'phenol-bromination',
    aliases: ['br2/h2o', 'br2 / h2o', '2,4,6-tribromophenol', 'br2/cs2', 'br2 / cs2', 'p-bromophenol'],
    kind: 'reagent',
    headline: 'Phenol Bromination: Solvent Polarity Control',
    coreMeaning: 'In polar water (Br₂/H₂O), phenol partially ionizes to super-activating PhO⁻ and immediately undergoes rapid 2,4,6-trisubstitution to a white 2,4,6-tribromophenol precipitate. In non-polar CS₂ or CHCl₃ (273 K), neutral PhOH resists ionization and yields monobromo para-bromophenol cleanly.',
    hintMeaning: 'Solvent polarity toggles whether neutral PhOH or hyper-activating PhO⁻ dominates in solution.',
    mechanismChain: 'H₂O → PhOH ⇌ PhO⁻ (+M giant) → white 2,4,6-tribromophenol ppt | CS₂ (273 K) → neutral PhOH → p-bromophenol (major)',
    jeeWatchOut: 'Excess Br₂/H₂O on salicylic acid OR p-hydroxybenzoic acid ALSO kicks out —COOH as CO₂ to give 2,4,6-tribromophenol (ipso bromodecarboxylation)!',
    compareNote: 'Aniline behaves identically: Br₂/H₂O gives 2,4,6-tribromoaniline, whereas mono-bromination requires masking —NH₂ as acetanilide.',
    socraticNudge: 'Check the solvent first: polar H₂O promotes phenoxide trisubstitution; non-polar CS₂ stops at mono-para substitution.',
    smiles: 'Oc1c(Br)cc(Br)cc1Br',
    formula: 'Br₂ (H₂O vs CS₂)',
  },
  {
    id: 'phenol-nitration',
    aliases: ['picric acid', '2,4,6-trinitrophenol', 'dil. hno3', 'conc. hno3', 'o-nitrophenol', 'p-nitrophenol'],
    kind: 'molecule',
    headline: 'Picric Acid & Nitrophenol Isomer Separation',
    coreMeaning: 'Dilute HNO₃ (298 K) converts phenol into a mixture of o-nitrophenol (intramolecular H-bond → steam-volatile, lower b.p.) and p-nitrophenol (intermolecular H-bond → steam-nonvolatile). Sulfonating phenol first with conc. H₂SO₄ then adding conc. HNO₃ yields 2,4,6-trinitrophenol (Picric acid, pKa ≈ 0.4) cleanly without tarry ring oxidation.',
    hintMeaning: 'Intramolecular vs. intermolecular H-bonding separates o- from p-nitrophenol via steam distillation; H₂SO₄ shielding enables clean trinitration.',
    mechanismChain: 'PhOH + conc. H₂SO₄ → 2,4-disulfonic acid → conc. HNO₃ (−SO₃H ipso replacement) → 2,4,6-trinitrophenol (Picric acid)',
    jeeWatchOut: 'Picric acid (pKa ≈ 0.4) contains NO —COOH group yet STILL liberates crisp CO₂ bubbles with aq. NaHCO₃ (because 3 nitro —M/—I groups drop pKa well below H₂CO₃ 6.4)!',
    compareNote: 'Direct conc. HNO₃ on free phenol oxidizes much of the ring to benzoquinone/tar; sulfonation deactivates & shields first.',
    socraticNudge: 'For isomer separation check H-bonding (intra = volatile ortho vs. inter = para); for NaHCO₃ check pKa < 6.4.',
    smiles: 'Oc1c([N+](=O)[O-])cc([N+](=O)[O-])cc1[N+](=O)[O-]',
    formula: 'C₆H₃N₃O₇',
    pka: 'pKa ≈ 0.4',
  },
  {
    id: 'liebermann-test',
    aliases: ['liebermann', 'indophenol', 'nitroso test', 'nano2 / h2so4', 'p-nitrosophenol'],
    kind: 'concept',
    headline: 'Liebermann Nitroso Test (Phenols with Free Para Position)',
    coreMeaning: 'Treating a phenol with NaNO₂ + conc. H₂SO₄ generates NO⁺ which attacks the open para position (p-nitrosophenol). Condensing with excess phenol in conc. H₂SO₄ forms a deep-BLUE indophenol cation that turns RED upon dilution with water and switches back to deep BLUE/GREEN upon basifying with NaOH!',
    hintMeaning: 'Tests specifically for phenols that have an UNSUBSTITUTED para position via color sequence: Red (acid dilution) ↔ Blue (alkali).',
    mechanismChain: 'PhOH + NO⁺ → p-ON—C₆H₄—OH + PhOH (H₂SO₄) → deep-blue indophenol → H₂O (RED) → NaOH (BLUE)',
    jeeWatchOut: 'Requires a FREE para carbon! Para-cresol (4-methylphenol) FAILS Liebermann’s test because its para position is blocked.',
    compareNote: '2° amines (R₂NH + HNO₂) also undergo Liebermann nitrosamine coupling, giving a green-blue color on phenol/H₂SO₄ test.',
    socraticNudge: 'Inspect C4 (para to phenolic —OH): is it unsubstituted and open for NO⁺ attack?',
    formula: 'NaNO₂ / conc. H₂SO₄',
  },
  {
    id: 'libh4',
    aliases: ['libh4', 'lithium borohydride'],
    kind: 'reagent',
    headline: 'LiBH₄ (Ester-Reducing Chelated Borohydride)',
    coreMeaning: 'Unlike NaBH₄, the harder, more polarizing Li⁺ Lewis-acid counter-ion coordinates strongly to ester carbonyl oxygen, empowering LiBH₄ to reduce ESTERS (—COOR → —CH₂OH), aldehydes, ketones, and epoxides cleanly while sparing carboxylic acids (—COOH) and isolated alkenes.',
    hintMeaning: 'Stronger than NaBH₄ because Li⁺ acts as a Lewis acid activator, reducing esters to alcohols while leaving carboxylic acids intact.',
    mechanismChain: 'R—COOR′ + Li⁺(BH₄⁻) → Li⁺ coordinates ester C=O → hydride delivery → R—CH₂OH + R′OH (spares —COOH)',
    jeeWatchOut: 'JEE Chemoselectivity Triad: NaBH₄ spares both —COOR and —COOH; LiBH₄ reduces —COOR (spares —COOH); B₂H₆/THF reduces —COOH (spares —COOR)!',
    compareNote: 'B₂H₆/THF and LiBH₄ are exact complementary tools on keto-ester-acid substrates.',
    socraticNudge: 'Identify which functional group needs activation: Li⁺ activates esters (—COOR), whereas electrophilic B₂H₆ prefers electron-rich —COOH.',
    formula: 'LiBH₄ / Et₂O–THF',
  },
  {
    id: 'phenolphthalein',
    aliases: ['phenolphthalein', 'phthalic anhydride', 'azo dye', 'azobenzene', 'diazonium', 'phn2+'],
    kind: 'molecule',
    headline: 'Phenolphthalein & Azo Dye Coupling (pH Control)',
    coreMeaning: 'Heating 2 eq phenol + 1 eq phthalic anhydride with conc. H₂SO₄ gives Phenolphthalein (colorless spirolactone at pH < 8.2, pink quinonoid dianion at pH 8.3–10). Meanwhile, PhN₂⁺Cl⁻ couples para to phenol strictly at mildly alkaline pH 9–10 to yield orange p-hydroxyazobenzene.',
    hintMeaning: 'Para-electrophilic condensations of phenol: H₂SO₄ with phthalic anhydride gives Phenolphthalein; pH 9–10 with PhN₂⁺ gives orange azo dye.',
    mechanismChain: '2 PhOH + phthalic anhydride (H₂SO₄) → Phenolphthalein (Base → pink dianion) | PhO⁻ + PhN₂⁺ (pH 9–10) → orange p-HO—C₆H₄—N=N—Ph',
    jeeWatchOut: 'Phenol + ArN₂⁺ needs pH 9–10 (too high pH > 12 turns PhN₂⁺ into inactive diazotate); Aniline + ArN₂⁺ needs pH 4–5 (mildly acidic)! Also in extreme NaOH (pH > 13), pink phenolphthalein fades back to colorless.',
    compareNote: 'Replacing Phenol with Resorcinol in phthalic anhydride condensation yields green-fluorescent Fluorescein.',
    socraticNudge: 'Verify both optimal coupling pH (phenol = 9–10, aniline = 4–5) and whether both para carbons on phenol stay free.',
    smiles: 'O=C1OC(c2ccc(O)cc2)(c2ccc(O)cc2)c2ccccc12',
    formula: 'C₂₀H₁₄O₄',
  },
  {
    id: 'victor-meyer',
    aliases: ['victor meyer', 'nitrolic acid', 'pseudonitrole', 'agno2', 'rbc test'],
    kind: 'concept',
    headline: 'Victor Meyer Test ("1° Red · 2° Blue · 3° Colorless")',
    coreMeaning: 'Converts R—OH → R—I (Red P/I₂) → R—NO₂ (AgNO₂), then reacts with HNO₂ and aq. KOH. 1° R—CH₂NO₂ (2 α-H) forms blood-RED nitrolic acid salt; 2° R₂CHNO₂ (1 α-H) forms BLUE pseudonitrole; 3° R₃CNO₂ (0 α-H) gives NO reaction (COLORLESS).',
    hintMeaning: 'Counts α-hydrogens on the nitroalkane carbon: 1° (2 α-H) → Red, 2° (1 α-H) → Blue, 3° (0 α-H) → Colorless.',
    mechanismChain: 'ROH + P/I₂ → RI + AgNO₂ → R—NO₂ → HNO₂ → 1° Red nitrolic salt / 2° Blue pseudonitrole / 3° Colorless',
    jeeWatchOut: 'Step 2 MUST use AgNO₂ (soft covalent Ag⁺–O steers attack from N → nitroalkane R—NO₂), never KNO₂ (which yields alkyl nitrite R—ONO)!',
    compareNote: 'Unlike Lucas test (speed test on 3° vs 2° vs 1° solubility), Victor Meyer gives distinct visual colors in KOH.',
    socraticNudge: 'Check the degree of the carbinol carbon and how many α-hydrogens stay available after forming R—NO₂.',
    formula: 'P/I₂ → AgNO₂ → HNO₂ → KOH',
  },
  {
    id: 'zinc-dust-phenol',
    aliases: ['zn dust', 'zinc dust', 'deoxygenation', 'cresol + zn'],
    kind: 'reagent',
    headline: 'Zinc Dust Distillation of Phenols (Ar—OH → Ar—H)',
    coreMeaning: 'Heating phenol or substituted phenols with metallic Zn dust breaks the strong sp² C—OH bond to deliver the deoxygenated aromatic hydrocarbon + ZnO. Crucially, Zn dust strips ONLY the phenolic —OH while leaving —CH₃, —CHO, and —COOH intact.',
    hintMeaning: 'Specifically replaces phenolic —OH with —H (+ ZnO) without touching alkyl side chains or aldehydes/acids.',
    mechanismChain: 'Ar—OH + Zn dust (Δ) → Ar—H + ZnO (e.g. Salicylaldehyde → Benzaldehyde; p-Cresol → Toluene)',
    jeeWatchOut: 'Do NOT confuse Zn dust (removes ONLY phenolic —OH) with Red P/HI (reduces everything to alkane) or Soda-lime (decarboxylates —COOH)!',
    compareNote: 'Salicylic acid + Zn dust → Benzoic acid; Salicylic acid + Soda-lime → Phenol!',
    socraticNudge: 'Identify which oxygen belongs strictly to phenolic —OH vs. —CHO or —CH₃.',
    formula: 'Zn dust / Δ → −ZnO',
  },
  {
    id: 'meinwald-spiro',
    aliases: ['meinwald', '1-oxaspiro', 'spiro-epoxide', 'bf3·oet2', 'bf3', 'cyclopentanecarbaldehyde'],
    kind: 'concept',
    headline: 'Meinwald Epoxide Rearrangement (BF₃·OEt₂)',
    coreMeaning: 'Lewis-acid coordination (BF₃·OEt₂) opens an epoxide by cleaving whichever C—O bond generates the MORE stable carbocation FIRST (3°/benzylic > 2° > 1°). The adjacent group with highest migratory aptitude (H > Ar > alkyl) then executes a rapid 1,2-shift to form an aldehyde or ketone.',
    hintMeaning: 'First break the C—O bond that builds the better carbocation; second migrate the best-shifting group onto that positive carbon.',
    mechanismChain: '1-Oxaspiro[2.4]heptane + BF₃ → 3° spiro C1⁺—CH₂OBF₃⁻ → 1,2-H⁻ shift → Cyclopentanecarbaldehyde',
    jeeWatchOut: 'In 1-oxaspiro[2.4]heptane + BF₃, 3° C1—O breaks first (never 1° CH₂—O), so 1,2-H⁻ shifts to give cyclopentanecarbaldehyde — NOT cyclohexanone!',
    compareNote: 'Strong nucleophile/halide opening attacks the LESS hindered CH₂ first via Sₙ2 instead of forming C1⁺.',
    socraticNudge: 'Break the C—O bond that stabilizes positive charge best first, then shift H⁻ from the carbon holding oxygen.',
    formula: 'BF₃·OEt₂ (Meinwald shift)',
  },

  /* ===== HIGH-YIELD EXPANDED JEE REAGENTS & MECHANISMS ===== */
  {
    id: 'socl2-halogenation',
    aliases: ['socl2', 'thionyl chloride', 'darzen', 'darzens', 'sni', 'pyridine / socl2', 'socl2 / pyridine', 'pbr3', 'pcl5'],
    kind: 'reagent',
    headline: 'SOCl₂ (Sₙi Retention) vs. SOCl₂ / Pyridine & PBr₃ (Sₙ2 Inversion)',
    coreMeaning: 'Neat thionyl chloride (SOCl₂) converts chiral alcohols to alkyl chlorides via an internal Sₙi ion-pair shift with 100% RETENTION of configuration. Adding Pyridine intercepts HCl and releases free Cl⁻, flipping the pathway to backside Sₙ2 with 100% INVERSION (matching PBr₃ and PCl₅).',
    hintMeaning: 'Solvent/base additive dictates whether chlorination proceeds via frontside internal shift (retention) or backside nucleophilic attack (inversion).',
    mechanismChain: 'R—OH + SOCl₂ (neat) → R—O—SOCl → [R⁺ Cl⁻·SO₂] → RETENTION (Sₙi) | + Pyridine → PyH⁺Cl⁻ → backside Sₙ2 INVERSION',
    jeeWatchOut: 'Classic stereochemistry trap: same chiral alcohol gives opposite enantiomers with SOCl₂ alone (retention) vs. SOCl₂ + Pyridine or PBr₃ (inversion)!',
    compareNote: 'For 1°/2° alcohols, PBr₃ also gives clean Sₙ2 inversion + gas-free H₃PO₃ byproduct, avoiding carbocation rearrangements.',
    socraticNudge: 'Look closely for "Pyridine" alongside SOCl₂ — does Cl⁻ stay trapped on the same face or attack freely from the back?',
    formula: 'SOCl₂ (± Pyridine)',
  },
  {
    id: 'gilman-reagent',
    aliases: ['gilman', 'r2culi', 'cuprate', 'organocuprate', 'me2culi', 'ph2culi'],
    kind: 'reagent',
    headline: 'Gilman Organocuprate (R₂CuLi · Soft Nucleophile)',
    coreMeaning: 'Much softer and less basic than Grignard (RMgX). With acid chlorides (RCOCl), Gilman delivers ONE R group and STOPS cleanly at the ketone! With α,β-unsaturated carbonyls (enones), it chooses soft 1,4-conjugate Michael addition instead of 1,2-carbonyl attack.',
    hintMeaning: 'A soft organometallic reagent that reacts once with acid chlorides to stop at ketones and prefers 1,4-conjugate attack on enones.',
    mechanismChain: 'RCOCl + R′₂CuLi (−78 °C) → R—CO—R′ (stops at ketone) | Enone + R₂CuLi → 1,4-conjugate adduct → H₃O⁺',
    jeeWatchOut: 'Gilman reagent does NOT touch esters, aldehydes (slower than acyl Cl), ketones (unless enone 1,4), or carboxylic acids, cleanly halting acid chlorides at ketones where RMgX over-adds twice!',
    compareNote: 'Grignard (RMgX) + RCOCl (excess) → 3° alcohol; Gilman (R₂CuLi) + RCOCl → ketone! In enones: RMgX/RLi → 1,2-addition; R₂CuLi → 1,4-addition.',
    socraticNudge: 'Contrast hard vs. soft reactivity: does this organometallic attack twice at C=O (3° alcohol) or stop once at the ketone / 1,4-site?',
    formula: 'R₂CuLi / Et₂O (−78 °C)',
  },
  {
    id: 'mozingo-desulfurization',
    aliases: ['mozingo', 'raney ni', 'raney nickel', 'hsch2ch2sh', 'ethane-1,2-dithiol', 'thioacetal'],
    kind: 'reagent',
    headline: 'Mozingo Neutral Deoxygenation (HSCH₂CH₂SH / H⁺ → Raney Ni)',
    coreMeaning: 'Two-step NEUTRAL alternative to Clemmensen and Wolff–Kishner: protects C=O as a cyclic thioacetal using ethane-1,2-dithiol (HSCH₂CH₂SH / BF₃·OEt₂ or H⁺), then desulfurizes cleanly with Raney Ni / H₂ to CH₂ — sparing BOTH acid-sensitive acetals/3° alcohols AND base-sensitive esters/halides.',
    hintMeaning: 'Converts C=O to —CH₂— under essentially neutral conditions so acid- and base-sensitive groups both survive.',
    mechanismChain: 'R₂C=O + HSCH₂CH₂SH / H⁺ → cyclic dithiolane → Raney Ni / H₂ → R₂CH₂',
    jeeWatchOut: 'Pick Mozingo whenever a keto-substrate contains BOTH an acid-sensitive group (like 3° —OH) AND a base-sensitive group (like —COOR or —Br)!',
    compareNote: 'Clemmensen = strongly acidic; Wolff–Kishner = strongly basic; Mozingo = mild/neutral.',
    socraticNudge: 'Check if strong acid (HCl) OR strong base (KOH, Δ) would destroy another functional group elsewhere in the molecule.',
    formula: '1. (CH₂SH)₂  2. Raney Ni',
  },
  {
    id: 'rosenmund-stephen',
    aliases: ['rosenmund', 'pd/baso4', 'pd-baso4', 'stephen', 'sncl2 / hcl', 'sncl2/hcl', 'lindlar'],
    kind: 'reagent',
    headline: 'Controlled Aldehyde Synthesis (Rosenmund & Stephen)',
    coreMeaning: 'Poisoned Lindlar/Rosenmund catalyst (H₂ / Pd–BaSO₄, S) stops acid chloride reduction strictly at R—CHO without over-reducing to R—CH₂OH (and reduces alkynes strictly to CIS-alkenes). Stephen reduction (SnCl₂ / HCl, H₃O⁺) converts nitriles (R—C≡N) cleanly into aldehydes via aldimine salt hydrolysis.',
    hintMeaning: 'Deactivated catalytic or tin(II) reductions designed to stop halfway at the aldehyde or cis-alkene stage.',
    mechanismChain: 'Rosenmund: RCOCl + H₂/Pd–BaSO₄ → RCHO | Stephen: RCN + SnCl₂/HCl → [RCH=NH₂⁺] → H₃O⁺ → RCHO',
    jeeWatchOut: 'Formaldehyde (HCHO) CANNOT be made by Rosenmund reduction because formyl chloride (HCOCl) decomposes spontaneously at room temperature!',
    compareNote: 'DIBAL-H (−78 °C) reduces BOTH esters AND nitriles to aldehydes cleanly in one step.',
    socraticNudge: 'Look for Pd poisoned with BaSO₄/S or SnCl₂/HCl — both signal partial reduction stopping at the aldehyde/cis-alkene level.',
    formula: 'H₂ / Pd–BaSO₄ or SnCl₂/HCl',
  },
  {
    id: 'jones-oxidation',
    aliases: ['jones', 'jones reagent', 'cro3 / h2so4', 'cro3/h2so4', 'k2cr2o7 / h+', 'k2cr2o7/h2so4'],
    kind: 'reagent',
    headline: 'Jones & Dichromate Oxidation (CrO₃ / aq. H₂SO₄)',
    coreMeaning: 'Aqueous Cr(VI) oxidants (Jones reagent: CrO₃ / H₂SO₄ / aq. acetone; or K₂Cr₂O₇ / H₂SO₄) oxidize 1° alcohols ALL THE WAY to carboxylic acids (—COOH) via the aldehyde hydrate gem-diol, and 2° alcohols to ketones. Crucially, cold Jones reagent leaves isolated C=C double bonds untouched.',
    hintMeaning: 'An aqueous Cr(VI) oxidant where water hydrates the intermediate aldehyde into a gem-diol so oxidation proceeds completely to —COOH.',
    mechanismChain: '1° RCH₂OH + Cr(VI) → RCHO + H₂O ⇌ RCH(OH)₂ → Cr(VI) → RCOOH',
    jeeWatchOut: 'Because acetone–H₂SO₄ still has water, Jones reagent DOES NOT stop at the aldehyde — use anhydrous PCC or PDC in CH₂Cl₂ to isolate R—CHO!',
    compareNote: 'PCC/CH₂Cl₂ (no H₂O) → 1° alcohol stops at RCHO; Jones/aq. H₂SO₄ → 1° alcohol goes to RCOOH.',
    socraticNudge: 'Ask if water is present to hydrate the intermediate aldehyde into a gem-diol.',
    formula: 'CrO₃ / aq. H₂SO₄, acetone',
  },
  {
    id: 'nbs-allylic',
    aliases: ['nbs', 'n-bromosuccinimide', 'allylic bromination', 'benzylic bromination', 'wohl-ziegler'],
    kind: 'reagent',
    headline: 'NBS / hν (Allylic & Benzylic Radical Bromination)',
    coreMeaning: 'N-Bromosuccinimide maintains a very low, steady concentration of Br₂ under radical initiation (hν or ROOR). Instead of electrophilic addition across the C=C π bond, bromine selectively abstracts the weak allylic or benzylic C—H bond to yield a resonance-stabilized radical that gives allylic/benzylic substitution.',
    hintMeaning: 'Delivers low steady Br₂ for free-radical C—H substitution strictly at the C=C—CH or Ph—CH position while leaving the alkene intact.',
    mechanismChain: 'C=C—CH₂ + Br• → C=C—CH• (resonance hybrid!) + Br₂ → allylic bromide (C=C preserved!)',
    jeeWatchOut: 'Always inspect BOTH resonance contributors of an unsymmetrical allylic radical — the major NBS product puts the C=C double bond at the MORE substituted internal alkene!',
    compareNote: 'Br₂ / CCl₄ (high [Br₂], dark) → ionic anti-dibromide across C=C; NBS / hν → free-radical substitution adjacent to C=C!',
    socraticNudge: 'Locate every carbon directly next to C=C or benzene (sp³ α-CH), then check allylic radical resonance stability.',
    formula: 'NBS / CCl₄, hν',
  },
  {
    id: 'fries-claisen',
    aliases: ['fries rearrangement', 'claisen rearrangement', 'allyl phenyl ether', 'phenyl ester + alcl3', 'sigmatropic'],
    kind: 'concept',
    headline: 'Fries (Phenyl Ester + AlCl₃) & Claisen ([3,3]-Sigmatropic) Rearrangements',
    coreMeaning: 'In the Fries rearrangement, a phenolic ester + anhydrous AlCl₃ rearranges acylium onto the ring (low T/heat kinetic vs. thermodynamic: room/high T flips para vs. ortho depending on chelation). In the Claisen rearrangement, heating an allyl aryl ether triggers a concerted [3,3]-sigmatropic shift to o-allylphenol (inverting the allyl γ→α carbon!), switching to para if both ortho sites are blocked.',
    hintMeaning: 'Intramolecular migrations turning O-substituted phenols into C-substituted ortho/para phenolic ketones or allylphenols.',
    mechanismChain: 'Claisen: Ph—O—CH₂—CH=CHR (Δ) → concerted [3,3] ring → tautomerize → o-HO—C₆H₄—CH(R)—CH=CH₂',
    jeeWatchOut: 'With ¹⁴C isotopic labeling at the terminal =CH₂ of allyl phenyl ether in Claisen rearrangement, that labeled γ-carbon bonds DIRECTLY to the ortho ring carbon — proving allyl inversion!',
    compareNote: 'Only if BOTH ortho positions carry groups does Claisen execute a second [3,3] Cope shift to land at the para carbon (without inversion)!',
    socraticNudge: 'Count bonds [1,2,3] across C—O—C=C to find the exact carbon atom that becomes attached to the aromatic ortho position.',
    formula: 'AlCl₃ / Δ or [3,3] Δ',
  },
  {
    id: 'dehydration-alcohols',
    aliases: ['dehydration', 'conc. h2so4', 'saytzeff', 'zaitsev', 'carbocation rearrangement', 'al2o3', 'e1 dehydration'],
    kind: 'concept',
    headline: 'Acid-Catalyzed Alcohol Dehydration (3° > 2° > 1° & Ring Expansion)',
    coreMeaning: 'Conc. H₂SO₄ or H₃PO₄ protonates —OH to good leaving group —OH₂⁺, generating a carbocation (rate: 3° > 2° > 1°). The carbocation frequently undergoes 1,2-hydride, alkyl, or ring-expansion shifts to reach a 3°/allylic/benzylic minimum before losing β-H⁺ to form the Saytzeff (more-substituted) alkene.',
    hintMeaning: 'Proceeds through a carbocation intermediate whose rate matches cation stability and allows 1,2-shifts or ring expansions before β-elimination.',
    mechanismChain: 'R—OH + H⁺ → R—OH₂⁺ → (−H₂O) → R⁺ → [1,2-shift if more stable] → Saytzeff alkene (trans major)',
    jeeWatchOut: 'Watch temperature on ethanol + conc. H₂SO₄: 413 K (140 °C) gives diethyl ether via Sₙ2 (CH₃CH₂—O—CH₂CH₃), whereas 443 K (170 °C) eliminates to ethene! Also avoid carbocation shifts by using POCl₃ / Pyridine (E2)!',
    compareNote: 'Acidic H₂SO₄ = carbocation shifts + Saytzeff; POCl₃/Pyridine or Al₂O₃ = suppressed/no shift.',
    socraticNudge: 'After removing —OH₂⁺, stop and inspect adjacent carbons: can a 1,2-H⁻, 1,2-CH₃, or cyclobutyl→cyclopentyl shift create a more stable cation?',
    formula: 'H₂SO₄ / Δ (413 K vs 443 K)',
  },
];

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
};

function normalizeQuery(text: string): string {
  return text
    .trim()
    .replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .replace(/·/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, '-')
    .toLowerCase();
}

function hashShort(input: string): string {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36);
}

const REAGENT_SIGNAL_RE =
  /(?:^|[\s,;(])(:ccl2|chcl3|ccl4|naoh|koh|lialh4|libh4|nabh4|dibal-?h?|b2h6|bh3|pcc|pdc|mno2|rmgx|rmgbr|mgbr|fecl3|nahco3|kmno4|k2cr2o7|zn-hg|nh2nh2|h3o\+|ac2o|meoh|phona|phok|co2|i2\s*\/|h2so4|hio4|pb\(oac\)4|agno2|nano2|br2|hno3|bf3|socl2|pbr3|pcl5|r2culi|m-?cpba|cro3|nbs|sncl2|raney|zn\s*dust|573\s*k|400\s*k|413\s*k|443\s*k|200\s*°?c|-78\s*°?c)(?:$|[\s,;)/])/i;

const MOLECULE_SUFFIX_RE =
  /\b[a-z0-9,-]*(phenol|aldehyde|salicyl|aspirin|cresol|naphthol|pyrrole|indole|pyridine|quinoline|benzene|diene|epoxide|oxirane|ketone|acid|ester|alcohol|amide|nitrile|alkene|alkyne|cyclopropane|dienone|wintergreen|picric|tribromo|phenolphthalein|azobenzene|pseudonitrole|nitrolic|carbaldehyde|cumene|pinacol|lactone)\b/i;

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Checks if `needle` appears in `haystack` at clean token boundaries so short aliases
 * like "hi", "lah", "nbs", "co2", or "bf3" NEVER collide inside unrelated words ("which", "while").
 */
function hasTokenBoundedMatch(haystack: string, needle: string): boolean {
  if (!haystack || !needle) return false;
  if (haystack === needle) return true;
  const escaped = escapeRegExp(needle);
  const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
  return re.test(haystack);
}

function findAtlasMatches(normalizedText: string): AtlasEntry[] {
  const scored: Array<{ entry: AtlasEntry; score: number }> = [];

  for (const entry of CHEMISTRY_ATLAS) {
    let bestScore = 0;
    for (const rawAlias of entry.aliases) {
      const alias = normalizeQuery(rawAlias);
      if (!alias) continue;

      if (normalizedText === alias) {
        bestScore = Math.max(bestScore, 1000 + alias.length);
        continue;
      }

      if (hasTokenBoundedMatch(normalizedText, alias)) {
        // Longer specific phrases (e.g., "2,4,6-tribromophenol", "p-cresol") outrank short words ("phenol")
        bestScore = Math.max(bestScore, 500 + alias.length * 4);
      } else if (
        normalizedText.length >= 5 &&
        hasTokenBoundedMatch(alias, normalizedText)
      ) {
        bestScore = Math.max(bestScore, 250 + normalizedText.length * 2);
      } else if (
        alias.length >= 6 &&
        normalizedText.length >= 6 &&
        normalizedText.includes(alias)
      ) {
        bestScore = Math.max(bestScore, 120 + alias.length);
      }
    }

    if (bestScore > 0) {
      scored.push({ entry, score: bestScore });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.entry);
}

export interface InlineChemTermSpan {
  start: number;
  end: number;
  term: string;
  atlasId: string;
}

const GENERIC_INLINE_STOPWORDS = new Set([
  'acid',
  'base',
  'water',
  'alcohol',
  'alcohols',
  'ketone',
  'ketones',
  'aldehyde',
  'aldehydes',
  'ester',
  'esters',
  'ether',
  'ethers',
  'phenol',
  'phenols',
  'ring',
  'heat',
  'oxidation',
  'reduction',
  'hydration',
  'dehydration',
  'insertion',
  'polarity',
  'protonation',
  'active hydrogen',
]);

let cachedInlineAliasRegex: {
  aliases: Array<{ folded: string; atlasId: string }>;
} | null = null;

function getInlineTermCandidates(): Array<{ folded: string; atlasId: string }> {
  if (cachedInlineAliasRegex) return cachedInlineAliasRegex.aliases;
  const seen = new Set<string>();
  const list: Array<{ folded: string; atlasId: string }> = [];

  for (const entry of CHEMISTRY_ATLAS) {
    for (const rawAlias of entry.aliases) {
      const folded = rawAlias
        .trim()
        .replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
        .replace(/[’‘]/g, "'")
        .replace(/[–—]/g, '-')
        .toLowerCase();
      if (folded.length < 2 || GENERIC_INLINE_STOPWORDS.has(folded)) continue;
      // Short terms (<= 5 chars) must look like chemical formulas/symbols (digits, symbols, or uppercase-coded like THF/NBS/PCC/D2O/SN2)
      const isCompactChemCode =
        /[0-9+/\-():]/.test(folded) ||
        /^(rmgx|rmgbr|thf|d2o|et2o|nbs|pcc|pdc|dmso|dmf|lah|sni|sn1|sn2|ngp|e1cb|meoh|etoh|etod|phmgbr|ch3mgbr|lialh4|nabh4|dibal|fecl3|bf3|socl2|cro3|hio4|kmno4|agno2|nano2|h2so4)$/i.test(
          folded
        );
      if (folded.length <= 5 && !isCompactChemCode) continue;
      if (seen.has(folded)) continue;
      seen.add(folded);
      list.push({ folded, atlasId: entry.id });
    }
  }

  list.sort((a, b) => b.folded.length - a.folded.length);
  cachedInlineAliasRegex = { aliases: list };
  return list;
}

/**
 * Finds non-overlapping high-signal chemistry reagents, intermediates, and named concepts
 * inside lesson prose with exact 1:1 raw string start/end indices.
 */
export function findInlineChemTermMatches(
  rawText: string,
  maxTerms: number = 4
): InlineChemTermSpan[] {
  if (!rawText || rawText.length < 2) return [];
  // Strictly 1:1 length-preserving fold so indices map identically back to rawText
  const folded = rawText
    .replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, '-');

  const candidates = getInlineTermCandidates();
  const spans: InlineChemTermSpan[] = [];

  for (const cand of candidates) {
    if (spans.length >= maxTerms) break;
    const re = new RegExp(
      `(?:^|[^a-zA-Z0-9])(${escapeRegExp(cand.folded)})(?=$|[^a-zA-Z0-9])`,
      'gi'
    );
    let m: RegExpExecArray | null;
    while ((m = re.exec(folded)) !== null) {
      const fullIdx = m.index;
      const prefixLen = m[0].length - m[1].length;
      const start = fullIdx + prefixLen;
      const end = start + m[1].length;

      const overlaps = spans.some((s) => !(end <= s.start || start >= s.end));
      if (!overlaps) {
        spans.push({
          start,
          end,
          term: rawText.slice(start, end),
          atlasId: cand.atlasId,
        });
        break; // At most once per distinct alias per paragraph to stay uncluttered
      }
    }
  }

  spans.sort((a, b) => a.start - b.start);
  return spans;
}

/* ==================== FULL CURRICULUM KNOWLEDGE INDEXER ==================== */

interface IndexedCurriculumSnippet {
  id: string;
  lessonId: string;
  lessonLabel: string;
  title: string;
  text: string;
  normalized: string;
  kind: 'beat' | 'example' | 'question';
  ruleText: string;
  trapText?: string;
  steps?: string[];
  visualRef?: ExplainVisualRef;
}

let cachedCurriculumIndex: IndexedCurriculumSnippet[] | null = null;

function getCurriculumIndex(): IndexedCurriculumSnippet[] {
  if (cachedCurriculumIndex) return cachedCurriculumIndex;

  const items: IndexedCurriculumSnippet[] = [];

  for (const unit of COURSE_UNITS) {
    for (const node of unit.nodes) {
      const lessonLabel = `${node.code} · ${node.title}`;
      for (const step of node.steps) {
        if (step.type === 'concept') {
          const tl = TEACH_LESSONS[step.teachLessonId];
          if (!tl) continue;
          const topicKey = tl.id.replace(/^teach-/, '');
          tl.beats.forEach((beat, bIdx) => {
            const combined = `${tl.title} ${beat.kicker} ${beat.heading} ${beat.body} ${beat.keyPoint} ${tl.ruleSummary}`;
            items.push({
              id: `${node.id}:${beat.id}`,
              lessonId: node.id,
              lessonLabel,
              title: beat.heading,
              text: beat.body,
              normalized: normalizeQuery(combined),
              kind: 'beat',
              ruleText: beat.keyPoint || tl.ruleSummary,
              trapText: tl.ruleSummary,
              visualRef: {
                kind: 'lesson-beat',
                key: topicKey,
                beatIndex: bIdx,
                label: beat.heading,
              },
            });
          });
        } else if (step.type === 'worked-example') {
          const we = LESSON_WORKED_EXAMPLES[step.workedExampleId];
          if (!we) continue;
          const combined = `${we.title} ${we.problemStatement} ${we.substrateFormula} ${we.reagentAbove} ${we.productName} ${we.ruleSummary} ${we.steps.map((s) => `${s.label} ${s.detail}`).join(' ')}`;
          items.push({
            id: `${node.id}:${we.id}`,
            lessonId: node.id,
            lessonLabel,
            title: we.title,
            text: we.ruleSummary,
            normalized: normalizeQuery(combined),
            kind: 'example',
            ruleText: we.ruleSummary,
            steps: we.steps.map((s) => `${s.label}: ${s.detail}`),
            visualRef: {
              kind: 'worked-example',
              key: we.id,
              label: we.title,
            },
          });
        }
      }
    }
  }

  // Index curated JEE problem verdicts & traps for open-mode / post-check rich cross-references
  for (const q of ALL_QUESTIONS) {
    const combined = `${q.title} ${q.prompt} ${q.verdict} ${q.trapNote}`;
    items.push({
      id: `q:${q.id}`,
      lessonId: q.topic,
      lessonLabel: `${q.pdfNumber} · ${q.title}`,
      title: q.title,
      text: q.verdict,
      normalized: normalizeQuery(combined),
      kind: 'question',
      ruleText: q.verdict,
      trapText: q.trapNote,
      steps: [...q.solutionSteps],
      visualRef: {
        kind: 'mcq',
        key: q.solutionVisualKey || q.id,
        label: q.title,
      },
    });
  }

  cachedCurriculumIndex = items;
  return items;
}

const STOP_WORDS = new Set([
  'with', 'that', 'this', 'from', 'into', 'when', 'where', 'which', 'what',
  'because', 'while', 'whereas', 'therefore', 'since', 'only', 'both', 'each',
  'more', 'most', 'less', 'than', 'then', 'over', 'under', 'gives', 'give',
  'form', 'forms', 'react', 'reacts', 'group', 'groups', 'bond', 'carbon',
  'ring', 'major', 'product', 'lesson', 'step', 'explain', 'chemistry',
]);

function extractSearchKeywords(normalizedText: string): string[] {
  return Array.from(
    new Set(
      normalizedText
        .split(/[^a-z0-9+\-]+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 3 && !STOP_WORDS.has(t))
    )
  ).slice(0, 12);
}

function searchCurriculumMatches(
  normalizedText: string,
  lessonId: string,
  maxMatches: number = 3
): IndexedCurriculumSnippet[] {
  const index = getCurriculumIndex();
  const keywords = extractSearchKeywords(normalizedText);
  if (keywords.length === 0) return [];

  const scored: Array<{ item: IndexedCurriculumSnippet; score: number }> = [];
  for (const item of index) {
    let score = 0;
    if (normalizedText.length >= 18 && item.normalized.includes(normalizedText.slice(0, 40))) {
      score += 80;
    }
    for (const kw of keywords) {
      if (hasTokenBoundedMatch(item.normalized, kw)) {
        score += kw.length >= 6 ? 16 : 10;
      }
    }
    if (score > 0 && item.lessonId === lessonId) {
      score += 22; // Prefer the active lesson's own beats & examples cleanly
    }
    if (score >= 16) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, maxMatches).map((s) => s.item);
}

/**
 * <1 ms deterministic two-signal classifier (Query Shape × Active Lesson Zone).
 */
export function classifySelection(
  rawText: string,
  zone: StudyZone,
  lessonId: string,
  lens: ExplainLens = 'default'
): SelectionClassification {
  const normalizedText = normalizeQuery(rawText);
  const wordCount = normalizedText ? normalizedText.split(/\s+/).length : 0;
  const isSpoilerLocked =
    zone === 'question-locked' || zone === 'example-locked';
  const matches = findAtlasMatches(normalizedText);

  let queryKind: QueryKind = 'concept';
  if (wordCount >= 5) {
    queryKind = 'sentence';
  } else if (
    matches.length > 0 &&
    matches[0].aliases.some((a) => normalizeQuery(a) === normalizedText)
  ) {
    queryKind = matches[0].kind;
  } else if (REAGENT_SIGNAL_RE.test(normalizedText)) {
    queryKind = 'reagent';
  } else if (MOLECULE_SUFFIX_RE.test(normalizedText)) {
    queryKind = 'molecule';
  } else if (matches.length > 0) {
    queryKind = matches[0].kind;
  } else if (wordCount >= 4) {
    queryKind = 'sentence';
  }

  // Strictly separate spoiler-locked cache keys from open theory/solution keys!
  const scopeTag = isSpoilerLocked ? 'hint' : 'open';
  const safeLesson =
    lessonId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 32) || 'lesson';
  const cacheKey = `${safeLesson}_${scopeTag}_${lens}_${hashShort(normalizedText)}`;

  return {
    normalizedText,
    queryKind,
    isSpoilerLocked,
    cacheKey,
    matchedAtlasKeys: matches.map((m) => m.id),
  };
}

/* ==================== BROWSER-ONLY EXPLAIN CACHE ==================== */

const MAX_LOCAL_CACHE = 250;

function readExplainCacheMap(): Record<string, ChemistryLensResult> {
  const raw = safeGetItem(STUDY_STORAGE_KEYS.EXPLAIN_CACHE);
  if (!raw) return {};
  try {
    return sanitizeRecord<ChemistryLensResult>(JSON.parse(raw));
  } catch {
    return {};
  }
}

function writeExplainCacheMap(map: Record<string, ChemistryLensResult>): void {
  const keys = Object.keys(map);
  if (keys.length > MAX_LOCAL_CACHE) {
    const sorted = keys.sort(
      (a, b) => (map[a]?.savedAt ?? 0) - (map[b]?.savedAt ?? 0)
    );
    for (let i = 0; i < sorted.length - MAX_LOCAL_CACHE; i++) {
      delete map[sorted[i]];
    }
  }
  safeSetItem(STUDY_STORAGE_KEYS.EXPLAIN_CACHE, JSON.stringify(map));
}

export function getSavedExplanationCount(): number {
  return Object.keys(readExplainCacheMap()).length;
}

export function removeAllSavedExplanations(): void {
  safeRemoveItem(STUDY_STORAGE_KEYS.EXPLAIN_CACHE);
}

export function saveExplanationToLocalCache(result: ChemistryLensResult): void {
  const map = readExplainCacheMap();
  map[result.cacheKey] = { ...result, fromCache: true, savedAt: Date.now() };
  writeExplainCacheMap(map);
}

export function getExplanationFromLocalCache(
  cacheKey: string
): ChemistryLensResult | null {
  const map = readExplainCacheMap();
  return map[cacheKey] ?? null;
}

/* ==================== FRAME-1 INSTANT CLIENT RESOLVER ==================== */

export interface ExplainRequestContext {
  selectedText: string;
  zone: StudyZone;
  lessonId: string;
  lessonTitle: string;
  surroundingText?: string;
  selectionScope?: SelectionScope;
  questionHint?: string;
  lens?: ExplainLens;
  queryKindOverride?: QueryKind;
}

function splitPathwaySteps(chain?: string): string[] {
  if (!chain) return [];
  return chain
    .split(/\|/)
    .flatMap((part) => part.split('→'))
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 7);
}

function extractSentencesAndCausalClauses(text: string): {
  sentences: string[];
  contrastClauses: string[];
  reasonClause?: string;
} {
  const clean = text.trim().replace(/\s+/g, ' ');
  const sentences = clean
    .split(/(?<=[.!?])\s+(?=[A-Z0-9(:])/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const contrastClauses: string[] = [];
  let reasonClause: string | undefined;

  for (const s of sentences) {
    if (/\b(because|since|therefore|hence|thus|due to|driving force)\b/i.test(s)) {
      reasonClause = reasonClause ?? s;
    }
    if (/\b(whereas|while|however|unlike|instead|but|never|contrast)\b/i.test(s)) {
      contrastClauses.push(s);
    }
  }

  return { sentences, contrastClauses, reasonClause };
}

function buildAtlasStructuredBlock(
  primary: AtlasEntry,
  matchedEntries: AtlasEntry[],
  curriculumSnippets: IndexedCurriculumSnippet[],
  rawSelectedText: string,
  effectiveKind: QueryKind
): StructuredExplainBlock {
  const isLongPassage =
    effectiveKind === 'sentence' || rawSelectedText.trim().length >= 90;

  if (isLongPassage) {
    const { sentences, contrastClauses, reasonClause } =
      extractSentencesAndCausalClauses(rawSelectedText);

    const otherActors = matchedEntries
      .slice(1, 3)
      .map((m) => `${m.headline.split('(')[0].trim()} (${m.hintMeaning})`)
      .join(' • ');

    const quickSummary =
      sentences.length >= 2
        ? `Core takeaway across this ${sentences.length}-sentence block: ${primary.coreMeaning}`
        : primary.coreMeaning;

    const keyRule =
      reasonClause && matchedEntries.length > 1
        ? `Passage mechanism link: ${reasonClause} — ${primary.hintMeaning}`
        : curriculumSnippets[0]?.ruleText ?? primary.hintMeaning;

    const pathwaySteps: string[] = [
      ...splitPathwaySteps(primary.mechanismChain),
      ...(matchedEntries[1]
        ? [`Paired factor — ${matchedEntries[1].headline.split('(')[0].trim()}: ${matchedEntries[1].mechanismChain}`]
        : []),
    ].slice(0, 6);

    const comparisonRows: Array<{ label: string; detail: string }> = [
      { label: primary.headline, detail: primary.hintMeaning },
    ];
    if (primary.compareNote) {
      comparisonRows.push({ label: 'Selectivity Contrast', detail: primary.compareNote });
    }
    if (otherActors) {
      comparisonRows.push({ label: 'Also Referenced Here', detail: otherActors });
    } else if (contrastClauses[0]) {
      comparisonRows.push({ label: 'Passage Contrast', detail: contrastClauses[0] });
    }

    const watchOut =
      primary.jeeWatchOut ??
      curriculumSnippets.find((s) => s.trapText)?.trapText ??
      'Watch reagent stoichiometry, solvent polarity, and adjacent blocking groups.';

    return {
      quickSummary,
      keyRule,
      pathwaySteps,
      comparisonRows,
      watchOut,
    };
  }

  const firstSentence =
    primary.coreMeaning.split(/(?<=[.!?])\s+/)[0] || primary.coreMeaning;
  const secondary = matchedEntries[1];

  const comparisonRows: Array<{ label: string; detail: string }> = [
    { label: primary.headline, detail: primary.hintMeaning },
  ];
  if (primary.compareNote) {
    comparisonRows.push({
      label: 'Key Contrast',
      detail: primary.compareNote,
    });
  }
  if (secondary && secondary.id !== primary.id) {
    comparisonRows.push({
      label: secondary.headline,
      detail: secondary.hintMeaning,
    });
  }

  return {
    quickSummary: firstSentence,
    keyRule: primary.hintMeaning,
    pathwaySteps: splitPathwaySteps(primary.mechanismChain),
    comparisonRows,
    watchOut:
      primary.jeeWatchOut ??
      curriculumSnippets.find((s) => s.trapText)?.trapText ??
      'Always verify stoichiometry, solvent polarity, and blocking substituents before finalizing the product.',
  };
}

export function ensureStructuredResult(
  result: ChemistryLensResult
): ChemistryLensResult {
  if (result.isHintMode) {
    if (result.hintLayers) return result;
    return {
      ...result,
      hintLayers: {
        focusCue: result.coreMeaning,
        principleCue:
          result.socraticNudge ??
          'Check electronic activation and steric accessibility at each reactive center.',
        safeguardCue:
          result.secondNudge ??
          'Verify whether an acidic proton, solvent shift, or blocking substituent alters selectivity.',
      },
    };
  }
  if (result.structured) return result;

  const firstSentence =
    result.coreMeaning.split(/(?<=[.!?])\s+/)[0] || result.coreMeaning;
  return {
    ...result,
    structured: {
      quickSummary: firstSentence,
      keyRule: result.coreMeaning,
      pathwaySteps: splitPathwaySteps(result.mechanismChain),
      comparisonRows: result.compareNote
        ? [
            { label: result.headline, detail: firstSentence },
            { label: 'Key Contrast', detail: result.compareNote },
          ]
        : [{ label: result.headline, detail: firstSentence }],
      watchOut:
        result.jeeWatchOut ??
        'Double-check reagent stoichiometry, medium acidity/basicity, and workup.',
    },
  };
}

/**
 * Resolves frame-1 explanation synchronously in <5 ms with ZERO network delay.
 * Produces structured layered sections + strict spoiler-locked 3-layer hints.
 */
export function resolveInstantChemistryLens(
  req: ExplainRequestContext
): ChemistryLensResult {
  const lens: ExplainLens = req.lens ?? 'default';
  const scope: SelectionScope =
    req.selectionScope ??
    inferSelectionScope(req.selectedText, req.surroundingText ?? req.selectedText);
  const baseCls = classifySelection(req.selectedText, req.zone, req.lessonId, lens);
  const effectiveKind = req.queryKindOverride ?? baseCls.queryKind;
  const cacheKey = req.queryKindOverride
    ? `${baseCls.cacheKey}_${req.queryKindOverride}`
    : baseCls.cacheKey;

  // 1. Check browser cache first (respecting spoiler-lock and scope accuracy!)
  const cached = getExplanationFromLocalCache(cacheKey);
  if (
    cached &&
    (!baseCls.isSpoilerLocked || cached.isHintMode) &&
    (cached.selectionScope ?? 'word') === scope
  ) {
    const preservedLabel =
      cached.sourceLabel === 'Built-in Atlas' ||
      cached.sourceLabel === 'Curriculum Index' ||
      cached.sourceLabel === 'Hint Lens'
        ? cached.sourceLabel
        : 'Saved Cache';
    return ensureStructuredResult({
      ...cached,
      selectionScope: scope,
      fromCache: true,
      sourceLabel: preservedLabel,
      needsAsyncHydration: false,
    });
  }

  const matchedEntries = baseCls.matchedAtlasKeys
    .map((id) => CHEMISTRY_ATLAS.find((e) => e.id === id))
    .filter((e): e is AtlasEntry => Boolean(e));

  const primary = matchedEntries[0];

  // 2. STRICT SPOILER-FREE HINT MODE (inside unanswered questions or locked guided examples)
  // NEVER attaches curriculum answers, verdicts, or solution visualRefs!
  if (baseCls.isSpoilerLocked) {
    if (primary) {
      const secondaryHint =
        matchedEntries[1] && matchedEntries[1].id !== primary.id
          ? ` Also consider ${matchedEntries[1].headline.split('(')[0].trim()}: ${matchedEntries[1].hintMeaning}`
          : '';
      return ensureStructuredResult({
        cacheKey,
        queryText: req.selectedText,
        zone: req.zone,
        queryKind: effectiveKind,
        selectionScope: scope,
        lens,
        isHintMode: true,
        headline: primary.headline,
        coreMeaning: `${primary.hintMeaning}${secondaryHint}`,
        socraticNudge: primary.socraticNudge,
        secondNudge: req.questionHint,
        hintLayers: {
          focusCue: `${primary.hintMeaning}${secondaryHint}`,
          principleCue: primary.socraticNudge,
          safeguardCue:
            req.questionHint ??
            'Check steric blocking, leaving group stability, and medium pH before picking.',
        },
        detectedEntities: matchedEntries.slice(0, 3).map((e) => e.headline.split('(')[0].trim()),
        formula: primary.formula,
        pka: primary.pka,
        // Never leak product structure or visual diagram in Hint mode
        smiles: primary.kind === 'reagent' ? primary.smiles : undefined,
        sourceLabel: 'Hint Lens',
        needsAsyncHydration: false,
        savedAt: Date.now(),
      });
    }

    const topicFallback = req.lessonTitle
      ? findAtlasMatches(req.lessonTitle)[0]
      : undefined;

    if (topicFallback) {
      return ensureStructuredResult({
        cacheKey,
        queryText: req.selectedText,
        zone: req.zone,
        queryKind: effectiveKind,
        selectionScope: scope,
        lens,
        isHintMode: true,
        headline: `${topicFallback.headline} (Hint)`,
        coreMeaning: topicFallback.hintMeaning,
        socraticNudge: topicFallback.socraticNudge,
        secondNudge: req.questionHint,
        hintLayers: {
          focusCue: topicFallback.hintMeaning,
          principleCue: topicFallback.socraticNudge,
          safeguardCue:
            req.questionHint ??
            topicFallback.jeeWatchOut ??
            'Watch reagent stoichiometry, solvent, and protecting/blocking groups.',
        },
        detectedEntities: [topicFallback.headline.split('(')[0].trim()],
        formula: topicFallback.formula,
        pka: topicFallback.pka,
        sourceLabel: 'Hint Lens',
        needsAsyncHydration: false,
        savedAt: Date.now(),
      });
    }

    return ensureStructuredResult({
      cacheKey,
      queryText: req.selectedText,
      zone: req.zone,
      queryKind: effectiveKind,
      selectionScope: scope,
      lens,
      isHintMode: true,
      headline:
        scope === 'paragraph'
          ? 'Spoiler-Free Passage Clues'
          : 'Spoiler-Free Question Hint',
      coreMeaning:
        'Focus on the reactive site, reagent selectivity, and whether any blocking or acidic group changes the pathway before choosing a structure.',
      socraticNudge:
        'Ask: what reactive intermediate does the reagent generate, and which position on the substrate is both electronically activated and sterically open?',
      secondNudge: req.questionHint,
      hintLayers: {
        focusCue:
          'Pinpoint the functional group being transformed and whether an acidic H reacts first.',
        principleCue:
          'Ask: what reactive intermediate forms (Sₙ1/Sₙ2/concerted shift) and which site is favored?',
        safeguardCue:
          req.questionHint ??
          'Verify aqueous vs. anhydrous conditions and check for ortho/para steric blocks.',
      },
      sourceLabel: 'Hint Lens',
      needsAsyncHydration: false,
      savedAt: Date.now(),
    });
  }

  // Cross-reference full curriculum (beats, worked examples, MCQs) ONLY in Open Mode!
  const curriculumSnippets = searchCurriculumMatches(
    baseCls.normalizedText,
    req.lessonId,
    3
  );
  const topVisualRef = curriculumSnippets.find((s) => s.visualRef)?.visualRef;
  const lessonConnections = curriculumSnippets
    .slice(0, 2)
    .map((s) => ({
      lessonLabel: s.lessonLabel,
      snippet: s.ruleText,
    }));

  // 3. OPEN THEORY / REVEALED EXAMPLE / POST-CHECK SOLUTION — ATLAS MATCHED
  if (primary) {
    let coreMeaning = primary.coreMeaning;
    if (lens === 'compare' && primary.compareNote) {
      coreMeaning = primary.compareNote;
    } else if (lens === 'trap' && primary.jeeWatchOut) {
      coreMeaning = primary.jeeWatchOut;
    } else if (lens === 'mechanism') {
      coreMeaning = `Mechanistic pathway for ${primary.headline}: ${primary.mechanismChain}. ${primary.coreMeaning}`;
    } else if (effectiveKind === 'sentence' && matchedEntries.length > 1) {
      const secondary = matchedEntries[1];
      coreMeaning = `${primary.coreMeaning} Connected here with ${secondary.headline}: ${secondary.hintMeaning}`;
    }

    const structured = buildAtlasStructuredBlock(
      primary,
      matchedEntries,
      curriculumSnippets,
      req.selectedText,
      effectiveKind
    );

    const result: ChemistryLensResult = {
      cacheKey,
      queryText: req.selectedText,
      zone: req.zone,
      queryKind: effectiveKind,
      selectionScope: scope,
      lens,
      isHintMode: false,
      headline:
        scope === 'paragraph' && matchedEntries.length > 1
          ? `${primary.headline.split('(')[0].trim()} & Passage Breakdown`
          : primary.headline,
      coreMeaning,
      mechanismChain: primary.mechanismChain,
      jeeWatchOut: primary.jeeWatchOut,
      compareNote: primary.compareNote,
      structured,
      detectedEntities: matchedEntries
        .slice(0, 4)
        .map((e) => e.headline.split('(')[0].trim()),
      lessonConnections:
        lessonConnections.length > 0 ? lessonConnections : undefined,
      visualRef: topVisualRef,
      smiles: primary.smiles,
      formula: primary.formula,
      pka: primary.pka,
      sourceLabel: 'Built-in Atlas',
      needsAsyncHydration: false,
      savedAt: Date.now(),
    };
    saveExplanationToLocalCache(result);
    return result;
  }

  // 4. OPEN MODE — CURRICULUM INDEX HIT (when outside Micro-Atlas yet grounded inside the 35 lessons / 390+ problems!)
  const bestCurr = curriculumSnippets[0];
  if (bestCurr) {
    const pathwaySteps =
      bestCurr.steps && bestCurr.steps.length > 0
        ? bestCurr.steps.slice(0, 5)
        : [bestCurr.ruleText];
    const compareRows = curriculumSnippets.map((s) => ({
      label: s.lessonLabel,
      detail: s.ruleText,
    }));

    const result: ChemistryLensResult = {
      cacheKey,
      queryText: req.selectedText,
      zone: req.zone,
      queryKind: effectiveKind,
      selectionScope: scope,
      lens,
      isHintMode: false,
      headline: bestCurr.title,
      coreMeaning: bestCurr.text,
      mechanismChain: pathwaySteps.join(' → '),
      jeeWatchOut: bestCurr.trapText,
      structured: {
        quickSummary: bestCurr.text,
        keyRule: bestCurr.ruleText,
        pathwaySteps,
        comparisonRows: compareRows,
        watchOut:
          bestCurr.trapText ??
          'Verify stoichiometry, solvent medium, and stereochemical/regiochemical selectivity in this lesson.',
      },
      lessonConnections,
      visualRef: topVisualRef,
      sourceLabel: 'Curriculum Index',
      needsAsyncHydration:
        effectiveKind === 'molecule' || effectiveKind === 'reagent',
      savedAt: Date.now(),
    };
    saveExplanationToLocalCache(result);
    return result;
  }

  // 5. UNMATCHED PHRASE / SENTENCE / NOVEL MOLECULE -> CAUSAL DECOMPOSITION + OPT-IN PUBCHEM/WIKI
  const canHydratePubChem =
    (effectiveKind === 'molecule' || effectiveKind === 'reagent') &&
    scope === 'word';
  const canHydrateWiki = effectiveKind === 'concept' && scope === 'word';
  const cleanTerm = req.selectedText.trim().replace(/\s+/g, ' ').slice(0, 68);
  const { sentences, contrastClauses, reasonClause } =
    extractSentencesAndCausalClauses(req.selectedText);

  const fallbackSummary =
    effectiveKind === 'sentence'
      ? reasonClause ??
        sentences[0] ??
        `This passage inside "${req.lessonTitle}" links reagent conditions directly to chemoselective or stereoselective control.`
      : effectiveKind === 'reagent'
        ? `"${cleanTerm}" serves as a controlling reagent or condition in "${req.lessonTitle}". Track whether it supplies hydride, stabilizes a transition state, or shifts leaving-group polarity.`
        : effectiveKind === 'molecule'
          ? `"${cleanTerm}" acts as a substrate or intermediate in "${req.lessonTitle}". Inspect its highest-electron-density / electrophilic centers and steric crowding.`
          : `"${cleanTerm}" highlights a key selectivity principle in "${req.lessonTitle}".`;

  const structured: StructuredExplainBlock = {
    quickSummary: fallbackSummary,
    keyRule:
      contrastClauses[0] ??
      req.surroundingText?.trim().slice(0, 200) ??
      'Match functional group reactivity, solvent polarity, and steric hindrance step by step.',
    pathwaySteps:
      sentences.length > 1
        ? sentences.slice(0, 4)
        : [
            'Identify the reactive functional group (nucleophile, electrophile, or leaving group)',
            'Check reaction medium (protic vs. anhydrous, acidic vs. basic, temperature)',
            'Predict regioselectivity / stereochemistry and verify final workup',
          ],
    comparisonRows: [
      {
        label: `Selection Scope · ${scope}`,
        detail: `Analyzed as ${effectiveKind} inside "${req.lessonTitle}".`,
      },
      ...(contrastClauses[0]
        ? [{ label: 'Contrast Point', detail: contrastClauses[0] }]
        : []),
      {
        label: 'External Reference',
        detail: canHydratePubChem
          ? 'PubChem 2D structure & IUPAC lookup ready on request.'
          : canHydrateWiki
            ? 'Wikipedia chemistry summary available on request.'
            : 'Parsed locally without network latency.',
      },
    ],
    watchOut:
      'Use the Perspective tabs above or highlight a specific reagent/compound for an atom-by-atom contrast.',
  };

  return {
    cacheKey,
    queryText: req.selectedText,
    zone: req.zone,
    queryKind: effectiveKind,
    selectionScope: scope,
    lens,
    isHintMode: false,
    headline:
      scope === 'paragraph'
        ? `Passage Analysis · ${req.lessonTitle}`
        : cleanTerm,
    coreMeaning: fallbackSummary,
    mechanismChain: structured.pathwaySteps.join(' → '),
    structured,
    sourceLabel: 'Built-in Atlas',
    needsAsyncHydration: canHydratePubChem || canHydrateWiki,
    savedAt: Date.now(),
  };
}

/* ==================== FREE ZERO-QUOTA ASYNC HYDRATION (PUBCHEM & WIKIPEDIA) ==================== */

function sanitizeTermForPubChem(raw: string): string {
  return raw
    .trim()
    .replace(/[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch)
    .replace(/[→⇌↑↓·δ]/g, ' ')
    .replace(/[—–]/g, '')
    .replace(/[.,;:!?()[\]]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Fetches live 2D SMILES, molecular formula & IUPAC name from NIH PubChem PUG-REST (free, no key)
 * OR crisp summary from Wikipedia REST API (free, no key) for terms outside our local micro-atlas.
 */
export async function hydrateFreeChemistrySources(
  initial: ChemistryLensResult,
  signal?: AbortSignal
): Promise<ChemistryLensResult> {
  if (initial.isHintMode) {
    return initial;
  }

  const term = sanitizeTermForPubChem(initial.queryText);
  if (!term || term.length > 72) {
    return { ...initial, needsAsyncHydration: false };
  }

  // Route A: Molecule/Compound -> NIH PubChem PUG-REST (free, CORS-friendly, no key)
  if (initial.queryKind === 'molecule' || initial.queryKind === 'reagent') {
    try {
      const encoded = encodeURIComponent(term);
      const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encoded}/property/CanonicalSMILES,ConnectivitySMILES,MolecularFormula,MolecularWeight,IUPACName/JSON`;
      const res = await fetch(url, { signal });
      if (res.ok) {
        const json = (await res.json()) as {
          PropertyTable?: {
            Properties?: Array<{
              CanonicalSMILES?: string;
              ConnectivitySMILES?: string;
              MolecularFormula?: string;
              MolecularWeight?: string | number;
              IUPACName?: string;
            }>;
          };
        };
        const prop = json?.PropertyTable?.Properties?.[0];
        const smiles = prop?.CanonicalSMILES || prop?.ConnectivitySMILES;
        if (prop && (smiles || prop.MolecularFormula)) {
          const mw = prop.MolecularWeight
            ? ` · MW ${Number(prop.MolecularWeight).toFixed(1)}`
            : '';
          const summary = prop.IUPACName
            ? `IUPAC name: ${prop.IUPACName}${mw}.`
            : `Chemical compound (${prop.MolecularFormula ?? ''}${mw}) verified from PubChem.`;
          const enriched: ChemistryLensResult = {
            ...initial,
            headline: initial.queryText.trim(),
            coreMeaning: summary,
            structured: {
              quickSummary: summary,
              keyRule:
                initial.structured?.keyRule ??
                'Inspect functional groups on the resolved 2D structure.',
              pathwaySteps: initial.structured?.pathwaySteps ?? [],
              comparisonRows: [
                ...(prop.MolecularFormula
                  ? [{ label: 'Formula', detail: `${prop.MolecularFormula}${mw}` }]
                  : []),
                ...(prop.IUPACName
                  ? [{ label: 'IUPAC Name', detail: prop.IUPACName }]
                  : []),
              ],
              watchOut:
                initial.structured?.watchOut ??
                'Verify reactive functional groups and stereocenters in the drawn skeleton.',
            },
            smiles: smiles || initial.smiles,
            formula: prop.MolecularFormula || initial.formula,
            sourceLabel: 'PubChem Live',
            needsAsyncHydration: false,
            savedAt: Date.now(),
          };
          saveExplanationToLocalCache(enriched);
          return enriched;
        }
      }
    } catch {
      // Fall through cleanly to Wikipedia summary
    }
  }

  // Route B: General Chemistry Term -> Wikipedia REST Summary API (free, CORS-friendly)
  try {
    const slug = encodeURIComponent(term.replace(/\s+/g, '_'));
    const wikiRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`,
      { signal }
    );
    if (wikiRes.ok) {
      const data = (await wikiRes.json()) as {
        title?: string;
        extract?: string;
        type?: string;
      };
      if (data.extract && data.type !== 'disambiguation') {
        const sentences = data.extract
          .split(/(?<=[.!?])\s+/)
          .slice(0, 2)
          .join(' ')
          .slice(0, 420);
        const enriched: ChemistryLensResult = {
          ...initial,
          headline: data.title || initial.headline,
          coreMeaning: sentences,
          structured: {
            quickSummary: sentences,
            keyRule: initial.structured?.keyRule ?? sentences,
            pathwaySteps: initial.structured?.pathwaySteps ?? [],
            comparisonRows: [
              { label: 'Reference Topic', detail: data.title || initial.headline },
            ],
            watchOut:
              initial.structured?.watchOut ??
              'Connect this definition back to the active reaction conditions in the lesson.',
          },
          sourceLabel: 'Wikipedia + Atlas',
          needsAsyncHydration: false,
          savedAt: Date.now(),
        };
        saveExplanationToLocalCache(enriched);
        return enriched;
      }
    }
  } catch {
    // Offline or blocked network — return graceful fallback
  }

  return {
    ...initial,
    coreMeaning: `No external card found for "${term}". You can still use the structured scaffold above or pin your own 1-line note onto this phrase.`,
    needsAsyncHydration: false,
  };
}
