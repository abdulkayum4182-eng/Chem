import type { TeachLessonData } from './teachLessonsData';
import type { LessonWorkedExample } from './workedExamplesLessons';

/**
 * Chapter 2 · Unit 3: Nitrogen Derivatives & Enamines (Q119–Q143)
 * 4 progressive concept lessons and 4 interactive guided examples covering:
 *  - Lesson 3.1: NH₂—Z Additions, Semicarbazide & Oxime Isomers (Q119–Q121)
 *  - Lesson 3.2: Paal–Knorr Heterocycles & Aromatic Cyclizations (Q122–Q130, Q137)
 *  - Lesson 3.3: Enamines, Stork Alkylation, Strecker & Amino Acids (Q131–Q136, Q138)
 *  - Lesson 3.4: Phenylhydrazones, Osazone Formation & Epimer Convergence (Q139–Q143)
 */

export const C2_U3_TEACH_LESSONS: Readonly<Record<string, TeachLessonData>> = {
  'teach-c2-3-1': {
    id: 'teach-c2-3-1',
    eyebrow: 'Concept · Lesson 3.1',
    title: 'NH₂—Z Additions, Semicarbazide & Oxime Isomers',
    lead: 'Ammonia derivatives NH₂—Z convert aldehydes and ketones into crystalline C=N—Z derivatives via acid-catalyzed nucleophilic addition followed by dehydration.',
    beats: [
      {
        id: 'c2-t31-b1',
        kicker: 'Idea 1 · The Optimal pH 4.5–6.0 Goldilocks Zone',
        heading: 'Acid activates C=O and protonates —OH, but excess H⁺ kills the amine nucleophile',
        body: 'Neutral NH₂—Z attacks C=O to form a tetrahedral carbinolamine (hemiaminal) intermediate, after which acid protonates —OH to —OH₂⁺ so nitrogen’s lone pair expels water to forge the C=N—Z bond. If the medium is too basic (pH > 7), dehydration stalls; if the medium is too acidic (pH < 3), NH₂—Z itself is protonated into unreactive ⁺NH₃—Z.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Carbonyl + NH₂—Z',
          leftFormula: 'R—CHO  +  NH₂—Z',
          leftSub: 'Optimal buffer: pH 4.5–6.0',
          arrowTop: 'Step 1: Add → Carbinolamine',
          arrowBottom: 'Step 2: −H₂O (RDS near neutral)',
          rightLabel: 'Imine / Derivative',
          rightFormula: 'R—CH=N—Z  +  H₂O',
          rightSub: 'Hydrolyzable back with aq. H₃O⁺',
          accentTone: 'horizon',
        },
        keyPoint:
          'Reaction rate peaks near pH 4.5–6.0—just enough acid to convert —OH into leaving H₂O without locking the nitrogen lone pair as ⁺NH₃—Z.',
      },
      {
        id: 'c2-t31-b2',
        kicker: 'Idea 2 · The 7 NH₂—Z Reagents, 2,4-DNP & Semicarbazide Lock',
        heading: 'Resonance ties down the amide —NH₂ of semicarbazide, leaving the hydrazine end nucleophilic',
        body: 'Replacing Z in NH₂—Z generates seven landmark families: imines (NH₃), Schiff’s bases (RNH₂), oximes (NH₂OH), hydrazones (NH₂NH₂), phenylhydrazones (PhNHNH₂), 2,4-dinitrophenylhydrazones (2,4-DNP / Brady’s test giving yellow–orange–red precipitates), and semicarbazones. In semicarbazide (H₂N—NH—CO—NH₂), the amide —NH₂ lone pair delocalizes into C=O, so only the distal hydrazinic —NH₂ attacks the carbonyl.',
        visual: {
          kind: 'compare',
          leftTitle: '2,4-DNP (Brady’s Test)',
          leftFormula: '2,4-(NO₂)₂C₆H₃—NH—NH₂',
          leftOutcome: 'Bright yellow/orange/red ppt distinguishes C=O from alcohols & ethers',
          leftTone: 'sage',
          rightTitle: 'Semicarbazide Regioselectivity',
          rightFormula: 'H₂N*—NH—C(=O)—NH₂',
          rightOutcome: 'Distal N* attacks C=O; amide —NH₂ is deactivated by C=O resonance',
          rightTone: 'horizon',
        },
        keyPoint:
          'Never condense semicarbazide through its urea-like —CONH₂ nitrogen—its lone pair is tied up in amide resonance.',
      },
      {
        id: 'c2-t31-b3',
        kicker: 'Idea 3 · Restricted C=N Rotation & Oxime Geometry',
        heading: 'Unsymmetrical aldehydes and ketones form two isolable syn and anti oximes',
        body: 'Because the C=N π bond locks geometry in a plane, any oxime R₁(R₂)C=N—OH where R₁ ≠ R₂ exhibits geometrical isomerism. The OH group and nitrogen lone pair occupy opposite vertices at ~120°, yielding two diastereomeric isomers (syn vs anti, or E vs Z) with distinct melting points and Beckmann rearrangement behavior.',
        visual: {
          kind: 'ladder',
          caption: 'Geometrical Isomer Checklist for C=N—Z',
          rungs: [
            { label: '1. Both groups on C identical (e.g., acetone oxime)', detail: 'Zero geometrical isomers (R₁ = R₂)' },
            { label: '2. Aldoximes R—CH=N—OH (R ≠ H)', detail: '2 isomers: syn (H & OH same side) + anti (opposite)', highlight: true },
            { label: '3. Unsymmetrical ketoximes R₁(R₂)C=N—OH', detail: '2 isomers: e.g., butan-2-one oxime (syn-Et / anti-Me)', highlight: true },
          ],
        },
        keyPoint:
          'Check R₁ ≠ R₂ on the carbonyl carbon—butan-2-one oxime gives exactly 2 geometrical isomers because ethyl ≠ methyl.',
      },
    ],
    ruleSummary:
      'NH₂—Z addition–elimination peaks at pH 4.5–6.0. Semicarbazide attacks strictly via its distal hydrazinic —NH₂ (never the resonance-stabilized amide —NH₂), 2,4-DNP precipitates carbonyls, and R₁ ≠ R₂ yields two syn/anti geometrical isomers.',
  },

  'teach-c2-3-2': {
    id: 'teach-c2-3-2',
    eyebrow: 'Concept · Lesson 3.2',
    title: 'Paal–Knorr Heterocycles & Aromatic Cyclizations',
    lead: '1,4-Dicarbonyls snap shut with nitrogen, oxygen, or sulfur reagents to forge aromatic 5-membered pyrroles, furans, and thiophenes—driven by aromatic stabilization.',
    beats: [
      {
        id: 'c2-t32-b1',
        kicker: 'Idea 1 · Paal–Knorr 1,4-Dicarbonyl Triad',
        heading: 'Hexane-2,5-dione cyclizes into 2,5-dimethylpyrrole, furan, or thiophene',
        body: 'Any 1,4-diketone or 1,4-dialdehyde holds two electrophilic carbonyls spaced just four carbons apart. Heating with NH₃ or (NH₄)₂CO₃ (or a 1° amine RNH₂) builds a 1H-pyrrole (or N-substituted pyrrole); dehydrating with conc. H₂SO₄ or P₂O₅ closes a furan via the enol oxygen; heating with H₂S / P₄S₁₀ furnishes a thiophene.',
        visual: {
          kind: 'reaction',
          leftLabel: '1,4-Diketone (P)',
          leftFormula: 'CH₃—CO—CH₂—CH₂—CO—CH₃',
          leftSub: 'Carbonyls at C1 & C4',
          arrowTop: '(NH₄)₂CO₃, Δ  |  H₂SO₄/P₂O₅  |  H₂S',
          arrowBottom: '−2 H₂O aromatization',
          rightLabel: '5-Ring Heteroaromatic',
          rightFormula: '2,5-Me₂-Pyrrole / Furan / Thiophene',
          rightSub: '6π Hückel aromatic ring',
          accentTone: 'sage',
        },
        keyPoint:
          'Count the spacer between C=O carbons: 1,4-dicarbonyls (4 carbons + 1 heteroatom) close five-membered aromatic rings cleanly.',
      },
      {
        id: 'c2-t32-b2',
        kicker: 'Idea 2 · Hydrazine Ring Closures (1,3 vs 1,4 Dicarbonyls)',
        heading: 'Both nitrogens of NH₂—NH₂ enter the ring to build pyrazoles or phthalazines',
        body: 'Because hydrazine (H₂N—NH₂) offers two nucleophilic NH₂ ends, it adds two ring atoms instead of one. Condensing a 1,3-diketone (3 carbons) with NH₂—NH₂ closes a 5-membered 1H-pyrazole (e.g., pentane-2,4-dione → 3,5-dimethylpyrazole), whereas a rigid 1,4-dialdehyde like phthalaldehyde closes a 6-membered bicyclic phthalazine.',
        visual: {
          kind: 'compare',
          leftTitle: '1,3-Diketone + N₂H₄ (3C + 2N)',
          leftFormula: 'MeCO—CH₂—COMe + NH₂—NH₂',
          leftOutcome: '5-membered 3,5-dimethyl-1H-pyrazole',
          leftTone: 'sage',
          rightTitle: 'Phthalaldehyde + N₂H₄ (4C + 2N)',
          rightFormula: 'o-C₆H₄(CHO)₂ + NH₂—NH₂',
          rightOutcome: '6,6-fused aromatic phthalazine',
          rightTone: 'horizon',
        },
        keyPoint:
          'Always sum the carbonyl-chain carbons plus the heteroatoms inserted: 3C + 2N = 5-ring pyrazole; 4C + 2N = 6-ring phthalazine.',
      },
      {
        id: 'c2-t32-b3',
        kicker: 'Idea 3 · Tandem Ozonolysis & Aromatic Benzo-Fused Rings',
        heading: 'Indene cleaves to a 1,5-dialdehyde for isoquinoline; o-aminophenylacetaldehyde closes to indole',
        body: 'Reductive ozonolysis (O₃ / Zn) of indene unzips the cyclopentene C=C into o-(2-oxoethyl)benzaldehyde—a 1,5-dialdehyde that condenses with NH₃ to form 10π isoquinoline. Similarly, acidic intramolecular condensation of 2-(2-aminophenyl)acetaldehyde links —NH₂ and —CHO and loses water to aromatize straight to 1H-indole.',
        visual: {
          kind: 'ladder',
          caption: 'Nitrogen Heterocycle Ring-Size Formula',
          rungs: [
            { label: '1,4-Dicarbonyl + RNH₂ (4C + 1N)', detail: '5-membered Pyrrole (e.g., PhNH₂ + succinaldehyde → N-Ph-pyrrole)', highlight: true },
            { label: '1,5-Dialdehyde + NH₃ (5C + 1N)', detail: '6-membered Pyridine / Isoquinoline (indene O₃ → NH₃)' },
            { label: 'o-Aminophenylacetaldehyde + H⁺', detail: '5-ring fused to benzene → 1H-Indole (10π aromatic)' },
          ],
        },
        keyPoint:
          'Watch the substituent pattern when working backwards from a pyrrole: 2,4-dimethylpyrrole traces back to unsymmetrical 2-methyl-4-oxopentanal, not hexane-2,5-dione.',
      },
    ],
    ruleSummary:
      '1,4-Dicarbonyls form 5-membered pyrroles/furans/thiophenes (Paal–Knorr) or 6-membered phthalazines (with N₂H₄); 1,3-diketones + N₂H₄ form pyrazoles; and o-(CH₂CHO) derivatives close into isoquinoline or indole.',
  },

  'teach-c2-3-3': {
    id: 'teach-c2-3-3',
    eyebrow: 'Concept · Lesson 3.3',
    title: 'Enamines, Stork Alkylation, Strecker & Amino Acids',
    lead: 'Secondary amines convert ketones into nucleophilic enamines for selective mono-α-alkylation, while NH₄Cl/KCN and reductive amination build α-amino acids cleanly.',
    beats: [
      {
        id: 'c2-t33-b1',
        kicker: 'Idea 1 · Enamines & The Methylhydrazine Kinetic Trap',
        heading: 'When nitrogen carries zero remaining protons in the iminium ion, base removes an α-H instead',
        body: 'With a 2° amine (R₂NH) at pH 4.5–6.0, carbinolamine dehydration generates an iminium ion R₂C=N⁺R₂′ that has no N—H proton to lose. Neutralization therefore strips a β/α-CH proton, giving a neutral conjugated enamine (R—CH=CR′—NR₂). With methylhydrazine (Me—NH—NH₂), the +I methyl boosts basicity/nucleophilicity at the internal Me—NH— nitrogen, driving kinetic attack there and subsequent β-elimination to CH₂=CH—N(Me)—NH₂.',
        visual: {
          kind: 'reaction',
          leftLabel: 'α-CH Carbonyl + 2° Amine',
          leftFormula: 'CH₃—CO—Et  +  Me₂NH',
          leftSub: 'pH 4.5–6.0',
          arrowTop: '−H₂O via iminium C=N⁺Me₂',
          arrowBottom: 'Loss of α-CH⁺ (no N—H)',
          rightLabel: 'Enamine Product',
          rightFormula: 'CH₃—C(NMe₂)=CH—CH₃',
          rightSub: 'Alkene conjugated with N lone pair',
          accentTone: 'horizon',
        },
        keyPoint:
          'Primary amines stop at imines (losing N—H); secondary amines lack an N—H on the iminium ion and must eliminate an α-C—H to form an enamine.',
      },
      {
        id: 'c2-t33-b2',
        kicker: 'Idea 2 · Stork Enamine α-Alkylation',
        heading: 'Resonance makes the β-carbon of an enamine nucleophilic toward CH₃—I',
        body: 'Converting cyclohexanone into its pyrrolidine enamine shifts electron density from nitrogen’s lone pair onto the β-carbon (N⁺=C—C⁻). That soft carbon attacks alkyl halides such as CH₃—I cleanly via Sₙ2 to form a stable mono-α-methylated iminium salt—stopping over-alkylation before aqueous acid hydrolysis (H₂O / H⁺) regenerates 2-methylcyclohexanone.',
        visual: {
          kind: 'reaction',
          leftLabel: 'Cyclohexanone Enamine (P)',
          leftFormula: '1-(Cyclohex-1-en-1-yl)pyrrolidine',
          leftSub: 'β-C carries δ⁻ character',
          arrowTop: '(1) CH₃—I  (Sₙ2 at C2)',
          arrowBottom: '(2) H₂O / H⁺ hydrolysis',
          rightLabel: '2-Methylcyclohexanone (Q)',
          rightFormula: 'Mono-α-methylated Ketone',
          rightSub: 'Pyrrolidine catalyst regenerated',
          accentTone: 'sage',
        },
        keyPoint:
          'Stork enamine alkylation delivers clean mono-α-alkylation under mild neutral conditions because the resulting iminium salt cannot easily enolize further.',
      },
      {
        id: 'c2-t33-b3',
        kicker: 'Idea 3 · Strecker & Reductive Amination to α-Amino Acids',
        heading: 'Ammonia + cyanide builds α-aminonitriles; α-keto acids only need NH₃ then H₂ / Ni',
        body: 'In the Strecker synthesis, an aldehyde or ketone reacts with NH₄Cl / KCN (generating NH₃ and HCN/CN⁻ in situ): imine formation followed by CN⁻ attack yields an α-aminonitrile, which acidic hydrolysis (H₃O⁺) converts into an α-amino acid (e.g., CH₃CHO → alanine). Alternatively, α-keto acids (like pyruvic or α-ketoglutaric acid) neutralize 1 eq NH₃ at —COOH and form an imine with a 2nd eq NH₃ before H₂ / Ni reduces C=NH to —CH(NH₂)— (alanine or glutamic acid).',
        visual: {
          kind: 'compare',
          leftTitle: 'Strecker Synthesis (Aldehyde → AA)',
          leftFormula: 'R—CHO + NH₄Cl / KCN → H₃O⁺',
          leftOutcome: 'Adds 1 carbon via α-aminonitrile → R—CH(NH₂)—COOH',
          leftTone: 'sage',
          rightTitle: 'Reductive Amination (α-Keto Acid)',
          rightFormula: 'R—CO—COOH + (1) NH₃ (2 eq) (2) H₂/Ni',
          rightOutcome: 'Preserves carbon count → Alanine / Glutamic acid',
          rightTone: 'horizon',
        },
        keyPoint:
          'Remember stoichiometry on α-keto acids: 2 equivalents of NH₃ are required because the —COOH proton consumes the first equivalent.',
      },
    ],
    ruleSummary:
      'Secondary amines give enamines that perform clean mono-α-alkylation with R—X + H₃O⁺ (Stork). Strecker (NH₄Cl/KCN → H₃O⁺) extends RCHO by 1 carbon to α-amino acids, while α-keto acids undergo reductive amination (2 eq NH₃, H₂/Ni).',
  },

  'teach-c2-3-4': {
    id: 'teach-c2-3-4',
    eyebrow: 'Concept · Lesson 3.4',
    title: 'Phenylhydrazones, Osazone Formation & Epimer Convergence',
    lead: 'Excess phenylhydrazine (3 equivalents) oxidizes the C2 carbinol of α-hydroxy carbonyls and reducing sugars into a crystalline C1,C2-bis(phenylhydrazone) called an osazone.',
    beats: [
      {
        id: 'c2-t34-b1',
        kicker: 'Idea 1 · 1 Equivalent vs 3 Equivalents of PhNHNH₂',
        heading: 'Eq 1 condenses C1; Eq 2 oxidizes C2 —CH(OH)—; Eq 3 traps the new C2 carbonyl',
        body: 'With only 1 equivalent of PhNHNH₂, an α-hydroxy aldehyde like glycolaldehyde (HOCH₂—CHO) reacts strictly at the aldehyde to give a monophenylhydrazone (HOCH₂—CH=N—NHPh). Adding 3 equivalents triggers tautomerization/oxidation at C2: the second equivalent acts as a hydride/electron acceptor (becoming aniline PhNH₂ + NH₃), oxidizing C2 to C=O so the third equivalent builds the bis(phenylhydrazone) osazone.',
        visual: {
          kind: 'compare',
          leftTitle: '1 eq PhNHNH₂ (Monocondensation)',
          leftFormula: 'HOCH₂—CHO + 1 eq PhNHNH₂',
          leftOutcome: 'HOCH₂—CH=N—NHPh (Phenylhydrazone only)',
          leftTone: 'horizon',
          rightTitle: '3 eq PhNHNH₂ (Osazone Cascade)',
          rightFormula: 'HOCH₂—CHO + 3 eq PhNHNH₂',
          rightOutcome: 'PhNH—N=CH—CH=N—NHPh + PhNH₂ + NH₃',
          rightTone: 'sage',
        },
        keyPoint:
          'Count the stoichiometry carefully: 1 eq PhNHNH₂ stops at the C1 phenylhydrazone; 3 eq are required to oxidize C2 and lock in the C1,C2-osazone.',
      },
      {
        id: 'c2-t34-b2',
        kicker: 'Idea 2 · Why Does Osazone Stop at C1 and C2?',
        heading: 'A stable six-membered intramolecular hydrogen-bonded chelate shields C3–C6',
        body: 'Even though D-glucose carries additional —CH(OH)— groups at C3, C4, and C5, osazone formation halts cleanly after modifying C1 and C2. The two hydrazone arms fold into a planar, resonance-stabilized 6-membered intramolecular H-bonded ring (chelate), preventing further tautomerization along C3–C6.',
        visual: {
          kind: 'reaction',
          leftLabel: 'α-Hydroxy / α-Keto Sugar',
          leftFormula: 'C1(=O / CH₂OH) — C2(CHOH / C=O) — C3..C6',
          leftSub: 'C3–C6 stereocenters intact',
          arrowTop: '3 eq PhNHNH₂ (pH 4–6)',
          arrowBottom: '−PhNH₂, −NH₃, −2 H₂O',
          rightLabel: 'C1,C2-Osazone Crystal',
          rightFormula: 'CH=NNHPh — C(=NNHPh) — C3..C6',
          rightSub: '6-ring H-bond lock halts at C2',
          accentTone: 'crimson',
        },
        keyPoint:
          'Only C1 and C2 ever react with excess PhNHNH₂—stereocenters at C3, C4, and C5 remain completely untouched.',
      },
      {
        id: 'c2-t34-b3',
        kicker: 'Idea 3 · The Famous D-Glucose / D-Fructose / D-Mannose Convergence',
        heading: 'Destroying C2 chirality collapses all three reducing sugars onto one identical osazone',
        body: 'D-Glucose and D-Mannose are C2-epimers (identical at C3, C4, C5, C6), while D-Fructose is a C2-ketose that also shares the exact same C3–C6 configuration. When 3 eq PhNHNH₂ converts C1 into CH=NNHPh and sp³ C2 into sp² C=NNHPh, the structural difference at C1–C2 disappears—so D-Glucose, D-Fructose, and D-Mannose all precipitate the exact same yellow crystalline D-glucosazone.',
        visual: {
          kind: 'ladder',
          caption: 'Osazone Identity Check (Need Identical C3–C6)',
          rungs: [
            { label: 'D-Glucose (C2-OH right)', detail: 'C3(OH left), C4(OH right), C5(OH right) → Glucosazone', highlight: true },
            { label: 'D-Mannose (C2-OH left — C2 epimer)', detail: 'Same C3–C6 → Identical Glucosazone (C2 sp² erased)', highlight: true },
            { label: 'D-Fructose (C1 CH₂OH, C2 C=O)', detail: 'Same C3–C6 → Identical Glucosazone via C1 oxidation', highlight: true },
          ],
        },
        keyPoint:
          'Any two aldohexoses (or a matching 2-ketohexose) with identical C3, C4, and C5 configurations give the exact same osazone—whereas D-galactose (differing at C4) gives a different osazone.',
      },
    ],
    ruleSummary:
      '1 eq PhNHNH₂ gives a monohydrazone; 3 eq oxidizes C2 to form a chelate-locked C1,C2-osazone (releasing PhNH₂ + NH₃). D-Glucose, D-Fructose, and D-Mannose share identical C3–C6 and yield the exact same osazone.',
  },
};

export const C2_U3_WORKED_EXAMPLES: Readonly<Record<string, LessonWorkedExample>> = {
  'we-c2-3-1': {
    id: 'we-c2-3-1',
    eyebrow: 'Guided Example · Lesson 3.1',
    title: 'Semicarbazide Regioselectivity & Stereochemistry on Butan-2-one',
    problemStatement:
      'Butan-2-one is treated with semicarbazide (H₂N—NH—CO—NH₂) in a mildly acidic buffer (pH 5.0). Which nitrogen atom forms the C=N bond, and how many geometrical isomers form?',
    substrateFormula: 'CH₃—CO—CH₂CH₃',
    reagentAbove: 'H₂N¹—NH—CO—N²H₂',
    reagentBelow: 'pH = 5.0 (mild H⁺)',
    productFormula: 'CH₃—C(=N—NH—CONH₂)—CH₂CH₃',
    productName: '2-Butanone semicarbazone (2 stereoisomers: syn/anti)',
    interactiveCheck: {
      prompt: 'Which terminal —NH₂ of semicarbazide attacks the carbonyl carbon of butan-2-one?',
      choices: [
        'N¹ (the hydrazinic —NH₂ furthest from C=O, whose lone pair is localized)',
        'N² (the amide —NH₂ attached directly to C=O)',
        'Both react at equal rates to give a constitutional mixture',
      ],
      correctIndex: 0,
      correctFeedback:
        'Correct! The amide nitrogen N² donates its lone pair into the C=O π* system by resonance, leaving only N¹ fully nucleophilic.',
      wrongFeedback:
        'Check resonance in —NH—CO—N²H₂: N² is part of an amide, so its lone pair is delocalized onto oxygen and cannot attack butan-2-one.',
    },
    steps: [
      {
        label: 'Verify optimal pH and protonation balance',
        detail:
          'At pH 5.0, catalytic H⁺ activates the ketone C=O and protonates the leaving —OH in Step 2 without converting free semicarbazide into unreactive conjugate acid.',
        formulaNote: 'Optimal window: pH 4.5–6.0',
      },
      {
        label: 'Compare the two terminal —NH₂ nucleophiles',
        detail:
          'The amide N² lone pair delocalizes into —C(=O)—, making it essentially non-nucleophilic. The terminal hydrazinic N¹ sits adjacent to —NH— with a localized lone pair and attacks C2 cleanly.',
        formulaNote: 'Attack occurs at H₂N¹—NH—CONH₂ → —C=N¹—NH—CONH₂',
      },
      {
        label: 'Count C=N geometrical isomers',
        detail:
          'Because C2 carries two distinct groups (methyl vs ethyl) and C=N blocks rotation, the semicarbazone isolates as a pair of syn/anti (E/Z) diastereomers.',
        formulaNote: '2 geometrical isomers (R₁ ≠ R₂)',
      },
    ],
    ruleSummary:
      'Semicarbazide always reacts through its non-conjugated hydrazinic —NH₂ at pH 4.5–6.0, and any unsymmetrical carbonyl (R₁ ≠ R₂) generates two C=N geometrical isomers.',
  },

  'we-c2-3-2': {
    id: 'we-c2-3-2',
    eyebrow: 'Guided Example · Lesson 3.2',
    title: 'Paal–Knorr Pyrrole vs Thiophene & Substituent Mapping',
    problemStatement:
      'Hexane-2,5-dione (CH₃COCH₂CH₂COCH₃) is split into two flasks: Flask 1 is heated with aniline (PhNH₂), while Flask 2 is heated with H₂S. Predict both heteroaromatic rings.',
    substrateFormula: 'CH₃—CO—CH₂—CH₂—CO—CH₃',
    reagentAbove: 'Flask 1: PhNH₂, Δ  |  Flask 2: H₂S, Δ',
    reagentBelow: '−2 H₂O (Paal–Knorr)',
    productFormula: '2,5-Me₂-N-Ph-pyrrole  |  2,5-Me₂-thiophene',
    productName: '6π 5-membered heteroaromatics',
    interactiveCheck: {
      prompt: 'Where do the two original carbonyl methyl groups end up on the resulting 5-membered heterocycles?',
      choices: [
        'At positions C2 and C5, directly adjacent to the heteroatom (N or S)',
        'At positions C3 and C4, across from the heteroatom',
        'At C2 and C4 due to skeletal methyl migration',
      ],
      correctIndex: 0,
      correctFeedback:
        'Exactly! Both carbonyl carbons C2 and C5 bond directly to the heteroatom (N or S), locking the two methyls at C2 and C5.',
      wrongFeedback:
        'Trace which carbons bond to the incoming heteroatom: the two C=O carbons of hexane-2,5-dione become C2 and C5 next to N or S.',
    },
    steps: [
      {
        label: 'Map the 1,4-dicarbonyl backbone onto the 5-membered ring',
        detail:
          'Numbering hexane-2,5-dione shows four chain carbons between and including the two carbonyls (C2–C3–C4–C5), with methyl groups attached at C2 and C5.',
        formulaNote: 'Me—C2(=O)—C3H₂—C4H₂—C5(=O)—Me',
      },
      {
        label: 'Flask 1: Condense with aniline (PhNH₂)',
        detail:
          'PhNH₂ bridges both carbonyl carbons via imine/enamine tautomerization and loses two molecules of water to yield 2,5-dimethyl-1-phenyl-1H-pyrrole.',
        formulaNote: 'Flask 1 → 2,5-dimethyl-N-phenylpyrrole',
      },
      {
        label: 'Flask 2: Condense with H₂S',
        detail:
          'Replacing the nitrogen nucleophile with H₂S forms the cyclic thiohemiketal/thioenol intermediate and eliminates 2 H₂O to close 2,5-dimethylthiophene.',
        formulaNote: 'Flask 2 → 2,5-dimethylthiophene',
      },
    ],
    ruleSummary:
      'In Paal–Knorr cyclization of any 1,4-dicarbonyl, the carbonyl substituents always sit at C2 and C5 (adjacent to N, O, or S), whereas substituents on the C3/C4 CH₂ bridge sit at C3/C4.',
  },

  'we-c2-3-3': {
    id: 'we-c2-3-3',
    eyebrow: 'Guided Example · Lesson 3.3',
    title: 'Stork Enamine Mono-α-Methylation of Cyclohexanone',
    problemStatement:
      'Cyclohexanone condenses with pyrrolidine (pH 5) to give intermediate P, which is treated sequentially with (1) CH₃—I and (2) H₂O / H⁺ to afford ketone Q. Identify P and Q.',
    substrateFormula: 'Cyclohexanone + Pyrrolidine',
    reagentAbove: 'pH 5 → P → (1) CH₃—I',
    reagentBelow: '(2) H₂O / H⁺ → Q',
    productFormula: '2-Methylcyclohexan-1-one (Q)',
    productName: 'Mono-α-alkylated ketone via enamine P',
    interactiveCheck: {
      prompt: 'Which atom of enamine P attacks CH₃—I during Step (1)?',
      choices: [
        'The β-carbon (C2 of the cyclohexene double bond) via nitrogen lone-pair push',
        'Oxygen directly to form a methyl enol ether exclusively',
        'The far C4 methylene carbon on the opposite side of the ring',
      ],
      correctIndex: 0,
      correctFeedback:
        'Spot on! Nitrogen pushes its lone pair into C1=N⁺, making C2 (the enamine β-carbon) nucleophilic so C—C alkylation builds an iminium ion.',
      wrongFeedback:
        'Draw the resonance contributor of 1-(cyclohex-1-en-1-yl)pyrrolidine: N pushes electrons onto C2 (=N⁺—C1=C2 ↔ +N=C1—C2⁻), activating C2.',
    },
    steps: [
      {
        label: 'Condense cyclohexanone with pyrrolidine to form enamine P',
        detail:
          'Pyrrolidine is a 2° cyclic amine whose iminium intermediate lacks an N—H proton; acid-catalyzed loss of an α-ring proton yields 1-(cyclohex-1-en-1-yl)pyrrolidine (P).',
        formulaNote: 'P = 1-(cyclohex-1-en-1-yl)pyrrolidine',
      },
      {
        label: 'Sₙ2 attack by C2 onto CH₃—I gives an α-methyl iminium iodide',
        detail:
          'Because the nitrogen-conjugated β-carbon carries δ⁻ density, it displaces iodide from CH₃—I to lock the new C2—CH₃ bond inside a positive iminium ion that resists second alkylation.',
        formulaNote: 'C2—CH₃ formed; positive N⁺ stops dialkylation',
      },
      {
        label: 'Acidic aqueous hydrolysis restores C=O in Q',
        detail:
          'H₂O / H⁺ hydrolyzes the iminium group back to a ketone while releasing pyrrolidine, affording clean 2-methylcyclohexan-1-one (Q).',
        formulaNote: 'Q = 2-methylcyclohexan-1-one',
      },
    ],
    ruleSummary:
      'Stork enamine synthesis pairs a 2° cyclic amine (pyrrolidine) with an alkyl halide and H₃O⁺ hydrolysis to achieve selective mono-α-alkylation without polyalkylation.',
  },

  'we-c2-3-4': {
    id: 'we-c2-3-4',
    eyebrow: 'Guided Example · Lesson 3.4',
    title: 'Osazone Stoichiometry & Sugar Epimer Convergence',
    problemStatement:
      'D-Mannose is warmed with 3 equivalents of phenylhydrazine (PhNHNH₂). How many equivalents react per mole of sugar, and how does the crystalline product compare with D-Glucose?',
    substrateFormula: 'D-Mannose (C2-OH left)',
    reagentAbove: 'PhNHNH₂ (3 eq.)',
    reagentBelow: 'Warm, dilute acid',
    productFormula: 'D-Glucosazone (identical to D-Glucose)',
    productName: 'Same C1,C2-bis(phenylhydrazone) crystal',
    interactiveCheck: {
      prompt: 'What happens to the C2 stereocenter of D-Mannose when the osazone forms?',
      choices: [
        'C2 oxidizes and becomes sp² (C=N—NHPh), erasing the difference from D-Glucose',
        'C2 retains its sp³ configuration so mannosazone is distinct from glucosazone',
        'Only C1 reacts with 1 equivalent while C2–C6 stay intact',
      ],
      correctIndex: 0,
      correctFeedback:
        'Right! Converting C2 from tetrahedral sp³ to planar sp² C=NNHPh destroys C2 chirality, collapsing D-Mannose and D-Glucose onto the same osazone.',
      wrongFeedback:
        'With 3 equivalents of PhNHNH₂, C2 is oxidized to C=O and condensed into C=NNHPh (sp² hybridized), erasing its original handedness.',
    },
    steps: [
      {
        label: 'Account for all 3 equivalents of PhNHNH₂',
        detail:
          'Eq 1 condenses at C1 aldehyde; Eq 2 oxidizes C2 —CH(OH)— to a ketone while itself breaking down into aniline (PhNH₂) and ammonia (NH₃); Eq 3 condenses at the new C2 ketone.',
        formulaNote: 'D-Mannose + 3 PhNHNH₂ → Osazone + PhNH₂ + NH₃ + 2 H₂O',
      },
      {
        label: 'Check stereocenters C2 through C5',
        detail:
          'D-Glucose and D-Mannose differ ONLY at C2. Because C2 becomes sp²-hybridized (C=N—NHPh) and C3, C4, and C5 have identical configurations in both sugars, the products are completely superimposable.',
        formulaNote: 'C3(left), C4(right), C5(right) conserved → Identical osazone',
      },
      {
        label: 'Why C3 does not react further',
        detail:
          'A 6-membered intramolecular H-bonded chelate stabilizes the C1,C2-osazone crystal and prevents oxidation of C3–OH.',
        formulaNote: 'Stops strictly at C1 & C2',
      },
    ],
    ruleSummary:
      'Osazone formation consumes 3 eq PhNHNH₂, releases PhNH₂ + NH₃, stops at C1–C2 due to chelation, and yields the exact same osazone from D-Glucose, D-Mannose, and D-Fructose.',
  },
};
