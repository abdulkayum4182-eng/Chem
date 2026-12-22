import type { McqQuestion } from './mcqQuestionsData';

/**
 * Chapter 2 · Unit 2 (Part 2): Acetals, Ketals, Cyclic Diols, Protection, Hydration & Thioacetals
 * Transcribed and chemically verified from Combined.pdf pp. 102–105 (35 problems):
 *  - Lesson 2.4 (`c2-acetals-ketals-diols`): Q84–Q99 [16 problems]
 *  - Lesson 2.5 (`c2-protection-sugars`): Q100–Q108 [9 problems]
 *  - Lesson 2.6 (`c2-hydration-thioacetals`): Q109–Q118 [10 problems]
 */
export const C2_U2_PART2_QUESTIONS: readonly McqQuestion[] = [
  // ── LESSON 2.4: Acetals, Ketals, Cyclic Diols & Spiro/Glycerol Rings (Q84–Q99, 16 Qs)
  {
    id: 'c2-q84-acetaldehyde-acetal',
    pdfNumber: 'Q84',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetaldehyde + Excess CH₃OH / H⁺',
    prompt:
      'Acetaldehyde (CH₃CHO) is treated with excess CH₃OH in the presence of dry acid (H⁺ / PTSA). What functional group product is isolated?',
    promptVisualKey: 'c2-u2-q84-prompt',
    solutionVisualKey: 'c2-u2-q84-sol',
    options: [
      { letter: 'A', label: 'CH₃—CH(OH)(OCH₃) only (stops at hemiacetal)', sublabel: 'Single addition only' },
      { letter: 'B', label: 'CH₃—CH(OCH₃)₂ (1,1-Dimethoxyethane, base-stable acetal)', sublabel: 'Two equivalents add' },
      { letter: 'C', label: 'CH₃—COOCH₃ (Methyl acetate)', sublabel: 'Oxidative esterification' },
      { letter: 'D', label: 'CH₂=CH—OCH₃ (Methyl vinyl ether)', sublabel: 'Elimination product' },
    ],
    correctLetters: ['B'],
    hint: 'With excess methanol and acid catalyst, water leaves from the protonated hemiacetal to let a second CH₃OH add.',
    verdict:
      'Acetaldehyde reacts with two equivalents of excess CH₃OH under dry acid catalysis to yield the base-stable dimethyl acetal CH₃—CH(OCH₃)₂.',
    solutionSteps: [
      'Acid protonates carbonyl oxygen, enabling nucleophilic CH₃OH attack to form the hemiacetal CH₃—CH(OH)(OCH₃).',
      'Protonation of the remaining —OH followed by loss of H₂O generates a resonance-stabilized oxocarbenium ion.',
      'A second CH₃OH molecule traps this intermediate; deprotonation affords 1,1-dimethoxyethane, CH₃—CH(OCH₃)₂.',
    ],
    trapNote:
      'Acetal formation stops at the hemiacetal only in special intramolecular sugars or without acid; excess alcohol + dry H⁺ drives it all the way to the acetal.',
  },
  {
    id: 'c2-q85-acetone-ketal',
    pdfNumber: 'Q85',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetone + Excess CH₃OH / H⁺ (Ketal Formation)',
    prompt:
      'Acetone ((CH₃)₂C=O) is treated with excess CH₃OH and dry acid catalyst (H⁺ / PTSA, with water removed). What is the product?',
    promptVisualKey: 'c2-u2-q85-prompt',
    solutionVisualKey: 'c2-u2-q85-sol',
    options: [
      { letter: 'A', label: '(CH₃)₂C(OH)(OCH₃) (hemiketal only)', sublabel: 'Cannot react twice' },
      { letter: 'B', label: '(CH₃)₂C=O unchanged (ketones never form ketals)', sublabel: 'No reaction' },
      { letter: 'C', label: 'CH₃—CH(OCH₃)₂', sublabel: 'Loss of methyl' },
      { letter: 'D', label: '(CH₃)₂C(OCH₃)₂ (2,2-Dimethoxypropane, dimethyl ketal)', sublabel: 'Two —OMe groups on C2' },
    ],
    correctLetters: ['D'],
    hint: 'A ketone forms a ketal by replacing the C=O oxygen with two —OMe groups under dry acid + excess alcohol.',
    verdict:
      'Excess CH₃OH under anhydrous acid converts acetone into its dimethyl ketal, (CH₃)₂C(OCH₃)₂ (2,2-dimethoxypropane).',
    solutionSteps: [
      'Acid catalyzes addition of the first CH₃OH molecule across acetone C=O to form a transient hemiketal.',
      'Water leaves via an oxocarbenium intermediate and a second CH₃OH molecule adds at C2.',
      'The resulting gem-diether (CH₃)₂C(OCH₃)₂ is a base-stable ketal.',
    ],
    trapNote:
      'Though slower than acetaldehyde (Q84), acetone still forms a ketal cleanly when excess CH₃OH and dry acid shift the equilibrium forward.',
  },
  {
    id: 'c2-q86-rate-84-vs-85',
    pdfNumber: 'Q86',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetal vs Ketal Rate Comparison: Q84 vs Q85',
    prompt:
      'Compare the rate of acetal/ketal formation with excess CH₃OH / H⁺ for CH₃CHO (Reaction 84) versus (CH₃)₂C=O (Reaction 85).',
    promptVisualKey: 'c2-u2-q86-prompt',
    solutionVisualKey: 'c2-u2-q86-sol',
    options: [
      { letter: 'A', label: '84 > 85 (acetaldehyde reacts faster than acetone)', sublabel: 'Less steric hindrance + higher δ⁺' },
      { letter: 'B', label: '85 > 84 (ketal oxocarbenium is more stable)', sublabel: 'Tertiary intermediate faster' },
      { letter: 'C', label: '84 = 85 (excess methanol masks rate difference)', sublabel: 'Pseudo-zero-order' },
      { letter: 'D', label: '85 > 84 (acetone has more hyperconjugating C—H bonds)', sublabel: 'Two methyls accelerate' },
    ],
    correctLetters: ['A'],
    hint: 'Compare transition-state crowding and carbonyl electrophilicity between CH₃CHO and acetone.',
    verdict:
      'Acetal formation in 84 outpaces ketal formation in 85 (84 > 85) because acetaldehyde is both less sterically crowded and more electrophilic than acetone.',
    solutionSteps: [
      'Nucleophilic addition of CH₃OH to the protonated carbonyl passes through a crowded tetrahedral adduct.',
      'Acetone bears two methyl groups (+I electron-donating and sterically bulky), slowing addition and destabilizing the crowded ketal.',
      'Hence acetaldehyde converts faster: 84 > 85.',
    ],
    trapNote:
      'While acetone’s oxocarbenium intermediate has an extra methyl, tetrahedral overcrowding during methanol attack still makes 84 faster than 85 overall.',
  },
  {
    id: 'c2-q87-hcho-acetal',
    pdfNumber: 'Q87',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Formaldehyde + Excess CH₃OH / H⁺',
    prompt:
      'Formaldehyde (HCHO) reacts with excess CH₃OH in the presence of dry H⁺. Which product forms?',
    promptVisualKey: 'c2-u2-q87-prompt',
    solutionVisualKey: 'c2-u2-q87-sol',
    options: [
      { letter: 'A', label: 'CH₃—OCH₃', sublabel: 'Dimethyl ether' },
      { letter: 'B', label: 'HO—CH₂—OCH₃ (formaldehyde hydrate ether)', sublabel: 'Stops at hemiacetal' },
      { letter: 'C', label: 'CH₂(OCH₃)₂ (Dimethoxymethane / Methylal)', sublabel: 'Formaldehyde dimethyl acetal' },
      { letter: 'D', label: 'HCOOCH₃ (Methyl formate)', sublabel: 'Tishchenko ester' },
    ],
    correctLetters: ['C'],
    hint: 'Replace the C=O oxygen of HCHO with two —OCH₃ groups just like any other aldehyde.',
    verdict:
      'Formaldehyde condenses cleanly with excess CH₃OH / H⁺ to form the unhindered dimethyl acetal dimethoxymethane, CH₂(OCH₃)₂.',
    solutionSteps: [
      'HCHO carries two tiny hydrogen atoms and highest carbonyl δ⁺.',
      'First CH₃OH addition yields HO—CH₂—OCH₃, followed by acid-catalyzed dehydration to CH₂=O⁺CH₃.',
      'Second CH₃OH addition yields dimethoxymethane, CH₂(OCH₃)₂.',
    ],
    trapNote:
      'Do not omit the two hydrogens on C1: formal (HCHO acetal) is CH₂(OCH₃)₂, not CH(OCH₃)₃ (which is a trialkoxymethane ortho ester!).',
  },
  {
    id: 'c2-q88-pivaldehyde-acetal',
    pdfNumber: 'Q88',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Pivaldehyde ((CH₃)₃C—CHO) + Excess CH₃OH / H⁺',
    prompt:
      '2,2-Dimethylpropanal (pivaldehyde, (CH₃)₃C—CHO) is treated with excess CH₃OH / H⁺. What acetal is produced?',
    promptVisualKey: 'c2-u2-q88-prompt',
    solutionVisualKey: 'c2-u2-q88-sol',
    options: [
      { letter: 'A', label: '(CH₃)₃C—CH(OCH₃)₂ (1,1-Dimethoxy-2,2-dimethylpropane)', sublabel: 'Pivaldehyde dimethyl acetal' },
      { letter: 'B', label: '(CH₃)₃C—CH₂OH + HCOOH', sublabel: 'Disproportionation' },
      { letter: 'C', label: 'CH₂=C(CH₃)—CH(OCH₃)₂', sublabel: 'Methyl migration' },
      { letter: 'D', label: '(CH₃)₃C—CH₂OCH₃', sublabel: 'Single ether reduction' },
    ],
    correctLetters: ['A'],
    hint: 'Even though tert-butyl slows the reaction rate, excess methanol + dry acid forms the dimethyl acetal without rearrangement.',
    verdict:
      'Pivaldehyde reacts with excess CH₃OH / H⁺ via standard acetalization to give (CH₃)₃C—CH(OCH₃)₂.',
    solutionSteps: [
      'Nucleophilic methanol adds across the —CHO group without disturbing the adjacent tert-butyl quaternary carbon.',
      'Water leaves and a second methanol attaches at C1.',
      'Product: (CH₃)₃C—CH(OCH₃)₂.',
    ],
    trapNote:
      'Notice the tert-butyl skeleton stays completely intact—no Wagner–Meerwein shift occurs during mild acetalization.',
  },
  {
    id: 'c2-q89-rate-87-vs-88',
    pdfNumber: 'Q89',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Rate Comparison: Formaldehyde (87) vs Pivaldehyde (88)',
    prompt:
      'Compare the acetalization rate of HCHO (Reaction 87) versus (CH₃)₃C—CHO (Reaction 88) with excess CH₃OH / H⁺.',
    promptVisualKey: 'c2-u2-q89-prompt',
    solutionVisualKey: 'c2-u2-q89-sol',
    options: [
      { letter: 'A', label: '88 > 87 (+I tert-butyl stabilizes carbocation)', sublabel: 'Pivaldehyde faster' },
      { letter: 'B', label: '87 > 88 (zero steric bulk & higher δ⁺ in HCHO)', sublabel: 'Formaldehyde far faster' },
      { letter: 'C', label: '87 = 88 (both are aliphatic aldehydes)', sublabel: 'Same rate' },
      { letter: 'D', label: '88 > 87 (9 α-like methyl C—H bonds pull H⁺)', sublabel: 'Tert-butyl accelerates' },
    ],
    correctLetters: ['B'],
    hint: 'Contrast tiny H atoms on formaldehyde with a massive +I tert-butyl group blocking C1 in pivaldehyde.',
    verdict:
      'Reaction 87 is dramatically faster than Reaction 88 (87 > 88) because HCHO has minimal steric hindrance and higher electrophilic δ⁺ than bulky (CH₃)₃C—CHO.',
    solutionSteps: [
      'Formaldehyde (87) offers two tiny hydrogens, giving virtually zero steric clash in the tetrahedral transition state.',
      'Pivaldehyde (88) places a huge tert-butyl sphere right next to —CHO, crowding incoming CH₃OH and reducing δ⁺ via +I.',
      'Therefore 87 >> 88.',
    ],
    trapNote:
      'Do not confuse oxocarbenium cation intermediate stability with overall nucleophilic attack rate: steric crowding wins cleanly.',
  },
  {
    id: 'c2-q90-acetaldehyde-isopropanol',
    pdfNumber: 'Q90',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetaldehyde + Isopropanol / H⁺',
    prompt:
      'Acetaldehyde (CH₃CHO) reacts with two equivalents of propan-2-ol ((CH₃)₂CH—OH) under dry acid catalysis (H⁺). What acetal forms?',
    promptVisualKey: 'c2-u2-q90-prompt',
    solutionVisualKey: 'c2-u2-q90-sol',
    options: [
      { letter: 'A', label: 'CH₃—CH(OCH₃)₂', sublabel: 'Methyl acetal' },
      { letter: 'B', label: 'CH₃—CH₂—OCH(CH₃)₂', sublabel: 'Reduced monoether' },
      { letter: 'C', label: 'CH₃—CH(O—CH(CH₃)₂)₂ (1,1-Diisopropoxyethane)', sublabel: 'Acyclic diisopropyl acetal' },
      { letter: 'D', label: '5-Membered 1,3-dioxolane ring', sublabel: 'Needs a diol' },
    ],
    correctLetters: ['C'],
    hint: 'Each molecule of secondary alcohol supplies one —O—CH(CH₃)₂ group on C1.',
    verdict:
      'Two molecules of isopropanol replace the carbonyl oxygen of acetaldehyde to yield the open-chain diisopropyl acetal, CH₃—CH(OⁱPr)₂.',
    solutionSteps: [
      'First molecule of (CH₃)₂CH—OH forms the isopropyl hemiacetal CH₃—CH(OH)(OⁱPr).',
      'Acid-catalyzed water departure followed by a second (CH₃)₂CH—OH attack produces CH₃—CH(OⁱPr)₂.',
      'Because isopropanol is monofunctional, the product stays acyclic.',
    ],
    trapNote:
      'Keep alcohol stoichiometry clear: monohydric alcohols yield open-chain acetals, while 1,2- or 1,3-diols close rings.',
  },
  {
    id: 'c2-q91-acetaldehyde-glycol',
    pdfNumber: 'Q91',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetaldehyde + Ethylene Glycol / H⁺',
    prompt:
      'Acetaldehyde (CH₃CHO) reacts with ethylene glycol (HO—CH₂—CH₂—OH) under acid catalysis (H⁺ / PTSA). What cyclic acetal is produced?',
    promptVisualKey: 'c2-u2-q91-prompt',
    solutionVisualKey: 'c2-u2-q91-sol',
    options: [
      { letter: 'A', label: '2-Methyl-1,3-dioxolane (5-membered cyclic acetal)', sublabel: 'Intramolecular 5-ring closure' },
      { letter: 'B', label: '2-Methyl-1,3-dioxane (6-membered ring)', sublabel: 'Would require a 1,3-diol' },
      { letter: 'C', label: 'Ethylene oxide + ethanol', sublabel: 'Epoxidation' },
      { letter: 'D', label: '1,4-Dioxane', sublabel: 'Dimeric glycol ether' },
    ],
    correctLetters: ['A'],
    hint: 'Count the ring atoms closing from C1 of acetaldehyde through O—CH₂—CH₂—O back to C1.',
    verdict:
      'Ethylene glycol reacts with acetaldehyde to close an unstrained 5-membered cyclic acetal: 2-methyl-1,3-dioxolane.',
    solutionSteps: [
      'One —OH of HO—CH₂—CH₂—OH attacks CH₃CHO to yield hemiacetal CH₃—CH(OH)—O—CH₂—CH₂—OH.',
      'After protonation of —OH and departure of H₂O, the tethered second —OH swings shut intramolecularly.',
      'Counting around the loop (C1—O—CH₂—CH₂—O) gives a 5-membered 1,3-dioxolane ring bearing —CH₃ at C2.',
    ],
    trapNote:
      '1,2-Diols always close 5-membered 1,3-dioxolanes; only 1,3-diols (with a CH₂ between the carbons) close 6-membered 1,3-dioxanes.',
  },
  {
    id: 'c2-q92-rate-90-vs-91',
    pdfNumber: 'Q92',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Rate Comparison: Isopropanol (90) vs Ethylene Glycol (91)',
    prompt:
      'Compare the acetal formation rate of CH₃CHO with isopropanol (Reaction 90) versus ethylene glycol (Reaction 91) under acid catalysis.',
    promptVisualKey: 'c2-u2-q92-prompt',
    solutionVisualKey: 'c2-u2-q92-sol',
    options: [
      { letter: 'A', label: '90 > 91 (2° alcohol is a stronger nucleophile)', sublabel: 'Isopropanol faster' },
      { letter: 'B', label: '90 = 91 (both add two —OH groups per carbonyl)', sublabel: 'Equal rate' },
      { letter: 'C', label: '91 > 90 (intramolecular ring closure & lower steric clash)', sublabel: 'Ethylene glycol far faster' },
      { letter: 'D', label: '90 > 91 (cyclic 5-ring suffers angle strain)', sublabel: 'Acyclic preferred' },
    ],
    correctLetters: ['C'],
    hint: 'Compare an intramolecular 5-membered closure (1 molecule + less crowded 1° OH) against bringing together two bulky 2° isopropanols.',
    verdict:
      'Reaction 91 is much faster than Reaction 90 (91 > 90) thanks to both lower steric hindrance (primary vs secondary alcohol) and an entropically favored intramolecular 5-membered ring closure.',
    solutionSteps: [
      'Ethylene glycol has unhindered primary —OH groups whereas isopropanol is a bulkier secondary alcohol.',
      'Even more decisively, once the first oxygen of ethylene glycol attaches, step 2 is an intramolecular 5-membered ring closure (high effective molarity and favorable ΔS°).',
      'Additionally, binding two molecules into one cyclic acetal + H₂O converts 2 molecules → 2 molecules instead of 3 → 2: 91 >> 90.',
    ],
    trapNote:
      'Remember this entropic + steric advantage: cyclic acetalization with ethylene glycol is the #1 laboratory choice for carbonyl protection.',
  },
  {
    id: 'c2-q93-acetone-dithiol',
    pdfNumber: 'Q93',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Acetone + Ethane-1,2-dithiol / Dry HCl',
    prompt:
      'Acetone is treated with ethane-1,2-dithiol (HS—CH₂—CH₂—SH) and dry HCl gas. Identify the cyclic product.',
    promptVisualKey: 'c2-u2-q93-prompt',
    solutionVisualKey: 'c2-u2-q93-sol',
    options: [
      { letter: 'A', label: '2,2-Dimethyl-1,3-dithiolane (5-membered cyclic thioketal)', sublabel: 'S—CH₂—CH₂—S loop at C2' },
      { letter: 'B', label: 'Propan-2-ol + H₂S', sublabel: 'Reduction without Ni' },
      { letter: 'C', label: 'Propene + cyclic disulfide', sublabel: 'Dehydration' },
      { letter: 'D', label: '2,2-Dimethyl-1,3-dioxolane', sublabel: 'Contains oxygen instead of sulfur' },
    ],
    correctLetters: ['A'],
    hint: 'Ethane-1,2-dithiol behaves just like ethylene glycol, closing a 5-membered S—CH₂—CH₂—S ring on the carbonyl carbon.',
    verdict:
      'Condensation of acetone with ethane-1,2-dithiol under dry HCl closes the 5-membered cyclic thioketal 2,2-dimethyl-1,3-dithiolane.',
    solutionSteps: [
      'Dry HCl activates acetone toward nucleophilic attack by the —SH thiol group.',
      'Acid-promoted loss of water and intramolecular attack by the second —SH closes a 5-membered 1,3-dithiolane ring.',
      'Product: 2,2-dimethyl-1,3-dithiolane.',
    ],
    trapNote:
      'Without H₂/Raney Ni in the next step, the reaction stops cleanly at the cyclic thioketal—do not strip off sulfur prematurely.',
  },
  {
    id: 'c2-q94-cyclohexanone-mozingo-pq',
    pdfNumber: 'Q94',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Cyclohexanone → Thioketal P → Mozingo Product Q',
    prompt:
      'Cyclohexanone reacts with HS—CH₂—CH₂—SH / dry HCl to give spiro intermediate P, which is then treated with H₂ / Raney Ni to give Q. Identify P and Q.',
    promptVisualKey: 'c2-u2-q94-prompt',
    solutionVisualKey: 'c2-u2-q94-sol',
    options: [
      { letter: 'A', label: 'P = Cyclohexanol; Q = Cyclohexene', sublabel: 'Alcohol intermediate' },
      { letter: 'B', label: 'P = 1,4-Dithiaspiro[4.5]decane (cyclic thioketal); Q = Cyclohexane', sublabel: 'Spiro thioketal → alkane' },
      { letter: 'C', label: 'P = Cyclohexane-1,2-dithiol; Q = Benzene', sublabel: 'Aromatization' },
      { letter: 'D', label: 'P = Dithiolane; Q = Cyclohexanone (deprotected)', sublabel: 'HgCl₂ hydrolysis confusion' },
    ],
    correctLetters: ['B'],
    hint: 'Step 1 forms a spiro 5+6 cyclic thioketal at C1; step 2 (H₂/Raney Ni) breaks both C—S bonds via Mozingo reduction.',
    verdict:
      'Cyclohexanone forms the spiro cyclic thioketal P (1,4-dithiaspiro[4.5]decane), and H₂ / Raney Ni hydrogenolysis converts C1 completely to —CH₂— giving cyclohexane Q.',
    solutionSteps: [
      'Dry HCl catalyzes condensation of cyclohexanone C=O with HS—CH₂—CH₂—SH to build spiro 5-membered cyclic thioketal P.',
      'Raney Ni saturated with H₂ adsorbs onto sulfur and cleaves both C—S bonds reductively (Mozingo deoxygenation).',
      'Product Q is cyclohexane (net C=O → CH₂ under strictly neutral conditions).',
    ],
    trapNote:
      'Do not confuse H₂ / Raney Ni (reductive desulfurization → alkane) with HgCl₂ / H₂O (oxidative/hydrolytic unmasking → C=O ketone).',
  },
  {
    id: 'c2-q95-catechol-acetal',
    pdfNumber: 'Q95',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Catechol + CH₃—CHO / Dry HCl',
    prompt:
      'Catechol (benzene-1,2-diol) is treated with CH₃CHO and dry HCl. Which bicyclic cyclic acetal is formed?',
    promptVisualKey: 'c2-u2-q95-prompt',
    solutionVisualKey: 'c2-u2-q95-sol',
    options: [
      { letter: 'A', label: '6-Membered benzodioxane', sublabel: 'Needs 1,3-diol spacing' },
      { letter: 'B', label: 'o-Hydroxybenzaldehyde', sublabel: 'Formylation' },
      { letter: 'C', label: '2-Methylbenzo[d][1,3]dioxole (5-membered cyclic acetal fused to benzene)', sublabel: 'Vicinal 1,2-OH closes a 5-ring' },
      { letter: 'D', label: 'Catechol diacetate', sublabel: 'Ester formation' },
    ],
    correctLetters: ['C'],
    hint: 'Trace the ring size formed when two adjacent (1,2) phenolic —OH oxygens both bond to the CH₃—CH carbon.',
    verdict:
      'Because catechol’s two —OH groups sit on adjacent ortho carbons (1,2-diol), condensing with CH₃CHO / dry HCl fuses a 5-membered 1,3-dioxole ring bearing —CH₃ at the acetal carbon.',
    solutionSteps: [
      'Phenolic oxygen attacks protonated acetaldehyde, followed by loss of H₂O and intramolecular closure by the ortho —OH.',
      'Counting the new ring atoms (C1—O—C(Me)H—O—C2) yields a 5-membered benzodioxole ring.',
      'Product: 2-methylbenzo[d][1,3]dioxole.',
    ],
    trapNote:
      'The benzene ring supplies two carbons (C1 and C2) of the newly fused 5-membered acetal—count those ring atoms carefully so you do not draw a 6-ring!',
  },
  {
    id: 'c2-q96-pentaerythritol-spiro',
    pdfNumber: 'Q96',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Pentaerythritol + 2 CH₃—CHO / Catalytic H⁺',
    prompt:
      'Pentaerythritol, C(CH₂OH)₄, reacts with 2 moles of CH₃—CHO and catalytic H⁺. What bis-acetal architecture is formed?',
    promptVisualKey: 'c2-u2-q96-prompt',
    solutionVisualKey: 'c2-u2-q96-sol',
    options: [
      { letter: 'A', label: 'Bis-spiro 6,6-ring acetal (3,9-dimethyl-2,4,8,10-tetraoxaspiro[5.5]undecane)', sublabel: 'Two 6-membered dioxanes sharing the central quaternary C' },
      { letter: 'B', label: 'Two fused 5-membered rings sharing an edge', sublabel: 'Wrong ring size (1,3-diol → 6-ring)' },
      { letter: 'C', label: 'Monocyclic 7-membered acetal with two free —CH₂OH groups', sublabel: '7-ring closure disfavored' },
      { letter: 'D', label: 'Four separate acyclic hemiacetals', sublabel: 'Misses intramolecular closure' },
    ],
    correctLetters: ['A'],
    hint: 'Pick any two —CH₂OH arms attached to the central quaternary carbon C: from O—CH₂—C—CH₂—O to acetal CHMe forms a 6-membered ring!',
    verdict:
      'Pairing the four —CH₂OH arms around the central carbon builds two 6-membered 1,3-dioxane rings sharing one quaternary spiro carbon: a spiro[5.5] bis-acetal.',
    solutionSteps: [
      'Each pair of —CH₂OH arms connected to the central quaternary carbon constitutes a 1,3-diol subunit (HO—CH₂—C—CH₂—OH).',
      'Condensing one 1,3-diol pair with the first CH₃CHO closes a 6-membered 1,3-dioxane ring bearing one methyl group.',
      'The second 1,3-diol pair condenses identically with the second CH₃CHO at the shared spiro carbon, yielding the spiro[5.5] bis-acetal.',
    ],
    trapNote:
      'Watch the symmetry of C(CH₂OH)₄: every arm has a CH₂ spacer from the central carbon, making BOTH closed rings 6-membered (not 5-membered).',
  },
  {
    id: 'c2-q97-neopentyl-glycol',
    pdfNumber: 'Q97',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: '2,2-Dimethylpropane-1,3-diol + CH₃—CHO / H⁺',
    prompt:
      '2,2-Dimethylpropane-1,3-diol (HO—CH₂—C(CH₃)₂—CH₂—OH) is heated with CH₃—CHO and catalytic H⁺. Identify the cyclic acetal.',
    promptVisualKey: 'c2-u2-q97-prompt',
    solutionVisualKey: 'c2-u2-q97-sol',
    options: [
      { letter: 'A', label: '2,4,4-Trimethyl-1,3-dioxolane (5-membered ring)', sublabel: '1,2-diol ring' },
      { letter: 'B', label: '2,5,5-Trimethyl-1,3-dioxane (6-membered ring)', sublabel: 'Gem-dimethyl at C5 + methyl at C2' },
      { letter: 'C', label: 'Diethyl acetal of neopentanal', sublabel: 'Pinacol rearrangement' },
      { letter: 'D', label: '4-tert-Butyl-1,3-dioxolane', sublabel: 'Wrong connectivity' },
    ],
    correctLetters: ['B'],
    hint: 'Count the atoms in HO—CH₂—CMe₂—CH₂—OH plus the acetal CH(Me) carbon.',
    verdict:
      'This 1,3-diol condenses cleanly with acetaldehyde to close a stable 6-membered ring, 2,5,5-trimethyl-1,3-dioxane.',
    solutionSteps: [
      'Both primary alcohols (—CH₂OH) sit on carbons attached to the central —C(CH₃)₂— bridge.',
      'Closing onto CH₃—CH forms a 6-membered ring: O1—C2(Me)—O3—C4H₂—C5(Me)₂—C6H₂.',
      'The gem-dimethyl boosts ring-closure rate via the Thorpe–Ingold effect, yielding 2,5,5-trimethyl-1,3-dioxane.',
    ],
    trapNote:
      'Number the dioxane ring properly from oxygen = 1, acetal C = 2, oxygen = 3: the gem-dimethyl ends up at C5 (not C4).',
  },
  {
    id: 'c2-q98-phenyl-diol-acetal',
    pdfNumber: 'Q98',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: '2,2-Dimethyl-1-phenylpropane-1,3-diol + CH₃—CHO / H⁺',
    prompt:
      '2,2-Dimethyl-1-phenylpropane-1,3-diol (Ph—CH(OH)—C(CH₃)₂—CH₂OH) reacts with CH₃—CHO and catalytic H⁺. Identify the cyclic acetal.',
    promptVisualKey: 'c2-u2-q98-prompt',
    solutionVisualKey: 'c2-u2-q98-sol',
    options: [
      { letter: 'A', label: '2,5,5-Trimethyl-4-phenyl-1,3-dioxane (6-membered ring)', sublabel: 'Ph on C4 adjacent to ring O; gem-Me₂ at C5' },
      { letter: 'B', label: '2-Methyl-4-phenyl-1,3-dioxolane (5-membered ring)', sublabel: 'Drops the CMe₂ bridge' },
      { letter: 'C', label: '2,4,4-Trimethyl-5-phenyl-1,3-dioxane', sublabel: 'Swaps C4 and C5 substituents' },
      { letter: 'D', label: 'Open-chain benzylidene ether', sublabel: 'Fails to cyclize' },
    ],
    correctLetters: ['A'],
    hint: 'Trace the 3-carbon tether between the two —OH groups: C(Ph)—C(Me₂)—CH₂.',
    verdict:
      'Condensing this 1,3-diol with CH₃CHO closes a 6-membered 1,3-dioxane with CH₃ at C2, Ph at C4, and gem-dimethyl at C5: 2,5,5-trimethyl-4-phenyl-1,3-dioxane.',
    solutionSteps: [
      'Both —OH groups sit 1,3 apart along the three-carbon chain Ph—CH(OH)—C(Me)₂—CH₂OH.',
      'Acid-catalyzed acetalization with CH₃—CHO bridges both oxygens onto the CH(CH₃) carbon to close a 6-membered 1,3-dioxane.',
      'Around the ring, C2 holds CH₃, C4 (adjacent to O3) holds Ph, C5 holds the gem-dimethyl pair, and C6 is CH₂.',
    ],
    trapNote:
      'Notice C2 is chiral and C4 is also chiral here (unlike symmetric Q97), though the key topological feature is the 6-membered ring with Ph at C4 next to oxygen.',
  },
  {
    id: 'c2-q99-glycerol-isomers',
    pdfNumber: 'Q99',
    topic: 'c2-acetals-ketals-diols',
    mode: 'single',
    title: 'Glycerol + CH₃—CHO Stereoisomer Split (5-Ring vs 6-Ring)',
    prompt:
      'Glycerol (propane-1,2,3-triol) is treated with CH₃CHO and catalytic H⁺, giving a mixture of a 5-membered and a 6-membered cyclic acetal. How many stereoisomers come from each ring and in total?',
    promptVisualKey: 'c2-u2-q99-prompt',
    solutionVisualKey: 'c2-u2-q99-sol',
    options: [
      { letter: 'A', label: '4 stereoisomers from 5-ring + 4 stereoisomers from 6-ring = 8 total', sublabel: 'Treats 6-ring as chiral' },
      { letter: 'B', label: '2 from 5-ring + 2 from 6-ring = 4 total', sublabel: 'Undercounts 5-ring enantiomers' },
      { letter: 'C', label: '4 stereoisomers from 5-ring + 2 geometrical isomers from 6-ring = 6 total', sublabel: '5-ring unsymmetrical (2*); 6-ring symmetric (cis/trans)' },
      { letter: 'D', label: '2 from 5-ring + 4 from 6-ring = 6 total', sublabel: 'Reverses ring symmetries' },
    ],
    correctLetters: ['C'],
    hint: 'Check internal symmetry planes! Does the 6-membered 5-hydroxy-2-methyl-1,3-dioxane have a mirror plane bisecting C2 and C5?',
    verdict:
      'Cyclizing the 1,2-OH pair gives an unsymmetrical 5-ring with 2 stereocenters (4 stereoisomers), while closing the 1,3-OH pair gives a symmetric 6-ring with 2 geometrical isomers (cis/trans), totaling 6 stereoisomers.',
    solutionSteps: [
      '1,2-Cyclization yields 4-(hydroxymethyl)-2-methyl-1,3-dioxolane (5-ring). Both C2 and C4 are genuine asymmetric carbons with no symmetry element → 2² = 4 stereoisomers.',
      '1,3-Cyclization yields 5-hydroxy-2-methyl-1,3-dioxane (6-ring). A vertical mirror plane passes through C2(Me) and C5(OH), making the ring optically inactive → only 2 geometrical isomers (cis + trans).',
      'Sum of all stereoisomeric acetals formed: 4 + 2 = 6.',
    ],
    trapNote:
      'The 6-membered glycerol acetal is a classic trap: students mark two stars on C2 and C5 and answer 4, forgetting that both ring halves —O—CH₂— are identical!',
  },

  // ── LESSON 2.5: Chemoselective Protection & Sugar Ring Closure (Q100–Q108, 9 Qs)
  {
    id: 'c2-q100-keto-aldehyde-grignard',
    pdfNumber: 'Q100',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Selective Ketone Grignard via Aldehyde Acetal Protection',
    prompt:
      '3-Oxocyclohexanecarbaldehyde is treated sequentially with (1) 1 equiv (CH₂OH)₂ / H⁺, (2) CH₃MgBr, and (3) H₃O⁺. What is the final product?',
    promptVisualKey: 'c2-u2-q100-prompt',
    solutionVisualKey: 'c2-u2-q100-sol',
    options: [
      { letter: 'A', label: '3-(1-Hydroxyethyl)cyclohexan-1-one (Grignard added at —CHO)', sublabel: 'Ketone protected instead' },
      { letter: 'B', label: '3-Hydroxy-3-methylcyclohexanecarbaldehyde (Grignard added at ketone; —CHO restored)', sublabel: 'Aldehyde protected selectively' },
      { letter: 'C', label: '3-Methylcyclohexan-1-one + CH₃OH', sublabel: 'Loss of aldehyde carbon' },
      { letter: 'D', label: 'Diol from double Grignard attack on both carbonyls', sublabel: 'No protection occurred' },
    ],
    correctLetters: ['B'],
    hint: 'Which group reacts faster with 1 equivalent of ethylene glycol / H⁺: the aldehyde (—CHO) or the ring ketone (C=O)?',
    verdict:
      'Ethylene glycol protects the more reactive —CHO selectively as a cyclic acetal, steering CH₃MgBr strictly to the ketone before H₃O⁺ restores —CHO to yield 3-hydroxy-3-methylcyclohexanecarbaldehyde.',
    solutionSteps: [
      'Step (1): —CHO is far more electrophilic and less hindered than the ring ketone, so 1 equiv (CH₂OH)₂ / H⁺ selectively forms a cyclic 1,3-dioxolane at the formyl carbon.',
      'Step (2): Acetals are inert to Grignard reagents, so CH₃MgBr attacks ONLY the unprotected ring ketone to form a tertiary Mg-alkoxide.',
      'Step (3): Aqueous acid H₃O⁺ both protonates the tertiary alcohol and hydrolyzes the cyclic acetal back to —CHO.',
    ],
    trapNote:
      'Without protecting —CHO first, CH₃MgBr would attack the aldehyde faster than the ketone!',
  },
  {
    id: 'c2-q101-d-glucose-cyclization',
    pdfNumber: 'Q101',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Acid-Catalyzed Cyclization of Open-Chain D-Glucose',
    prompt:
      'Open-chain D-glucose undergoes acid-catalyzed intramolecular cyclization (H⁺). Which cyclic hemiacetal ring forms primarily?',
    promptVisualKey: 'c2-u2-q101-prompt',
    solutionVisualKey: 'c2-u2-q101-sol',
    options: [
      { letter: 'A', label: 'D-Glucopyranose (6-membered cyclic hemiacetal via C5—OH attack on C1—CHO)', sublabel: 'Creates anomeric C1* stereocenter (α/β)' },
      { letter: 'B', label: 'D-Glucofuranose exclusively via C6—OH attack', sublabel: 'Gives 7-ring oxepane, not furanose' },
      { letter: 'C', label: '4-Membered oxetane via C3—OH attack', sublabel: 'Strained 4-ring' },
      { letter: 'D', label: 'Acetal dimer between two glucose aldehydes', sublabel: 'Intermolecular minor path' },
    ],
    correctLetters: ['A'],
    hint: 'Count the ring size when the C5 —OH oxygen attacks the C1 aldehyde carbon.',
    verdict:
      'C5—OH attacks the C1 aldehyde intramolecularly to close the strain-free 6-membered D-glucopyranose hemiacetal ring, generating a new anomeric chiral center at C1 (*).',
    solutionSteps: [
      'In D-glucose, C5—OH sits 5 atoms away from C1—CHO, so intramolecular attack creates a stable 6-membered pyranose ring (5 C + 1 O).',
      'On the standard Haworth ring (O back-right, C5 C6H₂OH up): C4—OH points down, C3—OH points up, C2—OH points down, and C1—OH can be α (down) or β (up).',
      'The new C1 carbon is an anomeric hemiacetal carbon (*).',
    ],
    trapNote:
      'Remember the Fischer → Haworth "down-right / up-left" shortcut: D-glucose’s C2(R), C3(L), C4(R) translate directly to Down, Up, Down in Haworth!',
  },
  {
    id: 'c2-q102-d-fructose-cyclization',
    pdfNumber: 'Q102',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Acid-Catalyzed Cyclization of Open-Chain D-Fructose',
    prompt:
      'Open-chain D-fructose (a 2-ketohexose) closes intramolecularly in the presence of H⁺ into a 5-membered hemiketal ring. Which —OH attacks C2, and what stereocenters sit around the furanose?',
    promptVisualKey: 'c2-u2-q102-prompt',
    solutionVisualKey: 'c2-u2-q102-sol',
    options: [
      { letter: 'A', label: 'C6—OH attacks C2=O → 6-membered furanose', sublabel: 'C6 → C2 makes 6-ring pyranose' },
      { letter: 'B', label: 'C5—OH attacks C2=O → 5-membered D-fructofuranose hemiketal (C2* anomeric)', sublabel: 'Carries C1—CH₂OH + OH at C2' },
      { letter: 'C', label: 'C3—OH attacks C1—CH₂OH', sublabel: 'No electrophile at C1' },
      { letter: 'D', label: 'C4—OH attacks C2=O → 3-membered epoxide', sublabel: 'Gives 4-ring, not 3-ring' },
    ],
    correctLetters: ['B'],
    hint: 'Count from C2 (ketone) through C3, C4, C5, and the C5 oxygen: 2–3–4–5–O = 5-membered furanose!',
    verdict:
      'C5—OH attacks the C2 ketone carbonyl to form the 5-membered cyclic hemiketal D-fructofuranose, bearing both —OH and —CH₂OH at the anomeric C2* center.',
    solutionSteps: [
      'Since D-fructose carries its carbonyl at C2 rather than C1, attack by C5—OH closes a 5-membered furanose ring (C2—C3—C4—C5—O).',
      'At the anomeric C2* center, one —OH and C1—CH₂OH project up/down depending on α vs β anomer.',
      'At the ring stereocenters C3 and C4, C3—OH (left in Fischer) points UP and C4—OH (right) points DOWN, while C5 bears CH₂OH (up).',
    ],
    trapNote:
      'In combined sucrose or standard Haworth diagrams, D-fructose is famously drawn as its 5-membered fructofuranose hemiketal (from C5—OH → C2).',
  },
  {
    id: 'c2-q103-d-galactose-cyclization',
    pdfNumber: 'Q103',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Acid-Catalyzed Cyclization of Open-Chain D-Galactose',
    prompt:
      'Open-chain D-galactose (the C4 epimer of D-glucose) cyclizes in acid (H⁺) to D-galactopyranose. How does its Haworth ring differ from D-glucopyranose?',
    promptVisualKey: 'c2-u2-q103-prompt',
    solutionVisualKey: 'c2-u2-q103-sol',
    options: [
      { letter: 'A', label: 'Identical except C4—OH points UP (cis to C5—CH₂OH) instead of down', sublabel: 'C4 epimer of glucose' },
      { letter: 'B', label: 'It closes strictly as a 4-membered ring', sublabel: 'Impossible ring strain' },
      { letter: 'C', label: 'C2—OH points UP instead of down', sublabel: 'That is D-mannose' },
      { letter: 'D', label: 'It lacks a C5 —CH₂OH substituent', sublabel: 'That is pentopyranose' },
    ],
    correctLetters: ['A'],
    hint: 'Recall the C4 difference between D-glucose (C4—OH right → down) and D-galactose (C4—OH left → up).',
    verdict:
      'D-Galactose cyclizes via C5—OH attack on C1 into the 6-membered pyranose hemiacetal D-galactopyranose, differing from glucose only at C4 where —OH points UP.',
    solutionSteps: [
      'D-Galactose has Fischer OH orientations: C2(R), C3(L), C4(L), C5(R).',
      'C5—OH closes onto C1 to build a 6-membered pyranose ring with an anomeric C1* —OH.',
      'Mapping right→down / left→up sets C2—OH DOWN, C3—OH UP, C4—OH UP, and C5—CH₂OH UP.',
    ],
    trapNote:
      'Do not mix up the C2 epimer (D-mannose: C2—OH UP) with the C4 epimer (D-galactose: C4—OH UP).',
  },
  {
    id: 'c2-q104-d-ribose-cyclization',
    pdfNumber: 'Q104',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Acid-Catalyzed Cyclization of Open-Chain D-Ribose',
    prompt:
      'Open-chain D-ribose (5C aldopentose with all three —OH groups right in Fischer projection) cyclizes in H⁺. Which cyclic furanose forms?',
    promptVisualKey: 'c2-u2-q104-prompt',
    solutionVisualKey: 'c2-u2-q104-sol',
    options: [
      { letter: 'A', label: 'D-Ribofuranose (5-membered hemiacetal via C4—OH → C1, with C2 & C3 —OH both DOWN)', sublabel: 'RNA sugar ring' },
      { letter: 'B', label: '6-Membered ribopyranose with C6—CH₂OH', sublabel: 'Ribose only has 5 carbons!' },
      { letter: 'C', label: 'D-Ribofuranose with C2—OH UP and C3—OH DOWN', sublabel: 'That is arabinofuranose' },
      { letter: 'D', label: 'Linear ketopentose via Lobry de Bruyn shift', sublabel: 'Requires base, not acid' },
    ],
    correctLetters: ['A'],
    hint: 'Since D-ribose has 5 carbons, C4—OH attacks C1=O to make a 5-membered ring leaving C5 (—CH₂OH) outside the ring.',
    verdict:
      'C4—OH attacks C1=O to form the 5-membered hemiacetal D-ribofuranose, placing both C2—OH and C3—OH DOWN (right in Fischer) and C5—CH₂OH UP at C4.',
    solutionSteps: [
      'In D-ribose (HOCH₂—CH(OH)—CH(OH)—CH(OH)—CHO), the C4—OH attacks C1 to build a 5-membered furanose ring.',
      'Since all chiral —OHs (C2, C3, C4) sit on the right in D-ribose Fischer projection, C2—OH and C3—OH both point DOWN in Haworth.',
      'C5—CH₂OH projects UP at C4, and C1* bears the anomeric —OH (α down / β up).',
    ],
    trapNote:
      'In D-ribose furanose, there is only 1 exocyclic CH₂OH (at C4) and NO second CH₂OH at C1—unlike D-fructofuranose!',
  },
  {
    id: 'c2-q105-select-reduce-ketone',
    pdfNumber: 'Q105',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Selective Ketone Deoxygenation While Preserving —CHO',
    prompt:
      'Which reagent sequence converts 3-oxocyclohexanecarbaldehyde cleanly into cyclohexanecarbaldehyde (reducing the ketone C=O to CH₂ while keeping —CHO intact)?',
    promptVisualKey: 'c2-u2-q105-prompt',
    solutionVisualKey: 'c2-u2-q105-sol',
    options: [
      { letter: 'A', label: '(1) Zn(Hg)/conc. HCl directly', sublabel: 'Reduces BOTH C=O and —CHO' },
      { letter: 'B', label: '(1) Ethylene glycol / PTSA; (2) N₂H₄ then NaOH, Δ; (3) H₃O⁺', sublabel: 'Protect —CHO → base-stable acetal → reduce ketone → unmask' },
      { letter: 'C', label: '(1) LiAlH₄; (2) PCC', sublabel: 'Oxidizes both back or over-reduces to diol' },
      { letter: 'D', label: '(1) Ethylene glycol / PTSA; (2) Zn(Hg)/HCl; (3) NaOH', sublabel: 'Strong aqueous HCl destroys the acetal mask!' },
    ],
    correctLetters: ['B'],
    hint: 'Choose a deoxygenation method that uses BASE (under which cyclic acetals are completely stable!), NOT strong aqueous HCl.',
    verdict:
      'Sequence B protects the more reactive —CHO with ethylene glycol/PTSA, uses base-stable Wolff–Kishner reduction (N₂H₄ / NaOH, Δ) to reduce the ketone to —CH₂—, and deprotects with H₃O⁺.',
    solutionSteps: [
      'Step (1): 1 equiv ethylene glycol / PTSA converts the more electrophilic —CHO selectively into a cyclic 1,3-dioxolane.',
      'Step (2): Because acetals survive strong base, Wolff–Kishner conditions (N₂H₄, then NaOH/Δ) strip ONLY the exposed ketone C=O to CH₂.',
      'Step (3): Aqueous H₃O⁺ hydrolyzes the 1,3-dioxolane mask, restoring —CHO cleanly.',
    ],
    trapNote:
      'Never pair acetal protection with Clemmensen (Zn(Hg)/conc. HCl)! Concentrated aqueous acid immediately hydrolyzes the acetal mask so BOTH groups get reduced.',
  },
  {
    id: 'c2-q106-keto-ester-grignard',
    pdfNumber: 'Q106',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Selective Grignard Attack on Ester Over Ketone',
    prompt:
      'How do you convert ethyl 4-oxocyclohexanecarboxylate into 4-(2-hydroxypropan-2-yl)cyclohexan-1-one (adding 2 Me groups to —COOR while leaving C1=O intact)?',
    promptVisualKey: 'c2-u2-q106-prompt',
    solutionVisualKey: 'c2-u2-q106-sol',
    options: [
      { letter: 'A', label: '(1) Excess CH₃MgBr; (2) H₃O⁺ directly', sublabel: 'Ketone reacts faster than ester!' },
      { letter: 'B', label: '(1) LiAlH₄; (2) CH₃I', sublabel: 'Reduces both without methyl Grignard C—C' },
      { letter: 'C', label: '(1) Ethylene glycol / TsOH; (2) Excess CH₃MgBr; (3) H₃O⁺', sublabel: 'Mask ketone as ketal → Grignard attacks ester → unmask' },
      { letter: 'D', label: '(1) NaBH₄; (2) CH₃MgBr', sublabel: 'NaBH₄ destroys the ketone instead of protecting it' },
    ],
    correctLetters: ['C'],
    hint: 'A ketone is much more reactive than an ester toward BOTH ethylene glycol/TsOH AND CH₃MgBr—so protect the ketone first!',
    verdict:
      'Ethylene glycol / TsOH selectively converts the ketone into a base-stable cyclic ketal (leaving —COOR untouched), allowing excess CH₃MgBr to turn —COOR into —C(OH)Me₂ before H₃O⁺ restores C1=O.',
    solutionSteps: [
      'Step (1): Ethylene glycol / TsOH reacts selectively with the more electrophilic ketone C=O, leaving the ester —COOR untouched.',
      'Step (2): The cyclic ketal resists nucleophilic attack by CH₃MgBr, which reacts twice with —COOR to build the tertiary alkoxide —C(OMgBr)Me₂.',
      'Step (3): Acidic workup H₃O⁺ protonates the tertiary alcohol and deprotects the C1 ketone simultaneously.',
    ],
    trapNote:
      'Directly adding 1–2 equiv of CH₃MgBr without protection hits the ketone first—ketones are always more reactive than esters toward Grignards.',
  },
  {
    id: 'c2-q107-keto-aldehyde-reverse-mask',
    pdfNumber: 'Q107',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Converting —CHO to —C(OH)Me₂ While Preserving a Ring Ketone',
    prompt:
      'Identify the 5-step sequence that transforms 4-oxocyclohexanecarbaldehyde (ketone + —CHO) into 4-(2-hydroxypropan-2-yl)cyclohexan-1-one.',
    promptVisualKey: 'c2-u2-q107-prompt',
    solutionVisualKey: 'c2-u2-q107-sol',
    options: [
      { letter: 'A', label: '(1) (CH₂OH)₂/H⁺; (2) CH₃MgBr; (3) H₃O⁺', sublabel: 'Protects —CHO instead, converting the ketone!' },
      { letter: 'B', label: '(1) Ag(NH₃)₂⁺; (2) ROH/H⁺; (3) (CH₂OH)₂/H⁺; (4) Excess CH₃MgBr; (5) H₃O⁺', sublabel: 'Oxidize —CHO → ester → mask ketone → Grignard → unmask' },
      { letter: 'C', label: '(1) NaBH₄; (2) PCC; (3) CH₃MgBr', sublabel: 'Destroys selectivity' },
      { letter: 'D', label: '(1) KMnO₄/Δ; (2) SOCl₂; (3) CH₃MgBr', sublabel: 'Harsh KMnO₄ cleaves ring / oxidizes too harshly' },
    ],
    correctLetters: ['B'],
    hint: 'Since —CHO reacts faster than a ketone with both ethylene glycol and CH₃MgBr, convert —CHO first into a LESS reactive —COOR group!',
    verdict:
      'Mild Tollens’ oxidation (Ag(NH₃)₂⁺) + esterification (ROH/H⁺) turns —CHO into —COOR so ethylene glycol can shield the ketone, letting excess CH₃MgBr transform the ester before H₃O⁺ unmasks C1=O.',
    solutionSteps: [
      'Steps (1–2): Tollens’ reagent selectively oxidizes —CHO to —COOH (leaving the ketone intact), and ROH/H⁺ converts it to ester —COOR.',
      'Step (3): Now the ketone is the MORE reactive group and locks selectively with (CH₂OH)₂ / H⁺ into a cyclic ketal.',
      'Steps (4–5): Excess CH₃MgBr converts —COOR into —C(OH)Me₂ (2° Grignard addition), and H₃O⁺ hydrolyzes the ketal back to the ketone.',
    ],
    trapNote:
      'Compare Q106 and Q107 side-by-side: Q107 starts with an aldehyde (—CHO), so you MUST add Steps 1–2 (Tollens + esterify) to turn it into Q106’s starting keto-ester!',
  },
  {
    id: 'c2-q108-keto-ester-lah',
    pdfNumber: 'Q108',
    topic: 'c2-protection-sugars',
    mode: 'single',
    title: 'Selective Ester Reduction to —CH₂OH Over a Ring Ketone',
    prompt:
      'Which 3-step sequence converts ethyl 4-oxocyclohexanecarboxylate into 4-(hydroxymethyl)cyclohexan-1-one (reducing only the ester —COOR to —CH₂OH)?',
    promptVisualKey: 'c2-u2-q108-prompt',
    solutionVisualKey: 'c2-u2-q108-sol',
    options: [
      { letter: 'A', label: '(1) NaBH₄ directly in ethanol', sublabel: 'NaBH₄ reduces ONLY the ketone, leaving ester untouched!' },
      { letter: 'B', label: '(1) LiAlH₄ directly; (2) H₃O⁺', sublabel: 'Reduces BOTH ketone and ester to diol' },
      { letter: 'C', label: '(1) Ethylene glycol / dry HCl; (2) LiAlH₄; (3) H₃O⁺', sublabel: 'Ketal protects ketone against strong hydride LiAlH₄' },
      { letter: 'D', label: '(1) (CH₂OH)₂ / dry HCl; (2) NaBH₄; (3) H₃O⁺', sublabel: 'NaBH₄ cannot reduce an ester!' },
    ],
    correctLetters: ['C'],
    hint: 'A ketal resists basic hydride LiAlH₄, while NaBH₄ is too weak to reduce an ester.',
    verdict:
      'Protect the ketone with ethylene glycol / dry HCl, reduce the remaining ester with strong LiAlH₄ (which ignores the ketal), and hydrolyze the ketal with H₃O⁺ to recover C1=O.',
    solutionSteps: [
      'Step (1): Ethylene glycol / dry HCl selectively masks the ketone as a 5-membered cyclic ketal, leaving —COOR exposed.',
      'Step (2): Strong hydride donor LiAlH₄ cleanly reduces —COOR → —CH₂OH while leaving the basic/hydride-stable cyclic ketal completely untouched.',
      'Step (3): Aqueous acid H₃O⁺ unmasks the cyclic ketal back to the ketone.',
    ],
    trapNote:
      'Watch both hydride traps: (1) unmasked NaBH₄ does the exact OPPOSITE (reduces ketone, skips ester); (2) masked NaBH₄ does nothing at all because NaBH₄ cannot reduce esters!',
  },

  // ── LESSON 2.6: Carbonyl Hydration (H₂O), Umpolung & Mozingo (Q109–Q118, 10 Qs)
  {
    id: 'c2-q109-hcho-hydration',
    pdfNumber: 'Q109',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Formaldehyde + H₂O / H⁺ (Methanediol Equilibrium)',
    prompt:
      'Formaldehyde (HCHO) dissolves in aqueous acid (H₂O / H⁺). Which gem-diol species dominates strongly at equilibrium (>99%)?',
    promptVisualKey: 'c2-u2-q109-prompt',
    solutionVisualKey: 'c2-u2-q109-sol',
    options: [
      { letter: 'A', label: 'CH₂(OH)₂ (Methanediol, Keq ≈ 2 × 10³)', sublabel: 'Strongly hydrated gem-diol' },
      { letter: 'B', label: 'CH₃—OH + CO₂', sublabel: 'Cannizzaro requires strong base' },
      { letter: 'C', label: 'HO—CH₂—O—CH₂—OH only in zero yield of monomer', sublabel: 'Monomer hydrate dominates dilute aq.' },
      { letter: 'D', label: 'Unreacted HCHO (>99% free carbonyl)', sublabel: 'True for acetone, not HCHO' },
    ],
    correctLetters: ['A'],
    hint: 'With zero +I alkyl groups and virtually zero steric repulsion, formaldehyde’s carbonyl carbon strongly favors sp³ hydration.',
    verdict:
      'Formaldehyde hydrates almost completely (>99.9%) in water to give methanediol, CH₂(OH)₂, because it has two tiny H atoms and maximum carbonyl δ⁺.',
    solutionSteps: [
      'Water adds reversibly across C=O under acid or base catalysis to produce a geminal diol.',
      'Formaldehyde carries no +I alkyl donors and minimal steric clash between two —OH groups on —CH₂—.',
      'Hence equilibrium lies heavily toward CH₂(OH)₂ (formalin is largely aqueous methanediol).',
    ],
    trapNote:
      'Formaldehyde (>99% hydrate) vs acetaldehyde (~58% hydrate) vs acetone (<0.2% hydrate) tracks the exact same steric & electronic order as other nucleophilic additions!',
  },
  {
    id: 'c2-q110-acetaldehyde-hydration',
    pdfNumber: 'Q110',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Acetaldehyde + H₂O / H⁺ (Ethane-1,1-diol)',
    prompt:
      'Acetaldehyde (CH₃CHO) undergoes hydration in H₂O / H⁺. What gem-diol forms, and how does its hydration extent compare to HCHO and acetone?',
    promptVisualKey: 'c2-u2-q110-prompt',
    solutionVisualKey: 'c2-u2-q110-sol',
    options: [
      { letter: 'A', label: 'CH₃—CH(OH)₂; more hydrated than HCHO', sublabel: '+I methyl raises Keq' },
      { letter: 'B', label: 'CH₃—CH(OH)₂; less hydrated than HCHO (109) but far more hydrated than acetone', sublabel: 'Intermediate Keq ≈ 1.4' },
      { letter: 'C', label: 'HO—CH₂—CH₂—OH (vicinal ethane-1,2-diol)', sublabel: 'Hydration adds to SAME carbon' },
      { letter: 'D', label: 'CH₃—CH₂—OH', sublabel: 'Requires hydride reduction' },
    ],
    correctLetters: ['B'],
    hint: 'A gem-diol places both —OH groups on the SAME former carbonyl carbon, and one +I methyl lowers Keq below HCHO.',
    verdict:
      'Acetaldehyde adds H₂O across C=O to form gem-diol CH₃—CH(OH)₂, sitting cleanly between HCHO (higher Keq) and acetone (much lower Keq).',
    solutionSteps: [
      'Acid-catalyzed water addition places both —OH groups on C1 to form ethane-1,1-diol, CH₃—CH(OH)₂.',
      'Replacing H (in HCHO) with one +I/steric methyl group lowers Keq from ~2000 to ~1.4 (~58% hydrate).',
      'Replacing the second H (in acetone) drops Keq to ~10⁻³.',
    ],
    trapNote:
      'Make sure both —OH groups go onto C1 (gem-diol), never C1 and C2 (vicinal ethylene glycol)!',
  },
  {
    id: 'c2-q111-cyclopropanone-hydration',
    pdfNumber: 'Q111',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Cyclopropanone + H₂O / H⁺ (Angle-Strain Relief)',
    prompt:
      'Cyclopropanone reacts rapidly and almost completely with H₂O / H⁺ to give cyclopropane-1,1-diol. What is the primary thermodynamic driving force?',
    promptVisualKey: 'c2-u2-q111-prompt',
    solutionVisualKey: 'c2-u2-q111-sol',
    options: [
      { letter: 'A', label: 'Aromatic stabilization of the cyclopropane-1,1-diol', sublabel: 'No conjugated 2π loop' },
      { letter: 'B', label: 'Converting C1 from sp² (120° ideal vs 60° ring) to sp³ (109.5°) relieves severe angle strain', sublabel: 'Hybridization change cuts Baeyer strain' },
      { letter: 'C', label: 'Intramolecular hydrogen bonding between the two geminal —OH groups', sublabel: 'Geometry prevents strong 3-center H-bond' },
      { letter: 'D', label: 'Release of propene gas', sublabel: 'No ring cleavage here' },
    ],
    correctLetters: ['B'],
    hint: 'Compare the ideal bond angle of an sp² carbonyl (120°) vs an sp³ carbon (109.5°) inside a 60° equilateral triangle.',
    verdict:
      'Hydrating cyclopropanone to cyclopropane-1,1-diol converts C1 from sp² (120° ideal angle) to sp³ (109.5° ideal angle), dramatically reducing the internal angle mismatch inside the 60° ring.',
    solutionSteps: [
      'A cyclopropanone carbonyl carbon is sp² hybridized (prefers 120°) squeezed into a 60° three-membered ring (60° angle deviation!).',
      'Adding H₂O converts C1 into sp³ cyclopropane-1,1-diol (prefers 109.5°), decreasing the angle deviation by >10°.',
      'This large angle-strain relief locks cyclopropanone in water almost completely as its gem-diol hydrate.',
    ],
    trapNote:
      'Notice the sharp contrast: ketones normally stay <1% hydrated, yet cyclopropanone hydrates strongly due to angle-strain relief!',
  },
  {
    id: 'c2-q112-chloral-hydrate',
    pdfNumber: 'Q112',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Chloral (Cl₃C—CHO) → Exceptionally Stable Chloral Hydrate',
    prompt:
      'Chloral (trichloroacetaldehyde, Cl₃C—CHO) reacts with H₂O / H⁺ to form isolable crystalline chloral hydrate, Cl₃C—CH(OH)₂. Which TWO factors explain its extraordinary stability?',
    promptVisualKey: 'c2-u2-q112-prompt',
    solutionVisualKey: 'c2-u2-q112-sol',
    options: [
      { letter: 'A', label: 'Strong −I effect of CCl₃ destabilizing C=O + twin intramolecular O—H···Cl H-bonds', sublabel: 'Electronic pull + 5-ring H-bond chelation' },
      { letter: 'B', label: '+R donation from chlorine into the carbonyl oxygen', sublabel: 'Cl₃C has sp³ C, zero +R to CHO' },
      { letter: 'C', label: 'Hyperconjugation from three C—Cl σ bonds', sublabel: 'Destabilizes carbonyl instead' },
      { letter: 'D', label: 'Formation of a covalent four-membered oxetane with Cl', sublabel: 'H-bonds, not covalent C—O—Cl bonds' },
    ],
    correctLetters: ['A'],
    hint: 'Examine both the strong dipole repulsion in Cl₃Cδ⁺—Cδ⁺(=O)H and the two dashed O—H···Cl interactions in the 5-membered loops.',
    verdict:
      'Chloral hydrate is isolated cleanly because (1) strong −I withdrawal of —CCl₃ destabilizes the adjacent δ⁺ carbonyl carbon and (2) two intramolecular O—H···Cl hydrogen bonds lock the gem-diol.',
    solutionSteps: [
      'In Cl₃C—CHO, three electronegative Cl atoms pull electron density away (−I), putting adjacent positive character next to C1=O (dipole destabilization).',
      'Hydration eliminates that C=O dipole and places two —OH groups on C1.',
      'Each —OH hydrogen forms an intramolecular 5-membered H-bond to a Cl atom (O—H···Cl), stabilizing the isolable crystal.',
    ],
    trapNote:
      'Most gem-diols lose water spontaneously upon isolation—chloral hydrate is one of the rare bottles of a stable solid gem-diol!',
  },
  {
    id: 'c2-q113-ninhydrin-pqr',
    pdfNumber: 'Q113',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Indane-1,2,3-trione Hydration to Ninhydrin (Site P, Q, or R)',
    prompt:
      'Indane-1,2,3-trione has three carbonyl groups labeled P (C1=O), Q (central C2=O), and R (C3=O). At which site does H₂O / H⁺ add to form stable Ninhydrin?',
    promptVisualKey: 'c2-u2-q113-prompt',
    solutionVisualKey: 'c2-u2-q113-sol',
    options: [
      { letter: 'A', label: 'Site P (C1=O conjugated with the benzene ring)', sublabel: 'Breaks aryl conjugation unnecessarily' },
      { letter: 'B', label: 'Site Q (central C2=O, flanked by two −I carbonyls + two O—H···O=C H-bonds)', sublabel: 'Forms Ninhydrin cleanly' },
      { letter: 'C', label: 'Equal hydration at all three P, Q, R to a hexa-ol', sublabel: 'Only C2 hydrates' },
      { letter: 'D', label: 'No reaction at any carbonyl', sublabel: 'All three destabilized' },
    ],
    correctLetters: ['B'],
    hint: 'Which single carbonyl sits between TWO adjacent −I C=O groups without enjoying resonance stabilization from the benzene ring?',
    verdict:
      'Water adds strictly at central site Q (C2) to produce Ninhydrin: C2 lacks benzene resonance, suffers maximal dipole-dipole repulsion from P and R, and gains two intramolecular O—H···O=C1/C3 H-bonds.',
    solutionSteps: [
      'Carbonyls P (C1) and R (C3) are directly conjugated with the benzene π-system and therefore stabilized.',
      'Central carbonyl Q (C2) enjoys zero aryl resonance while sandwiched between two strongly −I carbonyls (P and R), maximizing δ⁺ and vicinal dipole repulsion.',
      'Hydrating Q removes the central dipole clash and forms two stabilizing 5-membered intramolecular O—H···O=C hydrogen bonds (Ninhydrin).',
    ],
    trapNote:
      'Note that both outer carbonyls P and R stay intact as C=O to accept those two stabilizing H-bonds!',
  },
  {
    id: 'c2-q114-umpolung-acetaldehyde',
    pdfNumber: 'Q114',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Corey–Seebach Thioacetal Umpolung of Acetaldehyde',
    prompt:
      'Acetaldehyde undergoes (1) (CH₂SH)₂ / dry HCl, (2) NaNH₂ or BuLi, (3) CH₃—I, and (4) HgCl₂ / H₂O. Identify the final carbonyl product.',
    promptVisualKey: 'c2-u2-q114-prompt',
    solutionVisualKey: 'c2-u2-q114-sol',
    options: [
      { letter: 'A', label: 'Acetone (CH₃—CO—CH₃)', sublabel: 'Acyl anion CH₃C⁻O equivalent methylated' },
      { letter: 'B', label: 'Ethane (CH₃—CH₃)', sublabel: 'Mozingo H₂/Ni product' },
      { letter: 'C', label: 'Propanal (CH₃CH₂—CHO)', sublabel: 'Aldehyde β-alkylation confusion' },
      { letter: 'D', label: 'Isopropanol', sublabel: 'Grignard reduction product' },
    ],
    correctLetters: ['A'],
    hint: 'Step (2) removes the aldehyde C1—H proton from the cyclic dithiolane to form an acyl anion equivalent that attacks CH₃—I.',
    verdict:
      'Converting CH₃CHO into its cyclic thioacetal acidifies C1—H; base (NaNH₂/BuLi) + CH₃I swaps that H for —CH₃, and HgCl₂ / H₂O unmasks the ketone to deliver acetone.',
    solutionSteps: [
      'Step (1): Acetaldehyde condenses with (CH₂SH)₂ / dry HCl to form 2-methyl-1,3-dithiolane.',
      'Step (2): Strong base (NaNH₂ or n-BuLi) removes the C2 methine proton stabilized by the two adjacent sulfur atoms (umpolung: acyl anion equivalent).',
      'Steps (3–4): SN2 methylation with CH₃—I builds 2,2-dimethyl-1,3-dithiolane, and thiophilic HgCl₂ / H₂O hydrolyzes it to acetone.',
    ],
    trapNote:
      'Do NOT confuse alkylation at the carbonyl carbon (giving acetone) with aldol α-alkylation (which would give propanal)!',
  },
  {
    id: 'c2-q115-umpolung-formaldehyde-double',
    pdfNumber: 'Q115',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Double Umpolung Alkylation of Formaldehyde → Ketone',
    prompt:
      'Formaldehyde (HCHO) runs through steps (1) (CH₂SH)₂/dry HCl, (2) NaNH₂/BuLi, (3) CH₃—I, then repeats (2) NaNH₂/BuLi, (3) CH₃—I, followed by (4) HgCl₂ / H₂O. Identify the final product.',
    promptVisualKey: 'c2-u2-q115-prompt',
    solutionVisualKey: 'c2-u2-q115-sol',
    options: [
      { letter: 'A', label: 'Acetaldehyde (CH₃CHO)', sublabel: 'Single methylation only' },
      { letter: 'B', label: 'Acetone (CH₃—CO—CH₃)', sublabel: 'Two sequential C1 methylations before HgCl₂ unmasking' },
      { letter: 'C', label: 'Methane (CH₄)', sublabel: 'Desulfurization' },
      { letter: 'D', label: 'tert-Butanol', sublabel: 'Three additions' },
    ],
    correctLetters: ['B'],
    hint: 'Since HCHO starts with TWO acidic hydrogens on its dithiolane carbon, two cycles of (base + CH₃I) install two methyl groups before hydrolysis.',
    verdict:
      'Running two sequential (NaNH₂/BuLi + CH₃I) alkylation cycles on formaldehyde’s 1,3-dithiolane installs two —CH₃ groups onto the former HCHO carbon, unmasking with HgCl₂ / H₂O to acetone.',
    solutionSteps: [
      'First cycle (1, 2, 3): HCHO → 1,3-dithiolane → mono-deprotonation + CH₃I yields 2-methyl-1,3-dithiolane (the exact intermediate of Q114).',
      'Second cycle (2, 3): A second deprotonation + CH₃I replaces the remaining C—H hydrogen with a second methyl → 2,2-dimethyl-1,3-dithiolane.',
      'Step (4): HgCl₂ / H₂O hydrolyzes the bis-methylated thioketal back to acetone (CH₃—CO—CH₃).',
    ],
    trapNote:
      'Notice the progression from Q114 to Q115: formaldehyde acts as a C1 synthon that can be alkylated TWICE into any symmetric or unsymmetric ketone R¹—CO—R².',
  },
  {
    id: 'c2-q116-cyclohexanone-mozingo-simple',
    pdfNumber: 'Q116',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Cyclohexanone → (1) (CH₂SH)₂/HCl, (2) H₂ / Raney Ni',
    prompt:
      'Cyclohexanone undergoes (1) (CH₂SH)₂ / dry HCl and (2) H₂ / Raney Ni (Mozingo reduction). What is the final hydrocarbon?',
    promptVisualKey: 'c2-u2-q116-prompt',
    solutionVisualKey: 'c2-u2-q116-sol',
    options: [
      { letter: 'A', label: 'Cyclohexane', sublabel: 'Complete neutral deoxygenation C=O → CH₂' },
      { letter: 'B', label: 'Cyclohexene', sublabel: 'Incomplete elimination' },
      { letter: 'C', label: 'Cyclohexanol', sublabel: 'Partial NaBH₄ reduction' },
      { letter: 'D', label: 'Benzene', sublabel: 'Aromatization' },
    ],
    correctLetters: ['A'],
    hint: 'Mozingo reduction replaces the carbonyl oxygen with two hydrogens cleanly via the cyclic thioketal.',
    verdict:
      'Cyclic thioketal formation followed by H₂ / Raney Ni hydrogenolysis removes sulfur completely under neutral conditions to afford cyclohexane.',
    solutionSteps: [
      'Step (1): (CH₂SH)₂ / dry HCl locks cyclohexanone into its 5-membered cyclic thioketal.',
      'Step (2): H₂ / Raney Ni cleaves both C—S bonds reductively, installing two C—H bonds at C1.',
      'Product: Cyclohexane (no harsh acid or hot base needed!).',
    ],
    trapNote:
      'Mozingo is the neutral complement to Clemmensen (strong acid) and Wolff–Kishner (strong base) whenever acid- or base-sensitive groups exist.',
  },
  {
    id: 'c2-q117-acetophenone-mozingo',
    pdfNumber: 'Q117',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Acetophenone → Mozingo Reduction',
    prompt:
      'Acetophenone (Ph—CO—CH₃) is treated with (1) (CH₂SH)₂ / dry HCl and (2) H₂ / Raney Ni. Identify the product.',
    promptVisualKey: 'c2-u2-q117-prompt',
    solutionVisualKey: 'c2-u2-q117-sol',
    options: [
      { letter: 'A', label: '1-Phenylethanol', sublabel: 'Simple ketone reduction' },
      { letter: 'B', label: 'Styrene (Ph—CH=CH₂)', sublabel: 'Dehydration alkene' },
      { letter: 'C', label: 'Ethylbenzene (Ph—CH₂—CH₃)', sublabel: 'Mozingo converts C=O → CH₂' },
      { letter: 'D', label: 'Ethylcyclohexane', sublabel: 'Over-reduction of benzene ring' },
    ],
    correctLetters: ['C'],
    hint: 'H₂ / Raney Ni hydrogenolyzes the benzylic C—S bonds of the thioketal selectively without hydrogenating the aromatic benzene ring under standard Mozingo conditions.',
    verdict:
      'Acetophenone forms its cyclic thioketal and undergoes selective C—S hydrogenolysis with H₂ / Raney Ni to yield ethylbenzene, Ph—CH₂—CH₃.',
    solutionSteps: [
      'Step (1): Ph—CO—CH₃ condenses with (CH₂SH)₂ / dry HCl to give 2-methyl-2-phenyl-1,3-dithiolane.',
      'Step (2): Mild H₂ / Raney Ni cleaves the C—S bonds selectively into —CH₂— while preserving benzene aromaticity.',
      'Product: Ethylbenzene (Ph—CH₂—CH₃).',
    ],
    trapNote:
      'Wait before hydrogenating the phenyl ring: standard Mozingo H₂ / Raney Ni stops selectively at C—S bond cleavage to leave the aromatic ring intact!',
  },
  {
    id: 'c2-q118-benzophenone-mozingo',
    pdfNumber: 'Q118',
    topic: 'c2-hydration-thioacetals',
    mode: 'single',
    title: 'Benzophenone → Mozingo Reduction',
    prompt:
      'Benzophenone (Ph—CO—Ph) reacts with (1) (CH₂SH)₂ / dry HCl followed by (2) H₂ / Raney Ni. What product is obtained?',
    promptVisualKey: 'c2-u2-q118-prompt',
    solutionVisualKey: 'c2-u2-q118-sol',
    options: [
      { letter: 'A', label: 'Diphenylmethanol (Ph₂CHOH)', sublabel: 'Alcohol intermediate' },
      { letter: 'B', label: 'Biphenyl (Ph—Ph)', sublabel: 'Decarbonylation' },
      { letter: 'C', label: 'Dicyclohexylmethane', sublabel: 'Ring hydrogenation' },
      { letter: 'D', label: 'Diphenylmethane (Ph—CH₂—Ph)', sublabel: 'Net Ph₂C=O → Ph₂CH₂ deoxygenation' },
    ],
    correctLetters: ['D'],
    hint: 'Mozingo deoxygenation strips the carbonyl =O off benzophenone and replaces it with two H atoms.',
    verdict:
      'Benzophenone converts via its diphenyl dithiolane thioketal and H₂ / Raney Ni Mozingo reduction directly into diphenylmethane, Ph—CH₂—Ph.',
    solutionSteps: [
      'Step (1): Benzophenone condenses with ethane-1,2-dithiol / dry HCl to form 2,2-diphenyl-1,3-dithiolane.',
      'Step (2): Mild H₂ / Raney Ni cleaves both C—S bonds to give the methylene bridge —CH₂—.',
      'Product: Diphenylmethane (Ph—CH₂—Ph), leaving both benzene rings intact.',
    ],
    trapNote:
      'Check carbon count: two Ph rings + one central C stay connected as Ph—CH₂—Ph (do not drop the central CH₂ to write biphenyl!).',
  },
];
