import type { McqQuestion } from './mcqQuestionsData';

/**
 * Chapter 2 · Unit 2 (Part 1): Nucleophilic Addition Reactivity, Bisulphite Adducts & Cyanohydrins
 * Transcribed and chemically verified from Combined.pdf pp. 97–101 (22 problems):
 *  - Lesson 2.1 (`c2-nar-rate-order`): Rate (a)–(g) [7 problems]
 *  - Lesson 2.2 (`c2-nahso3-adducts`): Q69–Q75 [7 problems]
 *  - Lesson 2.3 (`c2-hcn-cyanohydrins`): Q76–Q83 [8 problems]
 */
export const C2_U2_QUESTIONS: readonly McqQuestion[] = [
  // ── LESSON 2.1: Nucleophilic Addition Reactivity & Rate Orders (7 Qs) ──────
  {
    id: 'c2-u2-r1-ald-vs-ketone',
    pdfNumber: 'Rate (a)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Aldehyde (P) vs Ketone (Q) Nucleophilic Addition Rate',
    prompt:
      'Compare the nucleophilic addition reaction rate of aldehyde R—CHO (P) versus ketone R—CO—R (Q). Which statement and order are correct?',
    promptVisualKey: 'c2-u2-r1-prompt',
    solutionVisualKey: 'c2-u2-r1-sol',
    options: [
      { letter: 'A', label: 'Q > P (two +I groups speed attack)', sublabel: 'Ketone faster' },
      { letter: 'B', label: 'P > Q (higher δ⁺ and lower steric crowding)', sublabel: 'Aldehyde faster' },
      { letter: 'C', label: 'P = Q (both have a C=O π bond)', sublabel: 'Equal reactivity' },
      { letter: 'D', label: 'Q > P (sp³ transition state prefers two R groups)', sublabel: 'Ketone favored' },
    ],
    correctLetters: ['B'],
    hint: 'Count both the number of +I electron-donating alkyl groups and steric hindrance around the carbonyl carbon.',
    verdict:
      'Aldehyde P reacts faster than ketone Q (P > Q) because P has only one +I alkyl group (higher carbonyl δ⁺) and a tiny H atom instead of a second bulky R group.',
    solutionSteps: [
      'Rate of nucleophilic addition rises with greater partial positive charge (δ⁺) on the carbonyl carbon and lower steric hindrance during tetrahedral sp³ transition-state formation.',
      'Ketone Q carries two +I alkyl groups that feed electron density into C=O and crowd the perpendicular attack trajectory.',
      'Aldehyde P replaces one alkyl group with H, keeping δ⁺ higher and transition-state crowding lower: P > Q.',
    ],
    trapNote:
      'Students sometimes focus only on product alcohol stability—always evaluate transition-state sterics and ground-state carbonyl δ⁺.',
  },
  {
    id: 'c2-u2-r2-acyl-ladder',
    pdfNumber: 'Rate (b)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Carbonyl & Acyl Derivative Reactivity Ladder (P–U)',
    prompt:
      'Arrange these six carbonyl derivatives toward nucleophilic attack: R₂C=O (P), R—COOR (Q), R—CHO (R), R—CONH₂ (S), (RCO)₂O (T), and R—COCl (U).',
    promptVisualKey: 'c2-u2-r2-prompt',
    solutionVisualKey: 'c2-u2-r2-sol',
    options: [
      { letter: 'A', label: 'R > P > U > T > Q > S', sublabel: 'Aldehyde ahead of acyl chloride' },
      { letter: 'B', label: 'U > T > R > P > Q > S', sublabel: 'Anhydride ahead of aldehyde' },
      { letter: 'C', label: 'U > R > P > T > Q > S', sublabel: 'Acyl chloride > aldehyde > ketone > anhydride > ester > amide' },
      { letter: 'D', label: 'U > R > T > P > S > Q', sublabel: 'Amide ahead of ester' },
    ],
    correctLetters: ['C'],
    hint: 'Compare −I withdrawal of Cl against +R resonance donation from —OCOR (shared across two carbonyls), —OR, and —NH₂.',
    verdict:
      'The order is U > R > P > T > Q > S: RCOCl (U) has strong −I > weak +R, followed by aldehyde (R) and ketone (P), while anhydride (T), ester (Q), and amide (S) lose δ⁺ progressively via +R resonance.',
    solutionSteps: [
      'In R—COCl (U), poor 2p–3p overlap gives negligible +R while chlorine’s strong −I sharply raises δ⁺, placing U at the top.',
      'Next come pure aldehydes R—CHO (R) and ketones R₂C=O (P), which lack resonance-donating heteroatoms.',
      'Among acyl oxygen/nitrogen derivatives, anhydride T shares one oxygen lone pair across two carbonyls (weakest +R), ester Q donates strongly from —OR, and amide S has maximum +R from nitrogen: T > Q > S.',
    ],
    trapNote:
      'Note that ketone (P) outpaces anhydride (T) in initial carbonyl electrophilicity δ⁺ because T still receives cross-conjugated +R donation from the central oxygen.',
  },
  {
    id: 'c2-u2-r3-para-benzaldehydes',
    pdfNumber: 'Rate (c)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Para-Substituted Benzaldehydes (P, Q, R, S)',
    prompt:
      'Order these four aromatic aldehydes by nucleophilic addition rate: Ph—CHO (P), p-MeO—C₆H₄—CHO (Q), p-O₂N—C₆H₄—CHO (R), and p-CH₃—C₆H₄—CHO (S).',
    promptVisualKey: 'c2-u2-r3-prompt',
    solutionVisualKey: 'c2-u2-r3-sol',
    options: [
      { letter: 'A', label: 'R > P > S > Q', sublabel: '−R nitro fastest; +R methoxy slowest' },
      { letter: 'B', label: 'Q > S > P > R', sublabel: 'Electron-rich ring fastest' },
      { letter: 'C', label: 'R > S > P > Q', sublabel: 'Tolualdehyde ahead of PhCHO' },
      { letter: 'D', label: 'P > R > S > Q', sublabel: 'Unsubstituted PhCHO fastest' },
    ],
    correctLetters: ['A'],
    hint: 'Electron-withdrawing substituents raise δ⁺ on the formyl carbon, whereas +H and +R substituents suppress δ⁺.',
    verdict:
      'Reactivity follows R > P > S > Q because p-NO₂ (−R, −I) maximizes formyl δ⁺, Ph—CHO is the neutral reference, p-CH₃ (+H, +I) donates weakly, and p-OMe (+R) donates strongly.',
    solutionSteps: [
      'p-NO₂ in R pulls electron density strongly out of the ring and —CHO (−R, −I), boosting δ⁺ at the carbonyl carbon.',
      'Ph—CHO (P) has no para donor, so it sits cleanly above p-CH₃—C₆H₄—CHO (S), which donates via +H hyperconjugation and +I.',
      'p-OMe in Q pushes an oxygen lone pair directly onto the carbonyl carbon by +R resonance, lowering δ⁺ the most: R > P > S > Q.',
    ],
    trapNote:
      'Do not flip —OMe and —CH₃: oxygen lone-pair +R donation far outweighs alkyl +H hyperconjugation.',
  },
  {
    id: 'c2-u2-r4-ald-ketone-cross',
    pdfNumber: 'Rate (d)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Mixed Aryl Aldehydes & Acetophenones (P, Q, R, S)',
    prompt:
      'Compare the nucleophilic addition rate of Ph—CHO (P), p-CH₃—C₆H₄—CHO (Q), Ph—CO—CH₃ (R), and p-O₂N—C₆H₄—CO—CH₃ (S).',
    promptVisualKey: 'c2-u2-r4-prompt',
    solutionVisualKey: 'c2-u2-r4-sol',
    options: [
      { letter: 'A', label: 'R > S > P > Q', sublabel: 'Ketones faster' },
      { letter: 'B', label: 'P > S > Q > R', sublabel: 'p-NO₂ ketone beats p-Me aldehyde' },
      { letter: 'C', label: 'P > Q > S > R', sublabel: 'Both aldehydes beat both ketones; within each, higher δ⁺ wins' },
      { letter: 'D', label: 'S > P > Q > R', sublabel: 'p-NO₂ dominates overall' },
    ],
    correctLetters: ['C'],
    hint: 'First separate the two less hindered aldehydes (P, Q) from the two methyl ketones (R, S), then rank inside each class.',
    verdict:
      'Both aldehydes (P, Q) beat both acetophenones (R, S) due to lower steric hindrance and higher intrinsic δ⁺; within each pair P > Q and S > R, giving P > Q > S > R.',
    solutionSteps: [
      'Aryl aldehydes lack the bulky methyl group of acetophenones, placing the aldehyde pair {P, Q} ahead of the ketone pair {R, S}.',
      'Between the aldehydes, Ph—CHO (P) lacks the electron-donating +H/+I methyl group of Q, so P > Q.',
      'Between the ketones, p-NO₂ in S (−R, −I) boosts carbonyl δ⁺ over unsubstituted acetophenone R, so S > R → overall P > Q > S > R.',
    ],
    trapNote:
      'Many learners promote p-NO₂-acetophenone S ahead of p-tolualdehyde Q—in standard nucleophilic addition comparisons, aldehydes {P, Q} stay ahead of {R, S}.',
  },
  {
    id: 'c2-u2-r5-phthalic-anhydrides',
    pdfNumber: 'Rate (e)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Regioselective Attack on Substituted Phthalic Anhydrides (P–S)',
    prompt:
      'Compare nucleophilic attack rates at the four labeled carbonyls: in 5-nitrophthalic anhydride (P para to NO₂, Q meta to NO₂) and 5-methylphthalic anhydride (R para to CH₃, S meta to CH₃).',
    promptVisualKey: 'c2-u2-r5-prompt',
    solutionVisualKey: 'c2-u2-r5-sol',
    options: [
      { letter: 'A', label: 'Q > P > R > S', sublabel: 'Meta sites dominate' },
      { letter: 'B', label: 'P > Q > R > S', sublabel: 'Para methyl more reactive than meta methyl' },
      { letter: 'C', label: 'P > R > Q > S', sublabel: 'Para positions ahead of meta' },
      { letter: 'D', label: 'P > Q > S > R', sublabel: 'Para-NO₂ > meta-NO₂ > meta-CH₃ > para-CH₃' },
    ],
    correctLetters: ['D'],
    hint: 'Identify which carbonyl sits para (feels resonance ±R or +H) versus meta (feels only induction ±I) to the benzene substituent.',
    verdict:
      'The reactivity order is P > Q > S > R: {P, Q} carry −NO₂ withdrawal, with para-carbonyl P experiencing −R + −I (> Q), while inside the methyl ring para-carbonyl R loses δ⁺ via +H hyperconjugation (> +I at S), so S > R.',
    solutionSteps: [
      'The —NO₂ substituent makes both carbonyls P and Q more electrophilic than R and S in the methyl-substituted ring: {P, Q} > {R, S}.',
      'Inside 5-nitrophthalic anhydride, C=O labeled P lies para to —NO₂ (−R resonance + −I) whereas Q lies meta (−I only), so P > Q.',
      'Inside 5-methylphthalic anhydride, C=O labeled R lies para to —CH₃ (+H + +I donation), lowering its δ⁺ below meta C=O labeled S (+I only), giving S > R → overall P > Q > S > R.',
    ],
    trapNote:
      'Always trace from the benzene ring vertex bearing the substituent: para relays resonance (±R or +H), while meta relays purely inductive (±I) effects.',
  },
  {
    id: 'c2-u2-r6-aliphatic-series',
    pdfNumber: 'Rate (f)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Aliphatic Aldehydes & Ketones Reactivity Order',
    prompt:
      'Arrange Ethanal, Propanal, Propanone, and Butanone in decreasing order of reactivity toward nucleophilic addition reactions.',
    promptVisualKey: 'c2-u2-r6-prompt',
    solutionVisualKey: 'c2-u2-r6-sol',
    options: [
      { letter: 'A', label: 'Ethanal > Propanal > Propanone > Butanone', sublabel: 'Steric bulk & +I increase stepwise' },
      { letter: 'B', label: 'Butanone > Propanone > Propanal > Ethanal', sublabel: 'Reversed order' },
      { letter: 'C', label: 'Propanal > Ethanal > Propanone > Butanone', sublabel: 'Ethyl behind or ahead of methyl' },
      { letter: 'D', label: 'Ethanal > Propanone > Propanal > Butanone', sublabel: 'Symmetric ketone beats propanal' },
    ],
    correctLetters: ['A'],
    hint: 'Compare chain length (+I and steric bulk) first among aldehydes, then among ketones.',
    verdict:
      'Reactivity decreases cleanly as Ethanal > Propanal > Propanone > Butanone as each added methyl/methylene increases both +I electron donation and steric hindrance.',
    solutionSteps: [
      'Both aldehydes (Ethanal, Propanal) outpace both ketones (Propanone, Butanone) because H is far smaller and non-donating compared to an alkyl group.',
      'Ethanal (CH₃—CHO) has a smaller, weaker +I methyl group than the ethyl group of Propanal (CH₃CH₂—CHO), so Ethanal > Propanal.',
      'Likewise, replacing one methyl of Propanone with ethyl in Butanone increases steric crowding and +I donation: Propanone > Butanone.',
    ],
    trapNote:
      'In NCERT text/wording, check carefully whether the prompt asks for increasing or decreasing order—the physical reactivity sequence itself is always Butanone < Propanone < Propanal < Ethanal.',
  },
  {
    id: 'c2-u2-r7-aryl-series',
    pdfNumber: 'Rate (g)',
    topic: 'c2-nar-rate-order',
    mode: 'single',
    title: 'Named Aromatic Carbonyl Reactivity Comparison',
    prompt:
      'Arrange Benzaldehyde (P), p-Tolualdehyde (Q), p-Nitrobenzaldehyde (R), and Acetophenone (S) from highest to lowest nucleophilic addition reactivity.',
    promptVisualKey: 'c2-u2-r7-prompt',
    solutionVisualKey: 'c2-u2-r7-sol',
    options: [
      { letter: 'A', label: 'R > P > S > Q', sublabel: 'Acetophenone beats p-tolualdehyde' },
      { letter: 'B', label: 'R > P > Q > S', sublabel: 'p-NO₂ > PhCHO > p-Me > PhCOCH₃' },
      { letter: 'C', label: 'P > R > Q > S', sublabel: 'Unsubstituted PhCHO first' },
      { letter: 'D', label: 'R > Q > P > S', sublabel: 'p-Tolualdehyde ahead of PhCHO' },
    ],
    correctLetters: ['B'],
    hint: 'Identify the sole ketone first (slowest), then rank the three benzaldehydes by electronic effect.',
    verdict:
      'Decreasing reactivity follows R > P > Q > S: p-Nitrobenzaldehyde (R, −R) > Benzaldehyde (P) > p-Tolualdehyde (Q, +H/+I) > Acetophenone (S, ketone hindrance + +I CH₃).',
    solutionSteps: [
      'Among the three benzaldehydes, p-Nitrobenzaldehyde (R) has strong −R withdrawal giving highest δ⁺, ahead of unsubstituted Benzaldehyde (P) and +H-donating p-Tolualdehyde (Q).',
      'Acetophenone (S) replaces the aldehyde H with a methyl group (+I + steric crowding), placing it behind all three benzaldehydes.',
      'Combining both effects gives R > P > Q > S.',
    ],
    trapNote:
      'In aromatic series, a para methyl group weakens PhCHO slightly (P > Q), but an α-methyl attached right to C=O in acetophenone weakens it even more (Q > S).',
  },

  // ── LESSON 2.2: Sodium Hydrogen Sulphite (NaHSO₃) Adducts (Q69–Q75, 7 Qs) ──
  {
    id: 'c2-q69-acetaldehyde-nahso3',
    pdfNumber: 'Q69',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Acetaldehyde + Aqueous NaHSO₃',
    prompt:
      'Acetaldehyde (CH₃—CHO) is shaken with saturated aqueous NaHSO₃. Which white crystalline bisulphite adduct forms?',
    promptVisualKey: 'c2-u2-q69-prompt',
    solutionVisualKey: 'c2-u2-q69-sol',
    options: [
      { letter: 'A', label: 'CH₃—CH(OH)—OSO₂Na', sublabel: 'O-bonded sulfite isomer' },
      { letter: 'B', label: 'CH₃—CH₂—SO₃Na', sublabel: 'Reductive desoxy sulfonate' },
      { letter: 'C', label: 'CH₃—CH(OH)—SO₃Na', sublabel: 'C—S bonded bisulphite adduct' },
      { letter: 'D', label: 'CH₃—CO—SO₃Na', sublabel: 'Oxidized acyl sulfonate' },
    ],
    correctLetters: ['C'],
    hint: 'The softer sulfur atom of HSO₃⁻ attacks the carbonyl carbon, followed by internal proton transfer to oxygen.',
    verdict:
      'Aqueous NaHSO₃ attacks via the sulfur lone pair to form C—S bonded sodium 1-hydroxyethanesulfonate, CH₃—CH(OH)—SO₃Na, after internal proton transfer.',
    solutionSteps: [
      'In aqueous bisulphite, sulfur bears a lone pair and acts as the soft nucleophile attacking the carbonyl carbon.',
      'Initial nucleophilic addition forms CH₃—CH(O⁻Na⁺)—SO₃H.',
      'Fast internal acid–base proton transfer from —SO₃H to —O⁻ gives the white crystalline adduct CH₃—CH(OH)—SO₃Na.',
    ],
    trapNote:
      'Never draw an —O—SO₂Na linkage! The adduct always contains a direct carbon–sulfur bond (—SO₃Na).',
  },
  {
    id: 'c2-q70-butanone-nahso3-regen',
    pdfNumber: 'Q70',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Butanone Bisulphite Adduct + Alkaline Regeneration',
    prompt:
      'Butanone (CH₃—CO—CH₂CH₃) reacts first with (1) aq. NaHSO₃ and then with (2) ⁻OH / H₂O. What is the final organic product?',
    promptVisualKey: 'c2-u2-q70-prompt',
    solutionVisualKey: 'c2-u2-q70-sol',
    options: [
      { letter: 'A', label: 'Butan-2-ol', sublabel: 'Reduction product' },
      { letter: 'B', label: 'Butanone (regenerated original ketone)', sublabel: 'Equilibrium reverses cleanly' },
      { letter: 'C', label: '2-Hydroxybutane-2-sulfonic acid', sublabel: 'Free acid stays intact' },
      { letter: 'D', label: 'No initial reaction in step (1)', sublabel: 'Methyl ketones unreactive' },
    ],
    correctLetters: ['B'],
    hint: 'Remember both why methyl ketones react with NaHSO₃ and what aqueous acid or base does to the adduct.',
    verdict:
      'Butanone is a methyl ketone so it forms the crystalline bisulphite adduct in step (1), and aqueous ⁻OH/H₂O drives the reversible equilibrium backward to regenerate pure butanone.',
    solutionSteps: [
      'As an unhindered methyl ketone (—COCH₃), butanone reacts cleanly with aq. NaHSO₃ to precipitate its white crystalline bisulphite adduct.',
      'Bisulphite addition is reversible: adding either aqueous base (⁻OH) or acid (H₃O⁺) pulls HSO₃⁻ away as SO₃²⁻ or SO₂↑.',
      'Elimination restores the carbonyl C=O, regenerating purified butanone.',
    ],
    trapNote:
      'A common error is assuming NaHSO₃ only reacts with aldehydes—ALL aldehydes AND unhindered methyl ketones form bisulphite adducts.',
  },
  {
    id: 'c2-q71-cyclohexanone-nahso3',
    pdfNumber: 'Q71',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Cyclohexanone Reactivity with aq. NaHSO₃',
    prompt:
      'Cyclohexanone is treated with aqueous NaHSO₃. Does nucleophilic addition succeed, and what product is isolated?',
    promptVisualKey: 'c2-u2-q71-prompt',
    solutionVisualKey: 'c2-u2-q71-sol',
    options: [
      { letter: 'A', label: '1-Hydroxycyclohexane-1-sulfonate sodium salt (—OH, —SO₃Na)', sublabel: 'Tied-back ring allows addition' },
      { letter: 'B', label: 'No reaction (all cyclic ketones are blocked)', sublabel: 'Steric blockade' },
      { letter: 'C', label: 'Cyclohexanol + SO₂', sublabel: 'Transfer hydrogenation' },
      { letter: 'D', label: '2-Oxocyclohexanesulfonate', sublabel: 'α-substitution' },
    ],
    correctLetters: ['A'],
    hint: 'Compare an open-chain diethyl ketone (flapping ethyl groups) with cyclohexanone whose carbons are pinned back in a ring.',
    verdict:
      'Cyclohexanone cleanly forms the crystalline adduct bearing geminal —OH and —SO₃Na at C1 because pinning the alkyl chains into a ring lowers steric hindrance around C=O.',
    solutionSteps: [
      'Open-chain dialkyl ketones larger than methyl ketones (such as pentan-3-one) block bulky HSO₃⁻ approach via free C—C bond rotation.',
      'In cyclohexanone, the α-methylenes are tied back into a 6-membered ring, keeping the carbonyl faces open.',
      'HSO₃⁻ sulfur attacks C1 and internal proton transfer delivers the white crystalline 1-hydroxycyclohexanesulfonate salt.',
    ],
    trapNote:
      'Cyclohexanone is a famous exception to the "only aldehydes and methyl ketones" rule for NaHSO₃ because its ring ties steric bulk away from C=O.',
  },
  {
    id: 'c2-q72-mixture-sep-nahso3',
    pdfNumber: 'Q72',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Separating HCHO (Q) and Pentan-3-one (P) via NaHSO₃ Filtration',
    prompt:
      'A mixture of formaldehyde (Q) and pentan-3-one (P) is treated with aqueous NaHSO₃ and filtered. Identify the ketone remaining in the filtrate and the white crystals R.',
    promptVisualKey: 'c2-u2-q72-prompt',
    solutionVisualKey: 'c2-u2-q72-sol',
    options: [
      { letter: 'A', label: 'Filtrate = HCHO (Q); Crystals R = Et₂C(OH)SO₃Na', sublabel: 'Ketone precipitates' },
      { letter: 'B', label: 'Both form crystals R; filtrate contains only H₂O', sublabel: 'No separation' },
      { letter: 'C', label: 'Filtrate = Pentan-3-one (P); Crystals R = HO—CH₂—SO₃Na', sublabel: 'Aldehyde crystallizes selectively' },
      { letter: 'D', label: 'Filtrate = Pentan-3-one (P); Crystals R = HCOOH', sublabel: 'Oxidation occurs' },
    ],
    correctLetters: ['C'],
    hint: 'Pentan-3-one has two ethyl arms blocking bulky bisulphite attack, whereas HCHO is the least hindered carbonyl known.',
    verdict:
      'HCHO (Q) precipitates quantitatively as crystalline R = HO—CH₂—SO₃Na, while sterically hindered pentan-3-one (P) fails to react and stays cleanly in the filtrate.',
    solutionSteps: [
      'Both ethyl groups on pentan-3-one (P) crowd the C=O faces too severely for bulky HSO₃⁻ to form an isolable adduct, so P passes untouched into the filtrate.',
      'Unhindered formaldehyde (Q) undergoes rapid sulfur attack and internal H⁺ transfer to crystallize as R = CH₂(OH)(SO₃Na).',
      'Filtration cleanly separates pure liquid/dissolved pentan-3-one from solid aldehyde adduct R.',
    ],
    trapNote:
      'Watch the labels in the question diagram: Q is HCHO (becomes crystals R), whereas P is pentan-3-one (remains unreacted in the filtrate).',
  },
  {
    id: 'c2-q73-d-glucose-nahso3',
    pdfNumber: 'Q73',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Open-Chain D-Glucose + Aqueous NaHSO₃',
    prompt:
      'Open-chain D-glucose (with free C1 —CHO) is treated with aqueous NaHSO₃. Which transformation takes place at C1?',
    promptVisualKey: 'c2-u2-q73-prompt',
    solutionVisualKey: 'c2-u2-q73-sol',
    options: [
      { letter: 'A', label: 'C1 aldehyde adds HSO₃⁻ to give —CH(OH)(SO₃Na) while C2–C5 stay intact', sublabel: 'Bisulphite adduct at C1' },
      { letter: 'B', label: 'No reaction occurs with any aldehyde form of D-glucose', sublabel: 'Sugar inert to bisulphite' },
      { letter: 'C', label: 'All five —OH groups convert to —OSO₃Na', sublabel: 'Alcohol sulfonation' },
      { letter: 'D', label: 'C1 is oxidized to sodium gluconate (—COONa)', sublabel: 'Redox product' },
    ],
    correctLetters: ['A'],
    hint: 'An open-chain aldehyde behaves just like R—CHO toward NaHSO₃, leaving the chiral alcohol chain untouched.',
    verdict:
      'Open-chain D-glucose contains a reactive C1 —CHO group that forms the bisulphite adduct —CH(OH)(SO₃Na) while all lower —OH stereocenters remain unchanged.',
    solutionSteps: [
      'Open-chain D-glucose exposes a terminal C1 aldehyde (—CHO) alongside secondary/primary hydroxyls at C2–C6.',
      'Bisulphite HSO₃⁻ adds strictly across the C1=O bond via sulfur nucleophilic attack + internal proton shift.',
      'C1 converts to —CH(OH)(SO₃Na), whereas the Fischer configuration at C2–C5 (R, L, R, R) remains unaffected.',
    ],
    trapNote:
      'Compare Q73 directly with Q74: the open-chain Fischer form has a free —CHO and reacts, unlike the locked cyclic pyranose structure.',
  },
  {
    id: 'c2-q74-haworth-glucose-nahso3',
    pdfNumber: 'Q74',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Cyclic Pyranose Form (Haworth) + Aqueous NaHSO₃',
    prompt:
      'The cyclic α-D-glucopyranose hemiacetal shown in Haworth projection is treated directly with aqueous NaHSO₃. What happens?',
    promptVisualKey: 'c2-u2-q74-prompt',
    solutionVisualKey: 'c2-u2-q74-sol',
    options: [
      { letter: 'A', label: 'Rapid sulfonation at C6 —CH₂OH', sublabel: 'Primary alcohol reacts' },
      { letter: 'B', label: 'Ring opening to give cyclic pyranose sulfonic acid', sublabel: 'C—O cleavage' },
      { letter: 'C', label: 'No Reaction directly on the cyclic hemiacetal', sublabel: 'No free C=O group present' },
      { letter: 'D', label: 'Acetylation at C1', sublabel: 'Ester formation' },
    ],
    correctLetters: ['C'],
    hint: 'Does the cyclic Haworth ring drawn here have a C=O double bond for bisulphite to attack?',
    verdict:
      'A locked cyclic hemiacetal (Haworth glucopyranose) lacks a free C=O carbonyl group, so unlike free open-chain aldehydes it gives No Reaction directly with aq. NaHSO₃.',
    solutionSteps: [
      'In the cyclic Haworth glucopyranose structure, C1 is already tetrahedral as an intramolecular hemiacetal (bonded to ring-O and C1—OH).',
      'Unlike strongly alkaline Tollens’/Fehling’s tests that drive ring-opening rapidly, neutral/mildly acidic bisulphite does not react with the intact cyclic hemiacetal.',
      'Hence when the cyclic Haworth form is tested directly, the expected outcome is No Reaction.',
    ],
    trapNote:
      'Exam problems pair open-chain D-glucose (Q73 → adduct) right next to Haworth glucopyranose (Q74 → No Reaction) to test whether you recognize a free vs masked C=O.',
  },
  {
    id: 'c2-q75-acetone-nahso3-hcn',
    pdfNumber: 'Q75',
    topic: 'c2-nahso3-adducts',
    mode: 'single',
    title: 'Acetone → Bisulphite Exchange with HCN / NaCN',
    prompt:
      'Acetone is treated with aq. NaHSO₃ to form its bisulphite adduct, then treated with HCN / NaCN. What is the final product?',
    promptVisualKey: 'c2-u2-q75-prompt',
    solutionVisualKey: 'c2-u2-q75-sol',
    options: [
      { letter: 'A', label: '(CH₃)₂C(OH)—CN (Acetone cyanohydrin)', sublabel: 'Stronger CN⁻ displaces bisulphite' },
      { letter: 'B', label: '(CH₃)₂C(CN)—SO₃Na', sublabel: 'CN replaces OH instead' },
      { letter: 'C', label: '(CH₃)₂C(OH)—SO₃Na stays permanently trapped', sublabel: 'No exchange' },
      { letter: 'D', label: 'CH₃—CH(CN)—CH₂OH', sublabel: 'Elimination + addition' },
    ],
    correctLetters: ['A'],
    hint: 'Bisulphite addition is reversible, allowing smaller, stronger nucleophile CN⁻ to substitute into the equilibrium.',
    verdict:
      'Cyanide ion cleanly displaces bisulphite from the reversible adduct (or captures acetone in equilibrium) to deliver acetone cyanohydrin, (CH₃)₂C(OH)—CN.',
    solutionSteps: [
      'Acetone first reacts with aq. NaHSO₃ to generate the reversible adduct (CH₃)₂C(OH)—SO₃Na.',
      'In equilibrium with free acetone (or via loss of HSO₃⁻), strongly nucleophilic, sterically compact CN⁻ attacks the carbonyl carbon.',
      'Protonation delivers acetone cyanohydrin, (CH₃)₂C(OH)—CN — a classic safe synthesis route avoiding large amounts of free HCN.',
    ],
    trapNote:
      'CN⁻ never displaces the —OH group directly from C(OH)(SO₃Na); it exchanges the —SO₃Na handle via the reversible C=O equilibrium.',
  },

  // ── LESSON 2.3: Cyanohydrins, Kiliani–Fischer & Ring Expansion (Q76–Q83, 8 Qs)
  {
    id: 'c2-q76-ethanal-hcn',
    pdfNumber: 'Q76',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Acetaldehyde + HCN / Trace NaCN',
    prompt:
      'Acetaldehyde (CH₃CHO) reacts with HCN in the presence of catalytic NaCN (trace base). What product forms, and what is its stereochemical state?',
    promptVisualKey: 'c2-u2-q76-prompt',
    solutionVisualKey: 'c2-u2-q76-sol',
    options: [
      { letter: 'A', label: 'Single optically active (R)-CH₃CH(OH)CN', sublabel: 'Enantiospecific' },
      { letter: 'B', label: 'CH₃—CH(OH)—CN (Racemic (±) acetaldehyde cyanohydrin)', sublabel: 'Planar C=O attacked equally from both faces' },
      { letter: 'C', label: 'CH₃—CH(NH₂)—COOH', sublabel: 'Strecker amino acid' },
      { letter: 'D', label: 'CH₃—CH₂—CN', sublabel: 'Direct nitrile substitution' },
    ],
    correctLetters: ['B'],
    hint: 'CN⁻ attacks the flat sp² carbonyl equally from the top and bottom faces.',
    verdict:
      'Catalytic NaCN supplies CN⁻ to attack both faces of planar CH₃CHO equally, forming a racemic (±) mixture of acetaldehyde cyanohydrin, CH₃—CH(OH)—CN.',
    solutionSteps: [
      'Trace NaCN (or NaOH) provides nucleophilic CN⁻ because pure undissociated HCN reacts very slowly.',
      'CN⁻ attacks the flat sp² carbonyl carbon equally from above and below the plane to build a tetrahedral stereocenter.',
      'Protonation by HCN yields racemic (±)-2-hydroxypropanenitrile (acetaldehyde cyanohydrin) and regenerates CN⁻.',
    ],
    trapNote:
      'Any time an unsymmetrical aldehyde (R—CHO, R ≠ H) forms a cyanohydrin from an achiral substrate, a new chiral carbon appears as a racemic mixture!',
  },
  {
    id: 'c2-q77-butanone-hcn-h3o',
    pdfNumber: 'Q77',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Butanone → Cyanohydrin Hydrolysis',
    prompt:
      'Butanone reacts with (1) HCN / NaCN followed by (2) complete acid hydrolysis (H₃O⁺, without high-temperature lactidization). Identify the major organic product.',
    promptVisualKey: 'c2-u2-q77-prompt',
    solutionVisualKey: 'c2-u2-q77-sol',
    options: [
      { letter: 'A', label: '2-Hydroxy-2-methylbutanoic acid', sublabel: 'CN hydrolyzes cleanly to —COOH' },
      { letter: 'B', label: '2-Methylbutanoic acid', sublabel: 'Loss of —OH' },
      { letter: 'C', label: 'Butan-2-one cyanohydrin amide', sublabel: 'Stops at amide' },
      { letter: 'D', label: '3-Hydroxybutanoic acid', sublabel: 'β-hydroxy isomer' },
    ],
    correctLetters: ['A'],
    hint: 'First draw the cyanohydrin on C2 of butanone, then replace —CN with —COOH under H₃O⁺.',
    verdict:
      'Cyanide adds at C2 of butanone to yield 2-hydroxy-2-methylbutanenitrile, and aqueous H₃O⁺ hydrolyzes —CN completely into 2-hydroxy-2-methylbutanoic acid.',
    solutionSteps: [
      'Step (1): CN⁻ adds to the C2 carbonyl of CH₃—CO—CH₂CH₃, generating the tertiary cyanohydrin Et(Me)C(OH)—CN.',
      'Step (2): Full aqueous acid hydrolysis (H₃O⁺) converts the nitrile carbon completely into a carboxylic acid —COOH (+ NH₄⁺).',
      'Product: racemic 2-hydroxy-2-methylbutanoic acid.',
    ],
    trapNote:
      'Count total carbons carefully: 4 carbons from butanone + 1 carbon from CN⁻ = 5-carbon branched α-hydroxy acid.',
  },
  {
    id: 'c2-q78-cyclohexanone-demjanov',
    pdfNumber: 'Q78',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Cyclohexanone → (1) HCN/NaCN, (2) LiAlH₄, (3) NaNO₂/HCl',
    prompt:
      'Cyclohexanone undergoes (1) HCN / NaCN, (2) LiAlH₄, and (3) NaNO₂ / HCl. Identify the final ring-expanded ketone.',
    promptVisualKey: 'c2-u2-q78-prompt',
    solutionVisualKey: 'c2-u2-q78-sol',
    options: [
      { letter: 'A', label: 'Cyclohexanecarbaldehyde', sublabel: 'No ring expansion' },
      { letter: 'B', label: '1-(Hydroxymethyl)cyclohexanol', sublabel: 'Substitution only' },
      { letter: 'C', label: 'Cyclopentanecarbaldehyde', sublabel: 'Ring contraction' },
      { letter: 'D', label: 'Cycloheptanone (7-membered cyclic ketone)', sublabel: 'Tiffeneau–Demjanov expansion' },
    ],
    correctLetters: ['D'],
    hint: 'Step (2) makes a β-amino alcohol (—OH, —CH₂NH₂); diazotizing —CH₂NH₂ triggers a 1,2-ring C—C migration.',
    verdict:
      'The sequence executes a classic Tiffeneau–Demjanov ring expansion: cyclohexanone cyanohydrin → 1-(aminomethyl)cyclohexanol → carbocation/1,2-shift → cycloheptanone.',
    solutionSteps: [
      'Step (1): HCN/NaCN produces 1-hydroxycyclohexanecarbonitrile.',
      'Step (2): LiAlH₄ reduces —CN to —CH₂NH₂, creating the β-amino alcohol intermediate.',
      'Step (3): NaNO₂/HCl diazotizes —CH₂NH₂ to —CH₂N₂⁺; loss of N₂⁺ induces 1,2-migration of a ring methylene carbon with —OH lone-pair push to form 7-membered cycloheptanone.',
    ],
    trapNote:
      'Notice the —OH group does NOT leave—its lone pair drops down to form the new C=O ketone as the adjacent ring bond expands from 6 carbons to 7.',
  },
  {
    id: 'c2-q79-lactic-acid-precursor',
    pdfNumber: 'Q79',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Identifying Carbonyl P That Forms Lactic Acid via Cyanohydrin',
    prompt:
      'Carbonyl compound P reacts with (1) HCN / NaCN and (2) H₃O⁺ to yield racemic lactic acid (2-hydroxypropanoic acid). Identify P.',
    promptVisualKey: 'c2-u2-q79-prompt',
    solutionVisualKey: 'c2-u2-q79-sol',
    options: [
      { letter: 'A', label: 'HCHO (Formaldehyde)', sublabel: 'Gives glycolic acid (2C)' },
      { letter: 'B', label: 'CH₃—CHO (Acetaldehyde / Ethanal)', sublabel: '2C + 1C = 3C lactic acid' },
      { letter: 'C', label: 'CH₃—CO—CH₃ (Acetone)', sublabel: 'Gives 4C branched acid' },
      { letter: 'D', label: 'CH₃CH₂—CHO (Propanal)', sublabel: 'Gives 4C linear acid' },
    ],
    correctLetters: ['B'],
    hint: 'Work backwards from 3-carbon lactic acid (CH₃—CH(OH)—COOH): one carbon came from CN⁻, leaving a 2-carbon aldehyde.',
    verdict:
      'Acetaldehyde (CH₃—CHO, 2 carbons) reacts with HCN/NaCN to give CH₃—CH(OH)—CN, which hydrolyzes in H₃O⁺ to 3-carbon lactic acid, CH₃—CH(OH)—COOH.',
    solutionSteps: [
      'Lactic acid is CH₃—CH(OH)—COOH (3 carbons total, with —OH and —COOH on C2).',
      'Retrosynthesis breaks the C1—C2 bond inserted by cyanide: —COOH came from —CN, while CH₃—CH(OH)— came from CH₃—CH=O.',
      'Checking forward: CH₃—CHO → CH₃—CH(OH)—CN → CH₃—CH(OH)—COOH (lactic acid).',
    ],
    trapNote:
      'Count carbons every time: propanal has 3 carbons of its own and would give 2-hydroxybutanoic acid (4 carbons), not lactic acid.',
  },
  {
    id: 'c2-q80-d-glucose-hcn',
    pdfNumber: 'Q80',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Stereochemical Outcome of D-Glucose + HCN / NaCN',
    prompt:
      'D-Glucose is treated with HCN / NaCN. How many distinct diastereomeric cyanohydrins are generated, and at which carbon do they differ?',
    promptVisualKey: 'c2-u2-q80-prompt',
    solutionVisualKey: 'c2-u2-q80-sol',
    options: [
      { letter: 'A', label: '1 single enantiomer (stereospecific attack)', sublabel: 'Only one C2 configuration' },
      { letter: 'B', label: 'A racemic 50:50 enantiomer pair', sublabel: 'Achiral substrate' },
      { letter: 'C', label: '2 diastereomers (C2-epimeric heptononitriles)', sublabel: 'New chiral center created alongside fixed C3–C6 chirality' },
      { letter: 'D', label: '4 diastereomers (C2 and C3 both epimerize)', sublabel: 'Multiple epimerizations' },
    ],
    correctLetters: ['C'],
    hint: 'The preexisting D-glucose stereocenters stay fixed while C1 aldehyde converts into a new chiral —CH(OH)CN carbon (now C2).',
    verdict:
      'CN⁻ adds to either face of the planar C1 aldehyde of chiral D-glucose, creating a new chiral center (now C2) and producing 2 diastereomeric C2-epimeric cyanohydrins.',
    solutionSteps: [
      'D-Glucose already possesses four fixed chiral centers (C2–C5 in glucose, which become C3–C6 in the extended 7C nitrile).',
      'Cyanide attack converts the achiral trigonal C1 —CHO into a chiral —CH(OH)(CN) center with two possible configurations (—OH right vs —OH left).',
      'Because the remaining four stereocenters stay D-configured, the two products are diastereomers (C2 epimers), not enantiomers.',
    ],
    trapNote:
      'Because D-glucose itself is already chiral, forming a new chiral center makes the two products diastereomers (different physical properties and unequal amounts), NOT a racemate.',
  },
  {
    id: 'c2-q81-d-fructose-hcn',
    pdfNumber: 'Q81',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'D-Fructose + HCN / NaCN Addition Site',
    prompt:
      'Open-chain D-fructose (a 2-ketohexose) reacts with HCN / NaCN. Which carbon reacts and what stereochemical result follows?',
    promptVisualKey: 'c2-u2-q81-prompt',
    solutionVisualKey: 'c2-u2-q81-sol',
    options: [
      { letter: 'A', label: 'C2 ketone adds CN⁻ to form C2-epimeric tertiary cyanohydrins (—C(OH)(CN)—)', sublabel: '2 diastereomers at C2' },
      { letter: 'B', label: 'C1 —CH₂OH substitutes directly with CN⁻', sublabel: 'Alcohol displacement' },
      { letter: 'C', label: 'No reaction because ketones never add HCN', sublabel: 'Ketone inertness' },
      { letter: 'D', label: 'C6 primary alcohol oxidizes first to an aldehyde', sublabel: 'No redox reagent present' },
    ],
    correctLetters: ['A'],
    hint: 'Identify the sole C=O group in D-fructose (at C2) and check whether C2 becomes chiral after adding —OH and —CN.',
    verdict:
      'D-Fructose contains a reactive C2 ketone that adds HCN/NaCN cleanly to create a new quaternary stereocenter at C2 (carrying —CH₂OH, —OH, —CN, and the C3 chain), giving 2 diastereomers.',
    solutionSteps: [
      'Open-chain D-fructose is a ketohexose with C=O at C2 flanked by —CH₂OH (C1) and the C3–C6 polyol chain.',
      'Nucleophilic attack by CN⁻ adds across C2=O to give a tertiary cyanohydrin bearing four distinct groups at C2.',
      'Since C3–C5 are already chiral, top and bottom attack at C2 yield a pair of C2-epimeric diastereomers.',
    ],
    trapNote:
      'Unlike bulky NaHSO₃, compact CN⁻ adds cleanly to unhindered ketones like D-fructose C2.',
  },
  {
    id: 'c2-q82-d-ribose-kiliani-fischer',
    pdfNumber: 'Q82',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Kiliani–Fischer Homologation of D-Ribose (P → Q + R)',
    prompt:
      'D-Ribose (5C aldopentose) is treated with HCN / NaCN to give cyanohydrins P, then reduced with DIBAL-H followed by H₂O hydrolysis to yield epimeric aldohexoses Q and R. Identify Q and R.',
    promptVisualKey: 'c2-u2-q82-prompt',
    solutionVisualKey: 'c2-u2-q82-sol',
    options: [
      { letter: 'A', label: 'D-Glucose and D-Mannose', sublabel: 'Derived from D-arabinose' },
      { letter: 'B', label: 'D-Galactose and D-Talose', sublabel: 'Derived from D-lyxose' },
      { letter: 'C', label: 'D-Allose and D-Altrose (C2-epimeric 6C aldohexoses)', sublabel: 'Kiliani–Fischer chain extension of D-ribose' },
      { letter: 'D', label: 'D-Ribulose and D-Xylulose', sublabel: 'Ketopentose isomers' },
    ],
    correctLetters: ['C'],
    hint: 'Keep all three OH groups of D-ribose on the right (at C3–C5 of the new 6C chain), and put the new C2 —OH right (Allose) vs left (Altrose).',
    verdict:
      'Kiliani–Fischer chain extension converts 5C D-ribose (all-right OH) via cyanohydrin mixture P and DIBAL-H/H₂O partial reduction into C2-epimers D-Allose (C2-OH right) and D-Altrose (C2-OH left).',
    solutionSteps: [
      'D-Ribose has three —OH groups all oriented right in Fischer projection.',
      'Step 1 (HCN/NaCN) elongates the chain by 1 carbon into two C2-epimeric cyanohydrins (P).',
      'Step 2 (DIBAL-H, then H₂O) selectively reduces —CN to an imine and hydrolyzes to —CHO, producing the two 6C C2-epimers D-Allose and D-Altrose (Q + R).',
    ],
    trapNote:
      'D-Glucose & D-Mannose come from homologating D-arabinose (C2-OH left in pentose → C3-OH left in hexose), NOT D-ribose!',
  },
  {
    id: 'c2-q83-propanal-hcn-h3o-heat',
    pdfNumber: 'Q83',
    topic: 'c2-hcn-cyanohydrins',
    mode: 'single',
    title: 'Propanal → Cyanohydrin → α-Hydroxy Acid → Heating (Lactide)',
    prompt:
      'Propanal (CH₃CH₂—CHO) is treated with (1) HCN / NaCN, (2) H₃O⁺, and then (3) heated (Δ). What cyclic dimeric product forms upon heating the isolated α-hydroxy acid?',
    promptVisualKey: 'c2-u2-q83-prompt',
    solutionVisualKey: 'c2-u2-q83-sol',
    options: [
      { letter: 'A', label: '3,6-Diethyl-1,4-dioxane-2,5-dione (6-membered lactide, 3 stereoisomers)', sublabel: 'Bimolecular α-hydroxy esterification' },
      { letter: 'B', label: 'α-Propiolactone (3-membered monomer)', sublabel: 'Intramolecular 3-ring' },
      { letter: 'C', label: 'Butanoic acid + CO₂', sublabel: 'Decarboxylation' },
      { letter: 'D', label: 'Propanoic anhydride', sublabel: 'Simple acid anhydride' },
    ],
    correctLetters: ['A'],
    hint: 'Recall Unit 1 (α-hydroxy acid heating): 2-hydroxybutanoic acid cannot form a 3-ring lactone, so two molecules condense head-to-tail.',
    verdict:
      'Propanal gives 2-hydroxybutanenitrile → 2-hydroxybutanoic acid (an α-hydroxy acid); heating two moles removes 2 H₂O to close the 6-membered lactide ring (3,6-diethyl-1,4-dioxane-2,5-dione, 3 stereoisomers).',
    solutionSteps: [
      'Step (1) adds CN⁻ to propanal giving CH₃CH₂—CH(OH)—CN; Step (2) hydrolyzes —CN to 2-hydroxybutanoic acid.',
      'Step (3) heats an α-hydroxy acid: instead of forming a strained 3-membered α-lactone, two molecules esterify mutually (−2 H₂O).',
      'This produces the 6-membered lactide 3,6-diethyl-1,4-dioxane-2,5-dione bearing two stereocenters (d, l, meso = 3 isomers; harsh H₃O⁺/Δ directly can alternatively dehydrate to but-2-enoic acid).',
    ],
    trapNote:
      'Track the two ethyl substituents carefully: lactide from lactic acid carries methyls (3,6-dimethyl), whereas propanal has 3 carbons so its lactide carries ethyls (3,6-diethyl).',
  },
];
