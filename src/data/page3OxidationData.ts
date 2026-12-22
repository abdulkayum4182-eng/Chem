import type { McqQuestion, McqTopicMeta } from './mcqQuestionsData';

export type OxidationPatternTabId = 'pattern-ladder' | 'popoff-ketones';
export type OxidizerFilterId = 'all' | 'strong' | 'mild-cr' | 'special-cu';

export interface OxidizingAgentSpec {
  index: number;
  name: string;
  formula: string;
  tier: 'strong' | 'mild';
  category: Exclude<OxidizerFilterId, 'all'>;
  primaryAlcohol: string;
  secondaryAlcohol: string;
  tertiaryAlcohol: string;
  aldehyde: string;
  keyNote: string;
}

export const OXIDIZING_AGENTS_1_TO_10: readonly OxidizingAgentSpec[] = [
  {
    index: 1,
    name: 'Potassium Permanganate',
    formula: 'KMnO₄, Δ',
    tier: 'strong',
    category: 'strong',
    primaryAlcohol: 'R—COOH',
    secondaryAlcohol: 'Ketone (cleaves on drastic heat)',
    tertiaryAlcohol: 'Dehydration → Oxidative cleavage',
    aldehyde: 'R—COOH',
    keyNote: 'Vigorous oxidant; cleaves ketones with α-H via Popoff’s rule.',
  },
  {
    index: 2,
    name: 'Acidified Potassium Dichromate',
    formula: 'K₂Cr₂O₇ / H⁺, Δ',
    tier: 'strong',
    category: 'strong',
    primaryAlcohol: 'R—COOH',
    secondaryAlcohol: 'Ketone (cleaves on hot reflux)',
    tertiaryAlcohol: 'Dehydration → Oxidative cleavage',
    aldehyde: 'R—COOH',
    keyNote: 'Orange Cr(VI) reduces to green Cr³⁺; drives 1°—OH all the way to acid.',
  },
  {
    index: 3,
    name: 'Jones Reagent',
    formula: 'CrO₃ / H₂SO₄ (aq. acetone)',
    tier: 'strong',
    category: 'strong',
    primaryAlcohol: 'R—COOH',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'Dehydration → Oxidative cleavage',
    aldehyde: 'R—COOH',
    keyNote: 'Strongly acidic Cr(VI) medium; lowest basicity in the Cr(VI) series.',
  },
  {
    index: 4,
    name: 'Pyridinium Chlorochromate (PCC)',
    formula: '[C₅H₅NH]⁺Cl⁻·CrO₃ (CH₂Cl₂)',
    tier: 'mild',
    category: 'mild-cr',
    primaryAlcohol: 'R—CHO (stops cleanly)',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Anhydrous CH₂Cl₂ prevents hydrate formation, halting oxidation at the aldehyde.',
  },
  {
    index: 5,
    name: 'Pyridinium Dichromate (PDC)',
    formula: '(C₅H₅NH)₂Cr₂O₇',
    tier: 'mild',
    category: 'mild-cr',
    primaryAlcohol: 'R—CHO (in CH₂Cl₂)',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Milder and slightly more basic than PCC; spares acid-sensitive protecting groups.',
  },
  {
    index: 6,
    name: 'Collins Reagent',
    formula: '2 Pyridine + CrO₃ (CH₂Cl₂)',
    tier: 'mild',
    category: 'mild-cr',
    primaryAlcohol: 'R—CHO',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Most basic Cr(VI) reagent (free pyridine ligands): ideal for acid-labile substrates.',
  },
  {
    index: 7,
    name: 'Anhydrous CrO₃ / Acetone',
    formula: 'CrO₃ / acetone',
    tier: 'mild',
    category: 'mild-cr',
    primaryAlcohol: 'R—CHO',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Without H₂SO₄/H₂O, oxidation stops at the aldehyde/ketone stage.',
  },
  {
    index: 8,
    name: 'N-Bromosuccinimide (NBS)',
    formula: 'NBS',
    tier: 'mild',
    category: 'special-cu',
    primaryAlcohol: 'R—CHO',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Mild oxidative dehydrogenation of 1° and 2° alcohols to carbonyls.',
  },
  {
    index: 9,
    name: 'Tosylation → Kornblum Oxidation',
    formula: '(i) TsCl  (ii) DMSO / NaHCO₃',
    tier: 'mild',
    category: 'special-cu',
    primaryAlcohol: 'R—CHO',
    secondaryAlcohol: 'Ketone',
    tertiaryAlcohol: 'No reaction',
    aldehyde: 'No reaction',
    keyNote: 'Converts —OH to good leaving group —OTs, then DMSO/base eliminates to C=O.',
  },
  {
    index: 10,
    name: 'Hot Copper Catalyst',
    formula: 'Cu, 300 °C (573 K) / Δ',
    tier: 'mild',
    category: 'special-cu',
    primaryAlcohol: 'R—CHO  (−H₂)',
    secondaryAlcohol: 'Ketone  (−H₂)',
    tertiaryAlcohol: 'Alkene  (−H₂O dehydration!)',
    aldehyde: 'No reaction',
    keyNote: 'Catalytic dehydrogenation (−H₂) for 1°/2° alcohols, but 3° alcohols dehydrate (−H₂O) to alkenes!',
  },
] as const;

export const CHROMIUM_BASIC_STRENGTH_ORDER =
  'Collins > PDC > PCC > Jones' as const;

export const PAGE3_MCQ_TOPICS: readonly McqTopicMeta[] = [
  {
    id: 'ketone-popoff-oxidation',
    label: "1. Ketone Oxidation & Popoff's Rule",
    shortLabel: "Ketones & Popoff's Rule",
  },
  {
    id: 'alcohol-oxidizing-agents',
    label: '2. Alcohol Oxidation (Reagents 1–10)',
    shortLabel: 'Alcohols (1–10)',
  },
] as const;

export const PAGE3_MCQ_QUESTIONS: readonly McqQuestion[] = [
  {
    id: 'q130-acetone-oxid',
    pdfNumber: 'Q130',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Vigorous Oxidation of Acetone with Hot K₂Cr₂O₇',
    prompt:
      'What are the final oxidative cleavage products when propan-2-one (acetone) is heated vigorously with acidified K₂Cr₂O₇?',
    promptVisualKey: 'q130-prompt',
    solutionVisualKey: 'q130-sol',
    options: [
      { letter: 'A', label: 'CH₃COOH + CO₂ (+ H₂O)' },
      { letter: 'B', label: '2 CH₃COOH' },
      { letter: 'C', label: 'CH₃CH₂COOH only' },
      { letter: 'D', label: 'No reaction under any conditions' },
    ],
    correctLetters: ['A'],
    hint: 'Cleaving either C–CO bond of a 3-carbon symmetrical ketone splits it into a 2-carbon fragment and a 1-carbon fragment.',
    verdict:
      'Hot K₂Cr₂O₇ cleaves acetone into acetic acid (CH₃COOH) and formic acid, which immediately oxidizes to CO₂ + H₂O.',
    solutionSteps: [
      'Acetone possesses α-hydrogens and tautomerizes in acid to its enol CH₂=C(OH)—CH₃.',
      'Oxidative cleavage of the C=C bond splits the 3-carbon chain into a 2-carbon acid (CH₃COOH) and a 1-carbon fragment (HCOOH).',
      'Under hot K₂Cr₂O₇, formic acid (HCOOH) is further oxidized to CO₂ + H₂O.',
    ],
    trapNote:
      'Whenever ketone cleavage produces a 1-carbon fragment (from a terminal CH₃ next to C=O), hot K₂Cr₂O₇/KMnO₄ oxidizes HCOOH all the way to CO₂.',
  },
  {
    id: 'q131-phenylacetone-popoff',
    pdfNumber: 'Q131',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Oxidation of 1-Phenylpropan-2-one with Hot K₂Cr₂O₇',
    prompt:
      'Predict the major carboxylic acid pair formed when 1-phenylpropan-2-one is heated with acidified K₂Cr₂O₇.',
    promptVisualKey: 'q131-prompt',
    solutionVisualKey: 'q131-sol',
    options: [
      { letter: 'A', label: 'Ph—COOH  +  CH₃COOH' },
      { letter: 'B', label: 'Ph—CH₂COOH  +  CO₂' },
      { letter: 'C', label: 'Ph—CHO  +  CH₃CHO' },
      { letter: 'D', label: 'Ph—CH₂CH₂COOH' },
    ],
    correctLetters: ['A'],
    hint: 'Compare the two possible enols: which C=C bond gains extra conjugation with the phenyl ring?',
    verdict:
      'Both enol conjugation (Ph—CH=C(OH)—CH₃) and Popoff’s rule keep the carbonyl with the smaller CH₃ group, giving Ph—COOH + CH₃COOH as the major pair.',
    solutionSteps: [
      'Two enols can form: Ph—CH=C(OH)—CH₃ (conjugated with the benzene ring — major) and Ph—CH₂—C(OH)=CH₂ (unconjugated terminal enol — minor).',
      'Oxidative cleavage of the major phenyl-conjugated enol breaks the benzylic C=C bond.',
      'The Ph—CH= half oxidizes to benzoic acid (Ph—COOH) and the =C(OH)—CH₃ half oxidizes to acetic acid (CH₃COOH).',
    ],
    trapNote:
      'Minor pathway cleaves the terminal enol to PhCH₂COOH + CO₂, but conjugation with the aromatic ring makes PhCOOH + CH₃COOH strongly predominant.',
  },
  {
    id: 'q132-butanone-popoff',
    pdfNumber: 'Q132',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: "Popoff's Rule on Butan-2-one",
    prompt:
      "Using Popoff's rule (enol stability), identify the major product obtained on vigorous oxidation of butan-2-one with hot K₂Cr₂O₇.",
    promptVisualKey: 'q132-prompt',
    solutionVisualKey: 'q132-sol',
    options: [
      { letter: 'A', label: '2 equivalents of CH₃COOH (Acetic acid)' },
      { letter: 'B', label: 'CH₃CH₂COOH + CO₂' },
      { letter: 'C', label: 'CH₃CH₂CH₂COOH' },
      { letter: 'D', label: 'HOOC—CH₂—COOH + CO₂' },
    ],
    correctLetters: ['A'],
    hint: 'According to Popoff’s rule, the C=O group stays attached to the smaller alkyl group (CH₃) during cleavage.',
    verdict:
      'Cleavage occurs predominantly at the C2–C3 bond (via the more substituted internal enol CH₃—C(OH)=CH—CH₃), yielding 2 molecules of CH₃COOH.',
    solutionSteps: [
      'Butan-2-one is an unsymmetrical ketone with a methyl group (1C) on one side and an ethyl group (2C) on the other.',
      'Enolization favors the more substituted internal alkene CH₃—C(OH)=CH—CH₃ (more α-H / hyperconjugation).',
      'Cleaving that C=C bond keeps C=O with the smaller methyl group, producing CH₃COOH from both halves (2 CH₃COOH).',
    ],
    trapNote:
      'Minor cleavage at the C1–C2 bond gives propanoic acid (CH₃CH₂COOH) + CO₂, but 2 CH₃COOH is the major Popoff product.',
  },
  {
    id: 'q133-pentan3one',
    pdfNumber: 'Q133',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Symmetrical Ketone Cleavage: Pentan-3-one',
    prompt:
      'Identify the carboxylic acid mixture formed when symmetrical pentan-3-one is heated with acidified K₂Cr₂O₇.',
    promptVisualKey: 'q133-prompt',
    solutionVisualKey: 'q133-sol',
    options: [
      { letter: 'A', label: 'CH₃CH₂COOH  +  CH₃COOH' },
      { letter: 'B', label: '2 CH₃CH₂COOH' },
      { letter: 'C', label: '2 CH₃COOH  +  CO₂' },
      { letter: 'D', label: 'CH₃CH₂CH₂COOH  +  CO₂' },
    ],
    correctLetters: ['A'],
    hint: 'Because pentan-3-one is completely symmetrical, breaking either C–CO bond gives the exact same two carbon chain lengths (3C + 2C).',
    verdict:
      'Pentan-3-one cleaves into one 3-carbon acid (propanoic acid, CH₃CH₂COOH) and one 2-carbon acid (acetic acid, CH₃COOH).',
    solutionSteps: [
      'Both sides of pentan-3-one (CH₃CH₂—CO—CH₂CH₃) are identical ethyl groups, giving one unique enol: CH₃CH₂—C(OH)=CH—CH₃.',
      'Oxidative cleavage of the C=C double bond splits the 5-carbon skeleton into a 3-carbon fragment and a 2-carbon fragment.',
      'Hence the sole acid pair is propanoic acid (CH₃CH₂COOH) + acetic acid (CH₃COOH).',
    ],
    trapNote:
      'Always count total carbons: 5 carbons in pentan-3-one → 3C (propanoic acid) + 2C (acetic acid) = 5 carbons conserved!',
  },
  {
    id: 'q134-q137-acetylcyclohexane',
    pdfNumber: 'Q134 & Q137',
    topic: 'ketone-popoff-oxidation',
    mode: 'multiple',
    title: 'Oxidation of Acetylcyclohexane with H₂CrO₄ (Q134) & Hot KMnO₄ (Q137)',
    prompt:
      'Select ALL correct statements regarding the vigorous oxidation of 1-cyclohexylethan-1-one with H₂CrO₄ (Q134) or hot KMnO₄ (Q137).',
    promptVisualKey: 'q134-prompt',
    solutionVisualKey: 'q134-sol',
    options: [
      {
        letter: 'A',
        label: 'Major enol forms at the tertiary ring α-carbon (exocyclic C=C)',
        visualKey: 'q134-opt-a',
      },
      {
        letter: 'B',
        label: 'Initial Popoff cleavage produces cyclohexanone + CH₃COOH',
        visualKey: 'q134-opt-b',
      },
      {
        letter: 'C',
        label: 'Further vigorous oxidation of cyclohexanone opens the ring to adipic acid',
        visualKey: 'q134-opt-c',
      },
      {
        letter: 'D',
        label: 'Major pathway gives cyclohexanecarboxylic acid + CO₂',
        visualKey: 'q134-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Compare the ring tertiary α-carbon against the methyl α-carbon: Popoff’s rule keeps the carbonyl with the smaller CH₃ group.',
    verdict:
      'Enolization occurs at ring C1 to give cyclohexanone + CH₃COOH, and drastic heating further cleaves cyclohexanone to adipic acid.',
    solutionSteps: [
      'Acetylcyclohexane has a 3° α-H on the ring and 1° α-H on the methyl group. Enolization overwhelmingly favors the tetrasubstituted exocyclic double bond.',
      'Cleaving that exocyclic C=C gives a ketone on the ring carbon (cyclohexanone) plus acetic acid (CH₃COOH) — matching Popoff’s rule where C=O stays with smaller CH₃.',
      'Under hot KMnO₄, Δ or prolonged H₂CrO₄, cyclohexanone itself has α-H atoms and undergoes ring-opening oxidation to hexanedioic acid (adipic acid, HOOC—(CH₂)₄—COOH).',
      'Cyclohexanecarboxylic acid + CO₂ corresponds only to the minor terminal enol pathway.',
    ],
    trapNote:
      'When a ring carbon bearing a single H (3° α-C) is cleaved from a C=O group, that ring carbon becomes a ketone (C=O), NOT a carboxylic acid—until the ring itself opens!',
  },
  {
    id: 'q135-cyclopentanone-glutaric',
    pdfNumber: 'Q135',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Ring-Opening Oxidation of Cyclopentanone',
    prompt:
      'Identify the dicarboxylic acid produced when cyclopentanone is oxidized with hot H₂CrO₄.',
    promptVisualKey: 'q135-prompt',
    solutionVisualKey: 'q135-sol',
    options: [
      { letter: 'A', label: 'Glutaric acid (HOOC—(CH₂)₃—COOH)', visualKey: 'q135-opt-a' },
      { letter: 'B', label: 'Adipic acid (HOOC—(CH₂)₄—COOH)', visualKey: 'q135-opt-b' },
      { letter: 'C', label: 'Succinic acid (HOOC—(CH₂)₂—COOH)', visualKey: 'q135-opt-c' },
      { letter: 'D', label: 'Cyclopentanol', visualKey: 'q135-opt-d' },
    ],
    correctLetters: ['A'],
    hint: 'Cyclic ketones cleave at a single C1–C2 bond without losing any carbons — count the ring carbons!',
    verdict:
      'Oxidative ring opening of 5-carbon cyclopentanone preserves all 5 carbons, yielding pentanedioic acid (glutaric acid).',
    solutionSteps: [
      'Cyclopentanone enolizes to cyclopent-1-en-1-ol.',
      'H₂CrO₄ cleaves the internal C1=C2 double bond, converting both ring carbons (C1 and C2) into —COOH groups.',
      'All 5 carbons stay connected in a single chain: HOOC—CH₂—CH₂—CH₂—COOH (glutaric acid).',
    ],
    trapNote:
      'Mnemonic for dicarboxylic acids (OMSGAP): Oxalic (2C), Malonic (3C), Succinic (4C), Glutaric (5C), Adipic (6C), Pimelic (7C). Cyclopentanone (5C) → Glutaric acid!',
  },
  {
    id: 'q136-2-methylcyclohexanone',
    pdfNumber: 'Q136',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: "Popoff's Rule on Unsymmetrical Cyclic Ketone: 2-Methylcyclohexanone",
    prompt:
      'Predict the major open-chain keto-acid formed when 2-methylcyclohexanone is treated with H₂CrO₄.',
    promptVisualKey: 'q136-prompt',
    solutionVisualKey: 'q136-sol',
    options: [
      { letter: 'A', label: '6-Oxoheptanoic acid (CH₃CO—(CH₂)₄—COOH)', visualKey: 'q136-opt-a' },
      { letter: 'B', label: '2-Methylhexanedioic acid', visualKey: 'q136-opt-b' },
      { letter: 'C', label: 'Adipic acid + CO₂', visualKey: 'q136-opt-c' },
      { letter: 'D', label: 'Cyclohexanone + HCOOH', visualKey: 'q136-opt-d' },
    ],
    correctLetters: ['A'],
    hint: 'Form the more substituted enol (C1=C2 bearing the methyl group) first, then cleave that C=C bond!',
    verdict:
      'Breaking the more substituted C1–C2 bond converts C1 into —COOH and C2 (bearing CH₃) into a ketone —COCH₃, giving 6-oxoheptanoic acid.',
    solutionSteps: [
      '2-Methylcyclohexanone can enolize toward C2 (tetrasubstituted C1=C2 enol — major) or toward C6 (trisubstituted C1=C6 enol — minor).',
      'Oxidative cleavage of the major C1=C2 enol breaks the bond between the carbonyl carbon (C1) and the methyl-bearing carbon (C2).',
      'C1 (=C—OH) oxidizes to —COOH, while C2 (=C—CH₃, with no H) oxidizes to a ketone —CO—CH₃, forming 6-oxoheptanoic acid (7 carbons intact).',
    ],
    trapNote:
      'Look carefully at C2: because C2 carries a methyl group and a ring CH₂, oxidative cleavage produces a methyl ketone (—COCH₃), NOT a second —COOH!',
  },
  {
    id: 'q138-cyclopentylpropanone',
    pdfNumber: 'Q138',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Oxidation of 1-Cyclopentylpropan-1-one with Hot KMnO₄',
    prompt:
      'Which primary oxidative cleavage pair forms first (via the most stable enol) when 1-cyclopentylpropan-1-one is heated with KMnO₄?',
    promptVisualKey: 'q138-prompt',
    solutionVisualKey: 'q138-sol',
    options: [
      { letter: 'A', label: 'Cyclopentanone (→ Glutaric acid) + CH₃CH₂COOH', visualKey: 'q138-opt-a' },
      { letter: 'B', label: 'Cyclopentanecarboxylic acid + CH₃COOH', visualKey: 'q138-opt-b' },
      { letter: 'C', label: 'Adipic acid + CH₃COOH', visualKey: 'q138-opt-c' },
      { letter: 'D', label: 'Glutaric acid + CO₂ only', visualKey: 'q138-opt-d' },
    ],
    correctLetters: ['A'],
    hint: 'Apply Popoff’s rule: the carbonyl group stays with the smaller ethyl group (2C) while the 5-membered ring cleaves at its tertiary C–H.',
    verdict:
      'The tetrasubstituted exocyclic enol cleaves to cyclopentanone (which further opens under hot KMnO₄ to glutaric acid) plus propanoic acid (CH₃CH₂COOH).',
    solutionSteps: [
      'Compare the two α-positions: the cyclopentyl C1 is tertiary (giving a tetrasubstituted exocyclic enol) while the ethyl CH₂ is secondary (giving a trisubstituted enol).',
      'By both enol stability and Popoff’s rule (C=O stays with the smaller ethyl group), cleavage occurs at the ring-to-carbonyl bond.',
      'This directly generates cyclopentanone + propanoic acid (CH₃CH₂COOH), and hot KMnO₄ further opens cyclopentanone to 5-carbon glutaric acid.',
    ],
    trapNote:
      'Notice the carbon count: 5C ring + 3C propanoyl = 8C total → 5C (cyclopentanone / glutaric acid) + 3C (propanoic acid) = 8C!',
  },
  {
    id: 'q139-3-methylpentan-2-one',
    pdfNumber: 'Q139',
    topic: 'ketone-popoff-oxidation',
    mode: 'single',
    title: 'Oxidation of Branched Ketone: 3-Methylpentan-2-one',
    prompt:
      'Identify the initial Popoff cleavage products when 3-methylpentan-2-one is treated with hot KMnO₄.',
    promptVisualKey: 'q139-prompt',
    solutionVisualKey: 'q139-sol',
    options: [
      { letter: 'A', label: 'CH₃COOH + Butan-2-one (which further gives 2 CH₃COOH)' },
      { letter: 'B', label: '2-Methylbutanoic acid + CO₂' },
      { letter: 'C', label: 'CH₃CH₂COOH + Acetone' },
      { letter: 'D', label: 'No reaction because C3 is branched' },
    ],
    correctLetters: ['A'],
    hint: 'C3 still has ONE α-hydrogen! Enolization at C3 forms a tetrasubstituted double bond C2=C3.',
    verdict:
      'Cleavage of the tetrasubstituted C2=C3 enol produces acetic acid (CH₃COOH) + butan-2-one (which on continued heating oxidizes further to 2 CH₃COOH).',
    solutionSteps: [
      '3-Methylpentan-2-one has a 3° α-H at C3 and 1° α-H at C1.',
      'Enolization strongly favors the tetrasubstituted C2=C3 enol: CH₃—C(OH)=C(CH₃)—CH₂CH₃.',
      'Cleaving C2=C3 oxidizes C2 to acetic acid (CH₃COOH) and C3 (a tertiary carbon) to butan-2-one.',
      'Under prolonged hot KMnO₄, Δ, butan-2-one also cleaves via Popoff’s rule into 2 more equivalents of CH₃COOH.',
    ],
    trapNote:
      'Don’t confuse a 3° α-carbon (which still has 1 α-H and enolizes readily!) with a 4° α-carbon like tert-butyl (which has 0 α-H and cannot enolize).',
  },
  {
    id: 'q140-methanol-1-10',
    pdfNumber: 'Q140',
    topic: 'alcohol-oxidizing-agents',
    mode: 'multiple',
    title: 'Oxidation of Methanol Across Reagents 1–10',
    prompt:
      'Select ALL correct product mappings when methanol (CH₃—OH) is treated with strong oxidizers (1–3) versus mild oxidizers (4–10).',
    promptVisualKey: 'q140-prompt',
    solutionVisualKey: 'q140-sol',
    options: [
      { letter: 'A', label: 'Reagents 1–3 (KMnO₄, K₂Cr₂O₇, Jones) → CO₂ (+ H₂O)' },
      { letter: 'B', label: 'Reagents 4–10 (PCC, PDC, Collins, Cu/300 °C, etc.) → HCHO' },
      { letter: 'C', label: 'Reagents 1–3 stop cleanly at HCOOH (formic acid)' },
      { letter: 'D', label: 'Reagent 10 (Cu, 300 °C) dehydrates CH₃OH to an alkene' },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Trace the special 4-step oxidation ladder of methanol: CH₃OH → HCHO → HCOOH → CO₂.',
    verdict:
      'Mild oxidizers (4–10) stop at formaldehyde (HCHO), while strong oxidizers (1–3) push formic acid all the way to CO₂.',
    solutionSteps: [
      'Methanol is a unique 1° alcohol with three α-hydrogens on carbon.',
      'Mild oxidizing agents (4–10: PCC, PDC, Collins, CrO₃/acetone, NBS, Kornblum, Cu/300 °C) remove 2H to stop cleanly at formaldehyde (HCHO).',
      'Strong oxidizing agents (1–3: KMnO₄, K₂Cr₂O₇, Jones) oxidize HCHO → HCOOH, and because HCOOH still contains an aldehydic —CHO unit, it oxidizes completely to CO₂ + H₂O.',
      'Methanol has only 1 carbon, so it can never dehydrate to an alkene.',
    ],
    trapNote:
      'Formic acid (H—COOH) is the only carboxylic acid that is oxidized further to CO₂ by strong oxidizers (and also gives a positive Tollens’ test!).',
  },
  {
    id: 'q141-q142-primary-vs-secondary',
    pdfNumber: 'Q141 & Q142',
    topic: 'alcohol-oxidizing-agents',
    mode: 'multiple',
    title: 'Ethanol (Q141) vs. Propan-2-ol (Q142) with Reagents 1–10',
    prompt:
      'Compare the oxidation of ethanol (1° alcohol, Q141) and propan-2-ol (2° alcohol, Q142) across oxidizing agents 1–10. Select ALL true statements.',
    promptVisualKey: 'q141-prompt',
    solutionVisualKey: 'q141-sol',
    options: [
      { letter: 'A', label: 'Q141 (Ethanol) + Reagents 1–3 → CH₃COOH', visualKey: 'q141-opt-a' },
      { letter: 'B', label: 'Q141 (Ethanol) + Reagents 4–10 → CH₃CHO', visualKey: 'q141-opt-b' },
      { letter: 'C', label: 'Q142 (Propan-2-ol) + CrO₃/acetone (and all 1–10) → Acetone', visualKey: 'q141-opt-c' },
      { letter: 'D', label: 'Q142 (Propan-2-ol) + Jones reagent → CH₃CH₂COOH', visualKey: 'q141-opt-d' },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Primary alcohols distinguish strong (1–3) from mild (4–10), whereas 2° alcohols normally stop at the ketone across standard oxidizers 1–10.',
    verdict:
      'Ethanol gives CH₃COOH (strong 1–3) or CH₃CHO (mild 4–10), while propan-2-ol gives acetone with CrO₃/acetone and all standard alcohol oxidizers 1–10.',
    solutionSteps: [
      'Ethanol is a 1° alcohol: strong aqueous oxidizers (1–3) oxidize it past acetaldehyde to acetic acid (CH₃COOH).',
      'Mild/anhydrous oxidizers (4–10) stop ethanol cleanly after losing 2H to yield acetaldehyde (CH₃CHO).',
      'Propan-2-ol is a 2° alcohol: dehydrogenation with CrO₃/acetone (or any standard agent 1–10 without drastic ketone-cleavage heat) gives acetone.',
      '2° alcohols cannot oxidize directly into an isomeric 3-carbon carboxylic acid without C—C cleavage.',
    ],
    trapNote:
      'Remember this golden split for 1° alcohols: 1–3 → R—COOH, 4–10 → R—CHO!',
  },
  {
    id: 'q143-tert-butanol-1-10',
    pdfNumber: 'Q143',
    topic: 'alcohol-oxidizing-agents',
    mode: 'multiple',
    title: 'tert-Butanol Across Strong (1–3), Mild (4–9) & Hot Cu (10)',
    prompt:
      'What happens when tert-butanol (a 3° alcohol with no α-H) is treated with different categories of reagents 1–10? Select ALL correct statements.',
    promptVisualKey: 'q143-prompt',
    solutionVisualKey: 'q143-sol',
    options: [
      { letter: 'A', label: 'Mild reagents 4–9 (PCC, PDC, Collins, etc.) → No reaction' },
      { letter: 'B', label: 'Reagent 10 (Cu, 300 °C) → Dehydration (−H₂O) to 2-methylpropene', visualKey: 'q143-opt-b' },
      { letter: 'C', label: 'Hot acidic strong oxidizers (1–3) → Dehydration then cleavage to Acetone + CO₂', visualKey: 'q143-opt-c' },
      { letter: 'D', label: 'PCC oxidizes tert-butanol cleanly into tert-butyl ketone' },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'A 3° alcohol has NO hydrogen on the carbinol carbon, so mild oxidizers cannot dehydrogenate it — only heat/acid can force dehydration first!',
    verdict:
      'Mild oxidizers (4–9) give no reaction, hot Cu (300 °C) dehydrates tert-butanol to isobutylene, and hot acidic strong oxidizers dehydrate then cleave isobutylene to acetone + CO₂.',
    solutionSteps: [
      'Because the carbinol carbon of (CH₃)₃C—OH has zero C—H bonds, normal 2e⁻ dehydrogenation is impossible; mild oxidizers (4–9) give NO reaction.',
      'Passing tert-butanol vapor over hot Cu at 300 °C (573 K) causes β-elimination of H₂O (dehydration), producing isobutylene [(CH₃)₂C=CH₂].',
      'Under hot acidic strong oxidizers (1–3), acid-catalyzed dehydration generates isobutylene in situ, which immediately undergoes oxidative C=C cleavage to acetone + CO₂.',
    ],
    trapNote:
      'Hot Copper (Cu, 300 °C) is a classic exam favorite: 1° → Aldehyde (−H₂), 2° → Ketone (−H₂), 3° → Alkene (−H₂O)!',
  },
  {
    id: 'q144-aromatic-triol',
    pdfNumber: 'Q144',
    topic: 'alcohol-oxidizing-agents',
    mode: 'multiple',
    title: 'Chemoselective Oxidation of a Multifunctional Aromatic Triol',
    prompt:
      'The aromatic triol shown contains a phenolic —OH, a 2° benzylic —OH, and a 1° benzylic —OH. Select ALL correct products formed with Strong (1–3) vs. Mild (4–10) oxidizers.',
    promptVisualKey: 'q144-prompt',
    solutionVisualKey: 'q144-sol',
    options: [
      {
        letter: 'A',
        label: 'Strong (1–3): phenolic —OH intact, 2° → —COCH₃, 1° → —COOH',
        visualKey: 'q144-opt-a',
      },
      {
        letter: 'B',
        label: 'Mild (4–10): phenolic —OH intact, 2° → —COCH₃, 1° → —CHO',
        visualKey: 'q144-opt-b',
      },
      {
        letter: 'C',
        label: 'Strong (1–3): phenolic —OH oxidizes to =O while 1° stops at —CHO',
        visualKey: 'q144-opt-c',
      },
      {
        letter: 'D',
        label: 'Mild (4–10): only the 1° —OH oxidizes while the 2° —OH stays unchanged',
        visualKey: 'q144-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Check each —OH site independently: phenolic —OH lacks an α-H on its sp² ring carbon, 2° —OH always becomes a ketone, and 1° —OH depends on 1–3 vs. 4–10!',
    verdict:
      'Both A (for reagents 1–3) and B (for reagents 4–10) are exact: the phenolic —OH remains intact, the 2° alcohol becomes a methyl ketone, and the 1° alcohol becomes —COOH (1–3) or —CHO (4–10).',
    solutionSteps: [
      'Top phenolic —OH: bonded to an aromatic sp² carbon with no α-H, so it is NOT dehydrogenated to a carbonyl in this 1–10 series.',
      'Lower-left 2° benzylic alcohol (—CH(OH)CH₃): oxidized to an acetyl group (—COCH₃) by BOTH strong (1–3) and mild (4–10) reagents.',
      'Lower-right 1° benzylic alcohol (—CH₂OH): strong oxidizers (1–3) push it to —COOH, whereas mild oxidizers (4–10) stop cleanly at —CHO.',
    ],
    trapNote:
      'Always evaluate each hydroxyl group by its degree (phenolic / 1° / 2° / 3°) rather than treating all —OH groups identically!',
  },
  {
    id: 'q145-stereo-cyclohexanol',
    pdfNumber: 'Q145',
    topic: 'alcohol-oxidizing-agents',
    mode: 'multiple',
    title: 'Stereochemical Oxidation of cis-3-(Hydroxymethyl)-5-formylcyclohexanol',
    prompt:
      'Inspect the stereochemical cyclohexane substrate (top —OH, lower-left wedge —CH₂OH, lower-right wedge —CHO). Select ALL correct statements for reagents 1–3 and 4–10.',
    promptVisualKey: 'q145-prompt',
    solutionVisualKey: 'q145-sol',
    options: [
      {
        letter: 'A',
        label: 'Reagents 1–3 give cis-5-oxocyclohexane-1,3-dicarboxylic acid (both wedges → —COOH)',
        visualKey: 'q145-opt-a',
      },
      {
        letter: 'B',
        label: 'Reagents 4–10 give cis-5-oxocyclohexane-1,3-dicarbaldehyde (both wedges → —CHO)',
        visualKey: 'q145-opt-b',
      },
      {
        letter: 'C',
        label: 'Both products (1–3 and 4–10) gain a vertical plane of symmetry and become optically inactive (meso)',
      },
      {
        letter: 'D',
        label: 'Mild reagents 4–10 also oxidize the existing wedge —CHO group to —COOH',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Remember: strong reagents (1–3) oxidize BOTH —CH₂OH and —CHO to —COOH, while mild reagents (4–10) oxidize —CH₂OH to —CHO and leave —CHO untouched!',
    verdict:
      'Remarkably, both strong (1–3) and mild (4–10) oxidations make the two wedge substituents identical, creating an internal plane of symmetry (meso / achiral).',
    solutionSteps: [
      'Reagents 1–3 (Strong): top 2° —OH → =O; lower-left wedge —CH₂OH → wedge —COOH; lower-right wedge —CHO → wedge —COOH.',
      'Reagents 4–10 (Mild): top 2° —OH → =O; lower-left wedge —CH₂OH → wedge —CHO; lower-right wedge —CHO does NOT react with mild oxidizers.',
      'Stereochemistry bonus: in the starting material, the two wedge carbons carry different groups (—CH₂OH vs —CHO), so the molecule is chiral. After EITHER 1–3 or 4–10, both wedge groups become identical (both —COOH or both —CHO), creating a mirror plane bisecting C=O and C4 → optically inactive meso compound!',
    ],
    trapNote:
      'Reagents 4–10 never oxidize an aldehyde (R—CHO → No Rxn), which is why both wedge positions converge to —CHO under mild conditions!',
  },
  {
    id: 'q146-butan2ol-copper',
    pdfNumber: 'Q146',
    topic: 'alcohol-oxidizing-agents',
    mode: 'single',
    title: 'Catalytic Dehydrogenation of Butan-2-ol Over Hot Copper (573 K)',
    prompt:
      'Predict the organic product obtained when vapors of butan-2-ol are passed over heated copper at 573 K (300 °C).',
    promptVisualKey: 'q146-prompt',
    solutionVisualKey: 'q146-sol',
    options: [
      { letter: 'A', label: 'Butan-2-one (+ H₂↑)', visualKey: 'q146-opt-a' },
      { letter: 'B', label: 'But-2-ene (+ H₂O)', visualKey: 'q146-opt-b' },
      { letter: 'C', label: 'Butanal (+ H₂↑)', visualKey: 'q146-opt-c' },
      { letter: 'D', label: '2 CH₃COOH', visualKey: 'q146-opt-d' },
    ],
    correctLetters: ['A'],
    hint: 'Determine the degree of butan-2-ol first: Cu at 573 K dehydrates ONLY 3° alcohols, while 1° and 2° alcohols undergo dehydrogenation (−H₂).',
    verdict:
      'Butan-2-ol is a 2° alcohol, so Cu / 573 K performs clean catalytic dehydrogenation (−H₂) to give butan-2-one.',
    solutionSteps: [
      'Identify the alcohol class: the —OH carbon in butan-2-ol is attached to two carbons (methyl + ethyl) and one α-H → 2° alcohol.',
      'Over heated Cu at 573 K (300 °C), 2° alcohols lose H₂ across the C—O bond to form ketones.',
      'Therefore butan-2-ol → butan-2-one + H₂↑ (no dehydration to alkene, and no C–C cleavage).',
    ],
    trapNote:
      'Do not pick but-2-ene! Alkene dehydration with Cu / 573 K happens for 3° alcohols (which have no α-H to lose as H₂).',
  },
  {
    id: 'q147-benzyl-alcohol-pcc',
    pdfNumber: 'Q147',
    topic: 'alcohol-oxidizing-agents',
    mode: 'single',
    title: 'Selective Oxidation of Benzyl Alcohol with PCC',
    prompt:
      'Identify the exact product formed when benzyl alcohol is treated with PCC (Pyridinium chlorochromate) in CH₂Cl₂.',
    promptVisualKey: 'q147-prompt',
    solutionVisualKey: 'q147-sol',
    options: [
      { letter: 'A', label: 'Benzaldehyde (Ph—CHO)', visualKey: 'q147-opt-a' },
      { letter: 'B', label: 'Benzoic acid (Ph—COOH)', visualKey: 'q147-opt-b' },
      { letter: 'C', label: 'Toluene (Ph—CH₃)', visualKey: 'q147-opt-c' },
      { letter: 'D', label: 'Phenol (Ph—OH)', visualKey: 'q147-opt-d' },
    ],
    correctLetters: ['A'],
    hint: 'PCC is reagent #4 (a mild anhydrous Cr(VI) oxidizer) acting on a 1° benzylic alcohol.',
    verdict:
      'PCC in anhydrous CH₂Cl₂ oxidizes 1° benzyl alcohol selectively to benzaldehyde (Ph—CHO) without over-oxidizing to benzoic acid.',
    solutionSteps: [
      'Benzyl alcohol (Ph—CH₂OH) is a 1° benzylic alcohol.',
      'PCC ([C₅H₅NH]⁺Cl⁻·CrO₃) operates in anhydrous dichloromethane (no water to hydrate the aldehyde into a gem-diol).',
      'Consequently, oxidation stops cleanly at benzaldehyde (Ph—CHO).',
    ],
    trapNote:
      'If aqueous Jones reagent (CrO₃/H₂SO₄) or KMnO₄ were used instead, the aldehyde hydrate would immediately oxidize further to benzoic acid.',
  },
] as const;
