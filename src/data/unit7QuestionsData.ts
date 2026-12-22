import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 7: Phenolic Named Reactions (Reimer–Tiemann, Abnormal Ring Expansion & Kolbe's Reaction).
 * 13 original, structure-first exam problems with zero hardcoded option letters and zero jargon.
 */
export const UNIT7_QUESTIONS: readonly McqQuestion[] = [
  /* ==================== LESSON 7.1: REIMER–TIEMANN FORMYLATION ==================== */
  {
    id: 'q171-rt-electrophile',
    pdfNumber: 'Q171',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Major Product & Electrophile in Reimer–Tiemann Formylation',
    prompt:
      'Phenol is heated with CHCl₃ and aqueous NaOH at 340 K, followed by acidification (H₃O⁺). Identify the major organic product.',
    promptVisualKey: 'u71-q171-prompt',
    solutionVisualKey: 'u71-q171-sol',
    options: [
      {
        letter: 'A',
        label: 'Salicylaldehyde (2-hydroxybenzaldehyde)',
        visualKey: 'u71-q171-opt-a',
      },
      {
        letter: 'B',
        label: '4-Hydroxybenzaldehyde (para major)',
        visualKey: 'u71-q171-opt-b',
      },
      {
        letter: 'C',
        label: 'Salicylic acid (2-hydroxybenzoic acid)',
        visualKey: 'u71-q171-opt-c',
      },
      {
        letter: 'D',
        label: '2-Chlorophenol (electrophilic chlorination)',
        visualKey: 'u71-q171-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'CHCl₃ + NaOH generates singlet :CCl₂, which attacks phenoxide preferentially at the ortho position before —CHCl₂ hydrolyzes to —CHO.',
    verdict:
      'Phenol reacts with CHCl₃ / NaOH via singlet :CCl₂ to give ortho-salicylaldehyde (2-hydroxybenzaldehyde) as the major product.',
    solutionSteps: [
      'Aqueous NaOH deprotonates phenol to strongly nucleophilic phenoxide (PhO⁻) and converts CHCl₃ into neutral electrophilic dichlorocarbene (:CCl₂).',
      'Ortho attack is favored by Na⁺ ion-pair chelation between phenoxide O⁻ and :CCl₂, followed by rearomatization to the ortho-dichloromethyl phenoxide.',
      'Basic hydrolysis converts —CHCl₂ → —CHO, and acidification yields salicylaldehyde stabilized by a 6-membered intramolecular O—H···O=C hydrogen bond.',
    ],
    trapNote:
      'Remember the two-step oxidation state distinction: CHCl₃ / NaOH installs —CHO (salicylaldehyde), whereas CCl₄ / NaOH installs —COOH (salicylic acid).',
  },
  {
    id: 'q173-rt-ccl4-carboxylation',
    pdfNumber: 'Q173',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Reimer–Tiemann Carboxylation Using CCl₄ / NaOH',
    prompt:
      'When phenol is heated with carbon tetrachloride (CCl₄) and aqueous NaOH followed by H₃O⁺ workup, what is the major organic product?',
    promptVisualKey: 'u71-q173-prompt',
    solutionVisualKey: 'u71-q173-sol',
    options: [
      {
        letter: 'A',
        label: 'Salicylic acid (2-hydroxybenzoic acid)',
        visualKey: 'u71-q173-opt-a',
      },
      {
        letter: 'B',
        label: 'Salicylaldehyde (2-hydroxybenzaldehyde)',
        visualKey: 'u71-q173-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzoic acid (Ph—COOH)',
        visualKey: 'u71-q173-opt-c',
      },
      {
        letter: 'D',
        label: '4-Chlorophenol',
        visualKey: 'u71-q173-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the chlorine atoms attached to the newly introduced ortho carbon: CCl₄ installs —CCl₃, and hydrolyzing three C—Cl bonds produces a carboxylic acid.',
    verdict:
      'Replacing CHCl₃ with CCl₄ in hot aqueous NaOH introduces an ortho —CCl₃ group that hydrolyzes cleanly to salicylic acid (2-hydroxybenzoic acid).',
    solutionSteps: [
      'Phenoxide attacks CCl₄ (or in situ trichloromethyl electrophile) at the ortho position to place a —CCl₃ group adjacent to —O⁻.',
      'Aqueous NaOH replaces all three chlorines with —OH to form an unstable ortho-triol (—C(OH)₃), which spontaneously loses H₂O to give sodium salicylate.',
      'Acidification with H₃O⁺ yields free salicylic acid (2-hydroxybenzoic acid).',
    ],
    trapNote:
      'Always check the reagent formula carefully: CHCl₃ → —CHO (salicylaldehyde), CCl₄ → —COOH (salicylic acid).',
  },
  {
    id: 'q175-pcresol-dienone',
    pdfNumber: 'Q175',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Blocked-Position Cyclohexadienone Trap on p-Cresol',
    prompt:
      'p-Cresol (4-methylphenol) is heated with CHCl₃ and aqueous NaOH. Alongside the normal ortho-aldehyde, which abnormal non-aromatic product is isolated?',
    promptVisualKey: 'u71-q175-prompt',
    solutionVisualKey: 'u71-q175-sol',
    options: [
      {
        letter: 'A',
        label: '4-Methyl-4-(dichloromethyl)cyclohexa-2,5-dien-1-one',
        visualKey: 'u71-q175-opt-a',
      },
      {
        letter: 'B',
        label: '4-Methyl-4-formylcyclohexa-2,5-dien-1-one (hydrolyzed —CHO)',
        visualKey: 'u71-q175-opt-b',
      },
      {
        letter: 'C',
        label: '4-Hydroxybenzaldehyde (methyl group expelled)',
        visualKey: 'u71-q175-opt-c',
      },
      {
        letter: 'D',
        label: '2-Methyl-2-(dichloromethyl)cyclohexa-3,5-dien-1-one',
        visualKey: 'u71-q175-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Attack at the methyl-bearing C4 carbon leaves NO hydrogen to lose for rearomatization — and without phenoxide assistance, does —CHCl₂ hydrolyze or stay intact?',
    verdict:
      'Para attack of :CCl₂ at the methyl-blocked C4 position of p-cresol traps 4-methyl-4-(dichloromethyl)cyclohexa-2,5-dien-1-one with an UNHYDROLYZED —CHCl₂ group.',
    solutionSteps: [
      'The 4-methylphenoxide ion carries negative charge density at both C2 (ortho) and C4 (para).',
      'When :CCl₂ attacks C4, the newly formed C4 center bears two ring carbons, —CH₃, and —CCl₂⁻ (which protonates from water to —CHCl₂).',
      'Because C4 has ZERO hydrogen atoms to eliminate, the ring cannot rearomatize — and because there is no phenoxide O⁻ conjugated to expel Cl⁻, the —CHCl₂ group stays completely intact!',
    ],
    trapNote:
      'Do not convert —CHCl₂ into —CHO on a blocked cyclohexadienone! Hydrolysis of —CHCl₂ requires an aromatic phenoxide lone pair pushing out Cl⁻ via a quinone methide.',
  },
  {
    id: 'q177-rt-blocked-26dimethyl',
    pdfNumber: 'Q177',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Reimer–Tiemann Selectivity on 2,6-Dimethylphenol',
    prompt:
      '2,6-Dimethylphenol (both ortho positions blocked by methyl groups) is heated with CHCl₃ / aq. NaOH followed by H₃O⁺. What is the major aromatic aldehyde formed?',
    promptVisualKey: 'u71-q177-prompt',
    solutionVisualKey: 'u71-q177-sol',
    options: [
      {
        letter: 'A',
        label: '4-Hydroxy-3,5-dimethylbenzaldehyde (para-formylation)',
        visualKey: 'u71-q177-opt-a',
      },
      {
        letter: 'B',
        label: '2-Hydroxy-3,5-dimethylbenzaldehyde (methyl migrates)',
        visualKey: 'u71-q177-opt-b',
      },
      {
        letter: 'C',
        label: '3-Hydroxy-2,4-dimethylbenzaldehyde (meta-formylation)',
        visualKey: 'u71-q177-opt-c',
      },
      {
        letter: 'D',
        label: 'No aromatic aldehyde forms at all',
        visualKey: 'u71-q177-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both ortho carbons are blocked by —CH₃, leaving the open para carbon (C4) as the only position that can rearomatize to an aldehyde.',
    verdict:
      'With both ortho sites blocked, :CCl₂ attacks the open para position (C4) and hydrolyzes cleanly to 4-hydroxy-3,5-dimethylbenzaldehyde.',
    solutionSteps: [
      'Phenoxide activates ONLY the ortho (C2, C6) and para (C4) positions toward electrophilic :CCl₂.',
      'C2 and C6 carry methyl groups (blocking rearomatization — minor ortho-dienone may form), whereas C4 still carries an H atom.',
      'Para attack at C4 rearomatizes smoothly and hydrolyzes to 4-hydroxy-3,5-dimethylbenzaldehyde (never meta!).',
    ],
    trapNote:
      'Phenol NEVER undergoes Reimer–Tiemann formylation at a meta position — when ortho sites are blocked, formylation shifts exclusively to the open para position.',
  },
  {
    id: 'q178-rt-beta-naphthol',
    pdfNumber: 'Q178',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Regioselective Reimer–Tiemann Formylation of β-Naphthol',
    prompt:
      'β-Naphthol (2-naphthol) is treated with CHCl₃ / aq. NaOH followed by acidification. Which single ortho-hydroxyaldehyde is formed exclusively?',
    promptVisualKey: 'u71-q178-prompt',
    solutionVisualKey: 'u71-q178-sol',
    options: [
      {
        letter: 'A',
        label: '2-Hydroxy-1-naphthaldehyde (C1 attack)',
        visualKey: 'u71-q178-opt-a',
      },
      {
        letter: 'B',
        label: '3-Hydroxy-2-naphthaldehyde (C3 attack)',
        visualKey: 'u71-q178-opt-b',
      },
      {
        letter: 'C',
        label: '6-Hydroxy-2-naphthaldehyde (far ring attack)',
        visualKey: 'u71-q178-opt-c',
      },
      {
        letter: 'D',
        label: 'Equal 50:50 mixture of C1 and C3 aldehydes',
        visualKey: 'u71-q178-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Draw the resonance form of 2-naphthoxide putting a double bond at C1=C2 vs. C2=C3: which attack preserves a complete benzene aromatic sextet in the fused ring?',
    verdict:
      'β-Naphthol undergoes Reimer–Tiemann formylation exclusively at C1 to give 2-hydroxy-1-naphthaldehyde because C1 attack keeps the fused benzene ring fully aromatic.',
    solutionSteps: [
      'In β-naphthol, C1 and C3 are both adjacent (ortho) to the C2—OH group, yet their π-bond orders are very different.',
      'Attacking C1 forms a σ-complex that preserves a full, unbroken 6π aromatic benzene ring in the left half of naphthalene (high resonance stabilization).',
      'Attacking C3 forces the fused benzene ring to lose its aromatic sextet (o-quinonoid intermediate), raising the activation barrier dramatically — so C1 is attacked exclusively.',
    ],
    trapNote:
      'Always remember the C1=C2 bond in naphthalene has stronger double-bond character than C2—C3: electrophilic attack on β-naphthol hits C1 exclusively!',
  },

  /* ==================== LESSON 7.2: ABNORMAL RING EXPANSION ==================== */
  {
    id: 'q179-pyrrole-ring-expansion',
    pdfNumber: 'Q179',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Abnormal Reimer–Tiemann Ring Expansion of Pyrrole',
    prompt:
      'Pyrrole is treated with CHCl₃ and strong base (NaOH / KOtBu). Identify the 6-membered aromatic ring-expansion product formed via singlet :CCl₂.',
    promptVisualKey: 'u72-q179-prompt',
    solutionVisualKey: 'u72-q179-sol',
    options: [
      {
        letter: 'A',
        label: '3-Chloropyridine',
        visualKey: 'u72-q179-opt-a',
      },
      {
        letter: 'B',
        label: '2-Chloropyridine',
        visualKey: 'u72-q179-opt-b',
      },
      {
        letter: 'C',
        label: '4-Chloropyridine',
        visualKey: 'u72-q179-opt-c',
      },
      {
        letter: 'D',
        label: 'Pyridine (both chlorines eliminated)',
        visualKey: 'u72-q179-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Singlet :CCl₂ cyclopropanates the C2=C3 double bond of pyrrole — trace where that carbene carbon lands when the C2—C3 bond unzips!',
    verdict:
      'Inserting :CCl₂ across the C2=C3 bond of pyrrole and unzipping with loss of HCl yields 3-chloropyridine exclusively.',
    solutionSteps: [
      'Singlet :CCl₂ adds across the C2=C3 π-bond of pyrrole (or pyrrolide anion) to form a strained bicyclo[3.1.0] dichlorocyclopropane.',
      'Nitrogen’s lone pair pushes electrons in to break the shared C2—C3 cyclopropane bond while expelling one Cl⁻ ion, expanding the 5-membered ring into a 6-membered pyridine.',
      'Numbering from N = 1: original C2 stays at C2, and the newly inserted C—Cl atom sits at C3 — giving strictly 3-chloropyridine!',
    ],
    trapNote:
      'Never pick 2-chloropyridine! The carbene inserts into the C2=C3 bond (NOT the N—C2 bond), locking chlorine strictly at position 3 (meta to nitrogen).',
  },
  {
    id: 'q180-indole-ring-expansion',
    pdfNumber: 'Q180',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Abnormal Reimer–Tiemann Expansion of Indole',
    prompt:
      'Indole is heated with CHCl₃ and aqueous NaOH. Identify the abnormal 6,6-fused ring-expansion product.',
    promptVisualKey: 'u72-q180-prompt',
    solutionVisualKey: 'u72-q180-sol',
    options: [
      {
        letter: 'A',
        label: '3-Chloroquinoline',
        visualKey: 'u72-q180-opt-a',
      },
      {
        letter: 'B',
        label: '2-Chloroquinoline',
        visualKey: 'u72-q180-opt-b',
      },
      {
        letter: 'C',
        label: '4-Chloroisoquinoline',
        visualKey: 'u72-q180-opt-c',
      },
      {
        letter: 'D',
        label: '1-Chloronaphthalene',
        visualKey: 'u72-q180-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Indole is a benzene-fused pyrrole — apply the exact same C2=C3 :CCl₂ insertion without touching the fused benzene ring.',
    verdict:
      'Indole expands its 5-membered pyrrole ring across C2=C3 with :CCl₂ to yield 3-chloroquinoline.',
    solutionSteps: [
      'Singlet :CCl₂ selectively cyclopropanates the exposed C2=C3 double bond of indole’s 5-membered ring, leaving the fused benzene ring undisturbed.',
      'The nitrogen lone pair triggers ring opening of the shared C2—C3 bond with expulsion of Cl⁻ (−HCl).',
      'The expanded 6-membered nitrogen ring is a quinoline bearing chlorine strictly at C3 → 3-chloroquinoline.',
    ],
    trapNote:
      'Check both the heterocycle family AND chlorine position: indole gives a QUINOLINE (N at position 1 next to the ring junction) with Cl at C3 — not isoquinoline and not C2!',
  },
  {
    id: 'q181-cyclopentadiene-chlorobenzene',
    pdfNumber: 'Q181',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'All-Carbon 5-to-6 Ring Expansion of Cyclopentadiene',
    prompt:
      'Cyclopentadiene is treated with CHCl₃ and strong base (NaOH / EtONa). Identify the aromatic 6-membered ring product.',
    promptVisualKey: 'u72-q181-prompt',
    solutionVisualKey: 'u72-q181-sol',
    options: [
      {
        letter: 'A',
        label: 'Chlorobenzene (Ph—Cl)',
        visualKey: 'u72-q181-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzaldehyde (Ph—CHO)',
        visualKey: 'u72-q181-opt-b',
      },
      {
        letter: 'C',
        label: '1,2-Dichlorobenzene',
        visualKey: 'u72-q181-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclohexa-1,3-diene',
        visualKey: 'u72-q181-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Deprotonated cyclopentadienyl anion adds :CCl₂ to form a bicyclo[3.1.0] adduct, which immediately unzips with loss of ONE Cl⁻ to gain benzene aromaticity.',
    verdict:
      'Cyclopentadienyl anion + :CCl₂ forms a bicyclic dichlorocyclopropane that unzips with expulsion of Cl⁻ straight into aromatic chlorobenzene.',
    solutionSteps: [
      'Strong base deprotonates acidic cyclopentadiene (pKₐ ≈ 16) into the 6π aromatic cyclopentadienyl anion while generating :CCl₂ from CHCl₃.',
      'Cyclopropanation across one C=C bond gives an anionic bicyclo[3.1.0]hexene carrying a CCl₂ bridge.',
      'Electrocyclic ring opening expels one Cl⁻ ion, snapping the skeleton directly into neutral, highly aromatic chlorobenzene (Ph—Cl)!',
    ],
    trapNote:
      'Notice the driving force: losing ONE Cl⁻ transforms a strained 5,3-bicyclic anion directly into neutral 6π aromatic chlorobenzene (retaining the second chlorine).',
  },
  {
    id: 'q182-pyrrole-normal-vs-abnormal',
    pdfNumber: 'Q182',
    topic: 'reimer-tiemann-kolbe',
    mode: 'multiple',
    title: 'Competing Normal & Abnormal Products of Pyrrole + CHCl₃ / NaOH',
    prompt:
      'Select ALL major organic products formed together when pyrrole is heated with CHCl₃ and aqueous NaOH.',
    promptVisualKey: 'u72-q182-prompt',
    solutionVisualKey: 'u72-q182-sol',
    options: [
      {
        letter: 'A',
        label: 'Pyrrole-2-carbaldehyde (normal Reimer–Tiemann)',
        visualKey: 'u72-q182-opt-a',
      },
      {
        letter: 'B',
        label: '3-Chloropyridine (abnormal ring expansion)',
        visualKey: 'u72-q182-opt-b',
      },
      {
        letter: 'C',
        label: '2-Chloropyridine',
        visualKey: 'u72-q182-opt-c',
      },
      {
        letter: 'D',
        label: 'Pyridine-3-carbaldehyde',
        visualKey: 'u72-q182-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Pyrrole undergoes BOTH normal α-formylation (C2—CHO) AND abnormal C2=C3 ring expansion (3-chloropyridine) under Reimer–Tiemann conditions.',
    verdict:
      'Heating pyrrole with CHCl₃ / aq. NaOH produces a mixture of normal pyrrole-2-carbaldehyde AND abnormal ring-expanded 3-chloropyridine.',
    solutionSteps: [
      'Path 1 (Normal Reimer–Tiemann): Electrophilic substitution by :CCl₂ at pyrrole’s most activated C2 (α) carbon followed by hydrolysis yields pyrrole-2-carbaldehyde.',
      'Path 2 (Abnormal Ring Expansion): Concerted :CCl₂ addition across C2=C3 followed by bicyclic ring opening (−HCl) yields 3-chloropyridine.',
      '2-Chloropyridine and pyridine-3-carbaldehyde do not form because the carbene inserts strictly at C3 and loses only one Cl⁻ without formylating the expanded pyridine.',
    ],
    trapNote:
      'In aqueous NaOH, pyrrole gives BOTH pyrrole-2-carbaldehyde and 3-chloropyridine; stronger aprotic bases like KOtBu shift the ratio further toward 3-chloropyridine.',
  },

  /* ==================== LESSON 7.3: KOLBE'S REACTION & ASPIRIN ==================== */
  {
    id: 'q188-kolbe-salicylic',
    pdfNumber: 'Q188',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Kolbe–Schmitt Carboxylation of Sodium Phenoxide',
    prompt:
      'Phenol is treated sequentially with (1) aq. NaOH, (2) CO₂ at 400 K (125 °C) and 4–7 atm, and (3) H₃O⁺. Identify the major organic product.',
    promptVisualKey: 'u73-q188-prompt',
    solutionVisualKey: 'u73-q188-sol',
    options: [
      {
        letter: 'A',
        label: 'Salicylic acid (2-hydroxybenzoic acid)',
        visualKey: 'u73-q188-opt-a',
      },
      {
        letter: 'B',
        label: '4-Hydroxybenzoic acid (para major)',
        visualKey: 'u73-q188-opt-b',
      },
      {
        letter: 'C',
        label: 'Salicylaldehyde (2-hydroxybenzaldehyde)',
        visualKey: 'u73-q188-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenyl carbonate (PhO—CO—OPh)',
        visualKey: 'u73-q188-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Small Na⁺ coordinates both phenoxide oxygen and CO₂ in a tight 6-membered chelate, delivering —COO⁻ selectively to the ortho carbon.',
    verdict:
      'Kolbe–Schmitt carboxylation of sodium phenoxide with CO₂ at 400 K yields salicylic acid (2-hydroxybenzoic acid) as the major product.',
    solutionSteps: [
      'NaOH converts phenol into sodium phenoxide (PhO⁻Na⁺), dramatically boosting ring electron density so even weak electrophile CO₂ can react.',
      'At 400 K and 4–7 atm, Na⁺ forms a tight 6-membered chelate transition state that directs CO₂ strictly to the ortho position.',
      'Proton transfer restores aromaticity to sodium salicylate, and H₃O⁺ acidification liberates free salicylic acid (2-hydroxybenzoic acid).',
    ],
    trapNote:
      'The attacking electrophile in Kolbe’s reaction is neutral CO₂ — and with NaOH at 125 °C, the ortho isomer (salicylic acid) dominates cleanly.',
  },
  {
    id: 'q189-kolbe-potassium-para',
    pdfNumber: 'Q189',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Counterion & Temperature Switch in Kolbe–Schmitt (KOH at 200 °C)',
    prompt:
      'Potassium phenoxide (PhO⁻K⁺) is heated with CO₂ at 200 °C (473 K) under pressure, followed by H₃O⁺ acidification. Identify the major isomer formed.',
    promptVisualKey: 'u73-q189-prompt',
    solutionVisualKey: 'u73-q189-sol',
    options: [
      {
        letter: 'A',
        label: '4-Hydroxybenzoic acid (para-hydroxybenzoic acid)',
        visualKey: 'u73-q189-opt-a',
      },
      {
        letter: 'B',
        label: 'Salicylic acid (2-hydroxybenzoic acid)',
        visualKey: 'u73-q189-opt-b',
      },
      {
        letter: 'C',
        label: '3-Hydroxybenzoic acid (meta isomer)',
        visualKey: 'u73-q189-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenol (no carboxylation with K⁺)',
        visualKey: 'u73-q189-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare ionic radius and chelation strength: large K⁺ does NOT form a tight ortho chelate like small Na⁺, and 200 °C favors the less crowded thermodynamic product.',
    verdict:
      'Using potassium phenoxide (PhOK) at ~200 °C switches Kolbe–Schmitt regioselectivity from ortho to para, giving 4-hydroxybenzoic acid as the major product.',
    solutionSteps: [
      'Small Na⁺ chelates phenoxide O⁻ and CO₂ tightly, steering carboxylation to the ortho position at 125 °C.',
      'Larger, more diffuse K⁺ chelates weakly, and at higher temperature (~200 °C) steric crowding around O⁻K⁺ pushes CO₂ to the unhindered para carbon.',
      'Acidification after para-carboxylation yields 4-hydroxybenzoic acid (used industrially to make paraben preservatives).',
    ],
    trapNote:
      'Always check BOTH counterion and temperature in Kolbe problems: NaOH / 125 °C → ortho (salicylic acid), whereas KOH / 200 °C → para (4-hydroxybenzoic acid)!',
  },
  {
    id: 'q190-aspirin-vs-wintergreen',
    pdfNumber: 'Q190',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Synthesizing Aspirin vs. Oil of Wintergreen from Salicylic Acid',
    prompt:
      'Salicylic acid is warmed with acetic anhydride (Ac₂O) in the presence of catalytic H₂SO₄. Identify the exact structure of the pharmaceutical product.',
    promptVisualKey: 'u73-q190-prompt',
    solutionVisualKey: 'u73-q190-sol',
    options: [
      {
        letter: 'A',
        label: 'Aspirin (2-acetoxybenzoic acid — phenolic —OH acetylated)',
        visualKey: 'u73-q190-opt-a',
      },
      {
        letter: 'B',
        label: 'Methyl salicylate (Oil of Wintergreen — —COOH esterified)',
        visualKey: 'u73-q190-opt-b',
      },
      {
        letter: 'C',
        label: '2-Hydroxyacetophenone (Friedel–Crafts ring acetylation)',
        visualKey: 'u73-q190-opt-c',
      },
      {
        letter: 'D',
        label: 'Mixed anhydride on —COOH with free phenolic —OH',
        visualKey: 'u73-q190-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Salicylic acid has two functional groups: —OH (a nucleophile) and —COOH. Acetic anhydride (Ac₂O) is an acylating electrophile — which group attacks it?',
    verdict:
      'Ac₂O / H⁺ selectively acetylates the nucleophilic phenolic —OH of salicylic acid while leaving —COOH untouched, producing Aspirin (2-acetoxybenzoic acid).',
    solutionSteps: [
      'Acetic anhydride ((CH₃CO)₂O) acts as an electrophilic acetylating agent under acidic catalysis.',
      'The nucleophilic phenolic —OH attacks the carbonyl of Ac₂O, releasing acetic acid (CH₃COOH) and converting —OH into an acetoxy ester (—OCOCH₃).',
      'The carboxylic acid (—COOH) stays completely free — yielding Aspirin (acetylsalicylic acid), whereas CH₃OH / H⁺ would esterify —COOH to Oil of Wintergreen instead.',
    ],
    trapNote:
      'Never confuse the two salicylic acid esters: Ac₂O / H⁺ gives Aspirin (—OAc + free —COOH), while MeOH / H⁺ gives Oil of Wintergreen (free —OH + —COOCH₃).',
  },
  {
    id: 'q191-salicylic-bicarbonate-fecl3',
    pdfNumber: 'Q191',
    topic: 'reimer-tiemann-kolbe',
    mode: 'single',
    title: 'Lab Distinction of Phenol, Salicylic Acid & Pure Aspirin',
    prompt:
      'Three test tubes contain Phenol, Salicylic acid, and pure Aspirin. Each is tested with (1) aqueous NaHCO₃ and (2) neutral FeCl₃ solution. Which diagnostic signature belongs to pure Aspirin?',
    promptVisualKey: 'u73-q191-prompt',
    solutionVisualKey: 'u73-q191-sol',
    options: [
      {
        letter: 'A',
        label: 'Positive NaHCO₃ (CO₂↑ effervescence); Negative neutral FeCl₃ (no violet color)',
        sublabel: 'Free —COOH present, phenolic —OH masked as —OAc',
      },
      {
        letter: 'B',
        label: 'Positive in BOTH aq. NaHCO₃ (CO₂↑) and neutral FeCl₃ (violet)',
        sublabel: 'Signature of Salicylic acid',
      },
      {
        letter: 'C',
        label: 'Negative aq. NaHCO₃; Positive neutral FeCl₃ (violet)',
        sublabel: 'Signature of Phenol or Oil of Wintergreen',
      },
      {
        letter: 'D',
        label: 'Negative in BOTH aq. NaHCO₃ and neutral FeCl₃',
        sublabel: 'No acidic or phenolic functional group',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check Aspirin’s two functional groups: it still has a free —COOH (stronger acid than H₂CO₃), but its phenolic —OH has been converted into an acetate ester (—OCOCH₃).',
    verdict:
      'Pure Aspirin gives brisk CO₂ effervescence with aq. NaHCO₃ (free —COOH) and NO violet color with neutral FeCl₃ (no free phenolic —OH).',
    solutionSteps: [
      'Aq. NaHCO₃ test: Aspirin (pKₐ ≈ 3.5) and Salicylic acid (pKₐ ≈ 3.0) are stronger acids than H₂CO₃ (pKₐ ≈ 6.3), so both evolve CO₂ bubbles; Phenol (pKₐ ≈ 10) does not.',
      'Neutral FeCl₃ test: requires a FREE phenolic —OH (or enol) to form a colored Fe(III) complex. Phenol and Salicylic acid turn deep violet.',
      'Because Aspirin’s phenolic —OH is acetylated to —OCOCH₃, pure Aspirin fails the neutral FeCl₃ test (any violet tint indicates unreacted salicylic acid impurity!).',
    ],
    trapNote:
      'Pharmaceutical quality control actually uses neutral FeCl₃ to detect degraded Aspirin: if Aspirin hydrolyzes back to salicylic acid, the FeCl₃ test turns violet!',
  },
];
