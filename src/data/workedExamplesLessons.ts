import type { TextbookBlock } from './textbookBlocks';
import { C2_U1_WORKED_EXAMPLES } from './c2Unit1LessonsData';
import { C2_U1_PART2_WORKED_EXAMPLES } from './c2Unit1Part2LessonsData';
import { C2_U2_WORKED_EXAMPLES } from './c2Unit2LessonsData';
import { C2_U3_WORKED_EXAMPLES } from './c2Unit3LessonsData';
import { C2_U4_WORKED_EXAMPLES } from './c2Unit4LessonsData';

export interface WorkedExampleReasoningStep {
  label: string;
  detail: string;
  formulaNote?: string;
}

export interface SolveTogetherCheck {
  /** Focused single-decision chemical question asked midway through the walkthrough */
  prompt: string;
  choices: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
  correctFeedback: string;
  wrongFeedback: string;
}

export interface LessonWorkedExample {
  id: string;
  eyebrow: string;
  title: string;
  problemStatement: string;
  /** Optional rich problem statement blocks (equations, tables, prompt SVG) */
  statementWriteup?: readonly TextbookBlock[];
  substrateFormula: string;
  reagentAbove: string;
  reagentBelow?: string;
  productFormula: string;
  productName: string;
  /** Step 1 sets up the molecule; then the learner answers interactiveCheck before Steps 2–3 unlock */
  interactiveCheck: SolveTogetherCheck;
  steps: readonly WorkedExampleReasoningStep[];
  ruleSummary: string;
  /** Fluid textbook-style solution walkthrough shown cleanly once solved */
  walkthroughWriteup?: readonly TextbookBlock[];
}

export const LESSON_WORKED_EXAMPLES: Readonly<
  Record<string, LessonWorkedExample>
> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 1 · GRIGNARD FOUNDATIONS, ACID–BASE & DIRECT CARBONYLS
  // ═══════════════════════════════════════════════════════════════════════════
  'we-1-1': {
    id: 'we-1-1',
    eyebrow: 'Guided Example · Lesson 1.1',
    title: 'Selective Mg Insertion on a Dihaloalkane & Dry-Ether Choice',
    problemStatement:
      '1-Bromo-4-chlorobutane is treated with 1 equivalent of Mg in dry THF, followed by D₂O workup. Which halogen reacts with Mg, and where does D end up?',
    substrateFormula: 'Br—(CH₂)₄—Cl',
    reagentAbove: '(1) 1 eq Mg / dry THF',
    reagentBelow: '(2) D₂O workup',
    productFormula: 'D—(CH₂)₄—Cl',
    productName: '1-Chloro-4-deuteriobutane',
    interactiveCheck: {
      prompt: 'With only 1 equivalent of Mg available, which bond inserts Mg first?',
      choices: [
        'C—Br (weaker bond, lower bond dissociation energy)',
        'C—Cl (more polar bond, stronger electronegativity)',
        'Neither — THF quenches Mg before insertion',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! C—Br has a much lower bond dissociation energy than C—Cl, so Mg inserts selectively into C—Br while dry THF coordinates and stabilizes Mg²⁺.',
      wrongFeedback:
        'Not quite — Mg insertion is controlled by C—X bond strength (R—I > R—Br > R—Cl), not dipole polarity, and dry aprotic THF is an ideal Lewis-base solvent.',
    },
    steps: [
      {
        label: 'Compare the two C—X bonds and verify the solvent',
        detail:
          'Dry THF is an aprotic Lewis base with lone pairs on oxygen to solvate RMgX without donating any acidic proton. Between C—Br and C—Cl, the C—Br bond is significantly weaker.',
        formulaNote: 'Mg insertion rate: R—I > R—Br > R—Cl >> R—F',
      },
      {
        label: 'Form the selective mono-Grignard reagent',
        detail:
          '1 equivalent of Mg inserts exclusively into C—Br, flipping C1 from electrophilic (δ⁺) to nucleophilic (δ⁻) while C—Cl remains intact.',
        formulaNote: 'BrMg—CH₂CH₂CH₂CH₂—Cl  (C1 is now δ⁻)',
      },
      {
        label: 'Quench with D₂O to lock deuterium at C1',
        detail:
          'The strongly basic C1 carbanion abstracts D⁺ from D₂O, placing deuterium cleanly at the exact carbon that previously held bromine.',
        formulaNote: 'D—(CH₂)₄—Cl  +  Mg(OD)Br',
      },
    ],
    ruleSummary:
      'Use dry aprotic ether (Et₂O or THF), insert Mg into the weakest C—X bond (I > Br > Cl), and remember that D₂O replaces —MgX with —D at that exact carbon.',
  },

  'we-1-2': {
    id: 'we-1-2',
    eyebrow: 'Guided Example · Lesson 1.2',
    title: 'Counting Unique Halide Precursors for a Target Alkane',
    problemStatement:
      'How many structurally distinct monobromoalkanes (R—Br) yield 2-methylbutane (isopentane) upon treatment with (1) Mg / dry Et₂O followed by (2) H₂O?',
    substrateFormula: '(CH₃)₂CH—CH₂—CH₃',
    reagentAbove: 'Retro: R—H  ⇐  R—Br',
    reagentBelow: 'Mg / Et₂O, then H₂O',
    productFormula: '4 unique monobromoalkanes',
    productName: '1-Br, 2-Br, 3-Br, and 1′-Br isomers of 2-methylbutane',
    interactiveCheck: {
      prompt: 'How many chemically non-equivalent carbon positions exist in 2-methylbutane?',
      choices: [
        '3 positions (the two CH₃ groups on C2 and C4 are all identical)',
        '4 positions (the two CH₃ on C2 are equivalent; C2, C3, and C4 are each unique)',
        '5 positions (every single carbon is distinct)',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! The two methyl groups attached to C2 are equivalent by free rotation, leaving 4 distinct sets: (C1/C1′), C2 (3°), C3 (2°), and C4 (1°).',
      wrongFeedback:
        'Check symmetry carefully: the two methyls on C2 are identical by rotation, whereas the C4 methyl sits next to a CH₂ — giving 4 unique sets in total.',
    },
    steps: [
      {
        label: 'Map the carbon skeleton of the target alkane',
        detail:
          'Draw 2-methylbutane: (CH₃)₂CH—CH₂—CH₃. Replacing —Br with —H via RMgBr + H₂O does not rearrange the carbon skeleton.',
        formulaNote: 'Skeleton stays fixed: C1(Me₂)—C2(H)—C3(H₂)—C4(H₃)',
      },
      {
        label: 'Group chemically equivalent hydrogens by symmetry',
        detail:
          'Set 1: the two equivalent —CH₃ groups on C2. Set 2: the tertiary C2—H. Set 3: the secondary C3—H₂. Set 4: the terminal C4—H₃.',
        formulaNote: '4 non-equivalent H sets → 4 structural R—Br isomers',
      },
      {
        label: 'Double-check whether an acidic D-relay applies',
        detail:
          'Because the target is a pure hydrocarbon with H₂O workup (no acidic ≡C—H or N—H), no internal proton relay occurs — the answer is strictly 4.',
        formulaNote: 'Total distinct R—Br = 4',
      },
    ],
    ruleSummary:
      'For R—X → R—H synthesis counting, count chemically non-equivalent C—H sets in the target alkane (excluding stereoisomers unless asked).',
  },

  'we-1-3': {
    id: 'we-1-3',
    eyebrow: 'Guided Example · Lesson 1.3',
    title: 'Counting Moles of CH₃MgBr Consumed & Methane Evolved',
    problemStatement:
      'One mole of 4-hydroxybutanoic acid (HO—CH₂CH₂CH₂—COOH) is treated with excess CH₃MgBr in dry ether. How many moles of CH₄ gas evolve at STP?',
    substrateFormula: 'HO—(CH₂)₃—COOH',
    reagentAbove: 'CH₃MgBr (excess)',
    reagentBelow: 'dry Et₂O (acid–base)',
    productFormula: '2 mol CH₄  (44.8 L at STP)',
    productName: 'Both —OH and —COOH donate 1 active H each',
    interactiveCheck: {
      prompt: 'After both active protons are deprotonated, does a 3rd mole of CH₃MgBr add to the resulting —COO⁻ group?',
      choices: [
        'Yes — excess CH₃MgBr reduces —COO⁻ all the way to a 3° alcohol',
        'No — the negatively charged —COO⁻ repels CH₃ᵟ⁻, so consumption stops at 2 mol',
        'Only 1 mol CH₄ evolves because —COOH reacts faster than —OH',
      ],
      correctIndex: 1,
      correctFeedback:
        'Right! Both active H atoms (—OH and —COOH) react immediately to give 2 mol CH₄, and the resulting resonance-stabilized —COO⁻ anion resists further nucleophilic attack by RMgX.',
      wrongFeedback:
        'Remember: with excess CH₃MgBr, EVERY active H reacts (giving 2 mol CH₄ here), and the carboxylate salt —COO⁻MgBr⁺ is too electron-rich for RMgX to attack.',
    },
    steps: [
      {
        label: 'Scan the entire molecule for active protons',
        detail:
          'Active protons sit on O, N, S, or sp carbons (≡C—H). Here we have one alcoholic —OH and one carboxylic —COOH: total = 2 active H atoms.',
        formulaNote: 'Active H count = 1 (—OH) + 1 (—COOH) = 2',
      },
      {
        label: 'Run diffusion-controlled acid–base quenching first',
        detail:
          'Each active H protonates 1 equivalent of CH₃ᵟ⁻ instantaneously, evolving 2 moles of methane gas (2 × 22.4 L = 44.8 L at STP).',
        formulaNote: 'HO—(CH₂)₃—COOH + 2 CH₃MgBr → ⁻O—(CH₂)₃—COO⁻ + 2 CH₄↑',
      },
      {
        label: 'Check if any neutral electrophilic C=O remains',
        detail:
          'Because —COOH is now an anionic carboxylate (—COO⁻), CH₃MgBr cannot attack it. Total CH₃MgBr consumed = 2 mol; CH₄ evolved = 2 mol.',
        formulaNote: 'Carboxylate salt stops cold with RMgX',
      },
    ],
    ruleSummary:
      'Always count active protons (—OH, —COOH, —SH, —NH, ≡C—H) first: each consumes 1 mol CH₃MgBr and liberates 1 mol CH₄ (22.4 L at STP).',
  },

  'we-1-4': {
    id: 'we-1-4',
    eyebrow: 'Guided Example · Lesson 1.4',
    title: 'Direct Carbonyl Addition & π* vs. σ* Chemoselectivity',
    problemStatement:
      'Predict the major product when 5-bromopentan-2-one (CH₃—CO—CH₂CH₂CH₂—Br) reacts with (1) 1 eq CH₃MgBr in dry ether, followed by (2) H₂O workup.',
    substrateFormula: 'CH₃—CO—(CH₂)₃—Br',
    reagentAbove: '(1) 1 eq CH₃MgBr / Et₂O',
    reagentBelow: '(2) H₂O workup',
    productFormula: '(CH₃)₂C(OH)—(CH₂)₃—Br',
    productName: '5-Bromo-2-methylpentan-2-ol (3° alcohol, C—Br intact)',
    interactiveCheck: {
      prompt: 'With 1 eq CH₃MgBr facing both a ketone C=O and a primary C—Br, where does CH₃ᵟ⁻ attack?',
      choices: [
        'At the ketone C=O (lower-energy π* LUMO beats unactivated C—Br σ*)',
        'At C—Br via Sₙ2 (bromide is a good leaving group)',
        'Equally at both sites, giving a 50:50 mixture',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Nucleophilic addition to a polar sp² carbonyl π* orbital has a far lower activation barrier than Sₙ2 displacement at an unactivated sp³ C—Br bond.',
      wrongFeedback:
        'Not quite — unlike allylic/benzylic halides, an unactivated primary C—Br loses cleanly to a ketone C=O (π* >> σ*).',
    },
    steps: [
      {
        label: 'List every electrophilic site and check for active H',
        detail:
          'No active H is present. The two electrophilic sites are the ketone carbonyl (C=O, π*) and the primary alkyl bromide (C—Br, σ*).',
        formulaNote: 'Priority: Acid–Base >> C=O (π*) >> R—X (σ*)',
      },
      {
        label: 'Add CH₃ᵟ⁻ once to the ketone carbonyl',
        detail:
          'CH₃ᵟ⁻ attacks the sp² ketone carbon, pushing the π-electrons onto oxygen to form a tertiary magnesium alkoxide while C—Br stays untouched.',
        formulaNote: '(CH₃)₂C(O⁻MgBr⁺)—(CH₂)₃—Br',
      },
      {
        label: 'Protonate on aqueous workup',
        detail:
          'Adding H₂O protonates O⁻ to give the 3° alcohol 5-bromo-2-methylpentan-2-ol. Remember: HCHO → 1°, RCHO → 2°, Ketone → 3°.',
        formulaNote: 'Ketone + RMgX → 3° Alcohol (C—Br survives)',
      },
    ],
    ruleSummary:
      'In chemoselective Grignard attacks, rank sites strictly: Active H > Aldehyde C=O > Ketone C=O > Ester C=O >> Unactivated R—X.',
  },

  'we-1-5': {
    id: 'we-1-5',
    eyebrow: 'Guided Example · Lesson 1.5',
    title: 'Spotting Steric β-Hydride Reduction & Enolization Traps',
    problemStatement:
      'Diisopropyl ketone ((i-Pr)₂C=O) is treated with bulky tert-butylmagnesium bromide (t-BuMgBr), followed by H₂O. Why is the major product a 2° alcohol instead of a 3° alcohol?',
    substrateFormula: '(i-Pr)₂C=O',
    reagentAbove: '(1) t-BuMgBr / Et₂O',
    reagentBelow: '(2) H₂O workup',
    productFormula: '(i-Pr)₂CH—OH  +  (CH₃)₂C=CH₂',
    productName: '2,4-Dimethylpentan-3-ol + Isobutylene',
    interactiveCheck: {
      prompt: 'When bulky t-BuMgBr cannot reach the crowded ketone carbon, what does its β-hydrogen do?',
      choices: [
        'Transfers as H⁻ through a 6-membered ring, reducing the ketone to a 2° alcohol',
        'Attacks oxygen directly to form a tert-butyl ether',
        'No reaction occurs — the starting ketone is recovered untouched',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Via a cyclic 6-membered transition state, t-BuMgBr transfers a β-hydride (reducing C=O to CH—OH) and eliminates isobutylene gas!',
      wrongFeedback:
        'Look closer at t-BuMgBr: it has 9 β-hydrogens ready to transfer as H⁻ through a 6-membered transition state when direct C—C attack is sterically blocked!',
    },
    steps: [
      {
        label: 'Assess steric crowding on BOTH partners',
        detail:
          'Both the ketone ((i-Pr)₂C=O) and the Grignard reagent (t-BuMgBr) are severely branched. Direct C—C bond formation suffers huge steric repulsion.',
        formulaNote: 'Bulky ketone + bulky RMgX → C—C addition blocked',
      },
      {
        label: 'Check whether the Grignard carries β-hydrogens',
        detail:
          't-BuMgBr = (CH₃)₃C—MgBr has 9 β-hydrogens! Mg coordinates to carbonyl oxygen, lining up a β-H in a cyclic 6-membered transition state.',
        formulaNote: 'Cyclic 6-e⁻ shift: β-H⁻ → C=O, releasing (CH₃)₂C=CH₂',
      },
      {
        label: 'Identify the reduced 2° alcohol + alkene byproduct',
        detail:
          'Workup gives diisopropylcarbinol (a 2° alcohol, NOT a 3° alcohol) plus isobutylene. (Note: if RMgX had NO β-H like MeMgBr on a crowded α-H ketone, enolization would occur instead.)',
        formulaNote: 'Steric reduction → 2° alcohol + alkene',
      },
    ],
    ruleSummary:
      'When both ketone and RMgX are bulky, check for β-H on the Grignard: β-H present → Meerwein-like hydride reduction (2° alcohol + alkene); no β-H → enolization.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 2 · ACYL SₙAE, STRAINED RINGS & SPECIAL GRIGNARD ELECTROPHILES
  // ═══════════════════════════════════════════════════════════════════════════
  'we-2-1': {
    id: 'we-2-1',
    eyebrow: 'Guided Example · Lesson 2.1',
    title: 'Two-Step SₙAE Cascade on an Ester vs. Stopping at Ketone',
    problemStatement:
      'Methyl benzoate (Ph—COOCH₃) reacts with excess EtMgBr in dry ether, followed by H₂O. Predict the final product and how many moles of EtMgBr are consumed.',
    substrateFormula: 'Ph—CO—OCH₃',
    reagentAbove: '(1) EtMgBr (excess)',
    reagentBelow: '(2) H₂O workup',
    productFormula: 'Ph—C(OH)(Et)₂  +  CH₃OH',
    productName: '3-Phenylpentan-3-ol (2 mol EtMgBr consumed)',
    interactiveCheck: {
      prompt: 'After the 1st equivalent of EtMgBr kicks out —OCH₃ to make Ph—CO—Et, why does the reaction NOT stop at the ketone?',
      choices: [
        'Because the ketone Ph—CO—Et is MORE electrophilic than the starting ester',
        'Because —OCH₃ attacks the ester faster than EtMgBr',
        'Because EtMgBr adds only to ketones, never to esters',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Unlike the ester, the newly formed ketone lacks resonance donation from —OCH₃, so it reacts faster with the next EtMgBr than untouched ester does.',
      wrongFeedback:
        'Compare electronics: the ester C=O is stabilized by lone-pair donation from —OCH₃, making the intermediate ketone MORE electrophilic and immediately consumed!',
    },
    steps: [
      {
        label: 'Step 1 (SₙAE): First Et⁻ adds and expels —OCH₃',
        detail:
          'Because —OCH₃ is a leaving group, the tetrahedral intermediate collapses to eject methoxide and generate propiophenone (Ph—CO—Et).',
        formulaNote: 'Ph—COOCH₃ + 1st Et⁻ → Ph—CO—Et + ⁻OCH₃',
      },
      {
        label: 'Step 2 (Nu⁻ Addⁿ): Second Et⁻ adds to the ketone',
        detail:
          'Propiophenone is more electrophilic than methyl benzoate, so a 2nd equivalent of EtMgBr adds rapidly to yield the tertiary alkoxide.',
        formulaNote: 'Ph—CO—Et + 2nd Et⁻ → Ph—C(O⁻)(Et)₂',
      },
      {
        label: 'Aqueous workup & stoichiometry check',
        detail:
          'Workup protonates both alkoxides to yield symmetrical 3-phenylpentan-3-ol + methanol. Total consumed = 2 mol EtMgBr. (To stop RCOCl at ketone, use softer R₂Cd or R₂CuLi.)',
        formulaNote: 'Ester / RCOCl + excess RMgX → Symmetrical 3° alcohol (2 eq)',
      },
    ],
    ruleSummary:
      'Acid chlorides, esters, and anhydrides carry leaving groups → excess RMgX adds TWICE (2 eq per acyl group) to install two identical R chains.',
  },

  'we-2-2': {
    id: 'we-2-2',
    eyebrow: 'Guided Example · Lesson 2.2',
    title: 'Opening a Cyclic Lactone with Excess Grignard Reagent',
    problemStatement:
      'γ-Butyrolactone (a 5-membered cyclic ester) is treated with excess CH₃MgBr, followed by H₃O⁺. What product forms, and how many moles of CH₃MgBr are consumed?',
    substrateFormula: 'γ-Butyrolactone (5-ring ester)',
    reagentAbove: '(1) CH₃MgBr (excess)',
    reagentBelow: '(2) H₃O⁺ workup',
    productFormula: 'HO—(CH₂)₃—C(OH)(CH₃)₂',
    productName: '4-Methylpentane-1,4-diol (2 mol CH₃MgBr)',
    interactiveCheck: {
      prompt: 'When the 1st CH₃MgBr collapses the tetrahedral intermediate of a lactone, what happens to the expelled oxygen?',
      choices: [
        'It leaves as a separate methanol molecule',
        'It stays tethered to the same chain as an alkoxide —O⁻, opening the ring into a hydroxy-ketone',
        'It prevents a second CH₃MgBr from ever attacking',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! Because the ester oxygen is part of the ring, ejecting it unzips the ring into a tethered alkoxide-ketone, which then accepts a 2nd CH₃MgBr to form a diol!',
      wrongFeedback:
        'Trace the ring atoms: the ester oxygen is covalently tethered to C4, so pushing it out opens the ring without losing any carbons — yielding a diol after 2 additions.',
    },
    steps: [
      {
        label: 'Recognize the lactone as an internal ester',
        detail:
          'γ-Butyrolactone has 4 carbons in the ring plus the ring oxygen: O—CH₂—CH₂—CH₂—C(=O). Just like an open ester, it consumes 2 eq of RMgX.',
        formulaNote: 'Lactone = cyclic ester → needs 2 eq CH₃MgBr',
      },
      {
        label: 'Step 1: Ring-opening SₙAE forms a tethered hydroxy-ketone salt',
        detail:
          '1st CH₃⁻ attacks C=O; collapse of the tetrahedral intermediate breaks the C(acyl)—O bond, opening the ring to ⁻O—CH₂CH₂CH₂—CO—CH₃.',
        formulaNote: 'Ring opens cleanly; zero carbons lost!',
      },
      {
        label: 'Step 2: 2nd CH₃⁻ adds to the ketone → 1,4-diol',
        detail:
          'The 2nd equivalent adds to the ketone carbonyl to form a di-alkoxide. H₃O⁺ workup yields 4-methylpentane-1,4-diol (1° —OH at one end, 3° —OH at the other).',
        formulaNote: 'γ-Lactone + 2 RMgX → 1,4-Diol',
      },
    ],
    ruleSummary:
      'Every lactone is a cyclic ester: excess RMgX opens the ring and adds twice to give a diol (1°/2° —OH from the ring oxygen, 3° —OH with two R groups at the former C=O).',
  },

  'we-2-3': {
    id: 'we-2-3',
    eyebrow: 'Guided Example · Lesson 2.3',
    title: 'Disconnecting a 3° Alcohol & Regioselective Epoxide Ring Opening',
    problemStatement:
      'Predict the major product when propylene oxide (2-methyloxirane) reacts with (1) PhMgBr in dry ether, followed by (2) H₃O⁺.',
    substrateFormula: 'CH₃—CH(O)CH₂  (2-methyloxirane)',
    reagentAbove: '(1) PhMgBr / Et₂O',
    reagentBelow: '(2) H₃O⁺ workup',
    productFormula: 'CH₃—CH(OH)—CH₂—Ph',
    productName: '1-Phenylpropan-2-ol (attack at less hindered CH₂)',
    interactiveCheck: {
      prompt: 'PhMgBr is a strong, basic nucleophile. Which ring carbon of 2-methyloxirane does it attack?',
      choices: [
        'The less hindered primary —CH₂— carbon via Sₙ2 inversion',
        'The more substituted —CH(CH₃)— carbon via carbocation',
        'Equal attack at both carbons because the ring is strained',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Under basic/nucleophilic Grignard conditions, epoxides open cleanly via Sₙ2 at the LESS sterically hindered carbon — extending the chain by 2 carbons.',
      wrongFeedback:
        'Watch the medium! Strong nucleophiles like RMgX open epoxides by Sₙ2 at the LESS substituted carbon (carbocation-like attack only happens in strong acid).',
    },
    steps: [
      {
        label: 'Spot the huge ring strain driving epoxide opening',
        detail:
          'Normal ethers (Et₂O, THF) are inert to RMgX, but a 3-membered oxirane has ~27 kcal/mol of angle strain — making it spring open readily.',
        formulaNote: '3-membered ring strain unlocks Sₙ2 C—O cleavage',
      },
      {
        label: 'Attack the less hindered carbon (Sₙ2 regioselectivity)',
        detail:
          'Phᵟ⁻ approaches the less crowded primary —CH₂— carbon from the backside, breaking the C—O bond onto oxygen to leave —O⁻ on C2.',
        formulaNote: 'Ph—CH₂—CH(O⁻MgBr⁺)—CH₃',
      },
      {
        label: 'Protonate on workup (2-carbon homologation)',
        detail:
          'H₃O⁺ workup gives 1-phenylpropan-2-ol. Notice that ethylene oxide adds —CH₂CH₂OH (1° alcohol), while propylene oxide gives a 2° alcohol.',
        formulaNote: 'Epoxide + RMgX → Alcohol with +2 carbons',
      },
    ],
    ruleSummary:
      'RMgX opens unsymmetrical epoxides via Sₙ2 at the LESS hindered carbon. For 3° alcohol retrosynthesis, cut each unique C—C bond at the C—OH carbon.',
  },

  'we-2-4': {
    id: 'we-2-4',
    eyebrow: 'Guided Example · Lesson 2.4',
    title: 'How to Handle Nitriles, CO₂, O₂ & Self-Quenching Intramolecular Halides',
    problemStatement:
      'Predict the major product when propanenitrile (CH₃CH₂—C≡N) reacts with (1) excess PhMgBr in dry ether, followed by (2) H₃O⁺ hydrolysis.',
    substrateFormula: 'CH₃—CH₂—C≡N',
    reagentAbove: '(1) PhMgBr (excess)',
    reagentBelow: '(2) H₃O⁺ hydrolysis',
    productFormula: 'CH₃—CH₂—CO—Ph',
    productName: 'Propiophenone (Ketone — stops at 1 addition!)',
    interactiveCheck: {
      prompt: 'Even with EXCESS PhMgBr, why does a nitrile stop cleanly at a ketone after H₃O⁺ instead of becoming a 3° alcohol?',
      choices: [
        'Because the first addition creates an anionic imine salt (R—C(Ph)=N⁻MgBr⁺) that repels a second Ph⁻',
        'Because PhMgBr is too weak to attack ketones',
        'Because nitriles have an acidic proton that quenches the second PhMgBr',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! The negatively charged imine salt (=N⁻MgBr⁺) repels any second carbanion attack, so the ketone only forms AFTER H₃O⁺ is added in step 2 (once excess PhMgBr is already destroyed)!',
      wrongFeedback:
        'Trace the intermediate before workup: Ph⁻ adds once to give R—C(Ph)=N⁻MgBr⁺. That negative charge blocks a second addition until H₃O⁺ destroys all excess Grignard and hydrolyzes =NH to =O!',
    },
    steps: [
      {
        label: 'Add 1 equivalent of Phᵟ⁻ across the polar C≡N bond',
        detail:
          'Carbon of C≡N is electrophilic (δ⁺). Phᵟ⁻ adds once, pushing one π-bond onto nitrogen to create the magnesium imine salt.',
        formulaNote: 'Et—C(Ph)=N⁻MgBr⁺  (anionic → repels 2nd Ph⁻)',
      },
      {
        label: 'Excess PhMgBr sits idle until workup',
        detail:
          'Unlike an ester, there is NO leaving group to expel and create a neutral ketone in situ. Thus 1 mole of RMgX reacts per —C≡N.',
        formulaNote: 'Stops cleanly at 1 addition even with excess RMgX',
      },
      {
        label: 'Acidic hydrolysis destroys excess RMgX and yields the ketone',
        detail:
          'Adding H₃O⁺ first quenches leftover PhMgBr, then hydrolyzes the imine (=NH) into the C=O ketone: propiophenone (Ph—CO—Et).',
        formulaNote: 'R—C≡N + R′MgX → R—CO—R′  (and CO₂ → R—COOH)',
      },
    ],
    ruleSummary:
      'Nitriles + RMgX → Ketone (stops at 1 eq via =N⁻ salt). CO₂ + RMgX → R—COOH. Never make a Grignard in the same molecule as an unprotected —OH or C=O.',
  },

  'we-2-5': {
    id: 'we-2-5',
    eyebrow: 'Guided Example · Lesson 2.5',
    title: 'Choosing 1,2- vs. 1,4-Conjugate Addition & Soft Organometallics',
    problemStatement:
      'Cyclohex-2-en-1-one is treated separately with (a) CH₃MgBr / Et₂O then H₃O⁺ and (b) (CH₃)₂CuLi (Gilman) / Et₂O then H₃O⁺. Contrast the two major products.',
    substrateFormula: 'Cyclohex-2-en-1-one (α,β-enone)',
    reagentAbove: '(a) CH₃MgBr   vs.   (b) (CH₃)₂CuLi',
    reagentBelow: 'HSAB: Hard 1,2 vs. Soft 1,4',
    productFormula: '(a) 1-Me-cyclohex-2-en-1-ol  |  (b) 3-Me-cyclohexanone',
    productName: 'Hard RMgX → 1,2-alcohol; Soft R₂CuLi → 1,4-ketone',
    interactiveCheck: {
      prompt: 'Which reagent gives clean 1,4-conjugate (Michael) addition at the β-carbon of an α,β-unsaturated ketone?',
      choices: [
        'Hard CH₃MgBr or CH₃Li (large ΔEN → attacks C=O directly)',
        'Soft Gilman reagent (CH₃)₂CuLi (or RMgX + catalytic CuI)',
        'Neither — both give only 1,2-addition to C=O',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly! Soft organocuprates (R₂CuLi or RMgX + cat. Cu⁺) match the soft β-carbon orbital of the enone, delivering clean 1,4-conjugate addition.',
      wrongFeedback:
        'Apply HSAB: high-ΔEN CH₃Li / CH₃MgBr are HARD nucleophiles that hit the hard carbonyl carbon (1,2), while soft R₂CuLi hits the softer β-carbon (1,4).',
    },
    steps: [
      {
        label: 'Identify the two electrophilic sites of the α,β-enone',
        detail:
          'C1 (the carbonyl carbon) carries high positive charge density (HARD site). C3 (the β-alkene carbon) has a large LUMO lobe with lower charge density (SOFT site).',
        formulaNote: 'C1 = Hard electrophile  |  C3 (β) = Soft electrophile',
      },
      {
        label: 'Path (a): Hard CH₃MgBr delivers 1,2-direct addition',
        detail:
          'High C–Mg bond polarity drives electrostatic attack directly at C1, forming the allylic 3° alcohol 1-methylcyclohex-2-en-1-ol.',
        formulaNote: 'CH₃MgBr / CH₃Li → 1,2-addition (allylic alcohol)',
      },
      {
        label: 'Path (b): Soft (CH₃)₂CuLi delivers 1,4-conjugate addition',
        detail:
          'Soft Cu–C bonds prefer orbital-controlled attack at C3, forming an enolate that protonates on workup to 3-methylcyclohexanone.',
        formulaNote: 'R₂CuLi (or RMgX + CuI) → 1,4-addition (saturated ketone)',
      },
    ],
    ruleSummary:
      'Hard RLi / RMgX → 1,2-addition to enones (and 2× addition to RCOCl). Soft R₂CuLi (or R₂Cd) → 1,4-addition to enones (and stops RCOCl at ketone).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 3 · METALLIC HYDRIDES & 5-REAGENT MASTERY
  // ═══════════════════════════════════════════════════════════════════════════
  'we-3-1': {
    id: 'we-3-1',
    eyebrow: 'Guided Example · Lesson 3.1',
    title: 'Using NaBH₄ to Reduce a Ketone While Sparing an Ester & Alkene',
    problemStatement:
      'Predict the product when ethyl 4-oxopent-2-enoate (or ethyl 4-oxopentanoate, CH₃—CO—CH₂CH₂—CO₂Et) reacts with NaBH₄ in ethanol.',
    substrateFormula: 'CH₃—CO—(CH₂)₂—CO₂Et',
    reagentAbove: 'NaBH₄ / EtOH',
    reagentBelow: 'mild nucleophilic hydride',
    productFormula: 'CH₃—CH(OH)—(CH₂)₂—CO₂Et',
    productName: 'Ethyl 4-hydroxypentanoate (ketone reduced, ester spared)',
    interactiveCheck: {
      prompt: 'Between the ketone (C=O) and the ester (—CO₂Et), which group(s) does NaBH₄ reduce?',
      choices: [
        'Only the ketone — NaBH₄ is too mild to reduce esters or carboxylic acids',
        'Both the ketone and the ester all the way to a diol',
        'Only the ester because —OEt is a better leaving group',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! NaBH₄ reduces ONLY the top 4 reactive groups (acid halide, aldehyde, ketone, imine) and leaves esters, acids, amides, and nitriles untouched.',
      wrongFeedback:
        'Remember NaBH₄’s strict ceiling: it reduces ONLY RCOCl, RCHO, RCOR′, and imines. Esters require LiBH₄ or LiAlH₄!',
    },
    steps: [
      {
        label: 'List every functional group in the substrate',
        detail:
          'We have a methyl ketone (—COCH₃) and an ethyl ester (—CO₂Et). Check each against NaBH₄’s 4-group reactivity ceiling.',
        formulaNote: 'NaBH₄ reduces ONLY: RCOCl, RCHO, RCOR′, C=N',
      },
      {
        label: 'Transfer H⁻ selectively to the ketone carbon',
        detail:
          'NaBH₄ is stable in protic EtOH and transfers H⁻ cleanly to the ketone carbon; the solvent protonates the resulting alkoxide to a 2° alcohol.',
        formulaNote: 'Ketone → 2° Alcohol  |  Ester → Unchanged',
      },
      {
        label: 'Verify isotope-labeling intuition (NaBD₄ / H₂O vs. NaBH₄ / D₂O)',
        detail:
          'Hydride from boron ALWAYS bonds to Carbon (C—H or C—D); proton from solvent ALWAYS bonds to Oxygen (O—H or O—D).',
        formulaNote: 'Hydride → Carbon (C—H/D)  |  Solvent → Oxygen (O—H/D)',
      },
    ],
    ruleSummary:
      'NaBH₄ is your mild surgical hydride: reduces acid halides, aldehydes, ketones, and imines — sparing esters, —COOH, amides, nitriles, and isolated C=C.',
  },

  'we-3-2': {
    id: 'we-3-2',
    eyebrow: 'Guided Example · Lesson 3.2',
    title: 'LiAlH₄ Exhaustive Reduction & the Cinnamaldehyde Exception',
    problemStatement:
      'Compare the products when (a) 4-oxopentanoic acid and (b) cinnamaldehyde (Ph—CH=CH—CHO) are treated with excess LiAlH₄ in THF, followed by H₃O⁺.',
    substrateFormula: 'Ph—CH=CH—CHO  (cinnamaldehyde)',
    reagentAbove: '(1) LiAlH₄ / THF',
    reagentBelow: '(2) H₃O⁺ workup',
    productFormula: 'Ph—CH₂—CH₂—CH₂—OH',
    productName: '3-Phenylpropan-1-ol (BOTH C=O and conjugated Ph—C=C reduced!)',
    interactiveCheck: {
      prompt: 'LiAlH₄ normally ignores isolated C=C alkenes. Why does it reduce the C=C bond of cinnamaldehyde (Ph—CH=CH—CHO)?',
      choices: [
        'Because LiAlH₄ reduces every alkene in any molecule',
        'Because the alkene is conjugated to BOTH a phenyl ring and an adjacent C=O (cinnamyl exception)',
        'Because THF hydrogenates double bonds catalytically',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly! Isolated alkenes survive LiAlH₄ untouched, but a C=C conjugated to BOTH an aryl ring and a carbonyl (cinnamic system) is reduced all the way to Ph—CH₂CH₂CH₂OH!',
      wrongFeedback:
        'Watch this classic exam exception: LiAlH₄ spares normal alkenes (even α,β-unsaturated aliphatic enones mostly), EXCEPT Ph—CH=CH—C=O systems where the benzylic/allylic Al-chelate reduces C=C too!',
    },
    steps: [
      {
        label: 'Apply LiAlH₄’s nuclear-option rule to carbonyls',
        detail:
          'LiAlH₄ reduces virtually EVERY polar functional group: aldehydes, ketones, esters, acids, amides (→ amines!), nitriles (→ 1° amines), and epoxides.',
        formulaNote: '4-Oxopentanoic acid + LAH → Pentane-1,4-diol',
      },
      {
        label: 'Check for the Ph—CH=CH—C=O cinnamyl exception',
        detail:
          'With cinnamaldehyde, NaBH₄ gives cinnamyl alcohol (Ph—CH=CH—CH₂OH, C=C intact), whereas LiAlH₄ reduces BOTH C=O and the phenyl-conjugated C=C to 3-phenylpropan-1-ol.',
        formulaNote: 'NaBH₄ → Ph—CH=CH—CH₂OH  |  LAH → Ph—CH₂CH₂CH₂OH',
      },
      {
        label: 'Remember amide & epoxide outcomes with LAH',
        detail:
          'Amides lose oxygen completely (R—CONR′₂ → R—CH₂NR′₂), and unsymmetrical epoxides open via Sₙ2 at the LESS hindered carbon.',
        formulaNote: 'LAH: Amide → Amine (keeps N!)  |  Epoxide → Sₙ2 less hindered',
      },
    ],
    ruleSummary:
      'LiAlH₄ reduces all carbonyls, —COOH, nitriles, amides (to amines), and epoxides (Sₙ2); it spares isolated C=C EXCEPT phenyl-conjugated cinnamyl systems.',
  },

  'we-3-3': {
    id: 'we-3-3',
    eyebrow: 'Guided Example · Lesson 3.3',
    title: 'Unlocking LiBH₄ & Electrophilic B₂H₆ (—COOH Over Ester!)',
    problemStatement:
      'You have a bifunctional molecule containing BOTH a carboxylic acid (—COOH) and a methyl ester (—COOCH₃). Which reagent reduces ONLY —COOH while leaving the ester intact?',
    substrateFormula: 'HOOC—(CH₂)₄—COOCH₃',
    reagentAbove: 'B₂H₆ / THF  vs.  LiBH₄ / THF',
    reagentBelow: 'electrophilic vs. nucleophilic hydride',
    productFormula: 'HO—CH₂—(CH₂)₄—COOCH₃  (with B₂H₆)',
    productName: 'Methyl 6-hydroxyhexanoate (—COOH reduced, ester spared)',
    interactiveCheck: {
      prompt: 'Why does electrophilic B₂H₆ (BH₃·THF) reduce —COOH rapidly while leaving the ester —COOCH₃ untouched?',
      choices: [
        'Because B₂H₆ is electron-deficient and coordinates preferentially to the electron-rich —COOH carbonyl (forming a reactive triacyloxyborane)',
        'Because B₂H₆ is stronger than LiAlH₄',
        'Because esters react faster with B₂H₆ than acids do',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! B₂H₆ is an ELECTROPHILIC (Lewis-acidic) reducing agent — so it targets electron-rich —COOH and amides fastest, while ignoring electron-poor acid chlorides and reacting slowly with esters!',
      wrongFeedback:
        'Think Lewis acidity: B₂H₆ seeks electron-rich oxygens (—COOH > RCHO > RCOR′ > RCONR₂ > Ester; does NOT touch RCOCl or —NO₂)!',
    },
    steps: [
      {
        label: 'Contrast the two specialty boron hydrides',
        detail:
          'LiBH₄ is a NUCLEOPHILIC hydride (slightly stronger than NaBH₄): it reduces esters, aldehydes, and ketones, while sparing —COOH and amides.',
        formulaNote: 'LiBH₄ reduces: Ester ✅  |  —COOH ❌',
      },
      {
        label: 'Flip the selectivity with electrophilic B₂H₆ / THF',
        detail:
          'B₂H₆ reacts with —COOH first (evolving H₂ and forming an activated acyloxyborane intermediate) and rapidly reduces it to —CH₂OH while sparing the ester.',
        formulaNote: 'B₂H₆ reduces: —COOH ✅ (fastest!)  |  Ester ❌ (slow)',
      },
      {
        label: 'Also note B₂H₆’s blind spots (R—COCl & —NO₂)',
        detail:
          'Because —COCl and —NO₂ are strongly electron-withdrawing (electron-poor), electrophilic B₂H₆ leaves acid chlorides and nitro groups completely untouched!',
        formulaNote: 'Need —COOH → —CH₂OH sparing ester/NO₂/COCl? Pick B₂H₆!',
      },
    ],
    ruleSummary:
      'Opposite twins: LiBH₄ reduces Ester over —COOH; electrophilic B₂H₆ reduces —COOH rapidly over Ester (and spares —COCl and —NO₂).',
  },

  'we-3-4': {
    id: 'we-3-4',
    eyebrow: 'Guided Example · Lesson 3.4',
    title: 'Stopping Esters & Nitriles Cleanly at Aldehydes with Cold DIBAL-H',
    problemStatement:
      'Predict the major product when methyl 4-cyanobenzoate (NC—C₆H₄—COOCH₃) is treated with (1) 1 eq DIBAL-H at −78 °C, followed by (2) H₃O⁺ vs. (b) 2 eq DIBAL-H at −78 °C, then H₃O⁺.',
    substrateFormula: 'NC—C₆H₄—COOCH₃',
    reagentAbove: '(1) DIBAL-H (−78 °C)',
    reagentBelow: '(2) H₃O⁺ workup',
    productFormula: 'OHC—C₆H₄—CHO  (with 2 eq at −78 °C)',
    productName: 'Terephthalaldehyde (both ester & nitrile stop at —CHO)',
    interactiveCheck: {
      prompt: 'Why is the low temperature (−78 °C) essential when reducing an ester with 1 eq DIBAL-H?',
      choices: [
        'It freezes the bulky tetrahedral aluminum hemiacetal intermediate so it does not collapse into an aldehyde until H₃O⁺ is added',
        'DIBAL-H decomposes into H₂ gas above 0 °C',
        'Low temperature prevents the aldehyde from oxidizing back to the ester',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! At −78 °C the tetrahedral Al-hemiacetal stays stable and cannot expel —OCH₃; only during H₃O⁺ workup (when DIBAL-H is destroyed) does the aldehyde appear!',
      wrongFeedback:
        'Trace the intermediate: if warmed up, the tetrahedral Al-hemiacetal collapses early into an aldehyde which gets over-reduced to a 1° alcohol. Keeping it at −78 °C traps the hemiacetal until workup!',
    },
    steps: [
      {
        label: 'Recognize DIBAL-H as a bulky, electrophilic mono-hydride',
        detail:
          'Diisobutylaluminum hydride (i-Bu₂AlH) delivers a single hydride (H⁻) after Al coordinates to the carbonyl or nitrile.',
        formulaNote: '1 eq DIBAL-H at −78 °C → single H⁻ transfer',
      },
      {
        label: 'Trap the tetrahedral intermediate at −78 °C',
        detail:
          'For esters, the Al-hemiacetal stays intact at −78 °C. For nitriles, the imine-Al complex stays intact. Neither over-reduces when kept cold.',
        formulaNote: 'At −78 °C: Ester → Al-hemiacetal | Nitrile → Al-imine',
      },
      {
        label: 'Hydrolyze to reveal the aldehyde(s)',
        detail:
          'Aqueous H₃O⁺ quenches aluminum and converts both intermediates cleanly into aldehydes (—CHO). (Note: at room temperature with excess DIBAL-H, esters go all the way to 1° alcohols.)',
        formulaNote: 'DIBAL-H (−78 °C): Ester/Lactone/Nitrile → Aldehyde!',
      },
    ],
    ruleSummary:
      'Cold DIBAL-H (1 eq, −78 °C) is the master reagent to stop esters, lactones, acid chlorides, and nitriles cleanly at aldehydes (—CHO).',
  },

  'we-3-5': {
    id: 'we-3-5',
    eyebrow: 'Guided Example · Lesson 3.5',
    title: '5-Reagent Head-to-Head on a Polyfunctional Keto-Ester-Acid',
    problemStatement:
      'Given 4-(methoxycarbonyl)-3-oxobutanoic acid (a single molecule bearing a Ketone, an Ester, and a —COOH), predict which group(s) are reduced by NaBH₄, LiBH₄, B₂H₆, and LiAlH₄.',
    substrateFormula: 'HOOC—CH₂—CO—CH₂—COOCH₃',
    reagentAbove: 'NaBH₄ · LiBH₄ · B₂H₆ · LiAlH₄',
    reagentBelow: 'compare all 4 ceilings',
    productFormula: 'Each reagent hits a distinct subset of the 3 groups!',
    productName: 'Master 5-reagent chemoselectivity matrix',
    interactiveCheck: {
      prompt: 'Which reagent reduces BOTH the ketone AND the ester to alcohols while leaving the —COOH untouched?',
      choices: [
        'NaBH₄ / EtOH',
        'LiBH₄ / THF',
        'B₂H₆ / THF',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! LiBH₄ sits right between NaBH₄ and LiAlH₄: it reduces ketones AND esters cleanly while sparing —COOH!',
      wrongFeedback:
        'Check each ceiling: NaBH₄ hits only the ketone; B₂H₆ hits —COOH (fastest) and ketone while sparing the ester; LiBH₄ hits ketone + ester while sparing —COOH!',
    },
    steps: [
      {
        label: 'Apply NaBH₄ (narrowest nucleophilic ceiling)',
        detail:
          'Reduces ONLY the ketone to a 2° alcohol; both the ester and —COOH remain untouched.',
        formulaNote: 'NaBH₄: Ketone ✅ | Ester ❌ | —COOH ❌',
      },
      {
        label: 'Apply LiBH₄ vs. B₂H₆ (complementary selective tools)',
        detail:
          'LiBH₄ reduces Ketone + Ester (spares —COOH). Electrophilic B₂H₆ reduces —COOH fastest (and ketone if excess), sparing the ester.',
        formulaNote: 'LiBH₄: Ketone + Ester ✅ | B₂H₆: —COOH (+ Ketone) ✅',
      },
      {
        label: 'Apply LiAlH₄ (total reduction)',
        detail:
          'LiAlH₄ sweeps all three groups to alcohols, giving pentane-1,3,5-triol (+ MeOH).',
        formulaNote: 'LiAlH₄: Ketone ✅ | Ester ✅ | —COOH ✅',
      },
    ],
    ruleSummary:
      'Always map the substrate’s functional groups first, then match against the 5-reagent ceiling: NaBH₄ < LiBH₄ < LiAlH₄ (nucleophilic), B₂H₆ (—COOH first), DIBAL-H −78 °C (→ —CHO).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 4 · DISSOLVING METALS & COMPLETE DEOXYGENATION
  // ═══════════════════════════════════════════════════════════════════════════
  'we-4-1': {
    id: 'we-4-1',
    eyebrow: 'Guided Example · Lesson 4.1',
    title: 'Red P / HI Exhaustive Deoxygenation & Carbon-Skeleton Preservation',
    problemStatement:
      'Predict the single hydrocarbon product when lactic acid (CH₃—CH(OH)—COOH) is heated strongly with Red Phosphorus + excess HI at 150 °C.',
    substrateFormula: 'CH₃—CH(OH)—COOH',
    reagentAbove: 'Red P / HI (excess), Δ',
    reagentBelow: 'exhaustive deoxygenation',
    productFormula: 'CH₃—CH₂—CH₃',
    productName: 'Propane (same 3-carbon skeleton, all oxygen stripped!)',
    interactiveCheck: {
      prompt: 'Does Red P / HI break the carbon–carbon skeleton of lactic acid, or keep all 3 carbons intact?',
      choices: [
        'It keeps all 3 carbons intact, converting —CH(OH)— to —CH₂— and —COOH to —CH₃ (Propane)',
        'It decarboxylates —COOH to CO₂, leaving ethane (2 carbons)',
        'It reduces only —OH and leaves —COOH unchanged',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Red P / HI strips EVERY oxygen functional group (—OH, C=O, —COOH) down to saturated C—H bonds while keeping the exact 3-carbon skeleton intact → Propane!',
      wrongFeedback:
        'Remember the Golden Rule of Red P / HI: it is the ultimate deoxygenator — it converts —OH, —CHO, —CO—, and —COOH all the way to alkane without losing any carbons (esters cleave at C—O into two alkanes).',
    },
    steps: [
      {
        label: 'Count carbons and check for C—O—C breaks (esters/ethers)',
        detail:
          'Lactic acid has a continuous 3-carbon chain (C1—C2—C3) with no interrupting oxygen atom inside the chain. Therefore all 3 carbons stay connected.',
        formulaNote: '3 continuous carbons → 3-carbon alkane (Propane)',
      },
      {
        label: 'Strip both —OH and —COOH via radical/I₂ reduction',
        detail:
          'HI converts —OH to —I and reduces C—I to C—H (releasing I₂, which Red P recycles back to HI via PI₃ + H₂O). Every oxygen is replaced by hydrogens.',
        formulaNote: '—CH(OH)— → —CH₂—   |   —COOH → —CH₃',
      },
      {
        label: 'Watch the ester exception (R—COOR′)',
        detail:
          'If the substrate were an ester like CH₃COOCH₂CH₃, the C—O ester link splits → giving TWO alkanes: ethane (from CH₃CO—) + ethane (from —OCH₂CH₃).',
        formulaNote: 'Red P / HI: continuous chain → 1 alkane; ester → 2 alkanes',
      },
    ],
    ruleSummary:
      'Hot Red P / HI strips alcohols, aldehydes, ketones, and acids straight to the parent alkane with the same carbon skeleton (Red P regenerates HI from I₂).',
  },

  'we-4-2': {
    id: 'we-4-2',
    eyebrow: 'Guided Example · Lesson 4.2',
    title: 'Choosing Clemmensen vs. Wolff–Kishner by Spectator Group',
    problemStatement:
      'You must reduce ONLY the ketone carbonyl in 4-hydroxybutan-2-one (HO—CH₂CH₂—CO—CH₃) to —CH₂— without touching the —OH group. Which method succeeds?',
    substrateFormula: 'HO—CH₂—CH₂—CO—CH₃',
    reagentAbove: 'Zn–Hg / HCl   vs.   N₂H₄ / KOH, Δ',
    reagentBelow: 'acidic vs. basic medium',
    productFormula: 'HO—CH₂—CH₂—CH₂—CH₃  (via Wolff–Kishner)',
    productName: 'Butan-1-ol (—OH survives basic medium untouched)',
    interactiveCheck: {
      prompt: 'Why does Clemmensen (Zn–Hg / conc. HCl) fail on 4-hydroxybutan-2-one?',
      choices: [
        'Conc. HCl protonates the spectator —OH group, causing substitution to —Cl or dehydration',
        'Clemmensen cannot reduce aliphatic ketones',
        'Zn–Hg oxidizes primary alcohols to carboxylic acids',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Conc. HCl attacks acid-sensitive groups (—OH, acetals, alkenes, ethers), whereas basic Wolff–Kishner leaves —OH completely unharmed!',
      wrongFeedback:
        'Check medium compatibility: Clemmensen uses conc. HCl (acidic!), which protonates —OH to —OH₂⁺ and converts it into —Cl or an alkene. Use basic Wolff–Kishner to spare —OH!',
    },
    steps: [
      {
        label: 'Identify the spectator functional group',
        detail:
          'The molecule carries a primary alcohol (—OH). Ask: is —OH acid-sensitive or base-sensitive?',
        formulaNote: '—OH is ACID-sensitive (stable in base)',
      },
      {
        label: 'Eliminate Clemmensen (conc. HCl) & Red P / HI',
        detail:
          'Clemmensen’s conc. HCl converts —OH to —Cl (or dehydrates it). Red P / HI strips both C=O and —OH all the way to n-butane.',
        formulaNote: 'Conc. HCl attacks —OH, alkenes, acetals',
      },
      {
        label: 'Select Wolff–Kishner (NH₂NH₂ / KOH, Δ)',
        detail:
          'Because —OH is a terrible leaving group in base, Wolff–Kishner converts C=O → —CH₂— selectively, isolating clean butan-1-ol.',
        formulaNote: 'Preserve —OH → Wolff–Kishner | Preserve —Br/ester → Clemmensen',
      },
    ],
    ruleSummary:
      'Match the deoxygenation medium to spectator groups: acid-sensitive (—OH, C=C, acetal) → Wolff–Kishner; base-sensitive (—Br, —Cl, ester, —⁺NMe₃) → Clemmensen.',
  },

  'we-4-3': {
    id: 'we-4-3',
    eyebrow: 'Guided Example · Lesson 4.3',
    title: 'Spotting E2 Elimination & Epimerization Inside Wolff–Kishner',
    problemStatement:
      'Predict the isolated product when 3-bromocyclohexan-1-one is heated with NH₂—NH₂ / KOH in ethylene glycol (Wolff–Kishner conditions).',
    substrateFormula: '3-Bromocyclohexan-1-one',
    reagentAbove: 'NH₂—NH₂ / KOH, Δ',
    reagentBelow: 'ethylene glycol',
    productFormula: 'Cyclohexene',
    productName: 'C=O → —CH₂— PLUS E2 dehydrohalogenation of —Br!',
    interactiveCheck: {
      prompt: 'Besides turning C=O into —CH₂—, what does hot concentrated KOH do to the secondary —Br group?',
      choices: [
        'Nothing — C—Br bonds are inert to hot KOH',
        'Triggers E2 elimination of HBr, introducing a C=C double bond (Cyclohexene)',
        'Reduces —Br to —H without forming any double bond',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly! Hot KOH in ethylene glycol is strong E2 elimination conditions — so secondary/tertiary alkyl halides eliminate HX right alongside C=O removal!',
      wrongFeedback:
        'Always scan for base-labile groups before running Wolff–Kishner: hot KOH causes E2 elimination on —Br / —Cl (and epimerizes adjacent stereocenters via enolates)!',
    },
    steps: [
      {
        label: 'Run the primary Wolff–Kishner deoxygenation',
        detail:
          'Hydrazine condenses with the ketone to form the hydrazone; hot KOH deprotonates N—H and extrudes N₂ gas irreversibly to replace C=O with —CH₂—.',
        formulaNote: 'Step 1–3: C=O → C=N—NH₂ → —CH₂— + N₂↑',
      },
      {
        label: 'Inspect spectator groups under hot KOH',
        detail:
          'The secondary C—Br has β-hydrogens exposed to strong base + heat — undergoing clean E2 elimination of HBr.',
        formulaNote: 'Secondary —Br + hot KOH → E2 alkene!',
      },
      {
        label: 'Combine both transformations',
        detail:
          'Deoxygenation + E2 elimination converts 3-bromocyclohexanone into cyclohexene. (To keep —Br untouched, you would switch to acidic Clemmensen or neutral Mozingo!)',
        formulaNote: 'Want bromocyclohexane instead? Use Clemmensen or Mozingo!',
      },
    ],
    ruleSummary:
      'Never run Wolff–Kishner blindly on α/β-haloketones or chiral α-ketones: hot KOH triggers E2 elimination (or α-epimerization). Use Mozingo (HSCH₂CH₂SH / Raney Ni) when BOTH acid and base hurt the substrate.',
  },

  'we-4-4': {
    id: 'we-4-4',
    eyebrow: 'Guided Example · Lesson 4.4',
    title: 'Choosing Stephen’s vs. Mendius vs. Bouveault–Blanc Reduction',
    problemStatement:
      'Compare the major products obtained when benzonitrile (Ph—C≡N) is treated with (a) SnCl₂ / HCl then H₂O (Stephen’s) vs. (b) Na / EtOH (Mendius).',
    substrateFormula: 'Ph—C≡N',
    reagentAbove: '(a) SnCl₂/HCl, H₂O   vs.   (b) Na/EtOH',
    reagentBelow: '2e⁻ vs. 4e⁻ electron transfer',
    productFormula: '(a) Ph—CHO   |   (b) Ph—CH₂—NH₂',
    productName: 'Benzaldehyde (Stephen) vs. Benzylamine (Mendius)',
    interactiveCheck: {
      prompt: 'Why does Stephen’s reduction (SnCl₂ / HCl) stop cleanly at the aldehyde instead of reducing all the way to benzylamine?',
      choices: [
        'Sn²⁺ → Sn⁴⁺ supplies exactly 2 electrons to form the solid aldimine hydrochloride salt (Ph—CH=NH·HCl), which hydrolyzes to Ph—CHO',
        'HCl oxidizes benzylamine back into benzaldehyde',
        'Benzonitrile cannot accept more than 2 electrons under any conditions',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! SnCl₂ transfers 2 electrons to reduce C≡N just once to the aldimine salt (Ph—CH=NH₂⁺ Cl⁻), which precipitates and hydrolyzes cleanly to benzaldehyde.',
      wrongFeedback:
        'Count the electrons: Sn²⁺ → Sn⁴⁺ supplies 2e⁻ (giving imine salt → aldehyde on hydrolysis), whereas dissolving Na / EtOH supplies 4e⁻ + 4H⁺ all the way to the 1° amine!',
    },
    steps: [
      {
        label: 'Path (a): Stephen’s 2e⁻ reduction to the iminium salt',
        detail:
          'SnCl₂ + 2 HCl reduces Ph—C≡N by 2 electrons + 2 protons into crystalline [Ph—CH=NH₂⁺ Cl⁻], preventing further reduction.',
        formulaNote: 'Ph—C≡N + 2e⁻ + 2H⁺ → Ph—CH=NH·HCl',
      },
      {
        label: 'Hydrolyze the iminium salt to isolate the aldehyde',
        detail:
          'Boiling with H₂O swaps =NH for =O cleanly, giving benzaldehyde (Ph—CHO).',
        formulaNote: 'Stephen’s: R—C≡N → R—CHO',
      },
      {
        label: 'Path (b): Dissolving Na / EtOH (Mendius & Bouveault–Blanc)',
        detail:
          'Na / EtOH delivers 4 electrons across BOTH π-bonds of C≡N → benzylamine (Mendius). On an ester (R—COOR′), Na / EtOH reduces it to TWO alcohols: R—CH₂OH + R′OH (Bouveault–Blanc)!',
        formulaNote: 'Na/EtOH: R—CN → RCH₂NH₂ | RCOOR′ → RCH₂OH + R′OH',
      },
    ],
    ruleSummary:
      'SnCl₂/HCl (Stephen’s) stops nitriles at aldehydes (2e⁻); Na/EtOH drives nitriles to 1° amines (Mendius) and esters to two alcohols (Bouveault–Blanc).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 5 · OXIDATION OF KETONES, ALCOHOLS & ALDEHYDE TESTS
  // ═══════════════════════════════════════════════════════════════════════════
  'we-5-1': {
    id: 'we-5-1',
    eyebrow: 'Guided Example · Lesson 5.1',
    title: 'Applying Popoff’s Rule to Cleave an Unsymmetrical Ketone',
    problemStatement:
      'Predict the major carboxylic acids formed when pentan-2-one (CH₃—CO—CH₂CH₂CH₃) is oxidized vigorously with hot acidified KMnO₄.',
    substrateFormula: 'CH₃—CO—CH₂—CH₂—CH₃',
    reagentAbove: 'KMnO₄ / H⁺, Δ',
    reagentBelow: 'Popoff’s Rule cleavage',
    productFormula: 'CH₃—COOH  +  CH₃CH₂—COOH',
    productName: 'Acetic acid (2C) + Propanoic acid (3C)',
    interactiveCheck: {
      prompt: 'According to Popoff’s Rule, which C—C bond adjacent to C=O breaks predominantly in pentan-2-one?',
      choices: [
        'C1—C2 bond (isolating the 1-carbon methyl group as CO₂)',
        'C2—C3 bond (so C=O stays attached to the SMALLER methyl group)',
        'C3—C4 bond (breaking the middle of the propyl chain)',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly! Enolization favors the more substituted C2=C3 alkene, so oxidative cleavage snaps the C2—C3 bond — keeping C=O with the smaller —CH₃ group!',
      wrongFeedback:
        'Apply Popoff’s Rule: C=O stays with the SMALLER alkyl group (—CH₃) because the ketone enolizes preferentially toward the more substituted —CH₂— side (cleaving C2—C3).',
    },
    steps: [
      {
        label: 'Compare the two alkyl groups flanking C=O',
        detail:
          'Left side: methyl (—CH₃, 1 carbon). Right side: n-propyl (—CH₂CH₂CH₃, 3 carbons).',
        formulaNote: 'Smaller = —CH₃  |  Larger = —CH₂CH₂CH₃',
      },
      {
        label: 'Apply Popoff’s Rule (cleave between C=O and the larger group)',
        detail:
          'The more stable internal enol forms along C2=C3, so drastic oxidation snaps the C2—C3 bond cleanly.',
        formulaNote: 'CH₃—CO  |  CH₂—CH₂—CH₃   (2C piece + 3C piece)',
      },
      {
        label: 'Oxidize both severed ends to —COOH & verify carbon balance',
        detail:
          'Left 2C piece → CH₃COOH (acetic acid). Right 3C piece → CH₃CH₂COOH (propanoic acid). Check: 2C + 3C = 5C! (Watch out: if a 1C fragment like acetone’s —CH₃ is cleaved alone, it oxidizes to CO₂ + H₂O.)',
        formulaNote: 'Carbon balance check: 2C + 3C = 5C ✅',
      },
    ],
    ruleSummary:
      'Popoff’s Rule: C=O stays preferentially with the smaller alkyl group (exception: if the larger side is 3° with NO α-H or Ph—CH₂, enolization follows whichever side has α-H or benzylic stabilization).',
  },

  'we-5-2': {
    id: 'we-5-2',
    eyebrow: 'Guided Example · Lesson 5.2',
    title: 'Matching 1°, 2° & 3° Alcohols Across PCC, Jones & Hot Cu (300 °C)',
    problemStatement:
      'Compare the products when (a) 1-propanol (1°), (b) 2-propanol (2°), and (c) tert-butanol (3°) are treated with PCC/CH₂Cl₂, Jones reagent, and Hot Cu (300 °C).',
    substrateFormula: '1° (PrOH) · 2° (i-PrOH) · 3° (t-BuOH)',
    reagentAbove: 'PCC  vs.  Jones  vs.  Cu (300 °C)',
    reagentBelow: 'count α-H atoms first!',
    productFormula: '1°→RCHO/RCOOH · 2°→Ketone · 3°→Alkene (Cu)',
    productName: 'Anhydrous stops at RCHO; Hot Cu dehydrates 3°—OH to alkene',
    interactiveCheck: {
      prompt: 'What happens when tert-butanol (a 3° alcohol with ZERO α-hydrogens) is passed over Hot Copper at 300 °C?',
      choices: [
        'No reaction at all',
        'Dehydrogenation (−H₂) to form a ketone',
        'Dehydration (−H₂O) to form 2-methylpropene (isobutylene)',
      ],
      correctIndex: 2,
      correctFeedback:
        'Spot on! Because 3° alcohols have ZERO α-H atoms, they cannot lose H₂ over hot Cu — instead they undergo dehydration (−H₂O) to form an alkene!',
      wrongFeedback:
        'Count the α-hydrogens on tert-butanol: ZERO! So hot Cu (300 °C) cannot oxidize it by −H₂; instead it dehydrates (−H₂O) into isobutylene!',
    },
    steps: [
      {
        label: 'Count α-hydrogens on the C—OH carbon',
        detail:
          '1° alcohol has 2 α-H (can oxidize twice); 2° alcohol has 1 α-H (oxidizes once to a ketone); 3° alcohol has 0 α-H (resists mild oxidizers like PCC and Jones).',
        formulaNote: 'α-H count: 1° = 2  |  2° = 1  |  3° = 0',
      },
      {
        label: 'Contrast anhydrous PCC vs. aqueous Jones reagent on 1° alcohols',
        detail:
          'PCC / PDC / Collins in dry CH₂Cl₂ lack water, so the aldehyde cannot hydrate — stopping 1° alcohols cleanly at R—CHO. Aqueous Jones (CrO₃/H₂SO₄/H₂O) hydrates R—CHO and pushes it all the way to R—COOH.',
        formulaNote: 'Anhydrous Cr(VI) → R—CHO  |  Aqueous Cr(VI) → R—COOH',
      },
      {
        label: 'Contrast Hot Cu (300 °C) across all 3 classes',
        detail:
          '1° → Aldehyde (−H₂); 2° → Ketone (−H₂); 3° → Alkene (−H₂O, dehydration!). Also note MnO₂ oxidizes ONLY allylic and benzylic alcohols selectively.',
        formulaNote: 'Hot Cu: 1°/2° = −H₂ (oxidize)  |  3° = −H₂O (alkene!)',
      },
    ],
    ruleSummary:
      'Anhydrous Cr(VI) (PCC, PDC, Collins) stops 1°—OH at aldehyde; aqueous Cr(VI)/KMnO₄ pushes to —COOH; MnO₂ hits allylic/benzylic only; Hot Cu dehydrates 3°—OH to an alkene.',
  },

  'we-5-3': {
    id: 'we-5-3',
    eyebrow: 'Guided Example · Lesson 5.3',
    title: 'Distinguishing Benzaldehyde, Acetaldehyde & Acetone with Tollens’ & Fehling’s',
    problemStatement:
      'You are given three unlabeled vials containing propanal (CH₃CH₂CHO), benzaldehyde (Ph—CHO), and propanone (CH₃COCH₃). How do Tollens’ reagent and Fehling’s solution separate all three?',
    substrateFormula: 'CH₃CH₂CHO  ·  Ph—CHO  ·  CH₃COCH₃',
    reagentAbove: '(1) [Ag(NH₃)₂]⁺ / OH⁻  ·  (2) Fehling’s A+B',
    reagentBelow: 'warm gently',
    productFormula: 'Propanal (+/+) · PhCHO (+/−) · Acetone (−/−)',
    productName: 'Unique diagnostic signature for every vial',
    interactiveCheck: {
      prompt: 'Which reagent distinguishes propanal (CH₃CH₂CHO) from benzaldehyde (Ph—CHO)?',
      choices: [
        'Tollens’ reagent — only propanal gives a silver mirror',
        'Fehling’s solution — propanal gives brick-red Cu₂O↓ while Ph—CHO fails',
        'Neither — both aldehydes behave identically in every diagnostic test',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly right! Both aldehydes pass Tollens’, but Fehling’s Cu²⁺ is too weak to oxidize resonance-stabilized benzaldehyde — so only aliphatic propanal precipitates brick-red Cu₂O.',
      wrongFeedback:
        'Check reduction strengths: Tollens’ Ag⁺ oxidizes BOTH aliphatic and aromatic aldehydes, whereas milder Fehling’s Cu²⁺ oxidizes aliphatic aldehydes only and leaves Ph—CHO unreacted.',
    },
    steps: [
      {
        label: 'Run Tollens’ reagent first to eliminate the ketone',
        detail:
          'Propanone lacks an aldehydic C—H bond and gives NO silver mirror. Both propanal and benzaldehyde reduce [Ag(NH₃)₂]⁺ to metallic Ag⁰ (silver mirror) and oxidize to carboxylate anions.',
        formulaNote: 'CH₃CH₂CHO & PhCHO → Ag↓ (mirror)  |  CH₃COCH₃ → No reaction',
      },
      {
        label: 'Run Fehling’s solution on the two aldehydes',
        detail:
          'Aliphatic propanal reduces blue Cu²⁺ tartrate complex to brick-red Cu₂O precipitate. In benzaldehyde, conjugation with the phenyl ring lowers reactivity so Cu²⁺ cannot oxidize it.',
        formulaNote: 'CH₃CH₂CHO → CH₃CH₂COO⁻ + Cu₂O↓ (red)  |  Ph—CHO → Stays blue',
      },
      {
        label: 'Double-check common non-aldehyde exceptions before practice',
        detail:
          'Remember that HCOOH, α-hydroxyketones (R—CO—CH₂OH), and hemiacetals (glucose/fructose) also reduce Tollens’ and Fehling’s, while terminal alkynes give a white R—C≡C—Ag salt (not a silver mirror).',
        formulaNote: 'Summary: (+/+) = aliphatic RCHO · (+/−) = PhCHO · (−/−) = simple ketone',
      },
    ],
    ruleSummary:
      'Use Tollens’ to separate aldehydes from ketones, then use Fehling’s or Benedict’s to separate aliphatic aldehydes (brick-red Cu₂O↓) from aromatic benzaldehyde (no reaction).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 6 · CARBENES, CARBYLAMINE & ALKENE CYCLOPROPANATION
  // ═══════════════════════════════════════════════════════════════════════════
  'we-6-1': {
    id: 'we-6-1',
    eyebrow: 'Guided Example · Lesson 6.1',
    title: 'Predicting the Major Carbene from Mixed Haloform CHFClBr + KOH',
    problemStatement:
      'When bromochlorofluoromethane (CHFClBr) is heated with aqueous KOH, α-elimination generates one major dihalocarbene. Identify the carbene and its hybridization.',
    substrateFormula: 'H—C(F)(Cl)(Br)',
    reagentAbove: 'aq. KOH / Δ',
    reagentBelow: 'α-elimination',
    productFormula: ':CFCl  (sp², singlet)',
    productName: 'Chlorofluorocarbene (stabilized by 2p–2p F back-bonding)',
    interactiveCheck: {
      prompt: 'After OH⁻ removes H⁺ to form ⁻C(F)(Cl)(Br), which halide ion departs fastest to leave the carbene?',
      choices: [
        'F⁻ (most electronegative halogen)',
        'Cl⁻ (middle size and balanced dipole)',
        'Br⁻ (weakest C—X bond, best leaving group)',
      ],
      correctIndex: 2,
      correctFeedback:
        'Spot on! Because C—Br is the weakest bond and Br⁻ is the best leaving group (I⁻ > Br⁻ > Cl⁻ >> F⁻), Br⁻ departs first, leaving singlet :CFCl.',
      wrongFeedback:
        'Leaving group ability follows C—X bond weakness and anion stability (I⁻ > Br⁻ > Cl⁻ >> F⁻), NOT electronegativity — so Br⁻ leaves fastest!',
    },
    steps: [
      {
        label: 'Fast reversible deprotonation at the trihalomethyl carbon',
        detail:
          'Three electron-withdrawing halogens (−I) make the lone C—H proton strongly acidic. Hydroxide removes H⁺ to form the carbanion ⁻C(F)(Cl)(Br).',
        formulaNote: 'CHFClBr + OH⁻  ⇌  ⁻C(F)(Cl)(Br) + H₂O',
      },
      {
        label: 'Rate-determining α-loss of the best leaving halide',
        detail:
          'Comparing C—F, C—Cl, and C—Br bonds, C—Br is by far the weakest and Br⁻ is the best leaving group. Expelling Br⁻ from the same carbon leaves neutral chlorofluorocarbene (:CFCl).',
        formulaNote: '⁻C(F)(Cl)(Br)  →  :CFCl  +  Br⁻',
      },
      {
        label: 'Assign spin state, geometry & back-bonding stabilization',
        detail:
          'Fluorine’s 2p lone pair donates strongly into carbon’s vacant 2p orbital (2pπ–2pπ back-bonding), locking :CFCl into a bent sp² singlet ground state.',
        formulaNote: ':CFCl = sp² hybridized · bent · diamagnetic singlet electrophile',
      },
    ],
    ruleSummary:
      'In haloform α-elimination, OH⁻ removes H⁺ first and the weakest C—X bond breaks first (Br⁻ > Cl⁻ > F⁻), leaving a bent sp² singlet carbene stabilized by halogen pπ–2pπ back-bonding.',
  },

  'we-6-2': {
    id: 'we-6-2',
    eyebrow: 'Guided Example · Lesson 6.2',
    title: 'Screening Isomeric C₃H₉N Amines with the Carbylamine Test',
    problemStatement:
      'Among propylamine (CH₃CH₂CH₂NH₂), N-methylethylamine (CH₃NHCH₂CH₃), trimethylamine ((CH₃)₃N), and aniline (Ph—NH₂), which substrates produce a foul-smelling isocyanide with CHCl₃ / alc. KOH?',
    substrateFormula: 'PrNH₂ · MeNHEt · Me₃N · PhNH₂',
    reagentAbove: 'CHCl₃ + alc. KOH, Δ',
    reagentBelow: 'Carbylamine screen',
    productFormula: 'Pr—N⁺≡C⁻  &  Ph—N⁺≡C⁻',
    productName: 'Only the two 1° amines (aliphatic & aromatic) pass',
    interactiveCheck: {
      prompt: 'Does aromatic aniline (Ph—NH₂) give a positive carbylamine test?',
      choices: [
        'Yes — any 1° amine (aliphatic OR aromatic) with an —NH₂ group passes',
        'No — aromatic amines fail because of ring resonance',
        'Only if heated with conc. H₂SO₄ instead of KOH',
      ],
      correctIndex: 0,
      correctFeedback:
        'Correct! Both 1° aliphatic (propylamine) and 1° aromatic (aniline) amines carry the required —NH₂ group with two N—H protons and form foul-smelling isocyanides.',
      wrongFeedback:
        'Unlike Fehling’s test for aldehydes, the carbylamine test works cleanly for BOTH 1° aliphatic AND 1° aromatic amines — as long as nitrogen has two N—H bonds (—NH₂)!',
    },
    steps: [
      {
        label: 'Classify every amine by how many carbons attach to nitrogen',
        detail:
          'Propylamine (1° aliphatic, —NH₂) and aniline (1° aromatic, —NH₂) each possess two N—H hydrogens. N-Methylethylamine is 2° (only 1 N—H) and trimethylamine is 3° (0 N—H).',
        formulaNote: '1°: Pr—NH₂, Ph—NH₂  |  2°: Me—NH—Et  |  3°: Me₃N',
      },
      {
        label: 'Trace nucleophilic attack on :CCl₂ and double HCl elimination',
        detail:
          'CHCl₃ + KOH generates :CCl₂. The 1° amine lone pair attacks :CCl₂, and KOH strips TWO equivalents of HCl (consuming both N—H protons) to generate the triple-bonded isocyanide.',
        formulaNote: 'Ph—NH₂ + CHCl₃ + 3 KOH  →  Ph—N⁺≡C⁻ + 3 KCl + 3 H₂O',
      },
      {
        label: 'Confirm why 2° and 3° amines fail',
        detail:
          'Without two N—H bonds on nitrogen, the second elimination to R—N⁺≡C⁻ cannot occur — making the carbylamine reaction a clean 1° amine diagnostic test.',
        formulaNote: 'Positive: PrNH₂ & PhNH₂  |  Negative: MeNHEt & Me₃N',
      },
    ],
    ruleSummary:
      'Count N—H bonds on the amine nitrogen: only 1° amines (R—NH₂ or Ar—NH₂) have two N—H bonds to complete elimination with :CCl₂ and form foul-smelling R—N≡C.',
  },

  'we-6-3': {
    id: 'we-6-3',
    eyebrow: 'Guided Example · Lesson 6.3',
    title: 'Stereochemical Outcome of cis-2-Butene vs. trans-2-Butene with :CCl₂',
    problemStatement:
      'Compare the exact stereoisomers formed when (a) cis-2-butene and (b) trans-2-butene are treated separately with CHCl₃ and aqueous KOH.',
    substrateFormula: 'cis- vs. trans-CH₃—CH=CH—CH₃',
    reagentAbove: 'CHCl₃ / aq. KOH',
    reagentBelow: 'singlet :CCl₂ (syn)',
    productFormula: 'cis → 1 meso  |  trans → (±) pair',
    productName: '100% stereospecific syn-cyclopropanation',
    interactiveCheck: {
      prompt: 'How many total stereoisomers form from trans-2-butene + CHCl₃ / KOH, and is the product mixture optically active?',
      choices: [
        '1 meso stereoisomer (optically inactive)',
        '2 trans enantiomers in a 50:50 racemic (±) mixture (net optically inactive)',
        '3 stereoisomers (cis + both trans enantiomers)',
      ],
      correctIndex: 1,
      correctFeedback:
        'Nailed it! Syn-addition to either face of trans-2-butene generates a 50:50 racemic pair of (2R,3R) and (2S,3S) trans-cyclopropanes — two chiral enantiomers whose optical rotations cancel.',
      wrongFeedback:
        'Trace the faces of trans-2-butene: one CH₃ stays wedge and one stays dash! Top-face and bottom-face syn attack give two non-superimposable mirror-image trans enantiomers (a 50:50 racemic pair).',
    },
    steps: [
      {
        label: 'Generate singlet :CCl₂ from CHCl₃ + KOH',
        detail:
          'Base-induced α-elimination produces bent sp² singlet :CCl₂, which adds to alkenes in one concerted step (no bond rotation possible).',
        formulaNote: 'CHCl₃ + KOH  →  :CCl₂ (singlet) + KCl + H₂O',
      },
      {
        label: 'Apply syn-addition to cis-2-butene',
        detail:
          'Both —CH₃ groups remain on the same side of the new cyclopropane ring (cis). An internal mirror plane bisects the CCl₂ carbon and the C2—C3 bond, so it is a single achiral meso compound.',
        formulaNote: 'cis-2-butene + :CCl₂  →  cis-1,1-dichloro-2,3-dimethylcyclopropane (1 meso)',
      },
      {
        label: 'Apply syn-addition to trans-2-butene',
        detail:
          'One —CH₃ sits wedge and the other sits dash (trans). There is NO plane or center of symmetry: attack from the top face gives (2R,3R) and attack from the bottom face gives its mirror image (2S,3S) in equal 50:50 amounts.',
        formulaNote: 'trans-2-butene + :CCl₂  →  (±)-trans racemic pair (2 enantiomers)',
      },
    ],
    ruleSummary:
      'Singlet :CCl₂ adds concertedly syn: cis-alkene → cis-cyclopropane (meso if symmetric), trans-alkene → trans-cyclopropane (racemic ± enantiomeric pair).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 7 · PHENOLIC NAMED REACTIONS: REIMER–TIEMANN & KOLBE
  // ═══════════════════════════════════════════════════════════════════════════
  'we-7-1': {
    id: 'we-7-1',
    eyebrow: 'Guided Example · Lesson 7.1',
    title: 'Normal Ortho-Formylation vs. Blocked-C4 Dienone on p-Cresol',
    problemStatement:
      'When p-cresol (4-methylphenol) is heated with CHCl₃ and aqueous NaOH followed by neutralization, two distinct organic products form. Why does attack at C4 stop at a cyclohexadienone with an intact —CHCl₂ group?',
    substrateFormula: 'p-CH₃—C₆H₄—OH',
    reagentAbove: '(1) CHCl₃ / aq. NaOH, Δ',
    reagentBelow: '(2) H₃O⁺',
    productFormula: 'o-CHO Phenol  +  C4—CHCl₂ Dienone',
    productName: 'Normal ortho-aldehyde + abnormal cross-conjugated dienone',
    interactiveCheck: {
      prompt: 'After :CCl₂ attacks the methyl-bearing C4 carbon of p-cresol phenoxide, why can the ring NOT rearomatize?',
      choices: [
        'C4 is bonded to —CH₃ and —CHCl₂, so it has ZERO ring hydrogen to eliminate',
        'NaOH is too weak a base to remove protons from aromatic rings',
        'Chloroform destroys the methyl group before the ring can close',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly right! Normal ortho attack leaves a C—H that base strips to restore aromaticity, whereas C4 carries —CH₃ instead of —H — locking the molecule as a neutral cyclohexadienone.',
      wrongFeedback:
        'Look at the four bonds on C4 after :CCl₂ attaches: two ring carbons, —CH₃, and —CHCl₂! With NO C4—H proton to lose, the ring cannot rearomatize and stays as a cyclohexadienone.',
    },
    steps: [
      {
        label: 'Generate phenoxide and singlet :CCl₂ in aqueous NaOH',
        detail:
          'NaOH deprotonates p-cresol to the 4-methylphenoxide anion and converts CHCl₃ into electrophilic singlet :CCl₂.',
        formulaNote: 'p-Me—C₆H₄—O⁻  +  :CCl₂',
      },
      {
        label: 'Trace the normal ortho path (C2 has an H atom)',
        detail:
          'Ortho attack at C2 forms a cyclohexadienone that still has a C2—H proton. Proton transfer restores aromaticity and allows phenoxide-assisted hydrolysis of —CHCl₂ → —CHO (2-hydroxy-5-methylbenzaldehyde).',
        formulaNote: 'C2 attack → rearomatizes → 2-hydroxy-5-methylbenzaldehyde',
      },
      {
        label: 'Trace the abnormal para path (C4 is blocked by —CH₃)',
        detail:
          'Para attack at C4 creates a quaternary center bearing —CH₃ and —CCl₂⁻ (which protonates to —CHCl₂). Because C4 has no H to lose, aromaticity cannot be restored and the —CHCl₂ group does NOT hydrolyze.',
        formulaNote: 'C4 attack → 4-methyl-4-(dichloromethyl)cyclohexa-2,5-dien-1-one',
      },
    ],
    ruleSummary:
      'In Reimer–Tiemann on alkyl-substituted phenols, unblocked ortho/para sites give normal —CHO products while methyl-blocked ortho/para sites trap non-aromatic —CHCl₂ cyclohexadienones.',
  },

  'we-7-2': {
    id: 'we-7-2',
    eyebrow: 'Guided Example · Lesson 7.2',
    title: 'Tracing Atom Positions in Pyrrole → 3-Chloropyridine Ring Expansion',
    problemStatement:
      'Pyrrole is treated with CHCl₃ and strong base (aq. NaOH / KOtBu). Follow the carbene carbon atom to prove why the ring-expanded product is 3-chloropyridine rather than 2- or 4-chloropyridine.',
    substrateFormula: 'Pyrrole (C₄H₄NH)',
    reagentAbove: 'CHCl₃ / NaOH (or KOtBu)',
    reagentBelow: 'via :CCl₂ syn-addition',
    productFormula: '3-Chloropyridine  (+ pyrrole-2-CHO)',
    productName: '6-Membered aromatic ring with Cl strictly at C3',
    interactiveCheck: {
      prompt: 'Across which bond of pyrrole does :CCl₂ insert during ring expansion, and which position receives the surviving chlorine?',
      choices: [
        'Between N1 and C2 → giving 2-chloropyridine',
        'Across the C2=C3 double bond → placing the carbene carbon (and Cl) at C3 (3-chloropyridine)',
        'Across C3—C4 → giving 4-chloropyridine',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! :CCl₂ cyclopropanates the C2=C3 π-bond; when the bicyclic ring unzips and expels one Cl⁻, the carbene carbon becomes C3 of pyridine — locking chlorine at C3!',
      wrongFeedback:
        'Check where the π-bond sits in pyrrole: C2=C3! Inserting the :CCl₂ carbon between C2 and C3 places it one carbon further from N — which is position 3 (3-chloropyridine)!',
    },
    steps: [
      {
        label: 'Cyclopropanate the C2=C3 double bond of pyrrole with :CCl₂',
        detail:
          'Singlet :CCl₂ adds across the electron-rich C2=C3 π-bond of pyrrole (or pyrrolide anion) to forge a strained bicyclo[3.1.0] dichlorocyclopropane intermediate.',
        formulaNote: 'N1—C2—[CCl₂]—C3—C4—C5  (CCl₂ bridges C2 and C3)',
      },
      {
        label: 'Unzip the internal C2—C3 bond with expulsion of Cl⁻',
        detail:
          'Nitrogen’s lone pair pushes electrons into the ring, cleaving the shared C2—C3 cyclopropane bond and kicking out one Cl⁻ ion to relieve 3-membered ring strain.',
        formulaNote: '5-ring + 1 carbene C  →  6-ring pyridine skeleton (−HCl)',
      },
      {
        label: 'Number the resulting pyridine ring from N = 1',
        detail:
          'Counting around the expanded 6-membered ring: N is 1, original C2 is 2, and the newly inserted C—Cl carbon is strictly 3 → 3-chloropyridine! (Indole follows the exact same path to 3-chloroquinoline.)',
        formulaNote: 'Product: 3-Chloropyridine (aromatic 6π ring ✅)',
      },
    ],
    ruleSummary:
      'Abnormal Reimer–Tiemann inserts the :CCl₂ carbon directly between C2 and C3 of pyrrole or indole, producing 3-chloropyridine and 3-chloroquinoline respectively.',
  },

  'we-7-3': {
    id: 'we-7-3',
    eyebrow: 'Guided Example · Lesson 7.3',
    title: 'Choosing the Right Reagent to Build Aspirin vs. Oil of Wintergreen',
    problemStatement:
      'Starting from phenol, you run Kolbe–Schmitt carboxylation (NaOH, CO₂ at 125 °C, H₃O⁺) to make salicylic acid. Which reagent converts salicylic acid into Aspirin, and how do NaHCO₃ and FeCl₃ confirm Aspirin is pure?',
    substrateFormula: 'Phenol → Salicylic Acid',
    reagentAbove: '(1) NaOH, CO₂, 125 °C, H₃O⁺',
    reagentBelow: '(2) Ac₂O / H⁺  vs.  MeOH / H⁺',
    productFormula: 'Aspirin (2-Acetoxybenzoic Acid)',
    productName: 'Phenolic —OH acetylated; —COOH left free',
    interactiveCheck: {
      prompt: 'Which reagent transforms salicylic acid into Aspirin (rather than Oil of Wintergreen)?',
      choices: [
        'CH₃OH / conc. H₂SO₄ (esterifies —COOH to methyl salicylate)',
        'Acetic anhydride (Ac₂O / H⁺) — acetylates the phenolic —OH while keeping —COOH free',
        'Phenol / POCl₃ (esterifies —COOH to Salol)',
      ],
      correctIndex: 1,
      correctFeedback:
        'Nailed it! Ac₂O / H⁺ acetylates the phenolic —OH into —OCOCH₃ while leaving —COOH intact — giving Aspirin (2-acetoxybenzoic acid)!',
      wrongFeedback:
        'Remember Aspirin’s chemical name: acetylsalicylic acid (2-acetoxybenzoic acid). You need Ac₂O / H⁺ to acetylate the phenolic —OH; CH₃OH / H⁺ makes Oil of Wintergreen instead.',
    },
    steps: [
      {
        label: 'Run Kolbe–Schmitt with Na⁺ to install ortho —COOH',
        detail:
          'Sodium phenoxide chelates CO₂ at 125 °C (4–7 atm) to give sodium salicylate, which protonates with H₃O⁺ to salicylic acid (2-hydroxybenzoic acid).',
        formulaNote: 'PhOH → PhONa → o-HO—C₆H₄—COOH (Salicylic acid)',
      },
      {
        label: 'Acetylate the phenolic —OH selectively with Ac₂O / H⁺',
        detail:
          'The phenolic oxygen attacks acetic anhydride to form the acetate ester (—OCOCH₃), leaving the carboxylic acid (—COOH) completely free: this is Aspirin.',
        formulaNote: 'o-HO—C₆H₄—COOH + Ac₂O/H⁺ → o-(AcO)—C₆H₄—COOH (Aspirin)',
      },
      {
        label: 'Verify purity with NaHCO₃ and neutral FeCl₃',
        detail:
          'Because Aspirin still has a free —COOH, it fizzes vigorously with aq. NaHCO₃ (CO₂↑). Because its phenolic —OH is now masked as —OAc, pure Aspirin gives NO violet color with neutral FeCl₃!',
        formulaNote: 'Pure Aspirin: NaHCO₃ (+)  |  Neutral FeCl₃ (−)',
      },
    ],
    ruleSummary:
      'Kolbe–Schmitt (PhONa/CO₂/125 °C) builds salicylic acid; Ac₂O/H⁺ acetylates —OH to Aspirin (+NaHCO₃, −FeCl₃), whereas MeOH/H⁺ esterifies —COOH to Oil of Wintergreen (−NaHCO₃, +FeCl₃).',
  },

  /* ═══════════════════════════════════════════════════════════════════════════
     UNIT 8 · CUMENE PROCESS & BAEYER–VILLIGER OXIDATION
     ═══════════════════════════════════════════════════════════════════════════ */
  'we-8-1': {
    id: 'we-8-1',
    eyebrow: 'Guided Example · Lesson 8.1',
    title: 'Isotopic ¹⁸O₂ Tracing Through the Cumene Hydroperoxide Rearrangement',
    problemStatement:
      'Cumene (isopropylbenzene) is oxidized with isotopically labeled ¹⁸O₂ gas to form cumene hydroperoxide, then hydrolyzed with normal unlabeled H₂¹⁶O / H⁺. Which oxygen atom carries ¹⁸O in the final products?',
    substrateFormula: 'Ph—CH(CH₃)₂',
    reagentAbove: '(1) ¹⁸O₂ (labeled air), Δ',
    reagentBelow: '(2) H₂¹⁶O / H₃O⁺',
    productFormula: 'Ph—¹⁸OH + (CH₃)₂C=¹⁶O',
    productName: '¹⁸O lands strictly in phenol —OH; acetone stays ¹⁶O',
    interactiveCheck: {
      prompt: 'When cumene hydroperoxide (Ph—CMe₂—¹⁸O—¹⁸OH) rearranges in aqueous acid, which group migrates onto which oxygen?',
      choices: [
        'Methyl migrates onto the outer ¹⁸O, putting ¹⁸O into acetone',
        'Phenyl migrates onto the inner ¹⁸O while the outer —¹⁸OH leaves as H₂¹⁸O; external H₂¹⁶O supplies acetone’s O',
        'Both phenyl and methyl split 50 : 50 between the two ¹⁸O atoms',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! Protonating the outer —¹⁸OH turns it into a water leaving group while the phenyl ring shifts directly onto the inner ¹⁸O, locking ¹⁸O strictly in phenol —¹⁸OH.',
      wrongFeedback:
        'Check both rules: (1) Phenyl always outranks methyl via a bridged phenonium transition state, and (2) the outer —¹⁸OH leaves as H₂¹⁸O while Ph bonds to the inner —¹⁸O.',
    },
    steps: [
      {
        label: 'Insert ¹⁸O₂ at the weak 3° benzylic C—H bond',
        detail:
          'Air oxidation with ¹⁸O₂ installs both labeled oxygens in the peroxy linkage, forming cumene hydroperoxide: Ph—C(CH₃)₂—¹⁸O—¹⁸OH.',
        formulaNote: 'Intermediate: Ph—C(CH₃)₂—¹⁸O—¹⁸OH',
      },
      {
        label: 'Protonate outer —¹⁸OH and trigger concerted 1,2-phenyl shift',
        detail:
          'Acid protonates the terminal —¹⁸OH to —¹⁸OH₂⁺. As H₂¹⁸O departs, the phenyl ring migrates with its electron pair onto the inner ¹⁸O, producing the resonance-stabilized oxocarbenium cation [Ph—¹⁸O=C⁺(CH₃)₂].',
        formulaNote: '1,2-Ph shift → [Ph—¹⁸O⁺=C(CH₃)₂] + H₂¹⁸O',
      },
      {
        label: 'Hydrolyze the oxocarbenium ion with external H₂¹⁶O',
        detail:
          'Unlabeled H₂¹⁶O attacks the tertiary carbon C(CH₃)₂ to form the hemiacetal Ph—¹⁸O—C(CH₃)₂(¹⁶OH), which collapses cleanly into Ph—¹⁸OH (phenol) and (CH₃)₂C=¹⁶O (acetone).',
        formulaNote: 'Final products: Ph—¹⁸OH + (CH₃)₂C=¹⁶O ✅',
      },
    ],
    ruleSummary:
      'In the cumene process, ¹⁸O₂ always ends up in phenol (Ph—¹⁸OH), whereas external H₂¹⁸O during hydrolysis ends up in acetone ((CH₃)₂C=¹⁸O).',
  },

  'we-8-2': {
    id: 'we-8-2',
    eyebrow: 'Guided Example · Lesson 8.2',
    title: 'Predicting the Ester from Ph—CO—C(CH₃)₃ via Baeyer–Villiger Aptitude',
    problemStatement:
      'tert-Butyl phenyl ketone (Ph—CO—C(CH₃)₃) is treated with m-CPBA in CH₂Cl₂ at room temperature. Which group migrates onto oxygen, and what major ester is isolated?',
    substrateFormula: 'Ph—CO—C(CH₃)₃',
    reagentAbove: 'm-CPBA',
    reagentBelow: 'CH₂Cl₂, 25 °C',
    productFormula: 'Ph—CO—O—C(CH₃)₃',
    productName: 'tert-Butyl benzoate (3° alkyl > Ph)',
    interactiveCheck: {
      prompt: 'Between Phenyl (Ph) and 3° tert-butyl (—C(CH₃)₃), which group has higher Baeyer–Villiger migratory aptitude?',
      choices: [
        '3° tert-butyl (3° > 2° > Ph > 1° > Me) — so O inserts next to t-Bu',
        'Phenyl (Ph > 3° > 2° > 1°) — so O inserts next to Ph',
        'Neither — bulky t-Bu blocks Criegee formation completely',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! In Baeyer–Villiger oxidation the migratory aptitude is H > 3° > 2° > Ph > 1° > Me, so 3° tert-butyl outranks phenyl and shifts onto oxygen to give tert-butyl benzoate.',
      wrongFeedback:
        'Careful on where Phenyl sits on the ladder: Ph beats 1° alkyl and Me, but LOSES to both 3° and 2° alkyl (H > 3° > 2° > Ph > 1° > Me)!',
    },
    steps: [
      {
        label: 'Form the tetrahedral Criegee adduct with m-CPBA',
        detail:
          'Nucleophilic addition of m-CPBA to the ketone carbonyl builds the Criegee intermediate carrying both Ph and —C(CH₃)₃ on the central carbon.',
        formulaNote: 'Ph—C(OH)(O—O—COAr)—C(CH₃)₃',
      },
      {
        label: 'Rank the two competing groups by migratory aptitude',
        detail:
          'Because the migrating group carries partial positive charge (δ⁺) in the transition state, tertiary alkyl groups stabilize δ⁺ even better than phenyl: H > 3° > 2° > Ph > 1° > Me.',
        formulaNote: '3° —C(CH₃)₃  >  Phenyl (Ph)',
      },
      {
        label: 'Migrate —C(CH₃)₃ concertedly onto oxygen as ArCOO⁻ departs',
        detail:
          'The 3° tert-butyl group shifts with 100% retention onto oxygen while m-chlorobenzoate departs, placing oxygen between C=O and —C(CH₃)₃ to give tert-butyl benzoate.',
        formulaNote: 'Product: Ph—C(=O)—O—C(CH₃)₃ ✅',
      },
    ],
    ruleSummary:
      'Always recall where Ph sits on the Baeyer–Villiger ladder (H > 3° > 2° > Ph > 1° > Me): Ph—CO—Me → MeCOOPh (Ph > Me), whereas Ph—CO—tBu → PhCOOtBu (3° > Ph).',
  },

  /* ═══════════════════════════════════════════════════════════════════════════
     UNIT 9 · GUIDED EXAMPLES WE-9-1 THROUGH WE-9-3
     ═══════════════════════════════════════════════════════════════════════════ */
  'we-9-1': {
    id: 'we-9-1',
    eyebrow: 'Guided Example · Checkpoint 1',
    title: 'Anisole vs. tert-Butyl Phenyl Ether Cleavage with Concentrated HI',
    problemStatement:
      'Two aromatic ethers — anisole (Ph—O—CH₃) and tert-butyl phenyl ether (Ph—O—C(CH₃)₃) — are treated separately with 1 equivalent of anhydrous HI. Predict which pathway (Sₙ1 vs. Sₙ2) controls tert-butyl phenyl ether cleavage and write both products.',
    substrateFormula: 'Ph—O—C(CH₃)₃',
    reagentAbove: '1 eq conc. HI',
    reagentBelow: 'Sₙ1 vs. Sₙ2?',
    productFormula: 'Ph—OH + (CH₃)₃C—I',
    productName: 'Phenol + tert-Butyl iodide (3° Sₙ1 path)',
    interactiveCheck: {
      prompt: 'After protonation of Ph—O—C(CH₃)₃ by HI, which C—O bond cleaves and by which mechanism?',
      choices: [
        'C(sp³)—O to tert-butyl cleaves via Sₙ1 → Ph—OH + (CH₃)₃C—I',
        'C(sp²)—O to phenyl cleaves via Sₙ2 → Ph—I + (CH₃)₃C—OH',
        'No reaction occurs because tert-butyl completely blocks I⁻',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Unlike methyl in anisole (which undergoes Sₙ2), the 3° tert-butyl group immediately dissociates as (CH₃)₃C⁺ via Sₙ1, leaving the unbreakable sp² Ph—OH bond intact.',
      wrongFeedback:
        'Remember the unbreakable rule: aryl C(sp²)—O has partial double-bond character and NEVER cleaves with HI; whenever one side is 3° or benzylic, Sₙ1 takes over smoothly!',
    },
    steps: [
      {
        label: 'Protonate the ether oxygen to create an oxonium ion',
        detail:
          'HI transfers H⁺ onto oxygen, turning the neutral ether into Ph—OH⁺—C(CH₃)₃ with two unequal C—O bonds.',
        formulaNote: 'Ph—OH⁺—C(CH₃)₃ + I⁻',
      },
      {
        label: 'Compare C(sp²)—O vs. 3° C(sp³)—O bond cleavage barriers',
        detail:
          'Breaking the aryl C(sp²)—O bond would generate an unstable phenyl cation, whereas heterolysis of the 3° C—O bond yields phenol plus the hyperconjugation-stabilized tert-butyl carbocation (CH₃)₃C⁺.',
        formulaNote: 'Sₙ1 cleavage → Ph—OH + (CH₃)₃C⁺',
      },
      {
        label: 'Trap the 3° carbocation with I⁻ (contrast with anisole Sₙ2)',
        detail:
          'Iodide captures (CH₃)₃C⁺ to yield tert-butyl iodide + phenol. In anisole (Ph—O—CH₃), CH₃⁺ cannot form, so I⁻ instead performs backside Sₙ2 on methyl to give Ph—OH + CH₃I.',
        formulaNote: 'Ph—O—tBu → PhOH + t-BuI ✅',
      },
    ],
    ruleSummary:
      'In HI cleavage of alkyl aryl ethers, phenol (PhOH) ALWAYS survives; primary alkyls cleave by Sₙ2, while 3°/benzylic alkyls cleave by Sₙ1 to put iodide on the stabilized carbon.',
  },

  'we-9-2': {
    id: 'we-9-2',
    eyebrow: 'Guided Example · Checkpoint 2',
    title: 'Hydroboration–Oxidation Stereochemistry on 1-Methylcyclohexene',
    problemStatement:
      '1-Methylcyclohexene is treated with (1) BD₃ / THF followed by (2) H₂O₂ / NaOH. Predict both the regioselectivity (which carbon gets —OH) and the relative stereochemistry between —OH and —CH₃.',
    substrateFormula: '1-Methylcyclohexene',
    reagentAbove: '(1) BD₃ / THF',
    reagentBelow: '(2) H₂O₂ / NaOH',
    productFormula: 'trans-2-Methylcyclohexan-1-ol (with D cis to OH)',
    productName: 'Anti-Markovnikov syn addition (—OH & —D cis; —OH & —CH₃ trans)',
    interactiveCheck: {
      prompt: 'Where does —OH attach on 1-methylcyclohexene, and how are —OH and —CH₃ oriented?',
      choices: [
        '—OH attaches at C2 (less hindered), CIS to —D and TRANS to —CH₃',
        '—OH attaches at C1 (tertiary), CIS to —CH₃ via Markovnikov syn addition',
        '—OH attaches at C2, TRANS to —D and CIS to —CH₃',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Boron adds to the less sterically crowded C2 while D adds to C1 on the SAME face, pushing —CH₃ to the opposite face — so after H₂O₂ oxidation with retention, —OH and —CH₃ are TRANS!',
      wrongFeedback:
        'Trace the 4-membered syn transition state: boron goes to less hindered C2 and —D goes to C1 on the same face, which pushes the C1 methyl group onto the opposite face!',
    },
    steps: [
      {
        label: 'Align BD₃ across the less hindered face for concerted syn addition',
        detail:
          'Boron (larger group, δ⁺) bonds to the less substituted C2 carbon while deuterium (δ⁻) bonds to tertiary C1 on the SAME top/bottom face in a 4-center transition state.',
        formulaNote: 'Syn C1—D & C2—BD₂ → C1—CH₃ pushed opposite!',
      },
      {
        label: 'Oxidize the C2—B bond with H₂O₂ / OH⁻ with 100% retention',
        detail:
          'Hydroperoxide anion attacks boron and triggers a 1,2-alkyl migration onto oxygen with strict stereochemical retention at C2.',
        formulaNote: 'C2—BD₂ → C2—OH (same face as C1—D)',
      },
      {
        label: 'Read final stereochemistry: syn H/OH means trans Me/OH',
        detail:
          'Because —D and —OH reside on the same face, —CH₃ and —OH sit on opposite faces, producing racemic trans-2-methylcyclohexanol cleanly with zero rearrangement.',
        formulaNote: 'trans-2-Methylcyclohexan-1-ol (racemic) ✅',
      },
    ],
    ruleSummary:
      'Hydroboration–oxidation delivers anti-Markovnikov syn addition of H and OH with 100% stereochemical retention, yielding trans-2-methylcyclohexanol from 1-methylcyclohexene.',
  },

  'we-9-3': {
    id: 'we-9-3',
    eyebrow: 'Guided Example · Checkpoint 3',
    title: 'Unsymmetrical Pinacol–Pinacolone Shift: Ph₂C(OH)—C(OH)Me₂',
    problemStatement:
      '1,1-Diphenyl-2-methylpropane-1,2-diol (Ph₂C(OH)—C(OH)Me₂) is heated with dilute H₂SO₄. Decide which —OH leaves first and predict the structure of the rearranged ketone.',
    substrateFormula: 'Ph₂C(OH)—C(OH)(CH₃)₂',
    reagentAbove: 'dil. H₂SO₄, Δ',
    reagentBelow: 'Pinacol–Pinacolone',
    productFormula: 'Ph₂(CH₃)C—C(=O)CH₃',
    productName: '3-Methyl-3,3-diphenylbutan-2-one (Me shifts onto Ph₂C⁺)',
    interactiveCheck: {
      prompt: 'Which —OH protonates and leaves as H₂O first, and which group migrates onto that carbocation?',
      choices: [
        '—OH on Ph₂C leaves first (forming stable Ph₂C⁺), so —CH₃ shifts onto Ph₂C⁺',
        '—OH on Me₂C leaves first (forming Me₂C⁺), so —Ph shifts onto Me₂C⁺',
        'Both leave simultaneously to give a symmetrical epoxide',
      ],
      correctIndex: 0,
      correctFeedback:
        'Nailed it! Carbocation stability ALWAYS decides Step 1: Ph₂C⁺ is doubly benzylic and vastly outranks 3° alkyl Me₂C⁺ — leaving —CH₃ as the only alkyl group on the neighbor to migrate!',
      wrongFeedback:
        'Don’t apply "Ph > Me" before checking which carbocation forms! Step 1 compares Ph₂C⁺ (doubly resonance-stabilized) against Me₂C⁺ (only hyperconjugation).',
    },
    steps: [
      {
        label: 'Compare the two possible carbocations in Step 1',
        detail:
          'Dehydrating Ph₂C(OH)— forms the resonance-stabilized diphenylmethyl carbocation Ph₂C⁺—C(OH)Me₂, which is orders of magnitude more stable than Me₂C⁺.',
        formulaNote: 'Preferred cation: Ph₂C⁺—C(OH)(CH₃)₂',
      },
      {
        label: 'Shift a group from the remaining —C(OH)(CH₃)₂ carbon',
        detail:
          'Because the adjacent alcohol carbon bears only —CH₃ groups (and —OH), a 1,2-methyl shift onto Ph₂C⁺ builds the resonance-stabilized protonated ketone Ph₂(Me)C—C(=OH⁺)Me.',
        formulaNote: '1,2-CH₃ shift → Ph₂(Me)C—C(=OH⁺)Me',
      },
      {
        label: 'Deprotonate to isolate the final pinacolone',
        detail:
          'Loss of H⁺ yields 3-methyl-3,3-diphenylbutan-2-one cleanly — proving carbocation formation beats migratory aptitude in unsymmetrical diols.',
        formulaNote: 'Product: Ph₂(CH₃)C—C(=O)CH₃ ✅',
      },
    ],
    ruleSummary:
      'In unsymmetrical pinacols, Step 1 (most stable carbocation) comes first; only when comparing two different groups on the migrating carbon does migratory aptitude (H > Ar > alkyl) choose the shifter.',
  },

  'we-9-4': {
    id: 'we-9-4',
    eyebrow: 'Guided Example · Checkpoint 4',
    title: 'Counting HIO₄ Moles & Formic Acid Equivalents in Glycerol vs. Propane-1,3-diol',
    problemStatement:
      'Compare treating 1 mole of glycerol (HOCH₂—CH(OH)—CH₂OH) and 1 mole of propane-1,3-diol (HOCH₂—CH₂—CH₂OH) separately with excess aqueous periodic acid (HIO₄). Predict both HIO₄ consumption and product stoichiometry.',
    substrateFormula: 'HOCH₂—CH(OH)—CH₂OH',
    reagentAbove: 'excess HIO₄ (aq)',
    reagentBelow: 'Malaprade cleavage',
    productFormula: '2 HCHO + 1 HCOOH  (2 eq HIO₄)',
    productName: 'Glycerol consumes 2 eq HIO₄; propane-1,3-diol gives zero reaction',
    interactiveCheck: {
      prompt: 'How many moles of HIO₄ are consumed by 1 mol glycerol, and what does the middle —CH(OH)— carbon turn into?',
      choices: [
        '2 mol HIO₄ → middle —CH(OH)— becomes 1 mol HCOOH (and two ends become 2 mol HCHO)',
        '3 mol HIO₄ → all three carbons turn completely into CO₂ gas',
        '1 mol HIO₄ → propane-1,3-diol cleaves faster because it forms a 6-membered ring',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Glycerol has TWO adjacent C—C bonds bearing —OH groups, so it uses 2 HIO₄: terminal —CH₂OH carbons become HCHO and the doubly severed middle —CH(OH)— becomes HCOOH!',
      wrongFeedback:
        'Count only the bonds between ADJACENT —OH carbons: C1—C2 and C2—C3 = 2 bonds (2 mol HIO₄). Each cleaved bond adds one —OH, so middle —CH(OH)— reaches —C(OH)₃ → HCOOH!',
    },
    steps: [
      {
        label: 'Identify adjacent (1,2) difunctional C—C bonds',
        detail:
          'Glycerol has a contiguous 3-carbon vicinal triol (C1—C2 and C2—C3 = 2 cleavable junctions). Propane-1,3-diol has a —CH₂— spacer breaking adjacency, so it cannot form the 5-membered cyclic periodate ester.',
        formulaNote: 'Glycerol: 2 junctions (2 eq HIO₄)  |  1,3-Diol: 0 junctions (NR)',
      },
      {
        label: 'Apply the single-cleavage vs. double-cleavage oxidation rule',
        detail:
          'Each terminal —CH₂OH suffers ONE C—C cleavage → gem-diol CH₂(OH)₂ → loses H₂O → HCHO. Middle —CH(OH)— suffers TWO C—C cleavages → orthoformic acid H—C(OH)₃ → HCOOH.',
        formulaNote: 'Ends (×2) → 2 HCHO  |  Middle (×1) → 1 HCOOH',
      },
      {
        label: 'Confirm cyclic stereochemistry before predicting ring cleavage',
        detail:
          'In cyclic 1,2-diols (e.g., cis- vs. locked trans-decalindiol), both —OH groups must reach a syn/cis cyclic periodate ester — locked trans-diols remain unreactive with HIO₄.',
        formulaNote: 'cis-1,2-Diol → rapid cleavage  |  locked trans-1,2-Diol → inert ✅',
      },
    ],
    ruleSummary:
      'A chain of n vicinal —OH carbons consumes (n − 1) mol HIO₄: terminal —CH₂OH gives HCHO, internal —CH(OH)— gives HCOOH, and 1,3-diols or locked trans-diols resist cleavage.',
  },

  'we-9-5': {
    id: 'we-9-5',
    eyebrow: 'Guided Example · Checkpoint 5',
    title: 'Victor Meyer Color Sequence (RBC) vs. Lucas & Zn-Dust Phenol Deoxygenation',
    problemStatement:
      'You are given four unlabeled bottles: butan-1-ol (1°), butan-2-ol (2°), 2-methylpropan-2-ol (3°), and phenol (Ar—OH). Trace how Victor Meyer reagent classifies the three alcohols by color, and predict the product of heating phenol with Zinc dust.',
    substrateFormula: '1° / 2° / 3° Alcohols + PhOH',
    reagentAbove: 'P+I₂ → AgNO₂ → HNO₂ → KOH',
    reagentBelow: 'or Zn dust, Δ (for PhOH)',
    productFormula: '1° Red · 2° Blue · 3° Colorless  |  PhH',
    productName: 'Victor Meyer "RBC" ladder + Phenol → Benzene via Zn dust',
    interactiveCheck: {
      prompt: 'Which reagent pair MUST follow P+I₂ in the Victor Meyer test, and what color does 1° butan-1-ol give with KOH?',
      choices: [
        'KNO₂ → gives blue color for 1° alcohols',
        'AgNO₂ (then HNO₂ → KOH) → gives blood-RED color for 1° alcohols (nitrolic acid salt)',
        'Zn dust → converts butan-1-ol to butane and phenol to chlorobenzene',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly right! AgNO₂ delivers the nitroalkane R—CH₂—NO₂ (with two α-H atoms), which reacts with HNO₂ to give nitrolic acid — dissolving in KOH as a blood-RED solution (1° Red, 2° Blue, 3° Colorless)!',
      wrongFeedback:
        'Remember both rules: AgNO₂ is essential to form nitroalkane R—NO₂ (not alkyl nitrite R—O—N=O), and the Victor Meyer color code is always 1° Red · 2° Blue · 3° Colorless (RBC)!',
    },
    steps: [
      {
        label: 'Convert each alcohol cleanly to R—I and then R—NO₂ via AgNO₂',
        detail:
          'P/I₂ replaces —OH with —I; AgNO₂ attacks via nitrogen to give 1°, 2°, or 3° nitroalkanes (2, 1, or 0 α-H atoms respectively).',
        formulaNote: '1° RCH₂NO₂ (2 α-H) · 2° R₂CHNO₂ (1 α-H) · 3° R₃CNO₂ (0 α-H)',
      },
      {
        label: 'React with HNO₂ and make alkaline with KOH ("RBC")',
        detail:
          '1° gives nitrolic acid R—C(=NOH)—NO₂ (blood-RED in KOH); 2° gives pseudonitrole R₂C(NO)—NO₂ (DEEP BLUE in KOH); 3° has zero α-H so HNO₂ fails (COLORLESS).',
        formulaNote: '1° Red  |  2° Blue  |  3° Colorless ("RBC" ✓)',
      },
      {
        label: 'Distill Phenol with Zinc dust for selective aromatic deoxygenation',
        detail:
          'Unlike conc. HI (which leaves phenol intact), heating phenol (or p-cresol / salicylaldehyde) with Zn dust strips ONLY the phenolic —OH → Benzene (+ ZnO), toluene, or benzaldehyde.',
        formulaNote: 'Ph—OH + Zn dust, Δ  →  Ph—H + ZnO ✅',
      },
    ],
    ruleSummary:
      'Victor Meyer uses P/I₂ → AgNO₂ → HNO₂ → KOH to read alcohol degree as Red (1°), Blue (2°), Colorless (3°); Zinc dust distillation selectively replaces phenolic —OH with —H.',
  },
  ...C2_U1_WORKED_EXAMPLES,
  ...C2_U1_PART2_WORKED_EXAMPLES,
  ...C2_U2_WORKED_EXAMPLES,
  ...C2_U3_WORKED_EXAMPLES,
  ...C2_U4_WORKED_EXAMPLES,
};




