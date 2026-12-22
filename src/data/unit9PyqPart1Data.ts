import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 9 Chapter-End Extra Practice — Part 1 (PYQ-1 to PYQ-30)
 * Alcohols, Phenols, and Ethers Archive Problems with anti-leak monochrome
 * prompts/options, shuffled-safe explanations, and conserved mechanistic color-coding.
 */
export const UNIT9_PYQ_Q1_TO_Q30: readonly McqQuestion[] = [
  /* ==================== PYQ-1: Benzyl phenyl ether + HI ==================== */
  {
    id: 'u9-pyq-01',
    pdfNumber: 'PYQ-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'HI Cleavage of Benzyl Phenyl Ether',
    prompt:
      'Consider the reaction of benzyl phenyl ether (C₆H₅—O—CH₂—C₆H₅) with HI.\nStatement I: The product formed will be a mixture of benzyl alcohol and iodobenzene.\nStatement II: In the above reaction, the —O—CH₂— bond is cleaved to give the product.\nChoose the most appropriate option.',
    promptVisualKey: 'pyq1-prompt',
    solutionVisualKey: 'pyq1-sol',
    options: [
      {
        letter: 'A',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'Treats aryl C(sp²)–O as cleavable',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'Misses selective benzylic C—O cleavage',
      },
      {
        letter: 'C',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'Matches aryl cleavage (which cannot happen)',
      },
      {
        letter: 'D',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'Ph—O survives; O—CH₂Ph cleaves to PhOH + PhCH₂I',
      },
    ],
    correctLetters: ['D'],
    hint: 'Compare the partial double-bond character of an aryl C(sp²)–O bond against a benzylic C(sp³)–O bond after protonation of the ether oxygen.',
    verdict:
      'Statement I is false because phenol and benzyl iodide form (not benzyl alcohol + iodobenzene), while Statement II is true because only the —O—CH₂— bond cleaves.',
    solutionSteps: [
      'HI protonates the ether oxygen to form the oxonium ion Ph—O⁺(H)—CH₂Ph.',
      'The C(sp²)–O bond to the phenyl ring has partial double-bond character from oxygen lone-pair resonance and resists nucleophilic cleavage.',
      'Cleavage occurs exclusively at the benzylic —O—CH₂— bond (forming a resonance-stabilized benzylic cation / activated Sₙ2 center), yielding phenol (C₆H₅OH) and benzyl iodide (C₆H₅CH₂I).',
      'Therefore Statement I (benzyl alcohol + iodobenzene) is false, and Statement II is true.',
    ],
    trapNote:
      'Aryl–O bonds never cleave with HI or HBr. Even with excess hot HI, phenol stays intact and never converts into iodobenzene.',
  },

  /* ==================== PYQ-2: t-BuOH + Cu/573K then H+, PhCOOH ==================== */
  {
    id: 'u9-pyq-02',
    pdfNumber: 'PYQ-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Hot Cu (573 K) Dehydration Followed by Acid-Catalyzed Addition',
    prompt:
      'Consider the reaction sequence starting from 2-methylpropan-2-ol (tert-butanol): (i) Cu / 573 K, followed by (ii) H⁺, C₆H₅COOH. Identify the major product P.',
    promptVisualKey: 'pyq2-prompt',
    solutionVisualKey: 'pyq2-sol',
    options: [
      {
        letter: 'A',
        label: '4-tert-Butylbenzoic acid',
        sublabel: 'Assumes Friedel–Crafts alkylation on benzoic acid',
        visualKey: 'pyq2-opt-a',
      },
      {
        letter: 'B',
        label: '3-tert-Butylbenzoic acid',
        sublabel: 'Meta-substitution on deactivated ring',
        visualKey: 'pyq2-opt-b',
      },
      {
        letter: 'C',
        label: 'tert-Butyl benzoate',
        sublabel: 'Isobutene + H⁺ / PhCOOH → C₆H₅COOC(CH₃)₃',
        visualKey: 'pyq2-opt-c',
      },
      {
        letter: 'D',
        label: 'Isobutyl benzoate',
        sublabel: 'Anti-Markovnikov connectivity',
        visualKey: 'pyq2-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Recall what heated copper (573 K) does to a 3° alcohol lacking an α-hydrogen, then track the Markovnikov intermediate formed with H⁺ and benzoic acid.',
    verdict:
      'tert-Butanol dehydrates over Cu at 573 K to 2-methylpropene, which protonates in acid to the 3° carbocation and adds benzoic acid to yield tert-butyl benzoate.',
    solutionSteps: [
      'Step (i): Unlike 1° and 2° alcohols (which dehydrogenate to aldehydes/ketones over Cu at 573 K), 3° alcohols have no α-H and undergo dehydration to give 2-methylpropene (isobutene).',
      'Step (ii): H⁺ protonates 2-methylpropene via Markovnikov regioselectivity to generate the stable tert-butyl carbocation, (CH₃)₃C⁺.',
      'Benzoic acid (PhCOOH) traps (CH₃)₃C⁺ (and loses H⁺) to form the ester tert-butyl benzoate, C₆H₅C(=O)O—C(CH₃)₃.',
      'Note that the deactivated —COOH ring prevents Friedel–Crafts alkylation under mild acid conditions.',
    ],
    trapNote:
      'Students often expect an aldehyde/ketone from Cu/573 K or write Friedel–Crafts alkylation on benzoic acid; remember 3° alcohol + Cu/573 K = alkene, and alkene + RCOOH/H⁺ = Markovnikov ester.',
  },

  /* ==================== PYQ-3: Pentan-1-ol -> Pent-1-ene & Butane-1,3-diol -> Buta-1,3-diene ==================== */
  {
    id: 'u9-pyq-03',
    pdfNumber: 'PYQ-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dehydration Reagent Selection & Diol-to-Diene Elimination',
    prompt:
      'Consider compounds A = CH₃—CH₂—CH₂—CH₂—CH₂—OH, B = CH₂=CH—CH₂—CH₂—CH₃, and C = HO—CH₂—CH₂—CH(OH)—CH₃. For the conversion of A to B, reagent D is required; when C undergoes the same reaction with excess D, product E forms. Identify D and E.',
    solutionVisualKey: 'pyq3-sol',
    options: [
      {
        letter: 'A',
        label: 'D: Conc. H₂SO₄ · E: CH₂=CH—CH(OH)CH₃',
        sublabel: 'Only one —OH dehydrated',
      },
      {
        letter: 'B',
        label: 'D: PCC · E: HO—CH₂—CH₂—CH=CH₂',
        sublabel: 'PCC oxidizes alcohols; it does not dehydrate',
      },
      {
        letter: 'C',
        label: 'D: PCC · E: CH₂=CH—CH=CH₂',
        sublabel: 'PCC cannot dehydrate diols to dienes',
      },
      {
        letter: 'D',
        label: 'D: Conc. H₂SO₄ or H₃PO₄ · E: CH₂=CH—CH=CH₂',
        sublabel: 'Double dehydration yields conjugated buta-1,3-diene',
      },
    ],
    correctLetters: ['D'],
    hint: 'Identify the functional-group change from alcohol A to alkene B first, then apply excess of that same reagent to both —OH groups in diol C.',
    verdict:
      'Converting 1-pentanol (compound A) to 1-pentene (compound B) requires a strong dehydrating acid (conc. H₂SO₄ or H₃PO₄), and excess acid double-dehydrates butane-1,3-diol (compound C) to conjugated buta-1,3-diene.',
    solutionSteps: [
      'A → B loses H₂O (—OH and β-H) to introduce a C=C double bond, so reagent D must be a dehydrating acid (conc. H₂SO₄ or H₃PO₄), never PCC (a mild oxidant).',
      'Treating butane-1,3-diol (compound C) with excess conc. H₂SO₄ or H₃PO₄ removes both —OH groups through sequential acid-catalyzed dehydrations.',
      'Elimination across C1–C2 and C3–C4 produces the conjugated diene CH₂=CH—CH=CH₂ (buta-1,3-diene), stabilized by π-conjugation.',
    ],
    trapNote:
      'Exam convention writes direct dehydration of pentan-1-ol to pent-1-ene (ignoring minor hydride shifts), whereas under excess acid diol C loses both —OH groups to avoid stopping halfway at an allylic alcohol.',
  },

  /* ==================== PYQ-4: Phenolphthalein excess NaOH colour ==================== */
  {
    id: 'u9-pyq-04',
    pdfNumber: 'PYQ-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Phenolphthalein Behaviour in Excess Strong Alkali',
    prompt:
      'Phenol (2 eq) condenses with phthalic anhydride in conc. H₂SO₄ to give phenolphthalein, which turns pink in dilute NaOH. Identify the colour of compound X formed upon adding excess NaOH.',
    promptVisualKey: 'pyq4-prompt',
    solutionVisualKey: 'pyq4-sol',
    options: [
      {
        letter: 'A',
        label: 'Violet',
        sublabel: 'Confused with neutral FeCl₃–phenol complex',
      },
      {
        letter: 'B',
        label: 'Green',
        sublabel: 'Incorrect chromophore colour',
      },
      {
        letter: 'C',
        label: 'Red',
        sublabel: 'Incorrect pH indicator colour',
      },
      {
        letter: 'D',
        label: 'Colourless',
        sublabel: 'OH⁻ attacks central carbon → sp³ tri-anionic carbinol',
      },
    ],
    correctLetters: ['D'],
    hint: 'Check what happens to the central sp² quinonoid carbon of the pink dianion when excess hydroxide ion attacks it nucleophilically.',
    verdict:
      'Excess NaOH adds OH⁻ to the central electrophilic carbon, breaking the extended quinonoid conjugation to form a tetrahedral sp³ tri-anionic carbinol that is colourless.',
    solutionSteps: [
      '2 equivalents of phenol condense with phthalic anhydride in conc. H₂SO₄ to yield colourless lactone phenolphthalein.',
      'Dilute NaOH opens the lactone ring and deprotonates the phenolic groups to give the resonance-delocalized quinonoid dianion (bright pink).',
      'With excess concentrated NaOH, a third OH⁻ attacks the central sp² carbon, converting it to a tetrahedral sp³ carbinol center.',
      'Because conjugation between the three aromatic rings is interrupted, compound X becomes colourless.',
    ],
    trapNote:
      'Phenolphthalein fades slowly back to colourless in very strongly alkaline solutions (pH > 12) precisely because the sp² chromophore converts into the non-conjugated sp³ carbinol trianion.',
  },

  /* ==================== PYQ-5: Alkane/alkene oxidations giving alcohols ==================== */
  {
    id: 'u9-pyq-05',
    pdfNumber: 'PYQ-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Controlled Oxidations Producing Alcohols',
    prompt:
      'Which of the reactions shown (labelled I through V) produce an alcohol as the major organic product?',
    promptVisualKey: 'pyq5-prompt',
    solutionVisualKey: 'pyq5-sol',
    options: [
      {
        letter: 'A',
        label: 'II, IV and V only',
        sublabel: 'Reactions II and V yield acetic acid',
      },
      {
        letter: 'B',
        label: 'I and IV only',
        sublabel: 'Reaction I over-oxidizes methane to formaldehyde',
      },
      {
        letter: 'C',
        label: 'I, III and V only',
        sublabel: 'Includes aldehyde and acid-forming routes',
      },
      {
        letter: 'D',
        label: 'III and IV only',
        sublabel: '3° C—H + KMnO₄ → t-BuOH; CH₄ + O₂ (Cu, 523 K, 100 atm) → CH₃OH',
      },
    ],
    correctLetters: ['D'],
    hint: 'Recall the three NCERT controlled alkane oxidations (Cu/523 K vs Mo₂O₃/Δ vs Mn(OAc)₂) and KMnO₄ oxidation of a 3° C—H bond vs a disubstituted alkene.',
    verdict:
      'Only KMnO₄ oxidation of isobutane (III, giving tert-butanol) and copper-catalyzed controlled methane oxidation (IV, giving methanol) stop at an alcohol.',
    solutionSteps: [
      'Reaction I (CH₄ + O₂ / Mo₂O₃, Δ): forms methanal (HCHO), an aldehyde.',
      'Reaction II (2 C₂H₆ + 3 O₂ / (CH₃COO)₂Mn, Δ): forms ethanoic acid (CH₃COOH).',
      'Reaction III ((CH₃)₃CH + KMnO₄): oxidizes the reactive 3° C—H bond selectively to the 3° alcohol (CH₃)₃C—OH (tert-butanol).',
      'Reaction IV (2 CH₄ + O₂ / Cu, 523 K, 100 atm): classic industrial controlled oxidation to methanol (CH₃OH). Reaction V cleaves but-2-ene oxidatively to 2 mol CH₃COOH.',
    ],
    trapNote:
      'Distinguish the three alkane oxidation catalysts cleanly: Cu / 523 K / 100 atm → CH₃OH; Mo₂O₃ / Δ → HCHO; (CH₃COO)₂Mn / Δ → CH₃COOH.',
  },

  /* ==================== PYQ-6: Kolbe-Schmitt sequence & acidity ==================== */
  {
    id: 'u9-pyq-06',
    pdfNumber: 'PYQ-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Kolbe–Schmitt Carboxylation & Phenol vs Salicylic Acid Acidity',
    prompt:
      'Compound x (76.6% C, 6.38% H, vapour density = 47) reacts with (i) CO₂, NaOH at 120 °C under high pressure, followed by (ii) H₃O⁺ to give major product y, which develops a characteristic colour with neutral FeCl₃. Identify the INCORRECT statement.',
    promptVisualKey: 'pyq6-prompt',
    solutionVisualKey: 'pyq6-sol',
    options: [
      {
        letter: 'A',
        label: 'Compound y will dissolve in NaHCO₃ and evolve a gas',
        sublabel: 'True: salicylic acid has —COOH (evolves CO₂↑)',
      },
      {
        letter: 'B',
        label: 'Compound x is more acidic than compound y',
        sublabel: 'False: salicylic acid (pKₐ ≈ 3.0) is far stronger than phenol (pKₐ ≈ 10)',
      },
      {
        letter: 'C',
        label: 'Both compounds x and y will dissolve in NaOH',
        sublabel: 'True: both are more acidic than H₂O',
      },
      {
        letter: 'D',
        label: 'Both compounds x and y will burn with a sooty flame',
        sublabel: 'True: both are aromatic compounds',
      },
    ],
    correctLetters: ['B'],
    hint: 'Find the molar mass of x from 2 × vapour density (= 94 g mol⁻¹) and check what functional group Kolbe–Schmitt introduces into y.',
    verdict:
      'x is phenol (C₆H₆O, MM = 94) and y is salicylic acid (pKₐ ≈ 3.0), so claiming x is more acidic than y is incorrect.',
    solutionSteps: [
      'Molar mass of x = 2 × 47 = 94 g mol⁻¹. With 76.6% C (6 atoms), 6.38% H (6 atoms), and 17.02% O (1 atom), x has formula C₆H₆O (phenol).',
      'Kolbe–Schmitt reaction converts phenol (x) into 2-hydroxybenzoic acid / salicylic acid (y), which still carries a phenolic —OH and therefore gives a violet FeCl₃ test.',
      'Salicylic acid bears a —COOH group (pKₐ ≈ 2.98, further stabilized by intramolecular H-bonding in its salicylate monoanion), making y millions of times more acidic than phenol (pKₐ ≈ 10).',
      'y dissolves in NaHCO₃ (releasing CO₂), both x and y dissolve in NaOH, and both aromatic solids burn with a sooty flame—so only "x is more acidic than y" is false.',
    ],
    trapNote:
      'Watch the word INCORRECT: neutral FeCl₃ reacts with phenolic —OH (present in both phenol and salicylic acid), whereas NaHCO₃ effervescence distinguishes —COOH (y) from simple phenol (x).',
  },

  /* ==================== PYQ-7: Count compounds with >= 1 secondary alcohol ==================== */
  {
    id: 'u9-pyq-07',
    pdfNumber: 'PYQ-7',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Classifying Secondary (2°) Alcohols Across Polyols',
    prompt:
      'Inspect the six hydroxyl-containing structures I through VI. How many of these compounds contain at least one secondary (2°) alcohol group?',
    promptVisualKey: 'pyq7-prompt',
    solutionVisualKey: 'pyq7-sol',
    options: [
      {
        letter: 'A',
        label: 'Three',
        sublabel: 'Compounds II, IV, and V contain —CH(OH)— centers',
      },
      {
        letter: 'B',
        label: 'Two',
        sublabel: 'Misses one of the 2° alcohol structures',
      },
      {
        letter: 'C',
        label: 'Four',
        sublabel: 'Misclassifies a 1° or 3° —OH as 2°',
      },
      {
        letter: 'D',
        label: 'Five',
        sublabel: 'Overcounts tertiary or primary hydroxyls',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count only the carbons bonded directly to an —OH group: a 2° alcohol carbon is attached to exactly two other carbons and one hydrogen (—CH(OH)—).',
    verdict:
      'Exactly three compounds (II, IV, and V) contain at least one —CH(OH)— (2°) alcohol, whereas I, III, and VI contain only 1° and/or 3° alcohols.',
    solutionSteps: [
      'Structure I (triethanolamine): all three —CH₂OH carbons are attached to only one carbon → only 1° alcohols (0 secondary).',
      'Structure II (butane-1,2-diol): C1 is 1° (—CH₂OH), while C2 bears —OH, an H, an ethyl carbon, and C1 → has a 2° alcohol (✓).',
      'Structure III (cyclopropane diol): both —OH groups sit on carbons bonded to three carbons → only 3° alcohols (0 secondary).',
      'Structure IV (furanose polyol): bears a ring —CH(OH)— (and —CH(OH)CH₃) carbon → has 2° alcohols (✓).',
      'Structure V (branched pentanediol): both hydroxyls sit on —CH(OH)— carbons → has 2° alcohols (✓). Structure VI has two 3° and one 1° —OH (0 secondary). Total = 3.',
    ],
    trapNote:
      'Always count carbons attached to the C—OH carbon—not carbons attached to adjacent groups or heteroatoms like N. A —CH(OH)CH₂— center is 2°, whereas —C(CH₃)(OH)— is 3°.',
  },

  /* ==================== PYQ-8: Excess Ac2O molar mass increment ==================== */
  {
    id: 'u9-pyq-08',
    pdfNumber: 'PYQ-8',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Counting Hydroxyl Groups by Complete Acetylation',
    prompt:
      'A hydroxy compound X (molar mass 122 g mol⁻¹) is completely acetylated using a large excess of acetic anhydride. The fully acetylated product has a molar mass of 290 g mol⁻¹. Find the number of —OH groups present in X.',
    solutionVisualKey: 'pyq8-sol',
    options: [
      {
        letter: 'A',
        label: '2',
        sublabel: 'Would give ΔM = 84 (MM = 206)',
      },
      {
        letter: 'B',
        label: '4',
        sublabel: 'ΔM = 290 − 122 = 168 = 4 × 42 g mol⁻¹',
      },
      {
        letter: 'C',
        label: '3',
        sublabel: 'Would give ΔM = 126 (MM = 248)',
      },
      {
        letter: 'D',
        label: '5',
        sublabel: 'Would give ΔM = 210 (MM = 332)',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compute the net mass change when one —OH hydrogen (1 g mol⁻¹) is replaced by one acetyl group (—COCH₃, 43 g mol⁻¹).',
    verdict:
      'Each —OH acetylation increases molar mass by 42 g mol⁻¹, so n = (290 − 122) / 42 = 168 / 42 = 4 hydroxyl groups.',
    solutionSteps: [
      'Each complete acetylation replaces —H (1 g mol⁻¹) in —OH with —COCH₃ (12 + 16 + 12 + 3 = 43 g mol⁻¹).',
      'Net molar mass increase per —OH group = 43 − 1 = 42 g mol⁻¹.',
      'Total mass increase ΔM = 290 − 122 = 168 g mol⁻¹.',
      'Number of —OH groups n = 168 / 42 = 4.',
    ],
    trapNote:
      'Never divide ΔM by 43 (mass of —COCH₃) or 60 (CH₃COOH) or 102 (Ac₂O); remember one H (1 g mol⁻¹) leaves when —COCH₃ attaches, so ΔM per —OH is strictly 42 g mol⁻¹.',
  },

  /* ==================== PYQ-9: Mixed ether -> HI -> NaOH -> two NaOI+ alcohols ==================== */
  {
    id: 'u9-pyq-09',
    pdfNumber: 'PYQ-9',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Mixed Ether Cleavage Yielding Two Iodoform-Positive Alcohols',
    prompt:
      'A mixed ether P, when heated with excess hot concentrated HI, produces two different alkyl iodides which upon treatment with aqueous NaOH give alcohols Q and R. Both Q and R give a yellow precipitate with NaOI. Identify ether P.',
    solutionVisualKey: 'pyq9-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃CH₂—O—CH(Ph)—CH₂CH₂CH₃',
        sublabel: '1-Phenylbutan-1-ol lacks a CH₃CH(OH)— motif (NaOI⁻)',
        visualKey: 'pyq9-opt-a',
      },
      {
        letter: 'B',
        label: 'CH₃CH₂—O—CH(CH₃)—CH₂CH₃ (2-Ethoxybutane)',
        sublabel: 'Hydrolyzes to ethanol + butan-2-ol (both NaOI⁺)',
        visualKey: 'pyq9-opt-b',
      },
      {
        letter: 'C',
        label: 'PhCH₂—O—CH(CH₃)—CH₂CH₃',
        sublabel: 'Benzyl alcohol fails the iodoform test (NaOI⁻)',
        visualKey: 'pyq9-opt-c',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂—O—CH₂—CH(CH₃)—CH₂CH₃',
        sublabel: '2-Methylbutan-1-ol is a 1° alcohol lacking CH₃CH(OH)—',
        visualKey: 'pyq9-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Only ethanol and secondary methyl carbinols (CH₃—CH(OH)—R) give a positive yellow CHI₃ precipitate with NaOI. Trace the two alkyl groups flanking the oxygen.',
    verdict:
      '2-Ethoxybutane cleaves with excess hot HI to ethyl iodide and 2-iodobutane, whose hydrolysis gives ethanol and butan-2-ol—both bearing the CH₃—CH(OH)— iodoform motif.',
    solutionSteps: [
      'Excess hot conc. HI cleaves both alkyl–O bonds of an aliphatic mixed ether R—O—R′ to yield two alkyl iodides, R—I and R′—I.',
      'Aqueous NaOH hydrolyzes these iodides into alcohols Q (R—OH) and R (R′—OH).',
      'For both Q and R to give yellow CHI₃ precipitate with NaOI, BOTH alcohols must contain the CH₃—CH(OH)— unit (ethanol + a secondary methyl alcohol, since the ether is mixed/unsymmetrical).',
      '2-Ethoxybutane (CH₃CH₂—O—CH(CH₃)CH₂CH₃) yields ethanol and butan-2-ol (both NaOI⁺), whereas benzyl alcohol, 1-phenylbutan-1-ol, and 2-methylbutan-1-ol all fail NaOI.',
    ],
    trapNote:
      'Check BOTH halves of the ether! A 1° alcohol larger than ethanol (like propan-1-ol, benzyl alcohol, or 2-methylbutan-1-ol) has —CH₂OH rather than CH₃CH(OH)— and fails the iodoform test.',
  },

  /* ==================== PYQ-10: Ways NOT forming 3,3-dimethylbutan-2-ol ==================== */
  {
    id: 'u9-pyq-10',
    pdfNumber: 'PYQ-10',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Evaluating Five Routes to 3,3-Dimethylbutan-2-ol',
    prompt:
      'Which of the synthetic routes (I through V) CANNOT prepare 3,3-dimethylbutan-2-ol?',
    promptVisualKey: 'pyq10-prompt',
    solutionVisualKey: 'pyq10-sol',
    options: [
      {
        letter: 'A',
        label: 'II and V only',
        sublabel: 'II gives a 3° alcohol; V stops at pinacolone ketone',
      },
      {
        letter: 'B',
        label: 'II, III and V only',
        sublabel: 'Route III reduces ozonolysis ketone to the target',
      },
      {
        letter: 'C',
        label: 'II and III only',
        sublabel: 'Misses Kucherov hydration stopping at ketone (V)',
      },
      {
        letter: 'D',
        label: 'II only',
        sublabel: 'Route V gives a ketone, not an alcohol',
      },
    ],
    correctLetters: ['A'],
    hint: 'Trace the final oxidation state and carbon skeleton of each product carefully—watch out for acid hydration regioselectivity and alkyne tautomerization.',
    verdict:
      'Routes II (acid hydration → 2,3-dimethylbutan-2-ol) and V (Hg²⁺/H⁺ alkyne hydration → pinacolone ketone) fail to yield 3,3-dimethylbutan-2-ol.',
    solutionSteps: [
      'Route I (2,2-dimethylpropanal + MeMgBr, then H₃O⁺): gives (CH₃)₃C—CH(OH)—CH₃ = 3,3-dimethylbutan-2-ol (✓).',
      'Route II (2,3-dimethylbut-2-ene + H₂O/H⁺): gives the symmetrical 3° alcohol 2,3-dimethylbutan-2-ol, wrong carbon skeleton (✗).',
      'Route III (2,3,3-trimethylbut-1-ene → O₃/Zn, then NaBH₄): ozonolysis forms pinacolone, and NaBH₄ reduces it to 3,3-dimethylbutan-2-ol (✓).',
      'Route IV (pinacolone + LiAlH₄/H₃O⁺): reduces the ketone directly to 3,3-dimethylbutan-2-ol (✓).',
      'Route V (3,3-dimethylbut-1-yne + H₂O, Hg²⁺/H⁺): enol tautomerizes to pinacolone (ketone), stopping short of the alcohol (✗).',
    ],
    trapNote:
      'Terminal alkynes + Hg²⁺/H⁺/H₂O undergo Markovnikov hydration followed by rapid tautomerization to methyl ketones—they never produce alcohols.',
  },

  /* ==================== PYQ-11: Reimer-Tiemann + steam distillation ==================== */
  {
    id: 'u9-pyq-11',
    pdfNumber: 'PYQ-11',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Reimer–Tiemann Regioselectivity & Steam Distillation',
    prompt:
      'Given below are two statements:\nStatement I: Phenol on treatment with CHCl₃ / aq. KOH under refluxing condition, followed by acidification, produces p-hydroxybenzaldehyde as the major product and o-hydroxybenzaldehyde as the minor product.\nStatement II: The mixture of o-hydroxybenzaldehyde and p-hydroxybenzaldehyde can be easily separated through steam distillation.',
    solutionVisualKey: 'pyq11-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'Inverts major Reimer–Tiemann isomer and steam volatility',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'Fails to spot ortho major selectivity',
      },
      {
        letter: 'C',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'Steam distillation separates o- vs p- isomers cleanly',
      },
      {
        letter: 'D',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'Salicylaldehyde (ortho) is major and steam-volatile',
      },
    ],
    correctLetters: ['D'],
    hint: 'Check which isomer is favoured by chelation/ion-pair coordination of the phenoxide oxygen, and compare intramolecular vs intermolecular H-bonding.',
    verdict:
      'Statement I is false because ortho-hydroxybenzaldehyde (salicylaldehyde) is the major Reimer–Tiemann product, while Statement II is true because steam distillation separates them cleanly.',
    solutionSteps: [
      'In Reimer–Tiemann formylation (CHCl₃ + aq. KOH, followed by H⁺), the ortho-isomer (salicylaldehyde) is the MAJOR product due to proximity/chelation between the phenoxide oxygen, cation, and electrophilic :CCl₂ carbene.',
      'Therefore Statement I (claiming the para-isomer is major) is false.',
      'o-Hydroxybenzaldehyde forms intramolecular hydrogen bonding (a 6-membered chelate ring), making it lower-boiling and steam-volatile.',
      'p-Hydroxybenzaldehyde forms extensive intermolecular hydrogen bonding, making it far less volatile—so steam distillation easily separates the two (Statement II is true).',
    ],
    trapNote:
      'Never confuse Kolbe / Reimer–Tiemann ortho-selectivity (major: salicylaldehyde / salicylic acid) with phenol nitration/bromination trends, and remember intramolecular H-bonding lowers boiling point and boosts steam volatility.',
  },

  /* ==================== PYQ-12: Williamson synthesis failing ==================== */
  {
    id: 'u9-pyq-12',
    pdfNumber: 'PYQ-12',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Williamson Ether Synthesis Failure Condition (E2 vs Sₙ2)',
    prompt:
      'Which one of the following Williamson ether reactions will NOT lead to the desired ether formation in major proportion?\n(iso-Bu = isobutyl, sec-Bu = sec-butyl, n-Pr = n-propyl, t-Bu = tert-butyl, Et = ethyl)',
    solutionVisualKey: 'pyq12-sol',
    options: [
      {
        letter: 'A',
        label: 'PhO⁻ Na⁺ + n-PrBr → n-Pr—O—Ph',
        sublabel: '1° halide + phenoxide gives clean Sₙ2',
        visualKey: 'pyq12-opt-a',
      },
      {
        letter: 'B',
        label: 'iso-BuO⁻ Na⁺ + sec-BuBr → sec-Bu—O—iso-Bu',
        sublabel: '2° halide + strong alkoxide base suffers dominant E2',
        visualKey: 'pyq12-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclohexyl—O⁻ Na⁺ + CH₃Br → Cyclohexyl—O—CH₃',
        sublabel: 'Unhindered methyl bromide undergoes fast Sₙ2',
        visualKey: 'pyq12-opt-c',
      },
      {
        letter: 'D',
        label: 't-BuO⁻ Na⁺ + EtBr → t-Bu—O—Et',
        sublabel: '3° alkoxide + 1° EtBr gives clean Sₙ2 ether',
        visualKey: 'pyq12-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Examine the substitution degree of the ALKYL HALIDE electrophile in each reaction—alkoxides are strong bases that trigger E2 on hindered halides.',
    verdict:
      'Reacting a strong alkoxide (iso-BuO⁻) with a hindered 2° halide (sec-BuBr) drives E2 elimination to but-2-ene instead of Williamson Sₙ2 substitution.',
    solutionSteps: [
      'Williamson synthesis succeeds via Sₙ2 when the alkyl halide is CH₃X or 1° (even if the alkoxide itself is bulky, such as t-BuO⁻).',
      'Combining PhO⁻ + n-PrBr (1°), cyclohexoxide + CH₃Br (methyl), or t-BuO⁻ + EtBr (1°) all place the leaving group on an unhindered carbon → clean Sₙ2 ether yield.',
      'Combining iso-BuO⁻ Na⁺ with secondary sec-BuBr forces a strong basic alkoxide to attack a hindered 2° C—Br center, so β-proton abstraction (E2 elimination → but-2-ene + iso-BuOH) dominates over substitution.',
    ],
    trapNote:
      'A 3° alkoxide + 1° halide (t-BuO⁻ + EtBr) WORKS cleanly! What fails is using a 2° or 3° alkyl halide against a strong alkoxide base.',
  },

  /* ==================== PYQ-13: Ether solubility & Na drying ==================== */
  {
    id: 'u9-pyq-13',
    pdfNumber: 'PYQ-13',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Water Solubility & Sodium Drying of Diethyl Ether',
    prompt:
      'Given below are two statements:\nStatement I: Dimethyl ether is completely soluble in water. However, diethyl ether is soluble in water to a very small extent.\nStatement II: Sodium metal can be used to dry diethyl ether and not ethyl alcohol.',
    solutionVisualKey: 'pyq13-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'Hydrophobic ethyl chains strongly reduce water miscibility',
      },
      {
        letter: 'B',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'EtOH reacts violently with Na whereas dry Et₂O does not',
      },
      {
        letter: 'C',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'Small CH₃ chains allow H-bonding; Na reacts with EtOH but not Et₂O',
      },
      {
        letter: 'D',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'Contradicts both H-bonding and active-H reactivity',
      },
    ],
    correctLetters: ['C'],
    hint: 'Compare the hydrophobic alkyl bulk of —CH₃ vs —CH₂CH₃, and check whether diethyl ether or ethanol carries an acidic —OH proton.',
    verdict:
      'Both statements are true: larger hydrophobic ethyl groups sharply lower diethyl ether’s water solubility, and Na safely removes trace water from inert Et₂O while reacting directly with ethanol.',
    solutionSteps: [
      'Statement I: Ethers accept hydrogen bonds from water through their oxygen lone pairs. Dimethyl ether’s tiny CH₃ groups do not disrupt H-bonding, making it completely miscible, whereas diethyl ether’s two bulkier hydrophobic C₂H₅ chains leave it only sparingly soluble (~6–8%).',
      'Statement II: Diethyl ether has no acidic —OH hydrogen and is unreactive toward Na metal, so sodium cleanly scavenges trace moisture (H₂O + Na → NaOH + ½ H₂↑) to dry ether.',
      'Ethyl alcohol possesses an acidic —OH proton that reacts vigorously with sodium to form sodium ethoxide (C₂H₅O⁻ Na⁺) + H₂↑, so Na cannot dry ethanol.',
    ],
    trapNote:
      'Sodium wire dries aprotic solvents like diethyl ether and benzene precisely because they lack acidic protons; any alcohol, acid, or halogenated solvent reacts dangerously with metallic Na.',
  },

  /* ==================== PYQ-14: Industrial ethanol -> diethyl ether chain ==================== */
  {
    id: 'u9-pyq-14',
    pdfNumber: 'PYQ-14',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Four-Step Industrial Profile: Methanol → Acetic Acid → Ethanol → Diethyl Ether',
    prompt:
      'A toxic compound A on reaction gives an edible cooking component and food preservative B. B is reduced by diborane (B₂H₆) to C, which serves as a petrol additive to cut emissions. C upon treatment with oleum / H₂SO₄ at 140 °C (413 K) yields an inhalable anesthetic D. Identify A, B, C, and D.',
    solutionVisualKey: 'pyq14-sol',
    options: [
      {
        letter: 'A',
        label: 'Methanol; acetic acid; ethanol; diethyl ether',
        sublabel: 'CH₃OH → CH₃COOH → C₂H₅OH → (C₂H₅)₂O (413 K)',
      },
      {
        letter: 'B',
        label: 'Ethanol; acetonitrile; ethylamine; ethylene',
        sublabel: 'Acetonitrile is neither an edible preservative nor converted to a petrol additive',
      },
      {
        letter: 'C',
        label: 'Methanol; formaldehyde; methyl chloride; chloroform',
        sublabel: 'Formaldehyde is not reduced to MeCl by B₂H₆',
      },
      {
        letter: 'D',
        label: 'Acetaldehyde; 2-hydroxypropanoic acid; propanoic acid; dipropyl ether',
        sublabel: 'B₂H₆ reduces —COOH to 1° alcohol, not alkane/acid',
      },
    ],
    correctLetters: ['A'],
    hint: 'Work backward from the 140 °C (413 K) dehydration of a fuel-additive alcohol C into an inhalable anesthetic ether D, and remember B₂H₆ selectively reduces carboxylic acids to 1° alcohols.',
    verdict:
      'Compound A is toxic methanol, compound B is acetic acid (vinegar preservative), B₂H₆ reduces compound B to ethanol (compound C), and acidic dehydration of compound C at 140 °C (413 K) gives diethyl ether (compound D).',
    solutionSteps: [
      'Compound A (toxic alcohol causing blindness): methanol (CH₃OH), which converts industrially into acetic acid (compound B, vinegar—edible food preservative).',
      'B₂H₆ / THF selectively reduces carboxylic acid B (CH₃COOH) to the 1° alcohol C = ethanol (CH₃CH₂OH), used as an oxygenated petrol blend.',
      'Heating ethanol (compound C) with H₂SO₄ / oleum at 140 °C (413 K) drives intermolecular Sₙ2 dehydration to diethyl ether (C₂H₅—O—C₂H₅, compound D), historically used as an inhalable anesthetic.',
    ],
    trapNote:
      'Keep the two ethanol + H₂SO₄ temperatures crystal clear: 413 K (140 °C) favours bimolecular substitution to diethyl ether, whereas 443 K (170 °C) favours intramolecular E2 to ethene.',
  },

  /* ==================== PYQ-15: Benzene -> PhSO3H -> PhOH -> Zn dust -> Benzene ==================== */
  {
    id: 'u9-pyq-15',
    pdfNumber: 'PYQ-15',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Sulfonation → Alkali Fusion → Zinc Dust Deoxygenation',
    prompt:
      'Benzene is treated with oleum to produce X, which when heated with molten NaOH followed by acidification gives Y. Compound Y is heated with zinc dust to produce Z. Identify Z.',
    promptVisualKey: 'pyq15-prompt',
    solutionVisualKey: 'pyq15-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzene-1,2-diol (Catechol)',
        sublabel: 'Requires an extra hydroxylation not present here',
        visualKey: 'pyq15-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzene-1,4-diol (Hydroquinone)',
        sublabel: 'Incorrect oxidation product',
        visualKey: 'pyq15-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzene (C₆H₆)',
        sublabel: 'Zn dust deoxygenates phenol back to benzene',
        visualKey: 'pyq15-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenol (C₆H₅OH)',
        sublabel: 'That is intermediate Y before Zn reduction',
        visualKey: 'pyq15-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Identify Y (the alkali-fusion product of benzenesulfonic acid) first, then recall the classic deoxygenation of phenols heated with metallic zinc dust.',
    verdict:
      'Oleum forms benzenesulfonic acid (X), molten NaOH/H⁺ converts X to phenol (Y), and heating phenol with zinc dust reduces it back to benzene (Z).',
    solutionSteps: [
      'Benzene + oleum (H₂SO₄ + SO₃) → benzenesulfonic acid (X, C₆H₅SO₃H).',
      'Molten NaOH followed by H⁺ hydrolysis performs nucleophilic aromatic displacement (classic phenol synthesis) to give phenol (Y, C₆H₅OH).',
      'Distilling phenol (Y) over heated zinc dust strips the phenolic oxygen to form ZnO and regenerates benzene (Z, C₆H₆).',
    ],
    trapNote:
      'Do not stop at phenol (Y)! The question specifically asks for Z after treating Y with Zn metal.',
  },

  /* ==================== PYQ-16: Which ether with HBr gives phenol ==================== */
  {
    id: 'u9-pyq-16',
    pdfNumber: 'PYQ-16',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Identifying an Aryl vs Saturated Cyclohexyl Ether with HBr',
    prompt:
      'Which one of the following compounds, on reaction with HBr, will yield a phenol?',
    solutionVisualKey: 'pyq16-sol',
    options: [
      {
        letter: 'A',
        label: 'Methoxybenzene (Anisole)',
        sublabel: 'Aromatic C(sp²)–O stays intact → PhOH + CH₃Br',
        visualKey: 'pyq16-opt-a',
      },
      {
        letter: 'B',
        label: '2-Phenylethanal dimethyl acetal',
        sublabel: 'Acetal hydrolyzes to PhCH₂CHO + 2 CH₃OH (no Ph—O bond)',
        visualKey: 'pyq16-opt-b',
      },
      {
        letter: 'C',
        label: 'tert-Butoxycyclohexane',
        sublabel: 'Saturated ring gives cyclohexanol + t-BuBr, not a phenol',
        visualKey: 'pyq16-opt-c',
      },
      {
        letter: 'D',
        label: '(Methoxymethyl)cyclohexane',
        sublabel: 'Saturated ring gives cyclohexylmethanol + CH₃Br, not a phenol',
        visualKey: 'pyq16-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Look closely at the rings! Only an AROMATIC (benzene) ring bonded directly to oxygen can survive HBr cleavage to release a phenol.',
    verdict:
      'Anisole (methoxybenzene) cleaves exclusively at its sp³ O—CH₃ bond with HBr to give phenol and bromomethane; the saturated cyclohexane ethers give cyclohexanols instead.',
    solutionSteps: [
      'A phenol (Ar—OH) requires an —OH group bonded directly to an aromatic benzene carbon.',
      'Only methoxybenzene (anisole) has an Ar—O bond; protonation followed by Br⁻ Sₙ2 attack on the methyl carbon yields phenol + CH₃Br.',
      'In the dimethyl acetal, oxygen sits on the aliphatic side chain (never bonded to the benzene ring). In the remaining two choices, the rings lack π-bonds (cyclohexane, not benzene), yielding cyclohexanol and cyclohexylmethanol rather than phenol.',
    ],
    trapNote:
      'Inspect hexagons carefully: an aromatic circle inside the ring means phenyl/aryl (gives phenol), whereas an empty hexagon is saturated cyclohexane (gives cyclohexyl alcohols).',
  },

  /* ==================== PYQ-17: Boiling points of alcohols and phenols ==================== */
  {
    id: 'u9-pyq-17',
    pdfNumber: 'PYQ-17',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Boiling Point Trends of Alcohols and Phenols',
    prompt:
      'Given below are two statements:\nStatement I: The boiling points of alcohols and phenols increase with an increase in the number of C-atoms.\nStatement II: The boiling points of alcohols and phenols are higher in comparison to other classes of compounds such as ethers and haloalkanes.',
    solutionVisualKey: 'pyq17-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'More C atoms increases van der Waals surface area & BP',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'van der Waals growth (I) + intermolecular H-bonding (II)',
      },
      {
        letter: 'C',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'Intermolecular O—H···O hydrogen bonding boosts alcohol/phenol BP',
      },
      {
        letter: 'D',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'Contradicts both NCERT physical-property rules',
      },
    ],
    correctLetters: ['B'],
    hint: 'Consider how molar mass / surface area affects dispersion forces (Statement I) and how intermolecular —OH hydrogen bonding compares to dipole–dipole forces in ethers/haloalkanes (Statement II).',
    verdict:
      'Both statements are true: boiling points rise with carbon count due to stronger van der Waals forces, and exceed comparable ethers/haloalkanes thanks to intermolecular O—H···O hydrogen bonding.',
    solutionSteps: [
      'Statement I: Increasing the number of carbon atoms increases molar mass and molecular surface area, strengthening London dispersion (van der Waals) forces and raising boiling points.',
      'Statement II: Alcohols and phenols form extensive intermolecular O—H···O hydrogen bonds, whereas ethers and haloalkanes of comparable molar mass lack H-bond donors and rely on weaker dipole–dipole and dispersion attractions.',
      'Therefore alcohols and phenols boil significantly higher than comparable-mass ethers, alkanes, and haloalkanes (both statements true).',
    ],
    trapNote:
      'Within isomeric alcohols, branching lowers surface area and decreases boiling point (1° > 2° > 3°), whereas increasing total carbon count increases boiling point.',
  },

  /* ==================== PYQ-18: Dow's process -> Na2Cr2O7 -> p-benzoquinone ==================== */
  {
    id: 'u9-pyq-18',
    pdfNumber: 'PYQ-18',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dow’s Process Followed by Dichromate Oxidation of Phenol',
    prompt:
      'Identify the products [A] and [B], respectively, when chlorobenzene is treated with (i) NaOH, 623 K, 300 atm, (ii) H⁺ to give [A], followed by Na₂Cr₂O₇ / H₂SO₄ to give [B].',
    promptVisualKey: 'pyq18-prompt',
    solutionVisualKey: 'pyq18-sol',
    options: [
      {
        letter: 'A',
        label: '[A]: Benzene · [B]: Phenol',
        sublabel: 'Reverses hydrolysis and oxidation roles',
        visualKey: 'pyq18-opt-a',
      },
      {
        letter: 'B',
        label: '[A]: Phenol · [B]: p-Benzoquinone',
        sublabel: 'Dow’s process → PhOH; chromic acid oxidizes PhOH to benzoquinone',
        visualKey: 'pyq18-opt-b',
      },
      {
        letter: 'C',
        label: '[A]: Phenol · [B]: Sodium phenoxide',
        sublabel: 'Acidic dichromate is an oxidizer, not a base',
        visualKey: 'pyq18-opt-c',
      },
      {
        letter: 'D',
        label: '[A]: Benzene · [B]: Cyclohexanone',
        sublabel: 'Incorrect reduction/oxidation sequence',
        visualKey: 'pyq18-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Recall the industrial Dow’s process (623 K, 300 atm NaOH then H⁺) on chlorobenzene, and what acidic Na₂Cr₂O₇ converts phenol into.',
    verdict:
      'Dow’s process converts chlorobenzene into phenol ([A]), and acidic sodium dichromate oxidizes phenol to conjugated p-benzoquinone ([B]).',
    solutionSteps: [
      'Step (i)–(ii): Harsh nucleophilic aromatic substitution (Dow’s process: NaOH at 623 K, 300 atm followed by H⁺ acidification) converts chlorobenzene into phenol ([A]).',
      'Treating phenol ([A]) with chromic acid (Na₂Cr₂O₇ / H₂SO₄) oxidizes the electron-rich ring to the conjugated diketone p-benzoquinone (cyclohexa-2,5-diene-1,4-dione, [B]).',
    ],
    trapNote:
      'In [B], p-benzoquinone has TWO internal double bonds (not an aromatic benzene circle) plus two exocyclic C=O bonds at C1 and C4.',
  },

  /* ==================== PYQ-19: 2 g phenol + Br2 stoichiometry ==================== */
  {
    id: 'u9-pyq-19',
    pdfNumber: 'PYQ-19',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Stoichiometry of Phenol Tribromination',
    prompt:
      'What mass of bromine (Br₂) is required to convert 2.0 g of phenol completely into 2,4,6-tribromophenol?\n(Given molar masses in g mol⁻¹: C = 12, H = 1, O = 16, Br = 80)',
    solutionVisualKey: 'pyq19-sol',
    options: [
      {
        letter: 'A',
        label: '6.0 g',
        sublabel: 'Underestimates 3:1 Br₂ : phenol stoichiometry',
      },
      {
        letter: 'B',
        label: '10.22 g',
        sublabel: '(2 / 94) × 3 × 160 = 10.21 g ≈ 10.22 g',
      },
      {
        letter: 'C',
        label: '20.44 g',
        sublabel: 'Double-counts Br₂ equivalents',
      },
      {
        letter: 'D',
        label: '4.0 g',
        sublabel: 'Approx 1 mol Br₂ error',
      },
    ],
    correctLetters: ['B'],
    hint: 'Write the balanced bromination equation: each ortho/para substitution consumes 1 equivalent of Br₂ (releasing HBr), so 2,4,6-tribromination requires 3 mol Br₂ per mol phenol.',
    verdict:
      '1 mol phenol (94 g) consumes 3 mol Br₂ (480 g), so 2.0 g of phenol requires (2 / 94) × 480 = 10.21 g (≈ 10.22 g) of bromine.',
    solutionSteps: [
      'Balanced equation: C₆H₅OH + 3 Br₂ → C₆H₂Br₃OH↓ + 3 HBr.',
      'Molar mass of phenol (C₆H₆O) = 6(12) + 6(1) + 16 = 94 g mol⁻¹.',
      'Molar mass of Br₂ = 2 × 80 = 160 g mol⁻¹.',
      'Moles of phenol = 2 / 94 mol → moles of Br₂ = 3 × (2 / 94) = 6 / 94 mol → mass = (6 / 94) × 160 = 960 / 94 ≈ 10.21–10.22 g.',
    ],
    trapNote:
      'Notice 3 HBr molecules form alongside 2,4,6-tribromophenol, so 6 Br atoms (3 mol Br₂, NOT 1.5 mol Br₂) are consumed per mole of phenol.',
  },

  /* ==================== PYQ-20: Phenol reactions List Match ==================== */
  {
    id: 'u9-pyq-20',
    pdfNumber: 'PYQ-20',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matching Classical Phenol & Aniline Transformations',
    prompt:
      'Match the four reactions in List I (I–IV) with their major organic products in List II (1–4) shown in the table below.',
    promptVisualKey: 'pyq20-prompt',
    solutionVisualKey: 'pyq20-sol',
    options: [
      {
        letter: 'A',
        label: 'I → 2 (Phenol), II → 4 (p-Benzoquinone), III → 1 (Salicylaldehyde), IV → 3 (Salicylic acid)',
        sublabel: 'Diazonium hydrolysis · Cr(VI) oxidation · Reimer–Tiemann · Kolbe',
      },
      {
        letter: 'B',
        label: 'I → 1, II → 4, III → 2, IV → 3',
        sublabel: 'Swaps phenol and salicylaldehyde',
      },
      {
        letter: 'C',
        label: 'I → 3, II → 2, III → 1, IV → 4',
        sublabel: 'Confuses Kolbe carboxylation with oxidation',
      },
      {
        letter: 'D',
        label: 'I → 4, II → 2, III → 3, IV → 1',
        sublabel: 'Swaps all four reagent outcomes',
      },
    ],
    correctLetters: ['A'],
    hint: 'Identify the two famous named reactions first: CHCl₃/aq. NaOH installs —CHO at the ortho site (Reimer–Tiemann), while NaOH + CO₂ installs —COOH (Kolbe).',
    verdict:
      'Aniline diazotisation + warm H₂O gives phenol (2), Na₂Cr₂O₇ oxidizes phenol to p-benzoquinone (4), Reimer–Tiemann yields salicylaldehyde (1), and Kolbe yields salicylic acid (3).',
    solutionSteps: [
      'Reaction I (Aniline + NaNO₂/HCl, then warm H₂O): diazonium salt PhN₂⁺Cl⁻ hydrolyzes with N₂↑ extrusion to phenol (Product 2).',
      'Reaction II (Phenol + Na₂Cr₂O₇/H₂SO₄): oxidizes phenol to p-benzoquinone (Product 4).',
      'Reaction III (Phenol + CHCl₃/aq. NaOH, then H⁺): Reimer–Tiemann ortho-formylation gives salicylaldehyde (Product 1).',
      'Reaction IV (Phenol + NaOH, CO₂, Δ, H⁺): Kolbe–Schmitt ortho-carboxylation gives salicylic acid (Product 3).',
    ],
    trapNote:
      'Keep Reimer–Tiemann (CHCl₃ + NaOH → o-hydroxybenzaldehyde, —CHO) distinct from Kolbe–Schmitt (NaOH + CO₂ → salicylic acid, —COOH).',
  },

  /* ==================== PYQ-21: Readily reacts with dilute NaOH ==================== */
  {
    id: 'u9-pyq-21',
    pdfNumber: 'PYQ-21',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acidity Threshold for Reaction with Aqueous NaOH',
    prompt:
      'Which one of the following compounds will readily react with dilute aqueous NaOH?',
    solutionVisualKey: 'pyq21-sol',
    options: [
      {
        letter: 'A',
        label: 'C₆H₅CH₂OH (Benzyl alcohol)',
        sublabel: 'Aliphatic —OH (pKₐ ≈ 15.4); phenoxide/alkoxide unfavoured',
      },
      {
        letter: 'B',
        label: 'C₂H₅OH (Ethanol)',
        sublabel: 'Aliphatic —OH (pKₐ ≈ 15.9); equilibrium lies toward reactants',
      },
      {
        letter: 'C',
        label: 'C₆H₅OH (Phenol)',
        sublabel: 'Phenoxide resonance lowers pKₐ to ~10 → reacts cleanly with NaOH',
      },
      {
        letter: 'D',
        label: '(CH₃)₃COH (tert-Butanol)',
        sublabel: '3° aliphatic alcohol (pKₐ ≈ 18); even weaker acid than water',
      },
    ],
    correctLetters: ['C'],
    hint: 'Compare the pKₐ of water (~15.7) against aliphatic alcohols (pKₐ 15.5–18) and resonance-stabilized phenol (pKₐ ≈ 10).',
    verdict:
      'Phenol (pKₐ ≈ 10) is nearly a million times more acidic than aliphatic alcohols and water, so it readily deprotonates in dilute NaOH to form water-soluble sodium phenoxide.',
    solutionSteps: [
      'Acid–base reaction with aq. NaOH favours products only when the substrate acid is significantly stronger than H₂O (pKₐ < 15.7).',
      'Benzyl alcohol, ethanol, and tert-butanol are aliphatic alcohols (no ring resonance in their alkoxides; pKₐ ≈ 15.4–18), so aq. NaOH cannot convert them quantitatively.',
      'Phenol (C₆H₅OH, pKₐ ≈ 10) delocalizes the negative charge of phenoxide (C₆H₅O⁻) onto the ortho and para carbons, driving quantitative conversion to C₆H₅O⁻ Na⁺ in dilute NaOH.',
    ],
    trapNote:
      'Watch out for C₆H₅CH₂OH (benzyl alcohol): its —CH₂— spacer insulates oxygen from benzene resonance, so it behaves like a typical aliphatic 1° alcohol and does NOT dissolve in dilute NaOH.',
  },

  /* ==================== PYQ-22: 1-Methylcyclohexan-1-ol dehydration & acylation ==================== */
  {
    id: 'u9-pyq-22',
    pdfNumber: 'PYQ-22',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Zaitsev Dehydration vs O-Acylation of 1-Methylcyclohexan-1-ol',
    prompt:
      'Identify the major products A and B when 1-methylcyclohexan-1-ol undergoes dehydration with conc. H₂SO₄, Δ (→ A) and acylation with CH₃COCl / Pyridine (→ B).',
    promptVisualKey: 'pyq22-prompt',
    solutionVisualKey: 'pyq22-sol',
    options: [
      {
        letter: 'A',
        label: 'A: Methylenecyclohexane · B: 2-Acetyl-1-methylcyclohexan-1-ol',
        sublabel: 'Wrong Hofmann alkene and wrong C-acylation',
        visualKey: 'pyq22-opt-a',
      },
      {
        letter: 'B',
        label: 'A: 1-Methylcyclohexene · B: 1-Methylcyclohexyl acetate',
        sublabel: 'Trisubstituted endocyclic alkene (A) + O-ester (B)',
        visualKey: 'pyq22-opt-b',
      },
      {
        letter: 'C',
        label: 'A: Methylenecyclohexane · B: 1-Acetyl-1-methylcyclohexane',
        sublabel: 'Wrong alkene and C-acyl substitution',
        visualKey: 'pyq22-opt-c',
      },
      {
        letter: 'D',
        label: 'A: 1-Methylcyclohexene · B: 3-Acetyl-1-methylcyclohexan-1-ol',
        sublabel: 'Confuses alcohol O-acylation with ring C-acylation',
        visualKey: 'pyq22-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare endocyclic trisubstituted vs exocyclic disubstituted alkene stability for A, and remember acid chlorides react at the nucleophilic —OH oxygen (Schotten–Baumann / pyridine acylation) for B.',
    verdict:
      'Zaitsev dehydration gives trisubstituted 1-methylcyclohexene (product A), while CH₃COCl / Pyridine acylates the —OH oxygen to form the ester 1-methylcyclohexyl acetate (product B, —OCOCH₃).',
    solutionSteps: [
      'Dehydration (conc. H₂SO₄, Δ → product A): forms a 3° carbocation at C1, then loses a ring β-H to give the more substituted (7 α-H) endocyclic alkene 1-methylcyclohexene (Zaitsev major) rather than exocyclic methylenecyclohexane.',
      'Acylation (CH₃COCl / Pyridine → product B): Pyridine acts as base/nucleophilic catalyst while the alcoholic —OH attacks CH₃COCl at the carbonyl carbon.',
      'Loss of HCl (trapped by pyridine) forms the ester O-acetyl group (—OCOCH₃), giving 1-methylcyclohexyl acetate—not a C-acetyl ketone (—COCH₃).',
    ],
    trapNote:
      'Check the ester oxygen carefully! Alcohol + CH₃COCl / Py always forms an —OCOCH₃ ester attached through oxygen, never a —COCH₃ ketone attached directly to carbon.',
  },

  /* ==================== PYQ-23: Anisole -> HNO3/H2SO4 -> excess Br2/Fe ==================== */
  {
    id: 'u9-pyq-23',
    pdfNumber: 'PYQ-23',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Anisole Nitration Followed by Excess Bromination',
    prompt:
      'Anisole reacts with HNO₃ / H₂SO₄ to form major product A, which on treatment with excess Br₂ / Fe forms major product B. Identify A and B.',
    promptVisualKey: 'pyq23-prompt',
    solutionVisualKey: 'pyq23-sol',
    options: [
      {
        letter: 'A',
        label: 'A: 4-Nitroanisole · B: 2,6-Dibromo-4-nitroanisole',
        sublabel: 'p-NO₂ major; strongly activating —OCH₃ directs excess Br₂ to both ortho sites',
        visualKey: 'pyq23-opt-a',
      },
      {
        letter: 'B',
        label: 'A: 2-Nitroanisole · B: 4-Bromo-2-nitroanisole',
        sublabel: 'Ortho-NO₂ is minor in nitration',
        visualKey: 'pyq23-opt-b',
      },
      {
        letter: 'C',
        label: 'A: 4-Nitroanisole · B: 2-Bromo-4-nitroanisole',
        sublabel: 'Stops at monobromination despite excess Br₂ + Fe',
        visualKey: 'pyq23-opt-c',
      },
      {
        letter: 'D',
        label: 'A: 2-Bromo-4-nitroanisole · B: 4-Bromo-2-nitroanisole',
        sublabel: 'Cannot introduce Br during nitration',
        visualKey: 'pyq23-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Identify the major steric/electronic isomer from anisole nitration, then check which positions receive reinforcement from both the ortho/para-directing —OCH₃ and meta-directing —NO₂ with excess Br₂ / Fe.',
    verdict:
      'Nitration gives 4-nitroanisole (product A) major; excess Br₂ / Fe brominates both activated positions ortho to —OCH₃ (and meta to —NO₂) to yield 2,6-dibromo-4-nitroanisole (product B).',
    solutionSteps: [
      'Step 1 (Nitration): —OCH₃ is strongly +M ortho/para-directing, and the less sterically hindered para isomer, 4-nitroanisole (product A), forms as the major product.',
      'Step 2 (Bromination with excess Br₂ / Fe): In product A, —OCH₃ activates C2 and C6 (ortho), and —NO₂ is meta-directing—which ALSO reinforces C2 and C6!',
      'With EXCESS Br₂ and Fe catalyst, both C2 and C6 react to give 2,6-dibromo-4-nitroanisole (product B) rather than stopping at a monobromo product.',
    ],
    trapNote:
      'Do not miss the word "excess" over the second arrow! When both substituents reinforce the same open ring positions (C2 and C6), excess Br₂ / Fe introduces two bromines.',
  },

  /* ==================== PYQ-24: Reimer-Tiemann intermediate ==================== */
  {
    id: 'u9-pyq-24',
    pdfNumber: 'PYQ-24',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Isolable Dichloromethyl Intermediate in Reimer–Tiemann Reaction',
    prompt:
      'In the Reimer–Tiemann reaction, phenol is converted into salicylaldehyde through a distinct ortho-substituted intermediate before hydrolysis. Identify the structure of this intermediate.',
    solutionVisualKey: 'pyq24-sol',
    options: [
      {
        letter: 'A',
        label: '2-(Dichloromethyl)phenol (—OH, —CHCl₂)',
        sublabel: 'In strongly basic aq. NaOH, phenolic oxygen stays deprotonated (—O⁻Na⁺)',
        visualKey: 'pyq24-opt-a',
      },
      {
        letter: 'B',
        label: 'Sodium 2-(dichloromethyl)phenoxide (—O⁻Na⁺, —CHCl₂)',
        sublabel: 'Benzal chloride phenoxide salt formed after :CCl₂ attack & tautomerization',
        visualKey: 'pyq24-opt-b',
      },
      {
        letter: 'C',
        label: 'Sodium 2-methylphenoxide (—O⁻Na⁺, —CH₃)',
        sublabel: 'Carbene carries two Cl atoms, not H',
        visualKey: 'pyq24-opt-c',
      },
      {
        letter: 'D',
        label: 'Sodium 2-formylphenoxide (—O⁻Na⁺, —CHO)',
        sublabel: 'Hydrolyzed product prior to acidification, not the initial intermediate',
        visualKey: 'pyq24-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Track the electrophile (:CCl₂) attacking the phenoxide ring in aqueous NaOH: what substituent initially forms at C2, and what charge state does oxygen carry in NaOH?',
    verdict:
      'Dichlorocarbene (:CCl₂) adds to phenoxide in NaOH to form the ortho-dichloromethyl sodium phenoxide intermediate (—O⁻Na⁺, —CHCl₂) before hydrolysis to salicylaldehyde.',
    solutionSteps: [
      'NaOH first converts phenol into sodium phenoxide (C₆H₅O⁻ Na⁺) and generates neutral electrophilic dichlorocarbene (:CCl₂) from CHCl₃.',
      'Phenoxide attacks :CCl₂ at the ortho carbon, followed by rearomatizing proton transfer to give the sodium 2-(dichloromethyl)phenoxide intermediate (—O⁻Na⁺ and —CHCl₂).',
      'Subsequent nucleophilic displacement of both chlorides by aq. NaOH gives the formyl phenoxide (—CHO), which acidifies (H⁺) to salicylaldehyde.',
    ],
    trapNote:
      'Distinguish the two highlighted species in NCERT: the named "intermediate" has —O⁻Na⁺ with —CHCl₂ (before hydrolysis), whereas —O⁻Na⁺ with —CHO appears after Cl⁻ hydrolysis.',
  },

  /* ==================== PYQ-25: Picric acid definition & preparation ==================== */
  {
    id: 'u9-pyq-25',
    pdfNumber: 'PYQ-25',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Identity & Sulfonation-Based Preparation of Picric Acid',
    prompt:
      'Given below are two statements:\nStatement I: Picric acid is 2,4,6-trinitrotoluene.\nStatement II: Phenol-2,4-disulphonic acid is treated with conc. HNO₃ to get picric acid.',
    solutionVisualKey: 'pyq25-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is incorrect but Statement II is correct',
        sublabel: 'Picric acid is 2,4,6-trinitrophenol; made cleanly via phenol-2,4-disulphonic acid',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are incorrect',
        sublabel: 'Ipso-nitration of phenol-2,4-disulphonic acid gives high-yield picric acid',
      },
      {
        letter: 'C',
        label: 'Both Statement I and Statement II are correct',
        sublabel: 'Confuses TNT with picric acid',
      },
      {
        letter: 'D',
        label: 'Statement I is correct but Statement II is incorrect',
        sublabel: 'Inverts both statements',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check whether picric acid carries an —OH (phenol) or a —CH₃ (toluene) group, and recall why modern synthesis sulfonates phenol before adding conc. HNO₃.',
    verdict:
      'Statement I is incorrect because picric acid is 2,4,6-trinitrophenol (not trinitrotoluene), whereas Statement II is correct because conc. HNO₃ converts phenol-2,4-disulphonic acid into picric acid in high yield.',
    solutionSteps: [
      'Picric acid is 2,4,6-trinitrophenol (C₆H₂(NO₂)₃OH), NOT 2,4,6-trinitrotoluene (TNT). Hence Statement I is false.',
      'Direct nitration of phenol with conc. HNO₃ suffers severe ring oxidation and gives poor yields (~25%).',
      'Industrial/NCERT preparation first treats phenol with conc. H₂SO₄ to form phenol-2,4-disulphonic acid, whose deactivating —SO₃H groups protect the ring from oxidation and undergo smooth ipso-displacement by conc. HNO₃ to give 2,4,6-trinitrophenol (Statement II is true).',
    ],
    trapNote:
      'Notice the textbook rule: conc. H₂SO₄ + phenol → phenol-2,4-disulphonic acid → conc. HNO₃ gives picric acid in much higher yield than direct phenol + conc. HNO₃.',
  },

  /* ==================== PYQ-26: Ethanol -> Jones -> KMnO4 -> Soda lime ==================== */
  {
    id: 'u9-pyq-26',
    pdfNumber: 'PYQ-26',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Oxidation of Ethanol Followed by Soda-Lime Decarboxylation',
    prompt:
      'Ethanol (CH₃CH₂—OH) is treated sequentially with: (i) Jones’ reagent, (ii) KMnO₄, and (iii) NaOH, CaO, Δ. Identify the major hydrocarbon/organic product P.',
    promptVisualKey: 'pyq26-prompt',
    solutionVisualKey: 'pyq26-sol',
    options: [
      {
        letter: 'A',
        label: 'Methanoic acid',
        sublabel: 'No C—C cleavage by oxidation alone',
      },
      {
        letter: 'B',
        label: 'Methoxymethane',
        sublabel: 'Cannot form dimethyl ether here',
      },
      {
        letter: 'C',
        label: 'Methane',
        sublabel: 'CH₃CH₂OH → CH₃COOH → CH₃COO⁻Na⁺ → CH₄ + Na₂CO₃',
      },
      {
        letter: 'D',
        label: 'Methanal',
        sublabel: 'Wrong carbon count and functional group',
      },
    ],
    correctLetters: ['C'],
    hint: 'Track the carbon count through strong oxidation of a 1° alcohol to a carboxylic acid, then remember what soda-lime (NaOH + CaO, Δ) removes.',
    verdict:
      'Jones oxidation (and KMnO₄) converts ethanol into ethanoic acid, and soda-lime decarboxylation removes the carboxyl carbon as Na₂CO₃ to produce methane.',
    solutionSteps: [
      'Step (i): Jones’ reagent (CrO₃ / aq. H₂SO₄) oxidizes the 1° alcohol ethanol completely to ethanoic acid (CH₃COOH).',
      'Step (ii): KMnO₄ leaves ethanoic acid unchanged (no oxidizable C—H or α-unsaturation).',
      'Step (iii): Heating with soda-lime (NaOH, CaO, Δ) decarboxylates sodium ethanoate (CH₃COO⁻ Na⁺ → CH₄↑ + Na₂CO₃), reducing the chain by one carbon to yield methane (CH₄).',
    ],
    trapNote:
      'Soda-lime decarboxylation (NaOH/CaO, Δ) ALWAYS drops one carbon atom as carbonate, turning a C₂ carboxylic acid (CH₃COOH) into a C₁ alkane (CH₄).',
  },

  /* ==================== PYQ-27: Impossible reaction PhOH + HCl -> PhCl ==================== */
  {
    id: 'u9-pyq-27',
    pdfNumber: 'PYQ-27',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Partial Double-Bond Strength of the Phenolic C(sp²)–O Bond',
    prompt:
      'Which one of the following reactions is NOT possible under standard organic reaction conditions?',
    solutionVisualKey: 'pyq27-sol',
    options: [
      {
        letter: 'A',
        label: 'Anisole + Cl₂ / AlCl₃ → 4-Chloroanisole',
        sublabel: 'Possible: standard aromatic EAS on activated ring',
        visualKey: 'pyq27-opt-a',
      },
      {
        letter: 'B',
        label: 'Chlorobenzene + NaOH (High Temp), then H⁺ → Phenol',
        sublabel: 'Possible: Dow’s process for phenol manufacture',
        visualKey: 'pyq27-opt-b',
      },
      {
        letter: 'C',
        label: 'Phenol + HCl → Chlorobenzene',
        sublabel: 'Impossible: C(sp²)–OH has partial double-bond character & resists Sₙ1/Sₙ2',
        visualKey: 'pyq27-opt-c',
      },
      {
        letter: 'D',
        label: 'Anisole + HBr → Phenol + CH₃Br',
        sublabel: 'Possible: Sₙ2 cleavage of sp³ O—CH₃ bond',
        visualKey: 'pyq27-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Check which transformation attempts nucleophilic substitution directly at an sp² benzene carbon carrying —OH.',
    verdict:
      'Direct conversion of phenol to chlorobenzene with HCl is not possible because the C(sp²)–O bond has partial double-bond character and aryl rings resist Sₙ1/Sₙ2 displacement.',
    solutionSteps: [
      'Anisole + Cl₂ / AlCl₃ undergoes electrophilic aromatic substitution at the para position to give 4-chloroanisole (feasible).',
      'Chlorobenzene + NaOH at high temperature (623 K, 300 atm) followed by H⁺ is the industrial Dow’s synthesis of phenol (feasible).',
      'Anisole + HBr cleaves the weaker sp³ O—CH₃ bond cleanly to yield phenol + CH₃Br (feasible).',
      'Phenol + HCl cannot cleave the resonance-strengthened C(sp²)–OH bond; neither Sₙ2 backside attack nor unstable phenyl cation formation occurs on a benzene carbon.',
    ],
    trapNote:
      'To replace —OH on a benzene ring with —Cl, you cannot use HCl or SOCl₂ directly (unlike aliphatic alcohols); industrial synthesis runs the reverse route (chlorobenzene → phenol via Dow’s process).',
  },

  /* ==================== PYQ-28: Bromination of phenol in CS2 / CHCl3 vs Lewis acid ==================== */
  {
    id: 'u9-pyq-28',
    pdfNumber: 'PYQ-28',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Low-Polarity Bromination of Phenol Without a Lewis Acid',
    prompt:
      'Given below are two statements:\nStatement I: Bromination of phenol in a solvent of low polarity such as CHCl₃ or CS₂ requires a Lewis acid catalyst.\nStatement II: The Lewis acid catalyst polarises bromine to generate Br⁺.',
    solutionVisualKey: 'pyq28-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'Inverts both reactivity and Lewis acid role',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'Phenol needs no FeBr₃ catalyst even in CHCl₃ or CS₂',
      },
      {
        letter: 'C',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'Activated phenol polarizes Br₂ by itself; FeBr₃ polarizes Br₂ when used on less active rings',
      },
      {
        letter: 'D',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'Statement II accurately describes how a Lewis acid activates Br₂',
      },
    ],
    correctLetters: ['C'],
    hint: 'Does strongly activated phenol require FeBr₃ to react with Br₂ in CS₂/CHCl₃ at 273 K? And separately, is it chemically true that a Lewis acid catalyst polarizes Br—Br?',
    verdict:
      'Statement I is false because strongly activated phenol brominates readily in CHCl₃ or CS₂ without any Lewis acid catalyst, while Statement II is true in explaining how Lewis acids polarize Br₂.',
    solutionSteps: [
      'Statement I: Phenol’s —OH group activates the aromatic ring so strongly by +M resonance that it polarizes Br₂ directly and undergoes clean monobromination (4-bromophenol major) in CS₂ or CHCl₃ at 273 K WITHOUT a Lewis acid catalyst → Statement I is false.',
      'Statement II: In general electrophilic halogenation (e.g., benzene + Br₂ / FeBr₃), a Lewis acid coordinates Br₂ and polarizes the Br—Br bond to generate the electrophilic Br⁺ species (or FeBr₄⁻ Br⁺ complex) → Statement II is true.',
    ],
    trapNote:
      'Evaluate each statement on its own! Phenol is reactive enough to skip FeBr₃ (falsifying Statement I), yet the textbook description of what a Lewis acid does to Br₂ (Statement II) remains completely true.',
  },

  /* ==================== PYQ-29: Boiling point order across 5-atom classes ==================== */
  {
    id: 'u9-pyq-29',
    pdfNumber: 'PYQ-29',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Boiling Point Ranking: Alkane, Ether, Ketone & Alcohol',
    prompt:
      'Compare the four 5-heavy-atom compounds shown below:\nI: Ethoxypropane (CH₃CH₂—O—CH₂CH₂CH₃)\nII: Pentane (CH₃CH₂CH₂CH₂CH₃)\nIII: Pentan-3-one (CH₃CH₂—C(=O)—CH₂CH₃)\nIV: Pentan-2-ol (CH₃—CH(OH)—CH₂CH₂CH₃)\nSelect the correct increasing order of boiling point.',
    promptVisualKey: 'pyq29-prompt',
    solutionVisualKey: 'pyq29-sol',
    options: [
      {
        letter: 'A',
        label: 'IV < III < I < II',
        sublabel: 'Reversed order (puts H-bonded alcohol lowest)',
      },
      {
        letter: 'B',
        label: 'II < I < III < IV',
        sublabel: 'Pentane (36 °C) < Ethoxypropane (63 °C) < Pentan-3-one (102 °C) < Pentan-2-ol (119 °C)',
      },
      {
        letter: 'C',
        label: 'I < II < III < IV',
        sublabel: 'Places polar ether below nonpolar pentane',
      },
      {
        letter: 'D',
        label: 'II < I < IV < III',
        sublabel: 'Places dipole-only ketone above H-bonded alcohol',
      },
    ],
    correctLetters: ['B'],
    hint: 'Rank intermolecular attraction strength across roughly comparable chain sizes: dispersion only < weak ether dipole < strong carbonyl dipole < intermolecular O—H···O hydrogen bonding.',
    verdict:
      'Boiling point increases cleanly with intermolecular attraction strength: pentane (II, dispersion) < ethoxypropane (I, weak C—O dipole) < pentan-3-one (III, strong C=O dipole) < pentan-2-ol (IV, O—H···O H-bonding).',
    solutionSteps: [
      'II (Pentane, ~36 °C): purely nonpolar London dispersion forces → lowest boiling point.',
      'I (Ethoxypropane, ~63 °C): bent C—O—C linkage gives a modest permanent dipole + slightly larger molar mass than pentane.',
      'III (Pentan-3-one, ~102 °C): strongly polarized C=O carbonyl group yields much stronger dipole–dipole attractions than an ether.',
      'IV (Pentan-2-ol, ~119 °C): intermolecular O—H···O hydrogen bonding gives the highest boiling point → II < I < III < IV.',
    ],
    trapNote:
      'Always rank intermolecular forces for similar molar masses as: alkanes < ethers < aldehydes/ketones < alcohols < carboxylic acids.',
  },

  /* ==================== PYQ-30: Chlorobenzene -> Dow's -> Conc HNO3 -> Picric acid ==================== */
  {
    id: 'u9-pyq-30',
    pdfNumber: 'PYQ-30',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chlorobenzene to Picric Acid Sequence',
    prompt:
      'Identify the final product Z when chlorobenzene reacts with NaOH (623 K, 300 atm) → X, followed by HCl → Y, and then concentrated HNO₃ → Z.',
    promptVisualKey: 'pyq30-prompt',
    solutionVisualKey: 'pyq30-sol',
    options: [
      {
        letter: 'A',
        label: '4-Nitrophenol',
        sublabel: 'Formed with dilute HNO₃, not concentrated HNO₃',
        visualKey: 'pyq30-opt-a',
      },
      {
        letter: 'B',
        label: '2,4,6-Trinitrophenol (Picric acid)',
        sublabel: 'conc. HNO₃ trinitrates all 3 activated o/p positions of phenol',
        visualKey: 'pyq30-opt-b',
      },
      {
        letter: 'C',
        label: '2-Nitrophenol',
        sublabel: 'Dilute HNO₃ product, not conc. HNO₃',
        visualKey: 'pyq30-opt-c',
      },
      {
        letter: 'D',
        label: '2,4-Dinitrophenol',
        sublabel: 'Incomplete nitration; position 6 also reacts with conc. HNO₃',
        visualKey: 'pyq30-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Identify Y (phenol after HCl neutralization of sodium phenoxide X), then distinguish dilute HNO₃ (mononitration) from concentrated HNO₃ (trisubstitution).',
    verdict:
      'Dow’s process and HCl acidification produce phenol (Y), which reacts with concentrated HNO₃ at all three activated positions (2, 4, and 6) to form 2,4,6-trinitrophenol (picric acid, Z).',
    solutionSteps: [
      'Chlorobenzene + NaOH (623 K, 300 atm) → sodium phenoxide (X, C₆H₅O⁻ Na⁺).',
      'Acidification with HCl regenerates phenol (Y, C₆H₅OH).',
      'Treatment of strongly activated phenol (Y) with concentrated HNO₃ substitutes all three ortho/para sites (C2, C4, C6), yielding 2,4,6-trinitrophenol (picric acid, Z).',
    ],
    trapNote:
      'Compare reagent strength on phenol: dilute HNO₃ at 298 K gives separable o- and p-nitrophenols, whereas concentrated HNO₃ gives trisubstituted 2,4,6-trinitrophenol (picric acid).',
  },
];
