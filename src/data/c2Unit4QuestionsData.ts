import type { McqQuestion } from './mcqQuestionsData';

/**
 * Chapter 2 · Unit 4 (Part 1): Aldol Condensation, Cross/Intramolecular Aldol & Haloform
 * (Q144–Q212 = 69 problems)
 * Transcribed and chemically verified from Combined.pdf pp. 119–125:
 *  - Lesson 4.1 (`c2-self-aldol`): Q144–Q159 [16 problems]
 *  - Lesson 4.2 (`c2-intra-cross-aldol`): Q160–Q183 [24 problems]
 *  - Lesson 4.3 (`c2-haloform`): Q184–Q212 [29 problems]
 */
export const C2_U4_QUESTIONS: readonly McqQuestion[] = [
  // ── LESSON 4.1: Self Aldol Condensation & Retro-Aldol (16 Qs) ───────────────
  {
    id: 'c2-q144-acetone-self-aldol',
    pdfNumber: 'Q144',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Acetone Self-Aldol → Mesityl Oxide',
    prompt:
      'Propanone (acetone) is heated with aqueous Ba(OH)₂. What is the major α,β-unsaturated product formed after dehydration?',
    promptVisualKey: 'c2-u4-q144-prompt',
    solutionVisualKey: 'c2-u4-q144-sol',
    options: [
      {
        letter: 'A',
        label: '4-Methylpent-3-en-2-one (Mesityl oxide): (CH₃)₂C=CH—CO—CH₃',
        sublabel: 'Via diacetone alcohol (4-hydroxy-4-methylpentan-2-one)',
      },
      {
        letter: 'B',
        label: '2-Methylpent-1-en-3-one: CH₂=C(CH₃)—CO—CH₂CH₃',
        sublabel: 'Non-conjugated structural isomer',
      },
      {
        letter: 'C',
        label: '2,6-Dimethylhepta-2,5-dien-4-one (Phorone)',
        sublabel: 'Trimeric acid-catalyzed product',
      },
      {
        letter: 'D',
        label: 'Sodium acetate (CH₃COONa) + CH₄',
        sublabel: 'Haloform-type C—C cleavage',
      },
    ],
    correctLetters: ['A'],
    hint: 'One acetone enolate (⁻CH₂COCH₃) attacks a second acetone carbonyl to form 4-hydroxy-4-methylpentan-2-one, then Δ eliminates H₂O toward the conjugated double bond.',
    verdict:
      'Base-catalyzed self-aldol condensation of acetone followed by heating yields mesityl oxide, (CH₃)₂C=CH—CO—CH₃.',
    solutionSteps: [
      'Ba(OH)₂ removes an α-proton from acetone to generate the enolate ⁻CH₂—CO—CH₃.',
      'Nucleophilic attack on a second acetone molecule yields the β-hydroxy ketone CH₃—CO—CH₂—C(OH)(CH₃)₂.',
      'E1cB dehydration upon heating forms the conjugated enone (CH₃)₂C=CH—CO—CH₃ (mesityl oxide).',
    ],
    trapNote:
      'Do not pick phorone here—dilute Ba(OH)₂, Δ stops predominantly at the dimeric mesityl oxide, whereas dry HCl gas pushes acetone all the way to phorone.',
  },
  {
    id: 'c2-q145-propanal-self-aldol',
    pdfNumber: 'Q145',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Propanal Self-Aldol Condensation',
    prompt:
      'Propanal (CH₃CH₂CHO) undergoes self-aldol condensation with Ba(OH)₂ and Δ. Which α,β-unsaturated aldehyde is obtained?',
    promptVisualKey: 'c2-u4-q145-prompt',
    solutionVisualKey: 'c2-u4-q145-sol',
    options: [
      {
        letter: 'A',
        label: '2-Methylpent-2-enal: CH₃CH₂—CH=C(CH₃)—CHO',
        sublabel: 'C2 enolate attacks second propanal carbonyl',
      },
      {
        letter: 'B',
        label: 'Hex-2-enal: CH₃CH₂CH₂—CH=CH—CHO',
        sublabel: 'Linear tail-to-head coupling',
      },
      {
        letter: 'C',
        label: 'Pent-2-enal: CH₃CH₂—CH=CH—CHO',
        sublabel: 'Loses a methyl carbon',
      },
      {
        letter: 'D',
        label: 'Propanoic acid + propan-1-ol',
        sublabel: 'Cannizzaro disproportionation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Enolization happens strictly at the α-CH₂ adjacent to —CHO, leaving the —CH₃ as an α-branch on C2!',
    verdict:
      'Propanal enolizes at its α-CH₂ (leaving the terminal methyl as a branch) to give 2-methylpent-2-enal.',
    solutionSteps: [
      'Deprotonation occurs at C2 (α-CH₂) of propanal to give CH₃—CH⁻—CHO.',
      'Attack on a second propanal yields 3-hydroxy-2-methylpentanal.',
      'Heating eliminates H₂O across C2—C3 to produce 2-methylpent-2-enal: CH₃CH₂—CH=C(CH₃)—CHO.',
    ],
    trapNote:
      'Never connect the terminal C3 methyl carbon of propanal to the carbonyl—only α-hydrogens on C2 are acidic enough to form an enolate.',
  },
  {
    id: 'c2-q146-phch2cho-self-aldol',
    pdfNumber: 'Q146',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Phenylacetaldehyde Self-Aldol Condensation',
    prompt:
      'Phenylacetaldehyde (PhCH₂CHO) is treated with Ba(OH)₂ and heated. Identify the major condensation product.',
    promptVisualKey: 'c2-u4-q146-prompt',
    solutionVisualKey: 'c2-u4-q146-sol',
    options: [
      {
        letter: 'A',
        label: '2,4-Diphenylbut-2-enal: PhCH₂—CH=C(Ph)—CHO',
        sublabel: 'Benzylic α-CH₂ attacks second PhCH₂CHO',
      },
      {
        letter: 'B',
        label: '1,4-Diphenylbut-2-enal: PhCH=CH—CH(Ph)—CHO',
        sublabel: 'Misplaced double bond position',
      },
      {
        letter: 'C',
        label: 'PhCH₂COONa + PhCH₂CH₂OH',
        sublabel: 'Cannizzaro reaction',
      },
      {
        letter: 'D',
        label: 'Cinnamaldehyde: Ph—CH=CH—CHO',
        sublabel: 'Wrong carbon count',
      },
    ],
    correctLetters: ['A'],
    hint: 'The benzylic α-CH₂ between Ph and CHO is doubly stabilized; bond it to the —CHO carbon of a second PhCH₂CHO and dehydrate.',
    verdict:
      'Deprotonation at the benzylic α-CH₂ of PhCH₂CHO leads cleanly to 2,4-diphenylbut-2-enal.',
    solutionSteps: [
      'Ph—CH⁻—CHO forms rapidly because the carbanion is stabilized by both the carbonyl and the phenyl ring.',
      'Attack on a second PhCH₂—CHO builds PhCH₂—CH(OH)—CH(Ph)—CHO.',
      'Dehydration yields the conjugated aldehyde PhCH₂—CH=C(Ph)—CHO.',
    ],
    trapNote:
      'PhCH₂CHO has two benzylic α-hydrogens, so it undergoes aldol condensation readily—do not confuse it with benzaldehyde (PhCHO), which lacks α-H.',
  },
  {
    id: 'c2-q147-acetophenone-self-aldol',
    pdfNumber: 'Q147',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Acetophenone Self-Aldol → Dypnone',
    prompt:
      'Acetophenone (Ph—CO—CH₃) is warmed with Ba(OH)₂. Which α,β-unsaturated ketone (dypnone) is formed?',
    promptVisualKey: 'c2-u4-q147-prompt',
    solutionVisualKey: 'c2-u4-q147-sol',
    options: [
      {
        letter: 'A',
        label: '1,3-Diphenylbut-2-en-1-one: Ph—CO—CH=C(CH₃)—Ph',
        sublabel: 'Conjugated enone bridging both benzene rings',
      },
      {
        letter: 'B',
        label: '1,3-Diphenylbut-3-en-1-one: Ph—CO—CH₂—C(=CH₂)—Ph',
        sublabel: 'Less stable unconjugated terminal alkene',
      },
      {
        letter: 'C',
        label: 'Chalcone: Ph—CO—CH=CH—Ph',
        sublabel: 'Cross-aldol product with PhCHO (wrong carbon count)',
      },
      {
        letter: 'D',
        label: '3-Phenylbut-2-enal: CH₃—C(Ph)=CH—CHO',
        sublabel: 'Aldehyde product instead of ketone',
      },
    ],
    correctLetters: ['A'],
    hint: 'Acetophenone has only one α-CH₃ group. Join Cα of one molecule to C=O of a second, then eliminate toward the α-carbon to keep C=C conjugated with Ph—CO.',
    verdict:
      'Self-aldol of acetophenone followed by dehydration yields dypnone: Ph—CO—CH=C(CH₃)—Ph.',
    solutionSteps: [
      'Enolization at the —CH₃ group gives Ph—CO—CH₂⁻.',
      'Addition to a second acetophenone molecule creates Ph—CO—CH₂—C(OH)(CH₃)—Ph.',
      'E1cB elimination removes the remaining α-proton and —OH to furnish Ph—CO—CH=C(CH₃)—Ph.',
    ],
    trapNote:
      'Do not confuse self-aldol of acetophenone (dypnone, 16 carbons) with cross-aldol of acetophenone + benzaldehyde (chalcone, 15 carbons).',
  },
  {
    id: 'c2-q148-butanone-self-aldol',
    pdfNumber: 'Q148',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Butan-2-one Regioselective Self-Aldol',
    prompt:
      'Butan-2-one (CH₃—CO—CH₂CH₃) reacts with Ba(OH)₂ under heating (Δ). Which enone is the major self-aldol product?',
    promptVisualKey: 'c2-u4-q148-prompt',
    solutionVisualKey: 'c2-u4-q148-sol',
    options: [
      {
        letter: 'A',
        label: '5-Methylhept-4-en-3-one: Et—CO—CH=C(Me)—Et',
        sublabel: 'Less hindered α-CH₃ enolate attacks',
      },
      {
        letter: 'B',
        label: '3,4-Dimethylhex-3-en-2-one: Me—CO—C(Me)=C(Me)—Et',
        sublabel: 'Hindered internal α-CH₂ enolate pathway',
      },
      {
        letter: 'C',
        label: 'Oct-4-en-3-one: Et—CO—CH=CH—CH₂Et',
        sublabel: 'Wrong connectivity',
      },
      {
        letter: 'D',
        label: 'No reaction occurs because butan-2-one is a ketone',
        sublabel: 'Ketones fail aldol',
      },
    ],
    correctLetters: ['A'],
    hint: 'Steric accessibility during nucleophilic attack on a hindered ketone favors the exposed α-CH₃ carbanion over the internal α-CH₂ carbanion.',
    verdict:
      'Butan-2-one condenses predominantly through its less hindered α-CH₃ group to form 5-methylhept-4-en-3-one.',
    solutionSteps: [
      'Butan-2-one offers two α-sites: primary —CH₃ (C1) and secondary —CH₂— (C3).',
      'Because C=O on a ketone is sterically crowded, nucleophilic addition favors the less hindered C1 enolate (⁻CH₂—CO—CH₂CH₃).',
      'Condensation and E1cB dehydration produce CH₃CH₂—CO—CH=C(CH₃)—CH₂CH₃.',
    ],
    trapNote:
      'Avoid the crowded internal C3 enolate here—basic aldol condensation on methyl alkyl ketones preferentially uses the exposed methyl α-carbon.',
  },
  {
    id: 'c2-q149-butanal-self-aldol',
    pdfNumber: 'Q149',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Butanal Self-Aldol Condensation',
    prompt:
      'Butanal (CH₃CH₂CH₂CHO) undergoes self-aldol condensation with Ba(OH)₂, Δ. Which product forms?',
    promptVisualKey: 'c2-u4-q149-prompt',
    solutionVisualKey: 'c2-u4-q149-sol',
    options: [
      {
        letter: 'A',
        label: '2-Ethylhex-2-enal: CH₃CH₂CH₂—CH=C(CH₂CH₃)—CHO',
        sublabel: 'C2 enolate places an ethyl branch at α-carbon',
      },
      {
        letter: 'B',
        label: 'Oct-2-enal: CH₃(CH₂)₄—CH=CH—CHO',
        sublabel: 'Unbranched coupling',
      },
      {
        letter: 'C',
        label: '2-Methylhept-2-enal',
        sublabel: 'Misplaced substituent on C2',
      },
      {
        letter: 'D',
        label: '4-Ethylhex-2-enal',
        sublabel: 'Branch placed at C4 instead of C2',
      },
    ],
    correctLetters: ['A'],
    hint: 'The carbon next to —CHO carries a —CH₂CH₃ (ethyl) tail. When that α-CH₂ bonds to a second butanal carbonyl, the ethyl chain ends up at C2.',
    verdict:
      'Self-aldol of butanal yields 2-ethylhex-2-enal.',
    solutionSteps: [
      'Enolization at C2 of butanal gives CH₃CH₂—CH⁻—CHO.',
      'Attack on a second butanal furnishes 2-ethyl-3-hydroxyhexanal.',
      'Dehydration across C2—C3 yields CH₃CH₂CH₂—CH=C(CH₂CH₃)—CHO (2-ethylhex-2-enal).',
    ],
    trapNote:
      'Any linear aldehyde R—CH₂—CHO always produces a 2-substituted α,β-unsaturated aldehyde carrying R on C2.',
  },
  {
    id: 'c2-q150-cyclohexanone-self-aldol',
    pdfNumber: 'Q150',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Cyclohexanone Self-Aldol Condensation',
    prompt:
      'Cyclohexanone is heated with Ba(OH)₂. Which dimeric α,β-unsaturated ketone is produced?',
    promptVisualKey: 'c2-u4-q150-prompt',
    solutionVisualKey: 'c2-u4-q150-sol',
    options: [
      {
        letter: 'A',
        label: '2-Cyclohexylidenecyclohexan-1-one (rings joined by exocyclic C=C)',
        sublabel: 'C2=C1′ double bond conjugated to C1=O',
        visualKey: 'c2-u4-q150-optA',
      },
      {
        letter: 'B',
        label: '3-Cyclohexylcyclohex-2-en-1-one (C=C inside ketone ring)',
        sublabel: 'Requires hydride shift/rearrangement',
        visualKey: 'c2-u4-q150-optB',
      },
      {
        letter: 'C',
        label: 'Bicyclohexyl-2,2′-dione (single C—C bond, no C=C)',
        sublabel: 'Lacks dehydration step',
        visualKey: 'c2-u4-q150-optC',
      },
      {
        letter: 'D',
        label: 'Cyclohexanol + sodium cyclohexanecarboxylate',
        sublabel: 'Cannizzaro disproportionation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Connect C2 (α-CH₂) of one cyclohexanone ring directly to the C1′=O carbon of the second ring, then eliminate H₂O across that newly formed inter-ring bond.',
    verdict:
      'Self-aldol condensation of cyclohexanone connects C2 of one ring to C1′ of the other via an exocyclic double bond: 2-cyclohexylidenecyclohexan-1-one.',
    solutionSteps: [
      'C2 of cyclohexanone forms a nucleophilic enolate.',
      'Attack on C1′=O of a second cyclohexanone produces a 2-(1-hydroxycyclohexyl)cyclohexanone intermediate.',
      'E1cB dehydration removes C2—H and C1′—OH to yield the conjugated exocyclic enone 2-cyclohexylidenecyclohexan-1-one.',
    ],
    trapNote:
      'In cyclic ketones, the eliminated C=C bond sits EXOCYCLIC between the two rings (C2=C1′), keeping conjugation with C=O.',
  },
  {
    id: 'c2-q151-indanone2-self-aldol',
    pdfNumber: 'Q151',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: '2-Indanone Self-Aldol Condensation',
    prompt:
      '2-Indanone (1,3-dihydro-2H-inden-2-one) is treated with Ba(OH)₂ and heated. Which conjugated dimeric enone forms?',
    promptVisualKey: 'c2-u4-q151-prompt',
    solutionVisualKey: 'c2-u4-q151-sol',
    options: [
      {
        letter: 'A',
        label: '1-(2,3-Dihydro-1H-inden-2-ylidene)-1,3-dihydro-2H-inden-2-one',
        sublabel: 'Benzylic C1 enolate attacks C2′=O of second 2-indanone',
        visualKey: 'c2-u4-q151-optA',
      },
      {
        letter: 'B',
        label: '2-(2,3-Dihydro-1H-inden-1-ylidene)-1,3-dihydro-1H-inden-1-one',
        sublabel: 'Requires carbonyl shift to C1',
        visualKey: 'c2-u4-q151-optB',
      },
      {
        letter: 'C',
        label: 'Bis(inden-2-yl) ether',
        sublabel: 'Intermolecular dehydration of alcohols',
      },
      {
        letter: 'D',
        label: 'No aldol reaction because all positions are aromatic',
        sublabel: 'Overlooks benzylic CH₂ groups',
      },
    ],
    correctLetters: ['A'],
    hint: 'The carbonyl sits at C2 (middle of the 5-ring), flanked by two benzylic —CH₂— positions at C1 and C3. Deprotonate C1 and attack C2′=O.',
    verdict:
      'Enolization at benzylic C1 of 2-indanone followed by attack on C2′=O of a second molecule yields the exocyclic C1=C2′ conjugated dimer.',
    solutionSteps: [
      'Both α-carbons (C1 and C3) of 2-indanone are benzylic —CH₂— groups, making deprotonation very facile.',
      'The C1 enolate attacks the C2′=O carbonyl of a second 2-indanone molecule.',
      'Dehydration installs the C1=C2′ double bond conjugated with the remaining C2=O and adjacent benzene rings.',
    ],
    trapNote:
      'Check carbonyl placement on the 5-membered ring carefully: in 2-indanone C=O stays at C2, while the newly formed C=C connects C1 of the donor to C2′ of the acceptor.',
  },
  {
    id: 'c2-q152-indanone1-self-aldol',
    pdfNumber: 'Q152',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: '1-Indanone Self-Aldol Condensation',
    prompt:
      '1-Indanone (2,3-dihydro-1H-inden-1-one) is heated with Ba(OH)₂. Which dimeric condensation product forms?',
    promptVisualKey: 'c2-u4-q152-prompt',
    solutionVisualKey: 'c2-u4-q152-sol',
    options: [
      {
        letter: 'A',
        label: '2-(2,3-Dihydro-1H-inden-1-ylidene)-2,3-dihydro-1H-inden-1-one',
        sublabel: 'α-C2 enolate attacks C1′=O of second 1-indanone',
        visualKey: 'c2-u4-q152-optA',
      },
      {
        letter: 'B',
        label: '3-(2,3-Dihydro-1H-inden-1-ylidene)-2,3-dihydro-1H-inden-1-one',
        sublabel: 'Attaches at β-C3 instead of α-C2',
        visualKey: 'c2-u4-q152-optB',
      },
      {
        letter: 'C',
        label: '1-(1,3-Dihydro-2H-inden-2-ylidene)-2-indanone',
        sublabel: '2-Indanone dimer isomer',
      },
      {
        letter: 'D',
        label: 'No aldol reaction because C7a is quaternary aromatic',
        sublabel: 'Ignores the CH₂ at C2',
      },
    ],
    correctLetters: ['A'],
    hint: 'One side of C1=O is an sp² quaternary ring junction (no H), while C2 is a —CH₂— α-carbon. Only C2 can enolize!',
    verdict:
      '1-Indanone has α-hydrogens solely at C2, which attacks C1′=O of a second 1-indanone to give the C2=C1′ conjugated dimer.',
    solutionSteps: [
      'C7a (the aromatic junction carbon next to C1=O) has zero hydrogens, leaving C2 (—CH₂—) as the only α-site.',
      'The C2 enolate attacks the C1′=O carbonyl of another 1-indanone molecule.',
      'Elimination of H₂O gives 2-(2,3-dihydro-1H-inden-1-ylidene)-2,3-dihydro-1H-inden-1-one.',
    ],
    trapNote:
      'Unlike 2-indanone (where C1 attacks C2′), 1-indanone only has α-H at C2 and always condenses via C2=C1′.',
  },
  {
    id: 'c2-q153-me-cyclopentanone-aldol',
    pdfNumber: 'Q153',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: '2-Methylcyclopentanone Self-Aldol Regioselectivity',
    prompt:
      '2-Methylcyclopentan-1-one is treated with Ba(OH)₂ and heated (Δ). Which α-carbon undergoes self-aldol condensation to yield the major product?',
    promptVisualKey: 'c2-u4-q153-prompt',
    solutionVisualKey: 'c2-u4-q153-sol',
    options: [
      {
        letter: 'A',
        label: '5-(2-Methylcyclopentylidene)-2-methylcyclopentan-1-one (via C5 —CH₂—)',
        sublabel: 'Less hindered C5 enolate attacks C1′=O',
        visualKey: 'c2-u4-q153-optA',
      },
      {
        letter: 'B',
        label: '2-(1-Hydroxy-2-methylcyclopentyl)-2-methylcyclopentan-1-one (via C2 —CH(Me)—)',
        sublabel: 'Quaternary C2 center blocks further dehydration',
        visualKey: 'c2-u4-q153-optB',
      },
      {
        letter: 'C',
        label: 'Cyclopent-2-en-1-one dimer via demethylation',
        sublabel: 'Loses a methyl group',
      },
      {
        letter: 'D',
        label: '3-Methylcyclopentylidene dimer',
        sublabel: 'Moves methyl group to C3',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare C2 (which has only 1 H and cannot dehydrate after C—C bond formation!) against C5 (which has 2 H and is less hindered).',
    verdict:
      '2-Methylcyclopentan-1-one reacts exclusively through its unhindered C5 —CH₂— position (which also retains the second H needed for E1cB dehydration) to give 5-(2-methylcyclopentylidene)-2-methylcyclopentan-1-one.',
    solutionSteps: [
      'Attack from the hindered C2 methine carbon not only faces severe steric clash, it also leaves zero α-H at C2 for subsequent E1cB dehydration.',
      'Deprotonation at the accessible C5 —CH₂— forms the less hindered enolate that attacks C1′=O cleanly.',
      'Dehydration across C5—C1′ furnishes 5-(2-methylcyclopentylidene)-2-methylcyclopentan-1-one.',
    ],
    trapNote:
      'Always check whether the α-carbon still has a SECOND hydrogen to dehydrate—C2 can never eliminate water under aldol condensation conditions!',
  },
  {
    id: 'c2-q154-crotonaldehyde-polyene',
    pdfNumber: 'Q154',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Crotonaldehyde Vinylogous Self-Aldol',
    prompt:
      'Crotonaldehyde (CH₃—CH=CH—CHO) reacts with Ba(OH)₂ under heating. Which extended conjugated aldehyde is obtained?',
    promptVisualKey: 'c2-u4-q154-prompt',
    solutionVisualKey: 'c2-u4-q154-sol',
    options: [
      {
        letter: 'A',
        label: 'Octa-2,4,6-trienal: CH₃—(CH=CH)₃—CHO',
        sublabel: 'γ-CH₃ deprotonates by vinylogy and condenses linearly',
      },
      {
        letter: 'B',
        label: '2-Vinylhex-2,4-dienal: CH₃—CH=CH—CH=C(CH=CH₂)—CHO',
        sublabel: 'Branched α-alkenyl attack',
      },
      {
        letter: 'C',
        label: '3-Methylhepta-2,4-dienal',
        sublabel: 'Incorrect carbon skeleton',
      },
      {
        letter: 'D',
        label: 'No aldol reaction because α-C is sp² hybridized',
        sublabel: 'Ignores γ-vinylogous C—H acidity',
      },
    ],
    correctLetters: ['A'],
    hint: 'Through C=C—C=O conjugation (vinylogy), removing a γ-CH₃ proton creates a conjugated dienolate ⁻CH₂—CH=CH—CHO.',
    verdict:
      'Vinylogous deprotonation of the terminal γ-CH₃ allows linear condensation at the —CHO of a second crotonaldehyde, affording CH₃—(CH=CH)₃—CHO.',
    solutionSteps: [
      'Conjugation relays the carbonyl electron-withdrawing effect to C4 (γ-CH₃), making γ-protons acidic.',
      'Deprotonation yields the resonance-delocalized dienolate CH₂=CH—CH=CH—O⁻ ↔ ⁻CH₂—CH=CH—CHO.',
      'Terminal γ-carbon attack on a second crotonaldehyde followed by dehydration extends conjugation cleanly to CH₃—CH=CH—CH=CH—CH=CH—CHO.',
    ],
    trapNote:
      'Vinylogous α,β-unsaturated aldehydes donate from their terminal γ-CH₃ carbon rather than stopping unreactive.',
  },
  {
    id: 'c2-q155-retro-acetone',
    pdfNumber: 'Q155',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Retro-Aldol of Diacetone Alcohol (4-Hydroxy-4-methylpentan-2-one)',
    prompt:
      'Which starting carbonyl precursor produces 4-hydroxy-4-methylpentan-2-one when treated with dilute NaOH?',
    promptVisualKey: 'c2-u4-q155-prompt',
    solutionVisualKey: 'c2-u4-q155-sol',
    options: [
      {
        letter: 'A',
        label: 'Acetone (CH₃—CO—CH₃) alone (self-aldol)',
        sublabel: 'Cα—Cβ cleavage gives 2 eq CH₃COCH₃',
      },
      {
        letter: 'B',
        label: 'Butan-2-one + Ethanal',
        sublabel: 'Gives a secondary —OH aldol',
      },
      {
        letter: 'C',
        label: 'Propanal + Acetone',
        sublabel: 'Gives 7 carbons instead of 6',
      },
      {
        letter: 'D',
        label: 'Isopropanol + NaOH',
        sublabel: 'Alcohols do not self-condense',
      },
    ],
    correctLetters: ['A'],
    hint: 'Locate Cα (CH₂ next to C=O) and Cβ (C(OH)Me₂). Slice the Cα—Cβ bond to turn Cβ—OH into a C=O group.',
    verdict:
      'Cutting Cα—Cβ of 4-hydroxy-4-methylpentan-2-one gives two identical molecules of acetone (CH₃COCH₃).',
    solutionSteps: [
      'Identify the β-hydroxy ketone: CH₃—CO—CH₂—C(OH)(CH₃)₂.',
      'Retro-aldol cleavage between C3 (α) and C4 (β) reforms C=O at C4: CH₃—CO—CH₃.',
      'Re-protonation of the C3 enolate gives a second CH₃—CO—CH₃.',
    ],
    trapNote:
      'Always disconnect strictly at the Cα—Cβ(OH) bond, never between C1 and C2 or C4 and a methyl group.',
  },
  {
    id: 'c2-q156-retro-acetophenone-acetone',
    pdfNumber: 'Q156',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Retro-Aldol of 3-Hydroxy-3-methyl-1-phenylbutan-1-one',
    prompt:
      'Which two carbonyl compounds condense with dilute NaOH to produce 3-hydroxy-3-methyl-1-phenylbutan-1-one?',
    promptVisualKey: 'c2-u4-q156-prompt',
    solutionVisualKey: 'c2-u4-q156-sol',
    options: [
      {
        letter: 'A',
        label: 'Acetophenone (PhCOCH₃) + Acetone (CH₃COCH₃)',
        sublabel: 'Acetophenone donor + Acetone acceptor',
      },
      {
        letter: 'B',
        label: 'Benzaldehyde (PhCHO) + Acetone (CH₃COCH₃)',
        sublabel: 'Would carry CH(OH)Ph instead of CO—Ph',
      },
      {
        letter: 'C',
        label: 'Acetophenone (PhCOCH₃) alone',
        sublabel: 'Would carry —C(OH)(Me)Ph',
      },
      {
        letter: 'D',
        label: 'Propiophenone + Formaldehyde',
        sublabel: 'Would give a primary alcohol —CH₂OH',
      },
    ],
    correctLetters: ['A'],
    hint: 'The retained C=O carries Ph (donor = PhCOCH₃), and the —C(OH)Me₂ end collapses to (CH₃)₂C=O (acceptor = acetone).',
    verdict:
      'Retro-aldol disconnection splits Ph—CO—CH₂—C(OH)(CH₃)₂ into acetophenone (donor) and acetone (acceptor).',
    solutionSteps: [
      'Locate Cα (CH₂ next to Ph—C=O) and Cβ (—C(OH)Me₂).',
      'Cleaving Cα—Cβ converts Cβ—OH into CH₃—CO—CH₃ (acetone).',
      'The enolate left behind (Ph—CO—CH₂⁻) corresponds to acetophenone (Ph—CO—CH₃).',
    ],
    trapNote:
      'The carbonyl that STAYS as C=O in the product was the enolate donor; the carbon holding —OH was the electrophilic acceptor C=O.',
  },
  {
    id: 'c2-q157-retro-cyclohexanone-aldol',
    pdfNumber: 'Q157',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Retro-Aldol of 3-Hydroxy-3-methylcyclohexan-1-one',
    prompt:
      'Which acyclic dicarbonyl precursor closes under dilute NaOH to form 3-hydroxy-3-methylcyclohexan-1-one?',
    promptVisualKey: 'c2-u4-q157-prompt',
    solutionVisualKey: 'c2-u4-q157-sol',
    options: [
      {
        letter: 'A',
        label: 'Heptane-2,6-dione: CH₃—CO—CH₂CH₂CH₂—CO—CH₃',
        sublabel: '1,5-Diketone (7 carbons total)',
      },
      {
        letter: 'B',
        label: 'Hexane-2,5-dione: CH₃—CO—CH₂CH₂—CO—CH₃',
        sublabel: '1,4-Diketone closes a 5-ring instead of 6-ring',
      },
      {
        letter: 'C',
        label: 'Octane-2,7-dione: CH₃—CO—(CH₂)₄—CO—CH₃',
        sublabel: 'Has 8 carbons total',
      },
      {
        letter: 'D',
        label: '5-Oxohexanal: CH₃—CO—CH₂CH₂CH₂—CHO',
        sublabel: 'Would form 3-hydroxycyclohexanone (no methyl)',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count every carbon in 3-hydroxy-3-methylcyclohexan-1-one (6 ring + 1 methyl = 7 C), then open the C2—C3 bond between Cα and Cβ(OH).',
    verdict:
      'Opening the C2—C3 bond of 3-hydroxy-3-methylcyclohexan-1-one unfolds the ring into heptane-2,6-dione.',
    solutionSteps: [
      'Count carbons: 6 ring carbons + 1 methyl at C3 = 7 carbons total.',
      'Deprotonate the C3—OH and slice the internal C2—C3 bond between Cα (C2) and Cβ (C3).',
      'C3 becomes a methyl ketone (—CO—CH₃) and C2 protonates to a second methyl ketone, giving heptane-2,6-dione: CH₃CO—(CH₂)₃—COCH₃.',
    ],
    trapNote:
      'Always verify the total carbon count when unfolding a cyclic aldol: 3-hydroxy-3-methylcyclohexanone has 7 carbons, ruling out 6-carbon hexane-2,5-dione.',
  },
  {
    id: 'c2-q158-retro-crotonaldehyde',
    pdfNumber: 'Q158',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Retro-Aldol of Crotonaldehyde (But-2-enal)',
    prompt:
      'Retro-aldol disconnection of but-2-enal (CH₃—CH=CH—CHO) traces back to which starting carbonyl?',
    promptVisualKey: 'c2-u4-q158-prompt',
    solutionVisualKey: 'c2-u4-q158-sol',
    options: [
      {
        letter: 'A',
        label: 'Acetaldehyde (CH₃—CHO)',
        sublabel: 'Self-aldol of two ethanal molecules',
      },
      {
        letter: 'B',
        label: 'Propanal + Formaldehyde',
        sublabel: 'Would yield methacrolein CH₂=C(Me)—CHO',
      },
      {
        letter: 'C',
        label: 'Acetone + Formaldehyde',
        sublabel: 'Would yield methyl vinyl ketone',
      },
      {
        letter: 'D',
        label: 'Acetic acid + Ethanol',
        sublabel: 'Not aldol precursors',
      },
    ],
    correctLetters: ['A'],
    hint: 'Mentally add H₂O across the α,β double bond (placing —OH at C3 and —H at C2) to restore 3-hydroxybutanal, then slice C2—C3.',
    verdict:
      'Hydrating crotonaldehyde to 3-hydroxybutanal and slicing C2—C3 recovers two molecules of acetaldehyde (CH₃CHO).',
    solutionSteps: [
      'Conjugate hydration of CH₃—CH=CH—CHO restores the β-hydroxy aldehyde CH₃—CH(OH)—CH₂—CHO.',
      'Cleaving the C2—C3 bond converts C3—OH into CH₃—CHO.',
      'Protonation at C2 restores the second molecule of CH₃—CHO.',
    ],
    trapNote:
      'Never add —OH to the α-carbon during retro-aldol hydration—the hydroxyl group MUST return to Cβ (C3) to undo E1cB dehydration.',
  },
  {
    id: 'c2-q159-retro-phch2cho',
    pdfNumber: 'Q159',
    topic: 'c2-self-aldol',
    mode: 'single',
    title: 'Retro-Aldol of 3-Hydroxy-2,4-diphenylbutanal',
    prompt:
      'Which aldehyde undergoes self-aldol addition under dilute NaOH to produce 3-hydroxy-2,4-diphenylbutanal?',
    promptVisualKey: 'c2-u4-q159-prompt',
    solutionVisualKey: 'c2-u4-q159-sol',
    options: [
      {
        letter: 'A',
        label: 'Phenylacetaldehyde (PhCH₂—CHO)',
        sublabel: 'Two PhCH₂CHO units joined via C2—C3',
      },
      {
        letter: 'B',
        label: 'Benzaldehyde (PhCHO) + Ethanal',
        sublabel: 'Only 1 phenyl ring in product',
      },
      {
        letter: 'C',
        label: 'Acetophenone (PhCOCH₃)',
        sublabel: 'Ketone lacking —CHO',
      },
      {
        letter: 'D',
        label: '3-Phenylpropanal (PhCH₂CH₂CHO)',
        sublabel: 'Would contain 18 carbons',
      },
    ],
    correctLetters: ['A'],
    hint: 'Slice C2—C3 in PhCH₂—CH(OH)—CH(Ph)—CHO: C3—OH turns into PhCH₂—CHO, and C2 becomes PhCH₂—CHO!',
    verdict:
      'Cleaving the central C2—C3 bond divides 3-hydroxy-2,4-diphenylbutanal cleanly into two molecules of phenylacetaldehyde (PhCH₂CHO).',
    solutionSteps: [
      'Locate Cα (C2, carrying Ph and —CHO) and Cβ (C3, carrying —OH and —CH₂Ph).',
      'Slicing C2—C3 converts C3—OH back into Ph—CH₂—CHO.',
      'Re-protonation of C2 restores the second molecule of Ph—CH₂—CHO.',
    ],
    trapNote:
      'Count phenyl rings and carbons on each half of the C2—C3 cut: both halves yield identical 8-carbon PhCH₂CHO units.',
  },

  // ── LESSON 4.2: Intramolecular & Cross-Aldol (24 Qs) ────────────────────────
  {
    id: 'c2-q160-intra-5ring',
    pdfNumber: 'Q160',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '4-Oxopentanal Intramolecular Aldol (NaOH → H₂SO₄, Δ)',
    prompt:
      '4-Oxopentanal (CH₃—CO—CH₂CH₂—CHO) reacts with NaOH to form hydroxyketone P, which is dehydrated with H₂SO₄, Δ. What are P and the final enone?',
    promptVisualKey: 'c2-u4-q160-prompt',
    solutionVisualKey: 'c2-u4-q160-sol',
    options: [
      {
        letter: 'A',
        label: 'P = 3-Hydroxycyclopentan-1-one → Cyclopent-2-en-1-one',
        sublabel: 'C1 (—CH₃) enolate attacks C5 (—CHO)',
        visualKey: 'c2-u4-q160-optA',
      },
      {
        letter: 'B',
        label: 'P = 2-Hydroxy-2-methylcyclobutan-1-one → 2-Methylcyclobutenone',
        sublabel: 'C3 (internal) attacks —CHO (strained 4-ring)',
        visualKey: 'c2-u4-q160-optB',
      },
      {
        letter: 'C',
        label: 'P = 2-Acetylcyclopropanol',
        sublabel: 'Strained 3-membered ring closure',
      },
      {
        letter: 'D',
        label: 'Sodium 4-oxopentanoate (Cannizzaro oxidation)',
        sublabel: 'Intramolecular aldol beats Cannizzaro',
      },
    ],
    correctLetters: ['A'],
    hint: 'Aldehyde —CHO is far more electrophilic than ketone C=O, and C1 (CH₃) sits 5 carbons from —CHO to close a 5-membered ring!',
    verdict:
      'Enolization at terminal C1 (CH₃) followed by attack on the electrophilic —CHO closes 3-hydroxycyclopentan-1-one (P), which dehydrates to cyclopent-2-en-1-one.',
    solutionSteps: [
      '4-Oxopentanal has two reactive carbonyls; the aldehyde C5=O is much more electrophilic than C2=O.',
      'Deprotonation at terminal C1 (—CH₃) attacks C5=O across C1–C5 to close a strain-free 5-membered ring: 3-hydroxycyclopentan-1-one (P).',
      'Dehydration with H₂SO₄, Δ generates conjugated cyclopent-2-en-1-one.',
    ],
    trapNote:
      'Do not form an enolate at C3 or C4—that would attempt to close an impossible 3- or 4-membered ring.',
  },
  {
    id: 'c2-q161-intra-6ring-dione',
    pdfNumber: 'Q161',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Heptane-2,6-dione Intramolecular Aldol Condensation',
    prompt:
      'Heptane-2,6-dione (CH₃—CO—CH₂CH₂CH₂—CO—CH₃) is treated with NaOH and heated (Δ). Which cyclic enone is obtained?',
    promptVisualKey: 'c2-u4-q161-prompt',
    solutionVisualKey: 'c2-u4-q161-sol',
    options: [
      {
        letter: 'A',
        label: '3-Methylcyclohex-2-en-1-one',
        sublabel: 'C1 enolate attacks C6=O → 6-ring (E1cB)',
        visualKey: 'c2-u4-q161-optA',
      },
      {
        letter: 'B',
        label: '1-(2-Methylcyclobutyl)ethan-1-one derivative',
        sublabel: 'C3 enolate closes strained 4-ring',
        visualKey: 'c2-u4-q161-optB',
      },
      {
        letter: 'C',
        label: '2-Methylcyclopent-2-en-1-one',
        sublabel: 'Only 6 carbons in ring+methyl (missing 1 carbon)',
      },
      {
        letter: 'D',
        label: 'Cyclohept-2-en-1-one',
        sublabel: 'Terminal methyl forms C=C directly without branching',
      },
    ],
    correctLetters: ['A'],
    hint: 'Terminal C1 (—CH₃) is 6 carbons away from C6=O, while C3 would only give a strained 4-membered ring.',
    verdict:
      'C1 enolization closes a 6-membered ring onto C6=O to form 3-hydroxy-3-methylcyclohexanone, which eliminates via E1cB to 3-methylcyclohex-2-en-1-one.',
    solutionSteps: [
      'Symmetric heptane-2,6-dione can deprotonate at C1 (terminal CH₃) or C3 (internal CH₂).',
      'C3 attack on C6=O gives a strained 4-membered ring; C1 attack on C6=O gives an unstrained 6-membered ring.',
      'E1cB dehydration produces conjugated 3-methylcyclohex-2-en-1-one.',
    ],
    trapNote:
      'Count atoms in the ring: C1—C2—C3—C4—C5—C6 is 6 atoms (leaving C7 methyl attached to C6).',
  },
  {
    id: 'c2-q162-intra-5ring-acyl',
    pdfNumber: 'Q162',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Octane-2,7-dione Intramolecular Aldol (5-Ring Wins Over 7-Ring)',
    prompt:
      'Octane-2,7-dione (CH₃—CO—(CH₂)₄—CO—CH₃) reacts with NaOH under heating (Δ). Which cyclic enone is the major product?',
    promptVisualKey: 'c2-u4-q162-prompt',
    solutionVisualKey: 'c2-u4-q162-sol',
    options: [
      {
        letter: 'A',
        label: '1-(2-Methylcyclopent-1-en-1-yl)ethan-1-one',
        sublabel: 'Internal C3 enolate closes a 5-membered ring',
        visualKey: 'c2-u4-q162-optA',
      },
      {
        letter: 'B',
        label: '3-Methylcyclohept-2-en-1-one',
        sublabel: 'Terminal C1 enolate closes a 7-membered ring',
        visualKey: 'c2-u4-q162-optB',
      },
      {
        letter: 'C',
        label: 'Cyclooct-2-en-1-one',
        sublabel: '8-membered ring formation',
      },
      {
        letter: 'D',
        label: '3-Methylcyclohex-2-en-1-one',
        sublabel: 'Only contains 7 carbons',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare ring sizes: C1 attacking C7=O makes a 7-membered ring, whereas C3 attacking C7=O makes a 5-membered ring!',
    verdict:
      'Internal C3 deprotonation closes the favored 5-membered ring onto C7=O, yielding 1-(2-methylcyclopent-1-en-1-yl)ethan-1-one.',
    solutionSteps: [
      'Octane-2,7-dione offers C1 (terminal CH₃, 7-ring closure) and C3 (internal CH₂, 5-ring closure).',
      'Five-membered ring closure is vastly faster and more favorable than 7-membered ring formation.',
      'Dehydration of the 5-membered β-hydroxy ketone gives 1-(2-methylcyclopent-1-en-1-yl)ethan-1-one.',
    ],
    trapNote:
      'Do not blindly use the terminal CH₃ enolate—whenever terminal CH₃ would close a 7-ring, the internal CH₂ enolate wins by closing a crisp 5-membered ring.',
  },
  {
    id: 'c2-q163-me-cyclopentene-ozonolysis',
    pdfNumber: 'Q163',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '1-Methylcyclopentene Ozonolysis–Aldol Tandem',
    prompt:
      '1-Methylcyclopentene reacts sequentially with (1) O₃ / Zn, H₂O and (2) NaOH, Δ. Identify the final cyclic α,β-unsaturated ketone.',
    promptVisualKey: 'c2-u4-q163-prompt',
    solutionVisualKey: 'c2-u4-q163-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohex-2-en-1-one (unsubstituted 6-membered enone)',
        sublabel: 'Methyl C becomes ring C3; —CHO is C3 acceptor',
        visualKey: 'c2-u4-q163-optA',
      },
      {
        letter: 'B',
        label: '2-Methylcyclopent-2-en-1-one',
        sublabel: '5-membered ring retaining methyl branch',
        visualKey: 'c2-u4-q163-optB',
      },
      {
        letter: 'C',
        label: '3-Methylcyclohex-2-en-1-one',
        sublabel: 'Extra carbon not present in 1-methylcyclopentene',
      },
      {
        letter: 'D',
        label: 'Cyclopent-1-ene-1-carbaldehyde',
        sublabel: 'Internal α-enolate attacks ketone C=O',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step (1) cleaves 1-methylcyclopentene (6 carbons) into CH₃—CO—CH₂CH₂CH₂—CHO. Now let terminal CH₃ attack —CHO!',
    verdict:
      'Reductive ozonolysis opens 1-methylcyclopentene into 5-oxohexanal, and intramolecular aldol condensation using the terminal methyl closes cyclohex-2-en-1-one.',
    solutionSteps: [
      'O₃ / Zn, H₂O cleaves the C=C double bond of 1-methylcyclopentene into CH₃—CO—CH₂CH₂CH₂—CHO (5-oxohexanal, 6 carbons).',
      'Terminal C6 (—CH₃) forms an enolate that attacks the electrophilic aldehyde —CHO to close a 6-membered ring (3-hydroxycyclohexanone).',
      'Heating eliminates H₂O to form unsubstituted cyclohex-2-en-1-one (the original methyl carbon is incorporated directly into the 6-ring!).',
    ],
    trapNote:
      'Because 1-methylcyclopentene has only 6 carbons total, all 6 atoms form the cyclohexenone ring—there is NO methyl substituent left in the final product!',
  },
  {
    id: 'c2-q164-dihydronaphthalene-ozonolysis',
    pdfNumber: 'Q164',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '1,2-Dihydronaphthalene Ozonolysis–Aldol Ring Contraction',
    prompt:
      '1,2-Dihydronaphthalene is treated with (1) O₃ / Zn, H₂O and then (2) NaOH, Δ. Which bicyclic aldehyde is formed?',
    promptVisualKey: 'c2-u4-q164-prompt',
    solutionVisualKey: 'c2-u4-q164-sol',
    options: [
      {
        letter: 'A',
        label: '1H-Indene-2-carbaldehyde (benzene fused to 5-ring with C2—CHO)',
        sublabel: 'Aliphatic α-CH₂ attacks Ar—CHO → 5-ring',
        visualKey: 'c2-u4-q164-optA',
      },
      {
        letter: 'B',
        label: '1-Naphthaldehyde',
        sublabel: '6,6-bicyclic aromatic (impossible ring atom count)',
      },
      {
        letter: 'C',
        label: '1,2-Dihydronaphthalene-2-carbaldehyde',
        sublabel: 'No net ring contraction',
      },
      {
        letter: 'D',
        label: 'o-Phthalaldehyde + Ethane',
        sublabel: 'C—C cleavage without re-closure',
      },
    ],
    correctLetters: ['A'],
    hint: 'Ozonolysis opens the cyclohexene ring into o-(OHC)—C₆H₄—(CH₂—CH₂—CHO). Only the —CH₂— next to the aliphatic aldehyde has α-H!',
    verdict:
      'Reductive ozonolysis gives o-(3-oxopropyl)benzaldehyde, whose aliphatic α-CH₂ attacks the aryl —CHO to contract the 6-ring into 1H-indene-2-carbaldehyde.',
    solutionSteps: [
      'O₃ / Zn, H₂O cleaves C3=C4 (keeping the aromatic benzene ring intact) to form o-C₆H₄(CHO)(CH₂CH₂CHO).',
      'The aryl —CHO lacks α-H; only the aliphatic —CH₂— adjacent to —CH₂CHO can enolize.',
      'Enolate attack onto Ar—CHO closes a 5-membered hydroxy-indane intermediate that dehydrates to 1H-indene-2-carbaldehyde.',
    ],
    trapNote:
      'Keep count of the carbons: the tethered —CH₂CH₂CHO arm has 1 α-carbon and 1 terminal —CHO, so closing onto Ar—CHO constructs a 5-membered indene ring bearing —CHO at C2.',
  },
  {
    id: 'c2-q165-bicyclic-decalone',
    pdfNumber: 'Q165',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Robinson-Type 6,6-Fused Bicyclic Aldol (2-(3-Oxobutyl)cyclohexanone)',
    prompt:
      '2-(3-Oxobutyl)cyclohexan-1-one is heated with NaOH (Δ). Which fused bicyclic α,β-unsaturated ketone is obtained?',
    promptVisualKey: 'c2-u4-q165-prompt',
    solutionVisualKey: 'c2-u4-q165-sol',
    options: [
      {
        letter: 'A',
        label: '4,4a,5,6,7,8-Hexahydronaphthalen-2(3H)-one (6,6-fused octalone)',
        sublabel: 'Terminal —CH₃ on side chain attacks ring C=O',
        visualKey: 'c2-u4-q165-optA',
      },
      {
        letter: 'B',
        label: '6,4-Fused spiroketone via internal —CH₂— attack',
        sublabel: '4-membered spiro closure is heavily strained',
        visualKey: 'c2-u4-q165-optB',
      },
      {
        letter: 'C',
        label: 'Spiro[5.5]undecane-2,8-dione',
        sublabel: 'Incorrect connectivity',
      },
      {
        letter: 'D',
        label: '6,5-Fused hydrindenone via ring C2 attack',
        sublabel: 'Only 5-membered ring lacks conjugation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Deprotonate the terminal —CH₃ of the 3-oxobutyl chain (6 atoms from the ring C=O) and attack the cyclohexanone carbonyl to build a second 6-membered ring.',
    verdict:
      'The terminal methyl enolate of the 3-oxobutyl arm attacks the cyclohexanone C=O to close a 6,6-fused decalone (octalone) enone.',
    solutionSteps: [
      'Terminal —CH₃ on the side chain sits 6 atoms from the cyclohexanone C=O carbon.',
      'Attacking the ring C=O forms an angular hydroxy-decalone intermediate (P).',
      'E1cB dehydration forms the stable 6,6-fused conjugated α,β-unsaturated ketone.',
    ],
    trapNote:
      'Check why side-chain —CH₂— cannot win: it would attempt to close a strained 4-membered fused ring onto the cyclohexanone carbonyl.',
  },
  {
    id: 'c2-q166-bicyclic-pentalenone',
    pdfNumber: 'Q166',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '5,5-Fused Bicyclic Aldol vs Bridgehead Enolate',
    prompt:
      '2-(3-Oxobutyl)cyclopentan-1-one (ring C2 tethered to —CH₂—CH₂—CO—CH₃) is treated with NaOH, Δ. Which bicyclic enone forms cleanly?',
    promptVisualKey: 'c2-u4-q166-prompt',
    solutionVisualKey: 'c2-u4-q166-sol',
    options: [
      {
        letter: 'A',
        label: '5,5-Fused bicyclic α,β-unsaturated methyl ketone (via —CH₂—COCH₃ attack on ring C=O)',
        sublabel: 'Internal α-CH₂ closes a strain-free 5-membered ring',
        visualKey: 'c2-u4-q166-optA',
      },
      {
        letter: 'B',
        label: 'Bridgehead C2 enolate attacking side-chain C=O (5,4-spiro or blocked hydroxy ketone Q)',
        sublabel: 'Cannot dehydrate smoothly toward C2',
        visualKey: 'c2-u4-q166-optB',
      },
      {
        letter: 'C',
        label: '5,6-Fused hydrindenone with carbonyl inside the 6-ring',
        sublabel: 'Chain only reaches a 5-membered ring from C2—CH₂—CH₂—',
      },
      {
        letter: 'D',
        label: 'No intramolecular aldol is possible',
        sublabel: 'Misses 5-membered ring formation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count from the cyclopentanone C1=O through C2 and the two —CH₂— linkers to the —CH₂— next to —COCH₃: 1–2–3–4–5 = a 5-membered ring!',
    verdict:
      'Deprotonation at the side-chain α-CH₂ adjacent to —COCH₃ attacks the cyclopentanone C1=O to yield the 5,5-fused bicyclic enone bearing an exocyclic —COCH₃ group.',
    solutionSteps: [
      'Enolizing at the side-chain —CH₂— next to —COCH₃ places the nucleophilic carbon 5 atoms away from the cyclopentanone C1=O.',
      'Attack closes a cis-5,5-fused bicyclic β-hydroxy ketone (with bridgehead OH and adjacent —COCH₃).',
      'Dehydration generates the conjugated 5,5-bicyclic α,β-unsaturated methyl ketone (whereas bridgehead C2 attack is disfavored).',
    ],
    trapNote:
      'Carefully count ring atoms on Q166 vs Q165: here the —CH₂—α-to-COCH₃ sits 5 atoms from the cyclopentanone C=O, closing a crisp 5,5-fused bicyclic ring.',
  },
  {
    id: 'c2-q167-ch3cho-hcho-1to1',
    pdfNumber: 'Q167',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'CH₃CHO + HCHO (1 : 1 Stoichiometry)',
    prompt:
      'Acetaldehyde (CH₃CHO) and formaldehyde (HCHO) in a 1 : 1 molar ratio are heated with NaOH. What is the major product?',
    promptVisualKey: 'c2-u4-q167-prompt',
    solutionVisualKey: 'c2-u4-q167-sol',
    options: [
      {
        letter: 'A',
        label: 'Acrolein (Prop-2-enal): CH₂=CH—CHO',
        sublabel: 'Via HOCH₂—CH₂—CHO followed by −H₂O',
      },
      {
        letter: 'B',
        label: 'Crotonaldehyde: CH₃—CH=CH—CHO',
        sublabel: 'Self-aldol of CH₃CHO',
      },
      {
        letter: 'C',
        label: '2,2-Bis(hydroxymethyl)propane-1,3-diol (Pentaerythritol)',
        sublabel: 'Requires excess HCHO (1 : 4)',
      },
      {
        letter: 'D',
        label: 'HCOONa + CH₃CH₂OH',
        sublabel: 'Cross-Cannizzaro with CH₃CHO',
      },
    ],
    correctLetters: ['A'],
    hint: 'HCHO has no α-H and is far more electrophilic than CH₃CHO; CH₃CHO acts as the enolate donor once.',
    verdict:
      'With 1 : 1 stoichiometry, CH₃CHO enolate attacks HCHO once to form HOCH₂—CH₂—CHO, which dehydrates on heating to acrolein (CH₂=CH—CHO).',
    solutionSteps: [
      'Only CH₃CHO contains α-hydrogens, generating ⁻CH₂—CHO.',
      'Nucleophilic addition to highly electrophilic HCHO forms 3-hydroxypropanal (HOCH₂—CH₂—CHO).',
      'Heating eliminates water via E1cB to produce CH₂=CH—CHO (acrolein).',
    ],
    trapNote:
      'Always track the exact molar ratio with HCHO: 1:1 gives mono-substitution (acrolein), whereas 1:2 and 1:3 replace two or all three α-protons.',
  },
  {
    id: 'c2-q168-ch3cho-hcho-1to2',
    pdfNumber: 'Q168',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'CH₃CHO + HCHO (1 : 2 Stoichiometry)',
    prompt:
      'Acetaldehyde (CH₃CHO) and formaldehyde (HCHO) in a 1 : 2 molar ratio are heated with NaOH. Which product is formed?',
    promptVisualKey: 'c2-u4-q168-prompt',
    solutionVisualKey: 'c2-u4-q168-sol',
    options: [
      {
        letter: 'A',
        label: '2-(Hydroxymethyl)prop-2-enal: CH₂=C(CH₂OH)—CHO',
        sublabel: 'Two α-H replaced → (HOCH₂)₂CH—CHO → −H₂O',
      },
      {
        letter: 'B',
        label: 'Acrolein: CH₂=CH—CHO',
        sublabel: '1 : 1 stoichiometry product',
      },
      {
        letter: 'C',
        label: 'Tris(hydroxymethyl)acetaldehyde: (HOCH₂)₃C—CHO',
        sublabel: 'Requires 1 : 3 molar ratio',
      },
      {
        letter: 'D',
        label: 'But-2-enal',
        sublabel: 'Self-aldol product',
      },
    ],
    correctLetters: ['A'],
    hint: 'Two equivalents of HCHO convert CH₃—CHO into (HOCH₂)₂CH—CHO; one α-H still remains at C2, allowing dehydration of one —CH₂OH!',
    verdict:
      'Two hydroxymethylations produce (HOCH₂)₂CH—CHO, whose remaining α-hydrogen enables E1cB dehydration to CH₂=C(CH₂OH)—CHO.',
    solutionSteps: [
      'Two α-hydrogens of CH₃—CHO react sequentially with 2 eq HCHO → (HOCH₂)₂CH—CHO.',
      'Because C2 still carries one acidic α-proton and two —CH₂OH β-leaving groups, heating eliminates H₂O cleanly.',
      'The resulting conjugated product is 2-(hydroxymethyl)prop-2-enal: CH₂=C(CH₂OH)—CHO.',
    ],
    trapNote:
      'Notice the critical difference from 1:3: at 1:2, one α-H remains so dehydration occurs; at 1:3, zero α-H remain so dehydration is impossible.',
  },
  {
    id: 'c2-q169-ch3cho-hcho-1to3',
    pdfNumber: 'Q169',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'CH₃CHO + HCHO (1 : 3 Stoichiometry)',
    prompt:
      'Acetaldehyde (CH₃CHO) and formaldehyde (HCHO) in a 1 : 3 molar ratio are heated with NaOH. What product stops at the 3rd addition?',
    promptVisualKey: 'c2-u4-q169-prompt',
    solutionVisualKey: 'c2-u4-q169-sol',
    options: [
      {
        letter: 'A',
        label: '3-Hydroxy-2,2-bis(hydroxymethyl)propanal: (HOCH₂)₃C—CHO',
        sublabel: 'All 3 α-H replaced; zero α-H left for dehydration',
      },
      {
        letter: 'B',
        label: '2,2-Bis(hydroxymethyl)but-3-enal',
        sublabel: 'Requires an α-H to eliminate water',
      },
      {
        letter: 'C',
        label: '2-(Hydroxymethyl)prop-2-enal',
        sublabel: '1 : 2 stoichiometry product',
      },
      {
        letter: 'D',
        label: 'Acrolein + 2 HCOOH',
        sublabel: 'Incorrect oxidation',
      },
    ],
    correctLetters: ['A'],
    hint: 'All three α-protons on CH₃—CHO have been swapped for —CH₂OH groups. Without an α-proton, can E1cB dehydration occur?',
    verdict:
      'Replacing all three α-protons gives tris(hydroxymethyl)acetaldehyde, (HOCH₂)₃C—CHO, which cannot dehydrate because C2 has zero α-H.',
    solutionSteps: [
      'Three sequential cross-aldol additions convert CH₃—CHO into (HOCH₂)₃C—CHO.',
      'The α-carbon (C2) is now quaternary with zero hydrogens attached.',
      'Without an α-H, E1cB dehydration cannot take place, stopping cleanly at (HOCH₂)₃C—CHO (unless excess 4th eq HCHO drives a cross-Cannizzaro to pentaerythritol).',
    ],
    trapNote:
      'At 1:3 stoichiometry (before a 4th equivalent of HCHO reduces —CHO), the product retains its aldehyde group as (HOCH₂)₃C—CHO.',
  },
  {
    id: 'c2-q170-claisen-schmidt-dibenzalacetone',
    pdfNumber: 'Q170',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Claisen–Schmidt Condensation (2 PhCHO + Acetone)',
    prompt:
      'Benzaldehyde (2 eq) and acetone (1 eq) are heated with aqueous NaOH (Claisen–Schmidt reaction). Identify the product.',
    promptVisualKey: 'c2-u4-q170-prompt',
    solutionVisualKey: 'c2-u4-q170-sol',
    options: [
      {
        letter: 'A',
        label: 'Dibenzalacetone: Ph—CH=CH—CO—CH=CH—Ph',
        sublabel: '2 : 1 bis-condensation across both acetone methyls',
      },
      {
        letter: 'B',
        label: 'Benzalacetone: Ph—CH=CH—CO—CH₃',
        sublabel: '1 : 1 mono-condensation product',
      },
      {
        letter: 'C',
        label: 'Mesityl oxide + PhCOONa',
        sublabel: 'Ignores Claisen–Schmidt cross-aldol',
      },
      {
        letter: 'D',
        label: 'PhCH₂OH + CH₃COONa',
        sublabel: 'Cross-Cannizzaro side products',
      },
    ],
    correctLetters: ['A'],
    hint: 'Acetone has α-hydrogens on BOTH sides of C=O, and benzaldehyde (no α-H) is given in a 2 : 1 ratio!',
    verdict:
      'Condensing 2 equivalents of PhCHO onto both α-methyl sides of acetone delivers conjugated dibenzalacetone, Ph—CH=CH—CO—CH=CH—Ph.',
    solutionSteps: [
      'The first equivalent of acetone enolate attacks PhCHO and dehydrates to benzalacetone (Ph—CH=CH—CO—CH₃).',
      'Because the remaining α-methyl still carries three acidic hydrogens, a second equivalent of PhCHO condenses identically on the other side.',
      'Heating yields fully conjugated dibenzalacetone (1,5-diphenylpenta-1,4-dien-3-one).',
    ],
    trapNote:
      'Check the stoichiometry given in the prompt: 1:1 gives benzalacetone, whereas 2:1 (PhCHO : Acetone) builds symmetric dibenzalacetone.',
  },
  {
    id: 'c2-q171-phcho-propanal',
    pdfNumber: 'Q171',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Cross-Aldol of PhCHO + Propanal',
    prompt:
      'Benzaldehyde (PhCHO) and propanal (CH₃CH₂CHO) are heated together in aqueous NaOH. Identify the major crossed product.',
    promptVisualKey: 'c2-u4-q171-prompt',
    solutionVisualKey: 'c2-u4-q171-sol',
    options: [
      {
        letter: 'A',
        label: '2-Methyl-3-phenylprop-2-enal: Ph—CH=C(CH₃)—CHO',
        sublabel: 'Propanal α-CH₂ enolate attacks non-enolizable PhCHO',
      },
      {
        letter: 'B',
        label: '3-Phenylpent-2-enal: Ph—CH=CH—CH₂—CH₂—CHO',
        sublabel: 'Terminal γ-methyl attack',
      },
      {
        letter: 'C',
        label: 'Cinnamaldehyde: Ph—CH=CH—CHO',
        sublabel: 'Requires acetaldehyde instead of propanal',
      },
      {
        letter: 'D',
        label: '2-Methylpent-2-enal only',
        sublabel: 'Self-aldol side reaction only',
      },
    ],
    correctLetters: ['A'],
    hint: 'PhCHO has zero α-protons, so propanal must act as the α-CH₂ enolate donor, keeping its —CH₃ as an α-branch at C2!',
    verdict:
      'Propanal enolizes at C2 (α-CH₂) and adds to benzaldehyde, dehydrating cleanly to 2-methyl-3-phenylprop-2-enal (α-methylcinnamaldehyde).',
    solutionSteps: [
      'PhCHO has no α-H and serves purely as the electrophilic acceptor.',
      'Propanal enolizes at C2 (CH₃—CH⁻—CHO) and attacks PhCHO.',
      'E1cB dehydration forms the conjugated aldehyde Ph—CH=C(CH₃)—CHO.',
    ],
    trapNote:
      'Propanal has 3 carbons, so its methyl carbon remains attached to C2 as a branch rather than forming an unbranched Ph—CH=CH—CH₂—CH₂—CHO.',
  },
  {
    id: 'c2-q172-acetophenone-hcho',
    pdfNumber: 'Q172',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Cross-Aldol of Acetophenone + Formaldehyde',
    prompt:
      'Acetophenone (PhCOCH₃) reacts with formaldehyde (1 eq HCHO) and NaOH under heating (Δ). Identify the product.',
    promptVisualKey: 'c2-u4-q172-prompt',
    solutionVisualKey: 'c2-u4-q172-sol',
    options: [
      {
        letter: 'A',
        label: 'Phenyl vinyl ketone (1-phenylprop-2-en-1-one): Ph—CO—CH=CH₂',
        sublabel: 'Via Ph—CO—CH₂CH₂OH followed by −H₂O',
      },
      {
        letter: 'B',
        label: 'Dypnone: Ph—CO—CH=C(Me)—Ph',
        sublabel: 'Self-aldol ignores far more electrophilic HCHO',
      },
      {
        letter: 'C',
        label: 'Ph—CO—CH₂—OH',
        sublabel: 'Missing one methylene carbon',
      },
      {
        letter: 'D',
        label: 'Ph—CH(OH)—CH₂—CHO',
        sublabel: 'Reverse electrophile/nucleophile roles',
      },
    ],
    correctLetters: ['A'],
    hint: 'Acetophenone forms Ph—CO—CH₂⁻ and attacks HCHO (no α-H, super electrophilic) to give Ph—CO—CH₂CH₂OH, then Δ eliminates H₂O.',
    verdict:
      'Acetophenone enolate attacks formaldehyde to form 3-hydroxy-1-phenylpropan-1-one, which dehydrates to phenyl vinyl ketone (Ph—CO—CH=CH₂).',
    solutionSteps: [
      'Acetophenone provides the only enolizable site (Ph—CO—CH₂⁻).',
      'Nucleophilic attack onto HCHO adds a —CH₂OH group → Ph—CO—CH₂—CH₂OH.',
      'Heating induces E1cB dehydration to conjugated Ph—CO—CH=CH₂.',
    ],
    trapNote:
      'Because HCHO is vastly more electrophilic than acetophenone and carries no α-H, cross-aldol beats self-aldol.',
  },
  {
    id: 'c2-q173-acetophenone-ethanal',
    pdfNumber: 'Q173',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Cross-Aldol Priority: Acetophenone + Acetaldehyde',
    prompt:
      'When acetophenone (PhCOCH₃) and acetaldehyde (CH₃CHO) are heated together with NaOH, which crossed enone is formed as the major product?',
    promptVisualKey: 'c2-u4-q173-prompt',
    solutionVisualKey: 'c2-u4-q173-sol',
    options: [
      {
        letter: 'A',
        label: '1-Phenylbut-2-en-1-one: Ph—CO—CH=CH—CH₃',
        sublabel: 'PhCOCH₃ acts as Nu⁻ attacking more electrophilic CH₃CHO',
      },
      {
        letter: 'B',
        label: '3-Phenylbut-2-enal: Ph—C(CH₃)=CH—CHO',
        sublabel: 'Requires less reactive CH₃COCH₃/PhCOCH₃ to beat CH₃CHO as acceptor',
      },
      {
        letter: 'C',
        label: 'Benzalacetone: Ph—CH=CH—CO—CH₃',
        sublabel: 'Would require PhCHO + acetone',
      },
      {
        letter: 'D',
        label: 'Ph—CO—CH=CH₂ + CH₃CHO',
        sublabel: 'Wrong carbon count',
      },
    ],
    correctLetters: ['A'],
    hint: 'Even though both carry α-H, nucleophilic addition (RDS) is much faster onto an aldehyde (CH₃CHO) than onto a conjugated phenyl ketone (PhCOCH₃)!',
    verdict:
      'Because CH₃CHO is far more electrophilic in the rate-determining addition step than PhCOCH₃, acetophenone enolate attacks CH₃CHO to yield Ph—CO—CH=CH—CH₃.',
    solutionSteps: [
      'Nucleophilic addition onto C=O is the rate-determining step of the aldol reaction.',
      'Acetaldehyde (aliphatic aldehyde) is dramatically more electrophilic (higher δ⁺, less steric crowding, zero aryl conjugation) than acetophenone (aryl ketone).',
      'Therefore Ph—CO—CH₂⁻ preferentially attacks CH₃—CHO → Ph—CO—CH₂—CH(OH)—CH₃ → Ph—CO—CH=CH—CH₃.',
    ],
    trapNote:
      'Do not reverse the donor/acceptor roles when pairing a ketone and an aldehyde—the aldehyde is the superior electrophile in the RDS.',
  },
  {
    id: 'c2-q174-ch3no2-hcho-1to1',
    pdfNumber: 'Q174',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Henry Reaction: CH₃NO₂ + HCHO (1 : 1)',
    prompt:
      'Nitromethane (CH₃—NO₂) reacts with formaldehyde (1 eq HCHO) and NaOH under heating (Δ). Identify the product.',
    promptVisualKey: 'c2-u4-q174-prompt',
    solutionVisualKey: 'c2-u4-q174-sol',
    options: [
      {
        letter: 'A',
        label: 'Nitroethene: CH₂=CH—NO₂',
        sublabel: 'Henry addition to HOCH₂CH₂NO₂ followed by −H₂O',
      },
      {
        letter: 'B',
        label: 'Tris(hydroxymethyl)nitromethane: (HOCH₂)₃C—NO₂',
        sublabel: 'Requires 1 : 3 molar ratio',
      },
      {
        letter: 'C',
        label: 'Methyl nitrite + CO',
        sublabel: 'Does not occur',
      },
      {
        letter: 'D',
        label: 'Formic acid + CH₃NH₂',
        sublabel: 'Nitro reduction does not occur in NaOH',
      },
    ],
    correctLetters: ['A'],
    hint: 'Just like a carbonyl, —NO₂ stabilizes an α-carbanion (⁻CH₂—NO₂, pKₐ ≈ 10!), which adds to HCHO and eliminates H₂O on heating.',
    verdict:
      '1 : 1 Henry condensation of nitromethane with formaldehyde gives 2-nitroethanol, which dehydrates under Δ to nitroethene (CH₂=CH—NO₂).',
    solutionSteps: [
      'NaOH cleanly deprotonates nitromethane (pKₐ ≈ 10.2) to the nitronate anion ⁻CH₂—NO₂.',
      'Nucleophilic addition to 1 eq HCHO produces HO—CH₂—CH₂—NO₂.',
      'Heating promotes E1cB dehydration to conjugated nitroethene, CH₂=CH—NO₂.',
    ],
    trapNote:
      'Active α-C—H groups next to —NO₂ or —CN behave identically to aldehyde/ketone enolates in base-catalyzed condensations with HCHO.',
  },
  {
    id: 'c2-q175-ch3no2-hcho-1to3',
    pdfNumber: 'Q175',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Triple Henry Addition: CH₃NO₂ + 3 HCHO (1 : 3)',
    prompt:
      'Nitromethane (CH₃—NO₂) is treated with 3 equivalents of formaldehyde (HCHO) in NaOH, Δ. Which poly-alcohol forms?',
    promptVisualKey: 'c2-u4-q175-prompt',
    solutionVisualKey: 'c2-u4-q175-sol',
    options: [
      {
        letter: 'A',
        label: '2-(Hydroxymethyl)-2-nitropropane-1,3-diol: (HOCH₂)₃C—NO₂',
        sublabel: 'All three α-H replaced; zero α-H left for dehydration',
      },
      {
        letter: 'B',
        label: 'Nitroethene: CH₂=CH—NO₂',
        sublabel: '1 : 1 product only',
      },
      {
        letter: 'C',
        label: '2-(Hydroxymethyl)nitroethene',
        sublabel: 'Only utilizes 2 eq HCHO',
      },
      {
        letter: 'D',
        label: '(HOCH₂)₃C—NH₂',
        sublabel: 'Nitro group is not reduced by NaOH',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃NO₂ has 3 α-hydrogens. With 3 eq HCHO, all three α-protons convert to —CH₂OH, leaving no α-H for dehydration.',
    verdict:
      'Three successive Henry additions substitute all three α-protons on nitromethane, giving (HOCH₂)₃C—NO₂ cleanly.',
    solutionSteps: [
      'Each acidic α-proton on CH₃—NO₂ adds across a formaldehyde carbonyl.',
      'After 3 additions, the product is (HOCH₂)₃C—NO₂.',
      'Since zero hydrogens remain on the carbon bearing —NO₂, dehydration cannot occur even with heating.',
    ],
    trapNote:
      'Just like CH₃CHO + 3 HCHO, replacing all 3 α-H leaves a quaternary carbon that halts before dehydration.',
  },
  {
    id: 'c2-q176-ch3cn-hcho',
    pdfNumber: 'Q176',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Nitrile Condensation: CH₃CN + HCHO',
    prompt:
      'Acetonitrile (CH₃—CN) reacts with 1 eq formaldehyde (HCHO) and NaOH under heating (Δ). What is the condensed unsaturated product?',
    promptVisualKey: 'c2-u4-q176-prompt',
    solutionVisualKey: 'c2-u4-q176-sol',
    options: [
      {
        letter: 'A',
        label: 'Acrylonitrile: CH₂=CH—CN',
        sublabel: 'Via 3-hydroxypropanenitrile (HOCH₂CH₂CN) − H₂O',
      },
      {
        letter: 'B',
        label: 'Propionitrile: CH₃CH₂CN',
        sublabel: 'No reducing agent present',
      },
      {
        letter: 'C',
        label: 'CH₃COONa + CH₃OH',
        sublabel: 'Requires prolonged harsh hydrolysis',
      },
      {
        letter: 'D',
        label: 'No reaction occurs because nitriles lack α-H',
        sublabel: 'C≡N strongly stabilizes α-carbanions',
      },
    ],
    correctLetters: ['A'],
    hint: 'A —C≡N group stabilizes an adjacent carbanion ⁻CH₂—CN by resonance just like C=O, adding to HCHO and dehydrating.',
    verdict:
      'Acetonitrile condenses with HCHO via ⁻CH₂—CN to give HOCH₂CH₂CN, which dehydrates to acrylonitrile (CH₂=CH—CN).',
    solutionSteps: [
      'The electron-withdrawing —C≡N stabilizes α-deprotonation to ⁻CH₂—CN (↔ CH₂=C=N⁻).',
      'Nucleophilic attack on HCHO yields HO—CH₂—CH₂—CN.',
      'Heating induces E1cB elimination of H₂O to form conjugated acrylonitrile, CH₂=CH—CN.',
    ],
    trapNote:
      'Remember that —C=O, —NO₂, and —C≡N all activate adjacent methyl/methylene protons toward aldol-type condensations with aldehydes.',
  },
  {
    id: 'c2-q177-alkene-ozonolysis-mesityl',
    pdfNumber: 'Q177',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Alkene P → Ozonolysis (Q + R) → Aldol Puzzle',
    prompt:
      'Alkene P undergoes (1) O₃ (2) Zn, H₂O to yield Q and R. Treating Q + R with NaOH, Δ forms mesityl oxide, while Q alone with Ba(OH)₂ gives Ph—CO—CH₂—C(OH)(Me)Ph. Identify P, Q, and R.',
    promptVisualKey: 'c2-u4-q177-prompt',
    solutionVisualKey: 'c2-u4-q177-sol',
    options: [
      {
        letter: 'A',
        label: 'P = 2-Methyl-3-phenylbut-2-ene (Ph(Me)C=C(Me)₂); Q = PhCOCH₃; R = CH₃COCH₃',
        sublabel: 'Self-aldol of Q gives PhCOCH₂C(OH)(Me)Ph; R gives mesityl oxide',
      },
      {
        letter: 'B',
        label: 'P = 1-Methyl-2-phenylethene; Q = PhCHO; R = CH₃CHO',
        sublabel: 'PhCHO cannot undergo self-aldol',
      },
      {
        letter: 'C',
        label: 'P = 2,3-Dimethylbut-2-ene; Q = CH₃COCH₃; R = HCHO',
        sublabel: 'No phenyl group in Q',
      },
      {
        letter: 'D',
        label: 'P = 2-Phenylpropene; Q = PhCOCH₃; R = HCHO',
        sublabel: 'HCHO cannot form mesityl oxide',
      },
    ],
    correctLetters: ['A'],
    hint: 'Cleaving Ph—CO—CH₂—C(OH)(Me)Ph via retro-aldol reveals Q = acetophenone (PhCOCH₃); mesityl oxide requires R = acetone (CH₃COCH₃)!',
    verdict:
      'Retro-aldol identifies Q as acetophenone (PhCOCH₃) and R as acetone (CH₃COCH₃); joining their carbonyl carbons backwards gives tetrasubstituted alkene P: Ph(Me)C=C(Me)₂.',
    solutionSteps: [
      'Self-aldol product Ph—CO—CH₂—C(OH)(Me)Ph disconnects across Cα—Cβ into two identical molecules of acetophenone → Q = PhCOCH₃.',
      'Mesityl oxide ((CH₃)₂C=CH—CO—CH₃) arises cleanly from self-aldol of acetone → R = CH₃COCH₃.',
      'Reconnecting the two carbonyl carbons (Ph(Me)C=O and O=C(Me)₂) by removing =O atoms reconstructs alkene P: 2-methyl-3-phenylbut-2-ene.',
    ],
    trapNote:
      'Work backwards symmetrically: two ketones Q + R stitch back into a single tetrasubstituted alkene C=C bond.',
  },
  {
    id: 'c2-q178-cyclopropanol-ring-open',
    pdfNumber: 'Q178',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '2-Acetylcyclopropan-1-ol Ring-Opening–Cyclization Cascade',
    prompt:
      'cis/trans-2-Acetylcyclopropan-1-ol (HO at C1, —COCH₃ at C3 of cyclopropane) is heated with NaOH (Δ). Identify the final 5-membered enone.',
    promptVisualKey: 'c2-u4-q178-prompt',
    solutionVisualKey: 'c2-u4-q178-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclopent-2-en-1-one (via ring opening to 4-oxopentanal)',
        sublabel: 'Donor–acceptor cyclopropanol pops open → intra-aldol',
        visualKey: 'c2-u4-q178-optA',
      },
      {
        letter: 'B',
        label: '2-Methylcyclobut-2-en-1-one',
        sublabel: '4-membered ring formation',
        visualKey: 'c2-u4-q178-optB',
      },
      {
        letter: 'C',
        label: 'Pentane-2,4-dione only (no ring closure)',
        sublabel: 'Cleaves at wrong C—C bond',
      },
      {
        letter: 'D',
        label: '2-Methylidenecyclopentanone',
        sublabel: 'Extra carbon not present',
      },
    ],
    correctLetters: ['A'],
    hint: 'Base deprotonates C1—OH, popping the strained C1—C3 bond (pushing electrons onto C3—C(=O)CH₃ as a resonance-stabilized enolate) to generate 4-oxopentanal!',
    verdict:
      'Base-promoted ring-opening converts 2-acetylcyclopropan-1-ol into 4-oxopentanal, which immediately cyclizes and dehydrates into cyclopent-2-en-1-one.',
    solutionSteps: [
      'Deprotonation of C1—OH forms a cyclopropoxide whose strained C1—C3 bond cleaves like a retro-aldol into O=CH—CH₂—CH₂—CO—CH₃ (4-oxopentanal).',
      'Under NaOH, Δ, the terminal —CH₃ enolizes and attacks the aldehyde —CHO five carbons away.',
      'E1cB dehydration of 3-hydroxycyclopentan-1-one delivers cyclopent-2-en-1-one.',
    ],
    trapNote:
      'A 1-hydroxy-2-acylcyclopropane is a masked 1,4-keto-aldehyde—always break the ring bond between C(OH) and C(C=O) first.',
  },
  {
    id: 'c2-q179-isobutyraldehyde-hcho',
    pdfNumber: 'Q179',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Isobutyraldehyde + Formaldehyde Cross-Aldol (1 : 1)',
    prompt:
      '2-Methylpropanal ((CH₃)₂CH—CHO) reacts with 1 eq formaldehyde (HCHO) in NaOH, Δ. What product is isolated from the cross-aldol step?',
    promptVisualKey: 'c2-u4-q179-prompt',
    solutionVisualKey: 'c2-u4-q179-sol',
    options: [
      {
        letter: 'A',
        label: '3-Hydroxy-2,2-dimethylpropanal: HOCH₂—C(CH₃)₂—CHO',
        sublabel: 'Only 1 α-H present → stops at aldol (zero α-H left for E1cB)',
      },
      {
        letter: 'B',
        label: '2,2-Dimethylprop-2-enal: CH₂=C(CH₃)₂—CHO',
        sublabel: 'Impossible pentavalent carbon',
      },
      {
        letter: 'C',
        label: '2-Methylbut-2-enal',
        sublabel: 'Wrong carbon skeleton',
      },
      {
        letter: 'D',
        label: 'Sodium isobutyrate + CH₃OH',
        sublabel: 'Aldol with HCHO precedes Cannizzaro when α-H exists',
      },
    ],
    correctLetters: ['A'],
    hint: 'Isobutyraldehyde has only ONE α-H on C2! Once that α-H adds to HCHO, C2 holds two methyls and a —CH₂OH, leaving ZERO hydrogens for dehydration.',
    verdict:
      'The single α-proton of 2-methylpropanal enolizes and adds to HCHO to give 3-hydroxy-2,2-dimethylpropanal, which stops without dehydrating because C2 lacks a second α-H.',
    solutionSteps: [
      'NaOH removes the lone α-proton of (CH₃)₂CH—CHO to generate (CH₃)₂C⁻—CHO.',
      'Attack onto HCHO gives HO—CH₂—C(CH₃)₂—CHO.',
      'Because C2 is now quaternary with zero hydrogens, E1cB dehydration cannot happen (leaving the β-hydroxy aldehyde intact unless excess HCHO triggers subsequent Cannizzaro reduction).',
    ],
    trapNote:
      'Never draw an alkene across a quaternary carbon—check the remaining α-H count before dehydrating any aldol!',
  },
  {
    id: 'c2-q180-three-way-ch3cho-hcho-phcho',
    pdfNumber: 'Q180',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Three-Way Mixture: CH₃CHO + HCHO + PhCHO',
    prompt:
      'An equimolar mixture of CH₃CHO (P), HCHO (Q), and PhCHO (R) is heated with NaOH. Which major cross-aldol product forms?',
    promptVisualKey: 'c2-u4-q180-prompt',
    solutionVisualKey: 'c2-u4-q180-sol',
    options: [
      {
        letter: 'A',
        label: 'Acrolein: CH₂=CH—CHO (P enolate attacks Q)',
        sublabel: 'Q (HCHO) beats R (PhCHO) & P (CH₃CHO) as electrophile',
      },
      {
        letter: 'B',
        label: 'Cinnamaldehyde: Ph—CH=CH—CHO (P enolate attacks R)',
        sublabel: 'PhCHO is less electrophilic than HCHO',
      },
      {
        letter: 'C',
        label: 'Crotonaldehyde: CH₃—CH=CH—CHO (P self-aldol)',
        sublabel: 'CH₃CHO is less electrophilic than HCHO',
      },
      {
        letter: 'D',
        label: 'PhCH₂OH + HCOONa only',
        sublabel: 'Dilute aldol kinetics beat Cannizzaro when α-H is present',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1: Which substrate has α-H? Only P (CH₃CHO)! Step 2: Which substrate is the fastest electrophile in the RDS? HCHO > CH₃CHO > PhCHO!',
    verdict:
      'Only CH₃CHO (P) can form an enolate, and it preferentially attacks the most electrophilic carbonyl in the pot—HCHO (Q)—to yield acrolein (CH₂=CH—CHO).',
    solutionSteps: [
      'Both HCHO (Q) and PhCHO (R) lack α-protons, so CH₃CHO (P) is the sole enolate donor (⁻CH₂—CHO).',
      'Compare electrophilicity toward ⁻CH₂—CHO: HCHO (zero +I alkyls, zero steric clash) >> CH₃CHO > PhCHO (resonance-stabilized aryl carbonyl).',
      'Attack on HCHO followed by heating gives HOCH₂CH₂CHO → CH₂=CH—CHO (acrolein).',
    ],
    trapNote:
      'Memorize this hierarchy: when HCHO and PhCHO compete for the same enolate, HCHO reacts much faster because it is unhindered and lacks phenyl +R donation.',
  },
  {
    id: 'c2-q181-three-way-ch3cho-hcho-acetone',
    pdfNumber: 'Q181',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Three-Way Mixture: CH₃CHO + HCHO + Acetone',
    prompt:
      'An equimolar mixture of CH₃CHO, HCHO, and acetone (CH₃COCH₃) is heated with NaOH. Which major cross-aldol product is formed?',
    promptVisualKey: 'c2-u4-q181-prompt',
    solutionVisualKey: 'c2-u4-q181-sol',
    options: [
      {
        letter: 'A',
        label: 'Acrolein: CH₂=CH—CHO (CH₃CHO enolate + HCHO)',
        sublabel: 'Aldehyde enolizes faster & HCHO is top electrophile',
      },
      {
        letter: 'B',
        label: 'Mesityl oxide: (CH₃)₂C=CH—CO—CH₃',
        sublabel: 'Ketone-to-ketone attack is the slowest pair',
      },
      {
        letter: 'C',
        label: 'Methyl vinyl ketone: CH₂=CH—CO—CH₃',
        sublabel: 'Requires acetone enolate to dominate over ethanal',
      },
      {
        letter: 'D',
        label: '4-Hydroxybutan-2-one only',
        sublabel: 'Fails to dehydrate under Δ',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃CHO is more acidic (smaller pKₐ, ~16.7 vs ~19.2 for acetone) and generates the primary aldehyde enolate faster, which traps super-electrophilic HCHO.',
    verdict:
      'Ethanal (lower pKₐ than acetone) forms the primary enolate cleanly and attacks the top electrophile HCHO to deliver acrolein (CH₂=CH—CHO).',
    solutionSteps: [
      'Acetaldehyde (pKₐ ≈ 16.7) deprotonates much more readily than acetone (pKₐ ≈ 19.2) because an aldehyde has lower carbonyl resonance donation.',
      'Among the three carbonyl acceptors, formaldehyde (HCHO) has the highest δ⁺ charge and zero steric hindrance.',
      'CH₃CHO enolate adds to HCHO and dehydrates under Δ to give CH₂=CH—CHO (acrolein).',
    ],
    trapNote:
      'Remember pKₐ order: aliphatic aldehydes (~17) are more acidic AND more electrophilic than dialkyl ketones (~19–20)!',
  },
  {
    id: 'c2-q182-cycloheptanolone-transannular',
    pdfNumber: 'Q182',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: '3-Hydroxycycloheptan-1-one Retro-Aldol & Ring Contraction',
    prompt:
      '3-Hydroxycycloheptan-1-one is heated with NaOH (Δ). After base-triggered retro-aldol cleavage (P) and thermodynamically favored re-cyclization (Q), what is the final product?',
    promptVisualKey: 'c2-u4-q182-prompt',
    solutionVisualKey: 'c2-u4-q182-sol',
    options: [
      {
        letter: 'A',
        label: '1-(Cyclopent-1-en-1-yl)ethan-1-one (5-ring α,β-unsaturated ketone)',
        sublabel: 'Retro-aldol → 6-oxoheptanal → C5 enolate closes 5-ring',
        visualKey: 'c2-u4-q182-optA',
      },
      {
        letter: 'B',
        label: 'Cyclohept-2-en-1-one (direct dehydration only)',
        sublabel: 'Strained 7-ring yields to more favorable 5-ring',
        visualKey: 'c2-u4-q182-optB',
      },
      {
        letter: 'C',
        label: '2-Methylcyclohex-2-en-1-one',
        sublabel: 'Incorrect connectivity from C5 attack',
      },
      {
        letter: 'D',
        label: '6-Oxoheptanoic acid (Cannizzaro product)',
        sublabel: 'Intramolecular 5-ring aldol dominates',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1: Retro-aldol breaks C2—C3 in 3-hydroxycycloheptan-1-one into 6-oxoheptanal (OHC—(CH₂)₄—CO—CH₃). Step 2: Now let internal C5 attack —CHO!',
    verdict:
      'Retro-aldol ring-opening gives 6-oxoheptanal (P), which re-closes through its internal C5 enolate onto C1(—CHO) to construct the stable 5-membered ring 1-(cyclopent-1-en-1-yl)ethan-1-one.',
    solutionSteps: [
      'Base deprotonates the C3—OH of 3-hydroxycycloheptan-1-one and cleaves the C2—C3 bond (retro-aldol) to release acyclic 6-oxoheptanal: OHC—(CH₂)₄—CO—CH₃ (P).',
      'Deprotonation at the internal α-methylene C5 (CH₂ next to COCH₃) places the carbanion 5 atoms from the super-electrophilic —CHO.',
      'Attack closes a 5-membered hydroxyketone that dehydrates via E1cB to 1-(cyclopent-1-en-1-yl)ethan-1-one.',
    ],
    trapNote:
      'Aldol is reversible! If a medium 7-membered β-hydroxy ketone can undergo retro-aldol into a linear keto-aldehyde that re-closes into a 5-membered enone, the 5-membered ring wins.',
  },
  {
    id: 'c2-q183-cyclodecanedione-transannular',
    pdfNumber: 'Q183',
    topic: 'c2-intra-cross-aldol',
    mode: 'single',
    title: 'Cyclodecane-1,6-dione Transannular 5,7-Bicyclic Closure',
    prompt:
      'Cyclodecane-1,6-dione reacts with NaOH under heating (Δ). Identify the transannular bicyclic α,β-unsaturated ketone formed.',
    promptVisualKey: 'c2-u4-q183-prompt',
    solutionVisualKey: 'c2-u4-q183-sol',
    options: [
      {
        letter: 'A',
        label: '5,7-Fused bicyclic enone (bicyclo[5.3.0]dec-1(7)-en-2-one)',
        sublabel: 'α-C2 attacks across ring to C6=O → 5-ring + 7-ring',
        visualKey: 'c2-u4-q183-optA',
      },
      {
        letter: 'B',
        label: '6,6-Fused bicyclic enone (decalone)',
        sublabel: 'Impossible from a 1,6-relationship in a 10-ring',
        visualKey: 'c2-u4-q183-optB',
      },
      {
        letter: 'C',
        label: '8,4-Fused bicyclic enone',
        sublabel: 'β-C3 does not enolize',
      },
      {
        letter: 'D',
        label: 'No transannular closure possible',
        sublabel: 'Misses 5-membered ring formation across the macrocycle',
      },
    ],
    correctLetters: ['A'],
    hint: 'Enolize C2 (next to C1=O) and bond it across the ring to C6=O! Count atoms in the two fused loops: C2–C3–C4–C5–C6 (5) and C1–C2–C6–C7–C8–C9–C10 (7).',
    verdict:
      'Transannular attack from α-C2 onto C6=O stitches cyclodecane-1,6-dione across the ring into a conjugated 5,7-fused bicyclic enone (hydroazulenone).',
    solutionSteps: [
      'Symmetric cyclodecane-1,6-dione has identical α-CH₂ groups at C2, C5, C7, and C10.',
      'Deprotonating C2 and attacking C6=O forms a transannular C2—C6 bond dividing the 10-ring into a 5-membered ring (C2–C6) and a 7-membered ring (C6–C10–C1–C2).',
      'Dehydration installs the tetrasubstituted C2=C6 double bond conjugated to C1=O.',
    ],
    trapNote:
      'Count carbons carefully along BOTH halves of the macrocycle—stitching a 10-membered 1,6-dione at C2—C6 always produces a 5,7-fused system, never 6,6.',
  },

  // ── LESSON 4.3: Haloform Reaction & β-Diketone Cleavage (29 Qs) ─────────────
  {
    id: 'c2-q184-acetone-bromoform',
    pdfNumber: 'Q184',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetone + Br₂ / NaOH (Bromoform Reaction)',
    prompt:
      'Propanone (acetone) is treated with Br₂ and aqueous NaOH. Which products are formed?',
    promptVisualKey: 'c2-u4-q184-prompt',
    solutionVisualKey: 'c2-u4-q184-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃COONa  +  CHBr₃',
        sublabel: 'Sodium acetate + Bromoform',
      },
      {
        letter: 'B',
        label: 'CH₃—CO—CH₂Br only',
        sublabel: 'Acidic α-monobromination product',
      },
      {
        letter: 'C',
        label: 'HCOONa  +  2 CHBr₃',
        sublabel: 'Wrong carbon cleavage stoichiometry',
      },
      {
        letter: 'D',
        label: 'No haloform reaction',
        sublabel: 'Acetone contains a CH₃—CO— unit',
      },
    ],
    correctLetters: ['A'],
    hint: 'One CH₃— becomes tri-brominated (—CBr₃) and leaves as CHBr₃; the remaining CH₃—CO— unit stays as carboxylate CH₃COONa.',
    verdict:
      'Acetone reacts with Br₂/NaOH via exhaustive α-bromination and acyl cleavage to form sodium acetate (CH₃COONa) + bromoform (CHBr₃).',
    solutionSteps: [
      'Enolization + bromination converts one methyl group of acetone step-by-step into CH₃—CO—CBr₃.',
      'Nucleophilic attack of OH⁻ on C=O expels ⁻CBr₃, yielding CH₃COOH + ⁻CBr₃.',
      'Rapid proton transfer produces CH₃COONa + CHBr₃.',
    ],
    trapNote:
      'Do not confuse basic haloform (Br₂/NaOH → CHBr₃ + CH₃COONa) with acidic α-bromination (Br₂/AcOH → CH₃COCH₂Br).',
  },
  {
    id: 'c2-q185-butanone-iodoform',
    pdfNumber: 'Q185',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Butan-2-one + NaOI (Iodoform Test)',
    prompt:
      'Butan-2-one (CH₃—CO—CH₂CH₃) reacts with NaOI (I₂ / NaOH). Identify the organic products.',
    promptVisualKey: 'c2-u4-q185-prompt',
    solutionVisualKey: 'c2-u4-q185-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃CH₂COONa  +  CHI₃↓',
        sublabel: 'Sodium propanoate + yellow iodoform precipitate',
      },
      {
        letter: 'B',
        label: 'CH₃COONa  +  CH₃CHI₂',
        sublabel: 'Cleaves the wrong C—C bond',
      },
      {
        letter: 'C',
        label: 'No haloform reaction',
        sublabel: 'Butan-2-one has a CH₃—CO— group',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂—CO—CI₃ (stops without cleavage)',
        sublabel: 'Tri-iodoketones rapidly cleave in NaOH',
      },
    ],
    correctLetters: ['A'],
    hint: 'Only a —CH₃ group attached to C=O can convert to —CI₃ and be expelled as CHI₃; the ethyl group stays attached as CH₃CH₂COONa.',
    verdict:
      'Butan-2-one gives a positive iodoform test: the α-CH₃ leaves as yellow CHI₃↓ while the propionyl fragment becomes CH₃CH₂COONa.',
    solutionSteps: [
      'Three iodinations turn the —CH₃ side of butan-2-one into CH₃CH₂—CO—CI₃.',
      'Hydroxide attacks C=O and expels ⁻CI₃.',
      'Acid–base transfer delivers sodium propanoate (CH₃CH₂COONa) + yellow CHI₃↓.',
    ],
    trapNote:
      'Although the α-CH₂ can iodinate slightly in equilibrium, it cannot form a trihalo-leaving group (—CX₃) without breaking a C—C bond; only the α-CH₃ converts to CHI₃.',
  },
  {
    id: 'c2-q186-ethanal-iodoform',
    pdfNumber: 'Q186',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetaldehyde + NaOI (The Only Positive Aldehyde)',
    prompt:
      'Ethanal (CH₃CHO) is treated with NaOI (I₂ / NaOH). Which products are isolated?',
    promptVisualKey: 'c2-u4-q186-prompt',
    solutionVisualKey: 'c2-u4-q186-sol',
    options: [
      {
        letter: 'A',
        label: 'HCOONa  +  CHI₃↓',
        sublabel: 'Sodium formate + yellow iodoform',
      },
      {
        letter: 'B',
        label: 'CH₃COONa  +  HI',
        sublabel: 'Simple oxidation without C—C cleavage',
      },
      {
        letter: 'C',
        label: 'No haloform reaction because ethanal is an aldehyde',
        sublabel: 'Ethanal DOES have CH₃—CO—',
      },
      {
        letter: 'D',
        label: 'CH₃CH(OH)CH₂CHO (aldol product dominates cleanly)',
        sublabel: 'Ignores halogenation cleavage',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃—C(=O)—H literally contains the CH₃—CO— structural requirement attached to H! What does H—C(=O)— become after —CI₃ leaves?',
    verdict:
      'Acetaldehyde is the ONLY aldehyde to give a positive haloform test, yielding sodium formate (HCOONa) + CHI₃↓.',
    solutionSteps: [
      'Acetaldehyde converts into chloral/iodal analogue CI₃—CHO.',
      'Hydroxide attacks the aldehyde carbonyl and expels ⁻CI₃.',
      'Proton exchange affords sodium formate (HCOONa) + yellow CHI₃↓.',
    ],
    trapNote:
      'Never assume aldehydes fail haloform—ethanal (CH₃CHO) contains CH₃—CO— and passes cleanly!',
  },
  {
    id: 'c2-q187-propanal-no-haloform',
    pdfNumber: 'Q187',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Propanal + NaOI (Negative Haloform Check)',
    prompt:
      'What happens when propanal (CH₃CH₂CHO) is tested with NaOI (I₂ / NaOH)?',
    promptVisualKey: 'c2-u4-q187-prompt',
    solutionVisualKey: 'c2-u4-q187-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform reaction (no CHI₃ precipitate)',
        sublabel: 'Lacks the required CH₃—CO— motif',
      },
      {
        letter: 'B',
        label: 'HCOONa + CHI₃↓',
        sublabel: 'Occurs only with ethanal',
      },
      {
        letter: 'C',
        label: 'CH₃COONa + CHI₃↓',
        sublabel: 'Methyl sits at β-carbon, not α to C=O',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂COONa + CHI₃↓',
        sublabel: 'Extrapolates acetone cleavage to an aldehyde',
      },
    ],
    correctLetters: ['A'],
    hint: 'In propanal (CH₃—CH₂—CHO), the methyl carbon is β (two carbons away from C=O), NOT attached directly to C=O!',
    verdict:
      'Propanal lacks a CH₃—CO— or CH₃—CH(OH)— group, so it gives a negative haloform test (no CHI₃ forms).',
    solutionSteps: [
      'Inspect the carbonyl neighbors in CH₃—CH₂—C(=O)H: the α-carbon is —CH₂—, not —CH₃.',
      'Even after α-di-iodination to CH₃—CI₂—CHO, no —CI₃ group can form to depart as CHI₃.',
      'Thus propanal gives NO haloform precipitate (allowing easy chemical distinction between ethanal and propanal).',
    ],
    trapNote:
      'NaOI distinguishes CH₃CHO (yellow CHI₃↓) from CH₃CH₂CHO (no precipitate).',
  },
  {
    id: 'c2-q188-acetophenone-iodoform',
    pdfNumber: 'Q188',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetophenone + NaOI (Aromatic Methyl Ketone)',
    prompt:
      'Acetophenone (Ph—CO—CH₃) is treated with NaOI. What are the organic products?',
    promptVisualKey: 'c2-u4-q188-prompt',
    solutionVisualKey: 'c2-u4-q188-sol',
    options: [
      {
        letter: 'A',
        label: 'PhCOONa  +  CHI₃↓',
        sublabel: 'Sodium benzoate + iodoform',
      },
      {
        letter: 'B',
        label: 'p-Iodoacetophenone only',
        sublabel: 'Electrophilic aromatic substitution requires I⁺/Lewis acid',
      },
      {
        letter: 'C',
        label: 'CH₃COONa  +  PhI',
        sublabel: 'Never expels Ph⁻ over ⁻CI₃',
      },
      {
        letter: 'D',
        label: 'No haloform reaction because Ph withdraws or conjugates',
        sublabel: 'Acetophenone reacts smoothly',
      },
    ],
    correctLetters: ['A'],
    hint: 'Ph—CO—CH₃ has an intact CH₃—CO— unit; after iodination to Ph—CO—CI₃, OH⁻ expels ⁻CI₃ to leave benzoate!',
    verdict:
      'Acetophenone undergoes clean iodoform cleavage to give sodium benzoate (PhCOONa) + yellow CHI₃↓.',
    solutionSteps: [
      'The α-CH₃ next to C=O tri-iodinates into Ph—CO—CI₃.',
      'Hydroxide attacks C=O and expels the stable ⁻CI₃ carbanion.',
      'Proton transfer yields PhCOONa + CHI₃↓ (distinguishing acetophenone from benzophenone Ph₂C=O and propiophenone PhCOEt).',
    ],
    trapNote:
      'Never expel a phenyl anion (pKₐ ≈ 43) when stable ⁻CI₃ (pKₐ ≈ 14) is attached to the carbonyl!',
  },
  {
    id: 'c2-q189-chloroacetone-chloroform',
    pdfNumber: 'Q189',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Chloroacetone + NaOCl: Which Side Leaves as CHCl₃?',
    prompt:
      '1-Chloropropan-2-one (CH₃—CO—CH₂Cl) reacts with NaOCl. Which side converts to CHCl₃ and what carboxylate salt remains?',
    promptVisualKey: 'c2-u4-q189-prompt',
    solutionVisualKey: 'c2-u4-q189-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃COONa + CHCl₃ (the —CH₂Cl side converts faster to —CCl₃)',
        sublabel: '—I effect of Cl makes —CH₂Cl protons vastly more acidic',
      },
      {
        letter: 'B',
        label: 'ClCH₂COONa + CHCl₃ (only the —CH₃ side halogenates)',
        sublabel: 'Ignores inductive acidification by —Cl',
      },
      {
        letter: 'C',
        label: 'No haloform reaction occurs',
        sublabel: 'Both α-sides carry 2–3 H',
      },
      {
        letter: 'D',
        label: 'CH₂Cl₂ + CH₃COONa',
        sublabel: 'Stops at dihalo stage',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare α-proton acidity: —CH₂Cl already has an electron-withdrawing —Cl atom! That side chlorinates rapidly to —CCl₃ and departs as CHCl₃.',
    verdict:
      'Inductive electron withdrawal by Cl makes —CH₂Cl vastly more acidic than —CH₃, converting it rapidly to —CCl₃ and cleaving it to CH₃COONa + CHCl₃.',
    solutionSteps: [
      'Compare α-C—H acidity between —CH₃ and —CH₂Cl: the −I effect of chlorine stabilizes the ⁻CHCl—CO—CH₃ carbanion dramatically.',
      'Further chlorination speeds up even more, transforming —CH₂Cl → —CHCl₂ → —CCl₃ while the CH₃ side stays intact.',
      'Hydroxide attacks C=O and expels ⁻CCl₃, producing CH₃COONa + CHCl₃.',
    ],
    trapNote:
      'Do not expect chloroacetate (ClCH₂COONa)—because each halogen accelerates subsequent halogenation at the SAME carbon, the —CH₂Cl carbon wins the race completely!',
  },
  {
    id: 'c2-q190-trichloroacetone-bleaching',
    pdfNumber: 'Q190',
    topic: 'c2-haloform',
    mode: 'single',
    title: '1,1,1-Trichloroacetone + Bleaching Powder (CaOCl₂)',
    prompt:
      '1,1,1-Trichloropropan-2-one (CH₃—CO—CCl₃) is treated with aqueous bleaching powder (Ca(OH)₂ / Ca(OCl)₂). Identify the calcium salt and haloform produced.',
    promptVisualKey: 'c2-u4-q190-prompt',
    solutionVisualKey: 'c2-u4-q190-sol',
    options: [
      {
        letter: 'A',
        label: '(CH₃COO)₂Ca  +  CHCl₃',
        sublabel: 'Calcium acetate + chloroform (Ca²⁺ balances two acetates)',
      },
      {
        letter: 'B',
        label: 'CH₃COOCa  +  CCl₄',
        sublabel: 'Incorrect Ca²⁺ valence & wrong haloalkane',
      },
      {
        letter: 'C',
        label: '(CCl₃COO)₂Ca  +  CHCl₃',
        sublabel: 'Cleaves the methyl end instead of pre-formed —CCl₃',
      },
      {
        letter: 'D',
        label: 'No reaction without added I₂',
        sublabel: '—CCl₃ is already ready to depart with OH⁻',
      },
    ],
    correctLetters: ['A'],
    hint: 'The substrate ALREADY has a —CCl₃ leaving group attached to CH₃—C=O, and Ca²⁺ from Ca(OH)₂ / bleaching powder is divalent!',
    verdict:
      'Hydroxide from bleaching powder attacks the carbonyl of CH₃—CO—CCl₃ directly to expel ⁻CCl₃, affording calcium acetate (CH₃COO)₂Ca + CHCl₃.',
    solutionSteps: [
      'CH₃—CO—CCl₃ already carries the preformed —CCl₃ leaving group.',
      'Aqueous bleaching powder provides Ca²⁺ and OH⁻ ions (plus OCl⁻).',
      'OH⁻ cleaves the C—CCl₃ bond to release CHCl₃ and acetic acid, which is neutralized by Ca(OH)₂ into (CH₃COO)₂Ca.',
    ],
    trapNote:
      'Watch the counter-ion! Bleaching powder provides divalent Ca²⁺, so write (CH₃COO)₂Ca rather than CH₃COONa.',
  },
  {
    id: 'c2-q191-pentane24dione-haloform',
    pdfNumber: 'Q191',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Pentane-2,4-dione + Excess I₂ / NaOH',
    prompt:
      'How many moles of CHI₃ and CH₃COONa are formed when 1 mole of pentane-2,4-dione (CH₃—CO—CH₂—CO—CH₃) reacts with excess I₂ / NaOH?',
    promptVisualKey: 'c2-u4-q191-prompt',
    solutionVisualKey: 'c2-u4-q191-sol',
    options: [
      {
        letter: 'A',
        label: '1 mol CHI₃  +  2 mol CH₃COONa',
        sublabel: 'Central active —CH₂— converts to CHI₃; both ends form acetate',
      },
      {
        letter: 'B',
        label: '2 mol CHI₃  +  1 mol NaOOC—CH₂—COONa',
        sublabel: 'Wrongly attacks outer methyls before active methylene',
      },
      {
        letter: 'C',
        label: '3 mol CHI₃  +  2 mol HCOONa',
        sublabel: 'Over-cleaves acetyl carbons',
      },
      {
        letter: 'D',
        label: 'No haloform reaction occurs',
        sublabel: 'β-diketones undergo rapid haloform cleavage',
      },
    ],
    correctLetters: ['A'],
    hint: 'The central —CH₂— between two carbonyls (pKₐ ≈ 9) ionizes millions of times faster than an outer —CH₃ (pKₐ ≈ 20)! It takes two iodines, cleaves from one C=O, takes a 3rd iodine, and leaves as CHI₃.',
    verdict:
      'In pentane-2,4-dione, the active central —CH₂— reacts first and ultimately becomes 1 mol CHI₃, leaving both terminal acetyl units as 2 mol CH₃COONa.',
    solutionSteps: [
      'The doubly α central —CH₂— (pKₐ ≈ 9) iodinates completely to CH₃—CO—CI₂—CO—CH₃.',
      'Hydroxide attacks one carbonyl to cleave the first C—C bond, yielding 1 mol CH₃COONa + CH₃—CO—CHI₂.',
      'Iodination of —CHI₂ to —CI₃ followed by a second OH⁻ cleavage releases a second CH₃COONa along with 1 mol CHI₃.',
    ],
    trapNote:
      'Do NOT say 2 mol CHI₃! Once the first acyl cleavage leaves —CI₂—COCH₃, the carbon already bearing two iodines gets the 3rd iodine and departs as ONE CHI₃.',
  },
  {
    id: 'c2-q192-heptane35dione-haloform',
    pdfNumber: 'Q192',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Heptane-3,5-dione + I₂ / NaOH (No CH₃CO Group, Still Positive!)',
    prompt:
      'Heptane-3,5-dione (CH₃CH₂—CO—CH₂*—CO—CH₂CH₃) has no CH₃—CO— groups at all. What happens when it is treated with excess I₂ / NaOH?',
    promptVisualKey: 'c2-u4-q192-prompt',
    solutionVisualKey: 'c2-u4-q192-sol',
    options: [
      {
        letter: 'A',
        label: '2 mol CH₃CH₂COONa  +  1 mol *CHI₃↓ (from the starred central —CH₂—)',
        sublabel: 'Active central methylene yields CHI₃ despite zero CH₃—CO— units',
      },
      {
        letter: 'B',
        label: 'No haloform reaction occurs because neither end has a CH₃—CO— group',
        sublabel: 'Trap ignoring doubly α-activated —CH₂—',
      },
      {
        letter: 'C',
        label: 'NaOOC—CH₂—COONa  +  2 CHI₃',
        sublabel: 'Ethyl ends cannot leave as CHI₃',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂—CO—CI₂—CO—CH₂CH₃ stops permanently without C—C cleavage',
        sublabel: 'Gem-diiododiketone readily cleaves with OH⁻',
      },
    ],
    correctLetters: ['A'],
    hint: 'Even without any CH₃—CO—, C4* is flanked by TWO C=O groups! Cleaving C3—C4* and adding a 3rd iodine converts C4* straight into *CHI₃.',
    verdict:
      'Heptane-3,5-dione gives a positive iodoform test: the doubly activated central —CH₂— (C4*) yields 1 mol *CHI₃↓ alongside 2 mol sodium propanoate.',
    solutionSteps: [
      'C4* (—CH₂— between two C=O groups) rapidly di-iodinates to Et—CO—CI₂—CO—Et.',
      'Hydroxide attacks C3=O and cleaves C3—C4* to yield 1 eq CH₃CH₂COONa + Et—CO—CHI₂.',
      'Third iodination at C4* gives Et—CO—CI₃, which cleaves to give the 2nd eq CH₃CH₂COONa + 1 eq *CHI₃↓.',
    ],
    trapNote:
      'Memorize this famous exception: 1,3-diketones with an unsubstituted —CH₂— give a positive iodoform test even when both terminal groups are ethyl, propyl, or phenyl!',
  },
  {
    id: 'c2-q193-cyclohexane13dione-haloform',
    pdfNumber: 'Q193',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Cyclohexane-1,3-dione + I₂ / NaOH Ring Cleavage',
    prompt:
      'Cyclohexane-1,3-dione reacts with excess I₂ / NaOH. Which products are formed?',
    promptVisualKey: 'c2-u4-q193-prompt',
    solutionVisualKey: 'c2-u4-q193-sol',
    options: [
      {
        letter: 'A',
        label: 'CHI₃↓  +  Disodium glutarate (NaOOC—CH₂CH₂CH₂—COONa)',
        sublabel: 'Active C2 carbon exits as CHI₃; C1, C6, C5, C4, C3 remain as C5 diacid salt',
        visualKey: 'c2-u4-q193-optA',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because it is cyclic',
        sublabel: 'Misses active C2 cleavage',
        visualKey: 'c2-u4-q193-optB',
      },
      {
        letter: 'C',
        label: 'CHI₃↓  +  Disodium adipate (C6 diacid salt)',
        sublabel: 'Forgets that 1 carbon leaves as CHI₃ (6 − 1 = 5)',
      },
      {
        letter: 'D',
        label: '2,2-Diiodocyclohexane-1,3-dione (no ring opening)',
        sublabel: 'OH⁻ opens 2,2-diiodo-1,3-dione cleanly',
      },
    ],
    correctLetters: ['A'],
    hint: 'The central C2 (—CH₂—) between C1=O and C3=O gets extruded as CHI₃ (6 ring carbons − 1 C = 5-carbon dicarboxylate)!',
    verdict:
      'Active C2 of cyclohexane-1,3-dione exits as CHI₃↓ while cleaving both C1—C2 and C2—C3 bonds to leave the 5-carbon diacid salt, disodium glutarate.',
    solutionSteps: [
      'C2 between the two carbonyls di-iodinates to 2,2-diiodocyclohexane-1,3-dione.',
      'Hydroxide attacks C1=O, opening the ring to NaOOC—CH₂CH₂CH₂—CO—CI₃ (after the 3rd iodination).',
      'Final OH⁻ cleavage expels CHI₃↓ and generates disodium glutarate (5 carbons total).',
    ],
    trapNote:
      'Always subtract the extruded CHI₃ carbon from the 6-membered ring: 6 − 1 = 5 carbons (glutarate), NOT 6 (adipate).',
  },
  {
    id: 'c2-q194-dimedone-haloform',
    pdfNumber: 'Q194',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Dimedone (5,5-Dimethylcyclohexane-1,3-dione) + I₂ / NaOH',
    prompt:
      'Dimedone (5,5-dimethylcyclohexane-1,3-dione) is treated with excess I₂ / NaOH. Identify the resulting organic products.',
    promptVisualKey: 'c2-u4-q194-prompt',
    solutionVisualKey: 'c2-u4-q194-sol',
    options: [
      {
        letter: 'A',
        label: 'CHI₃↓  +  NaOOC—CH₂—C(CH₃)₂—CH₂—COONa',
        sublabel: 'Active C2 leaves as CHI₃; gem-dimethyl remains at C3 of glutarate',
        visualKey: 'c2-u4-q194-optA',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because C5 is quaternary',
        sublabel: 'Quaternary C5 does NOT block active C2',
        visualKey: 'c2-u4-q194-optB',
      },
      {
        letter: 'C',
        label: '2 CHI₃↓  +  NaOOC—C(CH₃)₂—COONa',
        sublabel: 'Incorrectly breaks two carbons out of the ring',
      },
      {
        letter: 'D',
        label: 'NaOOC—CH₂—CH₂—COONa + (CH₃)₂CI₂',
        sublabel: 'Wrong carbon cleavage',
      },
    ],
    correctLetters: ['A'],
    hint: 'The two methyls sit at C5 (far side of the ring!), leaving active C2 (—CH₂— between C1=O and C3=O) completely free to exit as CHI₃.',
    verdict:
      'C2 extrudes as CHI₃↓ and the opened ring retains its 5,5-dimethyl backbone as disodium 3,3-dimethylpentanedioate.',
    solutionSteps: [
      'Dimedone still possesses the doubly active —CH₂— at C2 between C1=O and C3=O.',
      'Iodination + ring-opening acyl cleavage convert C2 into CHI₃↓.',
      'The remaining C1, C6, C5(Me₂), C4, C3 chain becomes NaOOC—CH₂—C(CH₃)₂—CH₂—COONa.',
    ],
    trapNote:
      'Check WHERE the gem-dimethyl group is placed! At C5 (dimedone), C2 still forms 1 CHI₃; at C3 (acyclic 3,3-dimethylpentane-2,4-dione), the active central CH₂ is gone.',
  },
  {
    id: 'c2-q195-33dimethylpentane24dione',
    pdfNumber: 'Q195',
    topic: 'c2-haloform',
    mode: 'single',
    title: '3,3-Dimethylpentane-2,4-dione + Excess I₂ / NaOH',
    prompt:
      'When 1 mole of 3,3-dimethylpentane-2,4-dione (CH₃—CO—C(CH₃)₂—CO—CH₃) reacts with excess I₂ / NaOH, what products are formed?',
    promptVisualKey: 'c2-u4-q195-prompt',
    solutionVisualKey: 'c2-u4-q195-sol',
    options: [
      {
        letter: 'A',
        label: '2 mol CHI₃↓  +  1 mol NaOOC—C(CH₃)₂—COONa',
        sublabel: 'C3 is blocked (0 H), so BOTH outer CH₃CO ends give CHI₃',
      },
      {
        letter: 'B',
        label: '1 mol CHI₃↓  +  2 mol CH₃COONa',
        sublabel: 'Requires an active central —CH₂—',
      },
      {
        letter: 'C',
        label: 'No haloform reaction because central carbon lacks α-H',
        sublabel: 'Outer CH₃—CO— groups are fully reactive!',
      },
      {
        letter: 'D',
        label: '1 mol CHI₃↓  +  1 mol CH₃COONa  +  (CH₃)₃CCOONa',
        sublabel: 'Only one side reacts',
      },
    ],
    correctLetters: ['A'],
    hint: 'Here C3 has NO hydrogens! Therefore, BOTH outer CH₃—CO— units behave as normal independent methyl ketones.',
    verdict:
      'With central C3 blocked by two methyls, both terminal acetyl groups undergo independent haloform cleavage to deliver 2 mol CHI₃↓ + disodium 2,2-dimethylmalonate.',
    solutionSteps: [
      'C3 carries two methyls and zero α-hydrogens, preventing cleavage at the center.',
      'Each outer CH₃—CO— end independently iodinates to —CO—CI₃ and cleaves cleanly.',
      'Result: 2 moles of CHI₃↓ + 1 mole of NaOOC—C(CH₃)₂—COONa.',
    ],
    trapNote:
      'Contrast pentane-2,4-dione (1 CHI₃) with 3,3-dimethylpentane-2,4-dione (2 CHI₃): removing the central CH₂ protons shifts the reaction completely to both outer methyls!',
  },
  {
    id: 'c2-q196-beta-ketoester-no-haloform',
    pdfNumber: 'Q196',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Ethyl Benzoylacetate (β-Keto Ester) + NaOCl',
    prompt:
      'How does the β-keto ester Ph—CO—CH₂—COOEt respond to aqueous NaOCl in a haloform test?',
    promptVisualKey: 'c2-u4-q196-prompt',
    solutionVisualKey: 'c2-u4-q196-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform (no CHCl₃ precipitate)',
        sublabel: 'Neither Ph nor ester —OEt provides a trihalomethyl leaving unit',
      },
      {
        letter: 'B',
        label: '1 mol CHCl₃ + PhCOONa + EtOCOONa',
        sublabel: 'Ester carboxyl resists nucleophilic C—C cleavage',
      },
      {
        letter: 'C',
        label: '1 mol CHCl₃ + PhCH₂COONa',
        sublabel: 'No —CHCl₃ origin',
      },
      {
        letter: 'D',
        label: '2 mol CHCl₃ + PhCOONa',
        sublabel: 'Incorrect stoichiometry',
      },
    ],
    correctLetters: ['A'],
    hint: 'Esters hydrolyze in aq. NaOH/NaOCl to resonance-stabilized carboxylate (—COO⁻), shutting down both —OEt displacement and C—C cleavage from that side!',
    verdict:
      'Ph—CO—CH₂—COOEt fails to produce haloform (no CHCl₃) because it lacks a CH₃—CO— unit and the ester hydrolyzes to non-electrophilic —COO⁻ rather than supporting a second C—C cleavage.',
    solutionSteps: [
      'A classic haloform-active β-dicarbonyl requires TWO ketone carbonyls (R—CO—CH₂—CO—R′) so OH⁻ can attack and cleave both flanking C—C bonds.',
      'In Ph—CO—CH₂—COOEt, basic hydrolysis converts —COOEt to —COO⁻, whose negative charge prevents nucleophilic cleavage of the central carbon.',
      'With neither a CH₃—CO— end nor two cleavable ketone carbonyls, no CHCl₃ is formed.',
    ],
    trapNote:
      'Distinguish β-diketones (CH₂ flanked by two ketones → positive haloform) from β-keto esters without a CH₃—CO— end (PhCOCH₂COOEt → negative haloform).',
  },
  {
    id: 'c2-q197-ethylacetate-no-haloform',
    pdfNumber: 'Q197',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Ethyl Acetate + NaOCl (Why Esters Fail Haloform)',
    prompt:
      'Why does ethyl acetate (CH₃—CO—OEt) give NO haloform with NaOCl despite containing a CH₃—CO— fragment?',
    promptVisualKey: 'c2-u4-q197-prompt',
    solutionVisualKey: 'c2-u4-q197-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform: +M resonance of —OEt and saponification to CH₃COO⁻ prevent —CX₃ formation & cleavage',
        sublabel: 'Also releases EtOH on hydrolysis (if slow, ester itself is inactive)',
      },
      {
        letter: 'B',
        label: 'Forms CHCl₃ + EtCOONa cleanly',
        sublabel: 'Esters do not react like methyl ketones',
      },
      {
        letter: 'C',
        label: 'Forms CH₃Cl + CH₃COONa',
        sublabel: 'Does not occur',
      },
      {
        letter: 'D',
        label: 'Forms CCl₃COOEt + CH₄',
        sublabel: 'No —CCl₃ formed on ester methyl',
      },
    ],
    correctLetters: ['A'],
    hint: 'Lone-pair resonance (+M) from —OEt kills carbonyl electrophilicity and raises α-pKₐ (~25), while aqueous base hydrolyzes it to unreactive CH₃COO⁻.',
    verdict:
      'Ethyl acetate gives no haloform reaction because —OEt resonance deactivates the ester carbonyl toward enolization and aqueous OH⁻ converts it into CH₃COO⁻.',
    solutionSteps: [
      'In carboxylic esters (CH₃—CO—OEt), oxygen lone-pair donation reduces both C=O electrophilicity and α-CH₃ acidity (pKₐ ≈ 25).',
      'Under aqueous NaOH/NaOCl, saponification produces CH₃COO⁻, whose negative charge further suppresses α-halogenation.',
      'Result: negative haloform test (no CHCl₃). (On the lecture slide, CH₃CO₂Et, CH₃COCl, and CH₃COOH all group together under "No Haloform".)',
    ],
    trapNote:
      'Carboxylic acid derivatives (—COOH, —COCl, —COOR′, —CONH₂) do NOT undergo the haloform reaction directly—only methyl aldehydes/ketones (and CH₃CH(OH)— alcohols) do!',
  },
  {
    id: 'c2-q198-acetylchloride-no-haloform',
    pdfNumber: 'Q198',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetyl Chloride + Aqueous NaOCl',
    prompt:
      'What is observed when acetyl chloride (CH₃—CO—Cl) is treated with aqueous NaOCl?',
    promptVisualKey: 'c2-u4-q198-prompt',
    solutionVisualKey: 'c2-u4-q198-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform reaction (rapid hydrolysis to CH₃COO⁻)',
        sublabel: 'Acyl SₙAE displacement of Cl⁻ beats α-chlorination',
      },
      {
        letter: 'B',
        label: 'CHCl₃ + HCOONa',
        sublabel: 'Acid chlorides fail the haloform test',
      },
      {
        letter: 'C',
        label: 'CH₃COONa + Cl₂O',
        sublabel: 'No Cl₂O generated',
      },
      {
        letter: 'D',
        label: 'CCl₃COCl as major isolated salt',
        sublabel: 'Aqueous OH⁻ hydrolyzes —COCl instantaneously',
      },
    ],
    correctLetters: ['A'],
    hint: 'Cl⁻ is an outstanding leaving group! Aqueous OH⁻ immediately attacks C=O and hydrolyzes CH₃COCl into unreactive acetate ion (CH₃COO⁻).',
    verdict:
      'Acetyl chloride undergoes instant hydrolysis in aqueous base to CH₃COO⁻ and gives NO haloform reaction.',
    solutionSteps: [
      'Hydroxide attacks the hyper-electrophilic acyl chloride carbonyl via SₙAE and expels Cl⁻ instantaneously.',
      'Neutralization yields resonance-stabilized CH₃COO⁻ (acetate).',
      'Negative charge on —COO⁻ prevents α-enolate formation, giving no haloform.',
    ],
    trapNote:
      'Never expect haloform from CH₃COCl in aqueous hypohalite—SₙAE hydrolysis to acetate happens before any α-halogenation.',
  },
  {
    id: 'c2-q199-aceticacid-no-haloform',
    pdfNumber: 'Q199',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetic Acid + NaOCl',
    prompt:
      'Acetic acid (CH₃—COOH) is mixed with NaOCl (excess NaOH). Does a haloform reaction occur?',
    promptVisualKey: 'c2-u4-q199-prompt',
    solutionVisualKey: 'c2-u4-q199-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform reaction (forms sodium acetate CH₃COO⁻ Na⁺)',
        sublabel: 'Acid–base deprotonation completely deactivates the methyl group',
      },
      {
        letter: 'B',
        label: 'Yields CHCl₃ + Na₂CO₃',
        sublabel: 'Carboxylates never form CHCl₃ in NaOCl',
      },
      {
        letter: 'C',
        label: 'Yields Cl₃C—COONa cleanly',
        sublabel: 'Requires HVZ (Red P / Cl₂), not aqueous NaOCl',
      },
      {
        letter: 'D',
        label: 'Yields H₂CO + NaCl',
        sublabel: 'Incorrect cleavage',
      },
    ],
    correctLetters: ['A'],
    hint: 'Acid–base transfer converts CH₃COOH instantly into CH₃COO⁻, whose negative charge blocks α-deprotonation.',
    verdict:
      'Acetic acid immediately neutralizes in NaOH/NaOCl to form CH₃COO⁻ and gives NO haloform reaction.',
    solutionSteps: [
      'OH⁻ immediately removes the carboxylic proton (pKₐ ≈ 4.8) to give CH₃COO⁻.',
      'Delocalized negative charge across —COO⁻ makes α-deprotonation and carbonyl addition impossible in water.',
      'Thus no CHCl₃ is produced.',
    ],
    trapNote:
      'Just because CH₃COOH contains CH₃—C=O does not make it haloform-active—an acidic —OH group immediately turns it into inert CH₃COO⁻.',
  },
  {
    id: 'c2-q200-triacetylmethane',
    pdfNumber: 'Q200',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Triacetylmethane ((CH₃CO)₃CH) + NaOCl',
    prompt:
      'When 1 mole of triacetylmethane ((CH₃CO)₃CH) reacts with excess aqueous NaOCl (or NaOI), what products form from the central methine carbon and the three acetyl groups?',
    promptVisualKey: 'c2-u4-q200-prompt',
    solutionVisualKey: 'c2-u4-q200-sol',
    options: [
      {
        letter: 'A',
        label: '1 mol CHCl₃  +  3 mol CH₃COONa',
        sublabel: 'Central CH halogenates & takes 3 C—C cleavages → 1 CHX₃ + 3 acetates',
      },
      {
        letter: 'B',
        label: '3 mol CHCl₃  +  1 mol HCOONa',
        sublabel: 'Incorrectly reverses central vs outer cleavage roles',
      },
      {
        letter: 'C',
        label: 'No haloform reaction because central C only has 1 H',
        sublabel: 'Cleavage steps reload halogen onto the central C',
      },
      {
        letter: 'D',
        label: '2 mol CHCl₃  +  2 mol CH₃COONa',
        sublabel: 'Total carbon count is 7 (3×2 + 1 = 7), not 4',
      },
    ],
    correctLetters: ['A'],
    hint: 'Central CH (pKₐ ≈ 6!) chlorinates first to (CH₃CO)₃C—Cl, then OH⁻ cleaves the 1st acetyl (giving CH₃COONa + (CH₃CO)₂CCl⁻) → 2nd chlorination → 2nd cleavage → 3rd!',
    verdict:
      'Sequential halogenation and acyl cleavage at the ultra-acidic central methine carbon turns all 3 acetyls into 3 mol CH₃COONa while extruding the central C as 1 mol haloform (CHCl₃).',
    solutionSteps: [
      'The lone proton on (CH₃CO)₃CH sits between three ketone carbonyls (pKₐ ≈ 5.8) and chlorinates immediately to (CH₃CO)₃C—Cl.',
      'Hydroxide attacks one acetyl C=O, expelling [(CH₃CO)₂CCl]⁻ alongside the 1st eq of CH₃COONa; chlorination + cleavage repeats twice more.',
      'After the 3rd acyl cleavage, the central carbon exits as 1 mol CHCl₃ alongside 3 mol CH₃COONa (total carbons: 1 + 3×2 = 7).',
    ],
    trapNote:
      'Track total carbons (7 C): 1 central carbon → 1 mol CHX₃; 3 outer CH₃CO— groups → 3 mol CH₃COONa!',
  },
  {
    id: 'c2-q201-ethanolic-nacl-electrolysis',
    pdfNumber: 'Q201',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Electrolysis of Ethanolic Solution of aq. NaCl',
    prompt:
      'When an ethanolic solution of aqueous NaCl is electrolyzed, which organic products are formed in the cell?',
    promptVisualKey: 'c2-u4-q201-prompt',
    solutionVisualKey: 'c2-u4-q201-sol',
    options: [
      {
        letter: 'A',
        label: 'CHCl₃  +  HCOONa',
        sublabel: 'Anode Cl₂ + Cathode NaOH = in-situ NaOCl → ethanolic chloroform',
      },
      {
        letter: 'B',
        label: 'CH₃CH₂Cl + NaOH only',
        sublabel: 'Alcohols do not substitute directly via NaCl electrolysis',
      },
      {
        letter: 'C',
        label: 'CH₃COONa + CCl₄',
        sublabel: 'Wrong carboxylate & haloalkane',
      },
      {
        letter: 'D',
        label: 'Only C₂H₆ (Kolbe electrolysis product)',
        sublabel: 'Kolbe requires carboxylate salt',
      },
    ],
    correctLetters: ['A'],
    hint: 'During electrolysis of aq. NaCl, Cl₂ gas evolves at the anode and NaOH forms at the cathode. What reagent do Cl₂ + NaOH form together with ethanol?',
    verdict:
      'Anode Cl₂ mixes with cathode NaOH to generate NaOCl in situ, which oxidizes ethanol to acetaldehyde and completes the haloform reaction to CHCl₃ + HCOONa.',
    solutionSteps: [
      'Electrolysis of aqueous NaCl generates Cl₂ at the anode and NaOH (+ H₂) at the cathode.',
      'Cl₂ + NaOH combine in solution to form sodium hypochlorite (NaOCl).',
      'NaOCl oxidizes CH₃CH₂OH → CH₃CHO and then carries out the chloroform reaction → CHCl₃ + HCOONa.',
    ],
    trapNote:
      'This is an industrial/classic electrochemical preparation of chloroform from ethanol and brine—watch how electrochemistry sets up haloform reagents in situ!',
  },
  {
    id: 'c2-q202-pentan3one-no-haloform',
    pdfNumber: 'Q202',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Pentan-3-one + NaOCl',
    prompt:
      'What is observed when pentan-3-one (CH₃CH₂—CO—CH₂CH₃) is warmed with NaOCl?',
    promptVisualKey: 'c2-u4-q202-prompt',
    solutionVisualKey: 'c2-u4-q202-sol',
    options: [
      {
        letter: 'A',
        label: 'No haloform reaction occurs',
        sublabel: 'Neither side of C=O carries a CH₃ group',
      },
      {
        letter: 'B',
        label: 'CH₃CH₂COONa + CHCl₃',
        sublabel: 'Impossible without a methyl ketone',
      },
      {
        letter: 'C',
        label: '2 CH₃COONa + CHCl₃',
        sublabel: '5 carbons cannot split that way',
      },
      {
        letter: 'D',
        label: 'CH₃CH₂CH(Cl)CH₂CH₃',
        sublabel: 'Does not reduce carbonyl',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare pentan-2-one (CH₃—CO—Pr, positive) with symmetric pentan-3-one (Et—CO—Et)! Does pentan-3-one have CH₃—CO—?',
    verdict:
      'Pentan-3-one has two ethyl arms (Et—CO—Et) and zero CH₃—CO— units, so it gives NO haloform reaction.',
    solutionSteps: [
      'A monoketone must carry at least one —CH₃ directly bonded to C=O to form a —CX₃ leaving group.',
      'Pentan-3-one has —CH₂CH₃ on both sides of C=O.',
      'Thus NaOCl distinguishes pentan-2-one (positive) from pentan-3-one (negative).',
    ],
    trapNote:
      'One of the highest-frequency exam pairs: pentan-2-one vs pentan-3-one with I₂/NaOH or NaOCl.',
  },
  {
    id: 'c2-q203-pyruvic-acid-haloform',
    pdfNumber: 'Q203',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Pyruvic Acid (2-Oxopropanoic Acid) + NaOCl',
    prompt:
      'Pyruvic acid (CH₃—CO—COOH) is treated with excess NaOCl. Which dicarboxylate salt and haloform form?',
    promptVisualKey: 'c2-u4-q203-prompt',
    solutionVisualKey: 'c2-u4-q203-sol',
    options: [
      {
        letter: 'A',
        label: 'Disodium oxalate (NaOOC—COONa)  +  CHCl₃',
        sublabel: 'Intact α-keto CH₃—CO— group cleaves cleanly to oxalate',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because it contains a —COOH group',
        sublabel: 'Unlike acetic acid, the ketone CH₃—CO— stays active',
      },
      {
        letter: 'C',
        label: 'Sodium malonate + CHCl₃',
        sublabel: 'Gives 3-carbon diacid instead of 2-carbon oxalate',
      },
      {
        letter: 'D',
        label: 'Sodium acetate + CO₂ only',
        sublabel: 'Misses chlorination at α-CH₃',
      },
    ],
    correctLetters: ['A'],
    hint: 'Even after NaOH neutralizes —COOH to —COO⁻, pyruvic acid STILL retains an intact methyl ketone unit CH₃—CO—!',
    verdict:
      'Pyruvic acid undergoes clean haloform cleavage at its ketone CH₃—CO— unit to produce disodium oxalate (NaOOC—COONa) + CHCl₃.',
    solutionSteps: [
      'Base converts pyruvic acid into pyruvate (CH₃—CO—COO⁻).',
      'Unlike acetate, pyruvate retains an electrophilic ketone C=O attached to a methyl group, which chlorinates to Cl₃C—CO—COO⁻.',
      'Hydroxide attacks the ketone C=O and expels ⁻CCl₃, leaving oxalate dianion (NaOOC—COONa) + CHCl₃.',
    ],
    trapNote:
      'Acetic acid fails because —COOH has no separate ketone; pyruvic acid passes because its CH₃ sits on a ketone carbonyl next to —COOH.',
  },
  {
    id: 'c2-q204-isopropanol-haloform',
    pdfNumber: 'Q204',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Propan-2-ol (Isopropanol) + NaOI',
    prompt:
      'Isopropyl alcohol (CH₃—CH(OH)—CH₃) is warmed with NaOI. What are the final organic products?',
    promptVisualKey: 'c2-u4-q204-prompt',
    solutionVisualKey: 'c2-u4-q204-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃COONa  +  CHI₃↓',
        sublabel: 'NaOI oxidizes CH₃CH(OH)CH₃ → acetone → iodoform',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because no C=O is present initially',
        sublabel: 'Forgets the mild oxidizing power of NaOX / X₂ + OH⁻',
      },
      {
        letter: 'C',
        label: 'HCOONa  +  2 CHI₃↓',
        sublabel: 'Only 1 methyl can leave as CHI₃',
      },
      {
        letter: 'D',
        label: '(CH₃)₂CHI',
        sublabel: 'Alcohols do not substitute to iodide in base',
      },
    ],
    correctLetters: ['A'],
    hint: 'Hypohalite (NaOI / NaOCl / NaOBr) is both an oxidant and a halogenating base: it oxidizes CH₃—CH(OH)—R to CH₃—CO—R first!',
    verdict:
      'NaOI oxidizes propan-2-ol into acetone, which immediately undergoes the iodoform reaction to yield CH₃COONa + yellow CHI₃↓.',
    solutionSteps: [
      'Any alcohol with the CH₃—CH(OH)— motif is oxidized by NaOI (via a hypohalite ester intermediate) to the corresponding CH₃—CO— carbonyl.',
      'Propan-2-ol oxidizes cleanly to propanone (acetone).',
      'Acetone reacts with excess NaOI to afford CH₃COONa + CHI₃↓.',
    ],
    trapNote:
      'Remember both structural patterns that pass the haloform test: CH₃—CO—(H/C) AND CH₃—CH(OH)—(H/C)!',
  },
  {
    id: 'c2-q205-ethanol-haloform',
    pdfNumber: 'Q205',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Ethanol + NaOI (Only Positive 1° Alcohol)',
    prompt:
      'Ethanol (CH₃CH₂OH) reacts with NaOI (I₂ / NaOH). Which organic products form?',
    promptVisualKey: 'c2-u4-q205-prompt',
    solutionVisualKey: 'c2-u4-q205-sol',
    options: [
      {
        letter: 'A',
        label: 'HCOONa  +  CHI₃↓',
        sublabel: 'Oxidizes to CH₃CHO → sodium formate + CHI₃↓',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because it is a 1° alcohol',
        sublabel: 'Ethanol uniquely contains CH₃—CH(OH)—H',
      },
      {
        letter: 'C',
        label: 'CH₃COONa  +  CHI₃↓',
        sublabel: 'Ethanol only has 2 carbons (1 becomes CHI₃, 1 becomes HCOONa)',
      },
      {
        letter: 'D',
        label: 'CH₃I  +  HCOONa',
        sublabel: 'Gives triiodomethane CHI₃, not CH₃I',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃—CH₂—OH oxidizes via NaOI to CH₃—CHO (ethanal)! One carbon becomes CHI₃, leaving 1 carbon as HCOONa.',
    verdict:
      'Ethanol is the sole primary alcohol giving a positive iodoform test, affording sodium formate (HCOONa) + yellow CHI₃↓.',
    solutionSteps: [
      'NaOI oxidizes CH₃CH₂OH (which fits CH₃—CH(OH)—H) to acetaldehyde (CH₃CHO).',
      'Three α-iodinations turn CH₃CHO into iodal (CI₃—CHO).',
      'Hydroxide cleavage generates HCOONa + CHI₃↓ (distinguishing ethanol cleanly from methanol and propan-1-ol!).',
    ],
    trapNote:
      'Neither methanol (CH₃OH) nor propan-1-ol (CH₃CH₂CH₂OH) passes—ethanol is the ONLY 1° alcohol that forms iodoform!',
  },
  {
    id: 'c2-q206-2butanol-haloform',
    pdfNumber: 'Q206',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Butan-2-ol + NaOI',
    prompt:
      'When butan-2-ol (CH₃—CH(OH)—CH₂CH₃) is treated with NaOI, what products are formed?',
    promptVisualKey: 'c2-u4-q206-prompt',
    solutionVisualKey: 'c2-u4-q206-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃CH₂COONa  +  CHI₃↓',
        sublabel: 'Oxidizes to butan-2-one → propanoate + CHI₃↓',
      },
      {
        letter: 'B',
        label: 'No haloform reaction',
        sublabel: 'Butan-2-ol contains CH₃—CH(OH)—',
      },
      {
        letter: 'C',
        label: 'CH₃COONa  +  CHI₃↓',
        sublabel: 'Loses a carbon from the ethyl arm',
      },
      {
        letter: 'D',
        label: 'Butanoic acid + NaI',
        sublabel: '4-carbon chain breaks at C1—C2',
      },
    ],
    correctLetters: ['A'],
    hint: 'Butan-2-ol oxidizes to butan-2-one first; then C1 (CH₃) leaves as CHI₃ and C2–C4 form sodium propanoate.',
    verdict:
      'NaOI oxidizes butan-2-ol to butan-2-one, then cleaves C1—C2 to deliver sodium propanoate (CH₃CH₂COONa) + yellow CHI₃↓.',
    solutionSteps: [
      'CH₃—CH(OH)—CH₂CH₃ undergoes oxidation by NaOI to CH₃—CO—CH₂CH₃.',
      'The α-methyl (C1) tri-iodinates into CI₃—CO—CH₂CH₃.',
      'Hydroxide cleavage furnishes CH₃CH₂COONa + CHI₃↓.',
    ],
    trapNote:
      'Check carbon counts: 4 carbons − 1 (CHI₃) = 3-carbon carboxylate (propanoate), NOT 2-carbon acetate.',
  },
  {
    id: 'c2-q207-1phenylethanol-haloform',
    pdfNumber: 'Q207',
    topic: 'c2-haloform',
    mode: 'single',
    title: '1-Phenylethanol + NaOI',
    prompt:
      '1-Phenylethanol (Ph—CH(OH)—CH₃) reacts with NaOI. Which products are formed?',
    promptVisualKey: 'c2-u4-q207-prompt',
    solutionVisualKey: 'c2-u4-q207-sol',
    options: [
      {
        letter: 'A',
        label: 'PhCOONa  +  CHI₃↓',
        sublabel: 'Oxidizes to acetophenone → sodium benzoate + CHI₃↓',
      },
      {
        letter: 'B',
        label: 'No haloform reaction (only PhCOCH₃ reacts)',
        sublabel: '2° methyl carbinols oxidize in situ to methyl ketones',
      },
      {
        letter: 'C',
        label: 'PhCH₂COONa  +  CHI₃↓',
        sublabel: 'Inserts extra methylene carbon',
      },
      {
        letter: 'D',
        label: 'Benzyl alcohol + HCOONa',
        sublabel: 'Wrong oxidation product',
      },
    ],
    correctLetters: ['A'],
    hint: 'Ph—CH(OH)—CH₃ oxidizes to acetophenone (Ph—CO—CH₃), which we already saw cleaves into PhCOONa + CHI₃.',
    verdict:
      '1-Phenylethanol oxidizes under NaOI to acetophenone and yields sodium benzoate (PhCOONa) + yellow CHI₃↓.',
    solutionSteps: [
      'NaOI oxidizes the secondary methyl carbinol Ph—CH(OH)—CH₃ into Ph—CO—CH₃.',
      'The methyl group converts to —CI₃ → Ph—CO—CI₃.',
      'Cleavage yields PhCOONa + CHI₃↓ (distinguishing 1-phenylethanol from 2-phenylethanol PhCH₂CH₂OH!).',
    ],
    trapNote:
      'NaOI cleanly distinguishes Ph—CH(OH)CH₃ (positive CHI₃↓) from its isomer Ph—CH₂CH₂OH (negative).',
  },
  {
    id: 'c2-q208-pentane24diol-haloform',
    pdfNumber: 'Q208',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Pentane-2,4-diol + Excess NaOI',
    prompt:
      '1 mole of pentane-2,4-diol (CH₃—CH(OH)—CH₂—CH(OH)—CH₃) reacts with excess NaOI. Identify the exact products and molar stoichiometry.',
    promptVisualKey: 'c2-u4-q208-prompt',
    solutionVisualKey: 'c2-u4-q208-sol',
    options: [
      {
        letter: 'A',
        label: '1 mol CHI₃↓  +  2 mol CH₃COONa',
        sublabel: 'Oxidizes to pentane-2,4-dione → central CH₂ becomes CHI₃',
      },
      {
        letter: 'B',
        label: '2 mol CHI₃↓  +  1 mol NaOOC—CH₂—COONa',
        sublabel: 'Assumes outer methyls react faster than central CH₂ of diketone',
      },
      {
        letter: 'C',
        label: 'No haloform reaction occurs',
        sublabel: 'Both alcohols oxidize readily to a β-diketone',
      },
      {
        letter: 'D',
        label: '1 mol CHI₃↓  +  1 mol CH₃CH₂CH₂COONa',
        sublabel: 'Cleaves only one carbonyl',
      },
    ],
    correctLetters: ['A'],
    hint: 'Oxidation turns pentane-2,4-diol into pentane-2,4-dione (CH₃—CO—CH₂—CO—CH₃)! Now recall which carbon gives CHI₃ in pentane-2,4-dione.',
    verdict:
      'NaOI first oxidizes pentane-2,4-diol into pentane-2,4-dione, whose doubly activated central —CH₂— converts to 1 mol CHI₃↓ alongside 2 mol CH₃COONa.',
    solutionSteps: [
      'Both secondary alcohol centers oxidize via NaOI into pentane-2,4-dione (CH₃—CO—CH₂—CO—CH₃).',
      'As in Q191, the central —CH₂— (C3) ionizes and iodinates vastly faster than the outer methyls.',
      'Successive iodination and double acyl cleavage yield 1 mol CHI₃↓ + 2 mol CH₃COONa.',
    ],
    trapNote:
      'Watch out for the common trap of counting "two CH₃—CH(OH)— ends = 2 CHI₃"! In a 2,4-diol, oxidation builds a β-diketone whose central CH₂ intercepts the reaction to give only 1 mol CHI₃.',
  },
  {
    id: 'c2-q209-pinacolyl-alcohol-haloform',
    pdfNumber: 'Q209',
    topic: 'c2-haloform',
    mode: 'single',
    title: '3,3-Dimethylbutan-2-ol (Pinacolyl Alcohol) + NaOI',
    prompt:
      '3,3-Dimethylbutan-2-ol ((CH₃)₃C—CH(OH)—CH₃) reacts with NaOI. What are the organic products?',
    promptVisualKey: 'c2-u4-q209-prompt',
    solutionVisualKey: 'c2-u4-q209-sol',
    options: [
      {
        letter: 'A',
        label: '(CH₃)₃C—COONa  +  CHI₃↓',
        sublabel: 'Oxidizes to pinacolone → sodium pivalate + CHI₃↓',
      },
      {
        letter: 'B',
        label: 'No haloform reaction due to tert-butyl steric hindrance',
        sublabel: 'Still oxidizes & forms —CI₃ on the unhindered methyl side',
      },
      {
        letter: 'C',
        label: 'CH₃COONa  +  (CH₃)₃CI',
        sublabel: 'Never expels tert-butyl anion',
      },
      {
        letter: 'D',
        label: '2,3-Dimethylbut-2-ene (Wagner–Meerwein rearrangement)',
        sublabel: 'Only occurs with strong aqueous acid (H⁺), not basic NaOI',
      },
    ],
    correctLetters: ['A'],
    hint: 'Under basic NaOI conditions, no carbocation rearrangement occurs—the 2° alcohol simply oxidizes to pinacolone (t-Bu—CO—CH₃) and cleaves on the CH₃ side.',
    verdict:
      '3,3-Dimethylbutan-2-ol oxidizes cleanly to pinacolone and gives a positive iodoform test: sodium pivalate ((CH₃)₃C—COONa) + yellow CHI₃↓.',
    solutionSteps: [
      'Basic NaOI oxidizes the —CH(OH)CH₃ group without carbocation rearrangement to pinacolone, (CH₃)₃C—CO—CH₃.',
      'The methyl group iodinates to (CH₃)₃C—CO—CI₃.',
      'OH⁻ cleavage produces sodium pivalate ((CH₃)₃C—COONa) + CHI₃↓.',
    ],
    trapNote:
      'Unlike acidic dehydration (where pinacolyl alcohol rearranges), basic NaOI keeps the tert-butyl skeleton completely intact.',
  },
  {
    id: 'c2-q210-cac2-11step-stoich',
    pdfNumber: 'Q210',
    topic: 'c2-haloform',
    mode: 'numerical',
    title: '11-Step CaC₂ → Benzene Yield & Mass Calculation',
    prompt:
      'Starting from 12.8 g of pure CaC₂ (M = 64 g/mol), follow the 11-step sequence through benzene → acetophenone → PhCOONa → PhCONH₂ → PhNH₂ → PhN₂⁺ (70% yield) → PhCN → PhCOCH₃ → PhCOONa (80% yield) → soda-lime decarboxylation to P (benzene, M = 78 g/mol). Assuming 100% yield in all other steps, calculate the mass x (in g) of P obtained.',
    promptVisualKey: 'c2-u4-q210-prompt',
    solutionVisualKey: 'c2-u4-q210-sol',
    options: [],
    correctLetters: [],
    numericalAnswer: 2.912,
    numericalTolerance: 0.02,
    numericalUnit: 'g',
    hint: 'Find moles of CaC₂ (12.8 / 64 = 0.2 mol) → acetylene (0.2 mol) → benzene (0.2 / 3 mol). Notice the carbon framework returns to benzene! Multiply by step yields 0.70 × 0.80 × 78 g/mol.',
    verdict:
      '0.2 mol CaC₂ yields 0.2/3 mol benzene in step 2; tracking the intact aromatic ring through 70% and 80% yield steps recovers (0.2/3) × 0.7 × 0.8 × 78 = 2.912 g of benzene (P).',
    solutionSteps: [
      'Initial moles of CaC₂ = 12.8 g / 64 g·mol⁻¹ = 0.2 mol → hydrolysis gives 0.2 mol C₂H₂ → trimerization (3 C₂H₂ → C₆H₆) gives 0.2 / 3 mol benzene.',
      'Steps (3)–(10) functionalize and cycle the ring (acetophenone → NaOI benzoate → amide → Hofmann aniline → diazonium [70%] → PhCN → MeMgBr/H₂O acetophenone → Br₂/NaOH benzoate [80%]).',
      'Step (11) NaOH/CaO, Δ decarboxylates PhCOONa back into benzene (P, M = 78 g/mol). Total mass x = (0.2 / 3) × (70/100) × (80/100) × 78 = 0.2 × 0.7 × 0.8 × 26 = 2.912 g.',
    ],
    trapNote:
      'Do not lose the factor of 1/3 when 3 moles of acetylene trimerize into 1 mole of benzene in Step (2)!',
  },
  {
    id: 'c2-q211-acetone-br2-stoich',
    pdfNumber: 'Q211',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Acetone + Br₂ / NaOH Molar Ratio Cases (1:3 vs 1:2 vs 1:1)',
    prompt:
      '1 mole of acetone is treated with excess NaOH and (i) 3 mol Br₂, (ii) 2 mol Br₂, or (iii) 1 mol Br₂. How many moles of bromoform (CHBr₃) form in cases (i), (ii), and (iii) respectively?',
    promptVisualKey: 'c2-u4-q211-prompt',
    solutionVisualKey: 'c2-u4-q211-sol',
    options: [
      {
        letter: 'A',
        label: '1 mol,  2/3 mol,  and  1/3 mol CHBr₃',
        sublabel: 'Br₂ is limiting in (ii) & (iii) since 3 mol Br₂ are needed per CHBr₃',
      },
      {
        letter: 'B',
        label: '1 mol,  0 mol,  and  0 mol CHBr₃',
        sublabel: 'Incorrectly assumes remaining acetone stops at mono-/dibromoacetone',
      },
      {
        letter: 'C',
        label: '1 mol,  1 mol,  and  1 mol CHBr₃',
        sublabel: 'Violates Br atom conservation',
      },
      {
        letter: 'D',
        label: '3 mol,  2 mol,  and  1 mol CHBr₃',
        sublabel: '1 mol acetone can produce at most 1 mol CHBr₃',
      },
    ],
    correctLetters: ['A'],
    hint: 'Each successive bromination on a ketone is MUCH faster than the first! So every Br₂ molecule gets channeled immediately into completing full tri-bromination & cleavage for a fraction of the acetone.',
    verdict:
      'Because each α-Br accelerates the next bromination, 1 mol acetone + n mol Br₂ (for n ≤ 3) converts n/3 moles cleanly into CHBr₃, giving 1, 2/3, and 1/3 mol CHBr₃.',
    solutionSteps: [
      'Balanced haloform stoichiometry: 1 CH₃COCH₃ + 3 Br₂ + 4 NaOH → 1 CHBr₃ + 1 CH₃COONa + 3 NaBr + 3 H₂O.',
      'Crucial kinetic fact: because Br is inductively electron-withdrawing (−I), bromoacetone enolizes faster than acetone, and dibromoacetone faster still—so reaction does NOT stall at CH₃COCH₂Br!',
      'Instead, Br₂ is the limiting reagent: 3 mol Br₂ → 1 mol CHBr₃; 2 mol Br₂ → 2/3 mol CHBr₃; 1 mol Br₂ → 1/3 mol CHBr₃ (leaving excess acetone unreacted).',
    ],
    trapNote:
      'Avoid the "0 mol CHBr₃ when Br₂ < 3 eq" misconception! Unlike equilibrium statistics, basic α-halogenation is autocatalytic/accelerating (−I effect), pushing reacting molecules all the way to CHBr₃ + CH₃COONa.',
  },
  {
    id: 'c2-q212-lactic-acid-haloform',
    pdfNumber: 'Q212',
    topic: 'c2-haloform',
    mode: 'single',
    title: 'Lactic Acid (2-Hydroxypropanoic Acid) + NaOI',
    prompt:
      'Lactic acid (CH₃—CH(OH)—COOH) reacts with NaOI. What organic products form?',
    promptVisualKey: 'c2-u4-q212-prompt',
    solutionVisualKey: 'c2-u4-q212-sol',
    options: [
      {
        letter: 'A',
        label: 'Disodium oxalate (NaOOC—COONa)  +  CHI₃↓',
        sublabel: 'Oxidizes to pyruvic acid → oxalate + iodoform',
      },
      {
        letter: 'B',
        label: 'No haloform reaction because —COOH deactivates the molecule',
        sublabel: 'The separate CH₃—CH(OH)— group still reacts',
      },
      {
        letter: 'C',
        label: 'CH₃COONa  +  CO₂ only',
        sublabel: 'Does not decarboxylate without cleaving C2—C3',
      },
      {
        letter: 'D',
        label: 'Sodium lactate only',
        sublabel: 'Forgets NaOI oxidizes 2° alcohols',
      },
    ],
    correctLetters: ['A'],
    hint: 'Lactic acid carries the exact CH₃—CH(OH)— motif! NaOI oxidizes it first to pyruvic acid (CH₃—CO—COOH), which you solved in Q203.',
    verdict:
      'NaOI oxidizes lactic acid into pyruvic acid and cleaves it into disodium oxalate (NaOOC—COONa) + yellow CHI₃↓.',
    solutionSteps: [
      'Even after neutralization to lactate (CH₃—CH(OH)—COO⁻), the CH₃—CH(OH)— moiety oxidizes cleanly with NaOI to pyruvate (CH₃—CO—COO⁻).',
      'Iodination of the ketone α-CH₃ produces CI₃—CO—COO⁻.',
      'Hydroxide cleavage yields disodium oxalate (NaOOC—COONa) + CHI₃↓.',
    ],
    trapNote:
      'Both lactic acid (CH₃CH(OH)COOH) and pyruvic acid (CH₃COCOOH) test positive with NaOI and form sodium oxalate + CHI₃↓.',
  },
];
