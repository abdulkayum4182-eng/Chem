import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 9 Chapter-End Extra Practice — Part 2 (PYQ-31 to PYQ-65)
 * Alcohols, Phenols, and Ethers Archive Problems with anti-leak monochrome
 * prompts/options, shuffled-safe explanations, and conserved mechanistic color-coding.
 */
export const UNIT9_PYQ_Q31_TO_Q65: readonly McqQuestion[] = [
  /* ==================== PYQ-31: Common name of Benzene-1,2-diol ==================== */
  {
    id: 'u9-pyq-31',
    pdfNumber: 'PYQ-31',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Trivial Name of Benzene-1,2-diol',
    prompt: 'The common name of benzene-1,2-diol is:',
    promptVisualKey: 'pyq31-prompt',
    solutionVisualKey: 'pyq31-sol',
    options: [
      {
        letter: 'A',
        label: 'Catechol',
        sublabel: 'ortho-Dihydroxybenzene (1,2-isomer)',
      },
      {
        letter: 'B',
        label: 'Quinol',
        sublabel: 'para-Dihydroxybenzene (1,4-isomer)',
      },
      {
        letter: 'C',
        label: 'o-Cresol',
        sublabel: '2-Methylphenol (one —OH, one —CH₃)',
      },
      {
        letter: 'D',
        label: 'Resorcinol',
        sublabel: 'meta-Dihydroxybenzene (1,3-isomer)',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the C–R–Q positional sequence around the benzene ring for 1,2-, 1,3-, and 1,4-benzenediols.',
    verdict:
      'Benzene-1,2-diol (ortho-dihydroxybenzene) is known by the common name catechol.',
    solutionSteps: [
      'Aromatic diols follow the positional mnemonic C–R–Q around the ring: 1,2 = Catechol, 1,3 = Resorcinol, 1,4 = Quinol (hydroquinone).',
      'o-Cresol contains one —OH and one —CH₃ at C1, C2 (2-methylphenol), not two hydroxyl groups.',
      'Hence benzene-1,2-diol is catechol.',
    ],
    trapNote:
      'Students often swap catechol (1,2) with resorcinol (1,3) or confuse diols with cresols (methylphenols).',
  },

  /* ==================== PYQ-32: Match List I (Phenol reactions) with List II ==================== */
  {
    id: 'u9-pyq-32',
    pdfNumber: 'PYQ-32',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matching Classical Phenol Reactions to Products',
    prompt:
      'Match List I (Reactants) with List II (Product):\nList I: A = Phenol, Zn/Δ · B = Phenol, CHCl₃, NaOH, HCl · C = Phenol, CO₂, NaOH, HCl · D = Phenol, Conc. HNO₃\nList II: I = Salicylaldehyde · II = Salicylic acid · III = Benzene · IV = Picric acid\nChoose the correct match.',
    promptVisualKey: 'pyq32-prompt',
    solutionVisualKey: 'pyq32-sol',
    options: [
      {
        letter: 'A',
        label: 'A–IV, B–I, C–II, D–III',
        sublabel: 'Swaps Zn dust reduction with conc. HNO₃ nitration',
      },
      {
        letter: 'B',
        label: 'A–III, B–I, C–II, D–IV',
        sublabel: 'Zn/Δ → Benzene; R–T → Salicylaldehyde; Kolbe → Salicylic acid; HNO₃ → Picric acid',
      },
      {
        letter: 'C',
        label: 'A–IV, B–II, C–I, D–III',
        sublabel: 'Reverses Reimer–Tiemann and Kolbe products too',
      },
      {
        letter: 'D',
        label: 'A–III, B–IV, C–I, D–II',
        sublabel: 'Confuses CHCl₃ and conc. HNO₃ outcomes',
      },
    ],
    correctLetters: ['B'],
    hint: 'Separate deoxygenation (Zn/Δ), ortho-formylation (CHCl₃/NaOH), ortho-carboxylation (CO₂/NaOH), and exhaustive 2,4,6-trinitration (conc. HNO₃).',
    verdict:
      'Item A gives benzene (III), item B gives salicylaldehyde (I), item C gives salicylic acid (II), and item D gives picric acid (IV).',
    solutionSteps: [
      'Reactant A (Phenol + Zn/Δ): Zinc dust deoxygenates phenol to benzene + ZnO → matches III.',
      'Reactant B (Phenol + CHCl₃, NaOH, HCl): Reimer–Tiemann reaction introduces an ortho —CHO to yield salicylaldehyde → matches I.',
      'Reactant C (Phenol + CO₂, NaOH, HCl): Kolbe’s reaction introduces an ortho —COOH to yield salicylic acid → matches II.',
      'Reactant D (Phenol + Conc. HNO₃): Exhaustive nitration yields 2,4,6-trinitrophenol (picric acid) → matches IV.',
    ],
    trapNote:
      'Keep Reimer–Tiemann (CHCl₃ → —CHO, salicylaldehyde) clearly separated from Kolbe (CO₂ → —COOH, salicylic acid).',
  },

  /* ==================== PYQ-33: Highest boiling point among C4/C5 isomers ==================== */
  {
    id: 'u9-pyq-33',
    pdfNumber: 'PYQ-33',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Boiling Point Comparison Across C₄ Functional Classes',
    prompt: 'Which among the following has the highest boiling point?',
    solutionVisualKey: 'pyq33-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃CH₂CH₂CH₂—OH',
        sublabel: '1° Alcohol (intermolecular H-bonding)',
      },
      {
        letter: 'B',
        label: 'CH₃CH₂CH₂CH₃',
        sublabel: 'Alkane (London dispersion forces only)',
      },
      {
        letter: 'C',
        label: 'CH₃CH₂CH₂CHO',
        sublabel: 'Aldehyde (dipole–dipole, no O—H donor)',
      },
      {
        letter: 'D',
        label: 'H₅C₂—O—C₂H₅',
        sublabel: 'Ether (weak dipole–dipole, no H-bonding)',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare the dominant intermolecular forces across comparable molar masses: dispersion < weak polar < dipole–dipole < intermolecular O—H···O hydrogen bonding.',
    verdict:
      'Butan-1-ol (CH₃CH₂CH₂CH₂—OH) has the highest boiling point (~117 °C) due to strong intermolecular hydrogen bonding.',
    solutionSteps: [
      'n-Butane (CH₃CH₂CH₂CH₃) has only weak London dispersion forces (b.p. ≈ −0.5 °C).',
      'Diethyl ether (H₅C₂—O—C₂H₅) lacks an acidic O—H proton and cannot self-H-bond (b.p. ≈ 35 °C).',
      'Butanal (CH₃CH₂CH₂CHO) has stronger C=O dipole–dipole attraction (b.p. ≈ 75 °C), yet still no H-bond donor.',
      'Butan-1-ol forms extensive intermolecular —OH···O(H)— hydrogen-bonded networks, giving the highest boiling point (≈ 117 °C).',
    ],
    trapNote:
      'An ether has an oxygen atom like an alcohol, so students sometimes expect similar boiling points—yet without an —OH hydrogen, ethers cannot form H-bonds with themselves.',
  },

  /* ==================== PYQ-34: A-R Alcohols nucleophiles/electrophiles vs active metals ==================== */
  {
    id: 'u9-pyq-34',
    pdfNumber: 'PYQ-34',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Amphoteric Reactivity of Alcohols & Active-Metal Cleavage',
    prompt:
      'Assertion A: Alcohols react both as nucleophiles and electrophiles.\nReason R: Alcohols react with active metals such as sodium, potassium and aluminium to yield corresponding alkoxides and liberate hydrogen.\nChoose the correct option.',
    solutionVisualKey: 'pyq34-sol',
    options: [
      {
        letter: 'A',
        label: 'A is false but R is true',
        sublabel: 'Underestimates C—O cleavage when protonated',
      },
      {
        letter: 'B',
        label: 'Both A and R are true but R is NOT the correct explanation of A',
        sublabel: 'R only illustrates O—H acidity/redox, not C—O electrophilicity',
      },
      {
        letter: 'C',
        label: 'Both A and R are true and R is the correct explanation of A',
        sublabel: 'Overstates what metal alkoxide formation proves',
      },
      {
        letter: 'D',
        label: 'A is true but R is false',
        sublabel: 'Active metals definitely react with alcohols',
      },
    ],
    correctLetters: ['B'],
    hint: 'Check whether reaction with Na/K/Al explains BOTH nucleophilic O-attack and electrophilic C—O cleavage of protonated alcohols.',
    verdict:
      'Both Assertion A and Reason R are true, but Reason R does not explain why alcohols act as both nucleophiles and electrophiles.',
    solutionSteps: [
      'Assertion A is true: alcohols act as nucleophiles via oxygen lone pairs (e.g., attacking R—COCl or carbocations with O—H cleavage) and as electrophiles once protonated to R—OH₂⁺ (undergoing C—O bond cleavage by nucleophiles like Br⁻ or I⁻).',
      'Reason R is also true: active metals (Na, K, Al) reduce acidic O—H bonds to give alkoxides (R—O⁻) and H₂ gas.',
      'However, metal-alkoxide formation demonstrates weak Brønsted acidity (O—H cleavage), NOT how alcohols function as both nucleophiles and electrophiles—so R is not the explanation of A.',
    ],
    trapNote:
      'In Assertion–Reason questions, both statements being factually true is not enough—Reason R must directly explain the dual mechanistic role in Assertion A.',
  },

  /* ==================== PYQ-35: pKa Phenol 10.0 vs Ethanol 15.9 ==================== */
  {
    id: 'u9-pyq-35',
    pdfNumber: 'PYQ-35',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acidity Direction from pKₐ Values of Phenol & Ethanol',
    prompt:
      'Assertion A: pKₐ value of phenol is 10.0 while that of ethanol is 15.9.\nReason R: Ethanol is a stronger acid than phenol.\nChoose the correct option.',
    solutionVisualKey: 'pyq35-sol',
    options: [
      {
        letter: 'A',
        label: 'A is false but R is true',
        sublabel: 'Inverts both pKₐ data and acid strength',
      },
      {
        letter: 'B',
        label: 'Both A and R are true but R is NOT the correct explanation of A',
        sublabel: 'Assumes higher pKₐ means stronger acid',
      },
      {
        letter: 'C',
        label: 'Both A and R are true and R is the correct explanation of A',
        sublabel: 'Fails to convert pKₐ = −log Kₐ',
      },
      {
        letter: 'D',
        label: 'A is true but R is false',
        sublabel: 'Lower pKₐ means phenol (10.0) is ~10⁶× stronger than ethanol (15.9)',
      },
    ],
    correctLetters: ['D'],
    hint: 'Remember pKₐ = −log₁₀(Kₐ): does a smaller pKₐ correspond to a stronger or weaker acid?',
    verdict:
      'Assertion A states accurate pKₐ values (10.0 vs. 15.9), making Reason R false because phenol is much more acidic than ethanol.',
    solutionSteps: [
      'Assertion A is true: phenol has pKₐ ≈ 10.0 (resonance-stabilized phenoxide ion), whereas ethanol has pKₐ ≈ 15.9 (localized ethoxide ion destabilized by +I ethyl group).',
      'Since pKₐ = −log₁₀(Kₐ), a lower pKₐ signifies a larger Kₐ and a stronger acid.',
      'Phenol is nearly 10⁶ times more acidic than ethanol, so Reason R (“Ethanol is stronger acid than phenol”) is false.',
    ],
    trapNote:
      'Never confuse pKₐ with Kₐ: higher pKₐ means weaker acid.',
  },

  /* ==================== PYQ-36: Salicylaldehyde synthesized from phenol (Reimer-Tiemann) ==================== */
  {
    id: 'u9-pyq-36',
    pdfNumber: 'PYQ-36',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Reagent Selection for Salicylaldehyde Synthesis',
    prompt: 'Salicylaldehyde is synthesized from phenol when reacted with:',
    promptVisualKey: 'pyq36-prompt',
    solutionVisualKey: 'pyq36-sol',
    options: [
      {
        letter: 'A',
        label: 'HCCl₃, NaOH',
        sublabel: 'Reimer–Tiemann ortho-formylation via :CCl₂',
        visualKey: 'pyq36-opt-a',
      },
      {
        letter: 'B',
        label: 'CO₂, NaOH',
        sublabel: 'Kolbe reaction → salicylic acid (not aldehyde)',
        visualKey: 'pyq36-opt-b',
      },
      {
        letter: 'C',
        label: 'HCOCl (formyl chloride), NaOH',
        sublabel: 'Formyl chloride decomposes rapidly in aqueous base; does not yield salicylaldehyde',
        visualKey: 'pyq36-opt-c',
      },
      {
        letter: 'D',
        label: 'CCl₄, NaOH',
        sublabel: 'Gives salicylic acid after hydrolysis',
        visualKey: 'pyq36-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Salicylaldehyde carries an ortho —CHO group; identify which reagent generates neutral dichlorocarbene (:CCl₂) in base.',
    verdict:
      'Reacting phenol with chloroform (HCCl₃) and aqueous NaOH followed by acidification yields salicylaldehyde (Reimer–Tiemann reaction).',
    solutionSteps: [
      'Chloroform (HCCl₃) undergoes α-elimination with NaOH to generate singlet dichlorocarbene (:CCl₂).',
      'The phenoxide ring attacks :CCl₂ selectively ortho to O⁻ (stabilized via Na⁺ chelation), and hydrolysis converts the —CHCl₂ intermediate into —CHO.',
      'By contrast, CO₂ + NaOH (Kolbe) or CCl₄ + NaOH introduces a —COOH group (salicylic acid), while formyl chloride (H—C(=O)—Cl) rapidly decomposes in base rather than ortho-formylating phenol.',
    ],
    trapNote:
      'Look closely at CCl₄ vs. HCCl₃: CCl₄ has 4 chlorines (hydrolyzes to —COOH, salicylic acid), whereas HCCl₃ has 1 H and 3 Cl (hydrolyzes to —CHO, salicylaldehyde).',
  },

  /* ==================== PYQ-37: Phenol + CHCl3 + NaOH + H+ ==================== */
  {
    id: 'u9-pyq-37',
    pdfNumber: 'PYQ-37',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'IUPAC Product of Reimer–Tiemann Reaction',
    prompt:
      'Phenol treated with chloroform in presence of sodium hydroxide, which is further hydrolyzed in presence of an acid, results in:',
    promptVisualKey: 'pyq37-prompt',
    solutionVisualKey: 'pyq37-sol',
    options: [
      {
        letter: 'A',
        label: 'Salicylic acid',
        sublabel: '2-Hydroxybenzoic acid (formed with CO₂ or CCl₄)',
      },
      {
        letter: 'B',
        label: 'Benzene-1,2-diol',
        sublabel: 'Catechol (no carbon inserted)',
      },
      {
        letter: 'C',
        label: '2-Hydroxybenzaldehyde',
        sublabel: 'Salicylaldehyde (major ortho Reimer–Tiemann product)',
      },
      {
        letter: 'D',
        label: 'Benzene-1,3-diol',
        sublabel: 'Resorcinol (meta diol)',
      },
    ],
    correctLetters: ['C'],
    hint: 'Translate the trivial name of the Reimer–Tiemann formylation product into systematic IUPAC nomenclature.',
    verdict:
      'Reimer–Tiemann formylation of phenol produces salicylaldehyde, whose systematic IUPAC name is 2-hydroxybenzaldehyde.',
    solutionSteps: [
      'Phenol + CHCl₃ / NaOH forms the ortho-substituted sodium salt of salicylaldehyde via :CCl₂ insertion and base hydrolysis.',
      'Acidification protonates the phenoxide to yield free salicylaldehyde.',
      'With —CHO as principal group at C1, the ortho —OH is at C2 → 2-hydroxybenzaldehyde.',
    ],
    trapNote:
      'Watch systematic vs. trivial names: 2-hydroxybenzaldehyde = salicylaldehyde, whereas 2-hydroxybenzoic acid = salicylic acid.',
  },

  /* ==================== PYQ-38: Match List I (Ethanol, Phenol, m-Nitrophenol, p-Nitrophenol) with pKa ==================== */
  {
    id: 'u9-pyq-38',
    pdfNumber: 'PYQ-38',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matching Phenols & Ethanol to Exact pKₐ Values',
    prompt:
      'Match List I (Compound) with List II (pKₐ value):\nList I: A = Ethanol · B = Phenol · C = m-Nitrophenol · D = p-Nitrophenol\nList II: I = 10.0 · II = 15.9 · III = 7.1 · IV = 8.3\nChoose the correct answer.',
    promptVisualKey: 'pyq38-prompt',
    solutionVisualKey: 'pyq38-sol',
    options: [
      {
        letter: 'A',
        label: 'A–I, B–II, C–III, D–IV',
        sublabel: 'Swaps ethanol and phenol pKₐ values',
      },
      {
        letter: 'B',
        label: 'A–IV, B–I, C–II, D–III',
        sublabel: 'Assigns ethanol a lower pKₐ than phenol',
      },
      {
        letter: 'C',
        label: 'A–II, B–I, C–IV, D–III',
        sublabel: 'Ethanol 15.9, Phenol 10.0, m-NO₂ 8.3 (−I), p-NO₂ 7.1 (−M & −I)',
      },
      {
        letter: 'D',
        label: 'A–III, B–IV, C–I, D–II',
        sublabel: 'Reverses entire acidity order',
      },
    ],
    correctLetters: ['C'],
    hint: 'Rank the 4 compounds from strongest acid (lowest pKₐ) to weakest acid (highest pKₐ) by comparing −M resonance vs. −I induction vs. aliphatic +I.',
    verdict:
      'pKₐ increases as acidity drops: p-nitrophenol (7.1, III) < m-nitrophenol (8.3, IV) < phenol (10.0, I) < ethanol (15.9, II).',
    solutionSteps: [
      'p-Nitrophenol (item D) stabilizes phenoxide via BOTH −M resonance and −I induction → strongest acid, lowest pKₐ = 7.1 (III).',
      'm-Nitrophenol (item C) stabilizes phenoxide only via −I (no −M from meta position) → next lowest pKₐ = 8.3 (IV).',
      'Unsubstituted phenol (item B) has baseline phenoxide resonance → pKₐ = 10.0 (I).',
      'Ethanol (item A) gives an unstabilized alkoxide ion → weakest acid, highest pKₐ = 15.9 (II).',
    ],
    trapNote:
      'Meta substituents cannot engage in direct resonance (−M) with the phenoxide oxygen, which makes m-nitrophenol (pKₐ 8.3) noticeably weaker than p-nitrophenol (pKₐ 7.1).',
  },

  /* ==================== PYQ-39: 4-Ethoxystyrene + excess conc. HBr, Heat ==================== */
  {
    id: 'u9-pyq-39',
    pdfNumber: 'PYQ-39',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dual Ether Cleavage & Alkene Addition with Excess HBr',
    prompt:
      '4-Ethoxystyrene (p-CH₃CH₂O—C₆H₄—CH=CH₂) is heated with excess concentrated HBr. Identify the major product (P).',
    promptVisualKey: 'pyq39-prompt',
    solutionVisualKey: 'pyq39-sol',
    options: [
      {
        letter: 'A',
        label: 'p-(HO)—C₆H₄—CH₂CH₂Br',
        sublabel: 'Anti-Markovnikov Br⁻ placement',
        visualKey: 'pyq39-opt-a',
      },
      {
        letter: 'B',
        label: 'p-Br—C₆H₄—CH(Br)CH₃',
        sublabel: 'Wrongly cleaves aryl C(sp²)–O bond',
        visualKey: 'pyq39-opt-b',
      },
      {
        letter: 'C',
        label: 'p-(HO)—C₆H₄—CH(Br)CH₃',
        sublabel: 'Phenol survives + benzylic Markovnikov Br addition',
        visualKey: 'pyq39-opt-c',
      },
      {
        letter: 'D',
        label: 'p-Br—C₆H₄—CH₂CH₂Br',
        sublabel: 'Wrongly breaks aryl—O and adds anti-Markovnikov',
        visualKey: 'pyq39-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Track both functional groups separately: which C—O bond breaks in an aryl ethyl ether with HBr, and which alkene carbon forms the resonance-stabilized benzylic cation?',
    verdict:
      'Excess hot HBr cleaves the O—CH₂CH₃ bond to a phenolic —OH (never Ar—Br) and adds across the vinyl group via the benzylic carbocation to give 4-(1-bromoethyl)phenol.',
    solutionSteps: [
      'Ether site (—OCH₂CH₃): Protonation at oxygen followed by Sₙ2 attack by Br⁻ occurs exclusively at the sp³ ethyl carbon because the aryl C(sp²)–O bond has partial double-bond character. Product at top: —OH (+ EtBr).',
      'Alkene site (—CH=CH₂): Protonation follows Markovnikov’s rule to generate the resonance-stabilized 2° benzylic carbocation Ar—CH⁺—CH₃ (further stabilized by para —OH!).',
      'Br⁻ traps the benzylic cation to yield —CH(Br)CH₃, giving p-(HO)—C₆H₄—CH(Br)CH₃.',
    ],
    trapNote:
      'Do not convert phenol into bromobenzene even with excess HBr and heat; C(sp²)–O never undergoes Sₙ1/Sₙ2 substitution with HX.',
  },

  /* ==================== PYQ-40: tert-Butyl phenyl ether + HI ==================== */
  {
    id: 'u9-pyq-40',
    pdfNumber: 'PYQ-40',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'HI Cleavage of tert-Butyl Phenyl Ether',
    prompt:
      'The major product mixture formed when tert-butyl phenyl ether (C₆H₅—O—C(CH₃)₃) reacts with HI is:',
    promptVisualKey: 'pyq40-prompt',
    solutionVisualKey: 'pyq40-sol',
    options: [
      {
        letter: 'A',
        label: 'Ph—I and (CH₃)₃CI',
        sublabel: 'Cannot cleave Ph—O to PhI',
        visualKey: 'pyq40-opt-a',
      },
      {
        letter: 'B',
        label: 'Ph—OH and (CH₃)₃COH',
        sublabel: 'Both oxygens stay attached; I⁻ unused',
        visualKey: 'pyq40-opt-b',
      },
      {
        letter: 'C',
        label: 'Ph—I and (CH₃)₃COH',
        sublabel: 'Swaps sp² aryl and 3° alkyl cleavages',
        visualKey: 'pyq40-opt-c',
      },
      {
        letter: 'D',
        label: 'Ph—OH and (CH₃)₃C—I',
        sublabel: 'Sₙ1 cleavage via 3° (CH₃)₃C⁺ carbocation',
        visualKey: 'pyq40-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'After protonation to Ph—O⁺(H)—C(CH₃)₃, compare leaving phenol directly via C(sp³)—O dissociation against breaking the strong C(sp²)—O aryl bond.',
    verdict:
      'Protonated tert-butyl phenyl ether undergoes Sₙ1 C—O cleavage to form phenol and the stable 3° tert-butyl cation, which reacts with I⁻ to give (CH₃)₃C—I.',
    solutionSteps: [
      'HI protonates the ether oxygen to produce Ph—O⁺(H)—C(CH₃)₃.',
      'The C(sp²)–O bond resists cleavage, whereas heterolysis of the weak O—C(CH₃)₃ bond expels neutral phenol (Ph—OH) alongside the stable 3° carbocation (CH₃)₃C⁺.',
      'Nucleophilic trapping of (CH₃)₃C⁺ by I⁻ yields tert-butyl iodide, (CH₃)₃C—I, so the final mixture is Ph—OH + (CH₃)₃C—I.',
    ],
    trapNote:
      'Both Sₙ1 (here, giving 3° R—I + PhOH) and Sₙ2 (for methyl/ethyl aryl ethers, giving R—I + PhOH) leave phenol intact.',
  },

  /* ==================== PYQ-41: Match List I (Phenol conversions) with List II Reagents ==================== */
  {
    id: 'u9-pyq-41',
    pdfNumber: 'PYQ-41',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matching Phenol Transformations to Reagent Sequences',
    prompt:
      'Match List I (Phenol transformations) with List II (Reagent(s)):\nList I: A = Phenol → Salicylic acid · B = Phenol → Salicylaldehyde · C = Phenol → p-Benzoquinone · D = Phenol → Anisole\nList II: I = Na₂Cr₂O₇, H₂SO₄ · II = (i) NaOH, (ii) CH₃Cl · III = (i) NaOH, CHCl₃, (ii) NaOH, (iii) HCl · IV = (i) NaOH, (ii) CO₂, (iii) HCl',
    promptVisualKey: 'pyq41-prompt',
    solutionVisualKey: 'pyq41-sol',
    options: [
      {
        letter: 'A',
        label: 'A–II, B–I, C–III, D–IV',
        sublabel: 'Mismatches methylation and oxidation conditions',
      },
      {
        letter: 'B',
        label: 'A–IV, B–I, C–III, D–II',
        sublabel: 'Swaps chromate oxidation and Reimer–Tiemann',
      },
      {
        letter: 'C',
        label: 'A–IV, B–III, C–I, D–II',
        sublabel: 'Kolbe (IV), Reimer–Tiemann (III), Chromate ox. (I), Williamson (II)',
      },
      {
        letter: 'D',
        label: 'A–II, B–III, C–I, D–IV',
        sublabel: 'Confuses CO₂ and CH₃Cl outcomes',
      },
    ],
    correctLetters: ['C'],
    hint: 'Identify chromic acid oxidation of phenol (p-benzoquinone) and Williamson O-methylation (anisole) first, then separate Kolbe from Reimer–Tiemann.',
    verdict:
      'A matches IV (Kolbe → salicylic acid), B matches III (Reimer–Tiemann → salicylaldehyde), C matches I (Na₂Cr₂O₇/H₂SO₄ → p-benzoquinone), and D matches II (Williamson → anisole).',
    solutionSteps: [
      'Transformation A (Phenol → Salicylic acid): Kolbe’s carboxylation uses (i) NaOH, (ii) CO₂, (iii) HCl → IV.',
      'Transformation B (Phenol → Salicylaldehyde): Reimer–Tiemann formylation uses (i) NaOH, CHCl₃, (ii) NaOH, (iii) HCl → III.',
      'Transformation C (Phenol → p-Benzoquinone): Oxidation with chromic acid (Na₂Cr₂O₇ / H₂SO₄) oxidizes phenol to conjugated diketone p-benzoquinone → I.',
      'Transformation D (Phenol → Anisole): Deprotonation with NaOH followed by Sₙ2 methylation with CH₃Cl gives Ph—OCH₃ → II.',
    ],
    trapNote:
      'Remember that phenol oxidation with Na₂Cr₂O₇/H₂SO₄ stops cleanly at the conjugated quinone (p-benzoquinone), not a carboxylic acid.',
  },

  /* ==================== PYQ-42: Styrene -> HBO -> HBr -> Mg/HCHO ==================== */
  {
    id: 'u9-pyq-42',
    pdfNumber: 'PYQ-42',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Four-Step Hydroboration & Grignard Homologation of Styrene',
    prompt:
      'Identify the final product A in the reaction sequence:\nPh—CH=CH₂ → (i) BH₃ → (ii) H₂O₂, OH⁻ → (iii) HBr → (iv) Mg, ether, then HCHO / H₃O⁺ → A.',
    promptVisualKey: 'pyq42-prompt',
    solutionVisualKey: 'pyq42-sol',
    options: [
      {
        letter: 'A',
        label: 'Ph—CH(CH₃)—CH₂OH',
        sublabel: '2-Phenylpropan-1-ol (Markovnikov mistake)',
        visualKey: 'pyq42-opt-a',
      },
      {
        letter: 'B',
        label: 'Ph—CH(CH₃)₂',
        sublabel: 'Cumene (loses oxygen entirely)',
        visualKey: 'pyq42-opt-b',
      },
      {
        letter: 'C',
        label: 'Ph—CH₂—CH₂—CH₂—OH',
        sublabel: '3-Phenylpropan-1-ol (linear +1C homologation)',
        visualKey: 'pyq42-opt-c',
      },
      {
        letter: 'D',
        label: 'Ph—CH₂—CH₂—CH₃',
        sublabel: 'Propylbenzene (missing —OH from HCHO addition)',
        visualKey: 'pyq42-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Trace the regioselectivity at each step: anti-Markovnikov hydration gives a 1° alcohol, then HBr makes a 1° bromide, and HCHO extends the chain by one —CH₂OH carbon.',
    verdict:
      'Hydroboration–oxidation gives PhCH₂CH₂OH, HBr converts it to PhCH₂CH₂Br, and Grignard addition to formaldehyde extends it by one carbon to Ph—CH₂—CH₂—CH₂—OH.',
    solutionSteps: [
      'Steps (i)–(ii) (BH₃ then H₂O₂/OH⁻): Anti-Markovnikov hydroboration–oxidation of styrene places —OH at the terminal carbon → 2-phenylethanol (Ph—CH₂—CH₂—OH).',
      'Step (iii) (HBr): Sₙ2 substitution converts the 1° alcohol into 1-bromo-2-phenylethane (Ph—CH₂—CH₂—Br).',
      'Step (iv) (Mg, ether then HCHO/H₃O⁺): The Grignard reagent Ph—CH₂—CH₂—MgBr attacks formaldehyde (HCHO) and protonates on workup to add a —CH₂OH group, giving 3-phenylpropan-1-ol (Ph—CH₂—CH₂—CH₂—OH).',
    ],
    trapNote:
      'Do not attach —OH or MgBr at the benzylic carbon during hydroboration–oxidation; BH₃ always adds boron to the less hindered terminal CH₂ carbon.',
  },

  /* ==================== PYQ-43: p-nitrophenol vs m/o & Lucas ethanol ==================== */
  {
    id: 'u9-pyq-43',
    pdfNumber: 'PYQ-43',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Nitrophenol Acidity Order & Ethanol Lucas Test',
    prompt:
      'Statement I: p-Nitrophenol is more acidic than m-nitrophenol and o-nitrophenol.\nStatement II: Ethanol will give immediate turbidity with Lucas reagent.\nChoose the correct option.',
    solutionVisualKey: 'pyq43-sol',
    options: [
      {
        letter: 'A',
        label: 'Statement I is true but Statement II is false',
        sublabel: 'para > ortho (H-bond) > meta; 1° EtOH gives no fast Lucas turbidity',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are true',
        sublabel: 'Only 3°/benzylic/allylic alcohols give immediate turbidity',
      },
      {
        letter: 'C',
        label: 'Both Statement I and Statement II are false',
        sublabel: 'p-Nitrophenol really is the strongest of the three isomers',
      },
      {
        letter: 'D',
        label: 'Statement I is false but Statement II is true',
        sublabel: 'Reverses both phenol pKₐ data and Lucas reactivity',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check intramolecular H-bonding in o-nitrophenol (which holds back its H⁺) and recall which alcohol class reacts instantly with ZnCl₂/conc. HCl at room temperature.',
    verdict:
      'Statement I is true (p-nitrophenol > o-nitrophenol > m-nitrophenol in acidity), while Statement II is false because ethanol (a 1° alcohol) does not give immediate turbidity with Lucas reagent.',
    solutionSteps: [
      'Statement I: p-Nitrophenol (pKₐ ≈ 7.15) is slightly more acidic than o-nitrophenol (pKₐ ≈ 7.23) because intramolecular O—H···O=N hydrogen bonding stabilizes neutral o-nitrophenol and hinders proton loss; both beat m-nitrophenol (pKₐ ≈ 8.35, −I only). Thus Statement I is true.',
      'Statement II: Lucas reagent (anhydrous ZnCl₂ + conc. HCl) relies on carbocation formation: 3° alcohols give immediate turbidity, 2° alcohols take ~5–10 minutes, and 1° ethanol shows no turbidity at room temperature. Thus Statement II is false.',
    ],
    trapNote:
      'Ortho-effect does NOT make o-nitrophenol stronger than p-nitrophenol; chelated intramolecular H-bonding makes o-nitrophenol slightly less acidic than the para isomer.',
  },

  /* ==================== PYQ-44: Ascending acidity of 5 OH compounds ==================== */
  {
    id: 'u9-pyq-44',
    pdfNumber: 'PYQ-44',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Ascending Acidity Order Across Alcohol & Substituted Phenols',
    prompt:
      'Identify the ascending order of acidity of the —OH group in:\nA = Butan-1-ol (Bu—OH) · B = p-Nitrophenol · C = p-Methoxyphenol · D = Phenol · E = 2,4-Dinitrophenol.',
    promptVisualKey: 'pyq44-prompt',
    solutionVisualKey: 'pyq44-sol',
    options: [
      {
        letter: 'A',
        label: 'A < D < C < B < E',
        sublabel: 'Places p-methoxyphenol above phenol',
      },
      {
        letter: 'B',
        label: 'C < A < D < B < E',
        sublabel: 'Ranks aromatic phenol derivative below aliphatic alcohol',
      },
      {
        letter: 'C',
        label: 'C < D < B < A < E',
        sublabel: 'Places aliphatic Bu—OH above p-nitrophenol',
      },
      {
        letter: 'D',
        label: 'A < C < D < B < E',
        sublabel: 'Bu—OH < p-MeO-phenol (+M) < Phenol < p-NO₂ < 2,4-(NO₂)₂',
      },
    ],
    correctLetters: ['D'],
    hint: 'Remember that resonance-stabilized phenoxides are far more acidic than aliphatic alkoxides, and an electron-donating —OMe weakens phenol relative to unsubstituted phenol.',
    verdict:
      'Acidity rises cleanly from aliphatic Bu—OH (compound A) to +M p-methoxyphenol (compound C), phenol (compound D), p-nitrophenol (compound B), and 2,4-dinitrophenol (compound E).',
    solutionSteps: [
      'Compound A (Bu—OH, pKₐ ≈ 16): No resonance stabilization of BuO⁻ → weakest acid.',
      'Compound C (p-Methoxyphenol, pKₐ ≈ 10.2): Phenoxide benefits from ring resonance, but the para —OCH₃ group donates electron density (+M > −I), slightly weakening acidity compared to phenol.',
      'Compound D (Phenol, pKₐ ≈ 10.0): Unsubstituted baseline phenoxide.',
      'Compound B (p-Nitrophenol, pKₐ ≈ 7.15) and compound E (2,4-Dinitrophenol, pKₐ ≈ 4.1): One and two ortho/para —NO₂ groups delocalize the negative charge strongly by −M and −I.',
      'Ascending order: A < C < D < B < E.',
    ],
    trapNote:
      'Para —OCH₃ behaves as an electron donor overall (+M > −I), making p-methoxyphenol slightly less acidic than parent phenol.',
  },

  /* ==================== PYQ-45: Acrylonitrile + HO-CH2-CH2-SH ==================== */
  {
    id: 'u9-pyq-45',
    pdfNumber: 'PYQ-45',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chemoselective Nucleophilic Addition of 2-Mercaptoethanol',
    prompt:
      'Predict the major product when acrylonitrile (CH₂=CH—CN) reacts with 2-mercaptoethanol (HO—CH₂—CH₂—SH):',
    promptVisualKey: 'pyq45-prompt',
    solutionVisualKey: 'pyq45-sol',
    options: [
      {
        letter: 'A',
        label: 'HS—CH₂—CH₂—O—CH₂—CH₂—CN',
        sublabel: 'Oxygen attacks instead of much softer, more nucleophilic sulfur',
        visualKey: 'pyq45-opt-a',
      },
      {
        letter: 'B',
        label: 'HO—CH₂—CH₂—S—CH₂—CH₂—CN',
        sublabel: 'Thiol —SH undergoes 1,4-Michael addition to β-carbon; —OH remains free',
        visualKey: 'pyq45-opt-b',
      },
      {
        letter: 'C',
        label: 'CH₂=CH—C(=NH)—O—CH₂—CH₂—SH',
        sublabel: 'Oxygen addition to nitrile instead of conjugated β-carbon',
        visualKey: 'pyq45-opt-c',
      },
      {
        letter: 'D',
        label: 'CH₂=CH—C(=NH)—S—CH₂—CH₂—OH',
        sublabel: '1,2-Addition to —CN instead of conjugate 1,4-addition',
        visualKey: 'pyq45-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare the nucleophilicity and softness of —SH versus —OH toward the β-carbon of an α,β-unsaturated nitrile (soft Michael acceptor).',
    verdict:
      'The softer, stronger thiol nucleophile (—SH) selectively attacks the β-carbon of acrylonitrile in a conjugate 1,4-addition to give HO—CH₂—CH₂—S—CH₂—CH₂—CN.',
    solutionSteps: [
      '2-Mercaptoethanol (HO—CH₂—CH₂—SH) possesses two nucleophilic groups: —OH and —SH.',
      'Sulfur is larger, more polarizable, and less tightly solvated than oxygen, making —SH both a far stronger nucleophile and a soft donor.',
      'Acrylonitrile (CH₂=CH—CN) is an activated α,β-unsaturated acceptor whose β-CH₂ carbon is a classic soft Michael electrophile.',
      'Conjugate 1,4-addition by —SH gives HO—CH₂—CH₂—S—CH₂—CH₂—CN while leaving the —OH group unreacted.',
    ],
    trapNote:
      'When —SH and —OH compete inside the same molecule for an alkylating or Michael acceptor electrophile, —SH always outcompetes —OH.',
  },

  /* ==================== PYQ-46: o-chlorophenol vs p-fluorophenol vs m-ethylphenol ==================== */
  {
    id: 'u9-pyq-46',
    pdfNumber: 'PYQ-46',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Ortho/Para Halo-Phenols vs. Alkylphenol Acidity',
    prompt:
      'Assertion A: The order of acidic nature of the three substituted phenols shown is A > B > C (A = o-chlorophenol, B = p-fluorophenol, C = m-ethylphenol).\nReason R: Fluoro is a stronger electron-withdrawing group than chloro.\nChoose the correct option.',
    promptVisualKey: 'pyq46-prompt',
    solutionVisualKey: 'pyq46-sol',
    options: [
      {
        letter: 'A',
        label: 'Both A and R are true but R is NOT the correct explanation of A',
        sublabel: 'A > B comes from proximity of o-Cl (−I) and strong p-F (+M), not F > Cl',
      },
      {
        letter: 'B',
        label: 'A is false but R is true',
        sublabel: 'o-Chlorophenol is genuinely stronger than p-fluorophenol',
      },
      {
        letter: 'C',
        label: 'A is true but R is false',
        sublabel: 'Fluorine definitely has higher −I than chlorine',
      },
      {
        letter: 'D',
        label: 'Both A and R are true and R is the correct explanation of A',
        sublabel: 'If F > Cl governed acidity directly, B would beat A',
      },
    ],
    correctLetters: ['A'],
    hint: 'Notice the positions! Chlorine is ORTHO (strong distance-dependent −I), whereas fluorine is PARA (significant +M 2p–2p back-donation into the ring).',
    verdict:
      'Both Assertion A and Reason R are factually true, but Reason R does not explain Assertion A because distance-dependent ortho −I of Cl outweighs para F (whose +M donation opposes its −I).',
    solutionSteps: [
      'Assertion A: o-Chlorophenol (compound A, pKₐ ≈ 8.56) is more acidic than p-fluorophenol (compound B, pKₐ ≈ 9.89), which is more acidic than +I-donating m-ethylphenol (compound C, pKₐ ≈ 10.1) → A > B > C is true.',
      'Reason R: By electronegativity, —F exerts a stronger inductive (−I) pull than —Cl → R is also true.',
      'Why R does NOT explain A: If inductive pull alone controlled the order, p-fluorophenol would beat chlorophenol. In reality, ortho-Cl sits two bonds from O⁻ (intense −I), whereas para-F suffers strong +M 2p–2p π-donation that partially cancels its −I effect.',
    ],
    trapNote:
      'Always check ring position before applying halogen −I rankings: para-F has strong +M overlap with carbon 2p orbitals, weakening acidity relative to ortho- or meta-halophenols.',
  },

  /* ==================== PYQ-47: 2,5-dimethylphenol + NaNO2/HCl -> NH4SH/H2O ==================== */
  {
    id: 'u9-pyq-47',
    pdfNumber: 'PYQ-47',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Para-Nitrosation of a Phenol Followed by Ammonium Sulfide Reduction',
    prompt:
      'Identify the major compound B formed when 2,5-dimethylphenol reacts with NaNO₂ / HCl (forming A), followed by NH₄SH / H₂O:',
    promptVisualKey: 'pyq47-prompt',
    solutionVisualKey: 'pyq47-sol',
    options: [
      {
        letter: 'A',
        label: '4-Amino-2,5-dimethylphenol',
        sublabel: 'para-NO⁺ insertion followed by —NO → —NH₂ reduction',
        visualKey: 'pyq47-opt-a',
      },
      {
        letter: 'B',
        label: '2,5-Dimethylbenzenethiol',
        sublabel: 'NH₄SH reduces N=O; it does not replace phenolic —OH with —SH',
        visualKey: 'pyq47-opt-b',
      },
      {
        letter: 'C',
        label: '2,5-Dimethyl-4-mercaptophenol',
        sublabel: 'Confuses sulfide reduction with SH nucleophilic substitution',
        visualKey: 'pyq47-opt-c',
      },
      {
        letter: 'D',
        label: '1,4-Dimethylbenzene (p-xylene)',
        sublabel: 'Removes both oxygen and nitrogen functionalities',
        visualKey: 'pyq47-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'NaNO₂ + HCl generates the nitrosonium ion (NO⁺), which performs electrophilic aromatic substitution para to —OH; NH₄SH is a selective reducing agent.',
    verdict:
      'Electrophilic nitrosation occurs para to the phenolic —OH group to give 2,5-dimethyl-4-nitrosophenol (compound A), which NH₄SH/H₂O reduces to 4-amino-2,5-dimethylphenol (compound B).',
    solutionSteps: [
      'Step 1 (NaNO₂ / HCl): Generates the electrophile NO⁺ (nitrosonium ion), which attacks the strongly activated ring para to the —OH group (the open C4 position) to form 2,5-dimethyl-4-nitrosophenol (compound A).',
      'Step 2 (NH₄SH / H₂O): Ammonium hydrosulfide reduces the —N=O (nitroso / quinone oxime) group smoothly into a primary aromatic amine (—NH₂).',
      'Thus major product B is 4-amino-2,5-dimethylphenol.',
    ],
    trapNote:
      'NaNO₂/HCl reacts with phenols via electrophilic C-nitrosation (not diazotization, since there is no —NH₂ yet!), and NH₄SH serves as a 6-electron reducing agent rather than a sulfur nucleophile.',
  },

  /* ==================== PYQ-48: Butan-2-ol + NaI/H3PO4 -> Mg/ether -> D2O ==================== */
  {
    id: 'u9-pyq-48',
    pdfNumber: 'PYQ-48',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Alcohol-to-Deuterated Alkane via Grignard Quenching with D₂O',
    prompt:
      'Determine the product [X] formed in the sequence:\nH₃C—CH₂—CH(OH)—CH₃ → (i) NaI, H₃PO₄ → (ii) Mg, Dry ether → (iii) D₂O → [X].',
    promptVisualKey: 'pyq48-prompt',
    solutionVisualKey: 'pyq48-sol',
    options: [
      {
        letter: 'A',
        label: 'H₃C—CH₂—CH(OH)—CH₃ (no reaction)',
        sublabel: 'Ignores iodide formation and Grignard sequence',
        visualKey: 'pyq48-opt-a',
      },
      {
        letter: 'B',
        label: 'H₃C—CH₂—CHD—CH₃',
        sublabel: '2-Deuteriobutane formed by D₂O quenching of sec-BuMgI',
        visualKey: 'pyq48-opt-b',
      },
      {
        letter: 'C',
        label: 'H₃C—CH=CH—CH₃',
        sublabel: 'Assumes elimination rather than halogenation/Grignard',
        visualKey: 'pyq48-opt-c',
      },
      {
        letter: 'D',
        label: 'H₃C—CH₂—CH=CH₂',
        sublabel: 'Assumes Hofmann elimination',
        visualKey: 'pyq48-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'NaI + H₃PO₄ generates HI in situ without oxidizing I⁻; track where Mg inserts and where D⁺ lands on quenching.',
    verdict:
      'Butan-2-ol turns into 2-iodobutane, forms sec-butylmagnesium iodide with Mg, and abstracts D⁺ from D₂O to yield 2-deuteriobutane.',
    solutionSteps: [
      'Step (i) (NaI, H₃PO₄): Non-oxidizing H₃PO₄ converts NaI into HI in situ, substituting —OH with —I to give 2-iodobutane.',
      'Step (ii) (Mg, dry ether): Magnesium inserts into the C2—I bond to form the nucleophilic Grignard reagent CH₃CH₂CH(MgI)CH₃.',
      'Step (iii) (D₂O): The strongly basic carbanion equivalent abstracts D⁺ from heavy water, installing deuterium cleanly at C2 to give CH₃—CH₂—CHD—CH₃.',
    ],
    trapNote:
      'H₃PO₄ + NaI is used specifically instead of conc. H₂SO₄ + NaI so iodide is not oxidized to I₂—meaning clean substitution rather than dehydration occurs.',
  },

  /* ==================== PYQ-49: EAS rate order (c < a < b < d) ==================== */
  {
    id: 'u9-pyq-49',
    pdfNumber: 'PYQ-49',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Electrophilic Aromatic Substitution Rate Across Fused Rings',
    prompt:
      'Arrange the following bicyclic aromatic compounds (a, b, c, d) in increasing order of rate of aromatic electrophilic substitution (EAS) reaction:',
    promptVisualKey: 'pyq49-prompt',
    solutionVisualKey: 'pyq49-sol',
    options: [
      {
        letter: 'A',
        label: 'd, b, a, c',
        sublabel: 'Lists decreasing rate instead of increasing rate',
      },
      {
        letter: 'B',
        label: 'b, c, a, d',
        sublabel: 'Places strongly activated phenol before deactivated ketone',
      },
      {
        letter: 'C',
        label: 'c, a, b, d',
        sublabel: 'α-Tetralone (−M) < benzylic —OH (+I) < phenolic —OH (+M) < chroman-8-ol (two +M oxygens)',
      },
      {
        letter: 'D',
        label: 'd, b, c, a',
        sublabel: 'Decreasing order with c and a swapped',
      },
    ],
    correctLetters: ['C'],
    hint: 'Focus exclusively on which groups are attached DIRECTLY to the benzene ring in each structure: −M C=O, saturated alkyl/benzylic carbon, one +M —OH, or two +M oxygens (—OH and —O—).',
    verdict:
      'Increasing EAS rate follows aromatic ring electron density: c (carbonyl-deactivated α-tetralone) < a (weakly alkyl-activated benzylic alcohol) < b (phenol + alkyl ring) < d (chroman-8-ol with two +M oxygens).',
    solutionSteps: [
      'Compound c (α-tetralone): The C=O group sits directly on the benzene ring, withdrawing electron density via −M and −I → slowest EAS rate.',
      'Compound a (tetralin-1-ol): The —OH is separated by an sp³ benzylic carbon (weak −I), while the ring carries only saturated sp³ alkyl carbons → mildly activated, faster than c.',
      'Compound b (5,6,7,8-tetrahydronaphthalen-1-ol): The —OH sits directly on the benzene ring (+M donor) plus two alkyl bridges → strongly activated.',
      'Compound d (chroman-8-ol): Bears BOTH a direct phenolic —OH (+M) and a direct ring —O— ether oxygen (+M) → highest electron density and fastest EAS rate.',
      'Increasing order: c < a < b < d.',
    ],
    trapNote:
      'Always read whether the question asks for increasing or decreasing order; d > b > a > c reversed is c, a, b, d.',
  },

  /* ==================== PYQ-50: Acidity order CH3OH, t-BuOH, PhOH, p-MeOPhOH, p-NO2PhOH ==================== */
  {
    id: 'u9-pyq-50',
    pdfNumber: 'PYQ-50',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Ranking Five Alcohols & Phenols by Decreasing Acidity',
    prompt:
      'Identify the correct decreasing order of acidity for the following hydroxyl compounds:\nA = CH₃OH · B = (CH₃)₃COH · C = Phenol · D = p-Methoxyphenol · E = p-Nitrophenol.',
    promptVisualKey: 'pyq50-prompt',
    solutionVisualKey: 'pyq50-sol',
    options: [
      {
        letter: 'A',
        label: 'E > C > D > A > B',
        sublabel: 'p-NO₂-phenol > Phenol > p-MeO-phenol > CH₃OH > (CH₃)₃COH',
      },
      {
        letter: 'B',
        label: 'D > E > C > A > B',
        sublabel: 'Confuses +M —OMe with −M —NO₂',
      },
      {
        letter: 'C',
        label: 'E > D > C > B > A',
        sublabel: 'Both ranks +M —OMe above phenol and puts 3° alcohol above MeOH',
      },
      {
        letter: 'D',
        label: 'C > E > D > B > A',
        sublabel: 'Fails to recognize —NO₂ stabilization and alkoxide +I order',
      },
    ],
    correctLetters: ['A'],
    hint: 'Place all three resonance-stabilized phenols ahead of both aliphatic alcohols, then order substituents by −M (strongest), H, and +M (weakest among phenols), and compare 1°/MeOH vs. 3° alkoxide.',
    verdict:
      'Decreasing acidity is E (p-nitrophenol) > C (phenol) > D (p-methoxyphenol) > A (methanol) > B (tert-butanol).',
    solutionSteps: [
      'Phenols vs. alcohols: Conjugate phenoxides enjoy delocalization over the benzene ring, making E, C, and D far more acidic than aliphatic alcohols A and B.',
      'Among phenols: −M/−I of —NO₂ stabilizes phenoxide most (E > C), while +M of para —OCH₃ destabilizes phenoxide relative to H (C > D).',
      'Among aliphatic alcohols: Three +I methyl groups in (CH₃)₃CO⁻ destabilize the alkoxide and hinder solvation far more than CH₃O⁻, so CH₃OH (A, pKₐ 15.5) > (CH₃)₃COH (B, pKₐ 18).',
      'Full decreasing order: E > C > D > A > B.',
    ],
    trapNote:
      'Don’t forget that methanol (15.5) is more acidic than water (15.7) and markedly more acidic than tert-butanol (~18).',
  },

  /* ==================== PYQ-51: Incorrect method of preparation for alcohols ==================== */
  {
    id: 'u9-pyq-51',
    pdfNumber: 'PYQ-51',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Identifying the Non-Alcohol Synthesis Route',
    prompt: 'The incorrect method for the preparation of alcohols among the following is:',
    solutionVisualKey: 'pyq51-sol',
    options: [
      {
        letter: 'A',
        label: 'Hydroboration–oxidation of an alkene',
        sublabel: 'Cleanly gives anti-Markovnikov alcohols',
      },
      {
        letter: 'B',
        label: 'Reaction of a ketone with RMgBr followed by hydrolysis',
        sublabel: 'Standard synthesis of 3° alcohols',
      },
      {
        letter: 'C',
        label: 'Ozonolysis of an alkene',
        sublabel: 'Cleaves C=C into carbonyls (aldehydes/ketones), not alcohols',
      },
      {
        letter: 'D',
        label: 'Reaction of an alkyl halide with aqueous NaOH',
        sublabel: 'Hydrolyzes R—X to R—OH',
      },
    ],
    correctLetters: ['C'],
    hint: 'Check what functional group reductive (Zn/H₂O) or oxidative (H₂O₂) ozonolysis of a C=C double bond produces.',
    verdict:
      'Ozonolysis cleaves C=C bonds into aldehydes, ketones, or carboxylic acids—not alcohols—so it is the incorrect method.',
    solutionSteps: [
      'Hydroboration–oxidation (BH₃, H₂O₂/OH⁻) hydrates alkenes cleanly to alcohols.',
      'Ketone + RMgBr followed by H₃O⁺ hydrolysis yields 3° alcohols.',
      'Alkyl halide + aqueous NaOH undergoes nucleophilic substitution to yield alcohols (alcoholic KOH causes elimination instead).',
      'Ozonolysis (O₃, then Zn/H₂O) splits C=C into aldehydes and/or ketones rather than alcohols.',
    ],
    trapNote:
      'Aqueous NaOH converts R—X to alcohols, whereas alcoholic KOH gives alkenes—here the distractor is aqueous NaOH (valid alcohol prep), leaving ozonolysis clearly wrong.',
  },

  /* ==================== PYQ-52: Suitable reaction condition for anisole ==================== */
  {
    id: 'u9-pyq-52',
    pdfNumber: 'PYQ-52',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Williamson Ether Condition for Methyl Phenyl Ether (Anisole)',
    prompt: 'A suitable reaction condition for the preparation of methyl phenyl ether (anisole) is:',
    promptVisualKey: 'pyq52-prompt',
    solutionVisualKey: 'pyq52-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzene, MeBr',
        sublabel: 'Gives toluene (needs AlCl₃ too); cannot install —O—',
      },
      {
        letter: 'B',
        label: 'PhO⁻Na⁺, MeBr',
        sublabel: 'Clean Sₙ2 methylation of sodium phenoxide',
      },
      {
        letter: 'C',
        label: 'Ph—Br, MeO⁻Na⁺',
        sublabel: 'Aryl halide C(sp²)—Br does not undergo Sₙ2',
      },
      {
        letter: 'D',
        label: 'PhO⁻Na⁺, MeOH',
        sublabel: 'Proton transfer only; no leaving group for alkylation',
      },
    ],
    correctLetters: ['B'],
    hint: 'To build an aryl alkyl ether via Williamson synthesis, which partner MUST carry the halogen leaving group: the sp² aryl ring or the sp³ alkyl group?',
    verdict:
      'Sodium phenoxide reacting with methyl bromide (PhO⁻Na⁺ + MeBr) undergoes smooth Sₙ2 displacement to give anisole.',
    solutionSteps: [
      'Williamson synthesis of Ph—O—CH₃ requires Sₙ2 attack of a nucleophile onto an sp³ carbon bearing a good leaving group.',
      'In Ph—Br + MeO⁻Na⁺, the C(sp²)—Br bond has partial double-bond character and blocks backside Sₙ2 attack completely.',
      'Therefore, the aromatic fragment must serve as the nucleophile (PhO⁻Na⁺) and the methyl fragment as the unhindered electrophile (MeBr).',
    ],
    trapNote:
      'Always check the hybridization of the C—X carbon in Williamson problems: sp² aryl and vinyl halides fail completely.',
  },

  /* ==================== PYQ-53: Butan-1-ol vs ethoxyethane boiling point ==================== */
  {
    id: 'u9-pyq-53',
    pdfNumber: 'PYQ-53',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Boiling Point Gap Between Constitutional Isomers C₄H₁₀O',
    prompt:
      'Assertion A: Butan-1-ol has a higher boiling point than ethoxyethane.\nReason R: Extensive hydrogen bonding leads to stronger association of molecules.\nChoose the correct option.',
    solutionVisualKey: 'pyq53-sol',
    options: [
      {
        letter: 'A',
        label: 'A is false but R is true',
        sublabel: 'Alcohols always boil higher than isomeric ethers',
      },
      {
        letter: 'B',
        label: 'Both A and R are true but R is NOT the correct explanation of A',
        sublabel: 'Intermolecular H-bonding directly causes the b.p. jump',
      },
      {
        letter: 'C',
        label: 'Both A and R are true and R is the correct explanation of A',
        sublabel: '117 °C vs. 35 °C directly driven by —OH···O H-bonds',
      },
      {
        letter: 'D',
        label: 'A is true but R is false',
        sublabel: 'Alcohols genuinely exhibit extensive H-bonding',
      },
    ],
    correctLetters: ['C'],
    hint: 'Both butan-1-ol and ethoxyethane share the molecular formula C₄H₁₀O (74 g mol⁻¹); what extra intermolecular force does only butan-1-ol possess?',
    verdict:
      'Both Assertion A and Reason R are true, and Reason R is the direct explanation: extensive intermolecular H-bonding raises butan-1-ol’s boiling point (~117 °C) far above ethoxyethane (~35 °C).',
    solutionSteps: [
      'Butan-1-ol (CH₃CH₂CH₂CH₂OH) and ethoxyethane (C₂H₅OC₂H₅) are functional isomers with identical molar mass (74 g mol⁻¹).',
      'Butan-1-ol has an acidic O—H proton that builds extensive intermolecular O—H···O hydrogen bonds between molecules, requiring much more thermal energy to vaporize (b.p. ≈ 117 °C vs. 35 °C for ether).',
      'Thus both statements are true and R directly explains A.',
    ],
    trapNote:
      'With identical molecular weight, dipole differences alone are small; the ~80 °C boiling-point jump comes almost entirely from hydrogen bonding.',
  },

  /* ==================== PYQ-54: Water gas + cobalt catalyst ==================== */
  {
    id: 'u9-pyq-54',
    pdfNumber: 'PYQ-54',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Catalytic Hydrogenation of Water Gas (CO + H₂)',
    prompt: 'Water gas (CO + H₂) on reacting with hydrogen over a cobalt catalyst forms:',
    promptVisualKey: 'pyq54-prompt',
    solutionVisualKey: 'pyq54-sol',
    options: [
      {
        letter: 'A',
        label: 'Methanoic acid',
        sublabel: 'HCOOH (would require extra oxygen)',
      },
      {
        letter: 'B',
        label: 'Methanol',
        sublabel: 'Wood spirit: CO + 2 H₂ → CH₃OH',
      },
      {
        letter: 'C',
        label: 'Methanal',
        sublabel: 'HCHO (1 mol H₂ intermediate, not isolated here)',
      },
      {
        letter: 'D',
        label: 'Ethanol',
        sublabel: 'C₂ alcohol requires C–C coupling',
      },
    ],
    correctLetters: ['B'],
    hint: 'Count the carbons and oxygens in CO + 2 H₂: one C and one O stay bonded while hydrogen reduces carbon down to a 1-carbon alcohol.',
    verdict:
      'Catalytic hydrogenation of water gas (CO + 2 H₂) yields methanol (CH₃OH), historically called wood spirit.',
    solutionSteps: [
      'Water gas is an equimolar mixture of carbon monoxide and hydrogen (CO + H₂).',
      'In the classic industrial synthesis of methanol (wood spirit), CO + 2 H₂ combines over a metal-oxide/cobalt catalyst at elevated temperature and pressure: CO(g) + 2 H₂(g) → CH₃OH(l).',
      'No C—C bond forms (ruling out ethanol), and complete reduction reaches the alcohol oxidation state (methanol).',
    ],
    trapNote:
      'CO has only one carbon, so simple catalytic hydrogenation gives the C₁ alcohol methanol—never ethanol.',
  },

  /* ==================== PYQ-55: Strongest acid among m-substituted phenols ==================== */
  {
    id: 'u9-pyq-55',
    pdfNumber: 'PYQ-55',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acidity Comparison Among meta-Substituted Phenols',
    prompt: 'Identify the strongest acid among the following phenols:',
    solutionVisualKey: 'pyq55-sol',
    options: [
      {
        letter: 'A',
        label: 'm-Cresol (3-methylphenol)',
        sublabel: 'Weak +I methyl donor slightly destabilizes phenoxide',
        visualKey: 'pyq55-opt-a',
      },
      {
        letter: 'B',
        label: 'm-Nitrophenol',
        sublabel: 'Strongest −I electron withdrawal stabilizes phenoxide',
        visualKey: 'pyq55-opt-b',
      },
      {
        letter: 'C',
        label: 'Phenol',
        sublabel: 'Unsubstituted baseline (pKₐ ≈ 10.0)',
        visualKey: 'pyq55-opt-c',
      },
      {
        letter: 'D',
        label: 'm-Chlorophenol',
        sublabel: 'Moderate −I withdrawal (weaker than —NO₂)',
        visualKey: 'pyq55-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'At the meta position, resonance (±M) does not reach the oxygen directly; compare the pure inductive (−I vs. +I) power of —NO₂, —Cl, —H, and —CH₃.',
    verdict:
      'm-Nitrophenol (pKₐ ≈ 8.3) is the strongest acid because —NO₂ exerts a much stronger −I pull than —Cl (pKₐ ≈ 9.0), —H (10.0), or +I —CH₃ (10.1).',
    solutionSteps: [
      'From the meta position, groups communicate primarily through the σ-framework via inductive effects.',
      'Order of inductive withdrawal (−I): —NO₂ > —Cl > —H > —CH₃ (+I donor).',
      'Thus conjugate-base phenoxide stabilization follows: m-nitrophenol (pKₐ 8.3) > m-chlorophenol (pKₐ 9.0) > phenol (pKₐ 10.0) > m-cresol (pKₐ 10.1).',
    ],
    trapNote:
      'Even without −M resonance from the meta position, —NO₂ still carries a full formal positive charge on nitrogen, giving it far stronger −I than —Cl.',
  },

  /* ==================== PYQ-56: Kinetic graph for Ph3C-Cl + OH- in pyridine ==================== */
  {
    id: 'u9-pyq-56',
    pdfNumber: 'PYQ-56',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Rate-Law Graph for Sₙ1 Hydrolysis of Triphenylmethyl Chloride',
    prompt:
      'Which graph correctly represents the kinetics of the reaction:\n(C₆H₅)₃C—Cl + OH⁻ (Pyridine) → (C₆H₅)₃C—OH?',
    promptVisualKey: 'pyq56-prompt',
    solutionVisualKey: 'pyq56-sol',
    options: [
      {
        letter: 'A',
        label: 'Rate rises linearly through origin vs. [(C₆H₅)₃C—Cl]',
        sublabel: 'First-order Sₙ1 rate = k[(C₆H₅)₃C—Cl]',
        visualKey: 'pyq56-opt-a',
      },
      {
        letter: 'B',
        label: 'Rate rises linearly through origin vs. [OH⁻]',
        sublabel: 'Assumes Sₙ2 dependence on [OH⁻] (wrong for 3° trityl)',
        visualKey: 'pyq56-opt-b',
      },
      {
        letter: 'C',
        label: 'Rate rises linearly through origin vs. [Pyridine]',
        sublabel: 'Assumes rate depends on base concentration',
        visualKey: 'pyq56-opt-c',
      },
      {
        letter: 'D',
        label: 'Rate stays constant (horizontal) vs. [(C₆H₅)₃C—Cl]',
        sublabel: 'Zero-order in substrate (incorrect)',
        visualKey: 'pyq56-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Identify whether sterically hindered, triply benzylic (C₆H₅)₃C—Cl reacts via Sₙ1 or Sₙ2, then read which concentrations appear in its rate law.',
    verdict:
      'Triphenylmethyl chloride reacts via Sₙ1 through the resonance-stabilized (C₆H₅)₃C⁺ carbocation, so rate = k[(C₆H₅)₃C—Cl]—linear through the origin against [(C₆H₅)₃C—Cl].',
    solutionSteps: [
      '(C₆H₅)₃C—Cl is both sterically blocked from backside Sₙ2 attack and stabilized by three phenyl rings upon ionization to the trityl carbocation (C₆H₅)₃C⁺.',
      'The slow rate-determining step is unimolecular C—Cl ionization: rate = k[(C₆H₅)₃C—Cl]¹.',
      'Therefore the rate is first-order in [(C₆H₅)₃C—Cl] (linear positive slope through the origin) and zero-order (horizontal) in [OH⁻] and [Pyridine].',
    ],
    trapNote:
      'Seeing OH⁻ and Pyridine often tricks students into writing Sₙ2 second-order kinetics; remember a 3° tri-aryl halide ionizes via Sₙ1.',
  },

  /* ==================== PYQ-57: Decreasing order of dehydration of 4 alcohols ==================== */
  {
    id: 'u9-pyq-57',
    pdfNumber: 'PYQ-57',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dehydration Rate Driven by Aromaticity vs. Allylic Resonance',
    prompt:
      'Choose the decreasing order of acid-catalyzed dehydration rate for alcohols a, b, c, and d:\na = Phenol · b = Cyclohexa-2,4-dien-1-ol · c = Cyclohexanol · d = Cyclohex-2-en-1-ol.',
    promptVisualKey: 'pyq57-prompt',
    solutionVisualKey: 'pyq57-sol',
    options: [
      {
        letter: 'A',
        label: 'd > b > c > a',
        sublabel: 'Misses aromatic driving force of cyclohexadienol b',
      },
      {
        letter: 'B',
        label: 'b > d > c > a',
        sublabel: 'Dienol → Benzene (aromatic!) > Enol (allylic) > Cyclohexanol > Phenol (inert)',
      },
      {
        letter: 'C',
        label: 'a > d > b > c',
        sublabel: 'Wrongly puts phenolic C(sp²)–OH fastest',
      },
      {
        letter: 'D',
        label: 'b > a > d > c',
        sublabel: 'Overlooks partial double-bond C—OH in phenol',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare carbocation / transition-state stability upon losing H₂O: which product turns fully aromatic, which cation is allylic, and which —OH sits on an sp² ring carbon?',
    verdict:
      'Decreasing dehydration rate is b (cyclohexa-2,4-dien-1-ol → aromatic benzene) > d (allylic cation / conjugated diene) > c (unconjugated 2° cyclohexanol) > a (phenol resists dehydration).',
    solutionSteps: [
      'Alcohol b (cyclohexa-2,4-dien-1-ol): Protonation and loss of H₂O forms a doubly allylic pentadienyl cation that immediately aromatizes into benzene (+150 kJ mol⁻¹ aromatic stabilization) → fastest.',
      'Alcohol d (cyclohex-2-en-1-ol): Forms a resonance-stabilized allylic carbocation leading to conjugated 1,3-cyclohexadiene → second fastest.',
      'Alcohol c (cyclohexanol): Passes through an unstabilized 2° cyclohexyl carbocation → slower.',
      'Compound a (phenol): Its C(sp²)—OH bond has partial double-bond character and would yield an unstable phenyl cation → does not dehydrate.',
      'Decreasing order: b > d > c > a.',
    ],
    trapNote:
      'Never rank phenol as reactive in acid-catalyzed dehydration: C(sp²)—OH cannot leave as H₂O.',
  },

  /* ==================== PYQ-58: C6H6O + Br2 in low-polarity solvent ==================== */
  {
    id: 'u9-pyq-58',
    pdfNumber: 'PYQ-58',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Bromination of Phenol in Low-Polarity Solvent (CS₂)',
    prompt:
      'An organic compound A (empirical/molecular formula C₆H₆O) burns with a sooty flame. Treating A with bromine in a low-polarity solvent gives a high yield of B. Identify B.',
    promptVisualKey: 'pyq58-prompt',
    solutionVisualKey: 'pyq58-sol',
    options: [
      {
        letter: 'A',
        label: '2-Bromophenol (o-bromophenol)',
        sublabel: 'Minor regioisomer due to ortho steric hindrance & H-bonding',
        visualKey: 'pyq58-opt-a',
      },
      {
        letter: 'B',
        label: '4-Bromo-2-ethylbromobenzene',
        sublabel: 'Does not match C₆H₆O skeleton',
        visualKey: 'pyq58-opt-b',
      },
      {
        letter: 'C',
        label: '(2-Bromoethoxy)benzene',
        sublabel: 'Incorrect ether transformation',
        visualKey: 'pyq58-opt-c',
      },
      {
        letter: 'D',
        label: '4-Bromophenol (p-bromophenol)',
        sublabel: 'Monobromination in CS₂/CHCl₃ favors unhindered para position',
        visualKey: 'pyq58-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Identify aromatic C₆H₆O first (sooty flame = aromatic ring), then distinguish aqueous tribromination (Br₂/H₂O) from monobromination in CS₂/CHCl₃.',
    verdict:
      'Aromatic C₆H₆O is phenol; in a low-polarity solvent like CS₂, phenol does not ionize to phenoxide and undergoes monobromination predominantly at the less hindered para position to give 4-bromophenol.',
    solutionSteps: [
      'A burning compound with formula C₆H₆O and a sooty flame (high C:H ratio) is phenol (C₆H₅OH).',
      'In water (polar protic), phenol partially ionizes to strongly activating phenoxide (—O⁻), giving 2,4,6-tribromophenol immediately.',
      'In a low-polarity solvent (CS₂, CHCl₃, or CCl₄), phenol remains neutral and Br₂ is less polarized, slowing reactivity to monobromination where para attack dominates (> 80%) over sterically hindered ortho attack → 4-bromophenol.',
    ],
    trapNote:
      'Do not confuse Br₂/H₂O (2,4,6-tribromophenol) with Br₂/CS₂ (major 4-bromophenol monobromide).',
  },

  /* ==================== PYQ-59: pKa order phenol, p-NMe2-phenol, p-NO2-phenol, p-iPr-phenol ==================== */
  {
    id: 'u9-pyq-59',
    pdfNumber: 'PYQ-59',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Ordering pKₐ Values of para-Substituted Phenols',
    prompt:
      'Select the correct order of pKₐ values for the following phenols:\na = Phenol · b = 4-(Dimethylamino)phenol · c = 4-Nitrophenol · d = 4-Isopropylphenol.',
    promptVisualKey: 'pyq59-prompt',
    solutionVisualKey: 'pyq59-sol',
    options: [
      {
        letter: 'A',
        label: 'a > b > c > d',
        sublabel: 'Fails to correlate +M/−I with higher/lower pKₐ',
      },
      {
        letter: 'B',
        label: 'c > a > d > b',
        sublabel: 'Lists acidity order (Kₐ) instead of pKₐ order',
      },
      {
        letter: 'C',
        label: 'b > d > a > c',
        sublabel: 'Highest pKₐ (weakest acid): +M (NMe₂) > +I (i-Pr) > H > −M (NO₂)',
      },
      {
        letter: 'D',
        label: 'b > a > d > c',
        sublabel: 'Ignores +I electron donation from para-isopropyl group',
      },
    ],
    correctLetters: ['C'],
    hint: 'First rank acid strength using electronic effects (—NO₂ > —H > —CH(CH₃)₂ > —N(CH₃)₂), then reverse the inequality because pKₐ runs opposite to acidity.',
    verdict:
      'Acidity order is c > a > d > b, so the decreasing pKₐ order is b (p-NMe₂, +M) > d (p-i-Pr, +I) > a (phenol) > c (p-NO₂, −M).',
    solutionSteps: [
      'Acidity increases as conjugate phenoxide is stabilized: c (p-NO₂, strong −M/−I) > a (H) > d (p-i-Pr, weak +I) > b (p-N(CH₃)₂, strong +M lone-pair donation destabilizes phenoxide most).',
      'Since lower acidity means higher pKₐ (= −log Kₐ), reverse the order.',
      'Result: b > d > a > c.',
    ],
    trapNote:
      'Two classic traps coincide here: strong +M —N(CH₃)₂ weakens phenol more than alkyl +I, and asking for pKₐ reverses the acidity inequalities.',
  },

  /* ==================== PYQ-60: 1-(1-methylcyclopentyl)ethan-1-ol + H3O+ ==================== */
  {
    id: 'u9-pyq-60',
    pdfNumber: 'PYQ-60',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acid-Catalyzed Ring Expansion & Dehydration of a Cyclopentyl Alcohol',
    prompt:
      'Identify the major product when 1-(1-methylcyclopentyl)ethan-1-ol is heated with aqueous acid (H₃O⁺):',
    promptVisualKey: 'pyq60-prompt',
    solutionVisualKey: 'pyq60-sol',
    options: [
      {
        letter: 'A',
        label: '1-Methyl-1-vinylcyclopentane',
        sublabel: 'Unrearranged Hofmann-type alkene (strained 5-ring)',
        visualKey: 'pyq60-opt-a',
      },
      {
        letter: 'B',
        label: '1,6-Dimethylcyclohex-1-ene',
        sublabel: 'Trisubstituted ring-expanded isomer',
        visualKey: 'pyq60-opt-b',
      },
      {
        letter: 'C',
        label: '1,2-Dimethylcyclohex-1-ene',
        sublabel: '5→6 ring expansion + Zaitsev tetra-substituted alkene',
        visualKey: 'pyq60-opt-c',
      },
      {
        letter: 'D',
        label: '1-Methyl-2-methylenecyclohexane',
        sublabel: 'Less substituted exocyclic double bond',
        visualKey: 'pyq60-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Loss of H₂O leaves a 2° carbocation directly adjacent to a strained 5-membered ring; trigger ring expansion to relieve strain and finish with Zaitsev elimination.',
    verdict:
      'Carbocation formation next to the 5-membered ring drives 5→6 ring expansion to a 3° carbocation, which loses H⁺ to give tetra-substituted 1,2-dimethylcyclohex-1-ene.',
    solutionSteps: [
      'Protonation of —OH and loss of H₂O gives a 2° carbocation at the side-chain carbon directly adjacent to C1 of the cyclopentane ring.',
      'A 1,2-C—C bond shift expands the 5-membered cyclopentane into an almost strain-free 6-membered cyclohexane ring, creating a stable 3° carbocation at C1 (adjacent to the C2 methyl group).',
      'Deprotonation between C1 and C2 follows Zaitsev’s rule to give the tetra-substituted, most stable alkene: 1,2-dimethylcyclohex-1-ene.',
    ],
    trapNote:
      'Always test for ring expansion whenever a carbocation forms at the α-position outside a 4- or 5-membered ring; expanding 5 → 6 both relieves angle/torsional strain and upgrades the cation from 2° to 3°.',
  },

  /* ==================== PYQ-61: Increasing order of pKa for 5 named phenols ==================== */
  {
    id: 'u9-pyq-61',
    pdfNumber: 'PYQ-61',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Increasing pKₐ Order Across Five Named Phenols',
    prompt:
      'Arrange the following phenols in increasing order of pKₐ:\nA = 2,4-Dinitrophenol · B = 4-Nitrophenol · C = 2,4,5-Trimethylphenol · D = Phenol · E = 3-Chlorophenol.',
    solutionVisualKey: 'pyq61-sol',
    options: [
      {
        letter: 'A',
        label: 'A, E, B, D, C',
        sublabel: 'Places meta-Cl (−I) as stronger acid than para-NO₂ (−M, −I)',
      },
      {
        letter: 'B',
        label: 'C, E, D, B, A',
        sublabel: 'Confuses pKₐ direction and EWG effects',
      },
      {
        letter: 'C',
        label: 'C, D, E, B, A',
        sublabel: 'Decreasing pKₐ (increasing acidity) instead of increasing pKₐ',
      },
      {
        letter: 'D',
        label: 'A, B, E, D, C',
        sublabel: 'Strongest acid (lowest pKₐ) → weakest acid (highest pKₐ)',
      },
    ],
    correctLetters: ['D'],
    hint: 'Lowest pKₐ belongs to the most strongly stabilized dinitrophenol, and highest pKₐ belongs to the electron-rich trimethylphenol.',
    verdict:
      'Increasing pKₐ runs from strongest acid to weakest acid: 2,4-dinitrophenol (compound A) < 4-nitrophenol (compound B) < 3-chlorophenol (compound E) < phenol (compound D) < 2,4,5-trimethylphenol (compound C).',
    solutionSteps: [
      'A (2,4-Dinitrophenol): Two −M/−I nitro groups at ortho and para → strongest acid, lowest pKₐ (≈ 4.1).',
      'B (4-Nitrophenol): One para −M/−I nitro group → pKₐ ≈ 7.15.',
      'E (3-Chlorophenol): Pure inductive −I pull from meta Cl → pKₐ ≈ 9.0.',
      'D (Phenol): Unsubstituted baseline → pKₐ ≈ 10.0.',
      'C (2,4,5-Trimethylphenol): Three electron-donating methyls (+I / hyperconjugation) destabilize phenoxide → weakest acid, highest pKₐ (≈ 10.9).',
      'Increasing pKₐ sequence: A, B, E, D, C.',
    ],
    trapNote:
      'Watch out for the reversed sequence C, D, E, B, A—that gives increasing acidity (decreasing pKₐ) instead of increasing pKₐ.',
  },

  /* ==================== PYQ-62: 2,2,6-trimethylcyclohexan-1-ol + conc. H2SO4, heat ==================== */
  {
    id: 'u9-pyq-62',
    pdfNumber: 'PYQ-62',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acid Dehydration & 1,2-Methyl Shift in 2,2,6-Trimethylcyclohexanol',
    prompt:
      'Find out the major alkene product when 2,2,6-trimethylcyclohexan-1-ol is heated with concentrated H₂SO₄:',
    promptVisualKey: 'pyq62-prompt',
    solutionVisualKey: 'pyq62-sol',
    options: [
      {
        letter: 'A',
        label: '1,3,3-Trimethylcyclohexene',
        sublabel: 'Unrearranged elimination product (trisubstituted only)',
        visualKey: 'pyq62-opt-a',
      },
      {
        letter: 'B',
        label: '2,4,4-Trimethylcyclohex-1-ene',
        sublabel: 'Regioisomer without methyl migration',
        visualKey: 'pyq62-opt-b',
      },
      {
        letter: 'C',
        label: '1-Methyl-2-methylenecyclohexane isomer',
        sublabel: 'Less substituted exocyclic alkene',
        visualKey: 'pyq62-opt-c',
      },
      {
        letter: 'D',
        label: '1,2,3-Trimethylcyclohex-1-ene',
        sublabel: '1,2-Methyl shift → 3° cation → tetra-substituted Zaitsev alkene',
        visualKey: 'pyq62-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Protonation at C1 leaves a 2° carbocation right next to a quaternary gem-dimethyl carbon (C2); shift a methyl to reach a 3° carbocation and form the tetra-substituted double bond.',
    verdict:
      'A 1,2-methyl shift from the quaternary C2 carbon generates a 3° carbocation, which eliminates a proton to yield the tetra-substituted alkene 1,2,3-trimethylcyclohexene.',
    solutionSteps: [
      'Conc. H₂SO₄ protonates the —OH at C1 and eliminates H₂O to produce a 2° carbocation between C2 (gem-dimethyl) and C6 (CHMe).',
      'A 1,2-methyl shift from C2 to C1⁺ converts the 2° cation into a much more stable 3° carbocation at C2.',
      'Loss of the C1 proton between C1(Me) and C2(Me) generates the tetra-substituted Zaitsev alkene 1,2,3-trimethylcyclohexene.',
    ],
    trapNote:
      'If you eliminate before rearranging, you stop at a trisubstituted alkene (with the gem-dimethyl untouched); always check adjacent quaternary centers for 1,2-methyl shifts!',
  },

  /* ==================== PYQ-63: Cumene to phenol intermediate ==================== */
  {
    id: 'u9-pyq-63',
    pdfNumber: 'PYQ-63',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Air-Oxidation Intermediate in the Cumene-to-Phenol Process',
    prompt:
      'In the industrial preparation of phenol from cumene in the presence of air (O₂), the isolable intermediate formed before acid cleavage is:',
    promptVisualKey: 'pyq63-prompt',
    solutionVisualKey: 'pyq63-sol',
    options: [
      {
        letter: 'A',
        label: 'Cumene (isopropylbenzene)',
        sublabel: 'Starting hydrocarbon, not the oxidized intermediate',
        visualKey: 'pyq63-opt-a',
      },
      {
        letter: 'B',
        label: 'Isopropyl phenyl ether',
        sublabel: 'Wrong connectivity; O₂ inserts into benzylic C—H',
        visualKey: 'pyq63-opt-b',
      },
      {
        letter: 'C',
        label: '1-Phenoxypropan-2-one',
        sublabel: 'Erroneous rearranged keto ether',
        visualKey: 'pyq63-opt-c',
      },
      {
        letter: 'D',
        label: 'Cumene hydroperoxide (Ph—C(CH₃)₂—O—O—H)',
        sublabel: 'Radical O₂ insertion into the 3° benzylic C—H bond',
        visualKey: 'pyq63-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Atmospheric O₂ inserts specifically into the weak tertiary benzylic C—H bond of isopropylbenzene via a radical chain mechanism.',
    verdict:
      'Air oxidation converts cumene into cumene hydroperoxide (Ph—C(CH₃)₂—O—O—H), which subsequently rearranges in dilute acid to phenol and acetone.',
    solutionSteps: [
      'Isopropylbenzene (cumene) possesses a very reactive 3° benzylic C—H bond.',
      'Radical autoxidation with O₂ inserts dioxygen into that benzylic C—H bond to give cumene hydroperoxide, Ph—C(CH₃)₂—O—O—H.',
      'Upon treatment with dilute H₂SO₄/H₂O, protonation of the terminal —OH triggers a concerted 1,2-phenyl migration onto oxygen (expelling H₂O) to produce phenol and acetone.',
    ],
    trapNote:
      'Do not select a pre-migrated phenyl ether like Ph—O—i-Pr; phenyl migration happens AFTER the hydroperoxide is treated with acid.',
  },

  /* ==================== PYQ-64: p-HO-C6H4-CH2OH + HBr & p-HO-C6H4-OCH3 + HBr ==================== */
  {
    id: 'u9-pyq-64',
    pdfNumber: 'PYQ-64',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Selective C—O Substitution & Ether Cleavage with Heated HBr',
    prompt:
      'Identify major products A and B in the two parallel reactions with HBr, Δ:\nReaction 1: 4-(hydroxymethyl)phenol + HBr, Δ → A\nReaction 2: 4-methoxyphenol + HBr, Δ → B.',
    promptVisualKey: 'pyq64-prompt',
    solutionVisualKey: 'pyq64-sol',
    options: [
      {
        letter: 'A',
        label: 'A = p-Br—C₆H₄—CH₂OH · B = p-Br—C₆H₄—Br',
        sublabel: 'Wrongly substitutes aromatic C(sp²)—O bonds',
        visualKey: 'pyq64-opt-a',
      },
      {
        letter: 'B',
        label: 'A = p-HO—C₆H₄—CH₂Br · B = p-Br—C₆H₄—OCH₃',
        sublabel: 'Product B wrongly replaces phenolic —OH instead of cleaving —OCH₃',
        visualKey: 'pyq64-opt-b',
      },
      {
        letter: 'C',
        label: 'A = p-HO—C₆H₄—CH₂Br · B = p-HO—C₆H₄—OH',
        sublabel: 'Both keep phenolic C(sp²)—OH intact; benzylic —OH → —Br and —OCH₃ → —OH',
        visualKey: 'pyq64-opt-c',
      },
      {
        letter: 'D',
        label: 'A = p-HO—C₆H₄—CH₂Br · B = p-HO—C₆H₄—Br',
        sublabel: 'Breaks the aryl C(sp²)—O bond of the methoxy group',
        visualKey: 'pyq64-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Apply one rule to all four functional groups: C(sp²)—O bonds directly on the benzene ring NEVER break with HBr, whereas sp³ benzylic —CH₂OH and ether —O—CH₃ cleave cleanly.',
    verdict:
      'Phenolic —OH stays untouched in both substrates: Reaction 1 gives 4-(bromomethyl)phenol (product A) and Reaction 2 cleaves the methyl ether to hydroquinone (product B).',
    solutionSteps: [
      'Reaction 1: The sp² phenolic —OH resists protonated displacement, whereas the sp³ benzylic —CH₂OH readily forms a resonance-stabilized benzylic cation / undergoes Sₙ2 with Br⁻ → A = p-HO—C₆H₄—CH₂Br.',
      'Reaction 2: Protonation at the methoxy oxygen triggers Sₙ2 attack by Br⁻ at the sp³ —CH₃ carbon (forming CH₃Br), leaving the aryl C(sp²)—O bond intact → B = p-HO—C₆H₄—OH (quinol / hydroquinone).',
    ],
    trapNote:
      'Never break an aromatic C(sp²)—O bond with HBr or HI; in 4-methoxyphenol, both oxygens end up as phenolic —OH groups.',
  },

  /* ==================== PYQ-65: Ethanol + conc. H2SO4 -> gas + cold dilute Baeyer's reagent ==================== */
  {
    id: 'u9-pyq-65',
    pdfNumber: 'PYQ-65',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Ethanol Dehydration Followed by Cold Dilute Baeyer’s Oxidation',
    prompt:
      'When ethanol is heated with concentrated H₂SO₄, a gas is produced. When this gas is treated with cold dilute aqueous Baeyer’s reagent, the compound formed is:',
    promptVisualKey: 'pyq65-prompt',
    solutionVisualKey: 'pyq65-sol',
    options: [
      {
        letter: 'A',
        label: 'Formaldehyde',
        sublabel: 'Would require oxidative C=C cleavage (ozonolysis)',
      },
      {
        letter: 'B',
        label: 'Formic acid',
        sublabel: 'Hot concentrated KMnO₄/H⁺ cleavage product, not cold Baeyer’s',
      },
      {
        letter: 'C',
        label: 'Glycol (ethane-1,2-diol)',
        sublabel: 'Ethene + cold dil. KMnO₄ → syn-dihydroxylation to HOCH₂CH₂OH',
      },
      {
        letter: 'D',
        label: 'Ethanoic acid',
        sublabel: 'Direct oxidation product of ethanol, not of ethene gas',
      },
    ],
    correctLetters: ['C'],
    hint: 'Identify the hydrocarbon gas evolved from ethanol + hot conc. H₂SO₄ first, then apply mild syn-dihydroxylation (cold, dilute, slightly alkaline KMnO₄).',
    verdict:
      'Hot conc. H₂SO₄ dehydrates ethanol to ethene gas (CH₂=CH₂), which cold dilute Baeyer’s reagent syn-dihydroxylates to ethylene glycol (ethane-1,2-diol).',
    solutionSteps: [
      'Step 1 (Ethanol + conc. H₂SO₄, ~443 K): Acid-catalyzed intramolecular dehydration eliminates H₂O to evolve ethene gas (CH₂=CH₂).',
      'Step 2 (Cold dilute aqueous alkaline KMnO₄ — Baeyer’s reagent): Mild syn-dihydroxylation adds two —OH groups across the π-bond without cleaving the C—C σ-bond.',
      'The resulting 1,2-diol is ethane-1,2-diol (ethylene glycol), with discharge of purple permanganate color and brown MnO₂ precipitate.',
    ],
    trapNote:
      'Distinguish cold dilute KMnO₄ (glycol without C—C cleavage) from hot acidic/alkaline KMnO₄ (which cleaves CH₂=CH₂ completely to CO₂ + H₂O).',
  },
];
