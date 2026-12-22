import type { TeachLessonData } from './teachLessonsData';
import type { LessonWorkedExample } from './workedExamplesLessons';

/**
 * Chapter 2 · Unit 1 (Part 2):
 *  - Lesson 1.4 (`teach-c2-1-4` / `we-c2-1-4`): Dicarboxylic Acids (O–M–S–G–A–P, Q31–Q45)
 *  - Lesson 1.5 (`teach-c2-1-5` / `we-c2-1-5`): Hydroxy & Amino Acids (α–β–γ–δ, Q46–Q60 + p. 45 MCQ)
 */
export const C2_U1_PART2_TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-c2-1-4': {
    id: 'teach-c2-1-4',
    eyebrow: 'Concept · Lesson 1.4',
    title: 'Heating Dicarboxylic Acids: The O–M–S–G–A–P Rule',
    lead: 'Chain length completely decides whether a dicarboxylic acid loses CO₂, dehydrates to a cyclic anhydride, or cyclizes into a ketone—and rigid geometry can shut heating off altogether.',
    beats: [
      {
        id: 'c2-t14-b1',
        kicker: 'Idea 1 · O–M vs S–G vs A–P',
        heading: 'Count the CH₂ spacers (n) to predict gas loss vs ring closure',
        body: 'In HOOC—(CH₂)ₙ—COOH: Oxalic (n = 0) and Malonic (n = 1) lose CO₂ to give monoacids. Succinic (n = 2) and Glutaric (n = 3) lose H₂O to form strain-free 5- and 6-membered anhydrides. Adipic (n = 4) and Pimelic (n = 5) lose BOTH H₂O and CO₂ to yield 5- and 6-membered cyclic ketones.',
        visual: {
          kind: 'ladder',
          caption: 'The O–M–S–G–A–P Heating Map',
          rungs: [
            { label: 'O (n=0) & M (n=1)', detail: '−CO₂ → HCOOH / CH₃COOH', highlight: true },
            { label: 'S (n=2) & G (n=3)', detail: '−H₂O → 5-ring / 6-ring Anhydride' },
            { label: 'A (n=4) & P (n=5)', detail: '−H₂O & −CO₂ → Cyclopentanone / Cyclohexanone' },
          ],
        },
        keyPoint:
          'Always count the ring size BEFORE drawing the product: 5- and 6-membered rings dominate every thermal cyclization.',
      },
      {
        id: 'c2-t14-b2',
        kicker: 'Idea 2 · Geometry Locks Rigid Acids',
        heading: 'Cis closes to an anhydride; rigid trans and meta stay inert',
        body: 'To dehydrate into an anhydride, the two —COOH groups must reach each other in space. Maleic acid (cis) and phthalic acid (ortho) close smoothly; fumaric acid (trans), isophthalic acid (meta), and terephthalic acid (para) cannot bend across the rigid double bond or benzene ring.',
        visual: {
          kind: 'compare',
          leftTitle: 'Maleic (cis) / Phthalic (ortho)',
          leftFormula: '—COOH groups face same side',
          leftOutcome: '−H₂O → Cyclic anhydride',
          leftTone: 'sage',
          rightTitle: 'Fumaric (trans) / Isophthalic (meta)',
          rightFormula: 'Rigidly locked far apart',
          rightOutcome: 'No heating effect',
          rightTone: 'crimson',
        },
        keyPoint:
          'On a flexible cyclohexane ring, BOTH cis- and trans-1,2-dicarboxylic acids CAN twist close enough to yield their respective 5-membered anhydrides.',
      },
      {
        id: 'c2-t14-b3',
        kicker: 'Idea 3 · Malonic Loss Before Anhydride Closure',
        heading: 'Geminal tri- and tetra-acids lose CO₂ first, then dehydrate',
        body: 'When a substrate carries both a malonic gem-diacid and a second acid carbon (like cyclobutane-1,1,2-tricarboxylic acid or ethane-1,1,2,2-tetracarboxylic acid), heating strips 1 CO₂ per malonic center first—creating a 1,4-diacid that immediately dehydrates to a 5-ring anhydride wherever stereochemistry is cis.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Tetra-acid (1,1,2,2)',
          leftFormula: '(HO₂C)₂CH—CH(CO₂H)₂',
          leftSub: 'Two malonic pairs',
          arrowTop: 'Δ',
          arrowBottom: '−2 CO₂, then −H₂O',
          rightLabel: 'Final Product',
          rightFormula: 'Succinic Anhydride + 2 CO₂',
          rightSub: 'Via succinic acid',
          accentTone: 'horizon',
        },
        keyPoint:
          'In cyclobutane-1,1,2-tricarboxylic acid, decarboxylation gives BOTH cis- and trans-1,2-diacids: cis forms the anhydride while trans stays an acid.',
      },
    ],
    ruleSummary:
      'Use O–M (−CO₂), S–G (−H₂O, anhydride), and A–P (−H₂O & −CO₂, ketone). Rigid trans/meta/para diacids show no heating effect, whereas flexible cyclohexane 1,2-diacids (cis and trans) both close to anhydrides.',
  },

  'teach-c2-1-5': {
    id: 'teach-c2-1-5',
    eyebrow: 'Concept · Lesson 1.5',
    title: 'Heating Hydroxy & Amino Acids: The α–β–γ–δ Rule',
    lead: 'The distance between —OH (or —NH₂) and —COOH dictates whether heating builds a 6-ring dimer, eliminates to an alkene, or snaps shut into a lactone or lactam.',
    beats: [
      {
        id: 'c2-t15-b1',
        kicker: 'Idea 1 · Distance Dictates Ring or Alkene',
        heading: 'α dimerizes, β eliminates, γ and δ close to 5/6-rings',
        body: 'Heating two moles of an α-hydroxy or α-amino acid loses 2 H₂O to form a 6-ring lactide (cyclic diester) or diketopiperazine (cyclic diamide). β-Substituted acids eliminate H₂O (or NH₃) to give conjugated α,β-unsaturated acids. γ- and δ-acids cyclize internally to 5- and 6-ring lactones (esters) or lactams (amides).',
        visual: {
          kind: 'ladder',
          caption: 'The α–β–γ–δ Thermal Outcome Ladder',
          rungs: [
            { label: 'α-OH / α-NH₂ (2 mol)', detail: '−2 H₂O → 6-ring Lactide / Diketopiperazine', highlight: true },
            { label: 'β-OH / β-NH₂', detail: '−H₂O / −NH₃ → α,β-Unsaturated Acid' },
            { label: 'γ-OH / γ-NH₂', detail: '−H₂O → 5-ring Lactone / Lactam' },
            { label: 'δ-OH / δ-NH₂', detail: '−H₂O → 6-ring Lactone / Lactam' },
          ],
        },
        keyPoint:
          'Racemic lactic acid forms 3 stereoisomeric lactides (RR, SS, and meso RS), while a single pure enantiomer keeps its configuration to give 1 optically active lactide.',
      },
      {
        id: 'c2-t15-b2',
        kicker: 'Idea 2 · Masked Acids & Selective Reductions',
        heading: 'Unmask —NC, esters, and amides with the exact right reagent',
        body: 'Multi-step lactone/lactam problems pair selective reduction or hydrolysis with heating: LiAlH₄ reduces both ester and acid (giving a diol → cyclic ether phthalan); LiBH₄ reduces ONLY the ester (giving γ-hydroxy acid → phthalide); BH₃ reduces ONLY the amide (giving γ-amino ester → isoindolin-1-one); and isocyanide (—NC) hydrolyzes to —NH₂ + HCOOH.',
        visual: {
          kind: 'compare',
          leftTitle: 'LiAlH₄ vs LiBH₄ on Monoethyl Phthalate',
          leftFormula: 'LiAlH₄ → diol | LiBH₄ → hydroxy acid',
          leftOutcome: 'Phthalan (ether) vs Phthalide (lactone)',
          leftTone: 'horizon',
          rightTitle: 'BH₃ (1 eq.) on Amide-Ester',
          rightFormula: '—CONH₂ → —CH₂NH₂ (ester stays)',
          rightOutcome: 'Δ → 5-ring Benzolactam (−EtOH)',
          rightTone: 'sage',
        },
        keyPoint:
          'Memorize the key contrast: AgCN installs an isocyanide (—NC → —NH₂ + HCOOH), whereas KCN installs a nitrile (—CN → —COOH + NH₃).',
      },
      {
        id: 'c2-t15-b3',
        kicker: 'Idea 3 · Geometric Lock in o-Hydroxycinnamic Acid',
        heading: 'Only the cis isomer bends shut to form coumarin',
        body: 'Just like maleic vs fumaric acid, ortho-hydroxycinnamic acid shows dramatic stereochemical gating: the cis isomer (coumarinic acid) brings —OH directly next to —COOH to close smoothly into the aromatic lactone coumarin, while the trans isomer (o-coumaric acid) gives no reaction on heating.',
        visual: {
          kind: 'compare',
          leftTitle: 'cis-o-Hydroxycinnamic',
          leftFormula: '—OH faces —COOH',
          leftOutcome: 'Δ (−H₂O) → Coumarin (6-ring lactone)',
          leftTone: 'sage',
          rightTitle: 'trans-o-Hydroxycinnamic',
          rightFormula: 'Held apart by trans C=C',
          rightOutcome: 'No heating reaction',
          rightTone: 'crimson',
        },
        keyPoint:
          'By contrast, saturated melilotic acid (single C—C bond) rotates freely and closes effortlessly to dihydrocoumarin.',
      },
    ],
    ruleSummary:
      'α gives 6-ring dimers (lactide/diketopiperazine), β gives α,β-unsaturated acids, γ/δ give 5/6-ring lactones or lactams. Match LiAlH₄, LiBH₄, BH₃, and AgCN/KCN carefully to spot the exact intermediate that cyclizes.',
  },
};

export const C2_U1_PART2_WORKED_EXAMPLES: Readonly<
  Record<string, LessonWorkedExample>
> = {
  'we-c2-1-4': {
    id: 'we-c2-1-4',
    eyebrow: 'Guided Example · Lesson 1.4',
    title: 'Multi-Step Synthesis of Glutaric Anhydride vs Cyclopentanone',
    problemStatement:
      '1,3-Dichloropropane is treated with (1) excess KCN, (2) H₃O⁺, and (3) Δ. Identify the final ring product.',
    substrateFormula: 'Cl—(CH₂)₃—Cl',
    reagentAbove: '(1) KCN (exc.)  (2) H₃O⁺',
    reagentBelow: '(3) Δ',
    productFormula: 'Glutaric anhydride (6-ring) + H₂O',
    productName: 'Glutaric anhydride',
    interactiveCheck: {
      prompt: 'After hydrolysis of both —CN groups to —COOH, which dicarboxylic acid is formed?',
      choices: [
        'Succinic acid (n = 2 CH₂ spacers)',
        'Glutaric acid (n = 3 CH₂ spacers)',
        'Adipic acid (n = 4 CH₂ spacers)',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly right! The three CH₂ carbons from 1,3-dichloropropane stay between the two newly created —COOH groups, giving glutaric acid (n = 3) which dehydrates to a 6-ring anhydride.',
      wrongFeedback:
        'Count carefully: KCN replaces each Cl with —CN, so the original 3 CH₂ carbons remain as the spacer between both —COOH groups (n = 3 = glutaric acid).',
    },
    steps: [
      {
        label: 'Double SN2 displacement with excess KCN',
        detail:
          'Each —Cl is displaced by CN⁻ to form glutaronitrile [NC—(CH₂)₃—CN]. The two extra carbons become the future carbonyl carbons.',
        formulaNote: 'Cl—(CH₂)₃—Cl  →  NC—(CH₂)₃—CN',
      },
      {
        label: 'Hydrolyze both nitriles completely',
        detail:
          'Aqueous acid converts both —CN groups into —COOH groups, yielding glutaric acid [HOOC—(CH₂)₃—COOH, n = 3].',
        formulaNote: 'Intermediate: Glutaric acid (5 total carbons)',
      },
      {
        label: 'Apply the O–M–S–G–A–P heating rule',
        detail:
          'Glutaric acid (G, n = 3) dehydrates (−H₂O) to the strain-free 6-membered cyclic anhydride, NOT a ketone.',
        formulaNote: 'Final: Glutaric anhydride + H₂O',
      },
    ],
    ruleSummary:
      'Always count the exact CH₂ spacer length (n) after nitrile hydrolysis: n = 2, 3 dehydrate to anhydrides; only n = 4, 5 decarboxylate to cyclic ketones.',
  },

  'we-c2-1-5': {
    id: 'we-c2-1-5',
    eyebrow: 'Guided Example · Lesson 1.5',
    title: 'Chemoselective Reduction Controls Phthalan vs Phthalide',
    problemStatement:
      'Monoethyl phthalate [o-HOOC—C₆H₄—COOEt] is treated with (1) LiBH₄ and (2) H⁺ / Δ. Contrast its final cyclic product with that of LiAlH₄.',
    substrateFormula: 'o-HOOC—C₆H₄—COOEt',
    reagentAbove: '(1) LiBH₄',
    reagentBelow: '(2) H⁺ / Δ',
    productFormula: 'Phthalide (5-ring lactone) + EtOH + H₂O',
    productName: 'Phthalide (isobenzofuran-1(3H)-one)',
    interactiveCheck: {
      prompt: 'Which functional group does LiBH₄ reduce on monoethyl phthalate?',
      choices: [
        'ONLY the carboxylic acid (—COOH → —CH₂OH)',
        'ONLY the ethyl ester (—COOEt → —CH₂OH)',
        'BOTH groups completely to a 1,4-diol',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! Remember the rule: LiBH₄ reduces esters (like NaBH₄ plus ester) while leaving carboxylic acids untouched—forming a γ-hydroxy acid that closes directly into phthalide.',
      wrongFeedback:
        'LiBH₄ leaves —COOH untouched and reduces the ester (—COOEt) to —CH₂OH. Only LiAlH₄ reduces both groups to the diol!',
    },
    steps: [
      {
        label: 'Selective ester reduction with LiBH₄',
        detail:
          'LiBH₄ reduces —COOEt to —CH₂OH (+ EtOH) while sparing the ortho —COOH group.',
        formulaNote: 'Intermediate: o-HOCH₂—C₆H₄—COOH (γ-hydroxy acid)',
      },
      {
        label: 'Intramolecular lactonization on H⁺ / Δ',
        detail:
          'The benzylic —CH₂OH sits γ to the —COOH carbonyl, so acid-catalyzed heating closes cleanly to a 5-membered lactone (phthalide).',
        formulaNote: 'LiBH₄ → Phthalide (5-ring lactone) + H₂O',
      },
      {
        label: 'Contrast with stronger LiAlH₄',
        detail:
          'LiAlH₄ reduces both —COOEt and —COOH to the benzylic 1,4-diol, which dehydrates under H⁺ / Δ to the cyclic ether phthalan instead.',
        formulaNote: 'LiAlH₄ → Phthalan (5-ring cyclic ether)',
      },
    ],
    ruleSummary:
      'Match reducing strength before heating: LiAlH₄ turns phthalate mono-esters into diols (→ cyclic ether phthalan), whereas LiBH₄ spares —COOH to build γ-hydroxy acids (→ lactone phthalide).',
  },
};
