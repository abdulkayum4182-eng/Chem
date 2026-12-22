import type { McqQuestion, McqTopicMeta } from './mcqQuestionsData';

export type MetalReductionTabId =
  | 'bouveault-blanc'
  | 'mendius'
  | 'stephen'
  | 'alkyl-halide';

export interface TryYourselfItem {
  id: string;
  index: number;
  substrate: string;
  reagent: string;
  product: string;
  namedReaction: string;
  explanation: string;
}

export interface ClemmensenVsWkrRow {
  criterion: string;
  clemmensen: string;
  wolffKishner: string;
}

export const TRY_YOURSELF_DRILL: readonly TryYourselfItem[] = [
  {
    id: 'ty-1',
    index: 1,
    substrate: 'C₆H₅COOC₂H₅',
    reagent: 'Na / EtOH',
    product: 'C₆H₅CH₂OH + C₂H₅OH',
    namedReaction: 'Bouveault–Blanc Reduction',
    explanation:
      'Metallic Na donates electrons in protic EtOH, reducing ethyl benzoate first to benzaldehyde (2e⁻) and then completely to benzyl alcohol + ethanol (total 4e⁻).',
  },
  {
    id: 'ty-2',
    index: 2,
    substrate: 'C₆H₅CH₂C≡N',
    reagent: 'SnCl₂ / HCl, then H₂O',
    product: 'C₆H₅CH₂CHO',
    namedReaction: "Stephen's Reduction",
    explanation:
      'Sn²⁺ oxidizes to Sn⁴⁺ (2e⁻ transfer only), stopping cleanly at the aldimine hydrochloride PhCH₂CH=NH·HCl, which hydrolyzes to 2-phenylacetaldehyde.',
  },
  {
    id: 'ty-3',
    index: 3,
    substrate: 'CH₃CH₂C≡N',
    reagent: 'SnCl₂ / HCl, then H₂O',
    product: 'CH₃CH₂CHO',
    namedReaction: "Stephen's Reduction",
    explanation:
      'Propanenitrile stops cleanly at propanal after 2-electron reduction to the iminium salt and aqueous hydrolysis—never over-reducing to propylamine.',
  },
  {
    id: 'ty-4',
    index: 4,
    substrate: 'CH₃CH(OH)CH(OH)CH₂OH',
    reagent: 'Red P / HI, Δ',
    product: 'CH₃CH₂CH₂CH₃ (n-Butane)',
    namedReaction: 'Exhaustive Red P / HI Deoxygenation',
    explanation:
      'Hot HI replaces every —OH group with —I and reduces all C–I bonds all the way to C–H, converting butane-1,2,3-triol completely to n-butane while Red P regenerates HI from I₂.',
  },
] as const;

export const CLEMMENSEN_VS_WKR_ROWS: readonly ClemmensenVsWkrRow[] = [
  {
    criterion: 'Reagent',
    clemmensen: 'Zn–Hg / conc. HCl (Δ)',
    wolffKishner: '(1) NH₂—NH₂   (2) KOH or NaOH, Δ (ethylene glycol)',
  },
  {
    criterion: 'Transformation',
    clemmensen: 'Aldehyde / Ketone (C=O) → Alkane (—CH₂—)',
    wolffKishner: 'Aldehyde / Ketone (C=O) → Alkane (—CH₂—)',
  },
  {
    criterion: 'Key Intermediate',
    clemmensen: 'Metal-bound carbanion / radical species on Zn surface',
    wolffKishner: 'Hydrazone → Alkyldiimide → Carbanion (+ N₂↑)',
  },
  {
    criterion: 'Reaction Medium',
    clemmensen: 'Strongly Acidic',
    wolffKishner: 'Strongly Basic (High Temperature)',
  },
  {
    criterion: 'Incompatible Groups',
    clemmensen: 'Acid-sensitive groups: —OH, acetals/ketals, alkenes, —NO₂ (reduced to —NH₂), alkyl halides',
    wolffKishner: 'Base-sensitive groups: —Cl / —Br (E2 elimination), —⁺NMe₃ (Hofmann E2), —COCl / esters (hydrolysis)',
  },
  {
    criterion: 'Groups Spared',
    clemmensen: '—COOH, quaternary ammonium salts (—⁺NMe₃), aromatic rings',
    wolffKishner: '—OH, acetals/ketals, —NO₂, —COOH (as carboxylate salt), isolated alkenes',
  },
] as const;

export const PAGE2_MCQ_TOPICS: readonly McqTopicMeta[] = [
  {
    id: 'metal-reductions',
    label: '1. Metal Reductions & Synthesis',
    shortLabel: 'Metal & Synthesis',
  },
  {
    id: 'deoxygenation-comparison',
    label: '2. Clemmensen, WKR & Red P/HI',
    shortLabel: 'C.R., WKR & Red P/HI',
  },
  {
    id: 'chemoselectivity-stereo',
    label: '3. Chemoselectivity & Stereochemistry',
    shortLabel: 'Chemoselectivity & Stereo',
  },
] as const;

export const PAGE2_MCQ_QUESTIONS: readonly McqQuestion[] = [
  /* ========================================================================
     TOPIC 1: METAL REDUCTIONS & MULTI-STEP SYNTHESIS (Q106–Q109)
     ======================================================================== */
  {
    id: 'q106',
    pdfNumber: 'Q106',
    topic: 'metal-reductions',
    mode: 'single',
    title: "Six-Step Benzene Synthesis via Sandmeyer & Stephen's Reduction",
    prompt:
      'Identify the final product P obtained when benzene undergoes nitration, Sn/HCl reduction, diazotization, Sandmeyer cyanation, and Stephen reduction followed by hydrolysis.',
    promptVisualKey: 'q106-prompt',
    solutionVisualKey: 'q106-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzaldehyde (Ph—CHO)',
        sublabel: 'Stephen reduction stops nitrile cleanly at aldehyde',
        visualKey: 'q106-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzylamine (Ph—CH₂NH₂)',
        sublabel: 'Would require Sn/HCl (Mendius), not SnCl₂/HCl',
        visualKey: 'q106-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzoic acid (Ph—COOH)',
        sublabel: 'Complete acid hydrolysis without SnCl₂',
        visualKey: 'q106-opt-c',
      },
      {
        letter: 'D',
        label: 'Toluene (Ph—CH₃)',
        sublabel: 'Over-reduction requires Clemmensen or Red P/HI',
        visualKey: 'q106-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Distinguish Sn/HCl (4e⁻ reduction of —NO₂ → —NH₂ or —CN → —CH₂NH₂) from SnCl₂/HCl (2e⁻ Stephen reduction of —CN → —CH=NH → —CHO).',
    verdict: 'The 6-step sequence converts benzene into Benzaldehyde (Ph—CHO).',
    solutionSteps: [
      'Steps (1)–(2): Benzene + HNO₃/H₂SO₄ gives nitrobenzene; Sn/HCl reduces —NO₂ to aniline (Ph—NH₂).',
      'Steps (3)–(4): NaNO₂/HCl at 273 K forms benzenediazonium chloride (Ph—N₂⁺Cl⁻); CuCN/KCN (Sandmeyer) replaces —N₂⁺ with —CN to give benzonitrile (Ph—CN).',
      "Steps (5)–(6): SnCl₂/HCl (Stephen's reduction, Sn²⁺ → Sn⁴⁺) reduces Ph—CN by 2e⁻ to the iminium salt Ph—CH=NH·HCl, which hydrolyzes with H₂O to benzaldehyde (Ph—CHO).",
    ],
    trapNote:
      'Do not confuse Sn/HCl (used in Step 2, which gives amines from nitriles via Mendius reduction) with SnCl₂/HCl (Step 5, Stephen reduction), which stops cleanly at the aldehyde.',
  },
  {
    id: 'q107',
    pdfNumber: 'Q107',
    topic: 'metal-reductions',
    mode: 'single',
    title: 'Five-Step Conversion of 1,3,5-Trinitrobenzene via Stephen & Clemmensen',
    prompt:
      'Predict the final product P formed when 1,3,5-trinitrobenzene undergoes the 5-step sequence ending with Stephen reduction and Clemmensen reduction.',
    promptVisualKey: 'q107-prompt',
    solutionVisualKey: 'q107-sol',
    options: [
      {
        letter: 'A',
        label: '1,3,5-Trimethylbenzene (Mesitylene)',
        sublabel: 'All three —CHO groups deoxygenated to —CH₃',
        visualKey: 'q107-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzene-1,3,5-tricarbaldehyde',
        sublabel: 'Intermediate after Step 4 before Zn–Hg/HCl',
        visualKey: 'q107-opt-b',
      },
      {
        letter: 'C',
        label: '1,3,5-Triaminobenzene',
        sublabel: 'Intermediate after Step 1 only',
        visualKey: 'q107-opt-c',
      },
      {
        letter: 'D',
        label: '1,3,5-Tricyanobenzene',
        sublabel: 'Intermediate after Step 3 Sandmeyer cyanation',
        visualKey: 'q107-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Trace all three symmetric substituents together: —NO₂ → —NH₂ → —N₂⁺ → —CN → —CHO → —CH₃.',
    verdict:
      'All three nitro groups convert symmetrically into methyl groups, yielding 1,3,5-Trimethylbenzene (Mesitylene).',
    solutionSteps: [
      'Steps (1)–(3): Sn/HCl reduces all three —NO₂ groups to —NH₂; cold NaNO₂/HCl diazotizes them; CuCN/KCN installs three —CN groups (1,3,5-tricyanobenzene).',
      'Step (4): SnCl₂/HCl (with aqueous hydrolysis) converts all three —CN groups to —CHO groups (benzene-1,3,5-tricarbaldehyde).',
      'Step (5): Clemmensen reduction (Zn–Hg/HCl) completely deoxygenates all three —CHO groups to —CH₃, giving 1,3,5-trimethylbenzene (mesitylene).',
    ],
    trapNote:
      'Do not stop at the trialdehyde from Step 4—Step 5 (Zn–Hg/HCl) removes the carbonyl oxygens completely to give methyl groups.',
  },
  {
    id: 'q108',
    pdfNumber: 'Q108',
    topic: 'metal-reductions',
    mode: 'single',
    title: 'Seven-Step Synthesis from Magnesium Carbide (Mg₂C₃) to Red P/HI',
    prompt:
      'Identify the final product P obtained from Mg₂C₃ across the 7-step sequence involving cyclic trimerization, Rosenmund reduction, and Red P/HI.',
    promptVisualKey: 'q108-prompt',
    solutionVisualKey: 'q108-sol',
    options: [
      {
        letter: 'A',
        label: '1,3,5-Trimethylbenzene (Mesitylene)',
        sublabel: 'Cyclic trimerization → trimesic acid → trialdehyde → mesitylene',
        visualKey: 'q108-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzene',
        sublabel: 'Would arise from CaC₂ (ethyne), not Mg₂C₃ (propyne)',
        visualKey: 'q108-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzene-1,3,5-tricarbaldehyde',
        sublabel: 'Stops at Step 6 Rosenmund product',
        visualKey: 'q108-opt-c',
      },
      {
        letter: 'D',
        label: '1,3,5-Trimethylcyclohexane',
        sublabel: 'Red P/HI does not hydrogenate the benzene ring',
        visualKey: 'q108-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Mg₂C₃ contains the allylide ion C₃⁴⁻, so hydrolysis releases propyne (CH₃—C≡CH), NOT acetylene!',
    verdict:
      'Propyne trimerizes to mesitylene, oxidizes to trimesic acid, reduces via Rosenmund to the trialdehyde, and Red P/HI restores 1,3,5-Trimethylbenzene (Mesitylene).',
    solutionSteps: [
      'Steps (1)–(2): Mg₂C₃ + 4 H₂O → CH₃—C≡CH (propyne); passing propyne through a red-hot Fe tube trimerizes it symmetrically into 1,3,5-trimethylbenzene (mesitylene).',
      'Steps (3)–(5): Hot alkaline KMnO₄ followed by H⁺ oxidizes all three methyls to —COOH (trimesic acid); excess SOCl₂ converts all three acids to —COCl.',
      'Steps (6)–(7): Rosenmund reduction (H₂/Pd–BaSO₄) selectively reduces the three —COCl groups to —CHO; Red P/HI deoxygenates all three —CHO back to —CH₃ while leaving the aromatic ring untouched → mesitylene.',
    ],
    trapNote:
      'Two classic traps: Mg₂C₃ yields propyne (whereas CaC₂ yields ethyne), and Red P/HI completely reduces carbonyls/acids but never destroys aromaticity of a benzene ring.',
  },
  {
    id: 'q109',
    pdfNumber: 'Q109',
    topic: 'metal-reductions',
    mode: 'single',
    title: 'Dual Five-Step Pathways Starting from Benzamide (P and Q)',
    prompt:
      'Starting from benzamide (Ph—CONH₂), identify the two final products P (left 5-step sequence via B₂H₆ & AgNO₂) and Q (right 5-step sequence via LiAlH₄ & AgCN).',
    promptVisualKey: 'q109-prompt',
    solutionVisualKey: 'q109-sol',
    options: [
      {
        letter: 'A',
        label: 'P = Ph—CH₂—NH₂  and  Q = Ph—CH₂—NC',
        sublabel: 'Ambident AgNO₂ → —NO₂ → —NH₂; ambident AgCN → isocyanide',
        visualKey: 'q109-opt-a',
      },
      {
        letter: 'B',
        label: 'P = Ph—CH₂—NH₂  and  Q = Ph—CH₂—CN',
        sublabel: 'KCN gives cyanide; covalent AgCN gives isocyanide',
        visualKey: 'q109-opt-b',
      },
      {
        letter: 'C',
        label: 'P = Ph—CH₂—OH  and  Q = Ph—CH₂—NC',
        sublabel: 'Forgets AgNO₂ → H₂/Ni nitro reduction',
        visualKey: 'q109-opt-c',
      },
      {
        letter: 'D',
        label: 'P = Ph—NH₂  and  Q = Ph—NC',
        sublabel: 'Amide reduction retains the carbonyl carbon as —CH₂—',
        visualKey: 'q109-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Both B₂H₆ and LiAlH₄ reduce Ph—CONH₂ to Ph—CH₂NH₂; then compare the covalent ambident nucleophiles AgNO₂ (N-attack → R—NO₂) and AgCN (N-attack → R—NC).',
    verdict:
      'P is Benzylamine (Ph—CH₂—NH₂) and Q is Benzyl isocyanide (Ph—CH₂—NC).',
    solutionSteps: [
      'Left sequence (P): Ph—CONH₂ --[B₂H₆, H₂O]--> Ph—CH₂NH₂ --[HNO₂, 278 K]--> Ph—CH₂OH --[Red P/Cl₂ (PCl₃)]--> Ph—CH₂Cl --[AgNO₂]--> Ph—CH₂NO₂ --[H₂/Ni]--> Ph—CH₂NH₂ (benzylamine).',
      'Right sequence (Q): Ph—CONH₂ --[LiAlH₄]--> Ph—CH₂NH₂ --[NaNO₂/HCl]--> Ph—CH₂OH --[HCl/ZnCl₂]--> Ph—CH₂Cl --[NaI/acetone (Finkelstein)]--> Ph—CH₂I --[AgCN]--> Ph—CH₂NC (benzyl isocyanide).',
      'Both AgNO₂ and AgCN are predominantly covalent, so nucleophilic attack occurs through the free nitrogen lone pair rather than oxygen or carbon.',
    ],
    trapNote:
      'Do not confuse AgCN with KCN: ionic KCN yields benzyl cyanide (PhCH₂CN), whereas covalent AgCN yields benzyl isocyanide (PhCH₂NC).',
  },

  /* ========================================================================
     TOPIC 2: CLEMMENSEN, WOLFF-KISHNER & RED P/HI COMPARISON (Q110–112, Q115–117, Q120–121)
     ======================================================================== */
  {
    id: 'q110-111',
    pdfNumber: 'Q110–Q111',
    topic: 'deoxygenation-comparison',
    mode: 'multiple',
    title: 'Simple Carbonyls (Acetaldehyde & Acetone) Across Three Deoxygenations',
    prompt:
      'Acetaldehyde (Q110) and acetone (Q111) are each treated separately with Clemmensen (Zn–Hg/HCl), Wolff–Kishner (N₂H₄/KOH, Δ), and Red P/HI. Select ALL correct statements.',
    promptVisualKey: 'q110-prompt',
    solutionVisualKey: 'q110-sol',
    options: [
      {
        letter: 'A',
        label: 'All three reagents convert CH₃CHO (Q110) into Ethane (CH₃—CH₃)',
        sublabel: 'No acid- or base-sensitive groups are present',
      },
      {
        letter: 'B',
        label: 'All three reagents convert Acetone (Q111) into Propane (CH₃—CH₂—CH₃)',
        sublabel: 'Complete C=O → CH₂ deoxygenation in every case',
      },
      {
        letter: 'C',
        label: 'Clemmensen and Wolff–Kishner stop at alcohols while Red P/HI gives alkanes',
        sublabel: 'False: all three deoxygenate aldehydes and ketones fully to alkanes',
      },
      {
        letter: 'D',
        label: 'Because neither substrate has acid- or base-sensitive groups, all three routes give identical hydrocarbons',
        sublabel: 'Choice among the three only matters when sensitive groups exist',
      },
    ],
    correctLetters: ['A', 'B', 'D'],
    hint: 'Check whether acetaldehyde or acetone contains any acid-sensitive or base-sensitive functional groups besides C=O.',
    verdict:
      'Acetaldehyde yields ethane and acetone yields propane across all three complete deoxygenation reagents (Red P/HI, Clemmensen, and Wolff–Kishner).',
    solutionSteps: [
      'Clemmensen (Zn–Hg/HCl), Wolff–Kishner (NH₂NH₂/KOH, Δ), and Red P/HI all perform complete 4-electron carbonyl deoxygenation (C=O → CH₂).',
      'Q110: CH₃—CH=O → CH₃—CH₃ (ethane) under all three conditions.',
      'Q111: CH₃—C(=O)—CH₃ → CH₃—CH₂—CH₃ (propane) under all three conditions, because neither molecule carries acid- or base-sensitive substituents.',
    ],
    trapNote:
      'Unlike NaBH₄ or LiAlH₄ (which stop at alcohols), Clemmensen, Wolff–Kishner, and Red P/HI remove the oxygen atom completely to yield alkanes.',
  },
  {
    id: 'q112',
    pdfNumber: 'Q112',
    topic: 'deoxygenation-comparison',
    mode: 'multiple',
    title: 'γ-Keto Acid (4-Oxo-4-phenylbutanoic Acid) with C.R., W.K.R. & Red P/HI',
    prompt:
      '4-Oxo-4-phenylbutanoic acid is treated separately with Clemmensen (Zn–Hg/HCl), Wolff–Kishner (N₂H₄/KOH, Δ then H⁺), and Red P/HI. Select ALL correct outcomes.',
    promptVisualKey: 'q112-prompt',
    solutionVisualKey: 'q112-sol',
    options: [
      {
        letter: 'A',
        label: 'Clemmensen gives 4-Phenylbutanoic acid (ketone → CH₂; —COOH intact)',
        sublabel: 'Zn–Hg/HCl does not reduce carboxylic acids',
        visualKey: 'q112-opt-a',
      },
      {
        letter: 'B',
        label: 'Wolff–Kishner (followed by H⁺ workup) also gives 4-Phenylbutanoic acid',
        sublabel: '—COOH is deprotonated to —COO⁻ and spared during reduction',
        visualKey: 'q112-opt-b',
      },
      {
        letter: 'C',
        label: 'Red P / HI reduces BOTH the ketone and —COOH to n-Butylbenzene',
        sublabel: 'Red P/HI is the universal deoxygenator for —COOH as well',
        visualKey: 'q112-opt-c',
      },
      {
        letter: 'D',
        label: 'Red P / HI additionally reduces the benzene ring to n-Butylcyclohexane',
        sublabel: 'False: aromatic benzene rings survive Red P/HI',
        visualKey: 'q112-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Compare which reagent reduces —COOH to —CH₃: Clemmensen and Wolff–Kishner only target aldehydes/ketones, whereas Red P/HI reduces —COOH too.',
    verdict:
      'Clemmensen and Wolff–Kishner selectively give 4-Phenylbutanoic acid, while Red P/HI reduces both functional groups to n-Butylbenzene.',
    solutionSteps: [
      'Clemmensen (Zn–Hg/HCl) selectively reduces the ketone C=O → CH₂ without touching —COOH → 4-phenylbutanoic acid.',
      'Wolff–Kishner (N₂H₄/KOH, Δ) converts —COOH to the unreactive carboxylate salt —COO⁻ K⁺ while deoxygenating the ketone; acidification restores 4-phenylbutanoic acid.',
      'Red P/HI reduces BOTH the ketone (C=O → CH₂) and the carboxylic acid (—COOH → —CH₃), yielding n-butylbenzene while preserving the aromatic ring.',
    ],
    trapNote:
      'Red P/HI reduces virtually every oxygen-containing functional group (—OH, —CHO, >C=O, —COOH), but it does NOT hydrogenate benzene rings.',
  },
  {
    id: 'q115-116',
    pdfNumber: 'Q115–Q116',
    topic: 'deoxygenation-comparison',
    mode: 'multiple',
    title: 'Benzene-1,3,5-tricarbaldehyde (Q115) vs. Benzoic Acid (Q116)',
    prompt:
      'Compare the reactivity of benzene-1,3,5-tricarbaldehyde (Q115) and benzoic acid (Q116) toward Clemmensen, Wolff–Kishner, and Red P/HI. Select ALL correct statements.',
    promptVisualKey: 'q115-prompt',
    solutionVisualKey: 'q115-sol',
    options: [
      {
        letter: 'A',
        label: 'Q115 gives 1,3,5-Trimethylbenzene (Mesitylene) with ALL three reagents',
        sublabel: 'All three —CHO groups deoxygenate cleanly to —CH₃',
      },
      {
        letter: 'B',
        label: 'Q116 (Benzoic acid) gives Toluene ONLY with Red P / HI',
        sublabel: '—COOH → —CH₃ requires exhaustive Red P/HI reduction',
      },
      {
        letter: 'C',
        label: 'Q116 shows NO carbonyl reduction under Clemmensen or Wolff–Kishner conditions',
        sublabel: 'Only acid–base neutralization (PhCOO⁻ K⁺) occurs in W.K.R.',
      },
      {
        letter: 'D',
        label: 'Clemmensen converts Benzoic acid (Q116) into Benzyl alcohol',
        sublabel: 'False: Zn–Hg/HCl does not reduce carboxylic acids',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Aldehydes (—CHO) react with all three reagents, whereas carboxylic acids (—COOH) resist both Clemmensen and Wolff–Kishner.',
    verdict:
      'Mesitylene forms cleanly in all three cases from the tri-ketone, while benzoic acid reduces to toluene only with Red P/HI (Clemmensen and WKR leave —COOH untouched).',
    solutionSteps: [
      'Q115 has three aldehyde (—CHO) groups and no sensitive groups, so Clemmensen, Wolff–Kishner, and Red P/HI all yield 1,3,5-trimethylbenzene (mesitylene).',
      'Q116 is benzoic acid (Ph—COOH). Neither Clemmensen nor Wolff–Kishner reduces carboxylic acids (W.K.R. merely deprotonates it to potassium benzoate).',
      'Red P/HI is uniquely powerful enough to reduce —COOH all the way to —CH₃, converting benzoic acid into toluene (Ph—CH₃).',
    ],
    trapNote:
      'Never assume Clemmensen or Wolff–Kishner reduces carboxylic acids—only aldehydes and ketones undergo C=O → CH₂ deoxygenation with those two reagents.',
  },
  {
    id: 'q117',
    pdfNumber: 'Q117',
    topic: 'deoxygenation-comparison',
    mode: 'single',
    title: 'Complete Deoxygenation of 2,6-Diisopropylcyclohexane-1,4-dione',
    prompt:
      'Identify the hydrocarbon product formed upon complete deoxygenation of 2,6-diisopropylcyclohexane-1,4-dione with excess Clemmensen, Wolff–Kishner, or Red P/HI.',
    promptVisualKey: 'q117-prompt',
    solutionVisualKey: 'q117-sol',
    options: [
      {
        letter: 'A',
        label: '1,3-Diisopropylcyclohexane',
        sublabel: 'Both C1=O and C4=O reduced to —CH₂—; 1,3-relationship preserved',
        visualKey: 'q117-opt-a',
      },
      {
        letter: 'B',
        label: '1,4-Diisopropylcyclohexane',
        sublabel: 'Miscounts ring positions of the two isopropyl substituents',
        visualKey: 'q117-opt-b',
      },
      {
        letter: 'C',
        label: '2,6-Diisopropylcyclohexan-1-one (only C4 reduced even in excess)',
        sublabel: 'Occurs only with 1 eq limiting reagent, not exhaustive conditions',
        visualKey: 'q117-opt-c',
      },
      {
        letter: 'D',
        label: '1,3-Diisopropylbenzene',
        sublabel: 'Deoxygenation does not aromatize a cyclohexane ring',
        visualKey: 'q117-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the ring positions of the two isopropyl groups (C2 and C6 are separated by C1—a 1,3-relationship on cyclohexane!).',
    verdict:
      'Exhaustive deoxygenation converts both carbonyls to —CH₂—, giving 1,3-Diisopropylcyclohexane.',
    solutionSteps: [
      'In 2,6-diisopropylcyclohexane-1,4-dione, the two isopropyl groups sit at C2 and C6 (separated by one carbon, C1).',
      'Reducing both C1=O and C4=O to —CH₂— leaves the two isopropyl groups on carbons 1 and 3 of the cyclohexane ring → 1,3-diisopropylcyclohexane.',
      'Chemoselectivity note: if only 1 equivalent of hydrazine/base were supplied, the unhindered C4=O reacts much faster than the sterically shielded C1=O flanked by two bulky isopropyl groups.',
    ],
    trapNote:
      'Renumbering after removing C1=O changes "2,6-diisopropyl" into "1,3-diisopropyl"—not 1,4-diisopropyl!',
  },
  {
    id: 'q120',
    pdfNumber: 'Q120',
    topic: 'deoxygenation-comparison',
    mode: 'multiple',
    title: 'D-Glucose & D-Fructose with Red P/HI vs. Excess Ac₂O / Pyridine',
    prompt:
      'D-Glucose or D-Fructose is treated with (i) Red P/HI (or HI, Δ) and separately with (ii) excess Ac₂O / Pyridine. Select ALL correct conclusions.',
    promptVisualKey: 'q120-prompt',
    solutionVisualKey: 'q120-sol',
    options: [
      {
        letter: 'A',
        label: 'Red P / HI converts BOTH D-Glucose and D-Fructose into n-Hexane',
        sublabel: 'Proves all 6 carbons lie in an unbranched straight chain',
      },
      {
        letter: 'B',
        label: 'Excess Ac₂O / Pyridine forms a pentaacetate (5 —OAc groups) with both sugars',
        sublabel: 'Proves the presence of 5 free —OH groups per molecule',
      },
      {
        letter: 'C',
        label: 'Ac₂O / Pyridine also acetylates the aldehyde/ketone carbonyl to a hexaacetate',
        sublabel: 'False: carbonyl C=O is not esterified by Ac₂O/pyridine',
      },
      {
        letter: 'D',
        label: 'D-Fructose gives 2-methylpentane with Red P / HI because it is a ketohexose',
        sublabel: 'False: D-fructose also has a straight 6-carbon backbone → n-hexane',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Recall the two classic structure-elucidation reactions of hexoses: Red P/HI proves the straight C6 skeleton, while Ac₂O/pyridine counts the —OH groups.',
    verdict:
      'Both hexoses give n-hexane with Red P/HI and form a penta-O-acetyl derivative with excess Ac₂O/pyridine (proving 5 —OH groups).',
    solutionSteps: [
      'Both D-glucose (an aldohexose) and D-fructose (a 2-ketohexose) share the same straight 6-carbon chain with 5 —OH groups and 1 C=O group.',
      'Prolonged heating with Red P/HI (or HI, Δ) deoxygenates every —OH and the C=O completely to yield n-hexane (CH₃(CH₂)₄CH₃).',
      'Excess Ac₂O/pyridine esterifies all five —OH groups (and leaves C=O untouched), forming a stable pentaacetate.',
    ],
    trapNote:
      'Students sometimes think ketohexoses are branched—D-fructose has an unbranched 6-carbon chain just like D-glucose, so both give n-hexane.',
  },
  {
    id: 'q121',
    pdfNumber: 'Q121',
    topic: 'deoxygenation-comparison',
    mode: 'single',
    title: 'Base-Induced Decomposition of Cyclopentanone Hydrazone',
    prompt:
      'Predict the major hydrocarbon product when cyclopentanone hydrazone is heated with KOH in ethylene glycol.',
    promptVisualKey: 'q121-prompt',
    solutionVisualKey: 'q121-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclopentane (+ N₂↑)',
        sublabel: 'Direct Stage 2–3 Wolff–Kishner extrusion of N₂ gas',
        visualKey: 'q121-opt-a',
      },
      {
        letter: 'B',
        label: 'Cyclopentene',
        sublabel: 'No leaving group on β-carbon for elimination',
        visualKey: 'q121-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclopentanamine',
        sublabel: 'Would require reductive N–N cleavage (e.g. H₂/Ni), not KOH/Δ',
        visualKey: 'q121-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclopentanol',
        sublabel: 'Water/OH⁻ does not displace N₂ via Sₙ2 here',
        visualKey: 'q121-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recognize the starting material—it is already the hydrazone intermediate formed in Step 1 of the Wolff–Kishner reduction!',
    verdict:
      'Heating cyclopentanone hydrazone with KOH in ethylene glycol completes the Wolff–Kishner reduction to Cyclopentane + N₂↑.',
    solutionSteps: [
      'The substrate is already the preformed hydrazone (cyclopentylidenehydrazine) from Step 1 of Wolff–Kishner.',
      'Base (OH⁻) deprotonates the terminal —NH₂, tautomerizing the hydrazone via protonation at carbon to the alkyldiimide (C₅H₉—N=NH).',
      'A second deprotonation triggers irreversible N₂↑ extrusion to a cyclopentyl carbanion, which immediately abstracts H⁺ from ethylene glycol/water to yield cyclopentane.',
    ],
    trapNote:
      'Do not think hydrazine is missing—when a hydrazone is already given, adding KOH/Δ in ethylene glycol directly executes the deoxygenation.',
  },

  /* ========================================================================
     TOPIC 3: CHEMOSELECTIVITY & STEREOCHEMISTRY (Q113–114, Q118–119, Q122–129)
     ======================================================================== */
  {
    id: 'q113-114',
    pdfNumber: 'Q113–Q114',
    topic: 'chemoselectivity-stereo',
    mode: 'multiple',
    title: 'Loss of Optical Activity on Deoxygenating (3R) & (3S)-3-Methylcyclohexanone',
    prompt:
      'Optically pure dashed (Q113) and wedged (Q114) 3-methylcyclohexanone are each subjected to Clemmensen, Wolff–Kishner, or Red P/HI reduction. Select ALL correct statements.',
    promptVisualKey: 'q113-prompt',
    solutionVisualKey: 'q113-sol',
    options: [
      {
        letter: 'A',
        label: 'Both Q113 and Q114 produce the exact same compound: Methylcyclohexane',
        sublabel: 'Deoxygenating C1=O → CH₂ makes both ring paths from C3 identical',
      },
      {
        letter: 'B',
        label: 'The product is optically INACTIVE because it acquires a plane of symmetry (POS)',
        sublabel: 'Symmetric mirror plane passes through C1 and C4 of methylcyclohexane',
      },
      {
        letter: 'C',
        label: 'Q113 and Q114 yield an enantiomeric pair of optically active methylcyclohexanes',
        sublabel: 'False: C3 is no longer a chiral center once C1=O becomes CH₂',
      },
      {
        letter: 'D',
        label: 'Both substrates are initially chiral, so carbonyl deoxygenation destroys the stereocenter without touching C3',
        sublabel: 'Symmetry is created remotely at C1',
      },
    ],
    correctLetters: ['A', 'B', 'D'],
    hint: 'After C1=O becomes CH₂, compare the two ring paths going clockwise and counterclockwise from the methyl-bearing carbon!',
    verdict:
      'Removing the carbonyl destroys the stereocenter asymmetry: both enantiomers collapse to the same achiral, optically inactive methylcyclohexane.',
    solutionSteps: [
      'Before reduction, C3 in 3-methylcyclohexanone is chiral because one ring path reaches C=O in 2 carbons (—CH₂—C=O—) while the other path is —CH₂—CH₂—CH₂—.',
      'Clemmensen, Wolff–Kishner, and Red P/HI all convert C1=O into —CH₂—, making both ring paths around the methyl-bearing carbon completely identical.',
      'Methylcyclohexane possesses an internal plane of symmetry bisecting the C–CH₃ carbon and the opposite C4 carbon, so both Q113 and Q114 yield the exact same optically inactive molecule.',
    ],
    trapNote:
      'Even though the bond at C3 is never broken, making the rest of the ring symmetric eliminates chirality—a favorite stereochemistry concept!',
  },
  {
    id: 'q118',
    pdfNumber: 'Q118',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Acid-Sensitive —OH Group: 1-(4-Hydroxycyclohexyl)ethan-1-one (C.R. vs. W.K.R.)',
    prompt:
      'Identify the correct pair of major products when 1-(4-hydroxycyclohexyl)ethan-1-one reacts with Clemmensen (C.R., Zn–Hg/HCl) versus Wolff–Kishner (W.K.R., N₂H₄/KOH, Δ).',
    promptVisualKey: 'q118-prompt',
    solutionVisualKey: 'q118-sol',
    options: [
      {
        letter: 'A',
        label: 'C.R. → Ethylcyclohexane   |   W.K.R. → 4-Ethylcyclohexan-1-ol',
        sublabel: 'HCl converts —OH → —Cl → —H in C.R.; —OH survives basic W.K.R.',
        visualKey: 'q118-opt-a',
      },
      {
        letter: 'B',
        label: 'C.R. → 4-Ethylcyclohexan-1-ol   |   W.K.R. → 4-Ethylcyclohexan-1-ol',
        sublabel: 'Ignores acid sensitivity of the secondary alcohol in hot HCl',
        visualKey: 'q118-opt-b',
      },
      {
        letter: 'C',
        label: 'C.R. → 4-Ethylcyclohexan-1-ol   |   W.K.R. → Ethylcyclohexane',
        sublabel: 'Reverses acid-sensitive and base-sensitive behavior',
        visualKey: 'q118-opt-c',
      },
      {
        letter: 'D',
        label: 'C.R. → 4-Ethylcyclohexene   |   W.K.R. → Ethylcyclohexane',
        sublabel: 'W.K.R. does not eliminate or reduce free alcohols',
        visualKey: 'q118-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Alcohols (—OH) are acid-sensitive (protonated by conc. HCl to form R—Cl, which Zn reduces to R—H) but completely stable in basic medium.',
    verdict:
      'C.R. removes both the ketone oxygen and the —OH group to give Ethylcyclohexane, while W.K.R. spares —OH to give 4-Ethylcyclohexan-1-ol.',
    solutionSteps: [
      'Under Clemmensen conditions (Zn–Hg/conc. HCl), the acetyl C=O reduces to —CH₂CH₃ AND the acid-sensitive secondary —OH is converted by HCl into —Cl, which Zn reduces further to —H → ethylcyclohexane.',
      'Under Wolff–Kishner conditions (N₂H₄/KOH, Δ), —OH is a poor leaving group in base and stays completely untouched while the ketone reduces → 4-ethylcyclohexan-1-ol.',
      'Therefore, Wolff–Kishner is the reagent of choice whenever you must preserve an alcohol (—OH) group.',
    ],
    trapNote:
      'Never use Clemmensen reduction on substrates bearing free alcohols (—OH) if you want to keep the alcohol intact!',
  },
  {
    id: 'q119',
    pdfNumber: 'Q119',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Quaternary Ammonium Salt + Aldehyde: C.R. vs. W.K.R. (Hofmann Elimination)',
    prompt:
      'Predict the major products when 4-(2-(trimethylammonio)ethyl)benzaldehyde chloride reacts with Clemmensen (C.R.) versus Wolff–Kishner (W.K.R.).',
    promptVisualKey: 'q119-prompt',
    solutionVisualKey: 'q119-sol',
    options: [
      {
        letter: 'A',
        label: 'C.R. → 4-Me—C₆H₄—CH₂CH₂N⁺Me₃Cl⁻   |   W.K.R. → 4-Methylstyrene',
        sublabel: 'Quaternary salt survives acid; hot KOH triggers Hofmann E2 elimination',
        visualKey: 'q119-opt-a',
      },
      {
        letter: 'B',
        label: 'C.R. → 4-Methylstyrene   |   W.K.R. → 4-Me—C₆H₄—CH₂CH₂N⁺Me₃Cl⁻',
        sublabel: 'Hofmann elimination requires strong base, not acid',
        visualKey: 'q119-opt-b',
      },
      {
        letter: 'C',
        label: 'Both C.R. and W.K.R. → 4-Me—C₆H₄—CH₂CH₂N⁺Me₃Cl⁻',
        sublabel: 'Misses base-induced Hofmann elimination of —⁺NMe₃',
        visualKey: 'q119-opt-c',
      },
      {
        letter: 'D',
        label: 'C.R. → 4-Ethyltoluene   |   W.K.R. → 4-Methylstyrene',
        sublabel: 'Zn–Hg/HCl does not cleave quaternary ammonium C–N bonds',
        visualKey: 'q119-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Quaternary ammonium salts (R—CH₂CH₂—⁺NMe₃) are classic substrates for base-induced Hofmann E2 elimination upon heating with KOH!',
    verdict:
      'C.R. leaves the quaternary ammonium salt intact (giving 4-methylphenethyl trimethylammonium chloride), whereas W.K.R. triggers Hofmann elimination to 4-Methylstyrene.',
    solutionSteps: [
      'In Clemmensen (Zn–Hg/HCl), the strongly acidic medium keeps the quaternary ammonium ion —CH₂CH₂—⁺NMe₃ intact while reducing —CHO → —CH₃.',
      'In Wolff–Kishner (N₂H₄/KOH, Δ), hot strong base reduces —CHO → —CH₃ AND simultaneously abstracts a benzylic β-H to expel neutral NMe₃ (Hofmann E2 elimination), creating the conjugated vinyl group → 4-methylstyrene.',
    ],
    trapNote:
      'Any good base-sensitive leaving group with a β-hydrogen (—Cl, —Br, —OTs, or —⁺NMe₃) will undergo E2 elimination under hot KOH Wolff–Kishner conditions.',
  },
  {
    id: 'q122',
    pdfNumber: 'Q122',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Base-Sensitive Secondary Chloride: 5-Chloro-6-methylheptanal (C.R. vs. W.K.R.)',
    prompt:
      'Predict the major products when 5-chloro-6-methylheptanal reacts with Clemmensen (C.R.) versus Wolff–Kishner (W.K.R.).',
    promptVisualKey: 'q122-prompt',
    solutionVisualKey: 'q122-sol',
    options: [
      {
        letter: 'A',
        label: 'C.R. → 2-Methylheptane   |   W.K.R. → 2-Methylhept-2-ene (E2)',
        sublabel: 'Zn/HCl reduces C–Cl → C–H; hot KOH eliminates HCl to Zaitsev alkene',
        visualKey: 'q122-opt-a',
      },
      {
        letter: 'B',
        label: 'C.R. → 3-Chloro-2-methylheptane   |   W.K.R. → 2-Methylhept-2-ene',
        sublabel: 'Zn metal in HCl also reduces secondary alkyl chlorides to alkanes',
        visualKey: 'q122-opt-b',
      },
      {
        letter: 'C',
        label: 'C.R. → 2-Methylhept-2-ene   |   W.K.R. → 2-Methylheptane',
        sublabel: 'Swaps the E2 elimination and reductive dechlorination outcomes',
        visualKey: 'q122-opt-c',
      },
      {
        letter: 'D',
        label: 'C.R. → 2-Methylheptane   |   W.K.R. → 2-Methylhept-3-ene',
        sublabel: 'Zaitsev E2 favors the trisubstituted Δ² alkene over disubstituted Δ³',
        visualKey: 'q122-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In Clemmensen, Zn/HCl reduces both —CHO and C–Cl to C–H; in Wolff–Kishner, hot KOH performs Zaitsev E2 dehydrohalogenation of the chloride.',
    verdict:
      'C.R. gives 2-Methylheptane (deoxygenation + C–Cl reduction), whereas W.K.R. gives 2-Methylhept-2-ene (deoxygenation + Zaitsev E2 elimination).',
    solutionSteps: [
      'C.R. (Zn–Hg/HCl): Aldehyde —CHO reduces to —CH₃, and metallic Zn in HCl reductively cleaves the C–Cl bond to C–H → 2-methylheptane.',
      'W.K.R. (N₂H₄/KOH, Δ): Aldehyde —CHO reduces to —CH₃, while hot KOH triggers E2 elimination of HCl toward the tertiary isopropyl carbon (more substituted, Zaitsev product) → 2-methylhept-2-ene.',
    ],
    trapNote:
      'Between the two β-positions next to —Cl, elimination toward the isopropyl CH gives a trisubstituted alkene (2-methylhept-2-ene), favored over the disubstituted 2-methylhept-3-ene.',
  },
  {
    id: 'q123',
    pdfNumber: 'Q123',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Cyclic Acetal Protecting Group: 3-(1,3-Dioxolan-2-yl)cyclohexan-1-one',
    prompt:
      'Predict the major products when 3-(1,3-dioxolan-2-yl)cyclohexan-1-one reacts with Clemmensen (Zn–Hg/HCl) versus Wolff–Kishner (N₂H₄/KOH, Δ).',
    promptVisualKey: 'q123-prompt',
    solutionVisualKey: 'q123-sol',
    options: [
      {
        letter: 'A',
        label: 'C.R. → Methylcyclohexane   |   W.K.R. → 2-Cyclohexyl-1,3-dioxolane',
        sublabel: 'Acid hydrolyzes cyclic acetal → —CHO → —CH₃; base preserves acetal',
        visualKey: 'q123-opt-a',
      },
      {
        letter: 'B',
        label: 'C.R. → 2-Cyclohexyl-1,3-dioxolane   |   W.K.R. → Methylcyclohexane',
        sublabel: 'Reverses acetal stability (acetals are acid-labile, base-stable!)',
        visualKey: 'q123-opt-b',
      },
      {
        letter: 'C',
        label: 'Both C.R. and W.K.R. → 2-Cyclohexyl-1,3-dioxolane',
        sublabel: 'Forgets that conc. HCl hydrolyzes cyclic acetals rapidly',
        visualKey: 'q123-opt-c',
      },
      {
        letter: 'D',
        label: 'C.R. → Cyclohexanecarbaldehyde   |   W.K.R. → 2-Cyclohexyl-1,3-dioxolane',
        sublabel: 'Once unmasked in Zn–Hg/HCl, —CHO is immediately reduced to —CH₃',
        visualKey: 'q123-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Remember the golden rule of acetal protecting groups: stable to base, cleaved immediately by aqueous acid!',
    verdict:
      'Clemmensen cleaves the acetal and reduces both carbonyls to Methylcyclohexane, while Wolff–Kishner keeps the cyclic acetal intact (2-Cyclohexyl-1,3-dioxolane).',
    solutionSteps: [
      'Clemmensen (Zn–Hg/conc. HCl): Aqueous acid hydrolyzes the 1,3-dioxolane ring back to an aldehyde (—CHO); Zn–Hg/HCl then reduces BOTH the ring ketone (C=O → CH₂) and the newly unmasked —CHO → —CH₃, yielding methylcyclohexane.',
      'Wolff–Kishner (N₂H₄/KOH, Δ): Cyclic acetals are completely resistant to strong base, so only the unprotected ketone reduces → 2-cyclohexyl-1,3-dioxolane.',
    ],
    trapNote:
      'When protecting one carbonyl as a cyclic acetal/ketal to reduce a second carbonyl, always choose Wolff–Kishner—never Clemmensen!',
  },
  {
    id: 'q124',
    pdfNumber: 'Q124',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Nitro-Aldehyde Chemoselectivity: 3-Nitrobenzaldehyde (C.R. vs. W.K.R.)',
    prompt:
      'Identify the major products formed when 3-nitrobenzaldehyde reacts with Clemmensen (C.R., followed by neutralization) versus Wolff–Kishner (W.K.R.).',
    promptVisualKey: 'q124-prompt',
    solutionVisualKey: 'q124-sol',
    options: [
      {
        letter: 'A',
        label: 'C.R. → 3-Methylaniline (m-Toluidine)   |   W.K.R. → 3-Nitrotoluene',
        sublabel: 'Zn/HCl reduces —NO₂ → —NH₂ too; W.K.R. spares —NO₂',
        visualKey: 'q124-opt-a',
      },
      {
        letter: 'B',
        label: 'C.R. → 3-Nitrotoluene   |   W.K.R. → 3-Methylaniline',
        sublabel: 'Metal/acid (Zn/HCl) reduces nitro groups, not W.K.R.',
        visualKey: 'q124-opt-b',
      },
      {
        letter: 'C',
        label: 'Both C.R. and W.K.R. → 3-Nitrotoluene',
        sublabel: 'Forgets that Zn–Hg/HCl is a metal/acid nitro-reducing system',
        visualKey: 'q124-opt-c',
      },
      {
        letter: 'D',
        label: 'C.R. → 3-Aminobenzaldehyde   |   W.K.R. → 3-Nitrotoluene',
        sublabel: 'Zn–Hg/HCl reduces —CHO to —CH₃ as well',
        visualKey: 'q124-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Zn–Hg/HCl is a metal + strong acid mixture—recall what metal/acid systems (Sn/HCl, Fe/HCl, Zn/HCl) always do to aromatic —NO₂ groups!',
    verdict:
      'C.R. reduces both —CHO and —NO₂ to give 3-Methylaniline (m-toluidine), while W.K.R. reduces only —CHO to give 3-Nitrotoluene.',
    solutionSteps: [
      'C.R. (Zn–Hg/HCl): Deoxygenates —CHO → —CH₃ AND simultaneously acts as a metal/acid reducer converting —NO₂ → —NH₂ (isolated as —NH₃⁺Cl⁻ in acid, giving 3-methylaniline on neutralization).',
      'W.K.R. (N₂H₄/KOH, Δ): Hydrazine + KOH without transition-metal catalyst does not reduce aromatic —NO₂ groups, selectively yielding 3-nitrotoluene.',
    ],
    trapNote:
      'Always check for aromatic —NO₂ groups under Clemmensen conditions—Zn/HCl will inevitably reduce them to anilines!',
  },
  {
    id: 'q125',
    pdfNumber: 'Q125',
    topic: 'chemoselectivity-stereo',
    mode: 'multiple',
    title: 'Keto-Amide Behavior: 4-Oxopentanamide Under C.R. & W.K.R.',
    prompt:
      '4-Oxopentanamide (H₂N—CO—CH₂—CH₂—CO—CH₃) is heated under Clemmensen (Zn–Hg/HCl, Δ) and Wolff–Kishner (N₂H₄/KOH, Δ) conditions. Select ALL correct statements.',
    promptVisualKey: 'q125-prompt',
    solutionVisualKey: 'q125-sol',
    options: [
      {
        letter: 'A',
        label: 'In BOTH C.R. and W.K.R., the ketone C=O is selectively deoxygenated to —CH₂—',
        sublabel: 'Ketone carbonyl reduces cleanly under both protocols',
      },
      {
        letter: 'B',
        label: 'Neither C.R. nor W.K.R. reduces the amide —CONH₂ into a primary amine (—CH₂NH₂)',
        sublabel: 'Amide reduction to an amine requires LiAlH₄ or B₂H₆',
      },
      {
        letter: 'C',
        label: 'Under prolonged hot conc. HCl (C.R.) or hot KOH (W.K.R.), the amide hydrolyzes to pentanoic acid (or pentanoate)',
        sublabel: 'Amides undergo thermal acid/base hydrolysis rather than deoxygenation',
      },
      {
        letter: 'D',
        label: 'Wolff–Kishner reduces both carbonyls to yield Pentan-1-amine',
        sublabel: 'False: W.K.R. does not reduce amide carbonyls',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Separate carbonyl reduction from hydrolytic cleavage: can Clemmensen or Wolff–Kishner ever reduce an amide to an amine? What happens to an amide in hot conc. HCl or hot KOH?',
    verdict:
      'Only the ketone deoxygenates, the amide is never reduced to an amine, and harsh hot acid or base hydrolyzes —CONH₂ to —COOH / —COO⁻.',
    solutionSteps: [
      'Both Clemmensen and Wolff–Kishner deoxygenate ONLY the ketone C=O to —CH₂— (forming the pentanoyl chain).',
      'Because the nitrogen lone pair strongly conjugates into the amide carbonyl, neither C.R. nor W.K.R. can reduce —CONH₂ to —CH₂NH₂.',
      'Instead, the harsh thermal aqueous acid (conc. HCl, Δ) in C.R. and hot strong alkali (KOH, Δ) in W.K.R. hydrolyze the primary amide to pentanoic acid (after workup).',
    ],
    trapNote:
      'Do not treat amides like ketones in deoxygenation problems: amides resist both Clemmensen and Wolff–Kishner reduction and instead hydrolyze under prolonged heating.',
  },
  {
    id: 'q126',
    pdfNumber: 'Q126',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Four-Step Haworth-Style Synthesis of Tetralin from Benzene',
    prompt:
      'Identify the final bicyclic product formed when benzene reacts sequentially with (1) succinic anhydride (with AlCl₃), (2) Zn–Hg/HCl, (3) H₂SO₄, Δ, and (4) N₂H₄/NaOH, Δ.',
    promptVisualKey: 'q126-prompt',
    solutionVisualKey: 'q126-sol',
    options: [
      {
        letter: 'A',
        label: 'Tetralin (1,2,3,4-Tetrahydronaphthalene)',
        sublabel: 'Fused benzene + cyclohexane ring via alternating acylation & deoxygenation',
        visualKey: 'q126-opt-a',
      },
      {
        letter: 'B',
        label: 'α-Tetralone (3,4-Dihydronaphthalen-1(2H)-one)',
        sublabel: 'Intermediate after Step 3 before Wolff–Kishner reduction',
        visualKey: 'q126-opt-b',
      },
      {
        letter: 'C',
        label: 'Naphthalene',
        sublabel: 'Requires an extra Pd/C dehydrogenation step',
        visualKey: 'q126-opt-c',
      },
      {
        letter: 'D',
        label: '4-Phenylbutanoic acid',
        sublabel: 'Intermediate after Step 2 before ring closure',
        visualKey: 'q126-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Trace the classic 4-step Haworth annulation: Friedel–Crafts acylation → Clemmensen → intramolecular acylation → Wolff–Kishner!',
    verdict:
      'The 4-step Haworth annulation cleanly constructs Tetralin (1,2,3,4-tetrahydronaphthalene).',
    solutionSteps: [
      'Step (1): Friedel–Crafts acylation of benzene with succinic anhydride gives 4-oxo-4-phenylbutanoic acid.',
      'Step (2): Clemmensen reduction (Zn–Hg/HCl) selectively reduces the ketone while sparing —COOH → 4-phenylbutanoic acid (removing the deactivating C=O so the ring is activated for cyclization!).',
      'Step (3): Heating with H₂SO₄ drives intramolecular Friedel–Crafts acylation to form the 6-membered bicyclic ketone α-tetralone.',
      'Step (4): Wolff–Kishner reduction (N₂H₄/NaOH, Δ) deoxygenates α-tetralone cleanly to tetralin (1,2,3,4-tetrahydronaphthalene).',
    ],
    trapNote:
      'Step 2 (reducing the benzylic ketone BEFORE cyclization) is essential—without it, the electron-withdrawing C=O would deactivate the ring against Step 3 cyclization.',
  },
  {
    id: 'q127',
    pdfNumber: 'Q127',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: '4-Hydroxycyclohexan-1-one Under Hot Clemmensen Conditions',
    prompt:
      'Predict the major hydrocarbon product obtained when 4-hydroxycyclohexan-1-one is heated with Zn–Hg / conc. HCl (Δ).',
    promptVisualKey: 'q127-prompt',
    solutionVisualKey: 'q127-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohexane',
        sublabel: 'Ketone C=O → CH₂ AND acid-sensitive —OH → —Cl → —H',
        visualKey: 'q127-opt-a',
      },
      {
        letter: 'B',
        label: 'Cyclohexanol',
        sublabel: 'Would require basic Wolff–Kishner, not acidic Clemmensen',
        visualKey: 'q127-opt-b',
      },
      {
        letter: 'C',
        label: 'Cyclohexan-1,4-diol',
        sublabel: 'Hydride reduction (NaBH₄), not Clemmensen deoxygenation',
        visualKey: 'q127-opt-c',
      },
      {
        letter: 'D',
        label: 'Benzene',
        sublabel: 'Clemmensen is a reduction, never an aromatization',
        visualKey: 'q127-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Apply the exact Clemmensen alcohol rule: in hot conc. HCl + Zn–Hg, both C=O and acid-sensitive —OH lose oxygen completely.',
    verdict:
      'Both the ketone carbonyl and the acid-sensitive C4 —OH group are eliminated/reduced under Zn–Hg/HCl, yielding Cyclohexane.',
    solutionSteps: [
      'The C1=O ketone undergoes standard Clemmensen deoxygenation to —CH₂—.',
      'Simultaneously, conc. HCl converts the acid-sensitive secondary alcohol —OH into —Cl (R—OH → R—Cl), which metallic Zn reduces to —H (R—Cl → R—H).',
      'To obtain cyclohexanol selectively from 4-hydroxycyclohexanone, one must use basic Wolff–Kishner conditions instead.',
    ],
    trapNote:
      'Remember this exact contrast: 4-hydroxycyclohexanone + Zn–Hg/HCl → cyclohexane, whereas 4-hydroxycyclohexanone + N₂H₄/KOH, Δ → cyclohexanol.',
  },
  {
    id: 'q128',
    pdfNumber: 'Q128',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Base-Sensitive Acid Chloride: 3-Formylcyclopentane-1-carbonyl Chloride + W.K.R.',
    prompt:
      'Predict the major product (after acidic aqueous workup) when 3-formylcyclopentane-1-carbonyl chloride reacts with N₂H₄ / NaOH, Δ.',
    promptVisualKey: 'q128-prompt',
    solutionVisualKey: 'q128-sol',
    options: [
      {
        letter: 'A',
        label: '3-Methylcyclopentane-1-carboxylic acid (via —COO⁻Na⁺)',
        sublabel: '—CHO → —CH₃ by W.K.R.; base-sensitive —COCl hydrolyzes to —COO⁻',
        visualKey: 'q128-opt-a',
      },
      {
        letter: 'B',
        label: '3-Methylcyclopentane-1-carbonyl chloride',
        sublabel: 'Acid chlorides cannot survive hot aqueous NaOH',
        visualKey: 'q128-opt-b',
      },
      {
        letter: 'C',
        label: '1,3-Dimethylcyclopentane',
        sublabel: 'W.K.R. does not deoxygenate acid chlorides to —CH₃',
        visualKey: 'q128-opt-c',
      },
      {
        letter: 'D',
        label: '3-Formylcyclopentane-1-carboxylic acid',
        sublabel: 'Forgets W.K.R. deoxygenation of the aldehyde —CHO',
        visualKey: 'q128-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Under hot basic Wolff–Kishner conditions, what happens to —CHO versus the highly base-sensitive acid chloride —COCl?',
    verdict:
      '—CHO deoxygenates to —CH₃ while the base-sensitive —COCl hydrolyzes in hot NaOH to sodium 3-methylcyclopentanecarboxylate (3-Methylcyclopentane-1-carboxylic acid on workup).',
    solutionSteps: [
      'The aldehyde (—CHO) forms a hydrazone with N₂H₄ and undergoes complete Wolff–Kishner deoxygenation in hot NaOH to —CH₃.',
      'The acid chloride (—COCl) is highly base-sensitive: aqueous NaOH hydrolyzes it rapidly to the resonance-stabilized carboxylate salt (—COO⁻Na⁺), which resists further reduction.',
      'Neutralization gives 3-methylcyclopentane-1-carboxylic acid.',
    ],
    trapNote:
      'Acid chlorides never survive Wolff–Kishner conditions intact, nor do they reduce to —CH₃—they hydrolyze to carboxylate salts.',
  },
  {
    id: 'q129',
    pdfNumber: 'Q129',
    topic: 'chemoselectivity-stereo',
    mode: 'single',
    title: 'Counting Optically Active Carbonyl Isomers (M = 100 g/mol) Giving Achiral Alkanes',
    prompt:
      'Find the TOTAL number of optically active carbonyl compounds of molar mass 100 g/mol (counting enantiomers) that produce optically INACTIVE alkanes upon Clemmensen reduction (Zn–Hg/HCl).',
    promptVisualKey: 'q129-prompt',
    solutionVisualKey: 'q129-sol',
    options: [
      {
        letter: 'A',
        label: '4 optically active compounds',
        sublabel: 'Counts only the 4 constitutional skeletons (forgets R/S enantiomers)',
      },
      {
        letter: 'B',
        label: '6 optically active compounds',
        sublabel: 'Counts only the 3 chiral aldehydes (×2) and misses the chiral ketone',
      },
      {
        letter: 'C',
        label: '8 optically active compounds',
        sublabel: '3 chiral aldehydes + 1 chiral ketone = 4 racemic pairs (8 enantiomers)',
      },
      {
        letter: 'D',
        label: '10 optically active compounds',
        sublabel: 'Over-counts achiral 2-ethylbutanal as chiral',
      },
    ],
    correctLetters: ['C'],
    hint: 'Solve 14n + 16 = 100 to get the molecular formula C₆H₁₂O, list every aldehyde and ketone with a chiral center, and remember each chiral skeleton has 2 enantiomers (d and l)!',
    verdict:
      'There are 8 optically active C₆H₁₂O carbonyl compounds (4 structural isomers × 2 enantiomers), and ALL 8 yield optically inactive C₆H₁₄ alkanes.',
    solutionSteps: [
      'Molar mass 100 g/mol for CₙH₂ₙO gives 14n + 16 = 100 → n = 6, so the formula is C₆H₁₂O (cyclic ketones have mass 98 or 112, so only acyclic C₆H₁₂O fits).',
      'Chiral C₆H₁₂O aldehydes (3 structures × 2 enantiomers = 6): (1) 2-methylpentanal → 2-methylpentane; (2) 3-methylpentanal → 3-methylpentane; (3) 2,3-dimethylbutanal → 2,3-dimethylbutane.',
      'Chiral C₆H₁₂O ketone (1 structure × 2 enantiomers = 2): (4) 3-methylpentan-2-one → 3-methylpentane.',
      'Since EVERY C₆H₁₄ alkane is achiral (the smallest chiral alkane is C₇H₁₆), all 4 × 2 = 8 optically active carbonyl compounds produce optically inactive alkanes.',
    ],
    trapNote:
      'Watch out for 2-ethylbutanal (CH(Et)₂CHO)—it has two identical ethyl groups, so it is achiral! And never forget to multiply the 4 chiral structures by 2 for their (R) and (S) enantiomers.',
  },
] as const;
