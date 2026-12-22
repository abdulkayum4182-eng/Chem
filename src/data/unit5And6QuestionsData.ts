import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 5.3 (Aldehyde Diagnostic Tests) & Unit 6 (Carbenes, Carbylamine & Cyclopropanation).
 * Structure-first original practice bank with zero hardcoded option letters and zero jargon.
 */
export const UNIT5_L3_QUESTIONS: readonly McqQuestion[] = [
  {
    id: 'q149-phcho-tollens-fehling',
    pdfNumber: 'Q149',
    topic: 'aldehyde-diagnostic-tests',
    mode: 'single',
    title: 'Benzaldehyde with Tollens’ vs. Fehling’s Reagent',
    prompt:
      'Benzaldehyde is tested separately with warm Tollens’ reagent ([Ag(NH₃)₂]⁺ / OH⁻) and Fehling’s solution (Cu²⁺ / tartrate / OH⁻). What is observed?',
    promptVisualKey: 'u53-q149-prompt',
    solutionVisualKey: 'u53-q149-sol',
    options: [
      {
        letter: 'A',
        label: 'Positive Tollens’ (Ag↓ mirror); Negative Fehling’s (no Cu₂O ppt)',
        sublabel: 'Aromatic conjugation resists milder Cu²⁺',
      },
      {
        letter: 'B',
        label: 'Positive in BOTH Tollens’ (Ag↓) and Fehling’s (brick-red Cu₂O↓)',
        sublabel: 'All aldehydes reduce Cu²⁺ equally',
      },
      {
        letter: 'C',
        label: 'Negative Tollens’; Positive Fehling’s (brick-red Cu₂O↓)',
        sublabel: 'Cu²⁺ is a stronger oxidizer than Ag⁺',
      },
      {
        letter: 'D',
        label: 'Negative in BOTH Tollens’ and Fehling’s solutions',
        sublabel: 'Aromatic aldehydes are inert to mild oxidizers',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare the oxidizing strength of Ag⁺ in Tollens’ against Cu²⁺ in Fehling’s, and remember how the phenyl ring stabilizes —CHO.',
    verdict:
      'Benzaldehyde gives a bright silver mirror with Tollens’ reagent, but fails to precipitate brick-red Cu₂O with Fehling’s or Benedict’s solution.',
    solutionSteps: [
      'Resonance donation from the benzene ring into the carbonyl reduces the electrophilicity and reducing power of the aldehydic C—H bond.',
      'Tollens’ reagent ([Ag(NH₃)₂]⁺) has a high enough reduction potential to oxidize benzaldehyde to benzoate (PhCOO⁻) while depositing a metallic Ag⁰ mirror.',
      'Fehling’s and Benedict’s Cu²⁺ complexes are milder oxidizers: they oxidize aliphatic aldehydes to Cu₂O↓, but leave aromatic benzaldehyde unreacted (blue solution remains).',
    ],
    trapNote:
      'Never assume all aldehydes pass Fehling’s test — Fehling’s and Benedict’s specifically separate aliphatic aldehydes from aromatic aldehydes like benzaldehyde.',
  },
  {
    id: 'q150-formic-acid-tests',
    pdfNumber: 'Q150',
    topic: 'aldehyde-diagnostic-tests',
    mode: 'single',
    title: 'Identifying the Reducing Carboxylic Acid',
    prompt:
      'Which of the following structures gives BOTH a silver mirror with Tollens’ reagent AND a brick-red Cu₂O precipitate with Fehling’s solution?',
    promptVisualKey: 'u53-q150-prompt',
    solutionVisualKey: 'u53-q150-sol',
    options: [
      {
        letter: 'A',
        label: 'Formic acid (H—COOH)',
        visualKey: 'u53-q150-opt-a',
      },
      {
        letter: 'B',
        label: 'Acetic acid (CH₃—COOH)',
        visualKey: 'u53-q150-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzoic acid (Ph—COOH)',
        visualKey: 'u53-q150-opt-c',
      },
      {
        letter: 'D',
        label: 'Propanone (CH₃—CO—CH₃)',
        visualKey: 'u53-q150-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Look closely at the left side of the carbonyl group in each structure — one carboxylic acid actually hides an aldehydic H—C=O bond.',
    verdict:
      'Formic acid (H—COOH) contains a direct H—C=O aldehydic unit, so it reduces both Tollens’ (Ag↓) and Fehling’s (Cu₂O↓) while oxidizing completely to CO₂.',
    solutionSteps: [
      'Draw formic acid as H—C(=O)—OH: the carbonyl carbon bears a hydrogen atom just like an aldehyde.',
      'In basic Tollens’ or Fehling’s solution, the formate ion (H—COO⁻) is oxidized smoothly to carbonate / CO₂, depositing metallic Ag⁰ or brick-red Cu₂O.',
      'Acetic acid (CH₃COOH), benzoic acid (PhCOOH), and acetone (CH₃COCH₃) have no H directly attached to C=O, so all three fail both tests.',
    ],
    trapNote:
      'Formic acid is the ONLY simple carboxylic acid that reduces Tollens’ and Fehling’s reagents (and it is also oxidized by HgCl₂ to white Hg₂Cl₂).',
  },
  {
    id: 'q151-alpha-hydroxy-ketone',
    pdfNumber: 'Q151',
    topic: 'aldehyde-diagnostic-tests',
    mode: 'multiple',
    title: 'Base-Catalyzed Enediol Tautomerization in Hydroxyketones',
    prompt:
      'Which of the following hydroxyketone structures give a POSITIVE silver mirror with warm Tollens’ reagent?',
    promptVisualKey: 'u53-q151-prompt',
    solutionVisualKey: 'u53-q151-sol',
    options: [
      {
        letter: 'A',
        label: '2-Hydroxy-1-phenylethan-1-one (Ph—CO—CH₂OH)',
        visualKey: 'u53-q151-opt-a',
      },
      {
        letter: 'B',
        label: '3-Hydroxybutan-2-one (CH₃—CO—CH(OH)—CH₃)',
        visualKey: 'u53-q151-opt-b',
      },
      {
        letter: 'C',
        label: '4-Hydroxybutan-2-one (β-hydroxyketone)',
        visualKey: 'u53-q151-opt-c',
      },
      {
        letter: 'D',
        label: 'Acetophenone (Ph—CO—CH₃)',
        visualKey: 'u53-q151-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Check which substrates have an —OH directly on the α-carbon next to C=O (an α-hydroxyketone / acyloin unit) that can enolize or oxidize under basic Tollens’ conditions.',
    verdict:
      'Both α-hydroxyketones (Ph—CO—CH₂OH and 3-hydroxybutan-2-one) give a positive Tollens’ silver mirror; the β-hydroxyketone and simple ketone do not.',
    solutionSteps: [
      'Terminal α-hydroxyketone Ph—CO—CH₂OH tautomerizes in alkaline Tollens’ reagent via an enediol intermediate (Ph—C(OH)=CH—OH) to the α-hydroxyaldehyde Ph—CH(OH)—CHO, which immediately reduces Ag⁺ to Ag⁰.',
      'Internal α-hydroxyketone 3-hydroxybutan-2-one (acetoin) is also oxidized cleanly by basic [Ag(NH₃)₂]⁺ to the 1,2-diketone (butane-2,3-dione) with a silver mirror.',
      'In 4-hydroxybutan-2-one, the —OH sits at the β-carbon (too far to form a 1,2-enediol), and acetophenone has no α-OH at all — so both give negative Tollens’ tests.',
    ],
    trapNote:
      'Both terminal α-hydroxyketones (like fructose) and internal α-hydroxyketones (acyloins/benzoin) pass Tollens’ test — β- or γ-hydroxyketones do NOT.',
  },
  {
    id: 'q152-hemiacetal-vs-acetal',
    pdfNumber: 'Q152',
    topic: 'aldehyde-diagnostic-tests',
    mode: 'single',
    title: 'Cyclic Hemiacetal vs. Locked Acetal Reducing Behavior',
    prompt:
      'Which cyclic oxygen heterocycle opens in aqueous base to give a positive silver mirror with Tollens’ reagent and brick-red Cu₂O with Benedict’s solution?',
    promptVisualKey: 'u53-q152-prompt',
    solutionVisualKey: 'u53-q152-sol',
    options: [
      {
        letter: 'A',
        label: '2-Hydroxytetrahydropyran (cyclic hemiacetal)',
        visualKey: 'u53-q152-opt-a',
      },
      {
        letter: 'B',
        label: '2-Methoxytetrahydropyran (locked cyclic acetal)',
        visualKey: 'u53-q152-opt-b',
      },
      {
        letter: 'C',
        label: 'Tetrahydropyran (cyclic ether)',
        visualKey: 'u53-q152-opt-c',
      },
      {
        letter: 'D',
        label: '2,2-Dimethoxypropane (acyclic ketal)',
        visualKey: 'u53-q152-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Find the ring carbon bonded simultaneously to an ethereal —O— AND a free —OH group (a hemiacetal) that can equilibrate with an open-chain aldehyde in base.',
    verdict:
      'Only 2-hydroxytetrahydropyran is a cyclic hemiacetal: base deprotonates its free anomeric —OH to unmask the open-chain 5-hydroxypentanal (—CHO), giving positive Tollens’ and Benedict’s tests.',
    solutionSteps: [
      'A hemiacetal carbon carries both —OR (ring oxygen) and a free —OH group. In alkaline Tollens’/Benedict’s solution, OH⁻ deprotonates —OH and pushes open the ring to form a free aliphatic aldehyde.',
      '2-Methoxytetrahydropyran and 2,2-dimethoxypropane are full acetals/ketals (carrying —OR and —OCH₃ with no free —OH); acetals are completely stable in base and cannot open to an aldehyde.',
      'Tetrahydropyran is a simple cyclic ether with no carbonyl oxidation state at all.',
    ],
    trapNote:
      'This is the exact reason glucose, maltose, and lactose (free hemiacetal —OH) are reducing sugars while sucrose and methyl glucosides (locked acetals) are non-reducing.',
  },
  {
    id: 'q153-terminal-alkyne-trap',
    pdfNumber: 'Q153',
    topic: 'aldehyde-diagnostic-tests',
    mode: 'single',
    title: 'Terminal Alkyne vs. Aliphatic Aldehyde with Tollens’ Reagent',
    prompt:
      '1-Butyne and butanal are each treated with ammoniacal AgNO₃ (Tollens’ reagent). What correctly compares their reactions?',
    promptVisualKey: 'u53-q153-prompt',
    solutionVisualKey: 'u53-q153-sol',
    options: [
      {
        letter: 'A',
        label: 'Butanal gives a metallic Ag⁰ silver mirror; 1-butyne gives a white precipitate of CH₃CH₂C≡C—Ag',
        sublabel: 'Redox oxidation vs. acid–base salt formation',
      },
      {
        letter: 'B',
        label: 'Both give a metallic Ag⁰ silver mirror by oxidizing the terminal carbon',
        sublabel: 'Same redox pathway',
      },
      {
        letter: 'C',
        label: '1-Butyne gives a brick-red Cu₂O precipitate; butanal gives a white precipitate',
        sublabel: 'Reversed precipitate colors',
      },
      {
        letter: 'D',
        label: 'Butanal gives a silver mirror; 1-butyne does not react at all',
        sublabel: 'Alkynes are inert to Ag⁺',
      },
    ],
    correctLetters: ['A'],
    hint: 'Terminal alkynes have an acidic sp C—H proton, so they undergo acid–base exchange with Ag⁺ rather than redox reduction to metallic Ag⁰.',
    verdict:
      'Butanal undergoes redox oxidation to deposit metallic Ag⁰ (silver mirror), whereas 1-butyne reacts by acid–base proton loss to precipitate white silver butynide (CH₃CH₂C≡C—Ag).',
    solutionSteps: [
      'Butanal (CH₃CH₂CH₂CHO) is oxidized by [Ag(NH₃)₂]⁺ / OH⁻ to butanoate (CH₃CH₂CH₂COO⁻), reducing Ag⁺ to shiny metallic Ag⁰ (silver mirror).',
      '1-Butyne (CH₃CH₂C≡C—H) is NOT oxidized — its acidic terminal sp C—H proton is simply replaced by Ag⁺ to form an insoluble white precipitate of silver acetylide (CH₃CH₂C≡C—Ag↓).',
      'With Fehling’s solution, butanal gives brick-red Cu₂O↓, while 1-butyne does not reduce Cu²⁺ (it only forms a red copper(I) acetylide salt with ammoniacal Cu₂Cl₂).',
    ],
    trapNote:
      'Watch exam phrasing closely: terminal alkynes react with ammoniacal AgNO₃ to give a WHITE precipitate — never a silver mirror.',
  },
];

export const UNIT6_QUESTIONS: readonly McqQuestion[] = [
  /* ==================== LESSON 6.1: CARBENE STABILITY & GEOMETRY ==================== */
  {
    id: 'q165-halocarbene-stability',
    pdfNumber: 'Q165',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Relative Stability Order of Singlet Dihalocarbenes',
    prompt:
      'Arrange the four singlet dihalocarbenes (:CF₂, :CCl₂, :CBr₂, :CI₂) in decreasing order of thermodynamic stability.',
    promptVisualKey: 'u61-q165-prompt',
    solutionVisualKey: 'u61-q165-sol',
    options: [
      {
        letter: 'A',
        label: ':CF₂  >  :CCl₂  >  :CBr₂  >  :CI₂',
        sublabel: 'Controlled by 2pπ–npπ lone-pair back-bonding',
      },
      {
        letter: 'B',
        label: ':CI₂  >  :CBr₂  >  :CCl₂  >  :CF₂',
        sublabel: 'Controlled purely by −I electronegativity',
      },
      {
        letter: 'C',
        label: ':CCl₂  >  :CF₂  >  :CBr₂  >  :CI₂',
        sublabel: '3p–2p beats 2p–2p overlap',
      },
      {
        letter: 'D',
        label: ':CBr₂  >  :CCl₂  >  :CI₂  >  :CF₂',
        sublabel: 'Middle halogen size optimum',
      },
    ],
    correctLetters: ['A'],
    hint: 'A singlet carbene carbon has an empty 2p orbital begging for π-electron donation — which halogen lone pair matches carbon’s 2p size best?',
    verdict:
      'Stability decreases strictly as :CF₂ > :CCl₂ > :CBr₂ > :CI₂ because 2pπ–2pπ back-bonding from fluorine to carbon’s vacant 2p orbital is by far the strongest.',
    solutionSteps: [
      'A singlet dihalocarbene has an empty 2p orbital on the sextet carbon atom, making it strongly electron-deficient.',
      'Halogen lone pairs donate electron density into this empty 2p orbital (pπ–pπ back-bonding).',
      'Orbital size matching drops rapidly down the group: 2p-F/2p-C >> 3p-Cl/2p-C > 4p-Br/2p-C > 5p-I/2p-C, outweighing the −I effect and setting the order :CF₂ > :CCl₂ > :CBr₂ > :CI₂.',
    ],
    trapNote:
      'Do not confuse dihalocarbene stability (:CF₂ most stable via 2p–2p back-bonding) with trihalomethyl carbanion stability (⁻CCl₃ > ⁻CF₃ via d-orbital/polarizability).',
  },
  {
    id: 'q165b-chfclbr-elimination',
    pdfNumber: 'Q165B',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Selective α-Elimination of a Mixed Haloform (CHFClBr)',
    prompt:
      'Bromochlorofluoromethane (CHFClBr) is heated with aqueous KOH. Predict the major carbene intermediate formed by α-elimination.',
    promptVisualKey: 'u61-q165b-prompt',
    solutionVisualKey: 'u61-q165b-sol',
    options: [
      {
        letter: 'A',
        label: ':CFCl (chlorofluorocarbene)',
        visualKey: 'u61-q165b-opt-a',
      },
      {
        letter: 'B',
        label: ':CFBr (bromofluorocarbene)',
        visualKey: 'u61-q165b-opt-b',
      },
      {
        letter: 'C',
        label: ':CClBr (bromochlorocarbene)',
        visualKey: 'u61-q165b-opt-c',
      },
      {
        letter: 'D',
        label: ':CHCl (chlorocarbene)',
        visualKey: 'u61-q165b-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'First OH⁻ removes the acidic proton H⁺; next, which of the three halogens (F, Cl, or Br) has the weakest C—X bond and leaves fastest?',
    verdict:
      'Br⁻ is the best leaving group (Br⁻ > Cl⁻ >> F⁻), so α-elimination expels Br⁻ selectively from ⁻CFClBr to yield :CFCl.',
    solutionSteps: [
      'Step 1 (fast acid–base equilibrium): OH⁻ strips the acidic H⁺ from CHFClBr to form the carbanion ⁻C(F)(Cl)(Br).',
      'Step 2 (rate-determining α-loss): Breaking the weakest C—X bond ejects the best leaving group. Since C—Br is much weaker than C—Cl and C—F, Br⁻ departs first.',
      'Fluorine and chlorine remain bonded to carbon, producing singlet chlorofluorocarbene (:CFCl) stabilized by 2p–2p fluorine back-bonding.',
    ],
    trapNote:
      'The most electronegative halogen (F) holds on the TIGHTEST (worst leaving group) — never expel F⁻ when Br⁻ or Cl⁻ is attached to the same carbon.',
  },
  {
    id: 'q165c-singlet-vs-triplet',
    pdfNumber: 'Q165C',
    topic: 'carbenes-cyclopropanation',
    mode: 'multiple',
    title: 'Electronic Structure & Reactivity of Singlet :CCl₂',
    prompt:
      'Select ALL true statements describing dichlorocarbene (:CCl₂) generated from CHCl₃ and aqueous KOH.',
    promptVisualKey: 'u61-q165c-prompt',
    solutionVisualKey: 'u61-q165c-sol',
    options: [
      {
        letter: 'A',
        label: 'Its carbon is sp² hybridized with a bent geometry and a vacant p orbital',
        sublabel: 'Singlet orbital configuration',
      },
      {
        letter: 'B',
        label: 'It is a neutral, electron-deficient sextet species that acts as an electrophile',
        sublabel: '6 valence electrons on C',
      },
      {
        letter: 'C',
        label: 'It is diamagnetic because its two non-bonding electrons are spin-paired',
        sublabel: 'Zero unpaired electrons',
      },
      {
        letter: 'D',
        label: 'It has a linear sp ground state with two unpaired parallel-spin electrons',
        sublabel: 'Triplet diradical state',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Because chlorine lone pairs back-donate into the vacant p orbital, :CCl₂ adopts a singlet ground state (unlike parent :CH₂ which prefers a triplet ground state).',
    verdict:
      'Dichlorocarbene (:CCl₂) is a bent sp², diamagnetic, neutral electrophile carrying 6 valence electrons and an empty p orbital.',
    solutionSteps: [
      'Singlet :CCl₂ places its two non-bonding electrons spin-paired in one sp² hybrid orbital, leaving a perpendicular p orbital vacant (bent geometry, ~109°).',
      'With zero unpaired electrons, singlet :CCl₂ is diamagnetic — not a paramagnetic triplet diradical.',
      'Counting electrons around carbon gives 4 bonding + 2 non-bonding = 6 valence electrons (incomplete octet), so it attacks π-bonds and lone pairs as a potent neutral electrophile.',
    ],
    trapNote:
      'Parent methylene (:CH₂) is more stable as a triplet diradical, whereas dihalocarbenes (:CF₂, :CCl₂) are stabilized in the SINGLET state by halogen back-bonding.',
  },
  {
    id: 'q165d-chcl3-koh-electrophile',
    pdfNumber: 'Q165D',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Isotopic D₂O Evidence for the CHCl₃ / OH⁻ Mechanism',
    prompt:
      'When CHCl₃ is stirred with NaOD in D₂O, unreacted chloroform rapidly converts to CDCl₃ before hydrolysis completes. What does this prove about :CCl₂ formation?',
    promptVisualKey: 'u61-q165d-prompt',
    solutionVisualKey: 'u61-q165d-sol',
    options: [
      {
        letter: 'A',
        label: 'Deprotonation to ⁻CCl₃ is fast and reversible, while loss of Cl⁻ to :CCl₂ is the slow rate-determining step',
        sublabel: 'E1cb-like α-elimination',
      },
      {
        letter: 'B',
        label: 'H⁺ and Cl⁻ leave simultaneously in a single concerted 1-step transition state',
        sublabel: 'Concerted E2-like α-elimination',
      },
      {
        letter: 'C',
        label: 'Cl⁻ leaves first to give a +CHCl₂ carbocation before D⁺ attaches',
        sublabel: 'Carbocation pathway',
      },
      {
        letter: 'D',
        label: 'Free-radical homolysis of C—H occurs spontaneously in D₂O',
        sublabel: 'Radical chain exchange',
      },
    ],
    correctLetters: ['A'],
    hint: 'For CDCl₃ to accumulate in solution, an intermediate anion must form rapidly and re-capture D⁺ faster than it loses Cl⁻.',
    verdict:
      'Rapid H/D exchange to CDCl₃ proves fast reversible formation of the trichloromethyl carbanion (⁻CCl₃), followed by slow rate-determining α-loss of Cl⁻.',
    solutionSteps: [
      'OD⁻ rapidly abstracts H⁺ from CHCl₃ to form the resonance/inductively stabilized carbanion ⁻CCl₃.',
      'Because the subsequent loss of Cl⁻ to form :CCl₂ is slow (rate-determining), most ⁻CCl₃ ions simply re-protonate from the D₂O solvent to form CDCl₃.',
      'If H⁺ and Cl⁻ departed together in one concerted step, no discrete ⁻CCl₃ intermediate would exist to pick up D⁺ and regenerate CDCl₃.',
    ],
    trapNote:
      'This classic kinetic isotope/exchange experiment establishes the two-step (pre-equilibrium carbanion + slow α-loss of Cl⁻) mechanism for :CCl₂ generation.',
  },

  /* ==================== LESSON 6.2: CARBYLAMINE AMINE TEST ==================== */
  {
    id: 'q166-carbylamine-screen',
    pdfNumber: 'Q166',
    topic: 'carbenes-cyclopropanation',
    mode: 'multiple',
    title: 'Screening Nitrogen Structures with the Carbylamine Test',
    prompt:
      'Which of the following compounds give a POSITIVE carbylamine test (foul-smelling isocyanide) on warming with CHCl₃ and alcoholic KOH?',
    promptVisualKey: 'u62-q166-prompt',
    solutionVisualKey: 'u62-q166-sol',
    options: [
      {
        letter: 'A',
        label: 'tert-Butylamine ((CH₃)₃C—NH₂)',
        visualKey: 'u62-q166-opt-a',
      },
      {
        letter: 'B',
        label: 'p-Toluidine (4-methylaniline)',
        visualKey: 'u62-q166-opt-b',
      },
      {
        letter: 'C',
        label: 'N-Methylaniline (Ph—NH—CH₃)',
        visualKey: 'u62-q166-opt-c',
      },
      {
        letter: 'D',
        label: 'Benzamide (Ph—CONH₂)',
        visualKey: 'u62-q166-opt-d',
      },
    ],
    correctLetters: ['A', 'B'],
    hint: 'Classify the NITROGEN atom (not the carbon skeleton): only free 1° aliphatic and 1° aromatic amines (—NH₂ bonded to alkyl or aryl carbon) pass.',
    verdict:
      'Both tert-butylamine (1° aliphatic amine) and p-toluidine (1° aromatic amine) form foul-smelling isocyanides; N-methylaniline (2° amine) and benzamide (amide) fail.',
    solutionSteps: [
      'In tert-butylamine, nitrogen is bonded to only ONE carbon and carries two N—H bonds — it is a genuine 1° aliphatic amine and passes cleanly to (CH₃)₃C—N⁺≡C⁻.',
      'p-Toluidine has an —NH₂ group directly on the benzene ring — it is a 1° aromatic amine and forms p-tolyl isocyanide.',
      'N-Methylaniline is a 2° amine (only 1 N—H bond), and benzamide is an amide whose nitrogen lone pair is tied up in C=O resonance — neither gives an isocyanide.',
    ],
    trapNote:
      'The biggest carbylamine trap is mistaking tert-butylamine for a 3° amine: amine degree counts carbons on NITROGEN, so (CH₃)₃C—NH₂ is 1° and PASSES!',
  },
  {
    id: 'q168-aniline-carbylamine',
    pdfNumber: 'Q168',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Aniline → Carbylamine → Hydride Reduction Sequence',
    prompt:
      'Aniline is warmed with CHCl₃ / alcoholic KOH to give product X, which is then reduced with excess LiAlH₄ followed by H₂O workup to give Y. Identify structure Y.',
    promptVisualKey: 'u62-q168-prompt',
    solutionVisualKey: 'u62-q168-sol',
    options: [
      {
        letter: 'A',
        label: 'N-Methylaniline (Ph—NH—CH₃)',
        visualKey: 'u62-q168-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzylamine (Ph—CH₂—NH₂)',
        visualKey: 'u62-q168-opt-b',
      },
      {
        letter: 'C',
        label: 'N,N-Dimethylaniline (Ph—N(CH₃)₂)',
        visualKey: 'u62-q168-opt-c',
      },
      {
        letter: 'D',
        label: 'p-Toluidine (4-CH₃—C₆H₄—NH₂)',
        visualKey: 'u62-q168-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Track atom connectivity carefully: the carbylamine reaction attaches the new carbon to NITROGEN (Ph—N≡C), not to the benzene ring.',
    verdict:
      'Carbylamine converts aniline to phenyl isocyanide (Ph—N⁺≡C⁻), and LiAlH₄ reduces the —N≡C group straight to N-methylaniline (Ph—NH—CH₃).',
    solutionSteps: [
      'Step 1: Aniline (Ph—NH₂) + CHCl₃ + 3 KOH (Δ) → phenyl isocyanide (X = Ph—N⁺≡C⁻). Notice the phenyl ring stays bonded to N, while the carbene carbon sits at the terminal end.',
      'Step 2: LiAlH₄ (or H₂/Ni) adds four hydrogens across the N≡C triple bond: N receives 1 H and the terminal carbon receives 3 H atoms.',
      'The final product Y is the 2° amine N-methylaniline (Ph—NH—CH₃) — NOT benzylamine (which would come from reducing benzonitrile Ph—C≡N).',
    ],
    trapNote:
      'Memorize the clean contrast: R—C≡N + LiAlH₄ → R—CH₂NH₂ (1° amine), whereas R—N≡C + LiAlH₄ → R—NH—CH₃ (N-methyl 2° amine).',
  },
  {
    id: 'q170-carbylamine-chain',
    pdfNumber: 'Q170',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Nitrobenzene → Carbylamine → Acidic Hydrolysis Chain',
    prompt:
      'Nitrobenzene undergoes the 3-step sequence: (1) Sn / HCl, (2) CHCl₃ / alc. KOH (Δ), (3) excess H₃O⁺ / Δ. What are the final organic products after step 3?',
    promptVisualKey: 'u62-q170-prompt',
    solutionVisualKey: 'u62-q170-sol',
    options: [
      {
        letter: 'A',
        label: 'Anilinium ion (Ph—NH₃⁺) + Formic acid (HCOOH)',
        visualKey: 'u62-q170-opt-a',
      },
      {
        letter: 'B',
        label: 'Benzoic acid (Ph—COOH) + NH₄⁺',
        visualKey: 'u62-q170-opt-b',
      },
      {
        letter: 'C',
        label: 'N-Methylaniline (Ph—NH—CH₃) + CO₂',
        visualKey: 'u62-q170-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenol (Ph—OH) + HCN',
        visualKey: 'u62-q170-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Identify the intermediate after Step 2 (an isocyanide, Ph—N≡C), then cleave the N≡C bond by acidic hydrolysis (water adds to the terminal carbon).',
    verdict:
      'Acidic hydrolysis of phenyl isocyanide (Ph—N⁺≡C⁻) regenerates aniline (protonated as Ph—NH₃⁺ in acid) plus formic acid (HCOOH) from the terminal carbene carbon.',
    solutionSteps: [
      'Step 1 (Sn / HCl): Nitrobenzene (Ph—NO₂) is reduced cleanly to aniline (Ph—NH₂).',
      'Step 2 (CHCl₃ / alc. KOH, Δ): Aniline undergoes the carbylamine reaction to yield phenyl isocyanide (Ph—N⁺≡C⁻).',
      'Step 3 (H₃O⁺ / Δ): Unlike nitriles (which hydrolyze to Ph—COOH + NH₄⁺), isocyanides hydrolyze ONLY in acid (not in dilute base) via formanilide to give Ph—NH₃⁺ + HCOOH.',
    ],
    trapNote:
      'Contrast hydrolysis products cleanly: Ph—C≡N + H₃O⁺ → Ph—COOH + NH₄⁺, whereas Ph—N≡C + H₃O⁺ → Ph—NH₃⁺ + HCOOH.',
  },

  /* ==================== LESSON 6.3: ALKENE CYCLOPROPANATION ==================== */
  {
    id: 'q183-cis-butene-ccl2',
    pdfNumber: 'Q183',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Stereospecific Syn-Addition of :CCl₂ to cis-2-Butene',
    prompt:
      'cis-2-Butene is treated with CHCl₃ and aqueous KOH. Identify the exact major stereochemical product.',
    promptVisualKey: 'u63-q183-prompt',
    solutionVisualKey: 'u63-q183-sol',
    options: [
      {
        letter: 'A',
        label: 'cis-1,1-Dichloro-2,3-dimethylcyclopropane (single meso compound)',
        visualKey: 'u63-q183-opt-a',
      },
      {
        letter: 'B',
        label: '(±)-trans-1,1-Dichloro-2,3-dimethylcyclopropane (racemic pair)',
        visualKey: 'u63-q183-opt-b',
      },
      {
        letter: 'C',
        label: 'Mixture of both cis and trans cyclopropanes',
        visualKey: 'u63-q183-opt-c',
      },
      {
        letter: 'D',
        label: '2,3-Dichlorobutane (open-chain anti addition)',
        visualKey: 'u63-q183-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'CHCl₃ / KOH produces SINGLET :CCl₂, which adds in a single concerted step with zero C—C bond rotation.',
    verdict:
      'Singlet :CCl₂ adds stereospecifically syn to cis-2-butene, yielding exclusively cis-1,1-dichloro-2,3-dimethylcyclopropane — a single achiral meso compound.',
    solutionSteps: [
      'CHCl₃ + aq. KOH generates bent sp² singlet :CCl₂ by α-elimination.',
      'Singlet :CCl₂ undergoes concerted 1-step syn-cyclopropanation across the π-bond of cis-2-butene; because no open diradical forms, the two —CH₃ groups remain locked cis (both wedge).',
      'An internal plane of symmetry slices through the CCl₂ carbon and the midpoint of the C2—C3 bond, so the two chiral centers cancel out internally (1 meso product, optically inactive).',
    ],
    trapNote:
      'Top-face attack and bottom-face attack on cis-2-butene produce the EXACT SAME superimposable meso molecule — count 1 stereoisomer, NOT 2!',
  },
  {
    id: 'q184-trans-butene-ccl2',
    pdfNumber: 'Q184',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Stereospecific Syn-Addition of :CCl₂ to trans-2-Butene',
    prompt:
      'trans-2-Butene reacts with CHCl₃ and aqueous KOH. Identify the major cyclopropanation product and stereoisomer count.',
    promptVisualKey: 'u63-q184-prompt',
    solutionVisualKey: 'u63-q184-sol',
    options: [
      {
        letter: 'A',
        label: '(±)-trans-1,1-Dichloro-2,3-dimethylcyclopropane (2 enantiomers, racemic)',
        visualKey: 'u63-q184-opt-a',
      },
      {
        letter: 'B',
        label: 'cis-1,1-Dichloro-2,3-dimethylcyclopropane (1 meso compound)',
        visualKey: 'u63-q184-opt-b',
      },
      {
        letter: 'C',
        label: 'Single optically active (+)-trans enantiomer only',
        visualKey: 'u63-q184-opt-c',
      },
      {
        letter: 'D',
        label: '1,1-Dichloro-2-ethylcyclopropane (rearranged ring)',
        visualKey: 'u63-q184-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Preserve the trans relationship of the two methyl groups on the cyclopropane ring, then check whether top-face and bottom-face attacks give identical or mirror-image products.',
    verdict:
      'Concerted syn-addition of singlet :CCl₂ to trans-2-butene gives exclusively the trans-cyclopropane as a 50:50 racemic (±) pair of (2R,3R) and (2S,3S) enantiomers.',
    solutionSteps: [
      'Concerted syn-addition locks one —CH₃ wedge and the other —CH₃ dash (100% trans retention).',
      'Check symmetry: the trans-1,1-dichloro-2,3-dimethylcyclopropane has NO plane of symmetry and NO center of inversion, so it is chiral.',
      'Because achiral :CCl₂ approaches the planar top and bottom faces of trans-2-butene at identical rates, equal 50:50 amounts of (2R,3R) and (2S,3S) form (2 stereoisomers, racemic mixture, net optically inactive).',
    ],
    trapNote:
      'Never expect a single optically active enantiomer from achiral reactants! Starting with achiral trans-2-butene + achiral :CCl₂ ALWAYS produces an optically inactive 50:50 (±) racemate.',
  },
  {
    id: 'q186-diene-regioselectivity',
    pdfNumber: 'Q186',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Regioselective Mono-Cyclopropanation of an Unsymmetrical Diene',
    prompt:
      '5-Methylhexa-1,4-diene is treated with 1 equivalent of CHCl₃ / KOH (generating 1 eq of :CCl₂). Predict the major mono-addition product.',
    promptVisualKey: 'u63-q186-prompt',
    solutionVisualKey: 'u63-q186-sol',
    options: [
      {
        letter: 'A',
        label: 'Dichlorocyclopropane on the trisubstituted C4=C5 bond (terminal C1=C2 intact)',
        visualKey: 'u63-q186-opt-a',
      },
      {
        letter: 'B',
        label: 'Dichlorocyclopropane on the terminal C1=C2 bond (trisubstituted C4=C5 intact)',
        visualKey: 'u63-q186-opt-b',
      },
      {
        letter: 'C',
        label: 'Bis-cyclopropane across BOTH double bonds with 1 equivalent',
        visualKey: 'u63-q186-opt-c',
      },
      {
        letter: 'D',
        label: 'Allylic C—H insertion at C3 leaving both double bonds unchanged',
        visualKey: 'u63-q186-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Singlet :CCl₂ is strongly ELECTROPHILIC — does an electrophile prefer a more substituted (electron-rich) double bond or a less substituted terminal double bond?',
    verdict:
      'Electrophilic :CCl₂ adds regioselectively to the more electron-rich trisubstituted C4=C5 double bond, leaving the monosubstituted terminal C1=C2 alkene untouched.',
    solutionSteps: [
      'Compare the two double bonds in CH₂=CH—CH₂—CH=C(CH₃)₂: C1=C2 is monosubstituted (1 alkyl group), while C4=C5 is trisubstituted (3 alkyl groups).',
      'Hyperconjugation and +I donation from three alkyl substituents raise the HOMO π-electron density on C4=C5 dramatically.',
      'Because sextet :CCl₂ is a strong electrophile, it attacks C4=C5 much faster than C1=C2 to give the trisubstituted dichlorocyclopropane selectively.',
    ],
    trapNote:
      'Unlike bulky hydroboration or catalytic hydrogenation (which favor less hindered terminal alkenes), electrophilic :CCl₂ prefers the MORE substituted, electron-rich C=C bond!',
  },
  {
    id: 'q187-cyclohexene-ccl2',
    pdfNumber: 'Q187',
    topic: 'carbenes-cyclopropanation',
    mode: 'single',
    title: 'Bicyclic Ring Construction: Cyclohexene + CHCl₃ / KOH',
    prompt:
      'Predict the major product when cyclohexene is stirred with CHCl₃ and aqueous KOH (phase-transfer catalyst).',
    promptVisualKey: 'u63-q187-prompt',
    solutionVisualKey: 'u63-q187-sol',
    options: [
      {
        letter: 'A',
        label: 'cis-7,7-Dichlorobicyclo[4.1.0]heptane',
        visualKey: 'u63-q187-opt-a',
      },
      {
        letter: 'B',
        label: 'trans-1,2-Dichlorocyclohexane',
        visualKey: 'u63-q187-opt-b',
      },
      {
        letter: 'C',
        label: '3-Chlorocyclohexene (allylic substitution)',
        visualKey: 'u63-q187-opt-c',
      },
      {
        letter: 'D',
        label: 'Cycloheptatriene (ring expansion)',
        visualKey: 'u63-q187-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Singlet :CCl₂ bridges straight across the cyclic π-bond in one concerted syn step, fusing a 3-membered dichlorocyclopropane ring onto the 6-membered ring.',
    verdict:
      'Cyclohexene undergoes concerted syn-addition of :CCl₂ to form cis-7,7-dichlorobicyclo[4.1.0]heptane (a single achiral meso bicyclic ring).',
    solutionSteps: [
      'CHCl₃ + aq. KOH generates singlet :CCl₂ in situ.',
      ':CCl₂ adds concertedly syn across the cyclohexene C=C bond to build a cis-fused 3-membered ring carrying two geminal Cl atoms at C7.',
      'The resulting 7,7-dichlorobicyclo[4.1.0]heptane has a mirror plane passing through C7 and bisecting the C3—C4 bond, so it is achiral (meso).',
    ],
    trapNote:
      'Simple cyclohexene stops cleanly at the bicyclo[4.1.0]heptane — ring expansion to a 7-membered ring only happens when a strong driving force like aromaticity (e.g. pyrrole → 3-chloropyridine) is present.',
  },
];
