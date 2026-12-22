import type { McqQuestion } from './mcqQuestionsData';

/**
 * Chapter 2 · Unit 3: Nitrogen Derivatives & Enamines (Q119–Q143 = 25 problems)
 * Transcribed and chemically verified from Combined.pdf pp. 28–34 & 106–108:
 *  - Lesson 3.1 (`c2-nh2z-oximes`): Q119–Q121 [3 problems]
 *  - Lesson 3.2 (`c2-paal-knorr`): Q122–Q130, Q137 [10 problems]
 *  - Lesson 3.3 (`c2-enamine-strecker`): Q131–Q136, Q138 [7 problems]
 *  - Lesson 3.4 (`c2-osazone`): Q139–Q143 [5 problems]
 */
export const C2_U3_QUESTIONS: readonly McqQuestion[] = [
  // ── LESSON 3.1: NH₂—Z Additions, Semicarbazide & Oxime Isomers (3 Qs) ──────
  {
    id: 'c2-q119-nh2z-reagents',
    pdfNumber: 'Q119',
    topic: 'c2-nh2z-oximes',
    mode: 'single',
    title: 'Acetaldehyde + NH₂—Z Reagents (1–7), 2,4-DNP & Semicarbazide',
    prompt:
      'Acetaldehyde (CH₃—CHO) reacts smoothly at pH 4.5–6.0 with ammonia derivatives (Reagents 1–7: NH₃, RNH₂, NH₂OH, NH₂NH₂, PhNHNH₂, 2,4-DNP, and semicarbazide). Which statement correctly identifies Semicarbazone ⑦ and the 2,4-DNP test?',
    promptVisualKey: 'c2-u3-q119-prompt',
    solutionVisualKey: 'c2-u3-q119-sol',
    options: [
      {
        letter: 'A',
        label: '⑦ is CH₃CH=N—NH—CONH₂ (hydrazinic N attacks); 2,4-DNP gives an orange/yellow ppt distinguishing C=O',
        sublabel: 'Amide —CONH₂ stays unreactive via resonance',
      },
      {
        letter: 'B',
        label: '⑦ is CH₃CH=N—CO—NH—NH₂ (amide N attacks); 2,4-DNP dissolves without precipitate',
        sublabel: 'Condenses through —CONH₂',
      },
      {
        letter: 'C',
        label: 'Reaction rate peaks at pH 0.5–1.5 because strong HCl keeps NH₂—Z unprotonated',
        sublabel: 'Strongly acidic pH fastest',
      },
      {
        letter: 'D',
        label: 'Reaction with RNH₂ (②) stops permanently at the carbinolamine CH₃CH(OH)NHR',
        sublabel: 'No dehydration occurs',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check which nitrogen lone pair in H₂N—NH—C(=O)—NH₂ is tied up in amide resonance, and recall why Brady’s reagent (2,4-DNP) is famous.',
    verdict:
      'Semicarbazide condenses exclusively through its localized hydrazinic —NH₂ to give CH₃CH=N—NH—CONH₂ (⑦), while 2,4-DNP (⑥) gives a colored precipitate to test for aldehydes and ketones.',
    solutionSteps: [
      'Reagents 1–7 transform CH₃CHO into CH₃CH=NH (imine), CH₃CH=NR (Schiff’s base), CH₃CH=NOH (oxime), CH₃CH=NNH₂ (hydrazone), CH₃CH=NNHPh (phenylhydrazone), 2,4-DNP hydrazone (⑥), and semicarbazone (⑦).',
      'In semicarbazide (H₂N¹—NH—CO—N²H₂), the amide N² lone pair delocalizes into C=O, leaving the distal hydrazinic N¹ as the active nucleophile → CH₃CH=N—NH—CONH₂.',
      'Optimal rate occurs at pH 4.5–6.0 (mild acid activates C=O/—OH without protonating NH₂—Z into unreactive ⁺NH₃—Z), and 2,4-DNP precipitates bright yellow–orange–red hydrazones.',
    ],
    trapNote:
      'Watch out for semicarbazide’s urea-like —CO—NH₂ end—students often connect the carbonyl to the amide NH₂ instead of the hydrazine NH₂.',
  },
  {
    id: 'c2-q120-triene-ozonolysis-nh2z',
    pdfNumber: 'Q120',
    topic: 'c2-nh2z-oximes',
    mode: 'single',
    title: 'Oxidative Ozonolysis–Decarboxylation Tandem Into NH₂—Z (1–7)',
    prompt:
      '3,6-Di(prop-1-en-2-yl)cyclohexa-1,4-diene reacts first with (1) O₃ / H₂O₂, Δ and then with (2) Reagents 1–7 (NH₂—Z at pH 5). What organic carbonyl enters Step (2) and how many moles of CO₂ evolve per mole of starting hydrocarbon?',
    promptVisualKey: 'c2-u3-q120-prompt',
    solutionVisualKey: 'c2-u3-q120-sol',
    options: [
      {
        letter: 'A',
        label: '2 mol Acetone (CH₃COCH₃) + 6 mol CO₂; gives Me₂C=N—Z derivatives',
        sublabel: '2 initial CO₂ + 4 decarboxylation CO₂',
      },
      {
        letter: 'B',
        label: '2 mol Acetic acid (CH₃COOH) + 2 mol CO₂; no reaction with NH₂—Z',
        sublabel: 'Carboxylic acids inert to NH₂—Z',
      },
      {
        letter: 'C',
        label: '1 mol Cyclohexane-1,4-dione + 4 mol CO₂; gives bis-imines',
        sublabel: 'Ring bonds stay intact',
      },
      {
        letter: 'D',
        label: '2 mol Pyruvic acid (CH₃COCOOH) + 2 mol CO₂; stops without heating loss',
        sublabel: 'No β-keto decarboxylation',
      },
    ],
    correctLetters: ['A'],
    hint: 'First cleave all four C=C bonds with O₃ / H₂O₂ (two ring alkenes + two terminal =CH₂ groups), then decarboxylate every β-keto / gem-dicarboxylic acid unit under Δ.',
    verdict:
      'Oxidative ozonolysis cleaves the tetraene into 2 CH₃COCH(COOH)₂ + 2 CO₂; heating (Δ) decarboxylates both —COOH groups on each unit (−4 CO₂ total) to leave 2 mol acetone + 6 CO₂ total, which forms Me₂C=N—Z across 1–7.',
    solutionSteps: [
      'Cleaving the two ring C=C bonds (C1=C2 and C4=C5) plus the two terminal =CH₂ groups of the isopropenyl arms gives 2 equivalents of CH₃—CO—CH(COOH)₂ alongside 2 equivalents of CO₂.',
      'Each CH₃—CO—CH(COOH)₂ is both a malonic acid (gem-diacid) and a β-keto acid; under heat (Δ), both carboxyl groups cleave cleanly as CO₂ (2 × 2 = 4 additional moles CO₂).',
      'Total stoichiometry in Step (1) is 2 CH₃—CO—CH₃ + 6 CO₂. Step (2) converts acetone cleanly through the full 1–7 NH₂—Z series (Me₂C=N—Z).',
    ],
    trapNote:
      'Do not stop at 2 mol CO₂—the circled Δ on the arrow drives double decarboxylation of the two CH₃COCH(COOH)₂ intermediates, raising the CO₂ count from 2 to 6.',
  },
  {
    id: 'c2-q121-butanone-oxime-isomers',
    pdfNumber: 'Q121',
    topic: 'c2-nh2z-oximes',
    mode: 'single',
    title: 'Butan-2-one Oxime Stereochemistry & Isomer Count',
    prompt:
      'When butan-2-one reacts with NH₂—OH / H⁺ (pH 5), how many stereoisomeric oxime products form and why?',
    promptVisualKey: 'c2-u3-q121-prompt',
    solutionVisualKey: 'c2-u3-q121-sol',
    options: [
      {
        letter: 'A',
        label: '1 achiral oxime only; C=N nitrogen inverts freely at room temperature',
        sublabel: 'No restricted rotation',
      },
      {
        letter: 'B',
        label: '2 geometrical isomers (syn-ethyl / anti-methyl and anti-ethyl / syn-methyl)',
        sublabel: 'Restricted C=N rotation with Et ≠ Me',
      },
      {
        letter: 'C',
        label: '2 optical enantiomers (d and l pair) due to chiral nitrogen',
        sublabel: 'Non-superimposable mirror images',
      },
      {
        letter: 'D',
        label: '4 stereoisomers (2 geometrical × 2 enantiomers)',
        sublabel: 'Chiral C2 + E/Z',
      },
    ],
    correctLetters: ['B'],
    hint: 'Does the sp² carbon of C=N—OH become chiral, or does restricted rotation across C=N create cis/trans-like (syn/anti) diastereomers?',
    verdict:
      'Because methyl and ethyl are non-identical substituents on the restricted C=N double bond, butan-2-one forms 2 planar geometrical isomers (syn and anti oximes).',
    solutionSteps: [
      'Nucleophilic addition–elimination replaces C=O with C=N—OH, keeping the carbonyl carbon sp²-hybridized (planar, not tetrahedral/chiral).',
      'The C=N π bond prevents rotation while the bent C=N—OH angle (~120°) places —OH either syn to ethyl (anti to methyl) or anti to ethyl (syn to methyl).',
      'With two distinct groups (CH₃ ≠ CH₂CH₃) on carbon, exactly 2 geometrical isomers (E and Z / syn and anti) are formed.',
    ],
    trapNote:
      'Do not confuse oxime stereoisomers with chiral centers—C=N—OH molecules are planar (unless another chiral carbon exists elsewhere in R).',
  },

  // ── LESSON 3.2: Paal–Knorr Heterocycles & Aromatic Cyclizations (10 Qs) ───
  {
    id: 'c2-q122-cyclobutene-paal-knorr',
    pdfNumber: 'Q122',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Cyclobutene Ozonolysis → Paal–Knorr Pyrrole Cascade',
    prompt:
      '1,2-Dimethylcyclobut-1-ene undergoes reductive ozonolysis (O₃ / Zn, H₂O) to give dicarbonyl P, which is then heated with (NH₄)₂CO₃. Identify intermediate P and the final heterocycle.',
    promptVisualKey: 'c2-u3-q122-prompt',
    solutionVisualKey: 'c2-u3-q122-sol',
    options: [
      {
        letter: 'A',
        label: 'P = Hexane-2,5-dione; Product = 2,5-dimethyl-1H-pyrrole',
        sublabel: '1,4-Diketone → Paal–Knorr pyrrole',
        visualKey: 'c2-u3-q122-opt-a',
      },
      {
        letter: 'B',
        label: 'P = Pentane-2,4-dione; Product = 2,4-dimethyl-1H-pyrrole',
        sublabel: '3-carbon spacer',
        visualKey: 'c2-u3-q122-opt-b',
      },
      {
        letter: 'C',
        label: 'P = Hexane-2,5-dione; Product = 2,5-dimethylpyridine',
        sublabel: '6-membered N ring',
        visualKey: 'c2-u3-q122-opt-c',
      },
      {
        letter: 'D',
        label: 'P = 2-Methylpentanedial; Product = 2-methyl-1H-pyrrole',
        sublabel: 'Unsymmetric dialdehyde',
        visualKey: 'c2-u3-q122-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Cleaving the C1=C2 bond of a 4-membered cyclobutene ring opens a 4-carbon chain bearing two methyl ketones (a 1,4-diketone).',
    verdict:
      'Reductive ozonolysis unzips 1,2-dimethylcyclobut-1-ene into hexane-2,5-dione (P), which supplies 4 ring carbons for Paal–Knorr cyclization with NH₃ (from (NH₄)₂CO₃) to yield 2,5-dimethyl-1H-pyrrole.',
    solutionSteps: [
      'O₃ / Zn, H₂O cleaves the internal trisubstituted alkene bond between the two methyl-bearing ring carbons, opening the ring cleanly to CH₃—CO—CH₂—CH₂—CO—CH₃ (P, hexane-2,5-dione).',
      '(NH₄)₂CO₃ decomposes on heating (Δ) to release NH₃.',
      'NH₃ condenses across both ketone carbonyls (carbinolamine → imine/enamine tautomerism → cyclization → −2 H₂O), locking the 6π aromatic 2,5-dimethyl-1H-pyrrole ring.',
    ],
    trapNote:
      'Do not drop a methylene carbon when counting the cyclobutene ring—4 ring carbons plus 1 nitrogen atom make a 5-membered pyrrole, not a 6-membered pyridine.',
  },
  {
    id: 'c2-q123-paal-knorr-furan',
    pdfNumber: 'Q123',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Paal–Knorr Furan Synthesis from Hexane-2,5-dione (P)',
    prompt:
      'Intermediate P (hexane-2,5-dione, from Q122) is heated with conc. H₂SO₄ or P₂O₅. Which heteroaromatic product is isolated?',
    promptVisualKey: 'c2-u3-q123-prompt',
    solutionVisualKey: 'c2-u3-q123-sol',
    options: [
      {
        letter: 'A',
        label: '2,5-Dimethylcyclohex-2-enone',
        sublabel: 'Intramolecular aldol',
        visualKey: 'c2-u3-q123-opt-a',
      },
      {
        letter: 'B',
        label: '2,5-Dimethylfuran',
        sublabel: '5-ring oxygen heterocycle',
        visualKey: 'c2-u3-q123-opt-b',
      },
      {
        letter: 'C',
        label: '3-Methylcyclopent-2-enone',
        sublabel: 'Alkaline aldol condensate',
        visualKey: 'c2-u3-q123-opt-c',
      },
      {
        letter: 'D',
        label: '2,5-Dimethyl-1,4-dioxane',
        sublabel: 'Dimeric cyclic ether',
        visualKey: 'c2-u3-q123-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'With a strong dehydrating acid (conc. H₂SO₄ or P₂O₅) and no external amine, one carbonyl enolizes and its oxygen closes onto the second carbonyl.',
    verdict:
      'Acidic dehydration (conc. H₂SO₄ or P₂O₅, Δ) triggers enol-oxygen cyclization of hexane-2,5-dione followed by water elimination to form aromatic 2,5-dimethylfuran.',
    solutionSteps: [
      'Acid converts one C=O of hexane-2,5-dione into its nucleophilic enol tautomer (CH₃—C(OH)=CH—CH₂—CO—CH₃).',
      'The enol —OH attacks the second protonated carbonyl C5=OH⁺ to build a 5-membered cyclic hemiacetal.',
      'Dehydration (−H₂O) under P₂O₅ or conc. H₂SO₄ drives formation of the 6π aromatic 2,5-dimethylfuran ring.',
    ],
    trapNote:
      'Remember that P₂O₅ / conc. H₂SO₄ on a 1,4-diketone favors Paal–Knorr furan closure rather than cyclopentenone aldol condensation (which needs base/EtONa).',
  },
  {
    id: 'c2-q124-paal-knorr-thiophene',
    pdfNumber: 'Q124',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Paal–Knorr Thiophene Synthesis from Hexane-2,5-dione (P)',
    prompt:
      'When intermediate P (hexane-2,5-dione, from Q122) is heated with H₂S (Δ), which heteroaromatic product forms?',
    promptVisualKey: 'c2-u3-q124-prompt',
    solutionVisualKey: 'c2-u3-q124-sol',
    options: [
      {
        letter: 'A',
        label: '2,5-Dimethyl-1,3-dithiolane',
        sublabel: 'Geminal dithioacetal',
        visualKey: 'c2-u3-q124-opt-a',
      },
      {
        letter: 'B',
        label: '2,5-Dimethyltetrahydrothiophene',
        sublabel: 'Saturated ring',
        visualKey: 'c2-u3-q124-opt-b',
      },
      {
        letter: 'C',
        label: '2,5-Dimethylthiophene',
        sublabel: '6π aromatic sulfur heterocycle',
        visualKey: 'c2-u3-q124-opt-c',
      },
      {
        letter: 'D',
        label: 'Hexane-2,5-dithione',
        sublabel: 'Open-chain thioketone',
        visualKey: 'c2-u3-q124-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'H₂S supplies sulfur to bridge C2 and C5 of the 1,4-diketone just as NH₃ forms pyrrole and P₂O₅ forms furan.',
    verdict:
      'Heating hexane-2,5-dione with H₂S executes the sulfur Paal–Knorr condensation, eliminating two molecules of water to give aromatic 2,5-dimethylthiophene.',
    solutionSteps: [
      'Nucleophilic addition of H₂S to one ketone forms a hemithioketal/thiocarbonyl enol intermediate.',
      'The remaining —SH group attacks the second carbonyl carbon 4 bonds away to close a 5-membered sulfur ring.',
      'Double dehydration (−2 H₂O) locks in the resonance-stabilized 6π aromatic 2,5-dimethylthiophene.',
    ],
    trapNote:
      'Notice the symmetry of Q122–Q124: the exact same 1,4-diketone P converts into 2,5-dimethylpyrrole (with (NH₄)₂CO₃), 2,5-dimethylfuran (conc. H₂SO₄/P₂O₅), or 2,5-dimethylthiophene (H₂S, Δ).',
  },
  {
    id: 'c2-q125-indene-isoquinoline',
    pdfNumber: 'Q125',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Indene Reductive Ozonolysis Followed by Ammonia Cyclization',
    prompt:
      '1H-Indene is treated sequentially with (1) O₃ / Zn and (2) NH₃. Which bicyclic heteroaromatic compound is produced?',
    promptVisualKey: 'c2-u3-q125-prompt',
    solutionVisualKey: 'c2-u3-q125-sol',
    options: [
      {
        letter: 'A',
        label: 'Isoquinoline (benzene fused to a 6-ring with N at position 2)',
        sublabel: '1,5-Dialdehyde + NH₃ → 6,6-fused ring',
        visualKey: 'c2-u3-q125-opt-a',
      },
      {
        letter: 'B',
        label: '1H-Indole (benzene fused to a 5-ring pyrrole)',
        sublabel: '6,5-fused ring',
        visualKey: 'c2-u3-q125-opt-b',
      },
      {
        letter: 'C',
        label: 'Quinoline (N directly attached to the benzene junction)',
        sublabel: 'Position-1 N isomer',
        visualKey: 'c2-u3-q125-opt-c',
      },
      {
        letter: 'D',
        label: 'Isoindole (5-ring with N opposite the benzene junction)',
        sublabel: '1,4-dialdehyde product',
        visualKey: 'c2-u3-q125-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count every carbon after O₃ / Zn cleaves the cyclopentene double bond of indene: one —CHO sits on the benzene ring and one —CH₂—CHO chain hangs ortho to it (5 carbons total between and including the two —CHO carbons!).',
    verdict:
      'Reductive ozonolysis opens indene into o-(2-oxoethyl)benzaldehyde (a 5-carbon 1,5-dialdehyde), which condenses with NH₃ to close a 6-membered nitrogen ring at the β-position—yielding Isoquinoline.',
    solutionSteps: [
      'O₃ / Zn cleaves the C=C bond of indene without touching the aromatic benzene ring, producing o-C₆H₄(CHO)(CH₂—CHO).',
      'Counting along the ortho chain gives 5 carbons: O=C1—C_ar—C_ar—C4H₂—C5(=O)H.',
      'Inserting 1 nitrogen atom from NH₃ bridges C1 and C5, closing a 6-membered pyridine ring where N is separated from the ring junction by one CH (position 2) → Isoquinoline.',
    ],
    trapNote:
      'Do not confuse Isoquinoline (N at position 2, from symmetrical CH₂—CHO + CHO cyclization) with Quinoline (N bonded directly to C_aryl) or 1H-Indole (which only keeps 2 non-benzene carbons).',
  },
  {
    id: 'c2-q126-tetramethyldiene-pyrazole',
    pdfNumber: 'Q126',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Tetramethylcyclohexa-1,4-diene → 1,3-Diketone → Pyrazole',
    prompt:
      '2,3,5,6-Tetramethylcyclohexa-1,4-diene reacts with (1) O₃ / Zn and then (2) NH₂—NH₂. Which heterocyclic ring is isolated?',
    promptVisualKey: 'c2-u3-q126-prompt',
    solutionVisualKey: 'c2-u3-q126-sol',
    options: [
      {
        letter: 'A',
        label: '3,6-Dimethylpyridazine (6-ring with two nitrogens)',
        sublabel: 'From 1,4-diketone',
        visualKey: 'c2-u3-q126-opt-a',
      },
      {
        letter: 'B',
        label: '2,5-Dimethyl-1H-pyrrole',
        sublabel: '1 nitrogen only',
        visualKey: 'c2-u3-q126-opt-b',
      },
      {
        letter: 'C',
        label: '3,5-Dimethyl-1H-pyrazole (5-ring with two adjacent nitrogens)',
        sublabel: 'From pentane-2,4-dione + N₂H₄',
        visualKey: 'c2-u3-q126-opt-c',
      },
      {
        letter: 'D',
        label: 'Pentane-2,4-dione bis-hydrazone (acyclic)',
        sublabel: 'No ring closure',
        visualKey: 'c2-u3-q126-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Cleaving BOTH vertical C=C bonds of 2,3,5,6-tetramethylcyclohexa-1,4-diene gives two molecules of pentane-2,4-dione (1,3-diketone), and hydrazine contributes TWO nitrogens to the ring.',
    verdict:
      'Ozonolysis yields 2 equivalents of pentane-2,4-dione (acetylacetone, a 3-carbon 1,3-diketone bridge), which condenses with both nitrogens of NH₂—NH₂ to close the 5-membered aromatic 3,5-dimethyl-1H-pyrazole.',
    solutionSteps: [
      'O₃ / Zn breaks both C2=C3 and C5=C6 double bonds across the 1,4-cyclohexadiene ring, producing 2 mol of CH₃—CO—CH₂—CO—CH₃ (pentane-2,4-dione).',
      'Counting the carbonyl framework gives 3 chain carbons (C2–C3–C4) available for cyclization.',
      'Both nitrogens of hydrazine (H₂N—NH₂) condense onto C2 and C4 with tautomerization (−2 H₂O), constructing the 5-membered 6π aromatic 3,5-dimethyl-1H-pyrazole.',
    ],
    trapNote:
      'Hydrazine always contributes 2 ring atoms: with a 1,3-diketone (3C + 2N) it closes a 5-ring pyrazole; with a 1,4-diketone (4C + 2N) it closes a 6-ring pyridazine.',
  },
  {
    id: 'c2-q127-phthalaldehyde-phthalazine',
    pdfNumber: 'Q127',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Phthalaldehyde Condensation with Hydrazine (NH₂—NH₂)',
    prompt:
      'Benzene-1,2-dicarbaldehyde (o-phthalaldehyde) reacts smoothly with 1 equivalent of hydrazine (NH₂—NH₂). What aromatic product is formed?',
    promptVisualKey: 'c2-u3-q127-prompt',
    solutionVisualKey: 'c2-u3-q127-sol',
    options: [
      {
        letter: 'A',
        label: 'Phthalazine (fused 6,6-bicyclic ring with N=N / C=N–N=C)',
        sublabel: '4C (1,4-dialdehyde) + 2N = 6-ring',
        visualKey: 'c2-u3-q127-opt-a',
      },
      {
        letter: 'B',
        label: '1-Aminophthalimide (5-membered lactam)',
        sublabel: 'Requires carboxylate oxidation',
        visualKey: 'c2-u3-q127-opt-b',
      },
      {
        letter: 'C',
        label: '1H-Indazole (5-ring fused to benzene)',
        sublabel: 'Requires 1,3-dicarbonyl spacing',
        visualKey: 'c2-u3-q127-opt-c',
      },
      {
        letter: 'D',
        label: 'Isoquinoline (1 nitrogen 6-ring)',
        sublabel: 'Requires 1,5-dialdehyde + NH₃',
        visualKey: 'c2-u3-q127-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the four carbons along O=CH—C_ar=C_ar—CH=O plus the two nitrogens of NH₂—NH₂: 4 + 2 = 6-membered ring.',
    verdict:
      'Both terminal —NH₂ groups of hydrazine condense with the two adjacent —CHO groups of o-phthalaldehyde (−2 H₂O) to give the 10π aromatic 6,6-bicyclic heterocycle Phthalazine.',
    solutionSteps: [
      'o-Phthalaldehyde holds two aldehyde carbons spaced 1,4 across the ortho benzene bond (4 carbon atoms along the ring-forming span).',
      'Hydrazine supplies 2 linked nitrogen atoms, creating a 4C + 2N = 6-membered pyridazine ring fused to benzene.',
      'Dual dehydration (−2 H₂O) directly generates aromatic Phthalazine.',
    ],
    trapNote:
      'Keep Q126 and Q127 paired mentally: hydrazine + 1,3-dicarbonyl → 5-ring (pyrazole); hydrazine + 1,4-dicarbonyl → 6-ring (pyridazine / phthalazine).',
  },
  {
    id: 'c2-q128-n-phenylpyrrole-synth',
    pdfNumber: 'Q128',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Paal–Knorr Retrosynthesis of 1-Phenyl-1H-pyrrole (P + Q)',
    prompt:
      'Reactants P + Q condense directly (−2 H₂O) to yield 1-phenyl-1H-pyrrole (N-phenylpyrrole). Which pair corresponds to P and Q?',
    promptVisualKey: 'c2-u3-q128-prompt',
    solutionVisualKey: 'c2-u3-q128-sol',
    options: [
      {
        letter: 'A',
        label: 'P = Aniline (Ph—NH₂) and Q = Butane-1,4-dial (OHC—CH₂—CH₂—CHO)',
        sublabel: '1° aromatic amine + 1,4-dialdehyde',
      },
      {
        letter: 'B',
        label: 'P = Aniline (Ph—NH₂) and Q = Hexane-2,5-dione',
        sublabel: 'Gives 2,5-dimethyl-1-phenylpyrrole',
      },
      {
        letter: 'C',
        label: 'P = Benzene and Q = 1H-Pyrrole',
        sublabel: 'Unreactive aromatic C–H / N–H',
      },
      {
        letter: 'D',
        label: 'P = Phenylhydrazine (PhNHNH₂) and Q = Pentane-2,4-dione',
        sublabel: 'Gives 1-phenyl-3,5-dimethylpyrazole',
      },
    ],
    correctLetters: ['A'],
    hint: 'Disconnecting the two C—N bonds of N-phenylpyrrole leaves Ph—NH₂ on the left and an unsubstituted 4-carbon 1,4-dialdehyde on the right.',
    verdict:
      'Succinaldehyde (butane-1,4-dial, OHC—CH₂—CH₂—CHO) condenses with aniline (Ph—NH₂) via Paal–Knorr ring closure to furnish unsubstituted-ring 1-phenyl-1H-pyrrole.',
    solutionSteps: [
      'Notice the pyrrole ring carries hydrogen (no methyl substituents) at C2 and C5, meaning the 1,4-dicarbonyl must be a dialdehyde rather than a diketone.',
      'Counting 4 ring carbons gives butane-1,4-dial (succinaldehyde: OHC—CH₂—CH₂—CHO).',
      'The N-phenyl group originates directly from aniline (Ph—NH₂) as the primary amine component.',
    ],
    trapNote:
      'Check C2/C5 carefully: hexane-2,5-dione leaves methyls at C2 and C5, whereas unsubstituted N-phenylpyrrole requires butane-1,4-dial.',
  },
  {
    id: 'c2-q129-pyrrole-amine-trap',
    pdfNumber: 'Q129',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Amine Component Check: N-Phenylpyrrole vs 1H-Pyrrole',
    prompt:
      'If butane-1,4-dial (OHC—CH₂—CH₂—CHO) reacts with NH₃ instead of Ph—NH₂, why does that reagent fail to match the target 1-phenyl-1H-pyrrole (requiring P = PhNH₂ instead)?',
    promptVisualKey: 'c2-u3-q129-prompt',
    solutionVisualKey: 'c2-u3-q129-sol',
    options: [
      {
        letter: 'A',
        label: 'NH₃ gives unsubstituted 1H-pyrrole (N—H); you must use P = Ph—NH₂ + Q = OHC(CH₂)₂CHO for N-phenylpyrrole',
        sublabel: 'Amine R group stays on pyrrole nitrogen',
      },
      {
        letter: 'B',
        label: 'NH₃ opens butane-1,4-dial into a 6-membered pyridine ring',
        sublabel: 'Incorrect ring size',
      },
      {
        letter: 'C',
        label: 'Butane-1,4-dial does not react with NH₃; only aromatic amines condense',
        sublabel: 'Aliphatic amines/NH₃ react readily',
      },
      {
        letter: 'D',
        label: 'NH₃ selectively forms 2-phenyl-1H-pyrrole via rearrangement',
        sublabel: 'No phenyl group present in NH₃',
      },
    ],
    correctLetters: ['A'],
    hint: 'In Paal–Knorr pyrrole synthesis R—NH₂ → N—R pyrrole, the nitrogen substituent in the product comes directly from the amine reagent.',
    verdict:
      'NH₃ yields parent 1H-pyrrole (N—H); synthesizing 1-phenyl-1H-pyrrole strictly requires replacing NH₃ with aniline (P = PhNH₂) + butane-1,4-dial (Q).',
    solutionSteps: [
      'Paal–Knorr cyclization incorporates the exact N—R bond of R—NH₂ into the aromatic pyrrole nitrogen.',
      'Treating butane-1,4-dial with NH₃ produces unsubstituted 1H-pyrrole (lacking the N-phenyl ring).',
      'To install N—Ph in one step as shown in the lecture comparison, P must be PhNH₂ and Q must be OHC—CH₂—CH₂—CHO.',
    ],
    trapNote:
      'Never expect NH₃ on the arrow when the product is N-phenylpyrrole—check the N-substituent first during Paal–Knorr retrosynthesis.',
  },
  {
    id: 'c2-q130-dimethylpyrrole-retro',
    pdfNumber: 'Q130',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Retrosynthesis of 2,4-Dimethyl-1H-pyrrole from a Single Dicarbonyl',
    prompt:
      'Which 1,4-dicarbonyl compound reacts with NH₃ to furnish 2,4-dimethyl-1H-pyrrole cleanly?',
    promptVisualKey: 'c2-u3-q130-prompt',
    solutionVisualKey: 'c2-u3-q130-sol',
    options: [
      {
        letter: 'A',
        label: 'Hexane-2,5-dione (CH₃COCH₂CH₂COCH₃)',
        sublabel: 'Symmetrical 1,4-diketone',
        visualKey: 'c2-u3-q130-opt-a',
      },
      {
        letter: 'B',
        label: '2-Methyl-4-oxopentanal (OHC—CH(CH₃)—CH₂—CO—CH₃)',
        sublabel: 'Methyl at C2 (β) + ketone methyl (α)',
        visualKey: 'c2-u3-q130-opt-b',
      },
      {
        letter: 'C',
        label: '3-Methyl-4-oxopentanal (OHC—CH₂—CH(CH₃)—CO—CH₃)',
        sublabel: 'Gives 2,3-dimethyl-1H-pyrrole',
        visualKey: 'c2-u3-q130-opt-c',
      },
      {
        letter: 'D',
        label: '2,3-Dimethylbutane-1,4-dial',
        sublabel: 'Gives 3,4-dimethyl-1H-pyrrole',
        visualKey: 'c2-u3-q130-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Map N → C5(no Me) — C4(Me) — C3(no Me) — C2(Me) back to a 1,4-dicarbonyl: C5 was —CHO, C4 was —CH(Me)—, C3 was —CH₂—, and C2 was —C(=O)Me.',
    verdict:
      'Because 2,4-dimethyl-1H-pyrrole has one α-methyl (C2) and one β-methyl (C4) separated by a CH (C3), disconnecting C—N yields unsymmetrical 2-methyl-4-oxopentanal.',
    solutionSteps: [
      'Trace the 4-carbon pyrrole backbone counterclockwise from N: C2(=C—CH₃)—C3(=CH)—C4(=C—CH₃)—C5(=CH).',
      'Restore C=O at the two α-positions (C2 and C5) and hydrogenate the two double bonds back to sp³ CH₂/CH: C5 becomes —CHO, C4 becomes —CH(CH₃)—, C3 becomes —CH₂—, and C2 becomes —C(=O)—CH₃.',
      'This gives OHC—CH(CH₃)—CH₂—CO—CH₃ (2-methyl-4-oxopentanal), whose Paal–Knorr condensation with NH₃ yields 2,4-dimethyl-1H-pyrrole.',
    ],
    trapNote:
      'Look closely at the β-position of the methyl! 3-Methyl-4-oxopentanal puts the two methyls adjacent (2,3-dimethylpyrrole), whereas 2-methyl-4-oxopentanal puts them at C2 and C4.',
  },
  {
    id: 'c2-q137-aminophenylacetaldehyde-indole',
    pdfNumber: 'Q137',
    topic: 'c2-paal-knorr',
    mode: 'single',
    title: 'Intramolecular Acid-Catalyzed Cyclization of o-Aminophenylacetaldehyde',
    prompt:
      'Treating 2-(2-aminophenyl)acetaldehyde with catalytic H⁺ triggers rapid intramolecular condensation. Identify the major aromatic product.',
    promptVisualKey: 'c2-u3-q137-prompt',
    solutionVisualKey: 'c2-u3-q137-sol',
    options: [
      {
        letter: 'A',
        label: '1H-Indole (10π benzo-fused 5-membered pyrrole)',
        sublabel: 'Intramolecular iminium → aromatization',
        visualKey: 'c2-u3-q137-opt-a',
      },
      {
        letter: 'B',
        label: 'Quinoline (6,6-bicyclic pyridine)',
        sublabel: 'Requires one more carbon',
        visualKey: 'c2-u3-q137-opt-b',
      },
      {
        letter: 'C',
        label: 'Isoquinoline (N at position 2)',
        sublabel: '6-membered N ring',
        visualKey: 'c2-u3-q137-opt-c',
      },
      {
        letter: 'D',
        label: '3H-Indol-3-ol (unrearranged carbinolamine)',
        sublabel: 'Fails to dehydrate',
        visualKey: 'c2-u3-q137-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the ring size formed when —NH₂ on the benzene ring attacks the ortho —CH₂—CHO carbonyl carbon: C_aryl—C_aryl—CH₂—CHO—NH = 5 atoms.',
    verdict:
      'Intramolecular attack of the aniline —NH₂ onto the tethered —CH₂—CHO aldehyde closes a 5-membered carbinolamine that spontaneously loses water under H⁺ to afford 10π aromatic 1H-Indole.',
    solutionSteps: [
      'Protonation of —CHO by H⁺ activates the terminal aldehyde carbon for intramolecular attack by the ortho —NH₂ group.',
      'Counting around the new ring (N — C_ar — C_ar — CH₂ — CH) gives a strain-free 5-membered cyclic hemiaminal.',
      'Acid-catalyzed dehydration (−H₂O) shifts the C=C bond inside the 5-ring, driven strongly by forming 10π aromatic 1H-Indole.',
    ],
    trapNote:
      'Count the chain carbons carefully—an ortho —CH₂—CHO chain delivers 2 carbons into the new ring (+2 aryl carbons + N = 5-membered Indole, not 6-membered Quinoline).',
  },

  // ── LESSON 3.3: Enamines, Stork Alkylation, Strecker & Amino Acids (7 Qs) ──
  {
    id: 'c2-q131-butanone-enamine',
    pdfNumber: 'Q131',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Enamine Formation from Butan-2-one + Dimethylamine (Me₂NH)',
    prompt:
      'Butan-2-one reacts with dimethylamine (Me₂NH) at pH 4.5–6.0 via nucleophilic addition and acid-catalyzed dehydration. Identify the neutral product.',
    promptVisualKey: 'c2-u3-q131-prompt',
    solutionVisualKey: 'c2-u3-q131-sol',
    options: [
      {
        letter: 'A',
        label: 'N,N-Dimethylbut-2-en-2-amine (enamine: CH₃—C(NMe₂)=CH—CH₃)',
        sublabel: '2° amine cannot lose N—H; eliminates α-H',
        visualKey: 'c2-u3-q131-opt-a',
      },
      {
        letter: 'B',
        label: 'Butan-2-ylidene-dimethylammonium hydroxide (stable imine)',
        sublabel: 'No neutral imine possible for 2° amine',
        visualKey: 'c2-u3-q131-opt-b',
      },
      {
        letter: 'C',
        label: '2-(Dimethylamino)butan-2-ol (carbinolamine final product)',
        sublabel: 'Stops prior to −H₂O',
        visualKey: 'c2-u3-q131-opt-c',
      },
      {
        letter: 'D',
        label: 'But-2-ene + NHMe₂ (complete deamination)',
        sublabel: 'C—N bond cleaves',
        visualKey: 'c2-u3-q131-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Once Me₂NH displaces water to give the iminium ion [CH₃—C(=N⁺Me₂)—CH₂CH₃], nitrogen carries zero protons—so where must the acid-base step remove H⁺?',
    verdict:
      'Because the iminium nitrogen of a 2° amine bears no N—H proton, deprotonation takes an α-C—H from C3 to form the conjugated more-substituted enamine CH₃—C(NMe₂)=CH—CH₃.',
    solutionSteps: [
      'Nucleophilic attack of Me₂NH at pH 4.5–6.0 builds the tetrahedral carbinolamine CH₃—C(OH)(NMe₂)—CH₂CH₃.',
      'Protonation of —OH and elimination of H₂O gives the iminium ion CH₃—C(=N⁺Me₂)—CH₂CH₃.',
      'Since N⁺Me₂ lacks an N—H bond, loss of an α-proton from C3 yields the thermodynamic enamine CH₃—C(NMe₂)=CH—CH₃.',
    ],
    trapNote:
      'Primary amines form C=N—R imines by losing N—H; secondary amines MUST form enamines C=C—NR₂ because no N—H exists on the iminium intermediate.',
  },
  {
    id: 'c2-q132-methylhydrazine-kinetic',
    pdfNumber: 'Q132',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Acetaldehyde + Methylhydrazine (Me—NH—NH₂) Nucleophilic Regioselectivity',
    prompt:
      'When acetaldehyde (CH₃—CHO) reacts with methylhydrazine (Me—NH—NH₂) under kinetic +I control at the more electron-rich nitrogen, which intermediate and vinyl-hydrazine product result?',
    promptVisualKey: 'c2-u3-q132-prompt',
    solutionVisualKey: 'c2-u3-q132-sol',
    options: [
      {
        letter: 'A',
        label: 'Attack via Me—NH— (+I activated) → CH₃CH(OH)—N(Me)NH₂ → CH₂=CH—N(Me)—NH₂',
        sublabel: '2°-like N forces β-elimination',
      },
      {
        letter: 'B',
        label: 'CH₃CH(OH)—NH—NHMe → CH₃—CH=N⁺(H)—CH₃ (cleaves N–N bond)',
        sublabel: 'Hydrazine bond ruptures',
      },
      {
        letter: 'C',
        label: 'CH₃—CH(NH₂)—NHMe (reductive amination without loss of H₂O)',
        sublabel: 'Requires H₂/Ni',
      },
      {
        letter: 'D',
        label: 'Me—N=CH—CH₃ + NH₃ (transamination)',
        sublabel: 'Extrudes ammonia',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare the electron density of the two nitrogens in CH₃→NH—NH₂: the +I methyl group boosts electron density on the internal NH, leaving the carbinolamine with a disubstituted N(Me)(NH₂) center.',
    verdict:
      'Inductive electron donation (+I) makes the Me—NH— nitrogen more nucleophilic; addition gives CH₃—CH(OH)—N(Me)—NH₂, which dehydrates by α-C—H elimination (just like an enamine) to yield CH₂=CH—N(Me)—NH₂.',
    solutionSteps: [
      'The +I methyl group pushes electron density onto the substituted internal nitrogen (Me→NH—NH₂), making it kinetically more nucleophilic in this comparison.',
      'Attack on CH₃—CHO produces the carbinolamine intermediate CH₃—CH(OH)—N(Me)—NH₂.',
      'Dehydration across C—C eliminates —OH and an α-proton from CH₃— to form the conjugated ene-hydrazine CH₂=CH—N(Me)—NH₂.',
    ],
    trapNote:
      'Look carefully at the product formula in your notes: when the internal N(Me) reacts instead of terminal —NH₂, N carries NO remaining H in the iminium ion CH₃—CH=N⁺(Me)NH₂, so elimination proceeds to the C=C ene-hydrazine.',
  },
  {
    id: 'c2-q133-stork-enamine-alkylation',
    pdfNumber: 'Q133',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Stork Enamine Synthesis: Cyclohexanone → P → Q',
    prompt:
      'Cyclohexanone condenses with pyrrolidine (5-ring 2° amine) to yield enamine P. Treating P with (1) CH₃—I followed by (2) H₂O / H⁺ gives ketone Q. Identify P and Q.',
    promptVisualKey: 'c2-u3-q133-prompt',
    solutionVisualKey: 'c2-u3-q133-sol',
    options: [
      {
        letter: 'A',
        label: 'P = 1-(Cyclohex-1-en-1-yl)pyrrolidine; Q = 2-Methylcyclohexan-1-one',
        sublabel: 'C2-alkylation via enamine β-carbon',
        visualKey: 'c2-u3-q133-opt-a',
      },
      {
        letter: 'B',
        label: 'P = Cyclohexylidenepyrrolidinium hydroxide; Q = Cyclohexanecarbaldehyde',
        sublabel: 'Ring contraction',
        visualKey: 'c2-u3-q133-opt-b',
      },
      {
        letter: 'C',
        label: 'P = 1-(Cyclohex-1-en-1-yl)pyrrolidine; Q = 3-Methylcyclohexan-1-one',
        sublabel: 'Meta-methylation',
        visualKey: 'c2-u3-q133-opt-c',
      },
      {
        letter: 'D',
        label: 'P = Cyclohexylamine; Q = N-Methylcyclohexanone imine',
        sublabel: 'N-alkylation only',
        visualKey: 'c2-u3-q133-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In an enamine, resonance delocalizes the nitrogen lone pair onto the β-alkene carbon (C2), making C2 nucleophilic toward CH₃—I before hydrolysis restores C=O.',
    verdict:
      'Pyrrolidine converts cyclohexanone into 1-(cyclohex-1-en-1-yl)pyrrolidine (P); Sₙ2 attack of C2 on CH₃—I builds a 2-methyl iminium salt that hydrolyzes with H₂O / H⁺ to clean mono-α-alkylated 2-methylcyclohexanone (Q).',
    solutionSteps: [
      'Cyclohexanone + pyrrolidine (mild H⁺, −H₂O) forms the nucleophilic enamine 1-(cyclohex-1-en-1-yl)pyrrolidine (P).',
      'Delocalization of N lone pair into C1=C2 activates C2 (δ⁻) to displace I⁻ from CH₃—I, generating the α-methyl iminium iodide.',
      'Aqueous acid workup (H₂O / H⁺) hydrolyzes the C=N⁺ iminium group back to a carbonyl, isolating 2-methylcyclohexan-1-one (Q).',
    ],
    trapNote:
      'Unlike NaOH / CH₃I (which causes polyalkylation), Stork enamine alkylation stops cleanly after ONE methyl attaches at C2 because the iminium intermediate cannot easily form a second enamine.',
  },
  {
    id: 'c2-q134-butanone-strecker-nitrile',
    pdfNumber: 'Q134',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Butan-2-one α-Aminonitrile Formation (Strecker Step 1)',
    prompt:
      'Butan-2-one is treated with NH₄Cl and KCN. What organic product forms via the transient imine intermediate?',
    promptVisualKey: 'c2-u3-q134-prompt',
    solutionVisualKey: 'c2-u3-q134-sol',
    options: [
      {
        letter: 'A',
        label: '2-Hydroxy-2-methylbutanenitrile (cyanohydrin)',
        sublabel: 'KCN only without NH₄⁺ / NH₃',
        visualKey: 'c2-u3-q134-opt-a',
      },
      {
        letter: 'B',
        label: '2-Amino-2-methylbutanenitrile (α-aminonitrile)',
        sublabel: 'NH₃ → imine, then CN⁻ attack',
        visualKey: 'c2-u3-q134-opt-b',
      },
      {
        letter: 'C',
        label: '2-Chloro-2-methylbutanamide',
        sublabel: 'Cl⁻ nucleophile',
        visualKey: 'c2-u3-q134-opt-c',
      },
      {
        letter: 'D',
        label: '2-Amino-2-methylbutanoic acid directly without H₃O⁺',
        sublabel: 'Nitrile stays unhydrolyzed here',
        visualKey: 'c2-u3-q134-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'NH₄Cl + KCN equilibrate to provide both NH₃ (converting C=O → C=NH imine) and CN⁻ (which attacks the protonated iminium carbon).',
    verdict:
      'NH₄Cl and KCN generate NH₃ and HCN/CN⁻ in equilibrium, converting butan-2-one into imine CH₃—C(=NH)—CH₂CH₃ followed by CN⁻ addition to give 2-amino-2-methylbutanenitrile.',
    solutionSteps: [
      'Equilibrium between NH₄Cl and KCN generates free NH₃ + KCl + HCN/CN⁻.',
      'NH₃ condenses with butan-2-one under mild acidity to form the intermediate ketimine CH₃—C(=NH)—CH₂CH₃.',
      'Nucleophilic addition of CN⁻ onto the protonated iminium ion yields the Strecker α-aminonitrile CH₃—C(NH₂)(CN)—CH₂CH₃.',
    ],
    trapNote:
      'Do not stop at the cyanohydrin (—OH + —CN) when NH₄Cl is present, and do not hydrolyze —CN to —COOH until a separate H₃O⁺ step is added.',
  },
  {
    id: 'c2-q135-pyruvic-alanine',
    pdfNumber: 'Q135',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Reductive Amination of Pyruvic Acid with 2 eq. NH₃ & H₂ / Ni',
    prompt:
      'Pyruvic acid (CH₃—CO—COOH) is treated sequentially with (1) NH₃ (2 equivalents) and (2) H₂ / Ni. Identify the product and the reason 2 equivalents of NH₃ are needed.',
    promptVisualKey: 'c2-u3-q135-prompt',
    solutionVisualKey: 'c2-u3-q135-sol',
    options: [
      {
        letter: 'A',
        label: 'Lactic acid (CH₃CH(OH)COOH); NH₃ acts only as a basic catalyst',
        sublabel: 'Simple ketone hydrogenation',
      },
      {
        letter: 'B',
        label: 'Alanine (CH₃CH(NH₂)COOH); 1 eq neutralizes —COOH and 1 eq builds the imine C=NH',
        sublabel: 'Reductive amination → α-amino acid',
      },
      {
        letter: 'C',
        label: 'Alaninamide (CH₃CH(NH₂)CONH₂); both C=O and —COOH are ammonolyzed',
        sublabel: 'Room-temp NH₃ cannot turn —COO⁻ into amide',
      },
      {
        letter: 'D',
        label: '2-Aminopropane (isopropylamine) after complete decarboxylation',
        sublabel: '—COOH survives mild reductive amination',
      },
    ],
    correctLetters: ['B'],
    hint: 'Before NH₃ can attack the ketone C=O, the much faster acid–base reaction with —COOH consumes the first equivalent to make ammonium pyruvate.',
    verdict:
      '1 equivalent of NH₃ neutralizes —COOH (to —COO⁻ NH₄⁺), the 2nd converts the ketone into CH₃—C(=NH)—COOH/COO⁻, and H₂ / Ni reduces C=NH selectively to give Alanine (CH₃—CH(NH₂)—COOH).',
    solutionSteps: [
      'Eq 1 of NH₃ performs an instant acid–base proton transfer with pyruvic acid’s —COOH group, forming CH₃—CO—COO⁻ NH₄⁺.',
      'Eq 2 of NH₃ condenses with the ketone carbonyl (−H₂O) to yield the α-imino acid intermediate CH₃—C(=NH)—COOH (as salt).',
      'Catalytic hydrogenation (H₂ / Ni) saturates the C=N imine bond while leaving the carboxylic acid intact, affording Alanine.',
    ],
    trapNote:
      'Remember why the slide specifically highlights (2 eq.): if only 1 eq. NH₃ were added to pyruvic acid, the acid–base quench would consume it and leave the ketone unreacted.',
  },
  {
    id: 'c2-q136-ketoglutaric-glutamic',
    pdfNumber: 'Q136',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Reductive Amination of α-Ketoglutaric Acid → Glutamic Acid',
    prompt:
      'When α-ketoglutaric acid (HOOC—CH₂—CH₂—CO—COOH) undergoes (1) excess NH₃ followed by (2) H₂ / Ni, which naturally occurring α-amino acid is formed?',
    promptVisualKey: 'c2-u3-q136-prompt',
    solutionVisualKey: 'c2-u3-q136-sol',
    options: [
      {
        letter: 'A',
        label: 'Glutamic acid (HOOC—CH₂—CH₂—CH(NH₂)—COOH)',
        sublabel: '5-carbon aminodicarboxylic acid',
        visualKey: 'c2-u3-q136-opt-a',
      },
      {
        letter: 'B',
        label: 'Aspartic acid (HOOC—CH₂—CH(NH₂)—COOH)',
        sublabel: '4-carbon aminodicarboxylic acid',
        visualKey: 'c2-u3-q136-opt-b',
      },
      {
        letter: 'C',
        label: 'Glutamine (H₂NOC—CH₂—CH₂—CH(NH₂)—COOH)',
        sublabel: 'Requires high-T amide dehydration',
        visualKey: 'c2-u3-q136-opt-c',
      },
      {
        letter: 'D',
        label: 'γ-Aminobutyric acid (GABA, via decarboxylation)',
        sublabel: '4-carbon monocarboxylic acid',
        visualKey: 'c2-u3-q136-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Keep the 5-carbon chain intact: NH₃ converts only the C2 α-ketone into C=NH, and H₂ / Ni reduces C=NH to —CH(NH₂)— without disturbing either —COOH.',
    verdict:
      'Ammonia converts the α-ketone of α-ketoglutaric acid into imine HOOC—(CH₂)₂—C(=NH)—COOH, and H₂ / Ni reduces C=NH directly into 5-carbon Glutamic acid.',
    solutionSteps: [
      'Excess NH₃ neutralizes both carboxylic acid groups and condenses at the single ketone carbonyl (C2) to form the α-imino dicarboxylic intermediate.',
      'Hydrogenation over Ni reduces the reactive C=NH π bond to —CH(NH₂)— while leaving both carboxylate groups completely untouched.',
      'Acidic/neutral isolation yields 2-aminopentanedioic acid — Glutamic acid.',
    ],
    trapNote:
      'Count the total carbons carefully: α-ketoglutaric acid has 5 carbons (C1–C5), matching Glutamic acid (not 4-carbon Aspartic acid or decarboxylated GABA).',
  },
  {
    id: 'c2-q138-ethanal-strecker-alanine',
    pdfNumber: 'Q138',
    topic: 'c2-enamine-strecker',
    mode: 'single',
    title: 'Complete Strecker Synthesis from Acetaldehyde (CH₃CHO → P → Q)',
    prompt:
      'Acetaldehyde (CH₃—CHO) reacts with NH₄Cl / KCN to yield intermediate P, which upon acidic hydrolysis (H₃O⁺) affords Q. Identify P and Q.',
    promptVisualKey: 'c2-u3-q138-prompt',
    solutionVisualKey: 'c2-u3-q138-sol',
    options: [
      {
        letter: 'A',
        label: 'P = CH₃CH(NH₂)CN (2-aminopropanenitrile); Q = CH₃CH(NH₂)COOH (Alanine)',
        sublabel: 'Complete 2-step Strecker synthesis',
      },
      {
        letter: 'B',
        label: 'P = CH₃CH(OH)CN (lactonitrile); Q = CH₃CH(OH)COOH (Lactic acid)',
        sublabel: 'Misses NH₄⁺ / NH₃ role',
      },
      {
        letter: 'C',
        label: 'P = CH₃CH₂NH₂ (ethylamine); Q = CH₃CH₂NH₃⁺ Cl⁻',
        sublabel: 'No cyanide carbon added',
      },
      {
        letter: 'D',
        label: 'P = CH₃CH(CN)₂; Q = Methylmalonic acid',
        sublabel: 'Dinitrile pathway',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1 forms the imine CH₃CH=NH followed by CN⁻ addition (P); Step 2 hydrolyzes —C≡N completely under H₃O⁺ to —COOH (Q).',
    verdict:
      'Strecker condensation converts acetaldehyde into 2-aminopropanenitrile (P), and complete acidic nitrile hydrolysis transforms —CN into —COOH to produce racemic Alanine (Q).',
    solutionSteps: [
      'NH₄Cl / KCN supplies NH₃ to form CH₃—CH=NH and CN⁻ to attack the iminium carbon → P = CH₃—CH(NH₂)—CN.',
      'Boiling P in aqueous acid (H₃O⁺) hydrolyzes the nitrile group sequentially through the amide into carboxylic acid —COOH.',
      'Proton equilibration leaves Q = CH₃—CH(NH₂)—COOH (Alanine, isolated after neutralization as zwitterion).',
    ],
    trapNote:
      'Notice the two routes to Alanine side by side: Q135 starts from 3-carbon pyruvic acid via reductive amination, whereas Q138 builds the 3rd carbon from 2-carbon CH₃CHO using KCN in Strecker synthesis.',
  },

  // ── LESSON 3.4: Phenylhydrazones, Osazones & Epimer Convergence (5 Qs) ─────
  {
    id: 'c2-q139-glycolaldehyde-1eq',
    pdfNumber: 'Q139',
    topic: 'c2-osazone',
    mode: 'single',
    title: 'Glycolaldehyde + 1 Equivalent of Phenylhydrazine (PhNHNH₂)',
    prompt:
      '2-Hydroxyethanal (HOCH₂—CHO, glycolaldehyde) is treated with ONLY 1 equivalent of phenylhydrazine (PhNHNH₂). Identify the product.',
    promptVisualKey: 'c2-u3-q139-prompt',
    solutionVisualKey: 'c2-u3-q139-sol',
    options: [
      {
        letter: 'A',
        label: 'HOCH₂—CH=N—NH—Ph (glycolaldehyde phenylhydrazone)',
        sublabel: 'Stops cleanly at monophenylhydrazone',
      },
      {
        letter: 'B',
        label: 'PhNH—N=CH—CH=N—NHPh (glyoxal osazone)',
        sublabel: 'Requires 3 equivalents PhNHNH₂',
      },
      {
        letter: 'C',
        label: 'PhNHNH—CH₂—CHO (Sₙ2 displacement of —OH)',
        sublabel: '1° alcohol inert to PhNHNH₂ Sₙ2',
      },
      {
        letter: 'D',
        label: 'OHC—CHO (glyoxal) + PhNH₂ + NH₃',
        sublabel: 'Needs Eq 1 & Eq 2 first',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the limiting reagent: with only 1 equivalent of PhNHNH₂, condensation with the much more electrophilic —CHO group consumes all the phenylhydrazine.',
    verdict:
      'With 1 equivalent of PhNHNH₂, reaction stops cleanly after simple C1 addition–elimination to give glycolaldehyde phenylhydrazone (HOCH₂—CH=N—NH—Ph).',
    solutionSteps: [
      'Nucleophilic attack of PhNHNH₂ at the aldehyde carbonyl followed by loss of H₂O forms HOCH₂—CH=N—NH—Ph.',
      'This single step consumes 100% of the 1 equivalent of PhNHNH₂ supplied.',
      'Without a 2nd and 3rd equivalent of PhNHNH₂, the adjacent —CH₂OH group cannot undergo oxidation–condensation to an osazone.',
    ],
    trapNote:
      'Always check the equivalence label below the arrow: 1 eq. PhNHNH₂ stops at the phenylhydrazone, whereas 3 eq. drives osazone formation (Q140).',
  },
  {
    id: 'c2-q140-glycolaldehyde-3eq',
    pdfNumber: 'Q140',
    topic: 'c2-osazone',
    mode: 'single',
    title: 'Glycolaldehyde + 3 Equivalents of PhNHNH₂ → Osazone Cascade',
    prompt:
      'When glycolaldehyde (HOCH₂—CHO) is warmed with 3 equivalents of PhNHNH₂, what major nitrogenous product (plus small-molecule byproducts) is formed?',
    promptVisualKey: 'c2-u3-q140-prompt',
    solutionVisualKey: 'c2-u3-q140-sol',
    options: [
      {
        letter: 'A',
        label: 'Glycolaldehyde monophenylhydrazone + 2 eq unreacted PhNHNH₂',
        sublabel: 'No C2 oxidation',
      },
      {
        letter: 'B',
        label: 'Glyoxal osazone (PhNH—N=CH—CH=N—NHPh) + PhNH₂ + NH₃',
        sublabel: 'C1=N & C2=N bis-hydrazone',
      },
      {
        letter: 'C',
        label: 'HOCH₂—CH(NHNHPh)₂ (geminal dihydrazino adduct)',
        sublabel: 'Simple addition without elimination',
      },
      {
        letter: 'D',
        label: '1-Phenyl-1H-pyrazole',
        sublabel: 'Only 2 carbons in backbone',
      },
    ],
    correctLetters: ['B'],
    hint: 'Eq 1 forms the C1 hydrazone, Eq 2 oxidizes C2 —CH₂OH into C2 —CHO (releasing PhNH₂ + NH₃), and Eq 3 condenses at C2.',
    verdict:
      'Three equivalents of PhNHNH₂ convert glycolaldehyde completely into glyoxal bis(phenylhydrazone) — an osazone — releasing 1 equivalent each of aniline (PhNH₂) and ammonia (NH₃).',
    solutionSteps: [
      'Eq 1 condenses with C1 —CHO to produce HOCH₂—CH=N—NHPh (−H₂O).',
      'Eq 2 acts as oxidant across C1–C2 tautomerization (via enehydrazine / imine intermediates), converting C2 —CH₂OH into —CHO while cleaving N—N of PhNHNH₂ into PhNH₂ + NH₃.',
      'Eq 3 condenses with the newly formed C2 aldehyde to yield PhNH—N=CH—CH=N—NHPh (osazone).',
    ],
    trapNote:
      'Note how aniline (PhNH₂) and NH₃ are formed as reduction byproducts of the second equivalent of PhNHNH₂—meaning osazone formation always requires 3 moles of PhNHNH₂ per mole of α-hydroxy carbonyl.',
  },
  {
    id: 'c2-q141-d-glucose-osazone',
    pdfNumber: 'Q141',
    topic: 'c2-osazone',
    mode: 'single',
    title: 'D-Glucose + 3 Equivalents of PhNHNH₂ → D-Glucosazone',
    prompt:
      'D-Glucose reacts with 3 equivalents of PhNHNH₂ to crystallize as yellow D-glucosazone. Why does oxidation–condensation stop strictly after C1 and C2 rather than traveling down C3–C5?',
    promptVisualKey: 'c2-u3-q141-prompt',
    solutionVisualKey: 'c2-u3-q141-sol',
    options: [
      {
        letter: 'A',
        label: 'A stable 6-membered intramolecular H-bonded chelate ring locks the C1,C2-osazone and shields C3–C5',
        sublabel: 'Only C1 and C2 react; C3–C6 unchanged',
      },
      {
        letter: 'B',
        label: 'C3–C5 —OH groups are secondary and inherently unreactive toward all oxidants',
        sublabel: 'Even stronger oxidants oxidize them',
      },
      {
        letter: 'C',
        label: 'Glucose hydrolyzes into two 3-carbon glyceraldehyde molecules after C2',
        sublabel: 'Carbon chain stays intact (6C)',
      },
      {
        letter: 'D',
        label: 'PhNHNH₂ protonates C3–C5 hydroxyls irreversibly',
        sublabel: 'Acidic chelation is the key',
      },
    ],
    correctLetters: ['A'],
    hint: 'Draw the cyclic 6-membered hydrogen-bonded structure connecting the C1=N—NHPh proton/nitrogen and C2=N—NHPh nitrogen.',
    verdict:
      'A planar, resonance-stabilized 6-membered intramolecular H-bonded chelate between the C1 and C2 hydrazone arms stabilizes the osazone crystal and halts further C3–C5 oxidation.',
    solutionSteps: [
      'C1 (—CHO) condenses with 1 eq PhNHNH₂, while C2 (—CHOH—) oxidizes and condenses using Eq 2 and Eq 3 to give C1(CH=NNHPh)—C2(=NNHPh)—.',
      'The resulting 1,2-bis(phenylhydrazone) folds into a tight 6-membered intramolecular H-bonded ring (chelate), dramatically lowering energy and precipitating out of solution.',
      'Stereocenters at C3 (OH left), C4 (OH right), and C5 (OH right), plus C6 (—CH₂OH), remain completely untouched.',
    ],
    trapNote:
      'Only C1 and C2 change hybridization in osazone formation—always verify that C3, C4, and C5 stay completely preserved in Fischer projections.',
  },
  {
    id: 'c2-q142-d-fructose-osazone',
    pdfNumber: 'Q142',
    topic: 'c2-osazone',
    mode: 'single',
    title: 'D-Fructose + 3 Equivalents of PhNHNH₂ Convergence',
    prompt:
      'D-Fructose (a 2-ketohexose) is warmed with 3 equivalents of PhNHNH₂. How does its osazone product compare with D-Glucosazone (from Q141)?',
    promptVisualKey: 'c2-u3-q142-prompt',
    solutionVisualKey: 'c2-u3-q142-sol',
    options: [
      {
        letter: 'A',
        label: 'C2 and C3 react to give a 2,3-osazone distinct from D-glucosazone',
        sublabel: 'Ketohexose reacts toward C3',
      },
      {
        letter: 'B',
        label: 'It forms the exact same D-glucosazone as Q141 because C1 —CH₂OH oxidizes and C3–C6 match D-Glucose',
        sublabel: '100% identical C1–C6 structure',
      },
      {
        letter: 'C',
        label: 'It gives only a monohydrazone because ketones lack an aldehyde —CHO',
        sublabel: '3 eq oxidizes primary C1 —CH₂OH',
      },
      {
        letter: 'D',
        label: 'It requires 4 equivalents of PhNHNH₂ since C2 is a ketone',
        sublabel: 'Same 3 eq stoichiometry',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare Fischer projections of D-Glucose and D-Fructose at C3, C4, C5, and C6—only C1 and C2 differ, and C1 —CH₂OH is less hindered than C3 for Eq 2 oxidation.',
    verdict:
      'D-Fructose reacts at C2 (C=O) and oxidizes the terminal C1 —CH₂OH with Eq 2 before Eq 3 traps C1 as CH=NNHPh—producing the exact same D-glucosazone as D-Glucose (Q141) because C3–C6 are identical.',
    solutionSteps: [
      'Eq 1 of PhNHNH₂ condenses at D-fructose’s C2 ketone to give the C2 phenylhydrazone.',
      'Eq 2 oxidizes the unhindered terminal C1 —CH₂OH to —CHO (releasing PhNH₂ + NH₃), and Eq 3 condenses at C1 to form the C1,C2-bis(phenylhydrazone).',
      'Because D-fructose shares the exact same stereochemical configuration as D-glucose at C3 (OH left), C4 (OH right), C5 (OH right), and C6 (CH₂OH), their osazones are identical.',
    ],
    trapNote:
      'Ketoses react with 3 eq PhNHNH₂ toward C1 (—CH₂OH), NOT toward C3—resulting in identical C1,C2-osazone convergence with matching aldohexoses.',
  },
  {
    id: 'c2-q143-d-mannose-osazone',
    pdfNumber: 'Q143',
    topic: 'c2-osazone',
    mode: 'single',
    title: 'D-Mannose (C2 Epimer) + 3 Equivalents of PhNHNH₂ Convergence',
    prompt:
      'When D-Mannose is treated with 3 equivalents of PhNHNH₂, how does the product compare with D-Glucose (Q141) and D-Fructose (Q142)?',
    promptVisualKey: 'c2-u3-q143-prompt',
    solutionVisualKey: 'c2-u3-q143-sol',
    options: [
      {
        letter: 'A',
        label: 'Identical osazone to both D-Glucose (Q141) and D-Fructose (Q142) because C2 chirality disappears',
        sublabel: 'C2 epimers converge upon sp² C2=N formation',
      },
      {
        letter: 'B',
        label: 'Diastereomeric mannosazone because C2 retains its inverted OH configuration',
        sublabel: 'C2 —OH is oxidized away',
      },
      {
        letter: 'C',
        label: 'Identical only to D-Galactose, not D-Glucose',
        sublabel: 'Galactose differs at C4',
      },
      {
        letter: 'D',
        label: 'Stops at monophenylhydrazone due to steric hindrance at C2',
        sublabel: 'Reacts readily with 3 eq PhNHNH₂',
      },
    ],
    correctLetters: ['A'],
    hint: 'What single stereocenter differs between D-Glucose and D-Mannose, and what happens to that carbon’s hybridization when the osazone forms?',
    verdict:
      'D-Mannose is the C2-epimer of D-Glucose; because osazone formation oxidizes C2 into an achiral sp² C=N—NHPh carbon while preserving identical C3–C6 stereocenters, D-Mannose gives the exact same osazone as Q141 and Q142.',
    solutionSteps: [
      'In Fischer projections, D-Mannose has C2-OH on the left (epimeric to D-Glucose’s C2-OH on the right), while C3 (left), C4 (right), and C5 (right) match D-Glucose.',
      'During osazone formation with 3 eq PhNHNH₂, C2 transforms from a chiral sp³ stereocenter into a planar sp² imine carbon (C2=N—NHPh).',
      'Since the sole distinguishing stereocenter (C2) is erased and C3–C6 are unchanged, D-Glucose, D-Fructose, and D-Mannose all produce the exact same D-glucosazone.',
    ],
    trapNote:
      'This triad (D-Glucose = D-Fructose = D-Mannose → same osazone) is a classic exam favorite—remember that C3/C4/C5 epimers like D-Galactose (C4 epimer) give a DIFFERENT osazone.',
  },
];
