export type WorkedExampleId =
  | 'chemoselective-tri-carbonyl'
  | 'grignard-equivalents-hydroxy-ester'
  | 'cyclic-lactone-reduction'
  | 'orthogonal-b2h6-nabh4'
  | 'nitrile-ester-bifunctional';

export interface WorkedExampleItem {
  id: WorkedExampleId;
  number: number;
  category: string;
  title: string;
  prompt: string;
  answerSummary: string;
  keySteps: readonly string[];
  commonTrap: string;
}

export const WORKED_EXAMPLES: readonly WorkedExampleItem[] = [
  {
    id: 'chemoselective-tri-carbonyl',
    number: 1,
    category: 'Hydride Chemoselectivity',
    title: 'Selective Reduction of a Keto–Ester–Carboxylic Acid',
    prompt:
      'Predict the major product when 4-methoxycarbonyl-3-oxobutanoic acid reacts separately with (a) NaBH₄ in MeOH, (b) B₂H₆ in THF, and (c) excess LiAlH₄ followed by H₂O.',
    answerSummary:
      'NaBH₄ reduces only the ketone; B₂H₆ selectively reduces —COOH first; LiAlH₄ reduces all three carbonyls to the triol.',
    keySteps: [
      'NaBH₄ is mild and nucleophilic: it attacks the more electrophilic ketone C=O while leaving both the ester and carboxylic acid untouched.',
      'B₂H₆ (BH₃·THF) is electrophilic and coordinates preferentially to electron-rich —COOH, reducing it rapidly to —CH₂OH before touching the ester.',
      'LiAlH₄ is non-selective and powerful: all three groups (—COOH, ketone, —COOCH₃) reduce completely to alcohols.',
    ],
    commonTrap:
      'Do not reduce the ester with NaBH₄—that requires LiBH₄ or LiAlH₄.',
  },
  {
    id: 'grignard-equivalents-hydroxy-ester',
    number: 2,
    category: 'Stoichiometry & Acid–Base',
    title: 'Counting Equivalents of CH₃MgBr with a Hydroxy–Ester',
    prompt:
      'How many equivalents of CH₃MgBr are required to convert methyl 3-hydroxypropanoate completely into 3-methylbutane-1,3-diol, and what gas evolves first?',
    answerSummary:
      '3 equivalents total: 1 eq is consumed in acid–base quench (evolving 1 mol CH₄↑), followed by 2 eq for SₙAE + addition at the ester.',
    keySteps: [
      '1st eq CH₃MgBr: Instant acid–base deprotonation of the protic —OH group releases 1 mol CH₄↑ and forms the magnesium alkoxide.',
      '2nd eq CH₃MgBr: Nucleophilic acyl substitution (SₙAE) displaces —OCH₃⁻ to give a methyl ketone intermediate.',
      '3rd eq CH₃MgBr + H₂O workup: Second nucleophilic addition onto the ketone yields the tertiary alcohol, and workup re-protonates both alkoxides.',
    ],
    commonTrap:
      'Forgetting the acidic —OH proton leads to answering 2 equivalents instead of 3.',
  },
  {
    id: 'cyclic-lactone-reduction',
    number: 3,
    category: 'Cyclic Ester Ring-Opening',
    title: 'γ-Butyrolactone with LiAlH₄ vs. DIBAL-H at −78 °C',
    prompt:
      'Compare the final products when γ-butyrolactone (a 5-membered cyclic ester) is treated with excess LiAlH₄ vs. 1 eq DIBAL-H at −78 °C (each followed by H₂O).',
    answerSummary:
      'LiAlH₄ opens the ring completely to butane-1,4-diol; DIBAL-H at −78 °C transfers one H⁻ and stops at the cyclic hemiacetal (lactol).',
    keySteps: [
      'With LiAlH₄, the leaving alkoxide remains tethered to the carbon chain—ring collapse forms an open hydroxy-aldehyde that immediately accepts a second H⁻ to yield butane-1,4-diol.',
      'With DIBAL-H at −78 °C, the bulky aluminum tetrahedral intermediate stays intact until cold aqueous workup, cleanly stopping at the 5-membered lactol (2-hydroxytetrahydrofuran).',
    ],
    commonTrap:
      'The ester oxygen is part of the ring, so it is NOT lost as a separate alcohol—it stays attached as one of the two —OH groups in the 1,4-diol.',
  },
  {
    id: 'orthogonal-b2h6-nabh4',
    number: 4,
    category: 'Orthogonal Selectivity',
    title: 'Reversing Selectivity on an Acid Chloride–Carboxylic Acid',
    prompt:
      'Show how NaBH₄ and B₂H₆ act on opposite ends of ClOC—(CH₂)₃—COOH to give complementary hydroxy-acid and hydroxy-acyl-chloride products.',
    answerSummary:
      'NaBH₄ reduces —COCl (sparing —COOH); B₂H₆ reduces —COOH (sparing —COCl).',
    keySteps: [
      'NaBH₄ (nucleophilic) attacks the highly electrophilic —COCl via SₙAE and subsequent addition to form —CH₂OH, while —COOH remains unreduced.',
      'B₂H₆ (electrophilic) reacts rapidly with the electron-rich —COOH group to form —CH₂OH, while the electron-poor —COCl is uniquely spared.',
    ],
    commonTrap:
      'Acid chlorides are the single carbonyl derivative that B₂H₆ does not readily reduce—making NaBH₄ and B₂H₆ an exact complementary pair.',
  },
  {
    id: 'nitrile-ester-bifunctional',
    number: 5,
    category: 'Bifunctional Synthesis',
    title: 'Nitrile–Ester with Excess PhMgBr vs. DIBAL-H (2 eq, −78 °C)',
    prompt:
      'Determine the major product and reagent stoichiometry when ethyl 3-cyanopropanoate (NC—CH₂—CH₂—COOC₂H₅) reacts with (a) excess PhMgBr, then H₂O, and (b) 2 eq DIBAL-H at −78 °C, then H₂O.',
    answerSummary:
      '(a) Consumes 3 eq PhMgBr → phenyl ketone at the nitrile end + 3° diphenyl alcohol at the ester end; (b) 2 eq DIBAL-H → 1,4-dialdehyde (succinaldehyde).',
    keySteps: [
      'Excess PhMgBr: The ester undergoes SₙAE + addition (2 eq) to form —C(OH)Ph₂, while the nitrile accepts only 1 eq to form an imine salt that hydrolyzes to a phenyl ketone (Ph—C=O).',
      '2 eq DIBAL-H at −78 °C: Both the nitrile (via iminium intermediate) and the ester stop cleanly after a single hydride transfer, yielding OHC—CH₂—CH₂—CHO upon hydrolysis.',
    ],
    commonTrap:
      'Nitriles stop at ketones with excess Grignard because the negatively charged imine salt repels a second PhMgBr—unlike esters, which react twice.',
  },
] as const;

export function toggleExampleReveal(
  hiddenIds: ReadonlySet<WorkedExampleId>,
  id: WorkedExampleId
): Set<WorkedExampleId> {
  const next = new Set(hiddenIds);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

export function createPracticeModeSet(enabled: boolean): Set<WorkedExampleId> {
  if (!enabled) return new Set<WorkedExampleId>();
  return new Set<WorkedExampleId>(WORKED_EXAMPLES.map((ex) => ex.id));
}
