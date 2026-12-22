import type { TeachLessonData } from './teachLessonsData';
import type { LessonWorkedExample } from './workedExamplesLessons';

/**
 * Chapter 2 · Unit 2: Nucleophilic Addition Foundations (Rate Orders + Q69–Q118)
 * 6 progressive concept lessons and 6 interactive guided examples covering:
 *  - Lesson 2.1: Nucleophilic Addition Reactivity & Rate Orders (Rate a–g)
 *  - Lesson 2.2: Sodium Hydrogen Sulphite (NaHSO₃) Adducts & Separation (Q69–Q75)
 *  - Lesson 2.3: Cyanohydrins, Kiliani–Fischer & Tiffeneau–Demjanov (Q76–Q83)
 *  - Lesson 2.4: Acetals, Ketals, Cyclic Diols & Spiro/Glycerol Rings (Q84–Q99)
 *  - Lesson 2.5: Chemoselective Protection & Sugar Ring Cyclization (Q100–Q108)
 *  - Lesson 2.6: Carbonyl Hydration (H₂O), Thioacetal Umpolung & Mozingo (Q109–Q118)
 */

export const C2_U2_TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-c2-2-1': {
    id: 'teach-c2-2-1',
    eyebrow: 'Concept · Lesson 2.1',
    title: 'Nucleophilic Addition Reactivity & Rate Orders',
    lead: 'A nucleophile approaches the flat sp² carbonyl from above or below its plane—so reactivity rises with higher carbon δ⁺ and falls with steric crowding.',
    beats: [
      {
        id: 'c2-t21-b1',
        kicker: 'Idea 1 · Perpendicular Attack & Rate-Determining Step',
        heading: 'The nucleophile attacks the empty π* orbital, turning sp² carbon into sp³',
        body: 'Carbonyl carbons are planar (sp²), leaving the electrophilic π* lobe exposed above and below the molecular plane. In the slow rate-determining step (Step 1), the nucleophile donates electrons into the carbonyl carbon as the π bond shifts onto oxygen, producing a tetrahedral sp³ alkoxide intermediate before fast protonation (Step 2).',
        visual: {
          kind: 'reaction',
          leftLabel: 'Planar sp² Carbonyl',
          leftFormula: 'R—C(=O)—R′  +  Nu⁻',
          leftSub: 'Perpendicular approach (RDS)',
          arrowTop: 'Slow (Step 1)',
          arrowBottom: 'Then fast H⁺ (Step 2)',
          rightLabel: 'Tetrahedral sp³ Adduct',
          rightFormula: 'R(R′)C(OH)(Nu)',
          rightSub: 'Bond angle compresses 120° → 109.5°',
          accentTone: 'horizon',
        },
        keyPoint:
          'Because Step 1 both builds steric crowding (120° → 109.5°) and relies on C=O polarity, steric bulk and electron-donating groups slow the rate together.',
      },
      {
        id: 'c2-t21-b2',
        kicker: 'Idea 2 · Aldehydes vs Ketones & Aromatic Substituents',
        heading: 'Aldehydes outpace ketones, and electron-withdrawing substituents boost δ⁺',
        body: 'Aldehydes carry a small H atom instead of a second bulky, +I alkyl group—making them both less hindered and more electrophilic than ketones. On an aromatic ring, para-NO₂ (−R, −I) sharply accelerates attack, whereas para-OMe (+R) or para-CH₃ (+H) feeds electron density into the carbonyl and lowers reactivity.',
        visual: {
          kind: 'compare',
          leftTitle: 'p-Nitrobenzaldehyde',
          leftFormula: 'p-O₂N—C₆H₄—CHO',
          leftOutcome: 'Strong −R raises δ⁺ → Fastest aryl aldehyde',
          leftTone: 'sage',
          rightTitle: 'p-Methoxybenzaldehyde',
          rightFormula: 'p-MeO—C₆H₄—CHO',
          rightOutcome: 'Strong +R feeds C=O → Slowest aryl aldehyde',
          rightTone: 'crimson',
        },
        keyPoint:
          'Be careful on mixed lists: benzaldehydes (even p-Me-benzaldehyde) usually stay ahead of acetophenones, though strong resonance must be checked step by step.',
      },
      {
        id: 'c2-t21-b3',
        kicker: 'Idea 3 · Acyl Derivatives & Regioselective Anhydrides',
        heading: 'Check whether a substituent withdraws by −I or donates by +R',
        body: 'Across R—CO—Z derivatives, −I chlorine makes RCOCl even more reactive than RCHO, while resonance donation (+R) from —O—COR, —OR, and especially —NH₂ progressively stabilizes the carbonyl ground state. In unsymmetric phthalic anhydrides, a single substituent steers the two carbonyls differently depending on which C=O sits para (+R/−R) versus meta (+I/−I) to it.',
        visual: {
          kind: 'ladder',
          caption: 'Nucleophilic Attack Reactivity Ladder',
          rungs: [
            { label: '1. Acyl Chlorides (RCOCl)', detail: 'Strong −I of Cl outweighs weak 2p–3p +R', highlight: true },
            { label: '2. Aldehydes (RCHO)', detail: 'Low hindrance, only one +I alkyl group' },
            { label: '3. Ketones (R₂C=O)', detail: 'Two +I groups + tetrahedral crowding' },
            { label: '4. Anhydrides ((RCO)₂O)', detail: 'Oxygen lone pair shared across two C=O' },
            { label: '5. Esters (RCOOR) & Amides (RCONH₂)', detail: 'Strong +R quenches δ⁺ (amides slowest)' },
          ],
        },
        keyPoint:
          'Rank substituent effects by position first: para groups communicate by resonance (±R / +H), while meta groups act strictly through induction (±I).',
      },
    ],
    ruleSummary:
      'Nucleophilic addition starts with slow perpendicular π* attack (sp² → sp³). Reactivity increases with higher carbonyl δ⁺ (−R, −I) and drops with steric hindrance or +R/+I donation: RCOCl > RCHO > R₂C=O > (RCO)₂O > RCOOR > RCONH₂.',
  },

  'teach-c2-2-2': {
    id: 'teach-c2-2-2',
    eyebrow: 'Concept · Lesson 2.2',
    title: 'Sodium Hydrogen Sulphite (NaHSO₃) Adducts & Separation',
    lead: 'Aqueous NaHSO₃ precipitates unhindered aldehydes and methyl ketones as white crystalline bisulphite salts via nucleophilic sulfur attack.',
    beats: [
      {
        id: 'c2-t22-b1',
        kicker: 'Idea 1 · Sulfur Is the Nucleophile',
        heading: 'The softer sulfur lone pair attacks carbon, followed by internal proton transfer',
        body: 'In aqueous HSO₃⁻, the negative charge on oxygen resonates with sulfur, which carries an unshared electron pair that attacks the carbonyl carbon to form a stronger C—S bond. Rapid internal acid–base proton transfer from —SO₃H to the alkoxide O⁻ produces the white crystalline water-soluble adduct R—CH(OH)(SO₃Na).',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aldehyde / Methyl Ketone',
          leftFormula: 'R—CHO  +  aq. NaHSO₃',
          leftSub: 'Sulfur lone pair attacks C=O',
          arrowTop: 'Internal H⁺ shift',
          arrowBottom: 'Reversible adduct',
          rightLabel: 'Crystalline Adduct',
          rightFormula: 'R—CH(OH)—SO₃Na',
          rightSub: 'White water-soluble crystal',
          accentTone: 'horizon',
        },
        keyPoint:
          'Write the product always bonded through sulfur (—SO₃Na), never through oxygen (—OSO₂Na).',
      },
      {
        id: 'c2-t22-b2',
        kicker: 'Idea 2 · Steric Cutoff & Aldehyde Purification',
        heading: 'Only aldehydes, methyl ketones, and cyclohexanone pass the steric filter',
        body: 'Because the —SO₃⁻ nucleophile is bulky, all aldehydes, unhindered methyl ketones (—CO—CH₃), and strained/tied-back cyclic ketones like cyclohexanone react cleanly. Bulkier ketones such as pentan-3-one (Et₂C=O) or aryl ketones fail to crystallize, letting chemists filter pure adduct crystals and regenerate the original carbonyl with aqueous acid or base.',
        visual: {
          kind: 'compare',
          leftTitle: 'Positive NaHSO₃ Test',
          leftFormula: 'All RCHO, RCOCH₃, Cyclohexanone',
          leftOutcome: 'White crystals → filter & regenerate with H⁺ / OH⁻',
          leftTone: 'sage',
          rightTitle: 'Too Crowded (No Adduct)',
          rightFormula: 'Et₂C=O, Ph₂C=O, cyclic pyranose',
          rightOutcome: 'Stays dissolved in filtrate / No reaction',
          rightTone: 'crimson',
        },
        keyPoint:
          'Adding either dilute acid (H₃O⁺) or aqueous alkali (⁻OH/H₂O) shifts the bisulphite equilibrium backward to recover the pure aldehyde or methyl ketone.',
      },
      {
        id: 'c2-t22-b3',
        kicker: 'Idea 3 · Free Carbonyl Trap & Cyanide Swap',
        heading: 'Cyclic hemiacetals fail directly, while bisulphite adducts exchange with CN⁻',
        body: 'Open-chain D-glucose exposes a free C1 aldehyde and forms a bisulphite adduct, whereas a locked Haworth cyclic hemiacetal has no free C=O and shows no reaction. Moreover, treating an acetone bisulphite adduct with HCN/NaCN cleanly replaces the reversible —SO₃Na handle to yield acetone cyanohydrin safely.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Bisulphite Adduct',
          leftFormula: '(CH₃)₂C(OH)—SO₃Na',
          leftSub: 'Masked carbonyl from NaHSO₃',
          arrowTop: 'HCN / NaCN',
          arrowBottom: 'Reversible swap',
          rightLabel: 'Cyanohydrin',
          rightFormula: '(CH₃)₂C(OH)—CN',
          rightSub: 'Safe C—C bond formation',
          accentTone: 'sage',
        },
        keyPoint:
          'Distinguish sugar representations carefully: open-chain Fischer D-glucose reacts with NaHSO₃, whereas the static cyclic pyranose form does not.',
      },
    ],
    ruleSummary:
      'Aqueous NaHSO₃ adds via sulfur followed by internal proton transfer to give white R—CH(OH)(SO₃Na) crystals for aldehydes, methyl ketones, and cyclohexanone. Bulkier ketones stay in the filtrate, and H⁺/OH⁻ reverses the adduct.',
  },

  'teach-c2-2-3': {
    id: 'teach-c2-2-3',
    eyebrow: 'Concept · Lesson 2.3',
    title: 'Cyanohydrins, Kiliani–Fischer & Tiffeneau–Demjanov',
    lead: 'Base-catalyzed HCN builds a new C—C bond at the carbonyl, unlocking α-hydroxy acids, sugar chain elongation, and one-carbon ring expansion.',
    beats: [
      {
        id: 'c2-t23-b1',
        kicker: 'Idea 1 · Why Trace Base Is Needed',
        heading: 'Pure HCN reacts sluggishly until catalytic OH⁻ or NaCN generates free CN⁻',
        body: 'Hydrogen cyanide (HCN) is a very weak acid (pKa ≈ 9.2), so pure HCN supplies almost no free cyanide ion. Adding a catalytic trace of NaOH or NaCN maintains a steady pool of nucleophilic CN⁻ ions, which attack C=O to give a cyanohydrin alkoxide that pulls H⁺ from HCN and regenerates the catalyst.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aldehyde / Ketone',
          leftFormula: 'R—CHO  +  HCN',
          leftSub: 'Very slow without base',
          arrowTop: 'Trace NaCN / OH⁻',
          arrowBottom: 'Active CN⁻ catalysis',
          rightLabel: 'Cyanohydrin',
          rightFormula: 'R—CH(OH)—CN',
          rightSub: 'Both —OH and —CN on one C',
          accentTone: 'sage',
        },
        keyPoint:
          'CN⁻ is a strong, compact nucleophile—unlike bulky HSO₃⁻, cyanohydrin formation also succeeds cleanly on many ketones.',
      },
      {
        id: 'c2-t23-b2',
        kicker: 'Idea 2 · Stereochemistry & Kiliani–Fischer Homologation',
        heading: 'Creating a new stereocenter at C2 splits sugars into two epimers',
        body: 'When CN⁻ attacks an aldehyde or an unsymmetric ketone, both faces of the flat carbonyl are attacked to generate a new stereocenter—giving a racemic mixture from achiral substrates or C2-epimers from chiral sugars. Partially reducing the epimeric cyanohydrins of D-ribose with DIBAL-H / H₂O yields two C2-epimeric aldohexoses (D-allose and D-altrose).',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aldopentose (5C)',
          leftFormula: 'D-Ribose',
          leftSub: 'HCN/NaCN → Epimer nitriles',
          arrowTop: '1. HCN / NaCN',
          arrowBottom: '2. DIBAL-H, H₂O',
          rightLabel: 'C2-Epimer Aldoses (6C)',
          rightFormula: 'D-Allose  +  D-Altrose',
          rightSub: 'Kiliani–Fischer chain extension',
          accentTone: 'horizon',
        },
        keyPoint:
          'D-Glucose + HCN creates a chiral C2 center (forming 2 diastereomers), and even achiral ketose D-fructose C2 becomes chiral upon CN⁻ addition.',
      },
      {
        id: 'c2-t23-b3',
        kicker: 'Idea 3 · Hydrolysis vs Ring Expansion',
        heading: 'Cyanohydrins feed α-hydroxy acids (H₃O⁺) or expanded ketones (LiAlH₄ → HNO₂)',
        body: 'Complete acidic hydrolysis (H₃O⁺) turns a cyanohydrin into an α-hydroxy carboxylic acid (such as lactic acid from acetaldehyde), which dimerizes on heating into a 6-membered lactide. Alternatively, reducing —CN with LiAlH₄ to —CH₂NH₂ and treating with NaNO₂/HCl triggers a Tiffeneau–Demjanov 1,2-shift that expands a cyclic ketone by one ring carbon.',
        visual: {
          kind: 'compare',
          leftTitle: 'Hydrolysis → Lactide Path',
          leftFormula: '1. HCN  2. H₃O⁺  3. Δ',
          leftOutcome: 'α-Hydroxy acid → 6-membered lactide',
          leftTone: 'sage',
          rightTitle: 'Tiffeneau–Demjanov Path',
          rightFormula: '1. HCN  2. LiAlH₄  3. NaNO₂/HCl',
          rightOutcome: '6-ring ketone → 7-ring cycloheptanone',
          rightTone: 'horizon',
        },
        keyPoint:
          'Spot the reagent trio (1) HCN, (2) LiAlH₄, (3) NaNO₂/HCl right away—it is the signature Tiffeneau–Demjanov ring expansion by +1 carbon.',
      },
    ],
    ruleSummary:
      'Trace base unleashes CN⁻ to form cyanohydrins and a new chiral center (racemates or sugar C2 epimers). Follow-up with H₃O⁺/Δ yields α-hydroxy acids and lactides, DIBAL-H achieves Kiliani–Fischer elongation, and LiAlH₄ + NaNO₂/HCl expands cyclic ketones.',
  },

  'teach-c2-2-4': {
    id: 'teach-c2-2-4',
    eyebrow: 'Concept · Lesson 2.4',
    title: 'Acetals, Ketals, Diols & Spiro/Glycerol Rings',
    lead: 'Excess alcohol and dry acid convert aldehydes and ketones into base-stable acetals and ketals—and 1,2-/1,3-diols lock them shut intramolecularly.',
    beats: [
      {
        id: 'c2-t24-b1',
        kicker: 'Idea 1 · Hemiacetal vs Acetal Mechanism',
        heading: 'Dry acid drives conversion of an unstable hemiacetal into a base-stable acetal',
        body: 'In acid (dry HCl or PTSA), the protonated carbonyl adds one molecule of R′OH to form a hemiacetal (both —OH and —OR′ on the same carbon). Protonating the —OH lets water depart cleanly via an oxocarbenium resonance ion, allowing a second R′OH to capture the carbon and deliver a base-stable acetal or ketal (two —OR′ groups).',
        visual: {
          kind: 'reaction',
          leftLabel: 'Carbonyl + 2 R′OH',
          leftFormula: 'R—CHO  +  2 CH₃OH',
          leftSub: 'Stoichiometric C=O, excess ROH',
          arrowTop: 'dry HCl or PTSA',
          arrowBottom: '−H₂O (reversible)',
          rightLabel: 'Base-Stable Acetal',
          rightFormula: 'R—CH(OCH₃)₂  +  H₂O',
          rightSub: 'Stable to base, Grignard & LiAlH₄',
          accentTone: 'crimson',
        },
        keyPoint:
          'Unlike hemiacetals (which open in base and reduce Tollens’ reagent), full acetals and ketals have no acidic OH proton and resist alkaline hydrolysis.',
      },
      {
        id: 'c2-t24-b2',
        kicker: 'Idea 2 · Rate Rules & Cyclic Diol Entropic Advantage',
        heading: 'Less crowded carbonyls react faster, and ethylene glycol beats two free alcohols',
        body: 'Just like simple addition, smaller carbonyls react much faster: HCHO > CH₃CHO > (CH₃)₃C—CHO and aldehydes always beat ketones (CH₃CHO > acetone). Replacing two bulky alcohols such as isopropanol with one bifunctional 1,2-diol like ethylene glycol makes step 2 intramolecular, creating a stable 5-membered 1,3-dioxolane far more rapidly.',
        visual: {
          kind: 'compare',
          leftTitle: 'HO—CH₂—CH₂—OH / H⁺',
          leftFormula: 'Intramolecular 5-ring closure',
          leftOutcome: 'Much faster (entropically favored)',
          leftTone: 'sage',
          rightTitle: '2 (CH₃)₂CH—OH / H⁺',
          rightFormula: 'Two separate bulky molecules',
          rightOutcome: 'Much slower (steric + entropy loss)',
          rightTone: 'crimson',
        },
        keyPoint:
          'Remember PTSA (p-toluenesulfonic acid, TsOH) acts as a dry organic acid catalyst that dissolves in nonpolar solvents while driving water removal.',
      },
      {
        id: 'c2-t24-b3',
        kicker: 'Idea 3 · Catechol, Pentaerythritol & Glycerol Ring Counting',
        heading: '1,2-Diols give 5-rings, 1,3-diols give 6-rings, and triols give mixed constitutional isomers',
        body: 'A 1,2-diol such as catechol produces a 5-membered 1,3-dioxolane, whereas a 1,3-diol such as neopentyl glycol closes a 6-membered 1,3-dioxane, and pentaerythritol C(CH₂OH)₄ builds a bis-spiro[5.5]diacetal. With glycerol (a 1,2,3-triol) and CH₃CHO, cyclization at the 1,2-OH pair creates a 5-ring with 2 chiral centers (4 isomers), while 1,3-OH cyclization creates a symmetric 6-ring with 2 geometrical (cis/trans) isomers.',
        visual: {
          kind: 'compare',
          leftTitle: 'Glycerol 1,2-Path (5-Ring)',
          leftFormula: '4-(CH₂OH)-2-Me-1,3-dioxolane',
          leftOutcome: '2 asymmetric carbons → 4 stereoisomers',
          leftTone: 'horizon',
          rightTitle: 'Glycerol 1,3-Path (6-Ring)',
          rightFormula: '5-OH-2-Me-1,3-dioxane',
          rightOutcome: 'Symmetry plane → 2 cis/trans isomers',
          rightTone: 'sunset',
        },
        keyPoint:
          'Count ring size straight from alcohol spacing: vicinal 1,2-diols build 5-membered dioxolanes; 1,3-diols build 6-membered dioxanes.',
      },
    ],
    ruleSummary:
      'Excess alcohol + dry acid turns aldehydes/ketones into base-stable acetals/ketals; steric crowding slows the reaction while ethylene glycol accelerates it intramolecularly. Check 1,2- (5-ring) vs 1,3- (6-ring) spacing and glycerol symmetry carefully.',
  },

  'teach-c2-2-5': {
    id: 'teach-c2-2-5',
    eyebrow: 'Concept · Lesson 2.5',
    title: 'Chemoselective Protection & Sugar Ring Cyclization',
    lead: 'Ethylene glycol selectively masks the more electrophilic carbonyl (or leaves esters untouched), while aldoses and ketoses self-cyclize into hemiacetals.',
    beats: [
      {
        id: 'c2-t25-b1',
        kicker: 'Idea 1 · Protecting Aldehyde Over Ketone',
        heading: 'One equivalent of ethylene glycol selectively shields the faster-reacting aldehyde',
        body: 'When both an aldehyde (—CHO) and a ketone sit in the same molecule, the aldehyde captures ethylene glycol / TsOH much faster to form a cyclic 1,3-dioxolane. The exposed ketone can now react selectively with CH₃MgBr or Wolff–Kishner reduction before aqueous H₃O⁺ hydrolyzes the acetal back to —CHO.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Keto-Aldehyde',
          leftFormula: '3-Oxocyclohexane—CHO',
          leftSub: '—CHO is far more reactive',
          arrowTop: '1. (CH₂OH)₂ / H⁺',
          arrowBottom: '2. RMgBr / WKR → 3. H₃O⁺',
          rightLabel: 'Selectively Modified',
          rightFormula: '3-OH-3-Me—CHO  (or —CHO intact)',
          rightSub: 'Ketone reacted while —CHO slept',
          accentTone: 'sage',
        },
        keyPoint:
          'Acetals are completely inert to Grignard reagents (CH₃MgBr), LiAlH₄, and strong Wolff–Kishner base (N₂H₄ / NaOH, Δ)—making them ideal temporary masks.',
      },
      {
        id: 'c2-t25-b2',
        kicker: 'Idea 2 · Reversing Chemoselectivity via Oxidation Mask',
        heading: 'Protect a ketone over an ester directly—or oxidize an aldehyde first to protect it',
        body: 'Between a ketone and an ester (—COOR), ethylene glycol cleanly protects the more reactive ketone so you can add CH₃MgBr or LiAlH₄ exclusively at the ester. To modify —CHO into —C(OH)Me₂ while keeping a ketone intact, oxidize —CHO selectively with Tollens’ reagent (Ag(NH₃)₂⁺ → —COOH), esterify (ROH/H⁺), protect the ketone, react with CH₃MgBr, and deprotect.',
        visual: {
          kind: 'compare',
          leftTitle: 'Ketone + Ester (Direct Mask)',
          leftFormula: 'Keto-Ester + (CH₂OH)₂/H⁺',
          leftOutcome: 'Ketone protected → MeMgBr or LAH hits Ester',
          leftTone: 'sage',
          rightTitle: 'Ketone + Aldehyde (Modify —CHO)',
          rightFormula: 'Tollens → ROH/H⁺ → Protect → RMgBr',
          rightOutcome: 'Turns —CHO into ester before masking ketone!',
          rightTone: 'horizon',
        },
        keyPoint:
          'Whenever you want the LESS reactive group protected or the MORE reactive aldehyde modified while a ketone stays free, convert —CHO into —COOR via Tollens + esterification first.',
      },
      {
        id: 'c2-t25-b3',
        kicker: 'Idea 3 · Intramolecular Sugar Ring Closure',
        heading: 'Acid triggers internal C5—OH attack to lock hexoses and pentoses as cyclic hemiacetals',
        body: 'In acid, linear monosaccharides fold so an internal —OH group attacks the C1 aldehyde (aldoses) or C2 ketone (ketoses), forming unstrained 6-membered pyranoses or 5-membered furanoses. D-Glucose and D-galactose cyclize primarily into pyranose hemiacetals, while D-fructose and D-ribose cyclize into 5-membered furanose rings with a new anomeric stereocenter (*).',
        visual: {
          kind: 'ladder',
          caption: 'Dominant Cyclic Sugar Ring Sizes',
          rungs: [
            { label: 'D-Glucose & D-Galactose + H⁺', detail: '6-membered pyranose hemiacetal (C5—OH → C1)', highlight: true },
            { label: 'D-Fructose + H⁺', detail: '5-membered furanose hemiketal (C5—OH → C2)' },
            { label: 'D-Ribose + H⁺', detail: '5-membered furanose hemiacetal (C4—OH → C1)' },
          ],
        },
        keyPoint:
          'Spot the anomeric carbon (*): in glucose/galactose/ribose it bears both —OR (ring O) and —OH plus H (hemiacetal); in fructose C2 bears both —OR and —OH plus CH₂OH (hemiketal).',
      },
    ],
    ruleSummary:
      'Use ethylene glycol/PTSA to shield the more reactive carbonyl against Grignards, LiAlH₄, or Wolff–Kishner base; to touch an aldehyde over a ketone, oxidize it via Tollens + esterification first. Sugars close intramolecularly into 5-membered furanoses (fructose, ribose) and 6-membered pyranoses (glucose, galactose).',
  },

  'teach-c2-2-6': {
    id: 'teach-c2-2-6',
    eyebrow: 'Concept · Lesson 2.6',
    title: 'Carbonyl Hydration (H₂O), Thioacetal Umpolung & Mozingo',
    lead: 'Electron-withdrawing groups, angle-strain relief, and intramolecular H-bonds trap water as isolable gem-diols—while dithiols invert carbonyl polarity or strip C=O to CH₂.',
    beats: [
      {
        id: 'c2-t26-b1',
        kicker: 'Idea 1 · Hydration Equilibrium (Gem-Diol Stability)',
        heading: 'Angle-strain relief, −I groups, and H-bonding pull H₂O addition completely forward',
        body: 'Plain aldehydes and ketones keep small gem-diol fractions in water (HCHO > CH₃CHO > acetone), because two —OH groups on one carbon normally dehydrate. However, three exceptions hydrate almost quantitatively: cyclopropanone relieves severe sp² angle strain (60° vs 120° → 109.5°), chloral (Cl₃C—CHO) pairs strong −I with twin O—H···Cl H-bonds, and ninhydrin hydrates at its central C2 flanked by two −I carbonyls and two H-bonds.',
        visual: {
          kind: 'ladder',
          caption: 'Famous Quantitatively Hydrated Carbonyls',
          rungs: [
            { label: 'Cyclopropanone → Cyclopropane-1,1-diol', detail: 'sp² → sp³ relieves small-ring angle strain', highlight: true },
            { label: 'Chloral (Cl₃C—CHO) → Chloral Hydrate', detail: '−I Cl₃C dipole + two O—H···Cl H-bonds' },
            { label: 'Indane-1,2,3-trione → Ninhydrin (C2 hydrate)', detail: 'Adjacent C=O repulsion gone + 2 H-bonds' },
          ],
        },
        keyPoint:
          'In indane-1,2,3-trione (P, Q, R), water ALWAYS attacks the central C2 carbonyl (Q)—the only one sandwiched between two electron-withdrawing C=O neighbors.',
      },
      {
        id: 'c2-t26-b2',
        kicker: 'Idea 2 · Thioacetal Umpolung (Acyl Anion Equivalent)',
        heading: 'Deprotonating a dithioacetal flips the former electrophilic carbon into a carbanion',
        body: 'Aldehydes react with ethane-1,2-dithiol (HS—CH₂—CH₂—SH / dry HCl) to form a 5-membered cyclic thioacetal whose C—H proton is stabilized by empty sulfur 3d/σ* orbitals. Treating with strong base (NaNH₂ or n-BuLi) removes that proton to create a nucleophilic acyl anion equivalent—which alkylates with CH₃—I and unmasks back to a ketone using thiophilic HgCl₂ / H₂O.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aldehyde Thioacetal',
          leftFormula: 'R—CH(—S—CH₂—)₂',
          leftSub: 'Acidic C—H between two S atoms',
          arrowTop: '1. BuLi / NaNH₂, 2. CH₃I',
          arrowBottom: '3. HgCl₂ / H₂O unmask',
          rightLabel: 'Methyl Ketone (Umpolung)',
          rightFormula: 'R—CO—CH₃',
          rightSub: 'Electrophilic C acted as nucleophile!',
          accentTone: 'horizon',
        },
        keyPoint:
          'Notice how repeating deprotonation + CH₃I twice on formaldehyde thioacetal turns HCHO sequentially into CH₃CHO thioacetal and then acetone!',
      },
      {
        id: 'c2-t26-b3',
        kicker: 'Idea 3 · Mozingo Deoxygenation (H₂ / Raney Ni)',
        heading: 'Cyclic thioketals suffer complete C—S hydrogenolysis to alkanes under neutral conditions',
        body: 'When a cyclic thioacetal or thioketal is treated with H₂ / Raney Ni (Mozingo reduction), both C—S bonds cleave cleanly to yield the methylene alkane (—CH₂—). Because Mozingo requires neither concentrated HCl/Zn(Hg) (Clemmensen) nor hot KOH (Wolff–Kishner), it smoothly converts cyclohexanone → cyclohexane, acetophenone → ethylbenzene, and benzophenone → diphenylmethane.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Aromatic / Cyclic Ketone',
          leftFormula: 'Ph—CO—CH₃',
          leftSub: '1. (CH₂SH)₂ / dry HCl → Thioketal',
          arrowTop: 'H₂ / Raney Ni',
          arrowBottom: 'Mozingo (neutral)',
          rightLabel: 'Deoxygenated Alkane',
          rightFormula: 'Ph—CH₂—CH₃',
          rightSub: 'Gentle neutral reduction to —CH₂—',
          accentTone: 'sage',
        },
        keyPoint:
          'Memorize the reagent dichotomy for thioacetals: H₂ / Raney Ni strips sulfur off completely (→ CH₂), whereas HgCl₂ / H₂O hydrolyzes it back to C=O!',
      },
    ],
    ruleSummary:
      'Carbonyl hydration peaks for HCHO, cyclopropanone (strain relief), chloral (−I + H-bonds), and central C2 of indane-1,2,3-trione (ninhydrin). Cyclic thioacetals enable acyl-anion alkylation (BuLi + RX → HgCl₂/H₂O → ketone) or neutral Mozingo deoxygenation (H₂ / Raney Ni → alkane).',
  },
};

export const C2_U2_WORKED_EXAMPLES: Readonly<
  Record<string, LessonWorkedExample>
> = {
  'we-c2-2-1': {
    id: 'we-c2-2-1',
    eyebrow: 'Guided Example · Lesson 2.1',
    title: 'Ranking Four Carbonyls Inside Substituted Phthalic Anhydrides',
    problemStatement:
      'Compare the nucleophilic addition reactivity of the four anhydride carbonyl carbons P (para to NO₂), Q (meta to NO₂), R (para to CH₃), and S (meta to CH₃) across 5-nitrophthalic and 5-methylphthalic anhydride.',
    substrateFormula: '5-NO₂ vs 5-Me Phthalic Anhydride',
    reagentAbove: 'Nu⁻ attack',
    reagentBelow: 'Compare δ⁺ at P, Q, R, S',
    productFormula: 'P > Q > S > R',
    productName: 'Reactivity order: P > Q > S > R',
    interactiveCheck: {
      prompt: 'Inside 5-nitrophthalic anhydride alone, why is carbonyl P more reactive than Q?',
      choices: [
        'NO₂ exerts −R + −I on para-carbonyl P, but only weaker −I on meta-carbonyl Q',
        'NO₂ donates by +R into Q, blocking nucleophilic approach',
        'P has an aldehyde proton while Q is an ester carbon',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! P sits para to —NO₂ (experiencing strong −R resonance withdrawal on top of −I), while Q sits meta to —NO₂ (experiencing only inductive −I withdrawal).',
      wrongFeedback:
        'Check ring positions: the substituent at C5 is para to the top carbonyl and meta to the bottom carbonyl—so only the para carbonyl feels resonance (±R / +H).',
    },
    steps: [
      {
        label: 'Compare the two rings first (−EWG ring vs +EDG ring)',
        detail:
          '5-Nitrophthalic anhydride carries an electron-withdrawing —NO₂ group that raises δ⁺ at both P and Q, beating both R and S in the methyl-substituted ring.',
        formulaNote: 'Ring comparison: {P, Q}  >  {S, R}',
      },
      {
        label: 'Rank P vs Q inside the nitro ring',
        detail:
          'The top carbonyl P is para to —NO₂ (−R + −I), giving maximum δ⁺, while the bottom carbonyl Q is meta to —NO₂ (−I only). Thus P > Q.',
        formulaNote: 'Nitro ring: P (−R, −I)  >  Q (−I only)',
      },
      {
        label: 'Rank R vs S inside the methyl ring',
        detail:
          'The top carbonyl R is para to —CH₃ (+H hyperconjugation + +I, reducing δ⁺ most), whereas bottom carbonyl S is meta to —CH₃ (+I only). So S retains higher δ⁺ than R.',
        formulaNote: 'Overall order: P > Q > S > R',
      },
    ],
    ruleSummary:
      'Para substituents govern carbonyl reactivity via resonance (±R/+H), while meta substituents act solely via induction (±I): always split EWG rings from EDG rings first, then order within each ring.',
  },

  'we-c2-2-2': {
    id: 'we-c2-2-2',
    eyebrow: 'Guided Example · Lesson 2.2',
    title: 'Separating an Aldehyde–Ketone Mixture with Aqueous NaHSO₃',
    problemStatement:
      'An equimolar mixture of formaldehyde (Q) and pentan-3-one (P) is shaken with saturated aqueous NaHSO₃ and filtered. Identify the filtrate species, the crystal adduct R, and how Q can be recovered cleanly.',
    substrateFormula: 'HCHO (Q)  +  Et₂C=O (P)',
    reagentAbove: 'aq. NaHSO₃',
    reagentBelow: 'Filter crystals vs filtrate',
    productFormula: 'Filtrate = Et₂C=O (P) · Crystals R = HOCH₂SO₃Na',
    productName: 'R = CH₂(OH)(SO₃Na); Filtrate = Pentan-3-one',
    interactiveCheck: {
      prompt: 'Which component precipitates out as white crystalline R upon adding aq. NaHSO₃?',
      choices: [
        'Pentan-3-one (P), because two ethyl groups make it less water-soluble',
        'Formaldehyde (Q), forming crystalline HO—CH₂—SO₃Na while Et₂C=O fails to add',
        'Both crystallize equally and cannot be separated by NaHSO₃',
      ],
      correctIndex: 1,
      correctFeedback:
        'Spot on! Unhindered formaldehyde immediately forms white crystalline HO—CH₂—SO₃Na (R), while bulky pentan-3-one (P) refuses to react and passes into the filtrate.',
      wrongFeedback:
        'HSO₃⁻ is a bulky nucleophile—only aldehydes, methyl ketones, and cyclohexanone react cleanly; diethyl ketone (pentan-3-one) is too hindered.',
    },
    steps: [
      {
        label: 'Apply the NaHSO₃ steric filter to Q and P',
        detail:
          'Formaldehyde (Q) has zero alkyl hindrance and rapidly accepts the sulfur lone pair of HSO₃⁻; pentan-3-one (P) is flanked by two ethyl groups and stays unreactive.',
        formulaNote: 'Q reacts → Crystals R · P stays unreacted → Filtrate',
      },
      {
        label: 'Write the exact crystal structure of R',
        detail:
          'Internal proton transfer moves H⁺ from —SO₃H to —O⁻Na⁺, precipitating white crystalline sodium hydroxymethanesulfonate: CH₂(OH)(SO₃Na).',
        formulaNote: 'R = HO—CH₂—SO₃Na (bonded through S)',
      },
      {
        label: 'Regenerate pure formaldehyde from isolated R',
        detail:
          'Warming the washed crystals R with dilute acid (H⁺) or aqueous alkali (OH⁻) reverses bisulphite addition to release purified Q.',
        formulaNote: 'R + H₃O⁺ or OH⁻/H₂O → HCHO (Q)',
      },
    ],
    ruleSummary:
      'Use aq. NaHSO₃ to separate aldehydes and methyl ketones (precipitating as R—CH(OH)SO₃Na crystals) from hindered ketones such as pentan-3-one, then regenerate with H⁺ or OH⁻.',
  },

  'we-c2-2-3': {
    id: 'we-c2-2-3',
    eyebrow: 'Guided Example · Lesson 2.3',
    title: 'One-Carbon Ring Expansion via Cyanohydrin (Tiffeneau–Demjanov)',
    problemStatement:
      'Cyclohexanone is treated sequentially with (1) HCN / NaCN, (2) LiAlH₄, and (3) NaNO₂ / HCl. Trace every intermediate to identify the final ring product.',
    substrateFormula: 'Cyclohexanone (6-ring)',
    reagentAbove: '1. HCN/NaCN · 2. LiAlH₄',
    reagentBelow: '3. NaNO₂ / HCl',
    productFormula: 'Cycloheptanone (7-ring)',
    productName: 'Cycloheptanone',
    interactiveCheck: {
      prompt: 'After step (2) LiAlH₄ completes, what functional groups sit on the ring carbon?',
      choices: [
        'One —OH and one —CH₂NH₂ (β-amino alcohol ready for diazotization)',
        'One —COOH and one —NH₂',
        'Two geminal —CH₂OH groups',
      ],
      correctIndex: 0,
      correctFeedback:
        'Correct! HCN adds —OH and —CN at C1, and LiAlH₄ reduces —CN to —CH₂NH₂ while leaving —OH intact—setting up the classic Tiffeneau–Demjanov pinacol-like shift.',
      wrongFeedback:
        'Look at each reagent individually: HCN/NaCN makes the cyanohydrin (—OH, —CN), and LiAlH₄ reduces —CN by adding two H₂ equivalents to —CH₂NH₂.',
    },
    steps: [
      {
        label: 'Step 1: Cyanohydrin formation at C1',
        detail:
          'Trace NaCN supplies CN⁻ to attack cyclohexanone, giving 1-hydroxycyclohexanecarbonitrile.',
        formulaNote: 'Cyclohexanone + HCN/NaCN → 1-(OH)-1-(CN)-cyclohexane',
      },
      {
        label: 'Step 2: LiAlH₄ nitrile reduction',
        detail:
          'LiAlH₄ reduces the —CN group smoothly to a primary amine —CH₂NH₂, generating a β-amino alcohol.',
        formulaNote: '1-(OH)-1-(CH₂NH₂)-cyclohexane',
      },
      {
        label: 'Step 3: Diazotization & 1,2-ring shift',
        detail:
          'NaNO₂/HCl turns —CH₂NH₂ into unstable —CH₂N₂⁺, which loses N₂↑ as the adjacent ring C—C bond migrates with push from the —OH lone pair to give cycloheptanone.',
        formulaNote: '6-ring ketone → 7-ring Cycloheptanone',
      },
    ],
    ruleSummary:
      'Cyclic ketone + (1) HCN/NaCN, (2) LiAlH₄, (3) NaNO₂/HCl executes a Tiffeneau–Demjanov ring expansion by +1 carbon (6-ring → 7-ring).',
  },

  'we-c2-2-4': {
    id: 'we-c2-2-4',
    eyebrow: 'Guided Example · Lesson 2.4',
    title: 'Counting Glycerol + Acetaldehyde Cyclic Acetal Isomers',
    problemStatement:
      'Glycerol (propane-1,2,3-triol) is warmed with acetaldehyde (CH₃—CHO) and catalytic H⁺. How many constitutional rings and total stereoisomers form?',
    substrateFormula: 'Glycerol + CH₃—CHO',
    reagentAbove: 'Catalytic H⁺',
    reagentBelow: '1,2- vs 1,3-cyclization',
    productFormula: '5-Ring (4 stereoisomers) + 6-Ring (2 GI)',
    productName: 'Total 6 stereoisomers (4 + 2)',
    interactiveCheck: {
      prompt: 'Why does the 6-membered cyclic acetal yield ONLY 2 stereoisomers while the 5-membered ring gives 4?',
      choices: [
        'The 6-ring has an internal plane of symmetry bisecting C2 and C5, leaving only cis/trans diastereomers',
        'The 6-ring cannot form an acetal with an aldehyde',
        'Glycerol loses one —CH₂OH group during 6-ring closure',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly right! Bridging the 1,3-hydroxyls places —OH at C5 and —Me at C2 on a mirror plane bisecting the ring—so C2 and C5 are pseudoasymmetric (cis + trans only, achiral).',
      wrongFeedback:
        'Draw the 1,3-dioxane ring: the two halves between C2 and C5 are identical (—O—CH₂—CH—), giving a mirror plane so only cis and trans geometrical isomers exist.',
    },
    steps: [
      {
        label: 'Trace the 1,2-diol path (5-membered 1,3-dioxolane)',
        detail:
          'Condensing C1—OH and C2—OH with CH₃—CHO produces a 5-membered ring bearing —CH₃ at C2 and —CH₂OH at C4. Both C2 and C4 are genuine stereocenters with no symmetry plane.',
        formulaNote: '5-Ring count: 2² = 4 stereoisomers (2 enantiomeric pairs)',
      },
      {
        label: 'Trace the 1,3-diol path (6-membered 1,3-dioxane)',
        detail:
          'Condensing the two terminal C1—OH and C3—OH groups forms a symmetric 6-membered ring bearing —CH₃ at C2 and —OH at C5. The C2–C5 plane is a mirror plane.',
        formulaNote: '6-Ring count: 2 geometrical isomers (cis + trans, both achiral)',
      },
      {
        label: 'Sum total stereoisomers',
        detail:
          'Combining both constitutional cyclic acetals gives 4 (from 5-ring) + 2 (from 6-ring) = 6 stereoisomeric products overall.',
        formulaNote: 'Total: 4 + 2 = 6 stereoisomers',
      },
    ],
    ruleSummary:
      'Glycerol + CH₃CHO/H⁺ splits into a chiral 5-membered dioxolane (4 stereoisomers) and a symmetric 6-membered dioxane (2 cis/trans isomers) for 6 stereoisomers total.',
  },

  'we-c2-2-5': {
    id: 'we-c2-2-5',
    eyebrow: 'Guided Example · Lesson 2.5',
    title: 'Modifying —CHO Into a Tertiary Alcohol Without Touching a Ketone',
    problemStatement:
      'How can 4-oxocyclohexanecarbaldehyde (a ketone + aldehyde on the same ring) be converted into 4-(2-hydroxypropan-2-yl)cyclohexan-1-one, keeping the ring ketone intact?',
    substrateFormula: '4-Oxocyclohexane—CHO',
    reagentAbove: 'Selective multi-step',
    reagentBelow: 'Need ketone preserved',
    productFormula: '4-[C(OH)Me₂]—cyclohexan-1-one',
    productName: 'Aldehyde converted, ketone intact',
    interactiveCheck: {
      prompt: 'If you added ethylene glycol directly first, which group would be protected—and why is that backwards here?',
      choices: [
        'It protects —CHO cleanly, leaving the ketone exposed to CH₃MgBr (opposite of what we want!)',
        'It protects the ketone immediately and oxidizes the aldehyde',
        'It turns both carbonyls directly into carboxylic acids',
      ],
      correctIndex: 0,
      correctFeedback:
        'Right! Direct ethylene glycol shields the more reactive —CHO, which leaves the ketone vulnerable to CH₃MgBr. So we first oxidize —CHO into an ester via Tollens + ROH/H⁺!',
      wrongFeedback:
        'Remember reactivity: —CHO is MORE reactive than ketone C=O toward ethylene glycol AND CH₃MgBr. To protect the ketone instead, first disguise —CHO as an unreactive ester!',
    },
    steps: [
      {
        label: 'Steps 1 & 2: Oxidize and esterify the aldehyde selectively',
        detail:
          'Mild Tollens’ reagent (Ag(NH₃)₂⁺) oxidizes only —CHO to —COOH without harming the ketone; esterification (ROH / H⁺) turns it into —COOR.',
        formulaNote: '—CHO → —COOH → —COOR  (ketone C=O untouched)',
      },
      {
        label: 'Step 3: Protect the now-more-reactive ketone',
        detail:
          'Ethylene glycol / H⁺ reacts preferentially with the ketone over the less electrophilic ester, masking C1=O as a base-stable cyclic ketal.',
        formulaNote: 'C1 ketal + C4 —COOR',
      },
      {
        label: 'Steps 4 & 5: Add CH₃MgBr to the ester and deprotect',
        detail:
          'Excess CH₃MgBr converts —COOR to —C(OH)Me₂, and H₃O⁺ hydrolyzes the C1 ketal back to the ketone.',
        formulaNote: 'Final: 4-(2-hydroxypropan-2-yl)cyclohexan-1-one',
      },
    ],
    ruleSummary:
      'When a synthesis asks you to transform an aldehyde while leaving a ketone unchanged, use Tollens’ oxidation + esterification (ROH/H⁺) so ethylene glycol can protect the ketone afterward.',
  },

  'we-c2-2-6': {
    id: 'we-c2-2-6',
    eyebrow: 'Guided Example · Lesson 2.6',
    title: 'Umpolung Chain-Building from Formaldehyde via Cyclic Thioacetal',
    problemStatement:
      'Formaldehyde (HCHO) undergoes (1) (CH₂SH)₂/dry HCl, (2) NaNH₂, (3) CH₃I, and then repeats (2) NaNH₂, (3) CH₃I, followed by (4) HgCl₂ / H₂O. Identify the final product.',
    substrateFormula: 'HCHO',
    reagentAbove: 'Thioacetal + 2× (BuLi / CH₃I)',
    reagentBelow: 'Then HgCl₂ / H₂O',
    productFormula: 'CH₃—CO—CH₃ (Acetone)',
    productName: 'Acetone (Propanone)',
    interactiveCheck: {
      prompt: 'After the first cycle (thioacetal formation, base, CH₃I) WITHOUT HgCl₂ hydrolysis, what is present?',
      choices: [
        'Propan-2-ol',
        'A monosubstituted methyl-dithiolane still carrying one acidic C—H proton',
        'Ethane gas from Mozingo reduction',
      ],
      correctIndex: 1,
      correctFeedback:
        'Exactly! Formaldehyde has TWO carbonyl hydrogens. Replacing the first H with —CH₃ leaves one remaining acidic proton between the two sulfurs for the second alkylation!',
      wrongFeedback:
        'Each cycle of (NaNH₂ or BuLi, then CH₃I) replaces ONE hydrogen attached to the dithioacetal carbon with a methyl group before HgCl₂/H₂O restores C=O.',
    },
    steps: [
      {
        label: 'Step 1: Lock HCHO as 1,3-dithiolane',
        detail:
          'Dry HCl catalyzes condensation with ethane-1,2-dithiol to yield CH₂(—S—CH₂—CH₂—S—), bearing two acidic CH₂ protons.',
        formulaNote: 'HCHO → H₂C(—S—CH₂—)₂',
      },
      {
        label: 'Cycle 1 & Cycle 2: Sequential bis-methylation',
        detail:
          'First NaNH₂ + CH₃I swaps one H for CH₃; second NaNH₂ + CH₃I swaps the remaining H for a second CH₃, producing 2,2-dimethyl-1,3-dithiolane.',
        formulaNote: 'CH₂(S₂) → Me—CH(S₂) → Me₂C(S₂)',
      },
      {
        label: 'Step 4: Thiophilic HgCl₂ / H₂O hydrolysis',
        detail:
          'Mercury(II) coordinates strongly to sulfur, driving rapid hydrolysis of the cyclic thioketal back to acetone (CH₃—CO—CH₃).',
        formulaNote: 'Me₂C(S₂) + HgCl₂/H₂O → Acetone',
      },
    ],
    ruleSummary:
      'Umpolung flips a carbonyl carbon from electrophile into nucleophile: one alkylation on RCHO thioacetal gives R—CO—R′, while two sequential alkylations on HCHO give symmetric or unsymmetric ketones.',
  },
};
