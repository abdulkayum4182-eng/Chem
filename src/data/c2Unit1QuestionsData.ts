import type { McqQuestion } from './mcqQuestionsData';

/**
 * Chapter 2 · Unit 1: Heating Effects & Decarboxylation — Q1 to Q30 (30 problems)
 * Transcribed and chemically verified from Combined.pdf pp. 20–23.
 * Split across 3 lessons:
 *  - Lesson 1.1 (`c2-beta-keto-decarboxylation`): Q1, Q2, Q5, Q6, Q10, Q12, Q27, Q28 (8)
 *  - Lesson 1.2 (`c2-bg-unsat-aromatics`): Q4, Q7, Q8, Q9, Q11, Q13, Q14, Q15, Q16, Q29, Q30 (11)
 *  - Lesson 1.3 (`c2-tandem-hydrolysis-ozonolysis`): Q3, Q17, Q18, Q19, Q20, Q21, Q22, Q23, Q24, Q25, Q26 (11)
 */
export const C2_U1_QUESTIONS: readonly McqQuestion[] = [
  // ── LESSON 1.1: β-Keto Acids, Malonic Acids & Bredt's Rule (8 Qs) ──────────
  {
    id: 'c2-q1-beta-keto-cyclohex',
    pdfNumber: 'Q1',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'single',
    title: 'Heating 2-Oxocyclohexanecarboxylic Acid',
    prompt:
      '2-Oxocyclohexanecarboxylic acid is gently heated (Δ). What is the organic product and how many moles of CO₂ evolve?',
    promptVisualKey: 'c2-u1-q1-prompt',
    solutionVisualKey: 'c2-u1-q1-sol',
    options: [
      { letter: 'A', label: 'Cyclohexanone + 1 CO₂', sublabel: '6-MCTS enol pathway' },
      { letter: 'B', label: 'Cyclohexanol + 1 CO₂', sublabel: 'Reductive decarboxylation' },
      { letter: 'C', label: 'Cyclohex-2-en-1-one + H₂O', sublabel: 'Dehydration only' },
      { letter: 'D', label: 'No reaction', sublabel: 'Cyclic β-keto acids are stable' },
    ],
    correctLetters: ['A'],
    hint: 'Trace the six-membered ring connecting the ketone oxygen to the acidic —OH proton.',
    verdict:
      'Gentle heating decarboxylates 2-oxocyclohexanecarboxylic acid through a 6-MCTS enol intermediate to give cyclohexanone + 1 CO₂.',
    solutionSteps: [
      'C2 sits directly α to the C1 ketone, so —COOH is a classic β-keto acid.',
      'Heating triggers a concerted 6-membered cyclic transition state, losing CO₂ to generate cyclohex-1-en-1-ol.',
      'Fast keto–enol tautomerization converts the enol quantitatively into cyclohexanone.',
    ],
    trapNote:
      'Decarboxylation of a β-keto acid loses CO₂ without changing oxidation state of the ketone—it never reduces C=O to CH—OH.',
  },
  {
    id: 'c2-q2-tetra-beta-keto',
    pdfNumber: 'Q2',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'numerical',
    title: 'Decarboxylating 2,2,6,6-Tetracarboxycyclohexanone',
    prompt:
      '2,2,6,6-Tetracarboxycyclohexanone is heated strongly (Δ) until gas evolution stops. How many moles of CO₂ are released per mole of substrate?',
    promptVisualKey: 'c2-u1-q2-prompt',
    solutionVisualKey: 'c2-u1-q2-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 4,
    numericalUnit: 'mol CO₂',
    hint: 'Check whether every single one of the four —COOH groups is β to the C1 ketone carbonyl.',
    verdict:
      'All four —COOH groups sit α to the C1 ketone (β-keto acids), so sequential heating expels all 4 CO₂ molecules to leave cyclohexanone.',
    solutionSteps: [
      'Both C2 and C6 are α to the central C=O ketone, meaning every —COOH at C2 and C6 is a β-keto acid.',
      'None of these carbons is a strained bridgehead, so all four can form planar enol intermediates in turn.',
      'Sequential 6-MCTS decarboxylation removes all 4 CO₂ molecules, yielding plain cyclohexanone + 4 CO₂.',
    ],
    trapNote:
      'Unlike an isolated malonic acid (which stops after 1 CO₂), a gem-diacid sitting β to a ketone loses BOTH CO₂ groups.',
  },
  {
    id: 'c2-q5-bredt-norbornanone',
    pdfNumber: 'Q5',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'numerical',
    title: 'Bredt’s Rule in Norbornanone Tricarboxylic Acid',
    prompt:
      'Bicyclo[2.2.1]heptan-2-one carries two geminal —COOH groups at C3 and one —COOH at bridgehead C1. How many moles of CO₂ evolve upon heating (Δ)?',
    promptVisualKey: 'c2-u1-q5-prompt',
    solutionVisualKey: 'c2-u1-q5-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 2,
    numericalUnit: 'mol CO₂',
    hint: 'Ask which carbon cannot accommodate a planar C=C double bond inside the bicyclic cage.',
    verdict:
      'Only the two non-bridgehead —COOH groups at C3 decarboxylate (2 CO₂); the bridgehead C1 —COOH is locked by Bredt’s rule.',
    solutionSteps: [
      'Every β-keto decarboxylation must pass through an enol bearing a C=C double bond between the α-carbon and the carbonyl carbon.',
      'At C3, the enol double bond sits safely between C2 and C3, allowing both geminal —COOH groups to leave cleanly (2 CO₂).',
      'At bridgehead C1, a C1=C2 double bond violates Bredt’s rule due to severe angle strain, so the C1 —COOH stays completely intact.',
    ],
    trapNote:
      'Always check bridgehead positions before counting β-keto CO₂ loss—a bridgehead carboxyl refuses to decarboxylate.',
  },
  {
    id: 'c2-q6-malonic-chiral',
    pdfNumber: 'Q6',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'single',
    title: 'Stereochemistry of Ethylmethylmalonic Acid Heating',
    prompt:
      'Ethylmethylmalonic acid [HOOC—C(Me)(Et)—COOH] is heated (Δ). Which product description is accurate?',
    promptVisualKey: 'c2-u1-q6-prompt',
    solutionVisualKey: 'c2-u1-q6-sol',
    options: [
      { letter: 'A', label: 'Racemic 2-methylbutanoic acid (d,l pair)', sublabel: '1 CO₂ lost; 2 enantiomers' },
      { letter: 'B', label: 'Single pure (R)-2-methylbutanoic acid', sublabel: '1 CO₂ lost; stereospecific' },
      { letter: 'C', label: 'n-Butane + 2 CO₂', sublabel: 'Both carboxyls depart' },
      { letter: 'D', label: '2-Ethylpropanoic acid (achiral)', sublabel: 'Rearrangement occurs' },
    ],
    correctLetters: ['A'],
    hint: 'After 1 CO₂ leaves, count the four distinct groups attached to the central α-carbon.',
    verdict:
      'Ethylmethylmalonic acid loses 1 CO₂ through a planar achiral enol, producing an equal racemic (d,l) mixture of 2-methylbutanoic acid.',
    solutionSteps: [
      'A malonic acid loses strictly one CO₂; the remaining —COOH has no β-carbonyl and stays intact.',
      'The intermediate 1,1-enol [HO—C(OH)=C(Me)(Et)] is planar and achiral.',
      'Re-protonation occurs equally from either face, giving a 50:50 racemic (R/S, d/l) mixture of 2-methylbutanoic acid.',
    ],
    trapNote:
      'Never assume decarboxylation of an unsymmetrical malonic acid yields a single enantiomer—protonation of the flat enol always gives a racemate.',
  },
  {
    id: 'c2-q10-malonic-acid',
    pdfNumber: 'Q10',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'single',
    title: 'Heating Simple Malonic Acid',
    prompt:
      'Heating malonic acid [CH₂(COOH)₂] cleanly evolves 1 mole of CO₂ via which immediate intermediate before the final product?',
    promptVisualKey: 'c2-u1-q10-prompt',
    solutionVisualKey: 'c2-u1-q10-sol',
    options: [
      { letter: 'A', label: 'CH₂=C(OH)₂  →  CH₃COOH', sublabel: 'Enol intermediate → acetic acid' },
      { letter: 'B', label: 'CH₃—CHO  +  CO', sublabel: 'Decarbonylation pathway' },
      { letter: 'C', label: 'CH₄  +  2 CO₂', sublabel: 'Complete loss of both acids' },
      { letter: 'D', label: 'Cyclic 3-membered anhydride', sublabel: 'Intramolecular dehydration' },
    ],
    correctLetters: ['A'],
    hint: 'Draw one —COOH donating its H to the other —COOH oxygen while CO₂ leaves.',
    verdict:
      'Malonic acid loses 1 CO₂ through a 6-MCTS to form the gem-enediol CH₂=C(OH)₂, which immediately tautomerizes to acetic acid (CH₃COOH).',
    solutionSteps: [
      'One carboxyl C=O acts as the internal proton acceptor for the second carboxyl —OH.',
      'Concerted bond breaking expels CO₂ and creates the enol CH₂=C(OH)₂.',
      'Tautomerization shifts the proton onto the α-carbon to yield stable acetic acid (CH₃COOH).',
    ],
    trapNote:
      'Oxalic and malonic acids lose CO₂ on heating; only succinic and glutaric acids dehydrate to cyclic anhydrides.',
  },
  {
    id: 'c2-q12-c2-c4-tetracarboxy',
    pdfNumber: 'Q12',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'single',
    title: '2,2,4,4-Tetracarboxycyclohexanone on Heating',
    prompt:
      '2,2,4,4-Tetracarboxycyclohexanone is heated (Δ) until CO₂ stops evolving. Identify the organic product and CO₂ count.',
    promptVisualKey: 'c2-u1-q12-prompt',
    solutionVisualKey: 'c2-u1-q12-sol',
    options: [
      { letter: 'A', label: '4-Oxocyclohexanecarboxylic acid + 3 CO₂', sublabel: '2 from C2 + 1 from C4' },
      { letter: 'B', label: 'Cyclohexanone + 4 CO₂', sublabel: 'All four —COOH groups lost' },
      { letter: 'C', label: '4-Oxocyclohexane-1,1-diacid + 2 CO₂', sublabel: 'Only C2 reacts' },
      { letter: 'D', label: '3-Oxocyclohexanecarboxylic acid + 2 CO₂', sublabel: '1 from each carbon' },
    ],
    correctLetters: ['A'],
    hint: 'Separate the C2 geminal pair (β to ketone) from the C4 geminal pair (isolated malonic center).',
    verdict:
      'C2 loses 2 CO₂ (β-keto) and C4 loses 1 CO₂ (malonic), leaving 4-oxocyclohexanecarboxylic acid + 3 CO₂.',
    solutionSteps: [
      'Both —COOH groups at C2 are β to the C1 ketone, so both decarboxylate sequentially (−2 CO₂).',
      'C4 is far from the ketone, so the C4 gem-diacid behaves strictly as a malonic acid (−1 CO₂).',
      'After losing 1 CO₂ at C4, the final single —COOH cannot lose CO₂ on simple heating, yielding 4-oxocyclohexanecarboxylic acid + 3 CO₂.',
    ],
    trapNote:
      'Always map the exact position of every gem-diacid relative to C=O—do not confuse 2,2,4,4 with 2,2,6,6!',
  },
  {
    id: 'c2-q27-retro-2me-cyclohex',
    pdfNumber: 'Q27',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'numerical',
    title: 'Retro-Count: β-Keto Acids Giving 2-Methylcyclohexanone',
    prompt:
      'How many total stereoisomeric β-keto monoacids produce 2-methylcyclohexanone upon heating (Δ)?',
    promptVisualKey: 'c2-u1-q27-prompt',
    solutionVisualKey: 'c2-u1-q27-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 6,
    numericalUnit: 'isomers',
    hint: 'Place —COOH at C2 and then at C6, and count every chiral center created in each structure.',
    verdict:
      'Placing —COOH at C2 gives 1 chiral center (2 isomers) and at C6 gives 2 chiral centers (4 isomers), totaling 6 stereoisomeric β-keto monoacids.',
    solutionSteps: [
      'Only α-carbons adjacent to the C=O (C2 and C6) can hold the departing —COOH of a β-keto acid.',
      'Case 1 (—COOH at C2): C2 carries Me, COOH, C=O side, and CH₂ side → 1 chiral center → 2 enantiomers (d,l).',
      'Case 2 (—COOH at C6): both C2 (CH—Me) and C6 (CH—COOH) are chiral with no symmetry → 2² = 4 stereoisomers.',
      'Total = 2 + 4 = 6 stereoisomeric β-keto monoacids.',
    ],
    trapNote:
      'Do not stop at structural isomers (2)—always multiply by stereoisomers (2^n) when counting retro-decarboxylation precursors.',
  },
  {
    id: 'c2-q28-retro-deuterio-cyclohex',
    pdfNumber: 'Q28',
    topic: 'c2-beta-keto-decarboxylation',
    mode: 'numerical',
    title: 'Retro-Count: β-Keto Acids Giving 2-Deuteriocyclohexanone',
    prompt:
      'Including isotopic placement (—COOD vs —COOH), how many stereoisomeric β-keto monoacids yield 2-deuteriocyclohexanone upon heating (Δ)?',
    promptVisualKey: 'c2-u1-q28-prompt',
    solutionVisualKey: 'c2-u1-q28-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 8,
    numericalUnit: 'isomers',
    hint: 'Remember deuterium can either start on C2 already OR arrive from a —COOD group at C2 via the 6-MCTS enol!',
    verdict:
      'Three distinct β-keto monoacid templates produce 2-deuteriocyclohexanone: C2—COOD (2) + C2—D/COOH (2) + C6—COOH with C2—D (4) = 8 stereoisomers.',
    solutionSteps: [
      'Template 1: 2-oxocyclohexane-1-COOD (no D on ring yet) transfers D onto the ketone O (enol —OD), then tautomerizes to C2—D. C2 is chiral → 2 enantiomers.',
      'Template 2: 2-deuterio-2-oxocyclohexane-1-COOH? Namely C2 already bears both D and —COOH (C2 is chiral) → 2 enantiomers.',
      'Template 3: C2 bears D and C6 bears —COOH (2 chiral centers, C2 and C6) → 2² = 4 stereoisomers.',
      'Total = 2 + 2 + 4 = 8 stereoisomers.',
    ],
    trapNote:
      'Students often miss the —COOD isotope-transfer pathway and answer 6 instead of 8!',
  },

  // ── LESSON 1.2: β,γ-Unsaturated, α-EWG, Aromatics & Cascades (11 Qs) ──────
  {
    id: 'c2-q4-imine-decarboxylation',
    pdfNumber: 'Q4',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Heating an α-Imino Acid Derivative (Cyclopentylidene=N—CH₂—COOH)',
    prompt:
      'Cyclopentylidene—N—CH₂—COOH is heated (Δ). Which organic product forms upon losing 1 mole of CO₂?',
    promptVisualKey: 'c2-u1-q4-prompt',
    solutionVisualKey: 'c2-u1-q4-sol',
    options: [
      { letter: 'A', label: 'Cyclopentyl—N=CH₂', sublabel: 'Double bond shifts onto N=CH₂' },
      { letter: 'B', label: 'Cyclopentylidene=N—CH₃', sublabel: 'No π-bond shift' },
      { letter: 'C', label: 'Cyclopentanone + NH₃', sublabel: 'Hydrolysis product' },
      { letter: 'D', label: 'Cyclopentane + HCN', sublabel: 'Complete ring cleavage' },
    ],
    correctLetters: ['A'],
    hint: 'Treat the C=N double bond just like the C=C bond of a β,γ-unsaturated acid—the π bond shifts one position toward the departing —COOH.',
    verdict:
      'Losing CO₂ generates a stabilized α-carbanion on CH₂ that pushes electron density into the C=N bond, shifting the double bond to yield cyclopentyl—N=CH₂.',
    solutionSteps: [
      'The C=N double bond sits β,γ to the —COOH group, mirroring a β,γ-unsaturated acid.',
      'As CO₂ departs, electrons flow from C—CO₂ into the C—N bond to form N=CH₂ while the ring carbon accepts the proton.',
      'The product is the shifted imine cyclopentyl—N=CH₂ + CO₂.',
    ],
    trapNote:
      'Just like β,γ-alkenoic acids shift C=C → α,β, β,γ-imine acids shift the C=N bond onto N=CH₂.',
  },
  {
    id: 'c2-q7-bg-alkene-shift',
    pdfNumber: 'Q7',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Decarboxylating 2-Methylbut-3-enoic Acid',
    prompt:
      '2-Methylbut-3-enoic acid [CH₂=CH—CH(CH₃)—COOH] is heated (Δ). What is the major organic product?',
    promptVisualKey: 'c2-u1-q7-prompt',
    solutionVisualKey: 'c2-u1-q7-sol',
    options: [
      { letter: 'A', label: 'trans-But-2-ene (E major)', sublabel: 'C=C shifts from terminal to internal' },
      { letter: 'B', label: 'But-1-ene only', sublabel: 'No double-bond migration' },
      { letter: 'C', label: 'Isobutene (2-methylpropene)', sublabel: 'Methyl shift occurs' },
      { letter: 'D', label: 'Propene + CH₃OH', sublabel: 'Side-chain cleavage' },
    ],
    correctLetters: ['A'],
    hint: 'Apply the β,γ → α,β rule: move the C=C one bond closer to the carbon that lost —COOH.',
    verdict:
      'Cyclic decarboxylation shifts the double bond from C3=C4 to C2=C3, yielding but-2-ene with the trans (E) isomer favored.',
    solutionSteps: [
      'Identify the β,γ-unsaturated motif: C4=C3—C2(Me)—COOH.',
      'The 6-MCTS transfers —OH proton to C4, releases CO₂, and shifts the double bond to C2=C3.',
      'Both cis and trans but-2-ene form; trans (E)-but-2-ene is the thermodynamically favored major product.',
    ],
    trapNote:
      'Never leave the double bond unshifted at C1=C2 (but-1-ene) in a β,γ-unsaturated acid decarboxylation!',
  },
  {
    id: 'c2-q8-nitroacetic-acid',
    pdfNumber: 'Q8',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Heating Nitroacetic Acid & Tautomer Stability',
    prompt:
      'Nitroacetic acid [O₂N—CH₂—COOH] decarboxylates smoothly on gentle heat. Which tautomeric form dominates at equilibrium?',
    promptVisualKey: 'c2-u1-q8-prompt',
    solutionVisualKey: 'c2-u1-q8-sol',
    options: [
      { letter: 'A', label: 'Nitromethane (CH₃—NO₂)', sublabel: 'Nitro form >> aci-nitro form' },
      { letter: 'B', label: 'aci-Nitromethane (CH₂=N(OH)→O)', sublabel: 'aci form >> nitro form' },
      { letter: 'C', label: 'Methyl nitrite (CH₃—O—N=O)', sublabel: 'Isomerizes to nitrite ester' },
      { letter: 'D', label: 'No decarboxylation occurs', sublabel: '—NO₂ destabilizes α-anion' },
    ],
    correctLetters: ['A'],
    hint: 'Compare a strong N=O / N→O nitro group against the C=N aci-nitro tautomer.',
    verdict:
      'Nitroacetic acid loses CO₂ to give nitromethane (CH₃—NO₂), which strongly dominates over its aci-nitro tautomer (CH₂=N(OH)→O).',
    solutionSteps: [
      'The powerful −I / −M nitro group strongly stabilizes the developing α-carbanion as CO₂ leaves.',
      'Protonation yields nitromethane (CH₃—NO₂), in equilibrium with the aci-nitro form [CH₂=N(OH)→O].',
      'Unlike nitroso/oxime pairs, the **nitro form** (C—H, N=O) is much more stable than the aci-nitro form (C=N, O—H).',
    ],
    trapNote:
      'Contrast Q8 and Q9! For NO₂: nitro > aci-nitro. For N=O: oxime > nitroso!',
  },
  {
    id: 'c2-q9-nitrosoacetic-acid',
    pdfNumber: 'Q9',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Heating Nitrosoacetic Acid & Oxime Dominance',
    prompt:
      'Nitrosoacetic acid [ON—CH₂—COOH] is heated (Δ) to release CO₂. Which final organic species is the most stable tautomer?',
    promptVisualKey: 'c2-u1-q9-prompt',
    solutionVisualKey: 'c2-u1-q9-sol',
    options: [
      { letter: 'A', label: 'Formaldoxime (CH₂=N—OH)', sublabel: 'Oxime form > nitroso form' },
      { letter: 'B', label: 'Nitrosomethane (CH₃—N=O)', sublabel: 'Nitroso form > oxime form' },
      { letter: 'C', label: 'Methylamine (CH₃—NH₂)', sublabel: 'Loses oxygen as O₂' },
      { letter: 'D', label: 'Formamide (HCONH₂)', sublabel: 'Rearrangement product' },
    ],
    correctLetters: ['A'],
    hint: 'Does a C—H / N=O pair tautomerize to the stronger C=N / O—H oxime bond network?',
    verdict:
      'Decarboxylation yields nitrosomethane (CH₃—N=O), which rapidly tautomerizes to the significantly more stable formaldoxime (CH₂=N—OH).',
    solutionSteps: [
      'The α-nitroso group stabilizes the departing negative charge, expelling CO₂ cleanly.',
      'Initial protonation gives nitrosomethane (CH₃—N=O).',
      'Rapid tautomerization favors **formaldoxime (CH₂=N—OH)** because C=N + O—H is thermodynamically more stable than C—H + N=O.',
    ],
    trapNote:
      'Always flip CH₃—N=O to the oxime tautomer CH₂=N—OH when reporting the major product of α-nitroso decarboxylation.',
  },
  {
    id: 'c2-q11-cyclohexene-diacid',
    pdfNumber: 'Q11',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Cascade Decarboxylation of Cyclohex-2-ene-1,4-dicarboxylic Acid',
    prompt:
      'Cyclohex-2-ene-1,4-dicarboxylic acid (with a ¹⁴C ring label next to C1) is heated (Δ). What is the final organic product and CO₂ count?',
    promptVisualKey: 'c2-u1-q11-prompt',
    solutionVisualKey: 'c2-u1-q11-sol',
    options: [
      { letter: 'A', label: 'Cyclohexene (¹⁴C retained) + 2 CO₂', sublabel: 'Sequential β,γ shifts' },
      { letter: 'B', label: 'Cyclohexenecarboxylic acid + 1 CO₂', sublabel: 'Second acid cannot leave' },
      { letter: 'C', label: 'Benzene + 2 CO₂ + H₂', sublabel: 'Spontaneous aromatization' },
      { letter: 'D', label: 'No reaction', sublabel: 'Alkenes do not activate —COOH' },
    ],
    correctLetters: ['A'],
    hint: 'After the first CO₂ leaves and shifts the ring C=C by one bond, check whether the remaining —COOH is now β,γ to the new alkene.',
    verdict:
      'Both —COOH groups undergo sequential β,γ decarboxylation shifts, releasing 2 CO₂ and leaving ¹⁴C-labeled cyclohexene.',
    solutionSteps: [
      'The first —COOH (P) departs with CO₂ loss and shifts the C=C bond one position around the ring.',
      'That shift places the second —COOH (Q) β,γ to the newly positioned double bond.',
      'The second —COOH departs as well, delivering cyclohexene (retaining the ring ¹⁴C label) + 2 CO₂.',
    ],
    trapNote:
      'Never stop counting after the first β,γ decarboxylation—double-bond migration often activates a distant second —COOH!',
  },
  {
    id: 'c2-q13-salicylic-acid',
    pdfNumber: 'Q13',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Thermal Decarboxylation of Salicylic Acid',
    prompt:
      'Salicylic acid (o-hydroxybenzoic acid) is heated strongly (Δ). What is the organic product?',
    promptVisualKey: 'c2-u1-q13-prompt',
    solutionVisualKey: 'c2-u1-q13-sol',
    options: [
      { letter: 'A', label: 'Phenol + CO₂', sublabel: 'Reverse Kolbe pathway' },
      { letter: 'B', label: 'Benzoic acid + H₂O', sublabel: 'Deoxygenation' },
      { letter: 'C', label: 'Salicylaldehyde', sublabel: 'Reduction of —COOH' },
      { letter: 'D', label: 'p-Hydroxybenzoic acid', sublabel: 'Isomerization only' },
    ],
    correctLetters: ['A'],
    hint: 'Tautomerize the phenolic —OH into a C=O keto ring and look at the relationship between C=O and —COOH.',
    verdict:
      'Tautomerization puts the ortho —COOH β to a ring C=O, so thermal decarboxylation cleanly expels CO₂ to yield phenol.',
    solutionSteps: [
      'Ortho-hydroxybenzoic acid tautomerizes slightly to a cyclohexadienone keto form where —COOH is β to C=O.',
      'Heating triggers rapid β-keto decarboxylation (−CO₂).',
      'Re-aromatization yields phenol + CO₂ cleanly.',
    ],
    trapNote:
      'Benzoic acid itself does NOT lose CO₂ on simple heating—the ortho —OH group is essential to enable the keto intermediate.',
  },
  {
    id: 'c2-q14-phenylacetic-acid',
    pdfNumber: 'Q14',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Heating Phenylacetic Acid (Ph—CH₂—COOH)',
    prompt:
      'Phenylacetic acid (Ph—CH₂—COOH) undergoes thermal decarboxylation on heating (Δ). Identify the hydrocarbon product.',
    promptVisualKey: 'c2-u1-q14-prompt',
    solutionVisualKey: 'c2-u1-q14-sol',
    options: [
      { letter: 'A', label: 'Toluene (Ph—CH₃) + CO₂', sublabel: 'Resonance-stabilized benzylic anion' },
      { letter: 'B', label: 'Benzene + CH₃OH', sublabel: 'Ring cleavage' },
      { letter: 'C', label: 'Ethylbenzene + CO₂', sublabel: 'Carbon insertion' },
      { letter: 'D', label: 'Styrene + H₂O', sublabel: 'Dehydration' },
    ],
    correctLetters: ['A'],
    hint: 'Look at the benzylic α-carbon attached to both the aromatic π system and —COOH.',
    verdict:
      'Phenylacetic acid loses 1 CO₂ through a resonance-stabilized benzylic transition state (equivalent to β,γ unsaturation) to yield toluene.',
    solutionSteps: [
      'The aromatic ring π bonds sit β,γ relative to the benzylic —COOH group.',
      'Decarboxylation develops δ⁻ charge on the benzylic carbon, delocalized into the benzene ring.',
      'Protonation / re-aromatization produces toluene (Ph—CH₃) + CO₂.',
    ],
    trapNote:
      'Only the benzylic —CH₂—COOH loses CO₂ this way; keep the carbon count exact (8C → 7C toluene + CO₂).',
  },
  {
    id: 'c2-q15-triaminotrimesic',
    pdfNumber: 'Q15',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'multiple',
    title: '2,4,6-Triaminotrimesic Acid: Δ vs H₃O⁺ / Δ',
    prompt:
      '2,4,6-Triaminobenzene-1,3,5-tricarboxylic acid is tested under two separate conditions: (I) dry heat (Δ) and (II) H₃O⁺ / Δ. Which statements are TRUE?',
    promptVisualKey: 'c2-u1-q15-prompt',
    solutionVisualKey: 'c2-u1-q15-sol',
    options: [
      { letter: 'A', label: 'Dry Δ gives 1,3,5-triaminobenzene + 3 CO₂', sublabel: 'Tri-imine tautomer β-loss' },
      { letter: 'B', label: 'H₃O⁺ / Δ gives phloroglucinol + 3 CO₂ + 3 NH₃', sublabel: 'Imine hydrolysis to 1,3,5-trihydroxybenzene' },
      { letter: 'C', label: 'Dry Δ loses only 1 CO₂ due to symmetry', sublabel: 'Other two stay locked' },
      { letter: 'D', label: 'H₃O⁺ / Δ stops at aniline + 3 CO₂', sublabel: 'Two —NH₂ groups remain' },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Tautomerize all three —NH₂ groups to =NH imines—notice what happens to =NH under aqueous acid!',
    verdict:
      'Dry heat gives 1,3,5-triaminobenzene + 3 CO₂, while aqueous H₃O⁺ / Δ hydrolyzes all three =NH intermediates to give phloroglucinol (1,3,5-trihydroxybenzene) + 3 CO₂ + 3 NH₃.',
    solutionSteps: [
      'The symmetrical 1,3,5-triamino-2,4,6-tricarboxy ring readily tautomerizes into a cyclohexatri-imine where all three —COOH groups sit β to C=NH.',
      'Dry heat (Δ) expels all 3 CO₂ molecules and re-aromatizes to 1,3,5-triaminobenzene.',
      'In aqueous acid (H₃O⁺ / Δ), those three C=NH imine bonds hydrolyze to C=O ketones (+ 3 NH₃), decarboxylate (−3 CO₂), and re-aromatize to phloroglucinol (1,3,5-trihydroxybenzene).',
    ],
    trapNote:
      'Do not miss the imine hydrolysis pathway! Under H₃O⁺ / Δ, the —NH₂ groups are replaced by —OH groups.',
  },
  {
    id: 'c2-q16-picolinic-hammick',
    pdfNumber: 'Q16',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'single',
    title: 'Hammick Decarboxylation of Picolinic Acid',
    prompt:
      'Picolinic acid (pyridine-2-carboxylic acid) is heated (Δ). What is the major product and key intermediate?',
    promptVisualKey: 'c2-u1-q16-prompt',
    solutionVisualKey: 'c2-u1-q16-sol',
    options: [
      { letter: 'A', label: 'Pyridine + CO₂ via zwitterionic N-ylide', sublabel: 'Hammick decarboxylation' },
      { letter: 'B', label: 'Pyridine-2-carbaldehyde', sublabel: 'Partial reduction' },
      { letter: 'C', label: 'No reaction under heat', sublabel: 'Aromatic ring blocks CO₂ loss' },
      { letter: 'D', label: 'Nicotinic acid + H₂O', sublabel: '1,2-carboxyl migration' },
    ],
    correctLetters: ['A'],
    hint: 'Transfer the —COOH proton onto the basic ring nitrogen right next door (α-position).',
    verdict:
      'Picolinic acid transfers H⁺ to the adjacent ring N to form a zwitterion, loses CO₂ to give a stabilized α-ylide, and proton-shifts to pyridine.',
    solutionSteps: [
      'Internal proton transfer produces the zwitterionic pyridinium-2-carboxylate.',
      'CO₂ departs cleanly because the resulting negative charge at C2 is strongly stabilized adjacent to the positively charged N⁺ (Hammick ylide).',
      'Fast proton transfer yields pyridine + CO₂.',
    ],
    trapNote:
      'Only α (C2) pyridine carboxylic acids decarboxylate readily by this zwitterionic mechanism; β (C3) nicotinic acid requires far harsher conditions.',
  },
  {
    id: 'c2-q29-retro-bg-alkene-7',
    pdfNumber: 'Q29',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'numerical',
    title: 'Retro-Count: β,γ-Unsaturated Acids Giving 4-Ethyl-3-methylhex-3-ene',
    prompt:
      'How many total stereoisomeric β,γ-unsaturated monoacids yield 4-ethyl-3-methylhex-3-ene [Et(Me)C=CEt₂] upon thermal decarboxylation (Δ)?',
    promptVisualKey: 'c2-u1-q29-prompt',
    solutionVisualKey: 'c2-u1-q29-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 7,
    numericalUnit: 'isomers',
    hint: 'Check all three distinct ways to pull the C=C out onto a methyl or ethyl branch while placing —COOH on the opposite alkene carbon.',
    verdict:
      'Three distinct β,γ-unsaturated skeletons give 1 + 2 (E/Z) + 4 (E/Z × d/l) = 7 stereoisomeric monoacids.',
    solutionSteps: [
      'Skeleton 1 (exocyclic =CH₂ on Me, —COOH on C(Et)₂): CH₂=C(Et)—C(Et)₂—COOH → no GI, achiral → 1 isomer.',
      'Skeleton 2 (internal =CHMe on Et of C3, —COOH on C(Et)₂): CH₃CH=C(Me)—C(Et)₂—COOH → E/Z only → 2 stereoisomers.',
      'Skeleton 3 (internal =CHMe on Et of C4, —COOH on C(Et)(Me)): CH₃CH=C(Et)—C(Et)(Me)—COOH → E/Z × 1 chiral center → 2 × 2 = 4 stereoisomers.',
      'Total = 1 + 2 + 4 = 7 stereoisomers.',
    ],
    trapNote:
      'Check symmetry carefully! Moving the double bond onto a methyl creates =CH₂ (no E/Z), whereas moving it onto an ethyl creates =CHMe (always E/Z = 2).',
  },
  {
    id: 'c2-q30-cascade-6co2',
    pdfNumber: 'Q30',
    topic: 'c2-bg-unsat-aromatics',
    mode: 'numerical',
    title: '6-CO₂ Cascade Decarboxylation on a Cyclohexenone Ring',
    prompt:
      '2,2,6,6-Tetracarboxy-4-(1,2-dicarboxypropyl)cyclohex-3-en-1-one [branch: —CH(COOH)—CH(Me)—COOH] is heated strongly (Δ). How many moles of CO₂ evolve in total?',
    promptVisualKey: 'c2-u1-q30-prompt',
    solutionVisualKey: 'c2-u1-q30-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 6,
    numericalUnit: 'mol CO₂',
    hint: 'Count the four β-keto acids first, then trace how losing acid P shifts the C3=C4 double bond exocyclic to unlock acid Q!',
    verdict:
      'Four β-keto CO₂ losses plus two sequential β,γ cascade losses (P then Q) evolve all 6 moles of CO₂ to yield 4-(prop-1-en-1-yl)cyclohexanone.',
    solutionSteps: [
      'C2 and C6 carry 4 β-keto —COOH groups total → all 4 leave readily (−4 CO₂).',
      'The inner branch acid (P) is β,γ to the ring C3=C4 double bond → losing P (−1 CO₂, total 5) shifts C=C exocyclic to C4=CH—CH(Me)—COOH.',
      'That new exocyclic C=C now places the outer branch acid (Q) β,γ to the alkene → losing Q (−1 CO₂, total 6) shifts C=C again to C4—CH=CH—CH₃.',
      'Total = 4 + 1 + 1 = 6 moles of CO₂.',
    ],
    trapNote:
      'Stopping at 5 CO₂ is the classic exam trap—always redraw the shifted alkene after each β,γ loss to see if the next carboxyl turns β,γ!',
  },

  // ── LESSON 1.3: Tandem H₃O⁺/Δ, O₃/H₂O₂ + Δ & Rearrangements (11 Qs) ───────
  {
    id: 'c2-q3-bis-anhydride',
    pdfNumber: 'Q3',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'Acid Hydrolysis & Heating of Ethane-1,1,2,2-tetracarboxylic Dianhydride',
    prompt:
      'A bicyclic bis-anhydride derived from ethane-1,1,2,2-tetracarboxylic acid is treated with H₃O⁺ / Δ. What is the final organic product and CO₂ count?',
    promptVisualKey: 'c2-u1-q3-prompt',
    solutionVisualKey: 'c2-u1-q3-sol',
    options: [
      { letter: 'A', label: 'Succinic anhydride + 2 CO₂', sublabel: 'Hydrolyze → lose 2 CO₂ → dehydrate' },
      { letter: 'B', label: 'Acetic acid + 2 CO₂', sublabel: 'Central C—C cleavage' },
      { letter: 'C', label: 'Malonic acid + 1 CO₂', sublabel: 'Single decarboxylation' },
      { letter: 'D', label: 'Succinic acid + 4 CO₂', sublabel: 'Complete decarboxylation' },
    ],
    correctLetters: ['A'],
    hint: 'Hydrolyze both anhydride rings into (HOOC)₂CH—CH(COOH)₂, lose 1 CO₂ from each malonic carbon, then heat the resulting 1,4-diacid!',
    verdict:
      'Hydrolysis produces ethane-1,1,2,2-tetracarboxylic acid, which loses 2 CO₂ (one per malonic end) to give succinic acid, then dehydrates to succinic anhydride.',
    solutionSteps: [
      'H₃O⁺ cleaves both cyclic anhydride rings to give (HOOC)₂CH—CH(COOH)₂.',
      'Each carbon holds a malonic gem-diacid pair, so each loses exactly 1 CO₂ (−2 CO₂ total) to yield succinic acid (HOOC—CH₂—CH₂—COOH).',
      'Continued heating dehydrates succinic acid (−H₂O) to the strain-free 5-membered succinic anhydride.',
    ],
    trapNote:
      'Remember both reactions happen on heating: decarboxylation (1,1-diacid) followed by dehydration (1,4-succinic acid → 5-ring anhydride).',
  },
  {
    id: 'c2-q17-naphthalene-ozonolysis',
    pdfNumber: 'Q17',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'Double 3-Oxoglutaric Cleavage Pattern (Lecture Q17)',
    prompt:
      'When a 10-carbon polyene scaffold cleaves via (1) O₃ / H₂O₂, (2) Δ into two equivalents of 3-oxoglutaric acid [HOOC—CH₂—CO—CH₂—COOH], what is the final product tally?',
    promptVisualKey: 'c2-u1-q17-prompt',
    solutionVisualKey: 'c2-u1-q17-sol',
    options: [
      { letter: 'A', label: '2 Acetone + 4 CO₂', sublabel: 'Each 5C β-keto diacid loses 2 CO₂' },
      { letter: 'B', label: '2 Acetic acid + 6 CO₂', sublabel: 'Carbon chain splits at ketone' },
      { letter: 'C', label: '1 Acetone + 7 CO₂', sublabel: 'Only one unit survives' },
      { letter: 'D', label: '2 Acetaldehyde + 4 CO₂', sublabel: 'Missing one carbon per product' },
    ],
    correctLetters: ['A'],
    hint: 'Count carbons carefully: 2 × (3-oxoglutaric acid, 5C) = 10C total, and each loses 2 CO₂.',
    verdict:
      'Two equivalents of 3-oxoglutaric acid decarboxylate twice each on heating to deliver 2 molecules of acetone + 4 moles of CO₂ (6C + 4C = 10C).',
    solutionSteps: [
      'Each HOOC—CH₂—CO—CH₂—COOH molecule contains two β-keto carboxylic acids flanking the central ketone.',
      'Upon heating (Δ), each molecule loses 2 CO₂ to furnish acetone (CH₃—CO—CH₃).',
      'Two equivalents yield 2 acetone + 4 CO₂ total (atom balance: 2×3 + 4 = 10 C).',
    ],
    trapNote:
      'In real aromatic chemistry, pure naphthalene normally resists simple cleavage to acetone and yields phthalic acid—always verify the exact 10-carbon balance when evaluating oxidative ozonolysis shortcuts.',
  },
  {
    id: 'c2-q18-triene-ozonolysis',
    pdfNumber: 'Q18',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'O₃ / H₂O₂, Δ of an Allylic-Conjugated Triene (Q18)',
    prompt:
      'A 9-carbon cyclohexene-derived triene undergoes (1) O₃ / H₂O₂ and (2) Δ, cleaving into one 3-oxoglutaric acid, one malonic acid, and one terminal =CH₂ fragment. What are the final products?',
    promptVisualKey: 'c2-u1-q18-prompt',
    solutionVisualKey: 'c2-u1-q18-sol',
    options: [
      { letter: 'A', label: 'Acetone + CH₃COOH + 4 CO₂', sublabel: '2 + 1 + 1 CO₂ balance (9 C total)' },
      { letter: 'B', label: '2 Acetone + 3 CO₂', sublabel: 'Malonic acid gives acetone' },
      { letter: 'C', label: 'Acetaldehyde + CH₃COOH + 5 CO₂', sublabel: 'Wrong carbon balance' },
      { letter: 'D', label: 'Acetone + HCOOH + 3 CO₂', sublabel: 'Terminal =CH₂ skips oxidation' },
    ],
    correctLetters: ['A'],
    hint: 'Decarboxylate each fragment separately: 3-oxoglutaric (−2 CO₂), malonic (−1 CO₂), and terminal HCOOH (−1 CO₂? No, oxidizes directly to CO₂ + H₂O!).',
    verdict:
      'Heating yields acetone (from 3-oxoglutaric, −2 CO₂) + acetic acid (from malonic, −1 CO₂) + 1 CO₂ (from =CH₂) = acetone + CH₃COOH + 4 CO₂.',
    solutionSteps: [
      '3-Oxoglutaric acid (HOOC—CH₂—CO—CH₂—COOH, 5C) loses 2 CO₂ → acetone (3C).',
      'Malonic acid (HOOC—CH₂—COOH, 3C) loses 1 CO₂ → acetic acid (2C).',
      'Terminal =CH₂ (1C) oxidizes via HCOOH under O₃/H₂O₂ + Δ to CO₂ + H₂O.',
      'Total: Acetone + CH₃COOH + 4 CO₂ (check carbon balance: 3 + 2 + 4 = 9 C).',
    ],
    trapNote:
      'Always tally CO₂ from every cleaved piece—terminal =CH₂ contributes 1 full mole of CO₂ under oxidative ozonolysis.',
  },
  {
    id: 'c2-q19-bicyclopentylidene',
    pdfNumber: 'Q19',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'O₃ / H₂O₂, Δ of 1,1′-Bi(cyclopent-3-enylidene)',
    prompt:
      '1,1′-Bi(cyclopent-3-enylidene) (two cyclopentene rings joined by a central C=C bond, 10C) reacts with O₃ / H₂O₂ followed by Δ. Identify the final products.',
    promptVisualKey: 'c2-u1-q19-prompt',
    solutionVisualKey: 'c2-u1-q19-sol',
    options: [
      { letter: 'A', label: '2 Acetone + 4 CO₂', sublabel: 'Cleaves to 2 × 3-oxoglutaric acid' },
      { letter: 'B', label: '2 Cyclopentanones + 2 CO₂', sublabel: 'Ring bonds stay intact' },
      { letter: 'C', label: 'Acetylacetone + 5 CO₂', sublabel: 'Only 1 organic fragment' },
      { letter: 'D', label: '2 Acetic acid + 6 CO₂', sublabel: 'Over-oxidation cleavage' },
    ],
    correctLetters: ['A'],
    hint: 'Slice all three C=C bonds (one central + two ring double bonds) and look at the identical 5-carbon piece formed on both sides.',
    verdict:
      'Cleaving all three C=C bonds yields two equivalents of 3-oxoglutaric acid, which decarboxylate on heating to 2 acetone + 4 CO₂.',
    solutionSteps: [
      'Oxidative ozonolysis breaks the central C=C into two ketone carbonyls and breaks each ring C=C into two —COOH groups.',
      'Each half becomes HOOC—CH₂—CO—CH₂—COOH (3-oxoglutaric acid, 5C).',
      'Heating removes 2 CO₂ per molecule, producing 2 acetone + 4 CO₂ (6C + 4C = 10C).',
    ],
    trapNote:
      'Remember tetrasubstituted central C=C carbons oxidize to ketones (C=O), whereas disubstituted ring =CH— carbons oxidize to carboxylic acids (—COOH).',
  },
  {
    id: 'c2-q20-hepta-triene-co2',
    pdfNumber: 'Q20',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'numerical',
    title: 'CO₂ Count from O₃ / H₂O₂, Δ of 4-Methylenehepta-1,6-diene',
    prompt:
      '4-Methylenehepta-1,6-diene [CH₂=CH—CH₂—C(=CH₂)—CH₂—CH=CH₂, 8C] is treated with O₃ / H₂O₂ followed by Δ. How many total moles of CO₂ evolve?',
    promptVisualKey: 'c2-u1-q20-prompt',
    solutionVisualKey: 'c2-u1-q20-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 5,
    numericalUnit: 'mol CO₂',
    hint: 'Count 3 terminal =CH₂ groups plus 2 β-keto —COOH groups created on the central 5-carbon backbone.',
    verdict:
      'All three terminal =CH₂ carbons oxidize to CO₂ (3 CO₂) and the central 3-oxoglutaric acid loses 2 CO₂, giving acetone + 5 moles of CO₂.',
    solutionSteps: [
      'Slice all three terminal C=C bonds: 3 terminal =CH₂ carbons give 3 HCOOH → 3 CO₂ + 3 H₂O.',
      'The remaining central 5-carbon fragment is HOOC—CH₂—CO—CH₂—COOH (3-oxoglutaric acid).',
      'Heating expels 2 more CO₂ from the β-keto diacid to produce acetone (3C).',
      'Total CO₂ = 3 + 2 = 5 mol (verify carbon balance: 3C acetone + 5C CO₂ = 8C).',
    ],
    trapNote:
      'Forgetting that the central exocyclic =CH₂ also oxidizes to CO₂ gives 4 instead of 5!',
  },
  {
    id: 'c2-q21-anthracene-birch-ozon',
    pdfNumber: 'Q21',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'Anthracene → 3× Birch Reduction → O₃ / H₂O₂, Δ',
    prompt:
      'Anthracene (14C) is reduced with excess Na / liq. NH₃ (3 times) to hexahydroanthracene (P), then treated with O₃ / H₂O₂, Δ. Identify the final products.',
    promptVisualKey: 'c2-u1-q21-prompt',
    solutionVisualKey: 'c2-u1-q21-sol',
    options: [
      { letter: 'A', label: '2 Acetylacetone + 4 CO₂', sublabel: '10C + 4C = 14C exact match' },
      { letter: 'B', label: '2 Acetone + 8 CO₂', sublabel: 'Middle ring lost completely' },
      { letter: 'C', label: 'Anthraquinone + 2 CO₂', sublabel: 'No ring cleavage' },
      { letter: 'D', label: '2 Acetic acid + 10 CO₂', sublabel: 'Over-cleavage' },
    ],
    correctLetters: ['A'],
    hint: 'Use the carbon balance check! Two equivalents of a 5-carbon β-diketone (2 × 5 = 10C) leave exactly 4 CO₂.',
    verdict:
      'Oxidative ozonolysis of the Birch-reduced skeleton gives two equivalents of a C₇ β-keto-diacid (HOOC—CH₂—CO—CH₂—CO—CH₂—COOH), which lose 4 CO₂ total to yield 2 acetylacetone + 4 CO₂.',
    solutionSteps: [
      'Repeated Birch reduction (Na / liq. NH₃) converts anthracene into the isolated polyene intermediate (P) containing 4 cleavable C=C bonds across the outer and central rings.',
      'Oxidative ozonolysis splits P into two symmetric 7-carbon dicarboxylic β-diketone units (HOOC—CH₂—CO—CH₂—CO—CH₂—COOH).',
      'Heating decarboxylates both terminal β-keto acids on each unit (−4 CO₂ total), yielding 2 molecules of acetylacetone (CH₃—CO—CH₂—CO—CH₃) + 4 CO₂.',
    ],
    trapNote:
      'Always check the carbon count (14C = 2 × 5C acetylacetone + 4 × 1C CO₂)—that locks in the exact answer immediately.',
  },
  {
    id: 'c2-q22-ester-imine-nitrile',
    pdfNumber: 'Q22',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'One-Pot H₃O⁺ / Δ of EtOOC—CH₂—C(=NH)—CH₂—CN',
    prompt:
      'EtOOC—CH₂—C(=NH)—CH₂—CN is heated with aqueous acid (H₃O⁺ / Δ). What is the complete product mixture?',
    promptVisualKey: 'c2-u1-q22-prompt',
    solutionVisualKey: 'c2-u1-q22-sol',
    options: [
      { letter: 'A', label: 'Acetone + 2 CO₂ + EtOH + 2 NH₃', sublabel: 'Via 3-oxoglutaric acid' },
      { letter: 'B', label: 'Acetic acid + CO₂ + EtOH + NH₃', sublabel: 'C—C cleavage at imine' },
      { letter: 'C', label: 'Pentane-2,4-dione + CO₂ + EtOH', sublabel: 'Nitrile stays unhydrolyzed' },
      { letter: 'D', label: 'Acetone + 1 CO₂ + EtOH + NH₃', sublabel: 'Only ester hydrolyzes' },
    ],
    correctLetters: ['A'],
    hint: 'Hydrolyze all three groups first: ester → COOH + EtOH, imine → C=O + NH₃, nitrile → COOH + NH₃.',
    verdict:
      'Exhaustive hydrolysis builds 3-oxoglutaric acid (+ EtOH + 2 NH₃), which loses both β-keto CO₂ groups to yield acetone + 2 CO₂ + EtOH + 2 NH₃.',
    solutionSteps: [
      'Hydrolyze each functional group under H₃O⁺: —COOEt → —COOH + EtOH; C=NH → C=O + NH₃; —CN → —COOH + NH₃.',
      'The resulting intermediate is 3-oxoglutaric acid (HOOC—CH₂—CO—CH₂—COOH).',
      'Heating decarboxylates both β-keto ends (−2 CO₂), furnishing acetone + 2 CO₂ + EtOH + 2 NH₃ (note NH₃ exists as NH₄⁺ in acidic solution).',
    ],
    trapNote:
      'Count BOTH nitrogen sources (imine =NH and nitrile —CN)—that gives 2 equivalents of NH₃, not 1.',
  },
  {
    id: 'c2-q23-glycidic-acid',
    pdfNumber: 'Q23',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'Thermal Decarboxylation of Glycidic Acid',
    prompt:
      'Oxirane-2-carboxylic acid (glycidic acid, 3C) is heated (Δ). What is the major organic product?',
    promptVisualKey: 'c2-u1-q23-prompt',
    solutionVisualKey: 'c2-u1-q23-sol',
    options: [
      { letter: 'A', label: 'Acetaldehyde (CH₃—CHO) + CO₂', sublabel: 'Epoxide opens to enol → aldehyde' },
      { letter: 'B', label: 'Ethylene oxide + CO₂', sublabel: 'Simple epoxide stays closed' },
      { letter: 'C', label: 'Acetone + CO₂', sublabel: 'Extra carbon appears' },
      { letter: 'D', label: 'Acrylic acid + H₂O', sublabel: 'Dehydration pathway' },
    ],
    correctLetters: ['A'],
    hint: 'Count remaining carbons (3C − 1C CO₂ = 2C) and remember an epoxide ring opens during decarboxylation to form an enol!',
    verdict:
      'Heating glycidic acid opens the strained oxirane ring as CO₂ departs, generating vinyl alcohol which tautomerizes to acetaldehyde (CH₃—CHO) + CO₂.',
    solutionSteps: [
      'A strained 3-membered oxirane sits directly α to —COOH.',
      'Heating drives loss of CO₂ coupled with epoxide C—O cleavage to form an enol (CH₂=CH—OH).',
      'Rapid tautomerization converts vinyl alcohol quantitatively into acetaldehyde (CH₃—CHO).',
    ],
    trapNote:
      'Glycidic acid decarboxylation gives a carbonyl (aldehyde/ketone), NOT an intact epoxide (Darzens synthesis final step!).',
  },
  {
    id: 'c2-q24-quinoline-kmno4',
    pdfNumber: 'Q24',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'Hot KMnO₄ Oxidation of Quinoline',
    prompt:
      'Quinoline is oxidized with hot KMnO₄ followed by heating (Δ). Identify the final aromatic carboxylic acid product.',
    promptVisualKey: 'c2-u1-q24-prompt',
    solutionVisualKey: 'c2-u1-q24-sol',
    options: [
      { letter: 'A', label: 'Nicotinic acid (pyridine-3-COOH) + CO₂', sublabel: 'C2 loses CO₂ via Hammick pathway' },
      { letter: 'B', label: 'Picolinic acid (pyridine-2-COOH) + CO₂', sublabel: 'C3 loses CO₂ instead' },
      { letter: 'C', label: 'Phthalic acid (benzene-1,2-diacid)', sublabel: 'Pyridine ring burns away' },
      { letter: 'D', label: 'Pyridine + 2 CO₂', sublabel: 'Both carboxyls leave' },
    ],
    correctLetters: ['A'],
    hint: 'The electron-rich benzene ring burns away to leave pyridine-2,3-dicarboxylic acid—then apply Hammick decarboxylation!',
    verdict:
      'Hot KMnO₄ cleaves the benzene ring to quinolinic acid (pyridine-2,3-dicarboxylic acid); selective C2 Hammick decarboxylation leaves nicotinic acid (pyridine-3-COOH) + CO₂.',
    solutionSteps: [
      'The pyridine ring is strongly deactivated toward electrophilic oxidation, so KMnO₄ selectively cleaves the fused benzene ring.',
      'The oxidation intermediate is quinolinic acid (pyridine-2,3-dicarboxylic acid).',
      'On heating, only the α (C2) carboxyl undergoes zwitterionic Hammick decarboxylation (−CO₂), yielding nicotinic acid (pyridine-3-carboxylic acid).',
    ],
    trapNote:
      'Classic mistake: burning the pyridine ring to phthalic acid, OR dropping the C3 acid instead of the α (C2) acid!',
  },
  {
    id: 'c2-q25-cyano-ester-propanoate',
    pdfNumber: 'Q25',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'H₃O⁺ / Δ of Methyl 2-Cyanopropanoate',
    prompt:
      'Methyl 2-cyanopropanoate [CH₃—CH(CN)—COOCH₃] is heated with aqueous acid (H₃O⁺ / Δ). Tracking exact carbon balance, what is the carboxylic acid product?',
    promptVisualKey: 'c2-u1-q25-prompt',
    solutionVisualKey: 'c2-u1-q25-sol',
    options: [
      { letter: 'A', label: 'Propanoic acid (CH₃CH₂COOH) + CO₂ + MeOH + NH₃', sublabel: '4C − 1C CO₂ = 3C acid' },
      { letter: 'B', label: 'Acetic acid (CH₃COOH) + 2 CO₂ + MeOH + NH₃', sublabel: 'Loses both carboxyls' },
      { letter: 'C', label: 'Butanoic acid + CO₂ + MeOH + NH₃', sublabel: 'Extra carbon retained' },
      { letter: 'D', label: 'Methylmalonic acid (no CO₂ lost)', sublabel: 'Malonic acid stays intact' },
    ],
    correctLetters: ['A'],
    hint: 'Hydrolyze —CN and —COOCH₃ to form CH₃—CH(COOH)₂ (4C), then remove strictly 1 CO₂!',
    verdict:
      'Hydrolysis produces methylmalonic acid [CH₃—CH(COOH)₂] + MeOH + NH₃; heating removes exactly 1 CO₂ to yield propanoic acid (CH₃CH₂COOH).',
    solutionSteps: [
      'Complete acid hydrolysis converts —CN → —COOH (+ NH₃) and —COOCH₃ → —COOH (+ MeOH).',
      'Intermediate: methylmalonic acid [CH₃—CH(COOH)₂] (4 carbons in the acid chain).',
      'A malonic acid loses strictly 1 CO₂, furnishing propanoic acid (CH₃—CH₂—COOH, 3C) + CO₂ + MeOH + NH₃.',
    ],
    trapNote:
      'Check carbon balance! The original acyl skeleton has 4 carbons (CH₃—CH—CN—COO), so losing 1 CO₂ MUST leave 3-carbon propanoic acid—never 2-carbon acetic acid.',
  },
  {
    id: 'c2-q26-cyano-keto-ester',
    pdfNumber: 'Q26',
    topic: 'c2-tandem-hydrolysis-ozonolysis',
    mode: 'single',
    title: 'H₃O⁺ / Δ of Methyl 1-Cyano-2-oxocyclohexanecarboxylate',
    prompt:
      'Methyl 1-cyano-2-oxocyclohexanecarboxylate is heated with aqueous acid (H₃O⁺ / Δ). Identify the final ring product and CO₂ count.',
    promptVisualKey: 'c2-u1-q26-prompt',
    solutionVisualKey: 'c2-u1-q26-sol',
    options: [
      { letter: 'A', label: 'Cyclohexanone + 2 CO₂ + MeOH + NH₃', sublabel: 'Both β-keto acids lost' },
      { letter: 'B', label: '2-Oxocyclohexanecarboxylic acid + 1 CO₂', sublabel: 'Stops like a malonic acid' },
      { letter: 'C', label: 'Cyclohexanol + 2 CO₂ + MeOH', sublabel: 'Reduces ketone in acid' },
      { letter: 'D', label: 'No decarboxylation', sublabel: 'Nitrile protects the ester' },
    ],
    correctLetters: ['A'],
    hint: 'After hydrolysis, C1 holds two —COOH groups right next to the C2 ketone carbonyl.',
    verdict:
      'Hydrolysis converts both —CN and —CO₂Me into geminal —COOH groups at C1 (β to the ketone), so both leave as CO₂ to give cyclohexanone.',
    solutionSteps: [
      'H₃O⁺ / Δ hydrolyzes —CO₂Me → —COOH (+ MeOH) and —CN → —COOH (+ NH₃).',
      'Because C1 sits α to the C2 ketone, BOTH newly formed —COOH groups are β-keto acids.',
      'Sequential 6-MCTS decarboxylation expels 2 moles of CO₂, leaving cyclohexanone + 2 CO₂ + MeOH + NH₄⁺.',
    ],
    trapNote:
      'Do not confuse this with Q25 (isolated malonic acid → −1 CO₂): having a ketone next door pushes loss all the way to −2 CO₂.',
  },
];
