import type { TeachLessonData } from './teachLessonsData';
import type { LessonWorkedExample } from './workedExamplesLessons';

/**
 * Chapter 2 · Unit 4 (Part 1): Aldol Condensation, Cross/Intramolecular Aldol & Haloform (Q144–Q212)
 * 3 progressive concept lessons and 3 interactive guided examples covering:
 *  - Lesson 4.1: Self Aldol Condensation, Enolate Selectivity & Retro-Aldol Disconnection (Q144–Q159)
 *  - Lesson 4.2: Intramolecular Ring Closures & Claisen–Schmidt Cross-Aldol (Q160–Q183)
 *  - Lesson 4.3: Haloform Reaction, β-Diketone Cleavage & Alcohol Oxidation (Q184–Q212)
 */

export const C2_U4_TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-c2-4-1': {
    id: 'teach-c2-4-1',
    eyebrow: 'Concept · Lesson 4.1',
    title: 'Self Aldol Condensation, Enolate Regioselectivity & Retro-Aldol',
    lead: 'When an aldehyde or ketone carries at least one α-hydrogen, dilute base (NaOH or Ba(OH)₂) generates a resonance-stabilized enolate that attacks a second carbonyl to build a β-hydroxy carbonyl (aldol), which dehydrates on heating via E1cB.',
    beats: [
      {
        id: 'c2-t41-b1',
        kicker: 'Idea 1 · Enolate Formation, RDS & E1cB Dehydration',
        heading: 'Nucleophilic attack on C=O is the rate-determining step; heat drives E1cB dehydration',
        body: 'In dilute base (NaOH, KOH, Ca(OH)₂, Ba(OH)₂, or K₂CO₃), α-deprotonation reversibly gives a resonance-stabilized enolate carbanion (pKₐ ≈ 19–20). This carbon nucleophile attacks an un-ionized carbonyl in the rate-determining step (Step 2) to produce a β-hydroxy aldehyde or ketone. Because the remaining α-proton sits next to C=O, gentle heating (Δ) triggers E1cB elimination of —OH into a conjugated α,β-unsaturated enal or enone.',
        visual: {
          kind: 'reaction',
          leftLabel: '2 × Carbonyl (≥1 α-H)',
          leftFormula: '2 CH₃—CO—CH₃',
          leftSub: 'Dilute base: Ba(OH)₂ or NaOH',
          arrowTop: 'Step 1–3: Aldol (Nu⁻ addn RDS)',
          arrowBottom: 'Δ (E1cB − H₂O)',
          rightLabel: 'α,β-Unsaturated Enone',
          rightFormula: '(CH₃)₂C=CH—CO—CH₃',
          rightSub: 'Mesityl oxide (conjugated product)',
          accentTone: 'horizon',
        },
        keyPoint:
          'Aldol addition forms a new Cα—Cβ′ bond; heating eliminates —OH as H₂O to forge the conjugated Cα=Cβ′ alkene.',
      },
      {
        id: 'c2-t41-b2',
        kicker: 'Idea 2 · Unsymmetrical Ketones & Vinylogous Enolates',
        heading: 'Less hindered α-methyl attacks preferentially, and conjugated alkenes relay γ-acidity',
        body: 'For an unsymmetrical ketone like butan-2-one (CH₃—CO—CH₂CH₃), steric access favors aldol condensation at the less hindered α-CH₃ end (even though the internal enolate is more substituted). Meanwhile, in α,β-unsaturated aldehydes like crotonaldehyde (CH₃—CH=CH—CHO), resonance transmits acidity through the π system to the γ-CH₃ group, creating a vinylogous dienolate that builds long conjugated polyenals.',
        visual: {
          kind: 'compare',
          leftTitle: 'Butan-2-one (Kinetic α-CH₃ Site)',
          leftFormula: '⁻CH₂—CO—Et  +  Me(Et)C=O',
          leftOutcome: 'Et—CO—CH=C(Me)—Et (less hindered enolate attacks)',
          leftTone: 'horizon',
          rightTitle: 'Crotonaldehyde (Vinylogous γ-CH₃)',
          rightFormula: '⁻CH₂—CH=CH—CHO',
          rightOutcome: 'CH₃—(CH=CH)₃—CHO (extended polyenal chain)',
          rightTone: 'sage',
        },
        keyPoint:
          'Check 2-methylcyclopentanone and butan-2-one carefully: the less substituted α-carbon (—CH₂— or —CH₃) is the reactive enolate site for self-aldol condensation.',
      },
      {
        id: 'c2-t41-b3',
        kicker: 'Idea 3 · Retro-Aldol Disconnection (Running the Reaction Backwards)',
        heading: 'Cut the Cα—Cβ bond of a β-hydroxy carbonyl (or C=C of an enone) to recover precursors',
        body: 'Every step of base-catalyzed aldol condensation is reversible. Given a β-hydroxy carbonyl (with —OH at Cβ), cleave the bond between Cα and Cβ(OH): the Cα fragment regains a proton (enolate donor), and Cβ—OH collapses back to C=O (electrophilic acceptor). For an α,β-unsaturated enone, mentally hydrate C=C across Cβ first, then slice the Cα—Cβ bond.',
        visual: {
          kind: 'ladder',
          caption: 'Three-Step Retro-Aldol Blueprint',
          rungs: [
            { label: '1. Locate C=O and number α, β', detail: 'Find the —OH on Cβ (or the Cα=Cβ double bond)' },
            { label: '2. Cleave the Cα—Cβ bond', detail: 'Convert Cβ—OH → Cβ=O (acceptor carbonyl)', highlight: true },
            { label: '3. Protonate the Cα enolate back', detail: 'Cα becomes a neutral α-CH₂ or α-CH₃ carbonyl donor', highlight: true },
          ],
        },
        keyPoint:
          'Cyclic β-hydroxy ketones open cleanly via retro-aldol cleavage into acyclic 1,5- or 1,6-dicarbonyls (like 3-hydroxy-3-methylcyclohexanone → heptane-2,6-dione).',
      },
    ],
    ruleSummary:
      'Aldol requires at least one α-H and runs reversibly via enolate addition (RDS) + Δ (E1cB dehydration). Less hindered α-sites dominate in butan-2-one/2-methylcyclopentanone, and retro-aldol slices the Cα—Cβ bond.',
  },

  'teach-c2-4-2': {
    id: 'teach-c2-4-2',
    eyebrow: 'Concept · Lesson 4.2',
    title: 'Intramolecular Aldol Cyclization & Claisen–Schmidt Cross-Aldol',
    lead: 'Dicarbonyls tether donor and acceptor inside one molecule to snap shut into 5- or 6-membered rings, while mixing two carbonyls selectively pairs an enolizable donor with a more electrophilic partner.',
    beats: [
      {
        id: 'c2-t42-b1',
        kicker: 'Idea 1 · Intramolecular Ring-Size Rule (5 & 6 Always Beat 3, 4, or 7)',
        heading: 'Compare every possible α-carbon and pick the ring of size 5 or 6',
        body: 'In an acyclic diketone or keto-aldehyde (often formed by reductive ozonolysis O₃ / Zn, H₂O of a cycloalkene), several α-carbons can deprotonate reversibly. Only the enolate whose nucleophilic attack closes an unstrained 5- or 6-membered ring survives to yield the cyclic α,β-unsaturated enone—never a strained 3-, 4-, or 7-membered ring!',
        visual: {
          kind: 'compare',
          leftTitle: 'Octane-2,7-dione (CH₃ vs CH₂)',
          leftFormula: 'C1(Me) vs C3(CH₂) attacking C7=O',
          leftOutcome: 'C3⁻ closes a 5-membered ring (C1⁻ would give strained 7-ring)',
          leftTone: 'sage',
          rightTitle: 'Heptane-2,6-dione & Ozonolysis',
          rightFormula: 'C1(Me) attacking C6=O',
          rightOutcome: 'C1⁻ closes a 6-membered cyclohexenone (C3⁻ would give 4-ring)',
          rightTone: 'horizon',
        },
        keyPoint:
          'Number from the attacking α-carbon straight around to the electrophilic C=O carbon—if the ring count is 5 or 6, that pathway dominates.',
      },
      {
        id: 'c2-t42-b2',
        kicker: 'Idea 2 · Claisen–Schmidt & Cross-Aldol Stoichiometry',
        heading: 'Strongest electrophile takes the attack; excess HCHO replaces every α-H',
        body: 'In cross-aldol condensations (Claisen–Schmidt when an aromatic aldehyde lacks α-H), the compound with α-H forms the enolate and attacks the most electrophilic carbonyl (HCHO > aliphatic RCHO > ArCHO > ketone). Thus with acetophenone + CH₃CHO, acetophenone enolate attacks the more electrophilic ethanal to give Ph—CO—CH=CH—CH₃. Meanwhile, formaldehyde replaces α-H step-by-step according to stoichiometry (1:1 → acrolein; 1:3 CH₃CHO:HCHO → tris(hydroxymethyl)acetaldehyde).',
        visual: {
          kind: 'ladder',
          caption: 'Cross-Aldol Priority & Stoichiometry Rules',
          rungs: [
            { label: 'No-α-H partner + Enolizable partner', detail: 'PhCHO + Acetone (2:1) → Dibenzalacetone; PhCHO + Propanal → α-Me-cinnamaldehyde', highlight: true },
            { label: 'Both partners have α-H (Ketone + Aldehyde)', detail: 'PhCOCH₃ enolate attacks electrophilic CH₃CHO → Ph—CO—CH=CH—CH₃' },
            { label: 'Active methylenes (CH₃NO₂, CH₃CN) + HCHO', detail: 'Henry / Knoevenagel-type hydroxymethylation & dehydration (1:1 vs 1:3)' },
          ],
        },
        keyPoint:
          'Electrophilicity (HCHO > RCHO > ArCHO > Ketone) decides WHICH carbonyl gets attacked, even when both partners carry α-H.',
      },
      {
        id: 'c2-t42-b3',
        kicker: 'Idea 3 · Tandem Retro-Aldol / Ring-Opening Cyclizations',
        heading: 'Cyclopropanols and 7/10-membered rings reorganize into stable 5- and 6-membered enones',
        body: 'Three- and seven-membered aldol precursors hide disguised dicarbonyls. Base deprotonates 2-acetylcyclopropan-1-ol to pop the strained 3-membered ring into 4-oxopentanal, which immediately snaps shut into cyclopent-2-en-1-one. Similarly, 3-hydroxycycloheptan-1-one opens via retro-aldol into 6-oxoheptanal and re-closes into a crisp 5-membered acetylcyclopentene, while cyclodecane-1,6-dione stitches across the ring into a 5,7-bicyclic enone.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Disguised Precursor',
          leftFormula: '3-OH-cycloheptanone  /  2-Ac-cyclopropanol',
          leftSub: 'Base triggers ring-opening to linear dione',
          arrowTop: 'NaOH, Δ',
          arrowBottom: 'Re-aldol + E1cB',
          rightLabel: 'Thermodynamic 5-Ring Enone',
          rightFormula: '1-(Cyclopent-1-en-1-yl)ethanone / Cyclopentenone',
          rightSub: '5-membered enone thermodynamic sink',
          accentTone: 'sunset',
        },
        keyPoint:
          'Whenever a cyclic alcohol sits β to a ketone (or inside a strained cyclopropanol), run retro-aldol cleavage first, then close the best 5- or 6-membered ring.',
      },
    ],
    ruleSummary:
      'Intramolecular aldol selects the α-site forming a 5- or 6-membered ring (even from ozonolysis or bicyclic precursors); cross-aldol pairs the enolate with the most electrophilic acceptor (HCHO > RCHO > ArCHO > R₂C=O).',
  },

  'teach-c2-4-3': {
    id: 'teach-c2-4-3',
    eyebrow: 'Concept · Lesson 4.3',
    title: 'Haloform Reaction, β-Diketone Cleavage & Quantitative Stoichiometry',
    lead: 'Basic hypohalite (X₂/NaOH, NaOX, bleaching powder, or in-situ NaOCl) exhaustively halogenates methyl carbonyls and methyl carbinols before cleaving the C—CX₃ bond to yield a carboxylate salt + haloform (CHX₃).',
    beats: [
      {
        id: 'c2-t43-b1',
        kicker: 'Idea 1 · Structural Scope, Reagents & Acidic Derivatives Fail-Safe',
        heading: 'You need CH₃—CO— or CH₃—CH(OH)— attached to H or C—never O or Cl',
        body: 'In X₂/NaOH (I₂/NaOH gives a diagnostic yellow CHI₃ precipitate; Br₂/NaOH → CHBr₃; Cl₂/NaOH or Ca(OCl)₂ → CHCl₃), all three α-H on a methyl ketone (CH₃—CO—R), ethanal (CH₃—CHO), or oxidizable CH₃—CH(OH)—R/H alcohol convert to —CX₃, after which OH⁻ attacks C=O in the RDS and expels CX₃⁻ → R—COO⁻ + CHX₃. Carboxylic acids, esters, and acyl chlorides FAIL because OH⁻ either deprotonates (—COOH → —COO⁻) or kicks out —OR/—Cl faster than halogenation.',
        visual: {
          kind: 'compare',
          leftTitle: 'Positive Haloform Test',
          leftFormula: 'CH₃CHO · CH₃COR · EtOH · CH₃CH(OH)R · CCl₃COR',
          leftOutcome: 'Yields CHX₃ + RCOONa (CH₃CHO & EtOH give HCOONa)',
          leftTone: 'sage',
          rightTitle: 'Negative (No Haloform)',
          rightFormula: 'CH₃CH₂CHO · Et₂CO · CH₃COCl · CH₃COOEt · CH₃COOH',
          rightOutcome: 'No CH₃CO/CX₃ unit OR leaving group/acid kills C—C cleavage',
          rightTone: 'crimson',
        },
        keyPoint:
          'Among all 1° alcohols, ONLY ethanol (CH₃CH₂OH) passes the haloform test; among all aldehydes, ONLY ethanal (CH₃CHO) passes.',
      },
      {
        id: 'c2-t43-b2',
        kicker: 'Idea 2 · Active-Methylene β-Diketones & Blocked Analogues',
        heading: 'An active —CH₂— between two ketone carbonyls becomes the CHX₃ carbon!',
        body: 'In pentane-2,4-dione, heptane-3,5-dione, or cyclic cyclohexane-1,3-diones (even dimedone!), the central —CH₂— (pKₐ ≈ 9) ionizes vastly faster than any outer CH₃. Two iodinations give —CI₂— between two carbonyls; OH⁻ cleaves the first acyl bond as RCOONa, leaving a tri-iodomethyl/di-iodomethyl ketone that takes one more I⁺ and cleaves again—turning the CENTRAL carbon into 1 mol CHI₃ + 2 carboxylate salts (or a diacid salt)! Block both α-H with two methyls (e.g., 3,3-dimethylpentane-2,4-dione), and BOTH outer CH₃CO groups react independently to yield 2 mol CHI₃.',
        visual: {
          kind: 'compare',
          leftTitle: 'Active —CH₂— Present (Q191–Q194)',
          leftFormula: 'R—CO—CH₂*—CO—R  (or 1,3-dione)',
          leftOutcome: '1 mol *CHI₃ (from central C*) + 2 R—COONa (or dicarboxylate)',
          leftTone: 'sunset',
          rightTitle: 'Blocked Gem-Dimethyl (Q195)',
          rightFormula: 'CH₃—CO—C(Me)₂—CO—CH₃',
          rightOutcome: '2 mol CHI₃ + NaOOC—C(Me)₂—COONa (two outer MeCO ends react)',
          rightTone: 'horizon',
        },
        keyPoint:
          'Notice heptane-3,5-dione (Et—CO—CH₂—CO—Et) has zero CH₃—CO— groups yet STILL yields 1 mol CHI₃ + 2 EtCOONa because the central —CH₂— is cleaved from both sides!',
      },
      {
        id: 'c2-t43-b3',
        kicker: 'Idea 3 · Quantitative Ratios (3 X₂ : 4 NaOH) & Multi-Step Sequences',
        heading: '3 moles of X₂ are required per mole of CHX₃ generated',
        body: 'Balanced stoichiometry for each methyl ketone is R—CO—CH₃ + 3 X₂ + 4 NaOH → R—COONa + CHX₃ + 3 NaX + 3 H₂O. If acetone and Br₂ are mixed in a 1 : 2 or 1 : 1 molar ratio, Br₂ is limiting—giving only 2/3 or 1/3 mole of CHBr₃. Keep track of the exact molar ratio (3 mol X₂ per mol haloform) on quantitative stoichiometry drills.',
        visual: {
          kind: 'ladder',
          caption: 'Exact Stoichiometric Checks',
          rungs: [
            { label: '1 mol Acetone + 3 mol Br₂ (+ excess NaOH)', detail: '1 mol CHBr₃ + 1 mol CH₃COONa', highlight: true },
            { label: '1 mol Acetone + 2 mol Br₂ (+ excess NaOH)', detail: 'Br₂ limiting → 2/3 mol CHBr₃ + 2/3 mol CH₃COONa' },
            { label: 'Electrolysis of aq. NaCl + EtOH', detail: 'Anode Cl₂ + Cathode NaOH → NaOCl → CHCl₃ + HCOONa' },
          ],
        },
        keyPoint:
          'Always verify whether X₂ is limiting: moles of haloform = (moles of X₂) / 3 when X₂ is < 3 equivalents per methyl ketone.',
      },
    ],
    ruleSummary:
      'Haloform cleaves CH₃—CO—R, CH₃—CH(OH)—R, CH₃CHO, EtOH, and active-methylene β-diketones (central CH₂ → 1 CHI₃). Each mol of CHX₃ consumes 3 mol X₂ and 4 mol NaOH.',
  },
};

export const C2_U4_WORKED_EXAMPLES: Readonly<Record<string, LessonWorkedExample>> = {
  'we-c2-4-1': {
    id: 'we-c2-4-1',
    eyebrow: 'Guided Example · Lesson 4.1',
    title: 'Butan-2-one Self-Aldol Regioselectivity (Kinetic vs Thermodynamic Enolate)',
    problemStatement:
      'When butan-2-one (CH₃—CO—CH₂CH₃) is treated with Ba(OH)₂ and heated (Δ), which major α,β-unsaturated ketone is formed?',
    substrateFormula: '2 CH₃—CO—CH₂CH₃',
    reagentAbove: 'Ba(OH)₂, Δ',
    reagentBelow: 'Aldol + E1cB',
    productFormula: 'CH₃CH₂—CO—CH=C(CH₃)—CH₂CH₃',
    productName: '5-Methylhept-4-en-3-one',
    interactiveCheck: {
      prompt: 'Which α-carbon of butan-2-one acts as the major nucleophilic enolate donor during aldol condensation?',
      choices: [
        'The less hindered α-CH₃ (C1) carbon',
        'The more substituted α-CH₂ (C3) carbon',
        'The terminal β-CH₃ (C4) carbon',
      ],
      correctIndex: 0,
      correctFeedback:
        'Correct! Deprotonation at the less sterically hindered α-CH₃ generates the kinetic carbanion site that adds cleanly to a second butan-2-one molecule.',
      wrongFeedback:
        'Look closely at steric hindrance during C—C bond formation with another bulky ketone: the exposed α-CH₃ (C1) enolate is the reactive nucleophilic donor.',
    },
    steps: [
      {
        label: 'Compare the two α-positions on butan-2-one',
        detail:
          'Butan-2-one has two distinct α-sites: C1 (primary —CH₃) and C3 (secondary —CH₂—). Deprotonation at C1 is sterically less hindered and gives an exposed primary carbanion.',
        formulaNote: 'CH₂⁻—CO—CH₂CH₃  (less hindered donor)',
      },
      {
        label: 'Nucleophilic addition to a second butan-2-one (RDS)',
        detail:
          'The C1 enolate attacks the electrophilic carbonyl carbon of an un-ionized butan-2-one molecule to forge the C—C bond of 5-hydroxy-5-methylheptan-3-one.',
        formulaNote: 'Et—CO—CH₂—C(OH)(Me)—Et',
      },
      {
        label: 'E1cB dehydration upon heating (Δ)',
        detail:
          'Loss of OH⁻ after α-deprotonation produces the conjugated α,β-unsaturated ketone 5-methylhept-4-en-3-one.',
        formulaNote: 'Et—CO—CH=C(Me)—Et  (Major)',
      },
    ],
    ruleSummary:
      'In unsymmetrical methyl ketones such as butan-2-one and 2-methylcyclopentanone, self-aldol condensation occurs predominantly via the less substituted α-carbon.',
  },

  'we-c2-4-2': {
    id: 'we-c2-4-2',
    eyebrow: 'Guided Example · Lesson 4.2',
    title: 'Choosing the Ring Size in Intramolecular Aldol: Octane-2,7-dione',
    problemStatement:
      'Octane-2,7-dione (CH₃—CO—CH₂—CH₂—CH₂—CH₂—CO—CH₃) is treated with NaOH and heated. Which cyclic α,β-unsaturated ketone forms?',
    substrateFormula: 'CH₃—CO—(CH₂)₄—CO—CH₃',
    reagentAbove: 'NaOH, Δ',
    reagentBelow: 'Intra-aldol + E1cB',
    productFormula: '1-(2-Methylcyclopent-1-en-1-yl)ethan-1-one',
    productName: '1-(2-Methylcyclopent-1-en-1-yl)ethan-1-one',
    interactiveCheck: {
      prompt: 'Which α-carbon of octane-2,7-dione attacks C7=O to close the thermodynamically favored ring?',
      choices: [
        'C1 (—CH₃), forming a 7-membered ring',
        'C3 (internal —CH₂—), forming a 5-membered ring',
        'C4 (β-CH₂), forming a 4-membered ring',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! Internal C3 sits 5 atoms away from C7=O, snapping shut into a strain-free 5-membered ring instead of a 7-membered ring.',
      wrongFeedback:
        'Count the atoms along the chain from the attacking carbon to C7=O: C3→C4→C5→C6→C7 gives a favored 5-membered ring, whereas C1→C7 would give an unfavorable 7-membered ring.',
    },
    steps: [
      {
        label: 'List the two candidate α-enolates (C1 vs C3)',
        detail:
          'Octane-2,7-dione is symmetrical and can enolize either at terminal C1 (—CH₃) or internal C3 (—CH₂—). Enolizing C1 and attacking C7=O would build a strained 7-membered ring.',
        formulaNote: 'C1 → C7 = 7-ring (slow)  vs  C3 → C7 = 5-ring (fast)',
      },
      {
        label: 'Close the 5-membered β-hydroxy ketone intermediate',
        detail:
          'Deprotonation at C3 attacks C7=O across the four-carbon tether (C3—C4—C5—C6—C7), creating 1-(2-hydroxy-2-methylcyclopentyl)ethan-1-one.',
        formulaNote: '5-membered ring carrying C(OH)(Me) and C(=O)Me',
      },
      {
        label: 'E1cB dehydration builds the conjugated cyclopentenyl ketone',
        detail:
          'Heating eliminates H₂O between the ring tertiary C—OH and the —CH(COCH₃)— α-carbon, yielding 1-(2-methylcyclopent-1-en-1-yl)ethan-1-one.',
        formulaNote: 'Trisubstituted C=C conjugated with —COCH₃',
      },
    ],
    ruleSummary:
      'In intramolecular aldol cyclizations, 5- and 6-membered rings beat 7-membered rings—even if the winning enolate forms at an internal —CH₂— rather than a terminal —CH₃.',
  },

  'we-c2-4-3': {
    id: 'we-c2-4-3',
    eyebrow: 'Guided Example · Lesson 4.3',
    title: 'Active-Methylene Cleavage in Heptane-3,5-dione with NaOI',
    problemStatement:
      'Heptane-3,5-dione (CH₃CH₂—CO—CH₂—CO—CH₂CH₃) has no CH₃—CO— groups at either end. What happens when it is treated with excess I₂ / NaOH?',
    substrateFormula: 'CH₃CH₂—CO—CH₂—CO—CH₂CH₃',
    reagentAbove: 'I₂ / NaOH',
    reagentBelow: 'excess hypohalite',
    productFormula: '2 CH₃CH₂COONa + CHI₃↓',
    productName: '2 eq Sodium propanoate + 1 eq Iodoform',
    interactiveCheck: {
      prompt: 'Even without any CH₃—CO— group, which carbon in heptane-3,5-dione converts into yellow CHI₃ precipitate?',
      choices: [
        'Neither ethyl carbon — no haloform reaction occurs',
        'The central active —CH₂— (C4) between the two carbonyls',
        'The terminal —CH₃ (C1) via oxidation',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly right! The doubly α-activated central —CH₂— gets di-iodinated, undergoes acyl C—C cleavage, takes a third iodine, and leaves as CHI₃!',
      wrongFeedback:
        'Notice that C4 sits between TWO electron-withdrawing C=O groups (pKₐ ≈ 9), allowing halogenation and cleavage of both flanking C3—C4 and C4—C5 bonds.',
    },
    steps: [
      {
        label: 'Di-iodinate the highly acidic central —CH₂— (C4)',
        detail:
          'Because C4 is flanked by two carbonyls, NaOH rapidly removes both active protons and replaces them with iodine to give Et—CO—CI₂—CO—Et.',
        formulaNote: 'CH₃CH₂—CO—CI₂—CO—CH₂CH₃',
      },
      {
        label: 'First acyl cleavage generates propanoate + di-iodoketone',
        detail:
          'Hydroxide attacks C3=O and expels the resonance-stabilized ⁻CI₂—CO—Et carbanion, releasing the first equivalent of CH₃CH₂COONa.',
        formulaNote: 'Et—COONa  +  CH₃CH₂—CO—CHI₂  (rapidly → CI₃)',
      },
      {
        label: 'Third iodination and final haloform cleavage',
        detail:
          'The remaining proton on —CHI₂ is replaced by a third iodine (—CI₃), and a second OH⁻ cleavage releases the second CH₃CH₂COONa along with yellow CHI₃.',
        formulaNote: '2 CH₃CH₂COONa  +  CHI₃↓',
      },
    ],
    ruleSummary:
      'Any β-diketone with an unsubstituted central —CH₂— (including heptane-3,5-dione and cyclohexane-1,3-dione) yields 1 mol CHI₃ from that central carbon.',
  },
};
