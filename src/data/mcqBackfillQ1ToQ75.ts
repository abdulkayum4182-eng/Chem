import type { McqQuestion } from './mcqQuestionsData';

/**
 * Exhaustive backfill for Q1–Q75 (excluding heading Q41 and questions already
 * present in MCQ_QUESTIONS_CORE). Zero Wolff–Kishner questions are included.
 */
export const MCQ_BACKFILL_Q1_TO_Q75: readonly McqQuestion[] = [
  /* ========================================================================
     TOPIC 1 BACKFILL: ALDEHYDES & KETONES (Q1, Q3, Q10, Q11, Q34–35, Q39, Q40)
     ======================================================================== */
  {
    id: 'q1',
    pdfNumber: 'Q1',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Chemoselectivity: Ketone C=O vs Primary Alkyl Chloride',
    prompt:
      'Predict the major product when 6-chlorohexan-2-one reacts with (1) CH₃MgBr (1 eq) followed by (2) aqueous workup.',
    promptVisualKey: 'q1-prompt',
    solutionVisualKey: 'q1-sol',
    options: [
      {
        letter: 'A',
        label: '6-Chloro-2-methylhexan-2-ol',
        sublabel: 'Nucleophilic addition at ketone C=O; C—Cl untouched',
        visualKey: 'q1-opt-a',
      },
      {
        letter: 'B',
        label: 'Heptan-2-one',
        sublabel: 'Sₙ2 displacement of Cl⁻ only',
        visualKey: 'q1-opt-b',
      },
      {
        letter: 'C',
        label: '2-Methylheptan-2-ol',
        sublabel: 'Both C=O and C—Cl react',
        visualKey: 'q1-opt-c',
      },
      {
        letter: 'D',
        label: 'Hex-5-en-2-one',
        sublabel: 'E2 elimination at C—Cl',
        visualKey: 'q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the Grignard reactivity hierarchy: Acid–Base > Nucleophilic Addition (C=O) > Sₙ2 on C—X.',
    verdict:
      'CH₃MgBr selectively attacks the electrophilic ketone C=O over the primary C—Cl bond, yielding 6-chloro-2-methylhexan-2-ol after aqueous workup.',
    solutionSteps: [
      'The substrate contains two electrophilic sites: a ketone carbonyl (C=O) and a primary alkyl chloride (—CH₂Cl).',
      'Nucleophilic addition of CH₃ᵟ⁻ to the sp² carbonyl carbon has a far lower activation barrier than Sₙ2 displacement at C—Cl.',
      'Aqueous workup protonates the resulting tertiary alkoxide to give 6-chloro-2-methylhexan-2-ol with the terminal C—Cl bond intact.',
    ],
    trapNote:
      'Grignard reagents react sluggishly with unactivated primary alkyl chlorides compared to ketones—never substitute C—Cl before C=O.',
  },
  {
    id: 'q3',
    pdfNumber: 'Q3',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Incompatibility of Unprotected Ketone During Grignard Formation',
    prompt:
      'Predict the major product when 6-chlorohexan-2-one is treated with Mg in THF in the presence of CH₃CHO (followed by aqueous workup).',
    promptVisualKey: 'q3-prompt',
    solutionVisualKey: 'q3-sol',
    options: [
      {
        letter: 'A',
        label: '1-Methylcyclopentan-1-ol',
        sublabel: 'Fast 5-membered intramolecular cyclization',
        visualKey: 'q3-opt-a',
      },
      {
        letter: 'B',
        label: '7-Hydroxyoctan-2-one',
        sublabel: 'Intermolecular addition to CH₃CHO',
        visualKey: 'q3-opt-b',
      },
      {
        letter: 'C',
        label: 'Hexan-2-one',
        sublabel: 'Simple dechlorination',
        visualKey: 'q3-opt-c',
      },
      {
        letter: 'D',
        label: 'Octan-2,7-diol',
        sublabel: 'Double addition product',
        visualKey: 'q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Once Mg inserts into the C—Cl bond of 6-chlorohexan-2-one, compare the speed of intramolecular 5-membered ring closure vs intermolecular collision.',
    verdict:
      'The newly formed organomagnesium center immediately attacks its own ketone carbonyl intramolecularly to close a 5-membered ring, giving 1-methylcyclopentan-1-ol.',
    solutionSteps: [
      'Magnesium inserts into the C—Cl bond of 6-chlorohexan-2-one to generate ClMg—(CH₂)₄—CO—CH₃ in situ.',
      'Because a nucleophilic carbon and an electrophilic ketone C=O sit 5 atoms apart in the same chain, entropically favored 5-exo-trig intramolecular cyclization occurs immediately.',
      'Protonation during workup affords 1-methylcyclopentan-1-ol; this demonstrates why ketones must be protected (e.g., as acetals) before forming Grignard reagents.',
    ],
    trapNote:
      'Do not pick the intermolecular CH₃CHO adduct—an unprotected carbonyl tethered 4–5 carbons away traps the Grignard center before it can react cleanly with another molecule.',
  },
  {
    id: 'q10',
    pdfNumber: 'Q10',
    topic: 'aldehydes-ketones',
    mode: 'multiple',
    title: 'Acetaldehyde Across Five Standard Reagents',
    prompt:
      'Which reagent(s) convert acetaldehyde (CH₃—CHO) into a PRIMARY alcohol (CH₃CH₂OH) after workup?',
    promptVisualKey: 'q10-prompt',
    solutionVisualKey: 'q10-sol',
    options: [
      {
        letter: 'A',
        label: '(1) LiAlH₄, (2) H₂O',
        sublabel: 'Hydride reduction → 1° alcohol',
      },
      {
        letter: 'B',
        label: 'NaBH₄ / EtOH',
        sublabel: 'Mild hydride reduction → 1° alcohol',
      },
      {
        letter: 'C',
        label: '(1) DIBAL-H (−78 °C), (2) H₂O  or  (1) B₂H₆, (2) H₂O',
        sublabel: 'Electrophilic hydrides → 1° alcohol',
      },
      {
        letter: 'D',
        label: '(1) CH₃MgBr, (2) H₂O',
        sublabel: 'C—C bond formation → 2° alcohol',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Aldehydes give 1° alcohols with hydride donors (H⁻), whereas carbon nucleophiles (RMgX) increase the carbon count to form 2° alcohols.',
    verdict:
      'All four hydride reagents (LAH, NaBH₄, DIBAL-H, and B₂H₆) reduce CH₃CHO to ethanol (1° alcohol), while CH₃MgBr gives propan-2-ol (2° alcohol).',
    solutionSteps: [
      'LAH, NaBH₄/EtOH, DIBAL-H, and B₂H₆ each deliver H⁻ across the aldehyde C=O to afford CH₃CH₂OH (1° alcohol).',
      'CH₃MgBr delivers a methyl carbanion (CH₃ᵟ⁻) instead of hydride, lengthening the chain to CH₃—CH(OH)—CH₃ (2° alcohol).',
      'Hence LiAlH₄, NaBH₄, and B₂H₆ all yield the primary alcohol ethanol.',
    ],
    trapNote:
      'DIBAL-H stops at the aldehyde only for esters/nitriles/acid chlorides—an aldehyde itself is reduced directly to a 1° alcohol.',
  },
  {
    id: 'q11',
    pdfNumber: 'Q11',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Acetone with Grignard vs Metallic Hydrides',
    prompt:
      'Identify the correct product pair for acetone treated with (I) CH₃MgBr then H₂O, and (II) any of LAH / NaBH₄ / DIBAL-H / B₂H₆ followed by workup.',
    promptVisualKey: 'q11-prompt',
    solutionVisualKey: 'q11-sol',
    options: [
      {
        letter: 'A',
        label: '(I) tert-Butanol (3° alcohol)  |  (II) Propan-2-ol (2° alcohol)',
        sublabel: 'C—C addition vs H⁻ reduction',
        visualKey: 'q11-opt-a',
      },
      {
        letter: 'B',
        label: '(I) Propan-2-ol (2° alcohol)  |  (II) Propan-1-ol (1° alcohol)',
        sublabel: 'Incorrect alcohol degrees',
        visualKey: 'q11-opt-b',
      },
      {
        letter: 'C',
        label: '(I) tert-Butanol (3° alcohol)  |  (II) Propane',
        sublabel: 'Complete deoxygenation does not occur',
        visualKey: 'q11-opt-c',
      },
      {
        letter: 'D',
        label: '(I) Butan-2-ol (2° alcohol)  |  (II) No Reaction with B₂H₆',
        sublabel: 'B₂H₆ does reduce ketones',
        visualKey: 'q11-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'A ketone plus RMgX forms a 3° alcohol, while all four standard metallic hydrides reduce a ketone to a 2° alcohol.',
    verdict:
      'Acetone gives tert-butanol (3° alcohol) with CH₃MgBr and propan-2-ol (2° alcohol) with all four hydride reagents (LAH, NaBH₄, DIBAL-H, B₂H₆).',
    solutionSteps: [
      'Nucleophilic addition of CH₃MgBr to acetone introduces a third methyl group at C2, producing 2-methylpropan-2-ol (3° alcohol).',
      'LAH, NaBH₄/EtOH, DIBAL-H, and B₂H₆ all transfer one hydride equivalent to the ketone carbonyl, affording propan-2-ol (2° alcohol).',
    ],
    trapNote:
      'Metallic hydrides never reduce simple ketones all the way to alkanes; they stop cleanly at the 2° alcohol stage.',
  },
  {
    id: 'q34-35',
    pdfNumber: 'Q34–Q35',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Reduction of D-Glucose vs D-Fructose with NaBH₄ or H₂/Ni',
    prompt:
      'Compare the number of stereoisomeric alditol products obtained when D-Glucose (Q34) and D-Fructose (Q35) are reduced separately with NaBH₄ (or H₂/Ni).',
    promptVisualKey: 'q34-prompt',
    solutionVisualKey: 'q34-sol',
    options: [
      {
        letter: 'A',
        label: 'D-Glucose → 1 product (D-sorbitol)  |  D-Fructose → 2 products (D-sorbitol + D-mannitol)',
        sublabel: 'Aldehyde C1 gives achiral —CH₂OH; ketone C2 creates a new chiral center',
      },
      {
        letter: 'B',
        label: 'D-Glucose → 2 products  |  D-Fructose → 1 product',
        sublabel: 'Reversed aldehyde vs ketone behavior',
      },
      {
        letter: 'C',
        label: 'Both D-Glucose and D-Fructose give 1 identical product (D-sorbitol)',
        sublabel: 'Misses C2 epimerization in fructose',
      },
      {
        letter: 'D',
        label: 'Both give a racemic mixture of 2 enantiomers',
        sublabel: 'Existing chiral centers at C3–C5 prevent racemate formation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check whether reducing C1 (—CHO in D-glucose) vs C2 (>C=O in D-fructose) generates a new stereocenter.',
    verdict:
      'D-Glucose reduces cleanly to a single alditol (D-sorbitol), whereas D-Fructose generates a new stereocenter at C2 to give two C2-epimers: D-sorbitol and D-mannitol.',
    solutionSteps: [
      'In D-glucose, reducing the terminal C1 aldehyde (—CHO → —CH₂OH) does NOT create a new chiral center, so only D-sorbitol (D-glucitol) forms.',
      'In D-fructose, the C2 ketone carbonyl is planar sp²; hydride attacks from both faces, creating both (2R) and (2S) configurations while C3, C4, and C5 remain fixed.',
      'Therefore D-fructose yields a pair of C2-epimers (diastereomers): D-sorbitol and D-mannitol.',
    ],
    trapNote:
      'The two products from D-fructose are C2-epimers (diastereomers), NOT enantiomers, because C3–C5 stay unchanged.',
  },
  {
    id: 'q39',
    pdfNumber: 'Q39',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Counting Total Alcohol Products from C₅H₁₀O Carbonyls + CH₃MgBr',
    prompt:
      'Consider ALL acyclic carbonyl isomers (aldehydes and ketones) with formula C₅H₁₀O. How many TOTAL alcohol products (including stereoisomers) are obtained upon treatment with CH₃MgBr followed by H₂O?',
    promptVisualKey: 'q39-prompt',
    solutionVisualKey: 'q39-sol',
    options: [
      {
        letter: 'A',
        label: '7 total products',
        sublabel: 'Counts structural alcohols only',
      },
      {
        letter: 'B',
        label: '11 total products',
        sublabel: 'Misses 2 stereoisomers from 2-methylbutanal',
      },
      {
        letter: 'C',
        label: '13 total products',
        sublabel: '10 from 4 aldehydes + 3 from 3 ketones',
      },
      {
        letter: 'D',
        label: '15 total products',
        sublabel: 'Overcounts achiral tertiary alcohols',
      },
    ],
    correctLetters: ['C'],
    hint: 'List all 4 aldehydes and 3 ketones of C₅H₁₀O, add CH₃ at C=O, and count the stereoisomers (2ⁿ) of each resulting alcohol.',
    verdict:
      'C₅H₁₀O has 4 acyclic aldehydes (yielding 2 + 2 + 4 + 2 = 10 stereoisomeric alcohols) and 3 ketones (yielding 1 + 1 + 1 = 3 achiral alcohols), for 13 total products.',
    solutionSteps: [
      '4 Aldehydes + CH₃MgBr: pentanal → hexan-2-ol (1*, 2); 3-methylbutanal → 4-methylpentan-2-ol (1*, 2); 2-methylbutanal → 3-methylpentan-2-ol (2*, 4); 2,2-dimethylpropanal → 3,3-dimethylbutan-2-ol (1*, 2). Subtotal = 10.',
      '3 Ketones + CH₃MgBr: pentan-2-one → 2-methylpentan-2-ol (achiral, 1); pentan-3-one → 3-methylpentan-3-ol (achiral, 1); 3-methylbutan-2-one → 2,3-dimethylbutan-2-ol (achiral, 1). Subtotal = 3.',
      'Total products (including stereoisomers) = 10 + 3 = 13.',
    ],
    trapNote:
      '2-Methylbutanal already has a chiral center at C2, so CH₃MgBr addition creates a second stereocenter and yields 4 stereoisomers (2 diastereomeric pairs), not 2.',
  },
  {
    id: 'q40',
    pdfNumber: 'Q40',
    topic: 'aldehydes-ketones',
    mode: 'single',
    title: 'Counting Total Alcohol Products from C₆H₁₂O Carbonyls + CH₃MgBr',
    prompt:
      'Consider ALL acyclic carbonyl isomers (8 aldehydes + 6 ketones) with formula C₆H₁₂O. How many TOTAL alcohol products (including stereoisomers) form with CH₃MgBr followed by H₂O?',
    promptVisualKey: 'q40-prompt',
    solutionVisualKey: 'q40-sol',
    options: [
      {
        letter: 'A',
        label: '14 total products',
        sublabel: 'Structural isomers only',
      },
      {
        letter: 'B',
        label: '28 total products',
        sublabel: 'Assumes all ketone products are achiral',
      },
      {
        letter: 'C',
        label: '31 total products',
        sublabel: '22 from 8 aldehydes + 9 from 6 ketones',
      },
      {
        letter: 'D',
        label: '34 total products',
        sublabel: 'Overcounts symmetrical ketones',
      },
    ],
    correctLetters: ['C'],
    hint: 'Watch the 6 ketones carefully: three of them (hexan-3-one, 3-methylpentan-2-one, and 2-methylpentan-3-one) produce CHIRAL tertiary alcohols!',
    verdict:
      'The 8 aldehydes produce 22 stereoisomeric 2° alcohols and the 6 ketones produce 9 tertiary alcohols (3 achiral + 3 chiral pairs), giving 31 total products.',
    solutionSteps: [
      '8 Aldehydes: five have no existing chiral center (hexanal, 4-methylpentanal, 2-ethylbutanal, 2,2-dimethylbutanal, 3,3-dimethylbutanal → 5 × 2 = 10) and three already contain a chiral center (2-methylpentanal, 3-methylpentanal, 2,3-dimethylbutanal → 3 × 4 = 12). Aldehyde subtotal = 22.',
      '6 Ketones: hexan-2-one (1), 4-methylpentan-2-one (1), and 3,3-dimethylbutan-2-one (1) give achiral 3° alcohols; hexan-3-one (2), 3-methylpentan-2-one (2), and 2-methylpentan-3-one (2) give chiral 3° alcohols. Ketone subtotal = 9.',
      'Total alcohol products (including stereoisomers) = 22 + 9 = 31.',
    ],
    trapNote:
      'Unlike C₅H₁₀O ketones, unsymmetrical C₆H₁₂O ketones such as hexan-3-one (Et—CO—n-Pr) gain four distinct groups at the carbinol carbon upon methyl addition and form chiral pairs.',
  },

  /* ========================================================================
     TOPIC 2 BACKFILL: ACYL DERIVATIVES & RINGS
     (Q15, Q16, Q17, Q18, Q60–61, Q62, Q68–69, Q71–72)
     ======================================================================== */
  {
    id: 'q15',
    pdfNumber: 'Q15',
    topic: 'acyl-derivatives',
    mode: 'multiple',
    title: 'Acetyl Chloride (CH₃COCl) Across All Five Reagents',
    prompt:
      'Select ALL correct reagent–product matches for acetyl chloride (CH₃—COCl) after aqueous workup.',
    promptVisualKey: 'q15-prompt',
    solutionVisualKey: 'q15-sol',
    options: [
      {
        letter: 'A',
        label: '(1) Excess CH₃MgBr, (2) H₂O → tert-Butanol (3° alcohol)',
        sublabel: 'SₙAE to acetone + second addition',
      },
      {
        letter: 'B',
        label: '(1) DIBAL-H (−78 °C), (2) H₂O → CH₃CHO',
        sublabel: 'Single hydride stops at aldehyde',
      },
      {
        letter: 'C',
        label: '(1) B₂H₆ (BH₃·THF), (2) H₂O → No Reaction',
        sublabel: 'Acid chlorides resist electrophilic borane',
      },
      {
        letter: 'D',
        label: 'NaBH₄ / EtOH → No Reaction',
        sublabel: 'Acid chlorides ARE reduced by NaBH₄',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Remember the two signature rules for acid chlorides: NaBH₄ DOES reduce them to 1° alcohols, while electrophilic B₂H₆ gives No Reaction.',
    verdict:
      'Excess CH₃MgBr (→ tert-butanol), LiAlH₄ (→ ethanol), and DIBAL-H at −78 °C (→ acetaldehyde) are all true. Claiming NaBH₄ gives No Reaction is false because acid chlorides are highly reactive and readily reduced by NaBH₄ to ethanol.',
    solutionSteps: [
      'Excess CH₃MgBr adds twice via acetone to give tert-butanol.',
      'Cold DIBAL-H transfers one hydride equivalent and stops at acetaldehyde CH₃CHO.',
      'B₂H₆ is an electrophilic reducing agent and does NOT react with electron-poor acid chlorides.',
      'Both LiAlH₄ and NaBH₄ reduce CH₃COCl completely to CH₃CH₂OH.',
    ],
    trapNote:
      'Students often confuse esters with acid chlorides: NaBH₄ ignores esters, but it rapidly reduces acid chlorides (—COCl) to primary alcohols.',
  },
  {
    id: 'q16',
    pdfNumber: 'Q16',
    topic: 'acyl-derivatives',
    mode: 'multiple',
    title: 'Methyl Acetate (CH₃COOCH₃) Across All Five Reagents',
    prompt:
      'Select ALL correct reagent–product outcomes for methyl acetate (CH₃COOCH₃) after aqueous workup.',
    promptVisualKey: 'q16-prompt',
    solutionVisualKey: 'q16-sol',
    options: [
      {
        letter: 'A',
        label: 'NaBH₄ / EtOH → No Reaction',
        sublabel: 'Esters are too unreactive for mild NaBH₄',
      },
      {
        letter: 'B',
        label: '(1) DIBAL-H (1 eq, −78 °C), (2) H₂O → CH₃CHO + CH₃OH',
        sublabel: 'Tetrahedral aluminate stops at aldehyde',
      },
      {
        letter: 'C',
        label: 'LiAlH₄ / H₂O  or  B₂H₆ / H₂O → CH₃CH₂OH + CH₃OH',
        sublabel: 'Complete reduction to two alcohols',
      },
      {
        letter: 'D',
        label: '(1) Excess CH₃MgBr, (2) H₂O → CH₃COCH₃ + CH₃OH',
        sublabel: 'Cannot stop at ketone with excess Grignard',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Esters resist NaBH₄, stop at aldehydes with cold DIBAL-H, and react twice with excess CH₃MgBr.',
    verdict:
      'NaBH₄ gives No Reaction, LiAlH₄ reduces the ester to ethanol + methanol, and cold DIBAL-H stops at acetaldehyde. With excess CH₃MgBr, the intermediate acetone reacts immediately to form tert-butanol + MeOH.',
    solutionSteps: [
      'NaBH₄/EtOH cannot reduce simple esters due to strong +M resonance from —OCH₃.',
      'Cold DIBAL-H (−78 °C) forms a stable tetrahedral intermediate that hydrolyzes to CH₃CHO + MeOH.',
      'Both LiAlH₄ and B₂H₆ fully reduce methyl acetate to CH₃CH₂OH + MeOH.',
      'Excess CH₃MgBr yields tert-butanol + MeOH, NOT acetone.',
    ],
    trapNote:
      'Unlike acid chlorides, esters give No Reaction with NaBH₄/EtOH—this is the cornerstone of aldehyde/ketone-over-ester chemoselectivity.',
  },
  {
    id: 'q17',
    pdfNumber: 'Q17',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Acetic Anhydride with Grignard, Hydrides & DIBAL-H',
    prompt:
      'Identify the correct product summary for acetic anhydride (CH₃COOCOCH₃) with (I) excess CH₃MgBr / H₂O, (II) LAH or B₂H₆ / H₂O, and (III) DIBAL-H (−78 °C) / H₂O.',
    promptVisualKey: 'q17-prompt',
    solutionVisualKey: 'q17-sol',
    options: [
      {
        letter: 'A',
        label: '(I) t-BuOH + CH₃COOH  |  (II) 2 CH₃CH₂OH  |  (III) CH₃CHO + CH₃COOH',
        sublabel: 'Carboxylate leaving group resists further Grignard/DIBAL attack',
      },
      {
        letter: 'B',
        label: '(I) 2 t-BuOH  |  (II) CH₃CH₂OH + CH₃COOH  |  (III) 2 CH₃CHO',
        sublabel: 'Incorrectly assumes both halves react identically',
      },
      {
        letter: 'C',
        label: '(I) Acetone + CH₃COOH  |  (II) 2 CH₃CHO  |  (III) No Reaction',
        sublabel: 'Under-reduces both Grignard and LAH pathways',
      },
      {
        letter: 'D',
        label: '(I) t-BuOH + CH₃OH  |  (II) CH₃CH₂OH + CH₃OH  |  (III) CH₃CHO + CH₃OH',
        sublabel: 'Confuses anhydride with methyl acetate',
      },
    ],
    correctLetters: ['A'],
    hint: 'In an anhydride, the leaving group is carboxylate (CH₃COO⁻), which resists further Grignard or cold 1-eq DIBAL-H attack, whereas excess LAH/B₂H₆ reduces both halves.',
    verdict:
      'Grignard gives t-BuOH + CH₃COOH (from the displaced acetate), LAH/B₂H₆ give 2 equivalents of ethanol, and cold 1-eq DIBAL-H yields CH₃CHO + CH₃COOH.',
    solutionSteps: [
      'With CH₃MgBr, the first SₙAE step displaces resonance-stabilized CH₃COO⁻ (unreactive toward Grignard) and forms acetone, which adds a second CH₃MgBr → t-BuOH + CH₃COOH after workup.',
      'With excess LiAlH₄ or B₂H₆, both carbonyl halves reduce completely to primary alcohol → 2 eq CH₃CH₂OH.',
      'With 1 eq DIBAL-H at −78 °C, single hydride addition collapses to CH₃CHO + CH₃COOH upon aqueous workup.',
    ],
    trapNote:
      'Unlike an ester (which releases —OR), an anhydride releases CH₃COO⁻—so excess Grignard produces only 1 eq of 3° alcohol plus 1 eq of carboxylic acid.',
  },
  {
    id: 'q18',
    pdfNumber: 'Q18',
    topic: 'acyl-derivatives',
    mode: 'multiple',
    title: 'Phosgene (COCl₂) Across Five Standard Reagents',
    prompt:
      'Select ALL correct outcomes when phosgene (COCl₂) is treated with the indicated reagents followed by aqueous workup.',
    promptVisualKey: 'q18-prompt',
    solutionVisualKey: 'q18-sol',
    options: [
      {
        letter: 'A',
        label: '(1) Excess CH₃MgBr, (2) H₂O → tert-Butanol (consumes 3 eq)',
        sublabel: 'Two SₙAE steps + one ketone addition',
      },
      {
        letter: 'B',
        label: 'LiAlH₄ / H₂O  or  NaBH₄ / EtOH → CH₃OH',
        sublabel: 'Complete reduction of both C—Cl bonds and C=O',
      },
      {
        letter: 'C',
        label: '(1) DIBAL-H (1 eq, −78 °C), (2) H₂O → HCOCl',
        sublabel: 'Single hydride replaces one Cl',
      },
      {
        letter: 'D',
        label: '(1) B₂H₆ (BH₃·THF), (2) H₂O → CH₃OH',
        sublabel: 'Acid halides do not react with B₂H₆',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Phosgene is a double acid chloride: excess CH₃MgBr adds THREE times, LAH/NaBH₄ give methanol, DIBAL-H delivers 1 H⁻, and B₂H₆ gives No Reaction.',
    verdict:
      'Excess CH₃MgBr yields tert-butanol (consuming 3 eq), LiAlH₄ reduces phosgene to methanol, and NaBH₄ also gives methanol. Phosgene is an acid chloride and undergoes No Reaction with electrophilic B₂H₆.',
    solutionSteps: [
      'Excess CH₃MgBr performs two SₙAE displacements (COCl₂ → CH₃COCl → CH₃COCH₃) followed by final addition → tert-butanol (3 eq consumed).',
      'LiAlH₄ and NaBH₄ reduce both acyl chloride bonds and the carbonyl all the way to CH₃OH.',
      'Cold DIBAL-H delivers a single hydride to give formyl chloride (HCOCl); B₂H₆ does not reduce acid chlorides (No Reaction).',
    ],
    trapNote:
      'Count the leaving groups on COCl₂: two Cl⁻ displacements plus one final π-bond addition equals 3 equivalents of CH₃MgBr.',
  },
  {
    id: 'q60-61',
    pdfNumber: 'Q60–Q61',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Strain-Driven Ring Opening of Cyclopropanone (1:1 vs 2:1)',
    prompt:
      'Predict the major products when CH₃MgCl reacts with cyclopropanone in a 1:1 ratio (Q60) and in a 2:1 ratio (Q61), each followed by aqueous workup.',
    promptVisualKey: 'q60-prompt',
    solutionVisualKey: 'q60-sol',
    options: [
      {
        letter: 'A',
        label: '1:1 → Butan-2-one  |  2:1 → 2-Methylbutan-2-ol',
        sublabel: 'Ring opening relieves cyclopropane strain to regenerate ketone',
        visualKey: 'q60-opt-a',
      },
      {
        letter: 'B',
        label: '1:1 → 1-Methylcyclopropan-1-ol  |  2:1 → 1-Methylcyclopropan-1-ol',
        sublabel: 'Ignores rapid alkoxide ring opening',
        visualKey: 'q60-opt-b',
      },
      {
        letter: 'C',
        label: '1:1 → Butanal  |  2:1 → Pentan-2-ol',
        sublabel: 'Wrong regioselectivity of C—C cleavage',
        visualKey: 'q60-opt-c',
      },
      {
        letter: 'D',
        label: '1:1 → Acetone  |  2:1 → tert-Butanol',
        sublabel: 'Loses a ring carbon',
        visualKey: 'q60-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'After CH₃⁻ adds to cyclopropanone, the oxyanion pushes back to re-form C=O and break the strained 3-membered ring C—C bond.',
    verdict:
      'At 1:1, strain-relieving ring opening of the cyclopropoxide gives butan-2-one after workup; at 2:1, a second CH₃MgCl adds to that ketone to form 2-methylbutan-2-ol.',
    solutionSteps: [
      'Nucleophilic attack of CH₃ᵟ⁻ on cyclopropanone forms 1-methylcyclopropoxide.',
      'To relieve ~27 kcal/mol of 3-membered ring strain, O⁻ pushes electrons back to re-form C=O and cleave an adjacent ring C—C bond, producing the β-carbanion ⁻CH₂—CH₂—CO—CH₃.',
      'At 1:1 stoichiometry, aqueous workup protonates this intermediate to give butan-2-one.',
      'At 2:1 stoichiometry, the second equivalent of CH₃MgCl attacks the newly formed ketone C=O to yield 2-methylbutan-2-ol after workup.',
    ],
    trapNote:
      'Unlike ordinary ketones, cyclopropanone acts like an acyl-equivalent under nucleophilic attack because ring strain breaks the C—C bond instead of stopping at the cyclic alkoxide.',
  },
  {
    id: 'q62',
    pdfNumber: 'Q62',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Tandem Ring-Opening & Annulation of Cyclopropanone (1:2 Ratio)',
    prompt:
      'Predict the final cyclic product when CH₃MgCl reacts with 2 equivalents of cyclopropanone (1:2 ratio) followed by aqueous workup.',
    promptVisualKey: 'q62-prompt',
    solutionVisualKey: 'q62-sol',
    options: [
      {
        letter: 'A',
        label: '4-Hydroxy-4-methylcyclohexan-1-one',
        sublabel: 'Double ring opening + 6-membered intramolecular cyclization',
        visualKey: 'q62-opt-a',
      },
      {
        letter: 'B',
        label: 'Heptane-2,5-dione',
        sublabel: 'Acyclic intermediate before ring closure',
        visualKey: 'q62-opt-b',
      },
      {
        letter: 'C',
        label: '3-Hydroxy-3-methylcyclopentan-1-one',
        sublabel: 'Wrong ring size (5-membered instead of 6)',
        visualKey: 'q62-opt-c',
      },
      {
        letter: 'D',
        label: '2-Methylbutan-2-ol',
        sublabel: 'That is the 2:1 Grignard-excess product',
        visualKey: 'q62-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Let the β-carbanion (⁻CH₂—CH₂—CO—CH₃) attack a second cyclopropanone, open the second ring, and count the ring size when the new carbanion attacks the distant ketone.',
    verdict:
      'Sequential ring opening of two cyclopropanone molecules generates a 6-keto carbanion (C1⁻ to C6=O) that cyclizes intramolecularly to 4-hydroxy-4-methylcyclohexan-1-one.',
    solutionSteps: [
      'First cyclopropanone + CH₃MgCl opens to the β-carbanion ⁻CH₂—CH₂—CO—CH₃.',
      'Because cyclopropanone is in 2× excess, this carbanion attacks a second molecule of cyclopropanone, whose alkoxide again opens to relieve ring strain: ⁻CH₂—CH₂—CO—CH₂—CH₂—CO—CH₃ (7 carbons, carbanion at C1 and ketone at C6).',
      'Intramolecular 6-exo-trig attack of C1⁻ onto the C6 carbonyl closes a strain-free 6-membered ring.',
      'Aqueous workup gives 4-hydroxy-4-methylcyclohexan-1-one.',
    ],
    trapNote:
      'Count the chain carefully after the second ring opens: C1⁻ attacking C6(=O) leaves the methyl group at C6 (now C4 of the cyclohexanone) as a tertiary alcohol alongside the C3 ketone.',
  },
  {
    id: 'q68-69',
    pdfNumber: 'Q68–Q69',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Ring Opening of Oxirane (3-Membered) vs Oxetane (4-Membered)',
    prompt:
      'Predict the major alcohols formed when CH₃MgCl reacts with oxirane (Q68) and oxetane (Q69), each followed by aqueous workup.',
    promptVisualKey: 'q68-prompt',
    solutionVisualKey: 'q68-sol',
    options: [
      {
        letter: 'A',
        label: 'Oxirane → Propan-1-ol (2C + 1C)  |  Oxetane → Butan-1-ol (3C + 1C)',
        sublabel: 'Both strained small cyclic ethers open via Sₙ2',
        visualKey: 'q68-opt-a',
      },
      {
        letter: 'B',
        label: 'Oxirane → Propan-1-ol  |  Oxetane → No Reaction',
        sublabel: 'Oxetane still has ~25 kcal/mol ring strain and reacts',
        visualKey: 'q68-opt-b',
      },
      {
        letter: 'C',
        label: 'Oxirane → Ethanol  |  Oxetane → Propan-1-ol',
        sublabel: 'Forgets to add the incoming methyl carbon',
        visualKey: 'q68-opt-c',
      },
      {
        letter: 'D',
        label: 'Oxirane → Propan-2-ol  |  Oxetane → Butan-2-ol',
        sublabel: 'Ring opening of unsubstituted rings always yields 1° alcohols',
        visualKey: 'q68-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both 3-membered oxirane and 4-membered oxetane possess high angle strain (~25–27 kcal/mol), allowing CH₃MgCl to extend the chain by 2 carbons or 3 carbons respectively.',
    verdict:
      'Oxirane opens with CH₃MgCl to extend the chain by 2 carbons (propan-1-ol), while oxetane opens to extend the chain by 3 carbons (butan-1-ol).',
    solutionSteps: [
      'Oxirane (3-membered) undergoes Sₙ2 attack by CH₃ᵟ⁻ at either CH₂ carbon, cleaving the C—O bond to yield CH₃—CH₂—CH₂—OH (propan-1-ol) after workup.',
      'Oxetane (4-membered) is also highly angle-strained; CH₃ᵟ⁻ attacks an α-CH₂ carbon to cleave the C—O bond, yielding CH₃—CH₂—CH₂—CH₂—OH (butan-1-ol).',
    ],
    trapNote:
      'Do not assume only epoxides react with Grignards—4-membered oxetanes also open cleanly, whereas 5-membered THF is unstrained and does not react.',
  },
  {
    id: 'q71-72',
    pdfNumber: 'Q71–Q72',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Benzoxetene (4-Membered Strained) vs THF (5-Membered Unstrained)',
    prompt:
      'Predict the outcomes when CH₃MgCl reacts with benzoxetene (Q71) and tetrahydrofuran (THF, Q72), each followed by aqueous workup.',
    promptVisualKey: 'q71-prompt',
    solutionVisualKey: 'q71-sol',
    options: [
      {
        letter: 'A',
        label: 'Q71 → 2-Ethylphenol  |  Q72 → No Reaction (THF is unstrained)',
        sublabel: 'Sₙ2 at sp³ CH₂ expels phenoxide; THF is a Grignard solvent',
        visualKey: 'q71-opt-a',
      },
      {
        letter: 'B',
        label: 'Q71 → 2-Methylbenzyl alcohol  |  Q72 → Pentan-1-ol',
        sublabel: 'Cannot do Sₙ2 at sp² aryl carbon; THF does not open',
        visualKey: 'q71-opt-b',
      },
      {
        letter: 'C',
        label: 'Q71 → No Reaction  |  Q72 → Pentan-1-ol',
        sublabel: 'Reversed ring-strain reactivity',
        visualKey: 'q71-opt-c',
      },
      {
        letter: 'D',
        label: 'Q71 → 2-Ethylphenol  |  Q72 → Pentan-1-ol',
        sublabel: 'THF is stable toward Grignard reagents',
        visualKey: 'q71-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In benzoxetene, CH₃ᵟ⁻ can only perform Sₙ2 at the sp³ benzylic CH₂ (never at the aromatic sp² carbon), expelling a resonance-stabilized phenoxide. Remember THF is literally used as a Grignard solvent!',
    verdict:
      'Benzoxetene undergoes strain-relieving Sₙ2 ring opening at its sp³ benzylic CH₂ to give 2-ethylphenol, while 5-membered THF is stable and gives No Reaction.',
    solutionSteps: [
      'Benzoxetene has a highly strained 4-membered oxetane ring fused to benzene.',
      'CH₃ᵟ⁻ attacks the sp³ benzylic —CH₂— carbon via Sₙ2 (attack at the aromatic sp² C—O is forbidden), breaking the C—O bond to release resonance-stabilized o-ethylphenoxide → 2-ethylphenol after workup.',
      'THF (5-membered ring) has negligible angle strain, which is why it serves as an inert solvent for Grignard reagents (No Reaction).',
    ],
    trapNote:
      'Always check hybridization before opening an aryl cyclic ether: Sₙ2 occurs exclusively at the sp³ CH₂ carbon, leaving the oxygen attached to the benzene ring as a phenol.',
  },

  /* ========================================================================
     TOPIC 3 BACKFILL: NITRILES, ACIDS & ACID–BASE
     (Q2, Q19, Q23–24, Q27, Q33, Q50, Q56, Q57, Q58–59)
     ======================================================================== */
  {
    id: 'q2',
    pdfNumber: 'Q2',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Competing Intramolecular Sites: —SH vs C=S vs C—Br',
    prompt:
      'The shown molecule contains a Grignard center (—MgBr) alongside a thiol (—SH), a thioketone (C=S), and a primary bromide (—Br). Which reaction occurs FIRST?',
    promptVisualKey: 'q2-prompt',
    solutionVisualKey: 'q2-sol',
    options: [
      {
        letter: 'A',
        label: 'Intramolecular Acid–Base quench with —SH',
        sublabel: 'Fastest step: proton transfer quenches C—MgBr to C—H and forms —S⁻MgBr⁺',
        visualKey: 'q2-opt-a',
      },
      {
        letter: 'B',
        label: 'Intramolecular nucleophilic addition to C=S',
        sublabel: 'Slower than proton transfer from —SH',
        visualKey: 'q2-opt-b',
      },
      {
        letter: 'C',
        label: 'Intramolecular Sₙ2 displacement of Br⁻',
        sublabel: 'Slowest of the three pathways',
        visualKey: 'q2-opt-c',
      },
      {
        letter: 'D',
        label: 'Elimination of HBr to form an alkene',
        sublabel: 'Does not outcompete thiol deprotonation',
        visualKey: 'q2-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Apply the universal Grignard rate order: Acid–Base (H⁺ transfer) ≫ Nucleophilic Addition (C=O / C=S) > Sₙ2 (C—Br).',
    verdict:
      'Intramolecular Acid–Base proton transfer from the acidic thiol (—SH, pKₐ ~ 10) instantaneously quenches the strongly basic carbanion (pKₐ ~ 50) before C=S addition or C—Br Sₙ2 can occur.',
    solutionSteps: [
      'Rank all three functional groups against the basic/nucleophilic C—MgBr center: —SH (acid–base) ≫ C=S (addition) > C—Br (Sₙ2).',
      'Proton transfer from —SH has almost zero activation barrier and immediately converts —CH(MgBr)— into —CH₂— while generating the thiolate salt (⁻S—...—Br).',
      'Neither the thioketone (C=S) nor the terminal bromide (—Br) can react with the Grignard center once it is quenched.',
    ],
    trapNote:
      'Even though C=S is a good electrophile and —Br is a good leaving group, ANY active acidic proton (—OH, —SH, —COOH, —NH) destroys a Grignard reagent instantaneously.',
  },
  {
    id: 'q19',
    pdfNumber: 'Q19',
    topic: 'nitriles-acids-amides',
    mode: 'multiple',
    title: 'Acetonitrile (CH₃—C≡N) Across All Five Reagents',
    prompt:
      'Select ALL correct reagent–product matches for acetonitrile (CH₃—CN) after aqueous workup.',
    promptVisualKey: 'q19-prompt',
    solutionVisualKey: 'q19-sol',
    options: [
      {
        letter: 'A',
        label: '(1) CH₃MgBr, (2) H₂O → Acetone (CH₃COCH₃)',
        sublabel: 'Imine salt hydrolyzes cleanly to ketone',
      },
      {
        letter: 'B',
        label: '(1) LiAlH₄, (2) H₂O  or  (1) B₂H₆, (2) H₂O → CH₃CH₂NH₂',
        sublabel: 'Double hydride reduction to 1° amine',
      },
      {
        letter: 'C',
        label: '(1) DIBAL-H (−78 °C), (2) H₂O → CH₃CHO',
        sublabel: 'Single hydride gives imine → aldehyde on hydrolysis',
      },
      {
        letter: 'D',
        label: 'NaBH₄ / EtOH → CH₃CH₂NH₂',
        sublabel: 'Nitriles do NOT react with NaBH₄',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Check why CH₃MgBr stops at the ketone (anionic imine salt), DIBAL-H stops at the aldehyde, LAH/B₂H₆ give the 1° amine, and NaBH₄ gives No Reaction.',
    verdict:
      'CH₃MgBr stops at acetone after H₂O workup, LiAlH₄ reduces the nitrile to ethylamine, and cold DIBAL-H gives acetaldehyde. NaBH₄/EtOH is too mild to reduce a nitrile (No Reaction).',
    solutionSteps: [
      'CH₃MgBr adds once to CH₃—C≡N to form (CH₃)₂C=N⁻MgBr⁺; negative charge prevents a second Grignard addition, and aqueous hydrolysis converts the imine to acetone.',
      'LiAlH₄ and B₂H₆ both deliver two hydride equivalents across C≡N to yield ethylamine CH₃CH₂NH₂.',
      'Cold DIBAL-H transfers one hydride to form an aluminum imine complex that hydrolyzes to CH₃CHO.',
      'NaBH₄/EtOH gives No Reaction with simple nitriles.',
    ],
    trapNote:
      'Nitriles + Grignards ALWAYS stop at ketones (not 3° alcohols), because the anionic imine intermediate repels a second nucleophilic attack.',
  },
  {
    id: 'q23-24',
    pdfNumber: 'Q23–Q24',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Carboxylation (CO₂) & Sulfonation (SO₃) of CH₃MgBr',
    prompt:
      'Predict the major products when CH₃MgBr reacts separately with CO₂ (Q23) and SO₃ (Q24), each followed by H₂O workup.',
    promptVisualKey: 'q23-prompt',
    solutionVisualKey: 'q23-sol',
    options: [
      {
        letter: 'A',
        label: 'Q23 → CH₃COOH (acetic acid)  |  Q24 → CH₃SO₃H (methanesulfonic acid)',
        sublabel: 'Single addition stops at resonance-stabilized anion before workup',
        visualKey: 'q23-opt-a',
      },
      {
        letter: 'B',
        label: 'Q23 → tert-Butanol  |  Q24 → CH₃SO₃H',
        sublabel: 'Carboxylate salt resists further Grignard addition',
        visualKey: 'q23-opt-b',
      },
      {
        letter: 'C',
        label: 'Q23 → CH₃COOH  |  Q24 → CH₃SO₂H',
        sublabel: 'SO₂ gives sulfinic acid; SO₃ gives sulfonic acid',
        visualKey: 'q23-opt-c',
      },
      {
        letter: 'D',
        label: 'Q23 → Acetone  |  Q24 → CH₃SH',
        sublabel: 'Incorrect oxidation states',
        visualKey: 'q23-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both O=C=O and SO₃ accept one CH₃ᵟ⁻ addition to form resonance-stabilized salts (CH₃COO⁻ and CH₃SO₃⁻) that resist further attack.',
    verdict:
      'CO₂ undergoes single nucleophilic addition to give acetic acid (CH₃COOH), and SO₃ analogously yields methanesulfonic acid (CH₃SO₃H).',
    solutionSteps: [
      'CH₃ᵟ⁻ attacks the central electrophilic carbon of O=C=O to form acetate salt CH₃COO⁻MgBr⁺, which does not add a second Grignard equivalent → CH₃COOH on workup.',
      'Similarly, CH₃ᵟ⁻ attacks the electrophilic sulfur of SO₃ to form methanesulfonate CH₃SO₃⁻MgBr⁺ → CH₃SO₃H on aqueous workup.',
    ],
    trapNote:
      'Keep SO₃ and SO₂ distinct: SO₃ gives a sulfonic acid (R—SO₃H), whereas SO₂ (Q55) gives a sulfinic acid (R—SO₂H).',
  },
  {
    id: 'q27',
    pdfNumber: 'Q27',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Aryl Halide Carboxylation via Phenylmagnesium Halide',
    prompt:
      'Predict the major product of the two-step conversion of halobenzene (Ph—X) with (1) Mg / THF and (2) CO₂ followed by H₂O.',
    promptVisualKey: 'q27-prompt',
    solutionVisualKey: 'q27-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzoic acid (Ph—COOH)',
        sublabel: 'PhMgX + CO₂ → PhCOO⁻ → PhCOOH',
        visualKey: 'q27-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzaldehyde (Ph—CHO)',
        sublabel: 'CO₂ is at the +4 acid oxidation state',
        visualKey: 'q27-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzophenone (Ph₂C=O)',
        sublabel: 'Carboxylate salt does not react a second time',
        visualKey: 'q27-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenol (Ph—OH)',
        sublabel: 'Requires O₂ rather than CO₂',
        visualKey: 'q27-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Mg/THF converts the aryl halide into PhMgX, which then adds once to CO₂.',
    verdict:
      'Magnesium inserts into Ph—X in THF to form PhMgX, which adds once to CO₂ to give benzoic acid (PhCOOH) after aqueous workup.',
    solutionSteps: [
      'Step 1: Mg in THF inserts into the aryl C—X bond (even for Ph—Cl in THF) to form PhMgX.',
      'Step 2: Phᵟ⁻ attacks CO₂ to form benzoate salt PhCOO⁻MgX⁺, which protonates to benzoic acid (PhCOOH) upon adding H₂O.',
    ],
    trapNote:
      'This is one of the cleanest methods to extend an aryl halide by one carbon directly into an aromatic carboxylic acid.',
  },
  {
    id: 'q33',
    pdfNumber: 'Q33',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Complete Deoxygenation of Primary Amides (LiAlH₄ vs B₂H₆)',
    prompt:
      'What is the product when a primary amide (R—CONH₂) is reduced with LiAlH₄ or B₂H₆ (followed by workup), and which reagent is preferred practically?',
    promptVisualKey: 'q33-prompt',
    solutionVisualKey: 'q33-sol',
    options: [
      {
        letter: 'A',
        label: 'R—CH₂—NH₂ (1° amine); B₂H₆ is preferred over expensive LiAlH₄',
        sublabel: 'C=O oxygen is removed as Al/B-oxide while nitrogen remains',
      },
      {
        letter: 'B',
        label: 'R—CH₂—OH (1° alcohol) + NH₃; LiAlH₄ is preferred',
        sublabel: 'Amides do NOT cleave C—N to form alcohols',
      },
      {
        letter: 'C',
        label: 'R—CHO (aldehyde); only LiAlH₄ reacts',
        sublabel: 'Reduction goes past imine to the amine',
      },
      {
        letter: 'D',
        label: 'R—C≡N (nitrile); B₂H₆ dehydrates the amide',
        sublabel: 'Hydrides reduce rather than dehydrate',
      },
    ],
    correctLetters: ['A'],
    hint: 'Unlike esters (where —OR leaves to give alcohols), in amides oxygen coordinates to Al/B and leaves, keeping nitrogen attached to carbon.',
    verdict:
      'Both LiAlH₄ and B₂H₆ reduce R—CONH₂ cleanly to the primary amine R—CH₂—NH₂ (via an imine intermediate), with B₂H₆ preferred over expensive LiAlH₄.',
    solutionSteps: [
      'In amide reduction, oxygen binds strongly to aluminum or boron and becomes the better leaving group than nitrogen.',
      'Elimination of the O–Al / O–B unit generates an imine (R—CH=NH), which receives a second hydride to give R—CH₂—NH₂.',
      'Both LiAlH₄ and B₂H₆ perform this conversion cleanly; B₂H₆ is faster, chemoselective, and avoids expensive LiAlH₄.',
    ],
    trapNote:
      'Never reduce an amide to an alcohol—esters give alcohols (C—O cleavage), whereas amides give amines (C=O deoxygenation).',
  },
  {
    id: 'q50',
    pdfNumber: 'Q50',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Five-Step Synthesis from Nitrobenzene via Benzonitrile',
    prompt:
      'Identify the final product obtained when nitrobenzene undergoes: (1) Sn/HCl, (2) HNO₂, (3) CuCN/KCN, (4) PhMgBr, and (5) H₃O⁺.',
    promptVisualKey: 'q50-prompt',
    solutionVisualKey: 'q50-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzophenone (Ph—CO—Ph)',
        sublabel: 'PhNO₂ → PhNH₂ → PhN₂⁺Cl⁻ → PhCN → Ph₂C=O',
        visualKey: 'q50-opt-a',
      },
      {
        letter: 'B',
        label: 'Triphenylmethanol (Ph₃C—OH)',
        sublabel: 'Nitrile addition stops at the imine/ketone stage',
        visualKey: 'q50-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzoic acid (Ph—COOH)',
        sublabel: 'Misses PhMgBr addition before hydrolysis',
        visualKey: 'q50-opt-c',
      },
      {
        letter: 'D',
        label: 'Biphenyl (Ph—Ph)',
        sublabel: 'No direct aryl coupling occurs',
        visualKey: 'q50-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Trace each intermediate step by step: nitro reduction → diazotization → Sandmeyer cyanation → Grignard addition to nitrile → imine hydrolysis.',
    verdict:
      'The sequence converts nitrobenzene into benzonitrile (PhCN), which reacts with PhMgBr and H₃O⁺ to stop cleanly at benzophenone (Ph₂C=O).',
    solutionSteps: [
      '(1) Sn/HCl reduces nitrobenzene (PhNO₂) to aniline (PhNH₂).',
      '(2) HNO₂ (NaNO₂/HCl, 0–5 °C) diazotizes aniline to benzenediazonium chloride (PhN₂⁺Cl⁻).',
      '(3) Sandmeyer reaction with CuCN/KCN replaces —N₂⁺ with —CN to yield benzonitrile (PhCN).',
      '(4–5) PhMgBr adds once to Ph—C≡N to form Ph₂C=N⁻MgBr⁺, which hydrolyzes with H₃O⁺ to benzophenone (Ph₂C=O).',
    ],
    trapNote:
      'Do not over-add PhMgBr to get triphenylmethanol—PhCN forms an anionic ketimine salt that only becomes benzophenone after H₃O⁺ is added.',
  },
  {
    id: 'q56',
    pdfNumber: 'Q56',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Reaction of CH₃MgCl with Chloramine (H₂N—Cl, 2:1)',
    prompt:
      'Predict the products formed when 2 equivalents of CH₃MgCl react with 1 equivalent of chloramine (H₂N—Cl) followed by workup.',
    promptVisualKey: 'q56-prompt',
    solutionVisualKey: 'q56-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₄ + CH₃NH₂',
        sublabel: 'Eq 1: Acid–Base (CH₄); Eq 2: Sₙ2 at N displacing Cl⁻ (CH₃NH₂)',
      },
      {
        letter: 'B',
        label: 'CH₃Cl + NH₃',
        sublabel: 'Wrong polarity of N—Cl attack',
      },
      {
        letter: 'C',
        label: '2 CH₄ + NH₂Cl (only Acid–Base)',
        sublabel: 'Second equivalent attacks electrophilic N—Cl',
      },
      {
        letter: 'D',
        label: 'CH₃—CH₃ + N₂H₄',
        sublabel: 'No radical dimerization occurs',
      },
    ],
    correctLetters: ['A'],
    hint: 'Chloramine has an acidic N—H bond AND a weak N—Cl bond with a good leaving group (Cl⁻). Use Eq 1 for Acid–Base and Eq 2 for Sₙ2 at nitrogen.',
    verdict:
      'The first equivalent of CH₃MgCl deprotonates H₂N—Cl to evolve CH₄, and the second equivalent performs nucleophilic substitution at nitrogen (displacing Cl⁻) to yield CH₃NH₂.',
    solutionSteps: [
      'Equivalent 1 (Acid–Base): CH₃ᵟ⁻ abstracts an acidic proton from H₂N—Cl, releasing CH₄ gas and generating ⁻NH—Cl.',
      'Equivalent 2 (Nucleophilic attack at N): CH₃ᵟ⁻ attacks nitrogen and expels Cl⁻ to form CH₃—NH⁻MgCl⁺.',
      'Workup protonates the amide salt to give methylamine (CH₃NH₂), so total products are CH₄ + CH₃NH₂.',
    ],
    trapNote:
      'Because 1 equivalent is always consumed in Acid–Base deprotonation first, a 2:1 Grignard-to-chloramine ratio is required to obtain CH₃NH₂.',
  },
  {
    id: 'q57',
    pdfNumber: 'Q57',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'CH₃MgCl with Cyanogen (NC—CN) at 1:1 vs 2:1 Stoichiometry',
    prompt:
      'Predict the major products when CH₃MgCl reacts with cyanogen (N≡C—C≡N) in a 1:1 ratio and in a 2:1 ratio (followed by aqueous workup).',
    promptVisualKey: 'q57-prompt',
    solutionVisualKey: 'q57-sol',
    options: [
      {
        letter: 'A',
        label: '1:1 → CH₃—CN (acetonitrile)  |  2:1 → CH₃COCH₃ (acetone)',
        sublabel: 'First eq displaces CN⁻; second eq adds to CH₃CN → ketone',
      },
      {
        letter: 'B',
        label: '1:1 → CH₃—CO—CN  |  2:1 → CH₃—CO—CO—CH₃',
        sublabel: 'Misses elimination of CN⁻ as a pseudohalide leaving group',
      },
      {
        letter: 'C',
        label: '1:1 → CH₃—CH₂—NH₂  |  2:1 → tert-Butanol',
        sublabel: 'Grignards do not reduce nitriles to amines',
      },
      {
        letter: 'D',
        label: '1:1 → No Reaction  |  2:1 → CH₃—CN',
        sublabel: 'Cyanogen is highly electrophilic',
      },
    ],
    correctLetters: ['A'],
    hint: 'Treat one —CN group of NC—CN as a pseudohalide leaving group (like Cl⁻) during the first addition–elimination step.',
    verdict:
      'At 1:1, CH₃MgCl displaces CN⁻ from cyanogen to form acetonitrile (CH₃CN); at 2:1, the second equivalent adds to CH₃CN to yield acetone after hydrolysis.',
    solutionSteps: [
      '1:1 Reaction: CH₃ᵟ⁻ adds to one C≡N carbon of NC—CN; electron pushback from nitrogen expels the other cyanide ion (CN⁻), forming acetonitrile (CH₃—C≡N).',
      '2:1 Reaction: The second equivalent of CH₃MgCl adds to CH₃—C≡N to generate the ketimine salt (CH₃)₂C=N⁻MgCl⁺.',
      'Aqueous workup hydrolyzes the ketimine to acetone (CH₃COCH₃).',
    ],
    trapNote:
      'Cyanogen behaves like a nitrile-acyl chloride hybrid: CN⁻ leaves on the first attack (1:1 → CH₃CN), and the resulting nitrile reacts once more (2:1 → acetone).',
  },
  {
    id: 'q58-59',
    pdfNumber: 'Q58–Q59',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Electrophilic Amination: CH₃MgCl with NH₂—OEt (Q58) & PhO—NH₂ (Q59)',
    prompt:
      'Predict the products when 2 equivalents of CH₃MgCl react with O-ethylhydroxylamine (NH₂—OEt, Q58) and O-phenylhydroxylamine (PhO—NH₂, Q59) after workup.',
    promptVisualKey: 'q58-prompt',
    solutionVisualKey: 'q58-sol',
    options: [
      {
        letter: 'A',
        label: 'Q58 → CH₄ + CH₃NH₂ + EtOH  |  Q59 → CH₄ + CH₃NH₂ + PhOH',
        sublabel: 'Eq 1: Acid–Base (CH₄); Eq 2: Sₙ2 at N expelling ⁻OEt / ⁻OPh',
      },
      {
        letter: 'B',
        label: 'Q58 → CH₃—OEt + NH₃  |  Q59 → PhOCH₃ + NH₃',
        sublabel: 'Attack occurs at N, not at O',
      },
      {
        letter: 'C',
        label: 'Q58 → CH₄ only (No substitution)  |  Q59 → CH₄ + CH₃NH₂ + PhOH',
        sublabel: 'Both weak N—O bonds undergo substitution at 2:1',
      },
      {
        letter: 'D',
        label: 'Q58 → Et—CH₃ + NH₂OH  |  Q59 → Ph—CH₃ + NH₂OH',
        sublabel: 'C—O cleavage does not occur here',
      },
    ],
    correctLetters: ['A'],
    hint: 'Just like H₂N—Cl (Q56), both alkoxyamines first consume 1 eq of CH₃MgCl in Acid–Base (evolving CH₄), then accept a second CH₃ᵟ⁻ at nitrogen to expel ⁻OEt or ⁻OPh.',
    verdict:
      'Both Q58 and Q59 undergo 1:1 Acid–Base deprotonation (CH₄) followed by 2:1 nucleophilic attack at nitrogen displacing the alkoxide/phenoxide leaving group → CH₄ + CH₃NH₂ + EtOH (or PhOH).',
    solutionSteps: [
      'Equivalent 1 (Acid–Base): CH₃ᵟ⁻ removes an acidic N—H proton from NH₂—OR (R = Et or Ph), liberating CH₄ gas.',
      'Equivalent 2 (Sₙ2 at N): The weak N—O bond cleaves as a second CH₃ᵟ⁻ attacks nitrogen, expelling ⁻OEt (Q58) or resonance-stabilized ⁻OPh (Q59).',
      'Aqueous workup yields CH₃NH₂ plus EtOH (Q58) or PhOH (Q59), alongside the CH₄ evolved in Step 1.',
    ],
    trapNote:
      'Notice the unified pattern across Q56, Q58, and Q59 (H₂N—Cl, H₂N—OEt, H₂N—OPh): all three are electrophilic aminating agents that consume 1 eq in Acid–Base and 1 eq in Sₙ2 at N.',
  },

  /* ========================================================================
     TOPIC 4 BACKFILL: ORGANOMETALLICS & SYNTHESIS
     (Q32, Q36–38, Q42–44, Q45–46, Q47, Q48–49, Q51–52–55, Q63–64–66, Q74–75)
     ======================================================================== */
  {
    id: 'q32',
    pdfNumber: 'Q32',
    topic: 'organometallics',
    mode: 'single',
    title: 'Benzoyl Chloride: CH₃MgBr vs Diorganocadmium (CH₃)₂Cd',
    prompt:
      'Compare the major products obtained when benzoyl chloride (Ph—COCl) reacts with (I) excess CH₃MgBr then H₂O vs (II) ½ (CH₃)₂Cd then H₂O.',
    promptVisualKey: 'q32-prompt',
    solutionVisualKey: 'q32-sol',
    options: [
      {
        letter: 'A',
        label: '(I) 2-Phenylpropan-2-ol (3° alcohol)  |  (II) Acetophenone (PhCOCH₃)',
        sublabel: 'Soft (CH₃)₂Cd stops cleanly at the ketone stage',
        visualKey: 'q32-opt-a',
      },
      {
        letter: 'B',
        label: '(I) Acetophenone  |  (II) 2-Phenylpropan-2-ol',
        sublabel: 'Reversed organometallic reactivity',
        visualKey: 'q32-opt-b',
      },
      {
        letter: 'C',
        label: '(I) 2-Phenylpropan-2-ol  |  (II) 2-Phenylpropan-2-ol',
        sublabel: '(CH₃)₂Cd does not react with ketones',
        visualKey: 'q32-opt-c',
      },
      {
        letter: 'D',
        label: '(I) Benzyl alcohol  |  (II) Benzaldehyde',
        sublabel: 'Confuses organometallics with hydrides',
        visualKey: 'q32-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the electronegativity/ionic-character rule: C—Cd is much more covalent (softer) than C—Mg, so R₂Cd reacts with acid chlorides but NOT with ketones.',
    verdict:
      'CH₃MgBr reacts twice with PhCOCl to give 2-phenylpropan-2-ol (3° alcohol), while the milder, more covalent (CH₃)₂Cd stops cleanly at acetophenone (PhCOCH₃).',
    solutionSteps: [
      'Pathway I (CH₃MgBr): High ionic character of C—Mg drives SₙAE to acetophenone, which is immediately attacked by a second CH₃MgBr → 2-phenylpropan-2-ol.',
      'Pathway II (½ (CH₃)₂Cd): Lower ionic character makes dialkylcadmium selective for highly reactive acid chlorides only; it cannot attack the ketone product, stopping cleanly at PhCOCH₃.',
    ],
    trapNote:
      'Only ½ equivalent of R₂Cd is needed per mole of R′COCl because both methyl groups on Cd are transferred, and both stop strictly at the ketone.',
  },
  {
    id: 'q36-38',
    pdfNumber: 'Q36–Q38',
    topic: 'organometallics',
    mode: 'single',
    title: 'Isotopic Quenching of Grignard Reagents (EtOH, EtOD, D₂O)',
    prompt:
      'Predict the organic products formed in reactions (i), (ii), and (iii).',
    promptVisualKey: 'q36-prompt',
    solutionVisualKey: 'q36-sol',
    options: [
      {
        letter: 'A',
        label: '(i) CH₄  ·  (ii) PhCH₂D  ·  (iii) Deuterocyclopentane',
        sublabel: 'Each R—MgBr abstracts H⁺ or D⁺ selectively from the O—H / O—D bond',
        visualKey: 'q36-opt-a',
      },
      {
        letter: 'B',
        label: '(i) CH₃OEt  ·  (ii) PhCH₂OEt  ·  (iii) Cyclopentanol',
        sublabel: 'Acid–base quench outcompetes substitution',
        visualKey: 'q36-opt-b',
      },
      {
        letter: 'C',
        label: '(i) CH₄  ·  (ii) PhCH₃  ·  (iii) Cyclopentane',
        sublabel: 'Ignores deuterium transfer from EtOD and D₂O',
        visualKey: 'q36-opt-c',
      },
      {
        letter: 'D',
        label: '(i) CH₃CH₃  ·  (ii) PhCH₂CH₂Ph  ·  (iii) Bicyclopentyl',
        sublabel: 'Wurtz coupling does not replace protic quench',
        visualKey: 'q36-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step (1) replaces C—Br with C—MgBr; Step (2) replaces —MgBr with H (from EtOH) or D (from EtOD / D₂O) at that exact carbon.',
    verdict:
      'Grignard formation followed by protic or deuteric quenching cleanly replaces Br with H or D: CH₄, PhCH₂D, and deuterocyclopentane.',
    solutionSteps: [
      '(i) CH₃Br → CH₃MgBr; quenching with EtOH transfers the acidic O—H proton → CH₄.',
      '(ii) PhCH₂Br → PhCH₂MgBr; quenching with EtOD transfers D⁺ exclusively from the O—D bond → PhCH₂D.',
      '(iii) Bromocyclopentane → cyclopentylmagnesium bromide; quenching with D₂O installs D at C1 → deuterocyclopentane.',
    ],
    trapNote:
      'In EtOD, only the hydroxyl deuterium (—OD) is acidic—the five C—H hydrogens on the ethyl group are never abstracted.',
  },
  {
    id: 'q42-44',
    pdfNumber: 'Q42–Q44',
    topic: 'organometallics',
    mode: 'single',
    title: 'Retro-Grignard Counting: R—X for Ethane, Propane & n-Butane',
    prompt:
      'How many total possible alkyl halides R—X (including stereoisomers) produce Ethane (Q42), Propane (Q43), and n-Butane (Q44) via (1) Mg, (2) H₂O?',
    promptVisualKey: 'q42-prompt',
    solutionVisualKey: 'q42-sol',
    options: [
      {
        letter: 'A',
        label: 'Ethane: 1  |  Propane: 2  |  n-Butane: 3',
        sublabel: '2-Halobutane is chiral (R/S pair = 2) + 1-halobutane (1) = 3',
      },
      {
        letter: 'B',
        label: 'Ethane: 1  |  Propane: 2  |  n-Butane: 2',
        sublabel: 'Counts structural isomers only (misses R/S at C2)',
      },
      {
        letter: 'C',
        label: 'Ethane: 1  |  Propane: 3  |  n-Butane: 4',
        sublabel: 'Overcounts symmetrical carbons',
      },
      {
        letter: 'D',
        label: 'Ethane: 2  |  Propane: 2  |  n-Butane: 3',
        sublabel: 'All 6 hydrogens of ethane are equivalent',
      },
    ],
    correctLetters: ['A'],
    hint: 'Replace every chemically distinct H of the alkane with X, and double any carbon that becomes a chiral center (like C2 in n-butane).',
    verdict:
      'Counting stereoisomers, the number of possible R—X precursors is 1 for ethane, 2 for propane, and 3 for n-butane.',
    solutionSteps: [
      'Q42 (Ethane): Only 1 type of H → CH₃CH₂X (1 isomer).',
      'Q43 (Propane): Two types of H (C1 and C2), neither chiral → 1-halopropane (1) + 2-halopropane (1) = 2 isomers.',
      'Q44 (n-Butane): 1-halobutane (achiral, 1) + 2-halobutane (chiral R/S pair, 2) = 3 total R—X isomers.',
    ],
    trapNote:
      'Always check if replacing an H with X creates a stereocenter: 2-halobutane contributes 2 isomers (d/l), making n-butane 3 rather than 2.',
  },
  {
    id: 'q45-46',
    pdfNumber: 'Q45–Q46',
    topic: 'organometallics',
    mode: 'single',
    title: 'Retro-Grignard Counting: Isopentane (Q45) & 3-Methylpentane (Q46)',
    prompt:
      'Find the total number of possible alkyl halides R—X (including stereoisomers) that yield Isopentane (Q45) and 3-Methylpentane (Q46) via (1) Mg, (2) H₂O.',
    promptVisualKey: 'q45-prompt',
    solutionVisualKey: 'q45-sol',
    options: [
      {
        letter: 'A',
        label: 'Isopentane: 6  |  3-Methylpentane: 8',
        sublabel: 'Isopentane: 2 + 1 + 2 + 1 = 6; 3-Methylpentane: 1 + 1 + 4 + 2 = 8',
      },
      {
        letter: 'B',
        label: 'Isopentane: 4  |  3-Methylpentane: 4',
        sublabel: 'Structural isomers only (ignores stereoisomers)',
      },
      {
        letter: 'C',
        label: 'Isopentane: 6  |  3-Methylpentane: 6',
        sublabel: 'Misses the 2 chiral centers in 2-halo-3-methylpentane',
      },
      {
        letter: 'D',
        label: 'Isopentane: 5  |  3-Methylpentane: 8',
        sublabel: 'Misses chirality at C2 when halogenating C1 of isopentane',
      },
    ],
    correctLetters: ['A'],
    hint: 'For 3-methylpentane, placing X at C2 creates TWO chiral centers (C2 and C3, giving 4 stereoisomers), and placing X at C1 makes C3 chiral (giving 2 stereoisomers).',
    verdict:
      'Including stereoisomers, Isopentane has 6 possible R—X precursors and 3-Methylpentane has 8 possible R—X precursors.',
    solutionSteps: [
      'Q45 (Isopentane, (CH₃)₂CH—CH₂—CH₃): C1-X makes C2 chiral (2); C2-X is achiral (1); C3-X is chiral (2); C4-X is achiral (1). Total = 2 + 1 + 2 + 1 = 6.',
      'Q46 (3-Methylpentane): —CH₂X on the C3-methyl is achiral (1); C3-X is achiral (1); C2-X creates TWO chiral centers at C2 and C3 (4); C1-X breaks symmetry so C3 becomes chiral (2). Total = 1 + 1 + 4 + 2 = 8.',
    ],
    trapNote:
      'Watch hidden symmetry breaking: 3-methylpentane is achiral, yet halogenating a terminal C1 methyl makes the two ethyl arms unequal, turning C3 into a chiral center (+2 isomers)!',
  },
  {
    id: 'q47',
    pdfNumber: 'Q47',
    topic: 'organometallics',
    mode: 'single',
    title: 'Retro-Grignard Counting for Methylcyclohexane',
    prompt:
      'Find the total number of possible alkyl halides R—X (including all stereoisomers) that yield Methylcyclohexane upon (1) Mg, (2) H₂O.',
    promptVisualKey: 'q47-prompt',
    solutionVisualKey: 'q47-sol',
    options: [
      {
        letter: 'A',
        label: '5 total R—X isomers',
        sublabel: 'Structural isomers only',
      },
      {
        letter: 'B',
        label: '8 total R—X isomers',
        sublabel: 'Counts only cis/trans without enantiomeric pairs',
      },
      {
        letter: 'C',
        label: '12 total R—X isomers',
        sublabel: '1 (side-chain) + 1 (C1) + 4 (C2) + 4 (C3) + 2 (C4 cis/trans)',
      },
      {
        letter: 'D',
        label: '14 total R—X isomers',
        sublabel: 'Overcounts C4 (cis/trans 1,4-disubstituted rings are achiral)',
      },
    ],
    correctLetters: ['C'],
    hint: 'Sum all 5 distinct carbon sites on methylcyclohexane: exocyclic CH₂X (1), C1-X (1), C2-X (2 chiral centers → 4), C3-X (2 chiral centers → 4), and C4-X (cis/trans achiral → 2).',
    verdict:
      'Methylcyclohexane has 12 total stereoisomeric R—X precursors: 1 + 1 + 4 + 4 + 2 = 12.',
    solutionSteps: [
      'Exocyclic —CH₂X: plane of symmetry → 1 isomer.',
      'C1—X (geminal to CH₃): plane of symmetry → 1 isomer.',
      'C2—X (1,2-disubstituted): two distinct chiral centers (C1, C2) with no plane of symmetry → 4 stereoisomers.',
      'C3—X (1,3-disubstituted): two distinct chiral centers (C1, C3) with no plane of symmetry → 4 stereoisomers.',
      'C4—X (1,4-disubstituted): plane of symmetry through C1–C4 gives achiral cis and trans diastereomers → 2 stereoisomers. Total = 1 + 1 + 4 + 4 + 2 = 12.',
    ],
    trapNote:
      '1,4-Disubstituted cyclohexanes have a plane of symmetry passing through C1 and C4, so C4—X contributes 2 (cis/trans), NOT 4.',
  },
  {
    id: 'q48-49',
    pdfNumber: 'Q48–Q49',
    topic: 'organometallics',
    mode: 'single',
    title: 'Acid–Base Relay in Retro-Grignard D₂O Quenching',
    prompt:
      'How many total R—X isomers (including stereoisomers) yield N-deuteropiperidine (Q48) and CH₃—CH₂—C≡C—D (Q49) via (1) Mg, (2) D₂O?',
    promptVisualKey: 'q48-prompt',
    solutionVisualKey: 'q48-sol',
    options: [
      {
        letter: 'A',
        label: 'Q48 → 11 isomers  |  Q49 → 4 isomers',
        sublabel: 'Any N/C—X Grignard abstracts acidic N—H / ≡C—H before D₂O quench (lecture pyramidal-N count)',
      },
      {
        letter: 'B',
        label: 'Q48 → 1 isomer  |  Q49 → 1 isomer',
        sublabel: 'Counts only direct substitution at N or terminal ≡C',
      },
      {
        letter: 'C',
        label: 'Q48 → 4 isomers  |  Q49 → 3 isomers',
        sublabel: 'Constitutional isomers only without stereoisomers',
      },
      {
        letter: 'D',
        label: 'Q48 → 10 isomers  |  Q49 → 2 isomers',
        sublabel: 'Omits N—X and terminal C≡C—X precursors',
      },
    ],
    correctLetters: ['A'],
    hint: 'If Mg inserts into ANY halide on piperidine (bearing acidic N—H) or but-1-yne (bearing acidic ≡C—H), the organomagnesium intermediate immediately deprotonates N—H or ≡C—H before D₂O arrives.',
    verdict:
      'Acid–base proton relay channels every positional halide onto the acidic N—H (Q48) or ≡C—H (Q49) site before D₂O quench, giving 11 isomers for Q48 (with static pyramidal N) and 4 isomers for Q49.',
    solutionSteps: [
      'Acid–Base Relay Mechanism: When R—MgX forms in a molecule containing an acidic proton (N—H, pKₐ ≈ 35; or ≡C—H, pKₐ ≈ 25), rapid proton transfer yields the N—MgX or R—C≡C—MgX salt (pKₐ of sp³ C—H ≈ 50). Subsequent D₂O quench always installs —D at N or ≡C.',
      'Q48 (Piperidine ring, static pyramidal-N lecture convention parallel to Q47): N—X (1, symmetric) + C2—X (4, stereocenters at C2 and pyramidal N) + C3—X (4, stereocenters at C3 and pyramidal N) + C4—X (2, cis/trans relative to N—H) = 1 + 4 + 4 + 2 = 11 total R—X isomers.',
      'Q48 Stereochemical Caveat: In real room-temperature solution, unstrained N—H undergoes rapid pyramidal inversion (~10⁵ s⁻¹), so N is not a locked stereocenter (giving 2 + 2 + 1 = 5 C—X isomers, or 6 including N—X). The answer 11 follows the lecture static pyramidal-N model.',
      'Q49 (But-1-yne): Terminal CH₃CH₂C≡C—X (1) + 4-halobut-1-yne XCH₂CH₂C≡CH (1) + chiral 3-halobut-1-yne CH₃CH(X)C≡CH (2 enantiomers) = 4 isomers. Internal 1-halobut-2-yne (CH₃C≡CCH₂X) has no acidic ≡C—H, so it cannot relay to CH₃CH₂C≡CD.',
    ],
    trapNote:
      'Remember both parts of this classic drill: (1) any RMgX bearing N—H or ≡C—H relays negative charge to the acidic site before D₂O workup, and (2) Q48 counts 11 only when pyramidal N inversion is treated as static (rapid N-inversion gives 5 C—X or 6 total).',
  },
  {
    id: 'q51-52-55',
    pdfNumber: 'Q51, Q52, Q55',
    topic: 'organometallics',
    mode: 'single',
    title: 'Chalcogen & Heterocumulene Trapping: CS₂, S, and SO₂',
    prompt:
      'Predict the products when CH₃MgCl reacts separately with CS₂ (Q51), elemental sulfur S (Q52), and SO₂ (Q55), each followed by aqueous workup.',
    promptVisualKey: 'q51-prompt',
    solutionVisualKey: 'q51-sol',
    options: [
      {
        letter: 'A',
        label: 'Q51 → CH₃CS₂H  |  Q52 → CH₃SH  |  Q55 → CH₃SO₂H',
        sublabel: 'Dithioacetic acid, methanethiol, and methanesulfinic acid',
      },
      {
        letter: 'B',
        label: 'Q51 → CH₃COSH  |  Q52 → CH₃—S—CH₃  |  Q55 → CH₃SO₃H',
        sublabel: 'Confuses SO₂ with SO₃ and S with Me₂S',
      },
      {
        letter: 'C',
        label: 'Q51 → CH₃COOH  |  Q52 → CH₃OH  |  Q55 → CH₃SO₂H',
        sublabel: 'Replaces sulfur atoms with oxygen',
      },
      {
        letter: 'D',
        label: 'Q51 → (CH₃)₃CSH  |  Q52 → CH₃SH  |  Q55 → CH₃SO₃H',
        sublabel: 'Dithiocarboxylate salt stops after 1 addition',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare CS₂ directly to CO₂ (gives —CS₂H), S to O₂ insertion (gives thiol —SH), and SO₂ to SO₃ (one fewer oxygen → sulfinic acid —SO₂H).',
    verdict:
      'Single nucleophilic addition of CH₃MgCl followed by workup yields dithioacetic acid (CH₃CS₂H) from CS₂, methanethiol (CH₃SH) from S, and methanesulfinic acid (CH₃SO₂H) from SO₂.',
    solutionSteps: [
      'Q51 (CS₂): Analogous to CO₂, CH₃ᵟ⁻ adds once to S=C=S to give resonance-stabilized CH₃CS₂⁻ → CH₃CS₂H.',
      'Q52 (S): CH₃ᵟ⁻ attacks elemental sulfur (S₈) to form thiolate CH₃S⁻MgCl⁺ → methanethiol (CH₃SH) on workup.',
      'Q55 (SO₂): CH₃ᵟ⁻ adds to electrophilic sulfur of O=S=O to form sulfinate CH₃SO₂⁻ → methanesulfinic acid (CH₃SO₂H).',
    ],
    trapNote:
      'Remember the sulfur oxidation ladder: S → R—SH (thiol), SO₂ → R—SO₂H (sulfinic acid), SO₃ → R—SO₃H (sulfonic acid).',
  },
  {
    id: 'q63-64-66',
    pdfNumber: 'Q63, Q64, Q66',
    topic: 'organometallics',
    mode: 'multiple',
    title: 'Sₙ2 Coupling Scope: Ethyl vs Vinyl vs Phenyl Chloride',
    prompt:
      'Select ALL correct outcomes for the reaction of CH₃MgCl with ethyl chloride (Q63), vinyl chloride (Q64), and chlorobenzene (Q66).',
    promptVisualKey: 'q63-prompt',
    solutionVisualKey: 'q63-sol',
    options: [
      {
        letter: 'A',
        label: 'Q63 (CH₃CH₂—Cl) → Propane (CH₃CH₂CH₃)',
        sublabel: 'Unhindered 1° sp³ C—Cl undergoes Sₙ2 coupling',
      },
      {
        letter: 'B',
        label: 'Q64 (CH₂=CH—Cl) → No Reaction',
        sublabel: 'sp² vinyl C—Cl has partial double-bond character; no Sₙ2',
      },
      {
        letter: 'C',
        label: 'Q66 (Ph—Cl) → No Reaction',
        sublabel: 'sp² aryl C—Cl resists nucleophilic displacement',
      },
      {
        letter: 'D',
        label: 'Q64 and Q66 undergo rapid Sₙ2 substitution to propene and toluene',
        sublabel: 'Backside Sₙ2 attack is impossible on sp² carbons',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Sₙ2 coupling with a Grignard reagent requires an unhindered sp³ carbon (1° alkyl, allylic, or benzylic halide); sp² vinyl and aryl chlorides do not react.',
    verdict:
      'Primary ethyl chloride couples to propane, whereas sp² vinyl chloride and chlorobenzene resist Sₙ2 and give No Reaction.',
    solutionSteps: [
      'Q63 (Et—Cl): Unhindered primary sp³ carbon permits backside Sₙ2 attack by CH₃ᵟ⁻ → propane.',
      'Q64 (Vinyl chloride) and Q66 (Ph—Cl): Both C—Cl bonds are at sp² carbons strengthened by lone-pair resonance (+M), blocking Sₙ2 completely → No Reaction.',
    ],
    trapNote:
      'Contrast Q63–Q66 with Q65 (t-BuCl → E2 isobutene) and Q67 (benzylic C—Cl → fast Sₙ2): hybridization and steric bulk dictate whether Sₙ2, E2, or No Reaction occurs.',
  },
  {
    id: 'q74-75',
    pdfNumber: 'Q74–Q75',
    topic: 'organometallics',
    mode: 'single',
    title: 'Transmetallation of Excess CH₃MgCl with SnCl₄ & TiCl₃',
    prompt:
      'Predict the organometallic products when excess CH₃MgCl reacts with SnCl₄ (Q74) and TiCl₃ (Q75).',
    promptVisualKey: 'q74-prompt',
    solutionVisualKey: 'q74-sol',
    options: [
      {
        letter: 'A',
        label: 'Q74 → (CH₃)₄Sn  |  Q75 → (CH₃)₃Ti',
        sublabel: 'More electropositive Mg transfers CH₃ groups to less electropositive Sn and Ti',
      },
      {
        letter: 'B',
        label: 'Q74 → (CH₃)₂SnCl₂  |  Q75 → CH₃TiCl₂',
        sublabel: 'With excess CH₃MgCl, ALL chlorides are substituted',
      },
      {
        letter: 'C',
        label: 'Q74 → Sn + CH₃—CH₃  |  Q75 → Ti + CH₃—CH₃',
        sublabel: 'Simple transmetallation occurs rather than full metal reduction',
      },
      {
        letter: 'D',
        label: 'Q74 → No Reaction  |  Q75 → (CH₃)₄Ti',
        sublabel: 'Incorrect oxidation state for TiCl₃',
      },
    ],
    correctLetters: ['A'],
    hint: 'Because Mg is more electropositive than Sn and Ti, excess CH₃MgCl replaces every Cl atom on the metal halide with a CH₃ group.',
    verdict:
      'Transmetallation replaces all chloride ligands with methyl groups while conserving metal oxidation state: SnCl₄ → (CH₃)₄Sn and TiCl₃ → (CH₃)₃Ti.',
    solutionSteps: [
      'Transmetallation proceeds downhill when the starting metal (Mg) is more electropositive than the target metal (Sn, Ti, Zn, Cu, Pb).',
      'Q74: 4 CH₃MgCl + SnCl₄ → (CH₃)₄Sn (tetramethyltin) + 4 MgCl₂.',
      'Q75: 3 CH₃MgCl + TiCl₃ → (CH₃)₃Ti (trimethyltitanium) + 3 MgCl₂.',
    ],
    trapNote:
      'Match the number of methyl groups to the chloride count on the metal halide: SnCl₄ takes 4 methyls, while TiCl₃ takes 3 methyls.',
  },
] as const;
