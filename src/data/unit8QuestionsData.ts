import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 8: Peracid Rearrangements — Cumene Process & Baeyer–Villiger Oxidation (Q192–Q206).
 * 10 structure-first, concept-rich problems with zero hardcoded option letters and zero jargon.
 */
export const UNIT8_QUESTIONS: readonly McqQuestion[] = [
  /* ==================== LESSON 8.1: CUMENE PROCESS & 1,2-ARYL SHIFT ==================== */
  {
    id: 'q192-cumene-industrial-products',
    pdfNumber: 'Q192',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Industrial Cumene Route: Intermediate & Co-Products',
    prompt:
      'Benzene is alkylated with propene using H₃PO₄, oxidized with air (O₂, Δ) to hydroperoxide X, and cleaved with dilute H₃O⁺. Identify hydroperoxide X and the two final products.',
    promptVisualKey: 'u81-q192-prompt',
    solutionVisualKey: 'u81-q192-sol',
    options: [
      {
        letter: 'A',
        label: 'Cumene hydroperoxide → Phenol + Acetone',
        visualKey: 'u81-q192-opt-a',
      },
      {
        letter: 'B',
        label: 'n-Propylbenzene hydroperoxide → Phenol + Propanal',
        visualKey: 'u81-q192-opt-b',
      },
      {
        letter: 'C',
        label: 'Cumene hydroperoxide → 2-Phenylpropan-2-ol + H₂O₂',
        visualKey: 'u81-q192-opt-c',
      },
      {
        letter: 'D',
        label: 'Cumene hydroperoxide → Acetophenone + Methanol',
        visualKey: 'u81-q192-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Propene + H⁺ forms the 2° isopropyl cation (giving cumene), O₂ inserts at the weak 3° benzylic C—H, and acid triggers a 1,2-phenyl shift onto oxygen.',
    verdict:
      'Acid-catalyzed cleavage of cumene hydroperoxide proceeds via a concerted 1,2-phenyl shift onto oxygen, producing phenol and acetone as the two major industrial co-products.',
    solutionSteps: [
      'Step 1 (Friedel–Crafts): Benzene + CH₃CH=CH₂ / H₃PO₄ generates the more stable 2° isopropyl carbocation, yielding cumene (isopropylbenzene) rather than n-propylbenzene.',
      'Step 2 (Auto-oxidation): O₂ attacks the weak 3° benzylic C—H bond to give cumene hydroperoxide, Ph—C(CH₃)₂—O—OH.',
      'Step 3 (Hock rearrangement): Protonation and loss of H₂O induces a concerted 1,2-phenyl shift onto the electron-deficient oxygen, forming a hemiacetal that hydrolyzes cleanly to phenol (PhOH) and acetone (CH₃COCH₃).',
    ],
    trapNote:
      'Never migrate a —CH₃ group over —Ph in cumene hydroperoxide: migrating —CH₃ would yield acetophenone + methanol, which does NOT happen because phenyl forms a bridged phenonium-like transition state.',
  },
  {
    id: 'q193-cumene-hydroperoxide-18o',
    pdfNumber: 'Q193',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Isotopic ¹⁸O Tracking in Cumene Hydroperoxide Cleavage',
    prompt:
      'Cumene is oxidized with isotopically labeled ¹⁸O₂ gas and then cleaved with unlabeled H₂¹⁶O / H⁺. Where does the ¹⁸O isotope end up in the products?',
    promptVisualKey: 'u81-q193-prompt',
    solutionVisualKey: 'u81-q193-sol',
    options: [
      {
        letter: 'A',
        label: 'Strictly in the —¹⁸OH group of phenol (acetone stays ¹⁶O)',
        visualKey: 'u81-q193-opt-a',
      },
      {
        letter: 'B',
        label: 'Strictly in the C=¹⁸O carbonyl of acetone (phenol stays ¹⁶OH)',
        visualKey: 'u81-q193-opt-b',
      },
      {
        letter: 'C',
        label: 'Split 50 : 50 between phenol —OH and acetone C=O',
        visualKey: 'u81-q193-opt-c',
      },
      {
        letter: 'D',
        label: 'Lost completely as H₂¹⁸O before rearrangement starts',
        visualKey: 'u81-q193-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In Ph—C(Me)₂—¹⁸O—¹⁸OH, only the OUTER —¹⁸OH leaves as H₂¹⁸O; the phenyl ring shifts directly onto the INNER —¹⁸O— atom.',
    verdict:
      'The migrating phenyl ring bonds directly to the inner peroxide oxygen (from ¹⁸O₂), so the ¹⁸O label lands exclusively in phenol’s —OH group while acetone’s carbonyl oxygen comes from H₂¹⁶O.',
    solutionSteps: [
      'Air oxidation with ¹⁸O₂ installs BOTH oxygens of cumene hydroperoxide as Ph—C(CH₃)₂—¹⁸O—¹⁸OH.',
      'Acid protonates the terminal —¹⁸OH, which departs as H₂¹⁸O simultaneously as the phenyl ring migrates onto the inner ¹⁸O atom to form [Ph—¹⁸O—C⁺(CH₃)₂].',
      'External unlabeled H₂¹⁶O then attacks the tertiary carbocation C(CH₃)₂⁺, forming a hemiacetal Ph—¹⁸O—C(CH₃)₂(¹⁶OH) that collapses to Ph—¹⁸OH and (CH₃)₂C=¹⁶O.',
    ],
    trapNote:
      'Reverse experiment check: if normal ¹⁶O₂ is used for oxidation and H₂¹⁸O is used only in the acid hydrolysis step, the ¹⁸O label ends up strictly in acetone’s C=O!',
  },
  {
    id: 'q194-cumene-para-substituent',
    pdfNumber: 'Q194',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Electronic Control of 1,2-Aryl Migration Rate',
    prompt:
      'Compare the acid-catalyzed rearrangement rate of para-substituted cumene hydroperoxides (p-X—C₆H₄—C(CH₃)₂—OOH) in dilute H₂SO₄. Which substituent accelerates the 1,2-aryl shift fastest?',
    promptVisualKey: 'u81-q194-prompt',
    solutionVisualKey: 'u81-q194-sol',
    options: [
      {
        letter: 'A',
        label: 'X = —OCH₃ (strong +M electron donor stabilizes bridged phenonium TS)',
        visualKey: 'u81-q194-opt-a',
      },
      {
        letter: 'B',
        label: 'X = —NO₂ (strong −M electron withdrawal pulls electron density away)',
        visualKey: 'u81-q194-opt-b',
      },
      {
        letter: 'C',
        label: 'X = —Cl (−I halogen deactivates the aromatic ring overall)',
        visualKey: 'u81-q194-opt-c',
      },
      {
        letter: 'D',
        label: 'X = —CF₃ (strong inductive pull slows aryl migration)',
        visualKey: 'u81-q194-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'During a 1,2-shift onto electron-deficient oxygen (—O⁺), the migrating aromatic ring develops partial positive charge (δ⁺) in the transition state.',
    verdict:
      'An electron-donating para-methoxy (—OCH₃) group stabilizes the partial positive charge on the bridging aryl ring in the transition state, making its 1,2-aryl shift orders of magnitude faster.',
    solutionSteps: [
      'Because the aryl group migrates with its electron pair onto an electron-deficient oxygen atom, the aromatic ring becomes electron-poor (δ⁺) in the bridged phenonium-like transition state.',
      'Electron-donating substituents (+M groups such as —OCH₃, —OH, —NH₂) donate electron density into the bridging ring and sharply lower the activation barrier.',
      'Electron-withdrawing groups (—Cl, —CF₃, —NO₂) destabilize the positive charge; in fact, p-nitrocumene hydroperoxide can fail to migrate the aryl ring cleanly.',
    ],
    trapNote:
      'Whenever a group migrates with its bonding electron pair (Wagner–Meerwein, Pinacol, Cumene, Baeyer–Villiger), electron-rich groups migrate fastest!',
  },
  {
    id: 'q194b-cumene-14c-label',
    pdfNumber: 'Q194b',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: '¹⁴C Carbon-Skeleton Fate in the Cumene Rearrangement',
    prompt:
      'Propene labeled with ¹⁴C strictly at C2 (CH₃—*CH=CH₂) reacts with benzene / H₃PO₄, followed by O₂ and H₃O⁺. Which product carbon retains the ¹⁴C isotope?',
    promptVisualKey: 'u81-q194b-prompt',
    solutionVisualKey: 'u81-q194b-sol',
    options: [
      {
        letter: 'A',
        label: 'The carbonyl carbon (*C=O) of acetone',
        visualKey: 'u81-q194b-opt-a',
      },
      {
        letter: 'B',
        label: 'The ipso C1 carbon (C—OH) of phenol',
        visualKey: 'u81-q194b-opt-b',
      },
      {
        letter: 'C',
        label: 'One of the —CH₃ carbons of acetone',
        visualKey: 'u81-q194b-opt-c',
      },
      {
        letter: 'D',
        label: 'C2 (ortho carbon) of phenol',
        visualKey: 'u81-q194b-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Protonating CH₃—*CH=CH₂ places (+) at C2, attaching *C directly to the benzene ring. Follow that exact benzylic carbon when Ph jumps onto O!',
    verdict:
      'The C2 carbon of propene becomes the 3° benzylic carbon of cumene and ends up exclusively as the carbonyl carbon (*C=O) of acetone.',
    solutionSteps: [
      'Protonation of CH₃—*CH=CH₂ gives the secondary carbocation CH₃—*CH⁺—CH₃, so Friedel–Crafts alkylation attaches *C directly to the benzene ring as Ph—*CH(CH₃)₂.',
      'Air oxidation inserts O₂ at that exact *C—H bond to form Ph—*C(CH₃)₂—O—OH.',
      'When Ph shifts onto oxygen, the two —CH₃ groups remain bonded to *C, yielding phenol (unlabeled) and acetone labeled at the carbonyl carbon: CH₃—*C(=O)—CH₃.',
    ],
    trapNote:
      'Always map the two halves separately: ALL 6 benzene ring carbons go to phenol, while ALL 3 propene carbons form acetone!',
  },

  /* ==================== LESSON 8.2: BAEYER–VILLIGER OXIDATION & MIGRATORY APTITUDE ==================== */
  {
    id: 'q195-bv-criegee-retention',
    pdfNumber: 'Q195',
    topic: 'cumene-baeyer-villiger',
    mode: 'multiple',
    title: 'Criegee Stereochemistry & ¹⁸O Retention in Baeyer–Villiger',
    prompt:
      'An optically active ketone (R)-Ph—C(=¹⁸O)—CH(CH₃)Et reacts with m-CPBA. Select ALL true statements about the Baeyer–Villiger product.',
    promptVisualKey: 'u81-q195-prompt',
    solutionVisualKey: 'u81-q195-sol',
    options: [
      {
        letter: 'A',
        label: 'The chiral secondary alkyl group —CH(CH₃)Et migrates over Ph (2° > Ph)',
        visualKey: 'u81-q195-opt-a',
      },
      {
        letter: 'B',
        label: 'Migration proceeds with 100% retention of configuration at the chiral carbon',
        visualKey: 'u81-q195-opt-b',
      },
      {
        letter: 'C',
        label: 'The ¹⁸O isotope remains exclusively in the ester carbonyl (C=¹⁸O)',
        visualKey: 'u81-q195-opt-c',
      },
      {
        letter: 'D',
        label: 'The chiral carbon undergoes Walden inversion (racemization) during oxygen insertion',
        visualKey: 'u81-q195-opt-d',
      },
    ],
    correctLetters: ['A', 'B', 'C'],
    hint: 'Check three facts together: (1) does 2° alkyl outrank phenyl in Baeyer–Villiger? (2) is the 1,2-shift concerted from the Criegee intermediate? (3) which oxygen comes from the peracid?',
    verdict:
      'A 2° alkyl group outranks phenyl (2° > Ph), migrates concertedly with 100% retention of stereochemical configuration, and keeps the original ketone C=¹⁸O intact in the ester carbonyl.',
    solutionSteps: [
      'Migratory aptitude order (H > 3° > 2° > Ph > 1° > Me) places the secondary —CH(CH₃)Et group ahead of Ph, so oxygen inserts between C=¹⁸O and the 2° carbon to form Ph—C(=¹⁸O)—O—CH(CH₃)Et.',
      'Because bond formation to O occurs on the SAME face as C—C bond cleavage in a concerted 1,2-shift, configuration at the chiral center is 100% retained (zero inversion or racemization).',
      'Only the internal —O— oxygen of m-CPBA is inserted into the ester single bond; the original ketone C=¹⁸O oxygen stays strictly in the ester carbonyl.',
    ],
    trapNote:
      'Three golden Baeyer–Villiger invariants: (1) concerted migration = 100% retention of configuration, (2) ketone C=¹⁸O stays C=¹⁸O, and (3) 2° alkyl > Ph!',
  },
  {
    id: 'q197-bv-migratory-order',
    pdfNumber: 'Q197',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Phenyl vs. Methyl vs. tert-Butyl Migratory Aptitude',
    prompt:
      'When acetophenone (Ph—CO—CH₃) and tert-butyl phenyl ketone (Ph—CO—C(CH₃)₃) are each oxidized separately with excess m-CPBA, identify the two major esters formed.',
    promptVisualKey: 'u81-q197-prompt',
    solutionVisualKey: 'u81-q197-sol',
    options: [
      {
        letter: 'A',
        label: 'Phenyl acetate (Me—CO—OPh) and tert-butyl benzoate (Ph—CO—OtBu)',
        visualKey: 'u81-q197-opt-a',
      },
      {
        letter: 'B',
        label: 'Methyl benzoate (Ph—CO—OMe) and tert-butyl benzoate (Ph—CO—OtBu)',
        visualKey: 'u81-q197-opt-b',
      },
      {
        letter: 'C',
        label: 'Phenyl acetate (Me—CO—OPh) and phenyl pivalate (tBu—CO—OPh)',
        visualKey: 'u81-q197-opt-c',
      },
      {
        letter: 'D',
        label: 'Methyl benzoate (Ph—CO—OMe) and phenyl pivalate (tBu—CO—OPh)',
        visualKey: 'u81-q197-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Apply the ladder H > 3° > 2° > Ph > 1° > Me twice: in Ph—CO—CH₃ who sits higher than Me? In Ph—CO—tBu who sits higher than Ph?',
    verdict:
      'In acetophenone Ph outranks Me (giving phenyl acetate, MeCOOPh), whereas in tert-butyl phenyl ketone 3° tert-butyl outranks Ph (giving tert-butyl benzoate, PhCOOtBu).',
    solutionSteps: [
      'Remember the Baeyer–Villiger migratory aptitude ranking: H > 3° alkyl > 2° alkyl ≈ cyclohexyl > Ph > 1° alkyl > CH₃.',
      'For acetophenone (Ph—CO—CH₃): Ph > CH₃, so Ph migrates onto oxygen → CH₃—C(=O)—O—Ph (phenyl acetate).',
      'For tert-butyl phenyl ketone (Ph—CO—C(CH₃)₃): 3° —C(CH₃)₃ > Ph, so the 3° group migrates onto oxygen → Ph—C(=O)—O—C(CH₃)₃ (tert-butyl benzoate).',
    ],
    trapNote:
      'Phenyl sits right in the middle between 2° and 1° alkyl! It beats Me and Et (1°), but loses to i-Pr (2°) and t-Bu (3°).',
  },
  {
    id: 'q199-bv-aldehyde-to-acid',
    pdfNumber: 'Q199',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Aldehyde Oxidation: Why H Migrates to Give Carboxylic Acids',
    prompt:
      'Benzaldehyde (Ph—CHO) and cyclohexanecarbaldehyde (Cy—CHO) are each treated with m-CPBA (1 equiv) in CH₂Cl₂. What are the major products?',
    promptVisualKey: 'u81-q199-prompt',
    solutionVisualKey: 'u81-q199-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzoic acid (Ph—COOH) and cyclohexanecarboxylic acid (Cy—COOH)',
        visualKey: 'u81-q199-opt-a',
      },
      {
        letter: 'B',
        label: 'Phenyl formate (H—CO—OPh) and cyclohexyl formate (H—CO—OCy)',
        visualKey: 'u81-q199-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzoic acid (Ph—COOH) and cyclohexyl formate (H—CO—OCy)',
        visualKey: 'u81-q199-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenyl formate (H—CO—OPh) and cyclohexanecarboxylic acid (Cy—COOH)',
        visualKey: 'u81-q199-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Hydride (H) sits at the VERY TOP of the Baeyer–Villiger migratory aptitude ladder (H > 3° > 2° > Ph > 1° > Me)!',
    verdict:
      'Because H has the highest migratory aptitude of all groups, standard aldehydes undergo H-migration with m-CPBA to give carboxylic acids rather than formate esters.',
    solutionSteps: [
      'Peracid addition to an aldehyde R—CHO forms the tetrahedral Criegee intermediate R—CH(OH)(O—O—COAr).',
      'Since H outranks almost every alkyl and simple aryl group (H > 3° > 2° > Ph > 1°), H shifts onto the peroxy oxygen while ArCOO⁻ departs.',
      'Result: oxygen inserts into the C—H bond, cleanly converting R—CHO → R—COOH (benzoic acid and cyclohexanecarboxylic acid).',
    ],
    trapNote:
      'Exception worth knowing: strongly electron-rich benzaldehydes (such as 2,4-dimethoxybenzaldehyde or 2-hydroxybenzaldehyde in Dakin oxidation) can migrate the aryl ring to give a formate / phenol!',
  },
  {
    id: 'q201-bv-2methylcyclohexanone',
    pdfNumber: 'Q201',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Ring Expansion of Unsymmetrical Cyclic Ketones to Lactones',
    prompt:
      '2-Methylcyclohexanone is treated with peroxytrifluoroacetic acid (CF₃CO₃H) or m-CPBA. Which 7-membered lactone is formed as the major product?',
    promptVisualKey: 'u81-q201-prompt',
    solutionVisualKey: 'u81-q201-sol',
    options: [
      {
        letter: 'A',
        label: '7-Methyloxepan-2-one (O inserts next to the 2° —CH(CH₃)— carbon)',
        visualKey: 'u81-q201-opt-a',
      },
      {
        letter: 'B',
        label: '3-Methyloxepan-2-one (O inserts next to the less-hindered 1°/CH₂ carbon)',
        visualKey: 'u81-q201-opt-b',
      },
      {
        letter: 'C',
        label: '3-Methylcyclopentanone (ring contraction with CO loss)',
        visualKey: 'u81-q201-opt-c',
      },
      {
        letter: 'D',
        label: '2-Hydroxy-2-methylcyclohexanone (α-hydroxylation only)',
        visualKey: 'u81-q201-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare the two ring carbons attached directly to C=O: C2 is secondary (—CHMe—) while C6 is primary-like (—CH₂—). Which stabilizes δ⁺ better?',
    verdict:
      'Oxygen inserts strictly on the more-substituted C2 (—CH(CH₃)—) side (2° > 1°), expanding the 6-membered cyclic ketone into 7-methyloxepan-2-one.',
    solutionSteps: [
      'In 2-methylcyclohexanone, the carbonyl carbon is flanked by C2 (a substituted —CH(CH₃)— center, 2°) and C6 (an unsubstituted —CH₂— center, 1°-like).',
      'Following Baeyer–Villiger migratory aptitude (3° > 2° > 1°), the C2 carbon stabilizes developing δ⁺ charge better and migrates selectively onto oxygen.',
      'Inserting O between C=O and —CH(CH₃)— expands the 6-membered ketone into a 7-membered ε-lactone (7-methyloxepan-2-one) with the ring O directly attached to the methyl-bearing carbon.',
    ],
    trapNote:
      'Cyclic ketones always expand by +1 ring atom (5 → 6-membered δ-lactone, 6 → 7-membered ε-lactone), and O ALWAYS goes next to the MORE-substituted α-carbon!',
  },
  {
    id: 'q203-bv-para-aryl-ketone',
    pdfNumber: 'Q203',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Competing Aryl Migration in Unsymmetrical Diaryl Ketones',
    prompt:
      'When 4-methoxy-4′-nitrobenzophenone (p-MeO—C₆H₄—CO—C₆H₄—NO₂-p) is oxidized with CF₃CO₃H, which aryl ring migrates onto oxygen?',
    promptVisualKey: 'u81-q203-prompt',
    solutionVisualKey: 'u81-q203-sol',
    options: [
      {
        letter: 'A',
        label: 'The electron-rich p-methoxyphenyl ring migrates → p-methoxyphenyl 4-nitrobenzoate',
        visualKey: 'u81-q203-opt-a',
      },
      {
        letter: 'B',
        label: 'The electron-poor p-nitrophenyl ring migrates → p-nitrophenyl 4-methoxybenzoate',
        visualKey: 'u81-q203-opt-b',
      },
      {
        letter: 'C',
        label: 'Equal 1 : 1 mixture of both aryl benzoates',
        visualKey: 'u81-q203-opt-c',
      },
      {
        letter: 'D',
        label: 'No ester forms; m-CPBA/CF₃CO₃H only oxidizes —OMe to a quinone',
        visualKey: 'u81-q203-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Which aromatic substituent stabilizes positive charge in the bridged phenonium-like transition state: +M —OCH₃ or −M —NO₂?',
    verdict:
      'The electron-donating p-methoxyphenyl ring migrates selectively onto oxygen, forming p-methoxyphenyl 4-nitrobenzoate as the major ester.',
    solutionSteps: [
      'The migrating group donates its σ-bond pair to an electron-deficient oxygen atom, so electron-releasing substituents dramatically boost migratory aptitude: p-MeO—C₆H₄ > p-Me—C₆H₄ > C₆H₅ > p-Cl—C₆H₄ > p-O₂N—C₆H₄.',
      'The +M —OCH₃ group stabilizes the developing positive charge in the transition state, so the p-MeO—C₆H₄ ring shifts onto the peracid oxygen.',
      'Meanwhile, the electron-poor p-O₂N—C₆H₄ group stays attached to the carbonyl carbon, giving (p-O₂N—C₆H₄)—C(=O)—O—(C₆H₄—OMe-p).',
    ],
    trapNote:
      'Double-check which half gets the oxygen! The ring that MIGRATES ends up bonded to single-bonded —O— (as the phenoxy ester piece), while the slower ring stays on C=O.',
  },
  {
    id: 'q205-bv-bicyclic-lactone',
    pdfNumber: 'Q205',
    topic: 'cumene-baeyer-villiger',
    mode: 'single',
    title: 'Bicyclic Ketone Ring Expansion & Peracid Reactivity Order',
    prompt:
      'Bicyclo[2.2.1]heptan-2-one (norcamphor) reacts rapidly with peroxytrifluoroacetic acid (CF₃CO₃H). Which carbon migrates onto oxygen, and why is CF₃CO₃H much faster than CH₃CO₃H?',
    promptVisualKey: 'u81-q205-prompt',
    solutionVisualKey: 'u81-q205-sol',
    options: [
      {
        letter: 'A',
        label: 'Bridgehead C1 (more substituted 2°/CH) migrates; CF₃COO⁻ is a far better leaving group',
        visualKey: 'u81-q205-opt-a',
      },
      {
        letter: 'B',
        label: 'Unbranched C3 (—CH₂—) migrates; CH₃COO⁻ is a better leaving group than CF₃COO⁻',
        visualKey: 'u81-q205-opt-b',
      },
      {
        letter: 'C',
        label: 'Bridgehead C1 migrates; CF₃CO₃H is a stronger base that deprotonates C3',
        visualKey: 'u81-q205-opt-c',
      },
      {
        letter: 'D',
        label: 'No rearrangement occurs because bridgehead migration violates Bredt’s rule',
        visualKey: 'u81-q205-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Compare bridgehead C1 (bonded to two other carbons besides C=O) vs. C3 (—CH₂—). Also remember what group must depart from the Criegee intermediate as R—COO⁻!',
    verdict:
      'Bridgehead C1 migrates preferentially onto oxygen (giving the 2-oxabicyclo[3.2.1]octan-3-one lactone), and CF₃CO₃H reacts fastest because trifluoroacetate (CF₃COO⁻) is an exceptionally weak base / superior leaving group.',
    solutionSteps: [
      'In norcamphor, bridgehead carbon C1 is more highly substituted than the —CH₂— group at C3, so C1 stabilizes δ⁺ better in the transition state and migrates selectively onto oxygen (expanding the ring without forming any bridgehead double bond, so Bredt’s rule is NOT violated).',
      'During breakdown of the Criegee intermediate, the carboxylate anion R—COO⁻ departs simultaneously with the 1,2-shift.',
      'Stronger electron-withdrawing groups make R—COOH a stronger acid and R—COO⁻ a better leaving group, giving peracid reactivity: CF₃CO₃H >> m-CPBA ≈ PhCO₃H > CH₃CO₃H.',
    ],
    trapNote:
      'Bredt’s rule forbids bridgehead DOUBLE BONDS (C=C or C=O), NOT oxygen insertion next to a bridgehead sp³ carbon! Always check both substitution and leaving-group ability (CF₃COO⁻).',
  },
];
