import type { TextbookBlock } from './textbookBlocks';
import { MCQ_BACKFILL_Q1_TO_Q75 } from './mcqBackfillQ1ToQ75';
import { MCQ_BACKFILL_Q76_TO_Q105 } from './mcqBackfillQ76ToQ105';

export type McqTopicId =
  | 'aldehydes-ketones'
  | 'acyl-derivatives'
  | 'nitriles-acids-amides'
  | 'organometallics'
  | 'metallic-hydrides'
  | 'metal-reductions'
  | 'deoxygenation-comparison'
  | 'chemoselectivity-stereo'
  | 'ketone-popoff-oxidation'
  | 'alcohol-oxidizing-agents'
  | 'aldehyde-diagnostic-tests'
  | 'carbenes-cyclopropanation'
  | 'reimer-tiemann-kolbe'
  | 'cumene-baeyer-villiger'
  | 'ethers-pinacol-checkpoints'
  | 'c2-beta-keto-decarboxylation'
  | 'c2-bg-unsat-aromatics'
  | 'c2-tandem-hydrolysis-ozonolysis'
  | 'c2-dicarboxylic-heating'
  | 'c2-hydroxy-amino-heating'
  | 'c2-nar-rate-order'
  | 'c2-nahso3-adducts'
  | 'c2-hcn-cyanohydrins'
  | 'c2-acetals-ketals-diols'
  | 'c2-protection-sugars'
  | 'c2-hydration-thioacetals'
  | 'c2-nh2z-oximes'
  | 'c2-paal-knorr'
  | 'c2-enamine-strecker'
  | 'c2-osazone'
  | 'c2-self-aldol'
  | 'c2-intra-cross-aldol'
  | 'c2-haloform';

export type McqMode = 'single' | 'multiple' | 'numerical';
export type McqOptionLetter = 'A' | 'B' | 'C' | 'D';

export interface McqOption {
  letter: McqOptionLetter;
  /** Short accessible label / chemical text (always provided for accessibility & text-only options) */
  label: string;
  /** Optional secondary subtext shown cleanly below label/visual */
  sublabel?: string;
  /** Optional SVG visual key rendered inside the option card */
  visualKey?: string;
}

export interface McqQuestion {
  id: string;
  /** Original problem number(s) from the lecture sequence */
  pdfNumber: string;
  topic: McqTopicId;
  mode: McqMode;
  title: string;
  prompt: string;
  /** Optional fluid textbook blocks inside the prompt (reaction sequences, equations, tables) */
  promptWriteup?: readonly TextbookBlock[];
  /** Optional SVG visual key rendered inside the question prompt card */
  promptVisualKey?: string;
  /** SVG visual key rendered inside the revealed Solution Drawer */
  solutionVisualKey: string;
  options: readonly McqOption[];
  correctLetters: readonly McqOptionLetter[];
  /** Exact or target numeric value when mode === 'numerical' */
  numericalAnswer?: number;
  /** Accepted +/- tolerance for mode === 'numerical' (defaults to 1e-6 for integers) */
  numericalTolerance?: number;
  /** Optional unit badge shown beside the numeric input */
  numericalUnit?: string;
  hint: string;
  verdict: string;
  solutionSteps: readonly string[];
  trapNote: string;
  /**
   * Fluid textbook-style solution write-up with inline SVGs, reaction flows,
   * aligned calculations, and callouts. Renders openly when submitted/unlocked.
   */
  solutionWriteup?: readonly TextbookBlock[];
}

export interface McqTopicMeta {
  id: McqTopicId;
  label: string;
  shortLabel: string;
}

export const MCQ_TOPICS: readonly McqTopicMeta[] = [
  {
    id: 'aldehydes-ketones',
    label: '1. Aldehydes & Ketones',
    shortLabel: 'Aldehydes & Ketones',
  },
  {
    id: 'acyl-derivatives',
    label: '2. Acyl Derivatives & Rings',
    shortLabel: 'Acyl & Rings',
  },
  {
    id: 'nitriles-acids-amides',
    label: '3. Nitriles, Acids & Acid–Base',
    shortLabel: 'Nitriles & Acid–Base',
  },
  {
    id: 'organometallics',
    label: '4. Organometallics & Synthesis',
    shortLabel: 'Organometallics',
  },
  {
    id: 'metallic-hydrides',
    label: '5. Metallic Hydrides',
    shortLabel: 'Metallic Hydrides',
  },
] as const;

const MCQ_QUESTIONS_CORE: readonly McqQuestion[] = [
  /* ========================================================================
     TOPIC 1: ALDEHYDES & KETONES (Q12, Q13, Q14, Q29, Q31)
     ======================================================================== */
  {
    id: 'q12',
    pdfNumber: 'Q12',
    topic: 'aldehydes-ketones',
    mode: 'multiple',
    title: 'Selective Ketone Reduction in a γ-Keto Acid',
    prompt:
      'Which reagent(s) selectively reduce ONLY the ketone carbonyl of 4-oxo-4-phenylbutanoic acid while leaving the carboxylic acid (—COOH) intact?',
    promptVisualKey: 'q12-prompt',
    solutionVisualKey: 'q12-sol',
    options: [
      {
        letter: 'A',
        label: 'NaBH₄ / EtOH',
        sublabel: 'Mild nucleophilic hydride',
      },
      {
        letter: 'B',
        label: '(1) DIBAL-H (1 eq, −78 °C), (2) H₂O',
        sublabel: 'Low-temperature hydride transfer',
      },
      {
        letter: 'C',
        label: '(1) LiAlH₄ (excess), (2) H₂O',
        sublabel: 'Strong non-selective hydride',
      },
      {
        letter: 'D',
        label: '(1) B₂H₆ (BH₃·THF), (2) H₂O',
        sublabel: 'Electrophilic borane',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Compare nucleophilic mild hydrides (which target the ketone C=O) against LiAlH₄ and electrophilic B₂H₆ (which both reduce —COOH).',
    verdict:
      'Both NaBH₄/EtOH and cold DIBAL-H reduce only the ketone to a 2° alcohol, leaving —COOH untouched.',
    solutionSteps: [
      'NaBH₄ in EtOH is mild and nucleophilic: it readily reduces the ketone C=O to —CH(OH)— but cannot reduce —COOH.',
      'DIBAL-H (1 eq, −78 °C) selectively reduces the more electrophilic ketone group without reducing the carboxylic acid to a primary alcohol.',
      'LiAlH₄ reduces both the ketone and —COOH to the 1,4-diol; B₂H₆ reduces —COOH fastest and also reduces the ketone to the same 1,4-diol.',
    ],
    trapNote:
      'Do not pick B₂H₆—borane reduces carboxylic acids faster than ketones and converts this substrate completely into the 1,4-diol.',
  },
  {
    id: 'q13',
    pdfNumber: 'Q13',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Grignard Addition to (3R)-3-Methylcyclohexanone',
    prompt:
      'Predict the major product formed when 3-methylcyclohexanone (with a dashed C3 methyl) reacts with (1) CH₃MgBr, (2) H₂O.',
    promptVisualKey: 'q13-prompt',
    solutionVisualKey: 'q13-sol',
    options: [
      {
        letter: 'A',
        label: '1,3-Dimethylcyclohexan-1-ol (diastereomeric pair)',
        sublabel: 'New stereocenter at C1; C3 dash retained',
        visualKey: 'q13-opt-a',
      },
      {
        letter: 'B',
        label: '3-Methylcyclohexan-1-ol',
        sublabel: '2° alcohol without methyl addition',
        visualKey: 'q13-opt-b',
      },
      {
        letter: 'C',
        label: '1,3-Dimethylcyclohexan-1-ol with C3 inverted',
        sublabel: 'C3 wedge inverted',
        visualKey: 'q13-opt-c',
      },
      {
        letter: 'D',
        label: '2,3-Dimethylcyclohexan-1-ol',
        sublabel: 'Attack at α-carbon',
        visualKey: 'q13-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃MgBr attacks the planar sp² carbonyl carbon from both faces; the existing C3 stereocenter does not break any bonds.',
    verdict:
      'Nucleophilic addition at C1 yields 1,3-dimethylcyclohexan-1-ol as a pair of diastereomers while retaining the dashed C3 methyl.',
    solutionSteps: [
      'CH₃ᵟ⁻ attacks the sp² C=O carbon at C1 from either the top or bottom face, generating a new chiral center (*) at C1.',
      'Because C3 already holds a fixed dashed methyl group and undergoes no bond cleavage, its configuration stays dashed.',
      'The two resulting products (cis and trans 1,3-dimethylcyclohexan-1-ol) are non-mirror-image stereoisomers (diastereomers).',
    ],
    trapNote:
      'The product mixture is NOT a racemic pair of enantiomers—because C3 stays fixed, attacking both faces of C1 generates diastereomers.',
  },
  {
    id: 'q14',
    pdfNumber: 'Q14',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Hydride Reduction of 4-Methylcyclohexanone',
    prompt:
      'Predict the product structure when 4-methylcyclohexanone (with a wedged C4 methyl) is treated with NaBH₄ in EtOH.',
    promptVisualKey: 'q14-prompt',
    solutionVisualKey: 'q14-sol',
    options: [
      {
        letter: 'A',
        label: '4-Methylcyclohexan-1-ol (cis/trans diastereomers, achiral)',
        sublabel: 'Plane of symmetry passes through C1–C4',
        visualKey: 'q14-opt-a',
      },
      {
        letter: 'B',
        label: '1,4-Dimethylcyclohexan-1-ol',
        sublabel: 'Tertiary alcohol',
        visualKey: 'q14-opt-b',
      },
      {
        letter: 'C',
        label: 'Methylcyclohexane',
        sublabel: 'Complete deoxygenation',
        visualKey: 'q14-opt-c',
      },
      {
        letter: 'D',
        label: '4-Methylcyclohex-1-ene',
        sublabel: 'Elimination product',
        visualKey: 'q14-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'NaBH₄ transfers H⁻ to C1 to form a 2° alcohol; check whether the ring has a plane of symmetry passing through C1 and C4.',
    verdict:
      'NaBH₄ reduces C=O to a 2° alcohol (4-methylcyclohexan-1-ol), forming achiral cis and trans geometrical diastereomers.',
    solutionSteps: [
      'H⁻ from NaBH₄ adds to C1 from either face, followed by protonation from EtOH to give —OH at C1.',
      'The C4 wedged methyl group remains untouched.',
      'Both cis and trans 4-methylcyclohexan-1-ol possess a plane of symmetry through C1–C4, so neither isomer is optically active.',
    ],
    trapNote:
      'Unlike Q13 (3-methyl), C1 and C4 are NOT chiral centers here—the ring is symmetrically substituted on both sides.',
  },
  {
    id: 'q29',
    pdfNumber: 'Q29',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Grignard Addition with Heavy Water (D₂O) Workup',
    prompt:
      'Identify the major organic product when butan-2-one reacts with (1) PhMgBr followed by (2) D₂O workup.',
    promptVisualKey: 'q29-prompt',
    solutionVisualKey: 'q29-sol',
    options: [
      {
        letter: 'A',
        label: '2-Phenylbutan-2-ol-O-d (—OD on C2)',
        visualKey: 'q29-opt-a',
      },
      {
        letter: 'B',
        label: '2-Phenylbutan-2-ol (—OH on C2)',
        visualKey: 'q29-opt-b',
      },
      {
        letter: 'C',
        label: '2-Deuterio-2-phenylbutane',
        visualKey: 'q29-opt-c',
      },
      {
        letter: 'D',
        label: '1-Deuterio-2-phenylbutan-2-ol',
        visualKey: 'q29-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1 builds the C–Ph bond and leaves an O⁻MgBr alkoxide; Step 2 (D₂O) supplies D⁺ strictly to oxygen.',
    verdict:
      'Phᵟ⁻ adds to the ketone carbon, and D₂O deuterates the resulting alkoxide oxygen to give racemic 2-phenylbutan-2-ol-O-d.',
    solutionSteps: [
      'PhMgBr attacks the electrophilic carbonyl carbon of butan-2-one to create a tertiary magnesium alkoxide bearing —CH₃, —Et, and —Ph.',
      'Quenching with D₂O protonates (deuterates) the negatively charged oxygen atom, installing —OD.',
      'C2 is bonded to four different groups (—CH₃, —Et, —Ph, —OD), so the product forms as a racemic (±) mixture.',
    ],
    trapNote:
      'D₂O does not replace the ketone oxygen or add deuterium to carbon—it solely quenches the alkoxide O⁻ to —OD.',
  },
  {
    id: 'q31',
    pdfNumber: 'Q31',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Total Stereoisomeric Alcohols from C₄H₈O + CH₃MgBr',
    prompt:
      'All possible acyclic carbonyl isomers of formula C₄H₈O are treated with CH₃MgBr followed by H₂O. How many total alcohol products (including stereoisomers) are obtained?',
    promptVisualKey: 'q31-prompt',
    solutionVisualKey: 'q31-sol',
    options: [
      { letter: 'A', label: '3 products' },
      { letter: 'B', label: '4 products' },
      { letter: 'C', label: '5 products' },
      { letter: 'D', label: '6 products' },
    ],
    correctLetters: ['C'],
    hint: 'First list all aldehyde and ketone isomers of C₄H₈O (there are 3), add —CH₃ to each carbonyl, then count chiral centers.',
    verdict:
      '5 total stereoisomeric alcohols: 2 enantiomers from butanal + 1 achiral alcohol from butan-2-one + 2 enantiomers from 2-methylpropanal.',
    solutionSteps: [
      'C₄H₈O has 3 carbonyl isomers: (i) butanal, (ii) butan-2-one, and (iii) 2-methylpropanal.',
      'Butanal + CH₃MgBr → pentan-2-ol (1 chiral center → 2 enantiomers: d + l).',
      'Butan-2-one + CH₃MgBr → 2-methylbutan-2-ol (two identical —CH₃ groups → achiral → 1 product).',
      '2-Methylpropanal + CH₃MgBr → 3-methylbutan-2-ol (1 chiral center → 2 enantiomers: d + l). Total = 2 + 1 + 2 = 5.',
    ],
    trapNote:
      'Adding CH₃MgBr to a methyl ketone (butan-2-one) places two identical methyl groups on C2, so that alcohol is achiral (counts as 1, not 2).',
  },

  /* ========================================================================
     TOPIC 2: ACYL DERIVATIVES & STRAINED RINGS (Q20, Q22, Q25, Q26, Q70, Q73)
     ======================================================================== */
  {
    id: 'q20',
    pdfNumber: 'Q20',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Ring-Opening of Phthalide with Excess CH₃MgBr',
    prompt:
      'Predict the major product when phthalide (a bicyclic lactone) reacts with excess CH₃MgBr followed by H₂O workup.',
    promptVisualKey: 'q20-prompt',
    solutionVisualKey: 'q20-sol',
    options: [
      {
        letter: 'A',
        label: '2-(2-Hydroxypropan-2-yl)benzyl alcohol',
        sublabel: 'Ring opens to 3° + 1° diol',
        visualKey: 'q20-opt-a',
      },
      {
        letter: 'B',
        label: '1-Methyl-1,3-dihydroisobenzofuran-1-ol',
        sublabel: 'Unopened cyclic hemiacetal',
        visualKey: 'q20-opt-b',
      },
      {
        letter: 'C',
        label: '1,2-Bis(hydroxymethyl)benzene',
        sublabel: 'Two 1° alcohols (no Me added)',
        visualKey: 'q20-opt-c',
      },
      {
        letter: 'D',
        label: '2-Acetylbenzyl alcohol',
        sublabel: 'Stops at methyl ketone',
        visualKey: 'q20-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'A lactone is a cyclic ester: the 1st eq CH₃MgBr opens the ring to a hydroxy-ketone alkoxide, and the 2nd eq attacks that ketone.',
    verdict:
      'Excess CH₃MgBr adds twice to the lactone carbonyl, cleaving the C–O ring bond to yield the ortho benzylic 1°,3°-diol.',
    solutionSteps: [
      '1st eq CH₃MgBr attacks the lactone C=O; collapse of the tetrahedral intermediate expels the tethered ring oxygen (—CH₂O⁻MgBr), forming an ortho-acetyl benzyl alkoxide.',
      '2nd eq CH₃MgBr immediately attacks the newly formed methyl ketone (faster than ester attack) to give the bis-alkoxide.',
      'Aqueous workup protonates both oxygens, yielding the 1°,3°-diol while retaining the original ring oxygen on the benzylic —CH₂OH arm.',
    ],
    trapNote:
      'Never stop at the ketone with excess Grignard—and remember the lactone ring oxygen stays tethered to the ortho carbon as —CH₂OH.',
  },
  {
    id: 'q22',
    pdfNumber: 'Q22',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Chemoselective NaBH₄ Reduction of an Enone–Ester',
    prompt:
      'Identify the major product when the given cyclohex-2-enone ester reacts with NaBH₄ in EtOH.',
    promptVisualKey: 'q22-prompt',
    solutionVisualKey: 'q22-sol',
    options: [
      {
        letter: 'A',
        label: 'Allylic 2° alcohol with ester & C=C intact',
        visualKey: 'q22-opt-a',
      },
      {
        letter: 'B',
        label: 'Diol with ester also reduced to —CH₂OH',
        visualKey: 'q22-opt-b',
      },
      {
        letter: 'C',
        label: 'Saturated alcohol (C=C also reduced)',
        visualKey: 'q22-opt-c',
      },
      {
        letter: 'D',
        label: 'Ketone intact; only ester reduced',
        visualKey: 'q22-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'NaBH₄ in EtOH reduces aldehydes and ketones selectively, while leaving esters and isolated/ring alkenes unreduced.',
    verdict:
      'NaBH₄/EtOH reduces ONLY the cyclic ketone C=O to a 2° alcohol, leaving both the methyl ester (—COOCH₃) and ring C=C intact.',
    solutionSteps: [
      'The substrate contains three potentially reactive sites: a cyclic ketone C=O, a ring C=C, and a side-chain ester —COOCH₃.',
      'NaBH₄ is too mild to reduce esters (which require LiBH₄ or LiAlH₄) and does not hydrogenate ordinary alkenes.',
      'Therefore, only the cyclic ketone C=O is reduced to —OH.',
    ],
    trapNote:
      'Reducing the ester as well happens with LiAlH₄ or LiBH₄, not with NaBH₄ in EtOH.',
  },
  {
    id: 'q25',
    pdfNumber: 'Q25',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Ethylene Carbonate with Excess CH₃MgBr',
    prompt:
      'Predict the products obtained when ethylene carbonate (a 5-membered cyclic carbonate) reacts with (1) excess CH₃MgBr, (2) H₂O.',
    promptVisualKey: 'q25-prompt',
    solutionVisualKey: 'q25-sol',
    options: [
      {
        letter: 'A',
        label: 'Ethylene glycol + tert-butanol',
        sublabel: 'Consumes 3 eq CH₃MgBr',
        visualKey: 'q25-opt-a',
      },
      {
        letter: 'B',
        label: 'Ethylene glycol + acetone',
        sublabel: 'Stops after 2 eq',
        visualKey: 'q25-opt-b',
      },
      {
        letter: 'C',
        label: '2-Hydroxyethyl acetate',
        sublabel: 'Single addition only',
        visualKey: 'q25-opt-c',
      },
      {
        letter: 'D',
        label: 'Ethylene glycol + acetic acid',
        sublabel: 'Hydrolysis product',
        visualKey: 'q25-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'A carbonate carbonyl carries TWO —OR leaving groups, so excess Grignard can perform SₙAE twice plus one final nucleophilic addition (3 eq total).',
    verdict:
      'Excess CH₃MgBr adds three times to the carbonate carbon, releasing ethylene glycol and forming tert-butanol.',
    solutionSteps: [
      '1st eq CH₃MgBr opens the ring via SₙAE, giving a hydroxyethyl acetate alkoxide.',
      '2nd eq CH₃MgBr displaces the second alkoxy tether via SₙAE, releasing the ethylene glycol di-alkoxide and forming acetone.',
      '3rd eq CH₃MgBr adds to acetone; aqueous workup gives ethylene glycol (HOCH₂CH₂OH) + tert-butanol ((CH₃)₃C—OH).',
    ],
    trapNote:
      'Carbonates (and phosgene COCl₂) have TWO leaving groups on C=O, so they consume 3 equivalents of Grignard to form symmetrical R₃C—OH.',
  },
  {
    id: 'q26',
    pdfNumber: 'Q26',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Succinic Anhydride with Excess CH₃MgBr',
    prompt:
      'Predict the major product when succinic anhydride reacts with (1) excess CH₃MgBr followed by (2) H₂O workup.',
    promptVisualKey: 'q26-prompt',
    solutionVisualKey: 'q26-sol',
    options: [
      {
        letter: 'A',
        label: '4-Hydroxy-4-methylpentanoic acid',
        sublabel: 'One end → 3° OH; other end → —COOH',
        visualKey: 'q26-opt-a',
      },
      {
        letter: 'B',
        label: '2,5-Dimethylhexane-2,5-diol',
        sublabel: 'Both carbonyls attacked twice',
        visualKey: 'q26-opt-b',
      },
      {
        letter: 'C',
        label: '4-Oxopentanoic acid',
        sublabel: 'Stops at ketone',
        visualKey: 'q26-opt-c',
      },
      {
        letter: 'D',
        label: 'Butane-1,4-diol',
        sublabel: 'Hydride reduction product',
        visualKey: 'q26-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Opening a cyclic anhydride generates a ketone at one end and a resonance-stabilized carboxylate (—COO⁻) at the other.',
    verdict:
      'Two equivalents of CH₃MgBr react at one carbonyl to form a 3° alcohol, while the expelled —COO⁻ resists Grignard attack and protonates to —COOH.',
    solutionSteps: [
      '1st eq CH₃MgBr attacks one anhydride carbonyl and cleaves the C–O bond, forming a 4-oxopentanoate anion (Me—CO—CH₂CH₂—COO⁻).',
      '2nd eq CH₃MgBr selectively attacks the reactive ketone carbonyl (never the electron-rich carboxylate —COO⁻) to form the 3° alkoxide.',
      'Aqueous workup yields 4-hydroxy-4-methylpentanoic acid (which can reversibly equilibrate with its γ-lactone under acid).',
    ],
    trapNote:
      'Anhydrides do NOT consume 4 eq of Grignard—once the carboxylate anion forms, Grignard cannot add to it.',
  },
  {
    id: 'q70',
    pdfNumber: 'Q70',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Uncatalyzed Ring-Opening of 2,2-Dimethyloxirane',
    prompt:
      'Predict the major product when 2,2-dimethyloxirane reacts with (1) CH₃MgCl (in dry ether), (2) H₂O.',
    promptVisualKey: 'q70-prompt',
    solutionVisualKey: 'q70-sol',
    options: [
      {
        letter: 'A',
        label: '2-Methylbutan-2-ol',
        sublabel: 'Sₙ2 attack at less hindered CH₂',
        visualKey: 'q70-opt-a',
      },
      {
        letter: 'B',
        label: '2,2-Dimethylpropan-1-ol',
        sublabel: 'Attack at 3° carbon',
        visualKey: 'q70-opt-b',
      },
      {
        letter: 'C',
        label: '3-Methylbutan-1-ol',
        sublabel: 'Rearranged 1° alcohol',
        visualKey: 'q70-opt-c',
      },
      {
        letter: 'D',
        label: 'No reaction',
        sublabel: 'Cyclic ether is inert',
        visualKey: 'q70-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Strong nucleophiles like Grignard reagents open strained epoxides via an Sₙ2 pathway governed by sterics.',
    verdict:
      'CH₃ᵟ⁻ attacks the sterically less hindered CH₂ carbon of the epoxide (Sₙ2), opening the ring to give 2-methylbutan-2-ol.',
    solutionSteps: [
      'Three-membered epoxides carry heavy angle strain, making them reactive toward Grignard reagents (unlike unstrained THF).',
      'Under basic/nucleophilic conditions (no strong Lewis acid), CH₃MgCl attacks via Sₙ2 at the less substituted CH₂ carbon.',
      'The C–O bond breaks toward the tertiary carbon, and H₂O workup gives the tertiary alcohol 2-methylbutan-2-ol.',
    ],
    trapNote:
      'Contrast this directly with Q73 below: without AlCl₃, sterics control the site of attack (less substituted carbon).',
  },
  {
    id: 'q73',
    pdfNumber: 'Q73',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Lewis-Acid Catalyzed Opening of 2,2-Dimethyloxirane',
    prompt:
      'Predict the major product when 2,2-dimethyloxirane reacts with CH₃MgCl in the presence of AlCl₃, followed by H₂O workup.',
    promptVisualKey: 'q73-prompt',
    solutionVisualKey: 'q73-sol',
    options: [
      {
        letter: 'A',
        label: '2,2-Dimethylpropan-1-ol (neopentyl alcohol)',
        sublabel: 'Attack at 3° carbon with δ⁺ character',
        visualKey: 'q73-opt-a',
      },
      {
        letter: 'B',
        label: '2-Methylbutan-2-ol',
        sublabel: 'Uncatalyzed Sₙ2 product',
        visualKey: 'q73-opt-b',
      },
      {
        letter: 'C',
        label: '2-Methylpropan-2-ol',
        sublabel: 'No methyl incorporated',
        visualKey: 'q73-opt-c',
      },
      {
        letter: 'D',
        label: 'Isopropyl methyl ether',
        sublabel: 'Ether formation',
        visualKey: 'q73-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'AlCl₃ coordinates strongly to the epoxide oxygen, building partial positive charge (δ⁺) at the more substituted 3° carbon.',
    verdict:
      'AlCl₃ switches the opening to an Sₙ1-like electronic pathway: CH₃ᵟ⁻ attacks the more stable δ⁺ tertiary carbon to yield 2,2-dimethylpropan-1-ol.',
    solutionSteps: [
      'Lewis acid AlCl₃ complexes with the epoxide oxygen, polarizing the C–O bonds strongly.',
      'The tertiary carbon stabilizes partial carbocation character (δ⁺) far better than the primary CH₂ carbon.',
      'CH₃ᵟ⁻ therefore attacks the tertiary carbon, pushing the oxygen onto the CH₂ group to form 2,2-dimethylpropan-1-ol after workup.',
    ],
    trapNote:
      'Adding AlCl₃ completely reverses the regioselectivity of Q70—giving a 1° neopentyl alcohol instead of a 3° alcohol.',
  },

  /* ========================================================================
     TOPIC 3: NITRILES, ACIDS & ACID–BASE QUENCH (Q4–8, Q9, Q21, Q28, Q30, Q85, Q86b)
     ======================================================================== */
  {
    id: 'q5-8',
    pdfNumber: 'Q4–Q8',
    topic: 'nitriles-acids-amides',
    mode: 'multiple',
    title: 'Active-Hydrogen Acid–Base Quench with CH₃MgBr',
    prompt:
      'Which of the following compounds react rapidly with CH₃MgBr at room temperature to liberate methane gas (CH₄↑)?',
    promptVisualKey: 'q5-prompt',
    solutionVisualKey: 'q5-sol',
    options: [
      { letter: 'A', label: 'R—NH₂ (1° amine)' },
      { letter: 'B', label: 'R₂NH (2° amine)' },
      { letter: 'C', label: 'R₃N (3° amine)' },
      { letter: 'D', label: 'R—SH (thiol)' },
    ],
    correctLetters: ['A', 'B', 'D'],
    hint: 'CH₃MgBr is a super-strong base (pKₐ of CH₄ ≈ 50): any proton attached to O, N, or S (active H) will protonate CH₃ᵟ⁻ instantly.',
    verdict:
      'R—NH₂, R₂NH, and R—SH all possess acidic heteroatom-bound protons and evolve CH₄↑; R₃N has no N—H bond.',
    solutionSteps: [
      'R—NH₂ and R₂NH both contain acidic N—H protons (pKₐ ≈ 35–38), which immediately protonate CH₃ᵟ⁻ → CH₄↑ + RNH⁻ / R₂N⁻.',
      'R—SH has an even more acidic S—H proton (pKₐ ≈ 10), reacting vigorously to release CH₄↑ + RS⁻.',
      'R₃N (just like ethers R—O—R) has NO active N—H proton—it only coordinates via its lone pair to Mg²⁺ with no methane evolved.',
    ],
    trapNote:
      'Do not select R₃N—only primary and secondary amines have N—H protons that quench Grignard reagents.',
  },
  {
    id: 'q9',
    pdfNumber: 'Q9',
    topic: 'nitriles-acids-amides',
    mode: 'multiple',
    title: 'Acidic C–H Compounds that Quench CH₃MgBr',
    prompt:
      'Which of the following substrates react with CH₃MgBr via acid–base proton transfer to evolve CH₄↑?',
    promptVisualKey: 'q9-prompt',
    solutionVisualKey: 'q9-sol',
    options: [
      {
        letter: 'A',
        label: 'Pentane-2,4-dione (active methylene)',
        visualKey: 'q9-opt-a',
      },
      {
        letter: 'B',
        label: 'Penta-1,4-diene',
        visualKey: 'q9-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclopenta-1,3-diene',
        visualKey: 'q9-opt-c',
      },
      {
        letter: 'D',
        label: 'Diethyl ether (R—O—R)',
        visualKey: 'q9-opt-d',
      },
    ],
    correctLetters: ['A', 'C'],
    hint: 'Check which carbon anions are strongly stabilized by resonance into carbonyls or by 6π Huckel aromaticity.',
    verdict:
      'Pentane-2,4-dione (pKₐ ≈ 9) and cyclopentadiene (pKₐ ≈ 16, aromatic 6π anion) readily liberate CH₄↑; penta-1,4-diene and ethers do not.',
    solutionSteps: [
      'Pentane-2,4-dione has doubly α-activated methylene protons (pKₐ ≈ 9) stabilized by two carbonyl oxygens → fast acid–base reaction gives CH₄↑.',
      'Cyclopentadiene loses a CH₂ proton (pKₐ ≈ 16) to form the aromatic 6π cyclopentadienyl anion (Cp⁻) → evolves CH₄↑.',
      'Penta-1,4-diene (pKₐ ≈ 43) and ethers (used as Grignard solvents!) do NOT deprotonate to release CH₄.',
    ],
    trapNote:
      'Penta-1,4-diene looks doubly allylic, but without aromaticity or electron-withdrawing C=O groups, it is not acidic enough to quench CH₃MgBr.',
  },
  {
    id: 'q21',
    pdfNumber: 'Q21',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: '4-Acetylbenzonitrile with Excess CH₃MgBr',
    prompt:
      'Predict the major product when 4-acetylbenzonitrile reacts with (1) excess CH₃MgBr followed by (2) H₂O workup.',
    promptVisualKey: 'q21-prompt',
    solutionVisualKey: 'q21-sol',
    options: [
      {
        letter: 'A',
        label: '1-[4-(2-Hydroxypropan-2-yl)phenyl]ethanone',
        sublabel: 'Top —CN → —COCH₃; bottom ketone → 3° OH',
        visualKey: 'q21-opt-a',
      },
      {
        letter: 'B',
        label: '1,4-Bis(2-hydroxypropan-2-yl)benzene',
        sublabel: 'Both ends converted to 3° alcohols',
        visualKey: 'q21-opt-b',
      },
      {
        letter: 'C',
        label: '4-(2-Hydroxypropan-2-yl)benzonitrile',
        sublabel: 'Nitrile stays unreduced',
        visualKey: 'q21-opt-c',
      },
      {
        letter: 'D',
        label: '1-[4-(Aminomethyl)phenyl]ethanol',
        sublabel: 'Hydride reduction product',
        visualKey: 'q21-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Nitriles accept only ONE equivalent of Grignard (forming a repulsive imine anion until H₂O hydrolyzes it to a ketone), whereas ketones convert immediately to 3° alcohols.',
    verdict:
      'The top —CN converts to an acetyl group (—COCH₃) upon hydrolysis, while the bottom ketone accepts CH₃MgBr to become a 3° alcohol.',
    solutionSteps: [
      'Bottom ketone (—COCH₃) undergoes nucleophilic addition with 1 eq CH₃MgBr → tertiary alkoxide → —C(OH)(CH₃)₂ after workup.',
      'Top nitrile (—C≡N) accepts 1 eq CH₃MgBr to form an imine salt Ar—C(CH₃)=N⁻MgBr⁺, which repels a second carbanion.',
      'Upon aqueous workup, the imine salt hydrolyzes cleanly to the ketone —COCH₃ (total 2 eq CH₃MgBr consumed).',
    ],
    trapNote:
      'Classic mistake: the ketone from —CN is only unveiled AFTER water destroys all remaining CH₃MgBr, so it never converts to a second 3° alcohol.',
  },
  {
    id: 'q28',
    pdfNumber: 'Q28',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Intramolecular Cyclization of 4-Chlorobutan-1-ol with CH₃MgBr',
    prompt:
      'Predict the major organic product when 4-chlorobutan-1-ol reacts with CH₃MgBr followed by H₂O.',
    promptVisualKey: 'q28-prompt',
    solutionVisualKey: 'q28-sol',
    options: [
      {
        letter: 'A',
        label: 'Tetrahydrofuran (THF)',
        sublabel: '5-membered cyclic ether',
        visualKey: 'q28-opt-a',
      },
      {
        letter: 'B',
        label: 'Pentan-1-ol',
        sublabel: 'Intermolecular Sₙ2 substitution',
        visualKey: 'q28-opt-b',
      },
      {
        letter: 'C',
        label: 'But-3-en-1-ol',
        sublabel: 'E2 elimination',
        visualKey: 'q28-opt-c',
      },
      {
        letter: 'D',
        label: 'Butane-1,4-diol',
        sublabel: 'Cl replaced by OH',
        visualKey: 'q28-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Acid–base deprotonation of —OH is much faster than Sₙ2; look at the distance between the resulting —O⁻ and —CH₂Cl.',
    verdict:
      'CH₃MgBr first deprotonates —OH (evolving CH₄↑), and the tethered alkoxide undergoes fast intramolecular Sₙ2 (5-exo-tet) to close into THF.',
    solutionSteps: [
      'Fastest step: CH₃ᵟ⁻ abstracts the acidic —OH proton to release CH₄↑ and generate ⁻O—(CH₂)₄—Cl.',
      'Intramolecular Williamson ether synthesis (5-membered ring closure) rapidly displaces Cl⁻ from the terminal carbon.',
      'The major organic product is tetrahydrofuran (THF).',
    ],
    trapNote:
      'Do not perform intermolecular Sₙ2 with CH₃ᵟ⁻ to make pentan-1-ol—acid–base reaction at —OH always wins first.',
  },
  {
    id: 'q30',
    pdfNumber: 'Q30',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Counting Moles of CH₃MgBr on a Hexasubstituted Benzene',
    prompt:
      'How many moles (x) of CH₃MgBr are completely consumed by 1 mole of the given hexasubstituted benzene?',
    promptVisualKey: 'q30-prompt',
    solutionVisualKey: 'q30-sol',
    options: [
      { letter: 'A', label: 'x = 6 moles' },
      { letter: 'B', label: 'x = 7 moles' },
      { letter: 'C', label: 'x = 8 moles' },
      { letter: 'D', label: 'x = 9 moles' },
    ],
    correctLetters: ['C'],
    hint: 'Split the count into Acid–Base sites (—OH, —SH, —COOH) plus π* nucleophilic sites (—COCl = 2, —COOCH₃ = 2, —CHO = 1).',
    verdict:
      'x = 8 moles total: 3 moles for Acid–Base deprotonation + 5 moles for carbonyl nucleophilic additions.',
    solutionSteps: [
      'Acid–Base (AB) sites = 3 eq: —OH (1 eq), —SH (1 eq), and —COOH (1 eq; the resulting —COO⁻ stops reacting).',
      'Carbonyl π* sites = 5 eq: —COCl consumes 2 eq (SₙAE + addition), —COOCH₃ consumes 2 eq (SₙAE + addition), and —CHO consumes 1 eq.',
      'Total moles of CH₃MgBr consumed = 3 (AB) + 5 (π*) = 8 moles.',
    ],
    trapNote:
      'Remember that —COOH consumes ONLY 1 equivalent of Grignard (acid–base quench), NOT 3 equivalents.',
  },
  {
    id: 'q85',
    pdfNumber: 'Q85',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Gas Volume from 4-Ethynylbenzoic Acid + 1 Mole CH₃MgBr',
    prompt:
      '146 g (1 mole) of 4-ethynylbenzoic acid is treated with 1 mole of CH₃MgBr. What volume of gas is evolved at STP (22.4 L/mol)?',
    promptVisualKey: 'q85-prompt',
    solutionVisualKey: 'q85-sol',
    options: [
      { letter: 'A', label: '11.2 L of CH₄' },
      { letter: 'B', label: '22.4 L of CH₄' },
      { letter: 'C', label: '44.8 L of CH₄' },
      { letter: 'D', label: '22.4 L of H₂' },
    ],
    correctLetters: ['B'],
    hint: 'Even though the molecule has TWO acidic protons (—COOH and —C≡CH), check how many moles of limiting reagent CH₃MgBr are actually supplied.',
    verdict:
      '22.4 L of CH₄ (1 mole): CH₃MgBr is the limiting reagent (1 mole), which selectively deprotonates the far more acidic —COOH group first.',
    solutionSteps: [
      'Molecular weight of HOOC—C₆H₄—C≡CH (C₉H₆O₂) = 108 + 6 + 32 = 146 g/mol → 146 g = 1.0 mole of substrate.',
      'Although the molecule has 2 active hydrogens (—COOH, pKₐ ≈ 4.2 and terminal —C≡CH, pKₐ ≈ 25), only 1 mole of CH₃MgBr is added.',
      'The 1 mole of CH₃MgBr reacts quantitatively with the stronger acid (—COOH) to produce exactly 1 mole of CH₄ gas = 22.4 L at STP.',
    ],
    trapNote:
      'Do not double to 44.8 L—you can never generate more moles of CH₄ than the 1 mole of CH₃MgBr provided.',
  },
  {
    id: 'q86b',
    pdfNumber: 'Q86(b)',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Minimum CH₃MgBr for Complete H/D/T Exchange',
    prompt:
      'Find the minimum moles (x_min) of CH₃MgBr required, followed by H₂O workup, to convert the isotopic triol (bearing —OH, —OD, —OT) completely into the all-protium (—OH, —OH, —OH) triol.',
    promptVisualKey: 'q86b-prompt',
    solutionVisualKey: 'q86b-sol',
    options: [
      { letter: 'A', label: 'x_min = 2 moles' },
      { letter: 'B', label: 'x_min = 3 moles' },
      { letter: 'C', label: 'x_min = 4 moles' },
      { letter: 'D', label: 'x_min = 1 mole' },
    ],
    correctLetters: ['B'],
    hint: 'Because O—H breaks faster than O—D and O—T (kinetic isotope effect), you cannot skip the already-present —OH group!',
    verdict:
      'x_min = 3 moles: the —OH group is deprotonated fastest (O—H bond is weakest), so all three hydroxyl arms must be deprotonated before H₂O workup.',
    solutionSteps: [
      'Zero-point energy makes O—H easier to cleave than O—D, which is easier to cleave than O—T (acid-base rate: —OH > —OD > —OT).',
      '1st mole of CH₃MgBr reacts with —OH (releasing CH₄), 2nd mole with —OD (releasing CH₃D), and 3rd mole with —OT (releasing CH₃T).',
      'Aqueous workup (H₂O) then protonates all three —O⁻MgBr groups cleanly into —OH, requiring x_min = 3 moles.',
    ],
    trapNote:
      'Answering 2 moles (thinking only —OD and —OT need replacing) ignores that —OH reacts FIRST and consumes the 1st equivalent of CH₃MgBr.',
  },

  /* ========================================================================
     TOPIC 4: ORGANOMETALLICS, HALIDE SELECTIVITY & SYNTHESIS
     (Q53-54, Q65, Q67, Q74-78, Q82, Q84, Q102)
     ======================================================================== */
  {
    id: 'q53-54',
    pdfNumber: 'Q53–Q54',
    topic: 'organometallics',
    mode: 'multiple',
    title: 'Reaction of CH₃MgCl with Molecular Oxygen (O₂)',
    prompt:
      'Select ALL correct product matches when CH₃MgCl reacts with O₂ in different molar ratios, followed by aqueous workup (H₂O):',
    promptVisualKey: 'q53-prompt',
    solutionVisualKey: 'q53-sol',
    options: [
      {
        letter: 'A',
        label: '1 : 1 ratio → CH₃—O—OH (methyl hydroperoxide)',
      },
      {
        letter: 'B',
        label: '2 : 1 ratio → 2 CH₃—OH (methanol)',
      },
      {
        letter: 'C',
        label: '1 : 1 ratio → CH₃—CHO (acetaldehyde)',
      },
      {
        letter: 'D',
        label: '2 : 1 ratio → CH₃—O—CH₃ (dimethyl ether)',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: '1 eq of CH₃MgCl inserts into O=O to give CH₃—O—O⁻; a 2nd eq cleaves the weak peroxide O—O bond to give two CH₃O⁻.',
    verdict:
      'At 1 : 1 stoichiometry, O₂ gives methyl hydroperoxide (CH₃OOH); with 2 eq CH₃MgCl, cleavage of the peroxide bond gives 2 moles of methanol (CH₃OH).',
    solutionSteps: [
      '1 : 1 (CH₃MgCl : O₂): Nucleophilic addition to O₂ forms CH₃—O—O⁻MgCl⁺, which upon H₂O workup gives methyl hydroperoxide (CH₃—O—OH).',
      '2 : 1 (CH₃MgCl : O₂): The second CH₃ᵟ⁻ attacks the weak O—O bond of CH₃—O—O⁻MgCl⁺, producing 2 equivalents of CH₃O⁻MgCl⁺.',
      'Aqueous workup protonates both methoxides to yield 2 moles of CH₃—OH.',
    ],
    trapNote:
      'This is why Grignard reactions are always run under dry N₂/Ar atmosphere—atmospheric O₂ oxidizes RMgX into alcohols/hydroperoxides.',
  },
  {
    id: 'q65',
    pdfNumber: 'Q65',
    topic: 'organometallics',
    mode: 'single',
    title: 'Grignard Reagent with a Tertiary Alkyl Halide',
    prompt:
      'Predict the major organic product(s) when tert-butyl chloride reacts with CH₃MgCl.',
    promptVisualKey: 'q65-prompt',
    solutionVisualKey: 'q65-sol',
    options: [
      {
        letter: 'A',
        label: '2-Methylpropene (isobutylene) + CH₄↑',
        sublabel: 'E2 elimination dominates',
        visualKey: 'q65-opt-a',
      },
      {
        letter: 'B',
        label: 'Neopentane (2,2-dimethylpropane)',
        sublabel: 'Sₙ2 coupling',
        visualKey: 'q65-opt-b',
      },
      {
        letter: 'C',
        label: 'tert-Butanol',
        sublabel: 'Substitution by OH',
        visualKey: 'q65-opt-c',
      },
      {
        letter: 'D',
        label: 'No reaction',
        sublabel: 'Too hindered to react',
        visualKey: 'q65-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Backside Sₙ2 attack on a 3° alkyl halide is completely blocked, whereas CH₃ᵟ⁻ is a very strong base with 9 accessible β-hydrogens.',
    verdict:
      'CH₃MgCl acts as a strong base on 3° tert-butyl chloride, triggering E2 elimination to give 2-methylpropene + CH₄↑.',
    solutionSteps: [
      'Steric hindrance around the tertiary carbon makes Sₙ2 substitution impossible.',
      'CH₃ᵟ⁻ abstracts a β-hydrogen from one of the three methyl groups in a concerted E2 elimination, expelling Cl⁻.',
      'Major products: 2-methylpropene (isobutylene) and methane gas (CH₄↑).',
    ],
    trapNote:
      'Neopentane does NOT form via direct Grignard + 3° halide—simple 1° halides undergo Sₙ2, while 3° halides undergo E2.',
  },
  {
    id: 'q67',
    pdfNumber: 'Q67',
    topic: 'organometallics',
    mode: 'single',
    title: 'Benzylic vs. Aryl Halide Selectivity with CH₃MgCl',
    prompt:
      'Identify the major product when 1-bromo-3-(chloromethyl)benzene reacts with 1 equivalent of CH₃MgCl.',
    promptVisualKey: 'q67-prompt',
    solutionVisualKey: 'q67-sol',
    options: [
      {
        letter: 'A',
        label: '1-Bromo-3-ethylbenzene',
        sublabel: 'Sₙ2 only at benzylic —CH₂Cl',
        visualKey: 'q67-opt-a',
      },
      {
        letter: 'B',
        label: '1-(Chloromethyl)-3-methylbenzene',
        sublabel: 'Substitution at aryl —Br',
        visualKey: 'q67-opt-b',
      },
      {
        letter: 'C',
        label: '1-Ethyl-3-methylbenzene',
        sublabel: 'Both halogens displaced',
        visualKey: 'q67-opt-c',
      },
      {
        letter: 'D',
        label: 'No reaction',
        sublabel: 'Aromatic halides unreactive',
        visualKey: 'q67-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare an sp³ benzylic C–Cl bond (highly activated for Sₙ2) against an sp² aryl C–Br bond (partial double-bond character, cannot undergo Sₙ2).',
    verdict:
      'CH₃ᵟ⁻ selectively displaces the benzylic —Cl via Sₙ2 to form 1-bromo-3-ethylbenzene, leaving the aryl —Br untouched.',
    solutionSteps: [
      'Aryl halides (Csp²—Br) resist direct Sₙ2 attack because of partial double-bond resonance and blocked backside geometry.',
      'Benzylic halides (Ar—CH₂—Cl) are exceptionally fast in Sₙ2 reactions because the aromatic π-system stabilizes the transition state.',
      'CH₃ᵟ⁻ attacks the benzylic —CH₂Cl carbon to extend the chain to —CH₂CH₃, giving 1-bromo-3-ethylbenzene.',
    ],
    trapNote:
      'Even though Br is normally a better leaving group than Cl, an sp² aryl C–Br will NOT undergo Sₙ2 displacement.',
  },
  {
    id: 'q82',
    pdfNumber: 'Q82',
    topic: 'organometallics',
    mode: 'single',
    title: 'Selective Deuteration of 1-Bromo-4-chlorobenzene',
    prompt:
      'Which reagent sequence converts 1-bromo-4-chlorobenzene cleanly into monodeuterated benzene (C₆H₅D) with D at the original Br position?',
    promptVisualKey: 'q82-prompt',
    solutionVisualKey: 'q82-sol',
    options: [
      {
        letter: 'A',
        label: '(1) 1 eq Mg/Et₂O, (2) D₂O, (3) Mg/Et₂O, (4) H₂O',
      },
      {
        letter: 'B',
        label: '(1) 1 eq Mg/Et₂O, (2) H₂O, (3) Mg/Et₂O, (4) D₂O',
      },
      {
        letter: 'C',
        label: '(1) Excess Mg/Et₂O, (2) D₂O',
      },
      {
        letter: 'D',
        label: '(1) Excess Mg/Et₂O, (2) H₂O',
      },
    ],
    correctLetters: ['A'],
    hint: 'Mg inserts much faster into the weaker C—Br bond than the stronger C—Cl bond (reactivity order: R—I > R—Br > R—Cl).',
    verdict:
      'Insert 1 eq Mg selectively into C—Br first, quench with D₂O to install D, then insert Mg into C—Cl and quench with H₂O.',
    solutionSteps: [
      'Step 1: 1 eq Mg in dry ether inserts selectively into the weaker C—Br bond, forming 4-chlorophenylmagnesium bromide.',
      'Step 2: D₂O replaces —MgBr with —D, giving 1-chloro-4-deuteriobenzene.',
      'Steps 3–4: A second treatment with Mg/THF (or Et₂O) followed by H₂O replaces the remaining —Cl with —H to yield C₆H₅D.',
    ],
    trapNote:
      'Using excess Mg first and quenching with D₂O would produce 1,4-dideuteriobenzene instead of C₆H₅D.',
  },
  {
    id: 'q84',
    pdfNumber: 'Q84',
    topic: 'organometallics',
    mode: 'single',
    title: 'Sterically Hindered Ketone + Isopropylmagnesium Chloride',
    prompt:
      'When di-tert-butyl ketone reacts with (1) isopropylmagnesium chloride followed by (2) NH₄Cl, what Alcohol + Alkene pair is formed?',
    promptVisualKey: 'q84-prompt',
    solutionVisualKey: 'q84-sol',
    options: [
      {
        letter: 'A',
        label: '2,2,4,4-Tetramethylpentan-3-ol + Propene',
        sublabel: 'β-Hydride reduction via 6-membered TS',
        visualKey: 'q84-opt-a',
      },
      {
        letter: 'B',
        label: '3-Isopropyl-2,2,4,4-tetramethylpentan-3-ol + Propane',
        sublabel: 'Normal 1,2-addition',
        visualKey: 'q84-opt-b',
      },
      {
        letter: 'C',
        label: '2,2,4,4-Tetramethylpentan-3-ol + Ethene',
        sublabel: '2-carbon alkene byproduct',
        visualKey: 'q84-opt-c',
      },
      {
        letter: 'D',
        label: 'tert-Butanol + 2-Methylpropene',
        sublabel: 'C–C bond cleavage',
        visualKey: 'q84-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both the ketone (two bulky t-Bu groups) and the Grignard (i-Pr) are severely crowded, AND i-PrMgCl possesses β-hydrogens.',
    verdict:
      'Steric crowding blocks normal alkyl addition; instead, i-PrMgCl transfers a β-hydride via a 6-membered cyclic TS to reduce the ketone to a 2° alcohol and release propene.',
    solutionSteps: [
      'Di-tert-butyl ketone is too sterically congested for direct carbon-carbon attack by bulky i-PrMgCl.',
      'Mg²⁺ coordinates to the carbonyl oxygen, organizing a 6-membered cyclic transition state that transfers a β-H⁻ from the isopropyl group to the carbonyl carbon.',
      'Workup with NH₄Cl gives the 2° alcohol (2,2,4,4-tetramethylpentan-3-ol) while the isopropyl group departs as propene (CH₃CH=CH₂).',
    ],
    trapNote:
      'This β-hydride reduction only happens when BOTH the ketone is heavily hindered AND the Grignard reagent carries a β-hydrogen (CH₃MgCl cannot do this).',
  },
  {
    id: 'q102',
    pdfNumber: 'Q102',
    topic: 'organometallics',
    mode: 'multiple',
    title: 'Retrosynthesis of 2-Phenylbutan-2-ol via Grignard Addition',
    prompt:
      'Select ALL valid (Carbonyl Compound + RMgX) pairs that synthesize 2-phenylbutan-2-ol after aqueous workup.',
    promptVisualKey: 'q102-prompt',
    solutionVisualKey: 'q102-sol',
    options: [
      {
        letter: 'A',
        label: 'Butan-2-one + PhMgBr',
        visualKey: 'q102-opt-a',
      },
      {
        letter: 'B',
        label: 'Acetophenone + EtMgBr',
        visualKey: 'q102-opt-b',
      },
      {
        letter: 'C',
        label: 'Propiophenone + MeMgBr',
        visualKey: 'q102-opt-c',
      },
      {
        letter: 'D',
        label: 'Benzaldehyde + s-BuMgBr',
        visualKey: 'q102-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'A 3° alcohol with three different groups (—Me, —Et, —Ph) can be disconnected along any of its three C–C bonds to give 3 valid ketone + RMgX pairs.',
    verdict:
      'All three ketone + Grignard combinations yield 2-phenylbutan-2-ol; the aldehyde route gives a 2° alcohol instead.',
    solutionSteps: [
      'Disconnect —Ph: Butan-2-one + PhMgBr → 2-phenylbutan-2-ol (✓).',
      'Disconnect —Et: Acetophenone (Ph—CO—Me) + EtMgBr → 2-phenylbutan-2-ol (✓).',
      'Disconnect —Me: Propiophenone (Ph—CO—Et) + MeMgBr → 2-phenylbutan-2-ol (✓).',
      'Benzaldehyde (an aldehyde) + s-BuMgBr would yield a 2° alcohol (2-methyl-1-phenylbutan-1-ol), NOT this 3° alcohol.',
    ],
    trapNote:
      'Count the three distinct R groups attached to the C—OH carbon: 3 distinct groups always yield exactly 3 distinct ketone + RMgX routes.',
  },

  /* ========================================================================
     TOPIC 5: METALLIC HYDRIDES (Q88-90, Q91, Q96, Q97, Q98, Q100)
     ======================================================================== */
  {
    id: 'q88-90',
    pdfNumber: 'Q88–Q90',
    topic: 'metallic-hydrides',
    mode: 'multiple',
    title: 'LiAlH₄ Reduction of Nitrogen Functional Groups',
    prompt:
      'Which of the following substrates yield a PRIMARY amine (1° amine) upon treatment with (1) excess LiAlH₄ followed by (2) H₂O?',
    promptVisualKey: 'q88-prompt',
    solutionVisualKey: 'q88-sol',
    options: [
      { letter: 'A', label: 'R—NO₂ (aliphatic nitro compound)' },
      { letter: 'B', label: 'R—N₃ (alkyl azide)' },
      { letter: 'C', label: 'R—NC (alkyl isocyanide)' },
      { letter: 'D', label: 'R—CN (alkyl nitrile)' },
    ],
    correctLetters: ['A', 'B', 'D'],
    hint: 'Track which atom is attached to R: in an isocyanide (R—N≡C), the carbon stays on the far side of nitrogen, creating an N—CH₃ group.',
    verdict:
      'R—NO₂, R—N₃, and R—CN all yield 1° amines (R—NH₂ or R—CH₂NH₂), whereas R—NC yields a 2° N-methylamine (R—NH—CH₃).',
    solutionSteps: [
      'R—NO₂ + LiAlH₄ → R—NH₂ (1° amine; note: aromatic Ar—NO₂ gives azobenzene Ar—N=N—Ar with LAH).',
      'R—N₃ + LiAlH₄ → R—NH₂ (1° amine) + N₂↑.',
      'R—CN + LiAlH₄ → R—CH₂—NH₂ (1° amine with one extra CH₂).',
      'R—NC + LiAlH₄ → R—NH—CH₃ (2° amine, NOT 1°!).',
    ],
    trapNote:
      'Always distinguish nitriles (R—CN → 1° amine R—CH₂NH₂) from isocyanides (R—NC → 2° amine R—NH—CH₃).',
  },
  {
    id: 'q91',
    pdfNumber: 'Q91',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Tertiary Amide Reduction with LiAlH₄ or B₂H₆',
    prompt:
      'Identify the major product when N,N-dimethylpropanamide is treated with excess LiAlH₄ (or B₂H₆) followed by H₂O.',
    promptVisualKey: 'q91-prompt',
    solutionVisualKey: 'q91-sol',
    options: [
      {
        letter: 'A',
        label: 'N,N-Dimethylpropan-1-amine (3° amine)',
        visualKey: 'q91-opt-a',
      },
      {
        letter: 'B',
        label: 'Propan-1-ol + dimethylamine',
        visualKey: 'q91-opt-b',
      },
      {
        letter: 'C',
        label: 'Propanal + dimethylamine',
        visualKey: 'q91-opt-c',
      },
      {
        letter: 'D',
        label: '1-(Dimethylamino)propan-1-ol',
        visualKey: 'q91-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Unlike esters, amides retain nitrogen and lose oxygen (C=O → CH₂) via an iminium intermediate.',
    verdict:
      'Both LiAlH₄ and B₂H₆ deoxygenate the amide C=O cleanly to CH₂, yielding the 3° amine N,N-dimethylpropan-1-amine.',
    solutionSteps: [
      'Hydride transfers to the amide C=O, and the oxygen coordinates to Al/B to become the leaving group (—OAlH₃⁻).',
      'Nitrogen lone pair pushes out the aluminated oxygen to form an electrophilic iminium ion (CH₃CH₂—CH=N⁺Me₂).',
      'A second hydride adds to the iminium carbon to yield the 3° amine CH₃CH₂CH₂—NMe₂.',
    ],
    trapNote:
      'Do not cleave the C–N bond like an ester—because —NMe₂ is a terrible leaving group compared to —OAlH₃⁻, nitrogen stays attached.',
  },
  {
    id: 'q96',
    pdfNumber: 'Q96',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Simultaneous Imine & Ketone Reduction with NaBH₄',
    prompt:
      'Predict the major product when 4-(methylimino)cyclohexan-1-one reacts with NaBH₄ in EtOH.',
    promptVisualKey: 'q96-prompt',
    solutionVisualKey: 'q96-sol',
    options: [
      {
        letter: 'A',
        label: '4-(Methylamino)cyclohexan-1-ol',
        sublabel: 'Both C=N and C=O reduced',
        visualKey: 'q96-opt-a',
      },
      {
        letter: 'B',
        label: '4-(Methylimino)cyclohexan-1-ol',
        sublabel: 'Only C=O reduced',
        visualKey: 'q96-opt-b',
      },
      {
        letter: 'C',
        label: '4-(Methylamino)cyclohexan-1-one',
        sublabel: 'Only C=N reduced',
        visualKey: 'q96-opt-c',
      },
      {
        letter: 'D',
        label: '4-Aminocyclohexan-1-ol',
        sublabel: 'N-methyl lost',
        visualKey: 'q96-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the metallic hydride reactivity table: NaBH₄ reduces aldehydes, ketones, acid chlorides, AND imines (C=N).',
    verdict:
      'NaBH₄/EtOH reduces BOTH the top imine (C=N—CH₃ → CH—NHCH₃) and the bottom ketone (C=O → CH—OH) cleanly.',
    solutionSteps: [
      'Imines (C=N—R) are readily reduced by NaBH₄ in protic solvents like EtOH to secondary amines (—NH—CH₃).',
      'Simultaneously, the bottom ketone C=O is reduced by NaBH₄ to the secondary alcohol (—OH).',
      'Final product: 4-(methylamino)cyclohexan-1-ol.',
    ],
    trapNote:
      'Students often forget that NaBH₄ reduces imines (the basis of reductive amination) alongside aldehydes and ketones.',
  },
  {
    id: 'q97',
    pdfNumber: 'Q97',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Selective Acid Chloride Reduction Over a Ketone',
    prompt:
      'Which reagent converts the top —COCl into —CH₂OH while leaving the bottom methyl ketone intact?',
    promptVisualKey: 'q97-prompt',
    solutionVisualKey: 'q97-sol',
    options: [
      { letter: 'A', label: 'NaBH₄ / MeOH (controlled / mild)' },
      { letter: 'B', label: 'LiAlH₄ (excess), then H₂O' },
      { letter: 'C', label: 'B₂H₆ (BH₃·THF), then H₂O' },
      { letter: 'D', label: 'CH₃MgBr (excess), then H₂O' },
    ],
    correctLetters: ['A'],
    hint: 'An acid chloride (—COCl) is significantly more electrophilic than a ketone, whereas B₂H₆ skips —COCl entirely and LiAlH₄ reduces both.',
    verdict:
      'Controlled NaBH₄/MeOH selectively attacks the far more electrophilic —COCl group to give —CH₂OH while sparing the ketone.',
    solutionSteps: [
      'Electrophilicity order: —COCl >> ketone C=O due to the strong inductive pull of —Cl and weak 2p–3p resonance.',
      'Mild NaBH₄ in MeOH reacts preferentially at —COCl (SₙAE + second H⁻ transfer) to yield —CH₂OH before touching the ketone.',
      'LiAlH₄ is too reactive and reduces both; B₂H₆ does NOT reduce —COCl at all (it would instead reduce the ketone!).',
    ],
    trapNote:
      'Notice the sharp contrast: B₂H₆ spares —COCl and reduces the ketone, whereas controlled NaBH₄ targets —COCl first.',
  },
  {
    id: 'q98',
    pdfNumber: 'Q98',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'DIBAL-H Reduction of 3-Formylbenzonitrile',
    prompt:
      'Predict the major product when 3-formylbenzonitrile is treated with (1) DIBAL-H (1 eq, −78 °C) followed by (2) H₂O.',
    promptVisualKey: 'q98-prompt',
    solutionVisualKey: 'q98-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzene-1,3-dicarbaldehyde (isophthalaldehyde)',
        sublabel: '—CN → —CHO; existing —CHO preserved',
        visualKey: 'q98-opt-a',
      },
      {
        letter: 'B',
        label: '3-(Hydroxymethyl)benzonitrile',
        sublabel: '—CHO → —CH₂OH; —CN intact',
        visualKey: 'q98-opt-b',
      },
      {
        letter: 'C',
        label: '3-(Aminomethyl)benzyl alcohol',
        sublabel: 'Both fully reduced',
        visualKey: 'q98-opt-c',
      },
      {
        letter: 'D',
        label: '3-Formylbenzoic acid',
        sublabel: 'Hydrolysis to acid',
        visualKey: 'q98-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Under standard syllabus rules for cold DIBAL-H (1 eq, −78 °C), its signature role is converting nitriles (—CN) and esters (—COOR) selectively to aldehydes (—CHO).',
    verdict:
      'Cold DIBAL-H reduces —CN to an iminium aluminum intermediate that hydrolyzes to —CHO, yielding benzene-1,3-dicarbaldehyde.',
    solutionSteps: [
      'DIBAL-H coordinates to the nitrile nitrogen and transfers a single hydride at −78 °C to form an aldimine–Al complex.',
      'At −78 °C the intermediate is stable against over-reduction until aqueous workup hydrolyzes it to —CHO.',
      'Following the standard syllabus chemoselectivity convention for DIBAL-H on —CN/—COOR, the product is isophthalaldehyde.',
    ],
    trapNote:
      '3-(Aminomethyl)benzyl alcohol is the LiAlH₄ product, not the cold DIBAL-H product.',
  },
  {
    id: 'q100',
    pdfNumber: 'Q100',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Selective Ketone Reduction in a Bicyclic Keto–Alkene–Acid',
    prompt:
      'Which reagent reduces ONLY the ketone C=O to —OH while leaving BOTH the —COOH group and the ring C=C double bond untouched?',
    promptVisualKey: 'q100-prompt',
    solutionVisualKey: 'q100-sol',
    options: [
      { letter: 'A', label: 'LAH (LiAlH₄)' },
      { letter: 'B', label: 'SBH (NaBH₄)' },
      { letter: 'C', label: 'DIBAL-H' },
      { letter: 'D', label: 'B₂H₆' },
    ],
    correctLetters: ['B'],
    hint: 'Check which single reagent ignores both —COOH and C=C while smoothly reducing ketones.',
    verdict:
      'SBH (NaBH₄) reduces ONLY the ketone to a 2° alcohol, preserving both —COOH and the alkene C=C.',
    solutionSteps: [
      'NaBH₄ (SBH) is mild and nucleophilic: it selectively reduces the ketone C=O → —OH without touching —COOH or the ring alkene.',
      'LAH (LiAlH₄) would also reduce —COOH → —CH₂OH.',
      'B₂H₆ would rapidly hydroborate the alkene C=C AND reduce —COOH → —CH₂OH.',
    ],
    trapNote:
      'Watch out for B₂H₆ whenever a C=C double bond is present—borane adds across alkenes (hydroboration) as well as reducing —COOH.',
  },
] as const;

const TOPIC_ORDER: Record<McqTopicId, number> = {
  'aldehydes-ketones': 1,
  'acyl-derivatives': 2,
  'nitriles-acids-amides': 3,
  organometallics: 4,
  'metallic-hydrides': 5,
  'metal-reductions': 6,
  'deoxygenation-comparison': 7,
  'chemoselectivity-stereo': 8,
  'ketone-popoff-oxidation': 9,
  'alcohol-oxidizing-agents': 10,
  'aldehyde-diagnostic-tests': 11,
  'carbenes-cyclopropanation': 12,
  'reimer-tiemann-kolbe': 13,
  'cumene-baeyer-villiger': 14,
  'ethers-pinacol-checkpoints': 15,
  'c2-beta-keto-decarboxylation': 16,
  'c2-bg-unsat-aromatics': 17,
  'c2-tandem-hydrolysis-ozonolysis': 18,
  'c2-dicarboxylic-heating': 19,
  'c2-hydroxy-amino-heating': 20,
  'c2-nar-rate-order': 21,
  'c2-nahso3-adducts': 22,
  'c2-hcn-cyanohydrins': 23,
  'c2-acetals-ketals-diols': 24,
  'c2-protection-sugars': 25,
  'c2-hydration-thioacetals': 26,
  'c2-nh2z-oximes': 27,
  'c2-paal-knorr': 28,
  'c2-enamine-strecker': 29,
  'c2-osazone': 30,
  'c2-self-aldol': 31,
  'c2-intra-cross-aldol': 32,
  'c2-haloform': 33,
};

function extractLeadPdfNumber(pdfNumber: string): number {
  const match = pdfNumber.match(/\d+/);
  return match ? Number(match[0]) : 9999;
}

export const MCQ_QUESTIONS: readonly McqQuestion[] = [
  ...MCQ_QUESTIONS_CORE,
  ...MCQ_BACKFILL_Q1_TO_Q75,
  ...MCQ_BACKFILL_Q76_TO_Q105,
].sort((a, b) => {
  const topicDiff = TOPIC_ORDER[a.topic] - TOPIC_ORDER[b.topic];
  if (topicDiff !== 0) return topicDiff;
  const numDiff = extractLeadPdfNumber(a.pdfNumber) - extractLeadPdfNumber(b.pdfNumber);
  if (numDiff !== 0) return numDiff;
  return a.pdfNumber.localeCompare(b.pdfNumber);
});

export interface McqQuestionState {
  selectedLetters: McqOptionLetter[];
  numericalInput?: string;
  submitted: boolean;
  hintVisible: boolean;
  solutionVisible: boolean;
}

export type McqOptionFeedbackState = 'correct' | 'wrong' | 'missed' | 'neutral';

export interface McqEvaluation {
  isCorrect: boolean;
  optionStates: Record<McqOptionLetter, McqOptionFeedbackState>;
}

export function createInitialQuestionState(): McqQuestionState {
  return {
    selectedLetters: [],
    numericalInput: '',
    submitted: false,
    hintVisible: false,
    solutionVisible: false,
  };
}

/**
 * Strictly enforces the color visibility rule:
 * Question & option structures remain monochrome until the user has
 * submitted an answer, opened the Hint, or opened the Solution.
 */
export function shouldShowQuestionColor(state: McqQuestionState): boolean {
  return state.submitted || state.hintVisible || state.solutionVisible;
}

export function toggleOptionSelection(
  current: readonly McqOptionLetter[],
  letter: McqOptionLetter,
  mode: McqMode
): McqOptionLetter[] {
  if (mode === 'single') {
    return current.length === 1 && current[0] === letter ? [] : [letter];
  }
  const exists = current.includes(letter);
  const next = exists
    ? current.filter((l) => l !== letter)
    : [...current, letter];
  const order: readonly McqOptionLetter[] = ['A', 'B', 'C', 'D'];
  return order.filter((l) => next.includes(l));
}

export function evaluateNumericalAttempt(
  question: McqQuestion,
  rawInput: string
): { isCorrect: boolean; normalizedInput: number | null } {
  const trimmed = rawInput.trim();
  if (!trimmed || question.numericalAnswer === undefined) {
    return { isCorrect: false, normalizedInput: null };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return { isCorrect: false, normalizedInput: null };
  }
  const tolerance = question.numericalTolerance ?? 1e-6;
  const isCorrect = Math.abs(parsed - question.numericalAnswer) <= tolerance;
  return { isCorrect, normalizedInput: parsed };
}

export function evaluateMcqAttempt(
  question: McqQuestion,
  selectedLetters: readonly McqOptionLetter[]
): McqEvaluation {
  const selectedSet = new Set<McqOptionLetter>(selectedLetters);
  const correctSet = new Set<McqOptionLetter>(question.correctLetters);

  const isCorrect =
    selectedSet.size === correctSet.size &&
    [...correctSet].every((l) => selectedSet.has(l));

  const optionStates: Record<McqOptionLetter, McqOptionFeedbackState> = {
    A: 'neutral',
    B: 'neutral',
    C: 'neutral',
    D: 'neutral',
  };

  (['A', 'B', 'C', 'D'] as const).forEach((letter) => {
    const picked = selectedSet.has(letter);
    const right = correctSet.has(letter);
    if (picked && right) {
      optionStates[letter] = 'correct';
    } else if (picked && !right) {
      optionStates[letter] = 'wrong';
    } else if (!picked && right) {
      optionStates[letter] = 'missed';
    } else {
      optionStates[letter] = 'neutral';
    }
  });

  return { isCorrect, optionStates };
}

export function filterMcqQuestions(
  questions: readonly McqQuestion[],
  topic: McqTopicId | 'all',
  mode: McqMode | 'all'
): McqQuestion[] {
  return questions.filter((q) => {
    if (topic !== 'all' && q.topic !== topic) return false;
    if (mode !== 'all' && q.mode !== mode) return false;
    return true;
  });
}

export function computeMcqStats(
  questions: readonly McqQuestion[],
  states: Readonly<Record<string, McqQuestionState>>
): { attempted: number; correct: number; total: number } {
  let attempted = 0;
  let correct = 0;
  for (const q of questions) {
    const st = states[q.id];
    if (st && st.submitted) {
      attempted += 1;
      const isRight =
        q.mode === 'numerical'
          ? evaluateNumericalAttempt(q, st.numericalInput ?? '').isCorrect
          : evaluateMcqAttempt(q, st.selectedLetters).isCorrect;
      if (isRight) {
        correct += 1;
      }
    }
  }
  return { attempted, correct, total: questions.length };
}
