import type { McqQuestion } from './mcqQuestionsData';

/**
 * Exhaustive backfill for Q76–Q105 (excluding heading Q79 and questions already
 * present in MCQ_QUESTIONS_CORE). Zero Wolff–Kishner questions are included.
 */
export const MCQ_BACKFILL_Q76_TO_Q105: readonly McqQuestion[] = [
  /* ========================================================================
     ACYL DERIVATIVES & RINGS BACKFILL (Q83)
     ======================================================================== */
  {
    id: 'q83',
    pdfNumber: 'Q83',
    topic: 'acyl-derivatives',
    mode: 'single',
    title: 'Ring Opening & Intramolecular Aldol of an α-Methylene-γ-Lactone',
    prompt:
      'Predict the major cyclic product when 5-methylenedihydrofuran-2(3H)-one reacts with (1) CH₃MgBr (1 eq) followed by (2) NH₄Cl workup.',
    promptVisualKey: 'q83-prompt',
    solutionVisualKey: 'q83-sol',
    options: [
      {
        letter: 'A',
        label: '3-Hydroxy-3-methylcyclopentan-1-one',
        sublabel: 'Lactone opens to methyl-ketone enolate, which closes a 5-membered ring',
        visualKey: 'q83-opt-a',
      },
      {
        letter: 'B',
        label: 'Hexane-2,5-dione',
        sublabel: 'Acyclic tautomer without intramolecular ring closure',
        visualKey: 'q83-opt-b',
      },
      {
        letter: 'C',
        label: '5-Methyl-5-methylenedihydrofuran-2-ol',
        sublabel: 'Lactol without C—O cleavage',
        visualKey: 'q83-opt-c',
      },
      {
        letter: 'D',
        label: '4-Hydroxy-4-methylcyclohexan-1-one',
        sublabel: 'Wrong ring size (6-membered instead of 5)',
        visualKey: 'q83-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃MgBr attacks the lactone C=O and expels an enolate oxygen (C=CH₂ attached to O); the resulting carbon enolate sits 5 atoms away from the new methyl ketone!',
    verdict:
      'Attack of 1 eq CH₃MgBr opens the enol-lactone into an α-enolate tethered to a methyl ketone, which undergoes 5-exo-trig intramolecular aldol cyclization to 3-hydroxy-3-methylcyclopentan-1-one.',
    solutionSteps: [
      'CH₃ᵟ⁻ attacks the lactone carbonyl C=O; collapse of the tetrahedral intermediate cleaves the ring C—O bond to release an enolate: CH₂=C(O⁻)—CH₂—CH₂—CO—CH₃.',
      'In its carbanion resonance form (⁻CH₂—CO—CH₂—CH₂—CO—CH₃), the nucleophilic terminal CH₂⁻ is positioned to form a strain-free 5-membered ring by attacking the methyl ketone C=O.',
      'Protonation with mild NH₄Cl affords 3-hydroxy-3-methylcyclopentan-1-one.',
    ],
    trapNote:
      'Unlike an ordinary γ-lactone (whose leaving group is a simple alkoxide), an enol-lactone releases a nucleophilic enolate that immediately cyclizes onto the newly formed ketone.',
  },

  /* ========================================================================
     NITRILES, ACIDS & ACID–BASE BACKFILL (Q86a)
     ======================================================================== */
  {
    id: 'q86a',
    pdfNumber: 'Q86(a)',
    topic: 'nitriles-acids-amides',
    mode: 'single',
    title: 'Counting Moles of CH₃MgBr on a Polyfunctional Bicyclic Substrate',
    prompt:
      'Find the TOTAL number of moles of CH₃MgBr completely consumed by 1 mole of the shown bicyclic compound containing —NH₂, —CHO, —SO₃H, —COOH, —COCl, —SH, and a cyclic carbonate ring.',
    promptVisualKey: 'q86a-prompt',
    solutionVisualKey: 'q86a-sol',
    options: [
      {
        letter: 'A',
        label: '8 moles of CH₃MgBr',
        sublabel: 'Under-counts the cyclic carbonate (needs 3 eq, not 1)',
      },
      {
        letter: 'B',
        label: '9 moles of CH₃MgBr',
        sublabel: 'Misses 1 equivalent at —COCl or cyclic carbonate',
      },
      {
        letter: 'C',
        label: '10 moles of CH₃MgBr',
        sublabel: '4 Acid–Base sites + 6 π* addition/substitution sites',
      },
      {
        letter: 'D',
        label: '11 moles of CH₃MgBr',
        sublabel: 'Counts 2 acidic protons on —NH₂ (only 1 reacts cleanly at room temp)',
      },
    ],
    correctLetters: ['C'],
    hint: 'Sum every site separately: Acid–Base (—NH₂, —SO₃H, —COOH, —SH = 1 eq each) plus π* additions (—CHO = 1, —COCl = 2, cyclic carbonate = 3).',
    verdict:
      'One mole of this substrate consumes exactly 10 moles of CH₃MgBr: 4 moles for Acid–Base deprotonation and 6 moles for carbonyl nucleophilic additions/substitutions.',
    solutionSteps: [
      'Acid–Base (AB) sites = 4 eq total: —NH₂ (1 eq, stops at —NH⁻), —SO₃H (1 eq), —COOH (1 eq, stops at —COO⁻), and —SH (1 eq).',
      'Carbonyl π* sites = 6 eq total: —CHO (1 eq), —COCl (2 eq: SₙAE + addition), and the 6-membered cyclic carbonate —O—CO—O— (3 eq: two SₙAE ring-opening steps + final ketone addition).',
      'Total moles of CH₃MgBr consumed = 4 (AB) + 6 (π*) = 10 moles.',
    ],
    trapNote:
      'Remember two classic counting rules: (1) a cyclic carbonate has TWO —OR leaving groups so it consumes 3 equivalents of Grignard, and (2) —NH₂ consumes 1 equivalent (forming —NH⁻) under standard conditions.',
  },

  /* ========================================================================
     ORGANOMETALLICS & SYNTHESIS BACKFILL
     (Q76–78, Q80–81, Q87a, Q87b, Q103, Q104, Q105)
     ======================================================================== */
  {
    id: 'q76-78',
    pdfNumber: 'Q76–Q78',
    topic: 'organometallics',
    mode: 'single',
    title: 'Transmetallation of Excess CH₃MgCl with ZnCl₂, CuCl & PbCl₄',
    prompt:
      'Predict the organometallic products when excess CH₃MgCl reacts separately with ZnCl₂ (Q76), CuCl (Q77), and PbCl₄ (Q78).',
    promptVisualKey: 'q76-prompt',
    solutionVisualKey: 'q76-sol',
    options: [
      {
        letter: 'A',
        label: 'Q76 → (CH₃)₂Zn  |  Q77 → CH₃Cu  |  Q78 → (CH₃)₄Pb',
        sublabel: 'Complete Cl-for-CH₃ ligand exchange conserving each metal oxidation state',
      },
      {
        letter: 'B',
        label: 'Q76 → CH₃ZnCl  |  Q77 → (CH₃)₂CuLi  |  Q78 → (CH₃)₂PbCl₂',
        sublabel: 'Incomplete substitution; no lithium is present',
      },
      {
        letter: 'C',
        label: 'Q76 → (CH₃)₂Zn  |  Q77 → (CH₃)₂Cu  |  Q78 → (CH₃)₂Pb',
        sublabel: 'Wrong oxidation states for Cu(I) and Pb(IV)',
      },
      {
        letter: 'D',
        label: 'Q76 → Zn + C₂H₆  |  Q77 → Cu + C₂H₆  |  Q78 → Pb + 2 C₂H₆',
        sublabel: 'Transmetallation forms organometallics rather than free metals',
      },
    ],
    correctLetters: ['A'],
    hint: 'Mg is more electropositive than Zn, Cu, and Pb—so excess CH₃MgCl replaces every Cl ligand on each metal chloride with a CH₃ group.',
    verdict:
      'Excess CH₃MgCl transmetallates ZnCl₂ to dimethylzinc (CH₃)₂Zn, CuCl to methylcopper CH₃Cu, and PbCl₄ to tetramethyllead (CH₃)₄Pb.',
    solutionSteps: [
      'Q76: 2 CH₃MgCl + ZnCl₂ → (CH₃)₂Zn + 2 MgCl₂ (dialkylzinc synthesis).',
      'Q77: CH₃MgCl + CuCl → CH₃Cu + MgCl₂ (organocopper(I); with excess MeLi this would continue to Gilman reagent).',
      'Q78: 4 CH₃MgCl + PbCl₄ → (CH₃)₄Pb + 4 MgCl₂ (tetramethyllead).',
    ],
    trapNote:
      'Match the stoichiometry strictly to the chloride count on the metal salt: ZnCl₂ takes 2 methyls, CuCl takes 1, and PbCl₄ takes 4.',
  },
  {
    id: 'q80-81',
    pdfNumber: 'Q80–Q81',
    topic: 'organometallics',
    mode: 'single',
    title: 'Hydrodechlorination & Mono-Deuteration of Chlorobenzene',
    prompt:
      'Select the exact reagent sequences to convert chlorobenzene into benzene (Q80) and into monodeuterobenzene (C₆H₅D, Q81) using Mg/Et₂O with H₂O or D₂O.',
    promptVisualKey: 'q80-prompt',
    solutionVisualKey: 'q80-sol',
    options: [
      {
        letter: 'A',
        label: 'Q80: (1) Mg/Et₂O, (2) H₂O  |  Q81: (1) Mg/Et₂O, (2) D₂O',
        sublabel: 'PhCl → PhMgCl, then protic (H⁺) or deuteric (D⁺) quench',
      },
      {
        letter: 'B',
        label: 'Q80: (1) H₂O, (2) Mg/Et₂O  |  Q81: (1) D₂O, (2) Mg/Et₂O',
        sublabel: 'Adding water first prevents Grignard formation',
      },
      {
        letter: 'C',
        label: 'Q80: (1) Mg/Et₂O, (2) D₂O  |  Q81: (1) Mg/Et₂O, (2) H₂O',
        sublabel: 'Swapped H₂O and D₂O workups',
      },
      {
        letter: 'D',
        label: 'Chlorobenzene cannot form a Grignard reagent under any conditions',
        sublabel: 'Aryl chlorides form PhMgCl in anhydrous ether/THF',
      },
    ],
    correctLetters: ['A'],
    hint: 'Always generate the dry Grignard reagent (PhMgCl) in Step 1 first, then add the desired isotope source (H₂O or D₂O) in Step 2.',
    verdict:
      'Forming PhMgCl in Step 1 followed by H₂O (Q80) gives benzene, while quenching with D₂O (Q81) selectively installs deuterium at the former C—Cl carbon.',
    solutionSteps: [
      'Step 1 (dry ether/THF): Mg inserts into Ph—Cl to produce phenylmagnesium chloride (PhMgCl).',
      'Q80 Step 2: Quenching PhMgCl with H₂O transfers H⁺ → C₆H₆ (benzene).',
      'Q81 Step 2: Quenching PhMgCl with D₂O transfers D⁺ → C₆H₅D (monodeuterobenzene).',
    ],
    trapNote:
      'Contrast Q80–Q81 with Q82 (1-bromo-4-chlorobenzene): when both Br and Cl are on the same ring, Mg selectively inserts into the weaker C—Br bond first.',
  },
  {
    id: 'q87a',
    pdfNumber: 'Q87(a)',
    topic: 'organometallics',
    mode: 'single',
    title: 'Multi-Step Ring Expansion & Stereospecific Alkene Synthesis (P → Q)',
    prompt:
      'In the sequence from cyclopentane: (1) Br₂/hν, (2) Mg/Et₂O, (3) CH₃CHO, (4) H₂SO₄, Δ → [P]; then [P] → (1) BH₃/THF, (2) H₂O₂/NaOH, (3) SOCl₂, (4) EtONa, Δ → [Q]. Identify alkenes P and Q.',
    promptVisualKey: 'q87a-prompt',
    solutionVisualKey: 'q87a-sol',
    options: [
      {
        letter: 'A',
        label: 'P = 1-Methylcyclohexene  |  Q = 3-Methylcyclohexene',
        sublabel: 'Carbocation 5→6 ring expansion gives P; syn-HBO + SOCl₂ + anti-E2 gives Q',
        visualKey: 'q87a-opt-a',
      },
      {
        letter: 'B',
        label: 'P = Vinylcyclopentane  |  Q = 1-Methylcyclohexene',
        sublabel: 'Misses 5→6 carbocation ring expansion during H₂SO₄, Δ dehydration',
        visualKey: 'q87a-opt-b',
      },
      {
        letter: 'C',
        label: 'P = 1-Methylcyclohexene  |  Q = 1-Methylcyclohexene',
        sublabel: 'Misses stereochemical anti-periplanar requirement in E2 of cis-2-methylcyclohexyl chloride',
        visualKey: 'q87a-opt-c',
      },
      {
        letter: 'D',
        label: 'P = Ethylidenecyclopentane  |  Q = Methylenecyclohexane',
        sublabel: 'Ring expansion relieves cyclopentane strain and forms a 3° carbocation',
        visualKey: 'q87a-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Trace the 2° carbocation on 1-cyclopentylethanol (ring expansion 5→6 to 3° carbocation → P), then track stereochemistry carefully: syn-hydroboration gives trans-alcohol, SOCl₂ (with inversion/retention check → cis-chloride via SN2), and anti-E2 can ONLY remove H at C3!',
    verdict:
      'Acid dehydration expands the 5-membered ring to P = 1-methylcyclohexene; hydroboration–oxidation, chlorination to cis-2-methylcyclohexyl chloride, and anti-E2 then afford Q = 3-methylcyclohexene.',
    solutionSteps: [
      'Cyclopentane → (1) Br₂/hν → bromocyclopentane → (2) Mg/Et₂O → c-C₅H₉MgBr → (3) CH₃CHO → 1-cyclopentylethanol.',
      '(4) H₂SO₄, Δ forms the 2° carbocation adjacent to the 5-ring, which undergoes 1,2-alkyl shift (5→6 ring expansion) + hydride shift to the 3° 1-methylcyclohexyl cation → Zaitsev loss of H⁺ gives P = 1-methylcyclohexene.',
      'Syn hydroboration–oxidation of P installs —OH and —H cis (so —CH₃ and —OH are trans). Converting trans-2-methylcyclohexanol to cis-2-methylcyclohexyl chloride places Cl and C2-H syn, blocking Zaitsev E2 at C2.',
      'Anti-periplanar E2 with EtONa/Δ therefore eliminates exclusively toward C3, yielding Q = 3-methylcyclohexene.',
    ],
    trapNote:
      'This classic multistep problem tests BOTH ring expansion (5→6 to get P) and anti-periplanar E2 stereochemistry (cis-2-methylcyclohexyl chloride gives Hofmann-like 3-methylcyclohexene, NOT 1-methylcyclohexene).',
  },
  {
    id: 'q87b',
    pdfNumber: 'Q87(b)',
    topic: 'organometallics',
    mode: 'single',
    title: 'Ozonolysis (R) & Allylic Monobromination Count of 3-Methylcyclohexene (Q)',
    prompt:
      'Continuing from Q = 3-methylcyclohexene: identify the reductive ozonolysis product R (O₃/Zn, H₂O) and the TOTAL number of allylic monobrominated products (including stereoisomers) formed with NBS / hν.',
    promptVisualKey: 'q87b-prompt',
    solutionVisualKey: 'q87b-sol',
    options: [
      {
        letter: 'A',
        label: 'R = 2-Methylhexanedial (racemic R/S)  |  NBS/hν → 12 total products',
        sublabel: 'Two allylic radicals resonate to 4 distinct bromo-alkenes: 2 + 4 + 2 + 4 = 12',
      },
      {
        letter: 'B',
        label: 'R = 6-Oxoheptanal  |  NBS/hν → 4 total products',
        sublabel: '6-Oxoheptanal comes from 1-methylcyclohexene, not 3-methylcyclohexene',
      },
      {
        letter: 'C',
        label: 'R = 2-Methylhexanedial  |  NBS/hν → 6 total products',
        sublabel: 'Misses allylic resonance delocalization of both radicals',
      },
      {
        letter: 'D',
        label: 'R = 3-Methylhexanedial  |  NBS/hν → 8 total products',
        sublabel: 'Wrong methyl position on the dialdehyde',
      },
    ],
    correctLetters: ['A'],
    hint: '3-Methylcyclohexene has TWO distinct allylic positions (C3 tertiary and C6 secondary). Each radical has 2 resonance contributors → 4 structural bromo-alkenes; count the stereoisomers of each!',
    verdict:
      'Reductive ozonolysis cleaves the C1=C2 bond of 3-methylcyclohexene to chiral 2-methylhexanedial (R/S), and NBS/hν produces 12 total stereoisomeric allylic bromides (2 + 4 + 2 + 4).',
    solutionSteps: [
      'Ozonolysis of 3-methylcyclohexene (C1=C2) opens the ring into a 6-carbon dialdehyde bearing the methyl group on C2: OHC—CH(CH₃)—(CH₂)₃—CHO (2-methylhexanedial, chiral R/S pair).',
      'Allylic radical at C3 (3°): bromination at C3 gives 3-bromo-3-methylcyclohexene (1*, 2); its resonance partner gives 3-bromo-1-methylcyclohexene (1*, 2).',
      'Allylic radical at C6 (2°): bromination at C6 gives 6-bromo-3-methylcyclohexene (2*, 4); its resonance partner gives 4-bromo-3-methylcyclohexene (2*, 4).',
      'Total NBS monobrominated products = 2 + 2 + 4 + 4 = 12.',
    ],
    trapNote:
      'Never forget allylic radical resonance in NBS bromination—abstracting H from C3 or C6 delocalizes the radical across three carbons, doubling the structural products from 2 to 4.',
  },
  {
    id: 'q103',
    pdfNumber: 'Q103',
    topic: 'organometallics',
    mode: 'multiple',
    title: 'Retrosynthesis of 2-Methyl-1-phenylpropan-2-ol via Grignard Addition',
    prompt:
      'Select ALL valid (Carbonyl Compound + RMgX) combinations that synthesize 2-methyl-1-phenylpropan-2-ol after aqueous workup.',
    promptVisualKey: 'q103-prompt',
    solutionVisualKey: 'q103-sol',
    options: [
      {
        letter: 'A',
        label: 'Acetone + PhCH₂MgX',
        sublabel: 'Disconnect the benzyl (—CH₂Ph) bond',
        visualKey: 'q103-opt-a',
      },
      {
        letter: 'B',
        label: '1-Phenylpropan-2-one (PhCH₂COCH₃) + CH₃MgX',
        sublabel: 'Disconnect one of the two identical methyl bonds',
        visualKey: 'q103-opt-b',
      },
      {
        letter: 'C',
        label: 'Propanal + PhMgX',
        sublabel: 'Gives a 2° alcohol (1-phenylpropan-1-ol)',
        visualKey: 'q103-opt-c',
      },
      {
        letter: 'D',
        label: 'Acetophenone + (CH₃)₂CHMgX',
        sublabel: 'Attaches Ph directly to the carbinol carbon',
        visualKey: 'q103-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Count the DISTINCT alkyl/aryl groups on the C—OH carbon of 2-methyl-1-phenylpropan-2-ol: two groups are identical (—CH₃, —CH₃) and one is benzyl (—CH₂Ph), so there are exactly 2 ketone + RMgX routes.',
    verdict:
      'Because two substituents on the carbinol carbon are identical methyl groups and the third is benzyl, exactly two Grignard routes work: Acetone + PhCH₂MgX and Phenylacetone + CH₃MgX.',
    solutionSteps: [
      'Inspect the three carbon groups bonded to the carbinol C—OH: —CH₃, —CH₃, and —CH₂Ph (only 2 distinct types of groups).',
      'Disconnection 1 (break C—CH₂Ph): Acetone (CH₃COCH₃) + PhCH₂MgX → 2-methyl-1-phenylpropan-2-ol.',
      'Disconnection 2 (break C—CH₃): 1-Phenylpropan-2-one (PhCH₂COCH₃) + CH₃MgX → 2-methyl-1-phenylpropan-2-ol.',
      'The other two routes have wrong carbon skeletons (one gives a 2° alcohol; the other puts Ph directly on C—OH).',
    ],
    trapNote:
      'Compare Q102 (3 distinct R groups → 3 routes) with Q103 (2 identical Me groups + 1 benzyl → 2 routes).',
  },
  {
    id: 'q104',
    pdfNumber: 'Q104',
    topic: 'organometallics',
    mode: 'multiple',
    title: 'Intermolecular & Intramolecular Grignard Routes to 1-Methylcyclohexan-1-ol',
    prompt:
      'Select ALL valid Grignard pathways (followed by aqueous workup) that synthesize 1-methylcyclohexan-1-ol.',
    promptVisualKey: 'q104-prompt',
    solutionVisualKey: 'q104-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohexanone + CH₃MgX',
        sublabel: 'Intermolecular disconnection of the exocyclic C—CH₃ bond',
        visualKey: 'q104-opt-a',
      },
      {
        letter: 'B',
        label: 'Intramolecular cyclization of XMg—(CH₂)₅—CO—CH₃',
        sublabel: 'Disconnect an endocyclic C1—C2 ring bond (6-exo-trig)',
        visualKey: 'q104-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclopentanone + CH₃CH₂MgX',
        sublabel: 'Gives 1-ethylcyclopentan-1-ol (5-membered ring)',
        visualKey: 'q104-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclohexanecarbaldehyde + CH₃MgX',
        sublabel: 'Gives 1-cyclohexylethanol (2° alcohol)',
        visualKey: 'q104-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'You can disconnect the exocyclic methyl bond (intermolecular) OR disconnect one of the two symmetric ring bonds attached to C1—OH (intramolecular 6-membered cyclization)!',
    verdict:
      'Both intermolecular addition of CH₃MgX to cyclohexanone and intramolecular 6-membered cyclization of XMg—(CH₂)₅—CO—CH₃ produce 1-methylcyclohexan-1-ol.',
    solutionSteps: [
      'Exocyclic C—CH₃ disconnection: Cyclohexanone + CH₃MgX → 1-methylcyclohexan-1-ol.',
      'Endocyclic C1—C2 disconnection: Opening one ring bond adjacent to C1—OH yields a 7-carbon keto-Grignard XMg—(CH₂)₅—CO—CH₃, which closes a 6-membered ring onto C=O to form 1-methylcyclohexan-1-ol.',
      'The remaining two routes do not produce a 6-membered tertiary methyl alcohol.',
    ],
    trapNote:
      'Most students spot Cyclohexanone + CH₃MgX immediately but forget the endocyclic ring-bond disconnection (intramolecular Grignard cyclization).',
  },
  {
    id: 'q105',
    pdfNumber: 'Q105',
    topic: 'organometallics',
    mode: 'single',
    title: 'Identifying the Grignard Reagent for Butan-2-ol from Acetaldehyde',
    prompt:
      'Which Grignard reagent (RMgX) reacts with acetaldehyde (CH₃—CHO) followed by aqueous workup to produce butan-2-ol?',
    promptVisualKey: 'q105-prompt',
    solutionVisualKey: 'q105-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃CH₂MgX (Ethylmagnesium halide)',
        sublabel: 'Supplies the 2-carbon ethyl group to CH₃—CH(OH)—',
      },
      {
        letter: 'B',
        label: 'CH₃MgX (Methylmagnesium halide)',
        sublabel: 'Would give propan-2-ol (3 carbons)',
      },
      {
        letter: 'C',
        label: 'CH₃CH₂CH₂MgX (n-Propylmagnesium halide)',
        sublabel: 'Would give pentan-2-ol (5 carbons)',
      },
      {
        letter: 'D',
        label: '(CH₃)₂CHMgX (Isopropylmagnesium halide)',
        sublabel: 'Would give 3-methylbutan-2-ol',
      },
    ],
    correctLetters: ['A'],
    hint: 'CH₃—CHO contributes the CH₃—CH(OH)— fragment (2 carbons); subtract that from 4-carbon butan-2-ol to identify R.',
    verdict:
      'Ethylmagnesium halide (CH₃CH₂MgX) adds an ethyl group to acetaldehyde (CH₃—CHO) to yield butan-2-ol after aqueous workup.',
    solutionSteps: [
      'Acetaldehyde (CH₃—CHO) supplies the CH₃—CH(OH)— half of the secondary alcohol.',
      'The remaining alkyl group attached to the carbinol carbon in butan-2-ol (CH₃—CH(OH)—CH₂CH₃) is ethyl (—CH₂CH₃).',
      'Hence RMgX must be CH₃CH₂MgX (EtMgX).',
    ],
    trapNote:
      'Always map the aldehyde R′—CH=O directly to the R′—CH(OH)— unit in the product so you never miscount carbons.',
  },

  /* ========================================================================
     METALLIC HYDRIDES BACKFILL (Q92, Q93, Q94, Q95, Q99, Q101)
     ======================================================================== */
  {
    id: 'q92',
    pdfNumber: 'Q92',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Reduction of a Secondary Amide (N-Methylacetamide) with LAH or B₂H₆',
    prompt:
      'Predict the major product when N-methylacetamide (CH₃—CO—NH—CH₃) is reduced with LiAlH₄ or B₂H₆ followed by workup.',
    promptVisualKey: 'q92-prompt',
    solutionVisualKey: 'q92-sol',
    options: [
      {
        letter: 'A',
        label: 'N-Methylethylamine (CH₃—CH₂—NH—CH₃, 2° amine)',
        sublabel: 'Amide C=O converts cleanly into —CH₂—',
        visualKey: 'q92-opt-a',
      },
      {
        letter: 'B',
        label: 'Ethanol + Methylamine',
        sublabel: 'C—N bond is NOT cleaved during amide hydride reduction',
        visualKey: 'q92-opt-b',
      },
      {
        letter: 'C',
        label: 'Ethylamine (1° amine)',
        sublabel: 'N-methyl substituent is retained',
        visualKey: 'q92-opt-c',
      },
      {
        letter: 'D',
        label: 'N-Ethylacetamide',
        sublabel: 'Does not preserve C=O',
        visualKey: 'q92-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both LiAlH₄ and B₂H₆ replace the amide carbonyl oxygen (=O) with two hydrogens (—CH₂—) while keeping all N-substituents intact.',
    verdict:
      'LiAlH₄ and B₂H₆ both reduce the secondary amide CH₃CONHCH₃ cleanly to the secondary amine CH₃CH₂NHCH₃ (N-methylethylamine).',
    solutionSteps: [
      'Hydride reduction of any amide (1°, 2°, or 3°) with LiAlH₄ or B₂H₆ converts —C(=O)—NR₁R₂ directly into —CH₂—NR₁R₂.',
      'Replacing =O with H₂ on CH₃—CO—NH—CH₃ yields CH₃—CH₂—NH—CH₃ (2° amine) with the C—N bond untouched.',
    ],
    trapNote:
      'Keep the degree rule handy: 1° amide → 1° amine (Q33), 2° amide → 2° amine (Q92), and 3° amide → 3° amine (Q91).',
  },
  {
    id: 'q93',
    pdfNumber: 'Q93',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Four-Step Benzene Sequence: Blanc Chloromethylation + AgCN + LiAlH₄',
    prompt:
      'Predict the final product when benzene is treated sequentially with: (1) HCHO / HCl, ZnCl₂; (2) AgCN; (3) LiAlH₄; (4) H₂O.',
    promptVisualKey: 'q93-prompt',
    solutionVisualKey: 'q93-sol',
    options: [
      {
        letter: 'A',
        label: 'N-Methylbenzylamine (Ph—CH₂—NH—CH₃, 2° amine)',
        sublabel: 'AgCN forms isocyanide PhCH₂—NC, which LAH reduces to a 2° amine',
        visualKey: 'q93-opt-a',
      },
      {
        letter: 'B',
        label: '2-Phenylethan-1-amine (Ph—CH₂—CH₂—NH₂, 1° amine)',
        sublabel: 'That would require KCN (nitrile), NOT covalent AgCN',
        visualKey: 'q93-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzyl alcohol (Ph—CH₂—OH)',
        sublabel: 'AgCN substitutes Cl with —NC, not —OH',
        visualKey: 'q93-opt-c',
      },
      {
        letter: 'D',
        label: 'N-Methylaniline (Ph—NH—CH₃)',
        sublabel: 'Drops the benzylic —CH₂— carbon installed in Step 1',
        visualKey: 'q93-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Watch Step (2): covalent AgCN attacks via nitrogen to give an ISOCYANIDE (PhCH₂—NC), and LiAlH₄ reduces R—NC to R—NH—CH₃ (2° amine)!',
    verdict:
      'Blanc chloromethylation gives PhCH₂Cl, covalent AgCN converts it into benzyl isocyanide (PhCH₂—NC), and LiAlH₄ reduces the isocyanide to N-methylbenzylamine (PhCH₂NHCH₃).',
    solutionSteps: [
      '(1) HCHO / HCl, ZnCl₂ (Blanc chloromethylation) converts benzene into benzyl chloride (Ph—CH₂—Cl).',
      '(2) Covalent AgCN acts as an ambident nucleophile attacking through its nitrogen lone pair → benzyl isocyanide (Ph—CH₂—N≡C).',
      '(3–4) LiAlH₄ followed by H₂O reduces the isocyanide (—N≡C) into —NH—CH₃, affording Ph—CH₂—NH—CH₃ (2° amine).',
    ],
    trapNote:
      'Classic trap: KCN gives a nitrile (PhCH₂CN → 1° amine PhCH₂CH₂NH₂), whereas AgCN gives an isocyanide (PhCH₂NC → 2° amine PhCH₂NHCH₃)!',
  },
  {
    id: 'q94',
    pdfNumber: 'Q94',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Imine Reduction with NaBH₄ / EtOH (CH₃—CH=NH)',
    prompt:
      'Predict the major product when ethanimine (CH₃—CH=NH) is treated with NaBH₄ (SBH) in EtOH.',
    promptVisualKey: 'q94-prompt',
    solutionVisualKey: 'q94-sol',
    options: [
      {
        letter: 'A',
        label: 'Ethylamine (CH₃—CH₂—NH₂)',
        sublabel: 'NaBH₄ smoothly reduces polar C=N imines to amines',
      },
      {
        letter: 'B',
        label: 'No Reaction',
        sublabel: 'Nitriles resist NaBH₄, but imines ARE reduced by NaBH₄',
      },
      {
        letter: 'C',
        label: 'Ethanol (CH₃—CH₂—OH)',
        sublabel: 'Hydride adds to C=N without losing nitrogen',
      },
      {
        letter: 'D',
        label: 'Acetonitrile (CH₃—C≡N)',
        sublabel: 'NaBH₄ is a reducing agent, not an oxidant',
      },
    ],
    correctLetters: ['A'],
    hint: 'Even though NaBH₄ does not reduce nitriles (C≡N), it readily reduces imines (C=N) in protic solvent (EtOH) via hydride transfer + protonation.',
    verdict:
      'NaBH₄/EtOH reduces the C=N double bond of CH₃—CH=NH cleanly to ethylamine (CH₃—CH₂—NH₂).',
    solutionSteps: [
      'The C=N bond of an imine is polarized (Cᵟ⁺=Nᵟ⁻), making it electrophilic toward mild nucleophilic hydride from NaBH₄.',
      'Hydride attacks the imine carbon while EtOH protonates nitrogen, yielding CH₃—CH₂—NH₂ (1° amine).',
    ],
    trapNote:
      'Distinguish C≡N (nitrile → No Reaction with NaBH₄) from C=N (imine → smoothly reduced to amine by NaBH₄, as used in reductive amination).',
  },
  {
    id: 'q95',
    pdfNumber: 'Q95',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Reduction of N-Methylcyclopentanimine with NaBH₄ / EtOH',
    prompt:
      'Predict the major product when N-methylcyclopentanimine is treated with NaBH₄ (SBH) in EtOH.',
    promptVisualKey: 'q95-prompt',
    solutionVisualKey: 'q95-sol',
    options: [
      {
        letter: 'A',
        label: 'N-Methylcyclopentanamine (2° amine)',
        sublabel: 'C=N—CH₃ reduces to —CH—NH—CH₃',
        visualKey: 'q95-opt-a',
      },
      {
        letter: 'B',
        label: 'Cyclopentanol',
        sublabel: 'No hydrolysis to ketone precedes reduction',
        visualKey: 'q95-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclopentanamine (1° amine)',
        sublabel: 'The N-methyl group is not cleaved',
        visualKey: 'q95-opt-c',
      },
      {
        letter: 'D',
        label: 'No Reaction',
        sublabel: 'Imines reduce cleanly with NaBH₄/EtOH',
        visualKey: 'q95-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'NaBH₄/EtOH adds H⁻ to the ring C=N carbon and H⁺ to nitrogen, converting the cyclic ketimine directly into a secondary amine.',
    verdict:
      'Hydride reduction of the exocyclic C=N bond with NaBH₄/EtOH yields N-methylcyclopentanamine (2° amine).',
    solutionSteps: [
      'Hydride from NaBH₄ adds across the polarized exocyclic C=N double bond of N-methylcyclopentanimine.',
      'Protonation by EtOH produces N-methylcyclopentanamine while keeping the cyclopentane ring and N-methyl group completely intact.',
    ],
    trapNote:
      'Look at Q94, Q95, and Q96 together: NaBH₄/EtOH reduces BOTH C=N imines AND C=O ketones smoothly.',
  },
  {
    id: 'q99',
    pdfNumber: 'Q99',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Chemoselective DIBAL-H Reduction of a Bicyclic Lactone-Aldehyde',
    prompt:
      'Predict the major product when the shown bicyclic γ-lactone bearing a ring —CHO group is treated with (1) DIBAL-H (1 eq, −78 °C) followed by (2) H₂O.',
    promptVisualKey: 'q99-prompt',
    solutionVisualKey: 'q99-sol',
    options: [
      {
        letter: 'A',
        label: 'Bicyclic lactol (hemiacetal) with ring —CHO preserved',
        sublabel: '1 eq cold DIBAL-H selectively reduces the lactone ester to lactol (⇌ hydroxy-dialdehyde)',
        visualKey: 'q99-opt-a',
      },
      {
        letter: 'B',
        label: 'Lactone intact + ring —CHO reduced to —CH₂OH',
        sublabel: 'Reversed selectivity',
        visualKey: 'q99-opt-b',
      },
      {
        letter: 'C',
        label: 'Completely reduced triol (ring opened + —CHO reduced)',
        sublabel: 'Would require excess LiAlH₄, not 1 eq cold DIBAL-H',
        visualKey: 'q99-opt-c',
      },
      {
        letter: 'D',
        label: 'No Reaction',
        sublabel: 'Lactones react readily with cold DIBAL-H',
        visualKey: 'q99-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the textbook DIBAL-H scope emphasized in lecture: at −78 °C (1 eq), electrophilic DIBAL-H selectively targets esters/lactones and nitriles, stopping at the hemiacetal (lactol) / aldehyde stage.',
    verdict:
      'One equivalent of cold DIBAL-H (−78 °C) selectively reduces the cyclic lactone to a bicyclic lactol (in equilibrium with the open hydroxy-aldehyde) while keeping the ring —CHO group intact.',
    solutionSteps: [
      'DIBAL-H at −78 °C is a 1-hydride, electrophilic reducing agent that coordinates to the electron-rich lactone ester oxygen and delivers a single H⁻.',
      'The cold aluminum-hemiacetal intermediate does not collapse further until aqueous workup, producing the bicyclic lactol (which equilibrates with the hydroxy-dialdehyde).',
      'As emphasized in the lecture sequence (paired with Q98), the existing ring —CHO remains preserved.',
    ],
    trapNote:
      'Compare Q98 and Q99 side by side: cold 1-eq DIBAL-H selectively converts —CN → —CHO (Q98) and lactone → lactol (Q99) while stopping cleanly after a single hydride transfer.',
  },
  {
    id: 'q101',
    pdfNumber: 'Q101',
    topic: 'metallic-hydrides',
    mode: 'single',
    title: 'Ten-Step Synthesis from Isobutane: Grignard Carboxylation & Hydride Chain Extension',
    prompt:
      'Trace the 10-step sequence starting from isobutane: (1) KMnO₄, Δ; (2) 20% H₃PO₄, 85 °C; (3) HBr/(PhCO)₂O₂; (4) Mg; (5) CO₂ then H⁺ → [P]. Then [P] → (1) SOCl₂; (2) NaBH₄/MeOH; (3) HCl, Δ; (4) KCN; (5) LAH then H₂O → [Q]. Identify P and Q.',
    promptVisualKey: 'q101-prompt',
    solutionVisualKey: 'q101-sol',
    options: [
      {
        letter: 'A',
        label: 'P = 3-Methylbutanoic acid  |  Q = 4-Methylpentan-1-amine',
        sublabel: 'Two one-carbon homologations: C4 → C5 acid (P) → C6 amine (Q)',
        visualKey: 'q101-opt-a',
      },
      {
        letter: 'B',
        label: 'P = 2,2-Dimethylpropanoic acid  |  Q = 3,3-Dimethylbutan-1-amine',
        sublabel: 'Missed anti-Markovnikov peroxide effect in Step 3',
        visualKey: 'q101-opt-b',
      },
      {
        letter: 'C',
        label: 'P = 3-Methylbutanoic acid  |  Q = 3-Methylbutan-1-amine',
        sublabel: 'Forgets the carbon added by KCN in Step 4 of P → Q',
        visualKey: 'q101-opt-c',
      },
      {
        letter: 'D',
        label: 'P = 3-Methylbutanal  |  Q = 4-Methylpentan-1-ol',
        sublabel: 'CO₂ gives a carboxylic acid, and LAH reduces R—CN to an amine',
        visualKey: 'q101-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the carbons carefully! Isobutane (4C) → anti-Markovnikov isobutyl bromide → CO₂ adds 1C (P = 5C acid) → SOCl₂ + NaBH₄/MeOH reduces acid chloride to 1° alcohol → HCl + KCN adds 1C (6C nitrile) → LAH gives 6C 1° amine (Q).',
    verdict:
      'The first 5 steps convert isobutane into 3-methylbutanoic acid (P, 5 carbons), and the next 5 steps homologate P via its acid chloride, alcohol, chloride, and nitrile into 4-methylpentan-1-amine (Q, 6 carbons).',
    solutionSteps: [
      'Isobutane → (1) KMnO₄, Δ oxidizes the 3° C—H to tert-butanol → (2) 20% H₃PO₄, 85 °C dehydrates to isobutene.',
      '(3) HBr / peroxide adds anti-Markovnikov to give isobutyl bromide ((CH₃)₂CHCH₂Br) → (4–5) Mg, then CO₂/H⁺ adds 1 carbon → P = (CH₃)₂CHCH₂COOH (3-methylbutanoic acid).',
      'P → (1) SOCl₂ gives acid chloride → (2) NaBH₄/MeOH reduces —COCl cleanly to 3-methylbutan-1-ol → (3) HCl, Δ converts —OH to —Cl (1-chloro-3-methylbutane).',
      '(4) KCN performs Sₙ2 to add a 6th carbon (4-methylpentanenitrile) → (5) LAH/H₂O reduces —C≡N to Q = (CH₃)₂CHCH₂CH₂CH₂NH₂ (4-methylpentan-1-amine).',
    ],
    trapNote:
      'Notice how Step (1)+(2) of P → Q (SOCl₂ then NaBH₄/MeOH) is a clever workaround to reduce a carboxylic acid to a 1° alcohol using mild NaBH₄ by first activating —COOH to —COCl!',
  },
] as const;
