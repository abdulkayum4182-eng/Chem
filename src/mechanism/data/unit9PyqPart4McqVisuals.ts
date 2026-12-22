/**
 * Wave 3 — Batch 8 (Final Batch): Unit 9 Extra Practice / PYQs Part 4 (Q149–Q197 = 49 MCQs)
 * - EP9 Tail (Q149–Q165): Hydroboration, Allyl Williamson, PCC, Kolbe-Aspirin, Benzylic HCl, Reimer–Tiemann, Schotten–Baumann, Lucas, Acidity, Glycerol
 * - EP10 (Q166–Q182): KBr/KBrO₃, Lucas Sₙ1, Kolbe, Picric Acid, HCHO Homologation, PhMgBr, Vinyl Ether, Iodoform, m-Cresol, :CCl₂, Allylic PCC, AcBr+MeMgI
 * - EP11 (Q183–Q197): Numerical Stoichiometry/Yield/Counting (Zn dust, %O, Acetal+MeMgI, 14 O, Hyperconjugation, x/y=2, Eugenol, C₄H₁₀O, sp²=8, %C=69) & Multi-select (Q196–197)
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT9_PYQ_PART4_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // EP9 TAIL · PYQ-149 TO PYQ-165
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-149: Propene + B2H6 / H2O2, NaOH -> CH3CH2CH2OH (anti-Markovnikov)
  'u9-pyq-149': {
    kind: 'compare',
    id: 'mcq-pyq-149',
    title: 'Hydroboration–Oxidation of Propene Selects Anti-Markovnikov Propan-1-ol',
    kicker: 'Syn-Addition of BH₃ Puts Boron on Unhindered Terminal =CH₂; H₂O₂ / OH⁻ Oxidizes C—B → C—OH With Retention',
    substrate: {
      label: 'Propene (CH₃CH=CH₂)',
      items: [{ kind: 'alkene', tl: { text: 'Me', unit: 'backbone' }, bl: { text: 'H', unit: 'proton' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'H', unit: 'proton' } }],
    },
    branches: [
      {
        id: 'pyq149-hb',
        title: '1. B₂H₆  2. H₂O₂ / NaOH ✓',
        reagentTag: 'Anti-Markovnikov · Terminal =CH₂',
        verdict: 'favored',
        verdictLabel: 'Propan-1-ol (CH₃CH₂CH₂OH)',
        items: [{ kind: 'linear', segments: [{ text: 'CH₃CH₂CH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] }],
        shortNote: 'Boron favors less-hindered C1, yielding 1° n-propyl alcohol cleanly.',
      },
      {
        id: 'pyq149-hyd',
        title: 'Contrast: H₃O⁺ Hydration',
        reagentTag: 'Markovnikov · 2° Carbocation',
        verdict: 'alt',
        verdictLabel: 'Propan-2-ol',
        items: [{ kind: 'linear', segments: [{ text: 'CH₃CH(', unit: 'backbone' }, { text: 'OH', unit: 'incoming' }, { text: ')CH₃', unit: 'backbone' }] }],
        shortNote: 'Acid hydration reverses selectivity via the secondary carbocation at C2.',
      },
    ],
    shortCaption: 'B₂H₆ followed by alkaline H₂O₂ flips Markovnikov regioselectivity to yield CH₃CH₂CH₂OH.',
  },

  // PYQ-150: Allyl phenyl ether preparation: CH2=CH-CH2-Br + C6H5ONa
  'u9-pyq-150': {
    kind: 'compare',
    id: 'mcq-pyq-150',
    title: 'Williamson Synthesis of Allyl Phenyl Ether: Phenoxide Attacks Allylic sp³ Bromide',
    kicker: 'Sₙ2 Requires an sp³ C—Br Leaving Group; Aryl (C₆H₅Br) & Vinylic (C=C—Br) Halides Completely Resist Sₙ2',
    branches: [
      {
        id: 'pyq150-valid',
        title: 'CH₂=CHCH₂Br + PhO⁻Na⁺ ✓',
        reagentTag: 'Fast Sₙ2 at Allylic sp³ C—Br',
        verdict: 'favored',
        verdictLabel: 'Allyl Phenyl Ether',
        items: [{ kind: 'linear', segments: [{ text: 'PhO', unit: 'reagent', bondAfter: 'single' }, { text: 'CH₂CH=CH₂', unit: 'incoming' }] }],
        shortNote: 'Phenoxide displaces Br⁻ smoothly from the activated primary allylic carbon.',
      },
      {
        id: 'pyq150-bad',
        title: 'PhBr / Styryl-Br / Vinyl-Br ✗',
        reagentTag: 'Partial C(sp²)=Br Resonance',
        verdict: 'blocked',
        verdictLabel: 'Zero Sₙ2 Reactivity',
        items: [{ kind: 'badge', title: 'C(sp²)—Br Resists Sₙ2', subtitle: 'A & C & D fail completely', tone: 'crimson' }],
        shortNote: 'Never attach the halide to an aromatic or alkene carbon in Williamson synthesis.',
      },
    ],
    shortCaption: 'Pairing sodium phenoxide (C₆H₅ONa) with allyl bromide (CH₂=CH—CH₂Br) is the unique working Williamson route.',
  },

  // PYQ-151: Best reagent for RCH2OH -> RCHO: PCC
  'u9-pyq-151': {
    kind: 'ladder',
    id: 'mcq-pyq-151',
    title: 'Controlled Primary Alcohol Oxidation: Only Anhydrous PCC Stops at Aldehyde (R—CHO)',
    kicker: 'Water Turns R—CHO Into Hydrate RCH(OH)₂ That Strong Aqueous Oxidants Over-Oxidize to R—COOH',
    mode: 'matrix',
    reagents: [
      { id: 'pcc', label: 'PCC / CH₂Cl₂', subLabel: 'Anhydrous ✓', tone: 'reagent' },
      { id: 'kmno4', label: 'KMnO₄ / H₂O', subLabel: 'Aqueous', tone: 'reactiveSite' },
      { id: 'cr2o7', label: 'K₂Cr₂O₇/H⁺', subLabel: 'Aqueous acid', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-1alc',
        molecule: { kind: 'linear', segments: [{ text: 'R—CH₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
        label: '1° Alcohol (RCH₂OH)',
        outcomes: {
          pcc: { status: 'reacts', productLabel: 'Stops at R—CHO ✓' },
          kmno4: { status: 'reacts', productLabel: 'Over-oxidizes → RCOOH' },
          cr2o7: { status: 'reacts', productLabel: 'Over-oxidizes → RCOOH' },
        },
      },
      {
        id: 't-hyd',
        molecule: { kind: 'linear', segments: [{ text: 'R—CH=O', unit: 'incoming' }] },
        label: 'Formed Aldehyde',
        outcomes: {
          pcc: { status: 'inert', productLabel: 'No water → no hydrate ✓' },
          kmno4: { status: 'reacts', productLabel: 'RCH(OH)₂ → Acid' },
          cr2o7: { status: 'reacts', productLabel: 'RCH(OH)₂ → Acid' },
        },
      },
    ],
    shortCaption: 'Pyridinium chlorochromate (PCC) in dry CH₂Cl₂ prevents aldehyde hydration and cleanly isolates R—CHO.',
  },

  // PYQ-152: PhONa + CO2 (125°C, 5 atm) -> H+ -> Ac2O -> Aspirin
  'u9-pyq-152': {
    kind: 'mechanism',
    id: 'mcq-pyq-152',
    title: 'Kolbe–Schmitt Ortho-Carboxylation Followed by Ac₂O Acetylation → Aspirin',
    kicker: 'Na⁺ Chelates Phenoxide & CO₂ for Clean Ortho Attack; Ac₂O Acetylates —OH Into 2-Acetoxybenzoic Acid',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' }] },
        { kind: 'arrow', top: '1. CO₂, 125 °C  2. H⁺, Ac₂O', topUnit: 'incoming' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OAc', unit: 'incoming' },
            { vertex: 1, label: 'COOH', unit: 'reagent' },
          ],
          subLabel: 'Aspirin [C]',
        },
      ],
    },
    rows: [
      {
        id: 'pyq152-s1',
        stepNumber: 1,
        title: 'Ortho Carboxylation (Kolbe, 125 °C, 5 atm) + Acidification Yields Salicylic Acid [B]',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' }, { vertex: 1, label: 'C2 (ortho)', unit: 'backbone', anchor: 'ortho' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'O=C=O', unit: 'incoming', anchor: 'co2' }] },
          { kind: 'arrow', top: '125 °C, then H⁺', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'COOH', unit: 'incoming' }], subLabel: 'Salicylic acid' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ortho' }, to: { item: 2, anchor: 'co2' }, bend: 'up' },
        ],
        shortCaption: 'Na⁺ coordination locks CO₂ selectively onto the ortho carbon.',
      },
      {
        id: 'pyq152-s2',
        stepNumber: 2,
        title: 'Acetic Anhydride O-Acetylates Salicylic Acid to Aspirin (2-Acetoxybenzoic Acid)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent', anchor: 'oh' }, { vertex: 1, label: 'COOH', unit: 'backbone' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Ac', unit: 'incoming', anchor: 'ac', bondAfter: 'single' }, { text: 'OAc', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '−AcOH', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OAc', unit: 'incoming' }, { vertex: 1, label: 'COOH', unit: 'backbone' }], subLabel: 'Aspirin [C]' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oh' }, to: { item: 2, anchor: 'ac' }, bend: 'up' },
        ],
        shortCaption: 'Yields 2-acetoxybenzoic acid cleanly while preserving the ortho carboxylic acid.',
      },
    ],
  },

  // PYQ-153: 4-(hydroxymethyl)phenol + HCl -> 4-(chloromethyl)phenol
  'u9-pyq-153': {
    kind: 'compare',
    id: 'mcq-pyq-153',
    title: 'Benzylic vs Phenolic —OH With Hot HCl: Only sp³ —CH₂OH Converts to —CH₂Cl',
    kicker: 'Expelling H₂O From —CH₂OH Gives a Para-OH-Stabilized Benzylic Cation; Ring C(sp²)—OH Never Leaves',
    substrate: {
      label: '4-(Hydroxymethyl)phenol + HCl, Δ',
      items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'CH₂OH', unit: 'incoming' }] }],
    },
    branches: [
      {
        id: 'pyq153-benz',
        title: 'Benzylic —CH₂OH → —CH₂Cl ✓',
        reagentTag: 'sp³ Carbon + Para +M Cation',
        verdict: 'favored',
        verdictLabel: '4-(Chloromethyl)phenol',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'CH₂Cl', unit: 'incoming' }] }],
        shortNote: 'Para —OH donates lone-pair density to stabilize the p-hydroxybenzyl cation before Cl⁻ capture.',
      },
      {
        id: 'pyq153-ph',
        title: 'Phenolic C(sp²)—OH Substitution ✗',
        reagentTag: 'Partial C=O Double Bond',
        verdict: 'blocked',
        verdictLabel: 'Intact Phenolic —OH',
        items: [{ kind: 'badge', title: 'C(sp²)—OH Resists HCl', subtitle: 'No Ar—Cl or ring chlorination', tone: 'crimson' }],
        shortNote: 'HCl cannot displace phenolic —OH or chlorinate the aromatic ring.',
      },
    ],
    shortCaption: 'Only the benzylic —CH₂OH alcohol substitutes cleanly with HCl, leaving phenolic —OH untouched.',
  },

  // PYQ-154: Phenol + CHCl3 / NaOH -> Salicylaldehyde (Reimer–Tiemann)
  'u9-pyq-154': {
    kind: 'mechanism',
    id: 'mcq-pyq-154',
    title: 'Reimer–Tiemann Reaction: Phenol + CHCl₃ + NaOH Forms Salicylaldehyde via :CCl₂',
    kicker: 'α-Elimination Generates Electrophilic Dichlorocarbene (:CCl₂) That Attacks Phenoxide Ortho to Oxygen',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        { kind: 'arrow', top: 'CHCl₃, NaOH', topUnit: 'incoming', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'CHO', unit: 'incoming' }], subLabel: 'Salicylaldehyde' },
      ],
    },
    rows: [
      {
        id: 'pyq154-s1',
        stepNumber: 1,
        title: 'Base α-Elimination Turns Chloroform Into Neutral 6-Electron Carbene :CCl₂',
        items: [
          { kind: 'linear', segments: [{ text: 'Cl₃C', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'proton', anchor: 'c' }, { text: 'H', unit: 'proton', anchor: 'h' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':OH⁻', unit: 'reagent', lonePair: 'top', anchor: 'oh' }] },
          { kind: 'arrow', top: '−H₂O, −Cl⁻', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'incoming' }], subLabel: 'Carbene electrophile' },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oh' }, to: { item: 0, anchor: 'h' }, bend: 'up' },
        ],
        shortCaption: 'Dichlorocarbene has only 6 valence electrons and reacts smoothly with phenoxide.',
      },
      {
        id: 'pyq154-s2',
        stepNumber: 2,
        title: 'Ortho Carbene Attack + Alkaline Hydrolysis Delivers Salicylaldehyde',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent' }, { vertex: 1, label: 'C2', unit: 'backbone', anchor: 'ortho' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'incoming', anchor: 'carb' }] },
          { kind: 'arrow', top: '2. OH⁻  3. H⁺', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'CHO', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ortho' }, to: { item: 2, anchor: 'carb' }, bend: 'up' },
        ],
        shortCaption: 'Defines the Reimer–Tiemann reaction (whereas CO₂ + NaOH is Kolbe reaction).',
      },
    ],
  },

  // PYQ-155: Phenol + benzoyl chloride -> phenyl benzoate (Schotten–Baumann)
  'u9-pyq-155': {
    kind: 'mechanism',
    id: 'mcq-pyq-155',
    title: 'Schotten–Baumann Benzoylation: Phenol + PhCOCl in Aqueous NaOH → Phenyl Benzoate',
    kicker: 'Alkaline Media Converts Weak Phenol Into Nucleophilic Phenoxide & Neutralizes Liberated HCl',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'PhCOCl', unit: 'incoming' }] },
        { kind: 'arrow', top: 'aq. NaOH', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'PhCOOPh', unit: 'reagent' }], subLabel: 'Phenyl benzoate' },
      ],
    },
    rows: [
      {
        id: 'pyq155-s1',
        stepNumber: 1,
        title: 'Phenoxide Oxygen Lone Pair Attacks Acyl Chloride Carbonyl (SₙAE O-Acylation)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent', lonePair: 'top', anchor: 'oNeg' }] },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'Cl', unit: 'reactiveSite' },
            top: { text: 'O', unit: 'incoming', bond: 'double', anchor: 'acyl' },
          },
          { kind: 'arrow', top: '−Cl⁻', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'PhCO—OPh', unit: 'reagent' }], subLabel: 'Schotten–Baumann' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oNeg' }, to: { item: 2, anchor: 'acyl' }, bend: 'up' },
        ],
        shortCaption: 'Aqueous base drives clean O-benzoylation to ester phenyl benzoate (not C-acylation).',
      },
    ],
  },

  // PYQ-156: Phenol + bromine water -> 2,4,6-tribromophenol
  'u9-pyq-156': {
    kind: 'compare',
    id: 'mcq-pyq-156',
    title: 'Phenol + Bromine Water Precipitates Aromatic 2,4,6-Tribromophenol',
    kicker: 'Aqueous Ionization Generates Ultra-Activated Phenoxide O⁻ That Fills C2, C4 & C6 While Retaining Aromaticity',
    branches: [
      {
        id: 'pyq156-trib',
        title: '2,4,6-Tribromophenol ✓',
        reagentTag: 'Br₂ / H₂O (Polar Solvent)',
        verdict: 'favored',
        verdictLabel: 'White Precipitate',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'Br', unit: 'incoming' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
              { vertex: 5, label: 'Br', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Rapid tautomerization restores the 36 kcal/mol benzene aromatic sextet.',
      },
      {
        id: 'pyq156-mono',
        title: 'Monobromo / Non-Aromatic Keto ✗',
        reagentTag: 'Wrong Solvent or Tautomer',
        verdict: 'blocked',
        verdictLabel: 'CS₂ Only / Unstable Keto',
        items: [{ kind: 'badge', title: 'Keto Loses Aromaticity', subtitle: '4-Br requires nonpolar CS₂', tone: 'crimson' }],
        shortNote: 'Monobromination needs CS₂/CHCl₃; tribromophenol never stays in the cyclohexadienone keto form.',
      },
    ],
    shortCaption: 'Aqueous bromine drives exhaustive trisubstitution directly to aromatic 2,4,6-tribromophenol.',
  },

  // PYQ-157: Fastest with conc. HCl + ZnCl2 -> 2-methylbutan-2-ol (3°)
  'u9-pyq-157': {
    kind: 'ladder',
    id: 'mcq-pyq-157',
    title: 'Lucas Reactivity (HCl / ZnCl₂) Across C₅ Alcohols: 3° > 2° > 1°',
    kicker: 'Sₙ1 Ionization Speed Follows Carbocation Stability: 2-Methylbutan-2-ol Forms Instant Turbidity',
    mode: 'ranked',
    directionLabel: 'Fastest (Immediate R₃C—Cl) → No Room-Temp Reaction (1°)',
    rungs: [
      {
        id: 'pyq157-3',
        molecule: { kind: 'linear', segments: [{ text: 'EtC(Me)₂', unit: 'reagent', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
        label: '2-Methylbutan-2-ol (3°)',
        metric: 'Instant turbidity ✓',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Tertiary C⁺ (8 α-H) forms immediately with ZnCl₂ coordination.',
      },
      {
        id: 'pyq157-2',
        molecule: { kind: 'linear', segments: [{ text: 'PrCH(OH)Me', unit: 'incoming' }] },
        label: 'Pentan-2-ol (2°)',
        metric: '~5 minutes',
        strength: 58,
        tone: 'incoming',
        note: 'Secondary carbocation ionizes moderately slowly.',
      },
      {
        id: 'pyq157-1b',
        molecule: { kind: 'linear', segments: [{ text: 'sBuCH₂OH', unit: 'backbone' }] },
        label: '2-Methylbutan-1-ol (1°)',
        metric: 'Inert at 25 °C',
        strength: 22,
        tone: 'backbone',
        note: 'Primary carbinol resists Sₙ1 at room temperature.',
      },
      {
        id: 'pyq157-1a',
        molecule: { kind: 'linear', segments: [{ text: 'n-Pentyl—OH', unit: 'backbone' }] },
        label: 'Pentan-1-ol (1°)',
        metric: 'Inert at 25 °C',
        strength: 16,
        tone: 'backbone',
        note: 'Slowest / no cloudiness without prolonged heat.',
      },
    ],
    shortCaption: 'Tertiary 2-methylbutan-2-ol reacts fastest among all C₅ alcohol isomers with Lucas reagent.',
  },

  // PYQ-158: Williamson synthesis with 3° alkyl halide -> Alkene main product
  'u9-pyq-158': {
    kind: 'compare',
    id: 'mcq-pyq-158',
    title: 'Williamson Trap: Using a 3° Alkyl Halide Diverts Basic Alkoxide Into E2 Alkene',
    kicker: 'Strong 1° Alkoxide Base Abstracting Accessible β-H Easily Outpaces Sterically Blocked Sₙ2',
    branches: [
      {
        id: 'pyq158-trap',
        title: '3° R₃C—X + 1° R′CH₂O⁻ (Trap!) ✓',
        reagentTag: 'Backside Shielded → E2 Elimination',
        verdict: 'favored',
        verdictLabel: 'Alkene Is Main Product',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₃C—Br', unit: 'reactiveSite' }, { text: ' + ', unit: 'proton' }, { text: 'RCH₂O⁻', unit: 'reagent' }] },
          { kind: 'arrow', top: 'E2 (−HBr)', topUnit: 'proton' },
          { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'H', unit: 'proton' } },
        ],
        shortNote: 'Never use a tertiary halide in Williamson synthesis; alkene predominates.',
      },
      {
        id: 'pyq158-fix',
        title: 'Correct Design: 3° Alkoxide + 1° R′X',
        reagentTag: 'Open sp³ Backside → Clean Sₙ2',
        verdict: 'alt',
        verdictLabel: 'Mixed t-Bu—O—R Ether',
        items: [{ kind: 'linear', segments: [{ text: 'Me₃CO⁻ + R′CH₂Br', unit: 'incoming' }, { text: ' → ', unit: 'proton' }, { text: 'Mixed ether', unit: 'incoming' }] }],
        shortNote: 'Flip partners: put the bulky 3° group on oxygen and the halide on the 1° arm.',
      },
    ],
    shortCaption: 'With a tertiary alkyl halide, alkoxides act as Brønsted bases to form an alkene instead of the ether.',
  },

  // PYQ-159: Dehydration rate order: 3° > 2° > 1° > CH3OH
  'u9-pyq-159': {
    kind: 'ladder',
    id: 'mcq-pyq-159',
    title: 'Acid Dehydration Rate Order: 3° > 2° > 1° > CH₃OH',
    kicker: 'E1 C—OH₂⁺ Cleavage Transition State Builds Positive Charge Stabilized by Alkyl Hyperconjugation',
    mode: 'ranked',
    directionLabel: 'Fastest E1 Dehydration (3°) → Cannot Form Alkene (CH₃OH)',
    rungs: [
      {
        id: 'pyq159-3',
        molecule: { kind: 'linear', segments: [{ text: 'R₃C⁺', unit: 'reagent' }] },
        label: '3° Alcohol (Tertiary R⁺)',
        metric: 'Fastest (~50 °C)',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Three donating alkyl groups strongly stabilize the carbocation.',
      },
      {
        id: 'pyq159-2',
        molecule: { kind: 'linear', segments: [{ text: 'R₂CH⁺', unit: 'incoming' }] },
        label: '2° Alcohol (Secondary R⁺)',
        metric: 'Moderate (~100 °C)',
        strength: 68,
        tone: 'incoming',
        note: 'Two alkyl arms stabilize intermediate 2° cation.',
      },
      {
        id: 'pyq159-1',
        molecule: { kind: 'linear', segments: [{ text: 'RCH₂⁺', unit: 'proton' }] },
        label: '1° Alcohol (Primary)',
        metric: 'Harsh (~170 °C)',
        strength: 38,
        tone: 'proton',
        note: 'Requires higher temperature acid conditions.',
      },
      {
        id: 'pyq159-0',
        molecule: { kind: 'linear', segments: [{ text: 'CH₃OH', unit: 'backbone' }] },
        label: 'Methanol (Zero β-C)',
        metric: 'No Alkene Possible',
        strength: 12,
        tone: 'backbone',
        note: 'Lacks any β-carbon; can only slowly form dimethyl ether.',
      },
    ],
    shortCaption: 'Carbocation stability sets the universal dehydration ease order: 3° > 2° > 1° > CH₃OH.',
  },

  // PYQ-160: C5H12O -> HI -> RI -> NaOH -> B (acetone) & C (AcOH) => 2-ethoxypropane
  'u9-pyq-160': {
    kind: 'mechanism',
    id: 'mcq-pyq-160',
    title: 'Structure Deduction: Propanone (B) + Ethanoic Acid (C) Trace Back to 2-Ethoxypropane',
    kicker: 'Propanone Reveals a 2° Propan-2-ol Arm; Ethanoic Acid Reveals a 1° Ethanol Arm Joined Across Oxygen',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Me₂CH', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'O', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'Et', unit: 'incoming' }], subLabel: '2-Ethoxypropane [A]' },
        { kind: 'arrow', top: '1. xs HI  2. aq. NaOH', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'Me₂CHOH + EtOH', unit: 'backbone' }], subLabel: 'B + C' },
      ],
    },
    rows: [
      {
        id: 'pyq160-s1',
        stepNumber: 1,
        title: 'Trace Alcohol B Forward: Propan-2-ol Oxidizes to Ketone Propanone',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃CH(OH)CH₃', unit: 'reagent' }], subLabel: '2° Alcohol B' },
          { kind: 'arrow', top: '[O]', topUnit: 'reactiveSite' },
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double' }, subLabel: 'Propanone' },
        ],
        shortCaption: 'Ketone formation proves the C3 arm is attached at secondary C2 (isopropyl).',
      },
      {
        id: 'pyq160-s2',
        stepNumber: 2,
        title: 'Trace Alcohol C Forward: Ethanol Oxidizes to Ethanoic Acid → Assemble (CH₃)₂CH—O—Et',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃CH₂OH', unit: 'incoming' }], subLabel: '1° Alcohol C' },
          { kind: 'arrow', top: '[O]', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'CH₃COOH', unit: 'incoming' }], subLabel: 'Ethanoic acid' },
        ],
        shortCaption: 'Joining isopropyl + ethyl via ether oxygen gives IUPAC name 2-ethoxypropane.',
      },
    ],
  },

  // PYQ-161: Lucas reagent fastest class & mechanism -> Tertiary by SN1
  'u9-pyq-161': {
    kind: 'mechanism',
    id: 'mcq-pyq-161',
    title: 'Lucas Mechanism: Tertiary Alcohol Reacts Fastest via Sₙ1 Carbocation Formation',
    kicker: 'ZnCl₂ Lewis Coordination Converts —OH Into a Leaving Group That Ionizes Rapidly to 3° R⁺',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'R₃C—OH', unit: 'reagent' }] },
        { kind: 'arrow', top: 'HCl / anhyd. ZnCl₂', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'R₃C—Cl↓ + H₂O', unit: 'incoming' }], subLabel: 'Instant Sₙ1 cloudiness' },
      ],
    },
    rows: [
      {
        id: 'pyq161-s1',
        stepNumber: 1,
        title: 'RDS (Sₙ1): ZnCl₂-Activated Leaving Group Dissociates Unimolecularly to Stable 3° R₃C⁺',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'R₃C', unit: 'reagent', anchor: 'c', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cO' },
              { text: 'O⁺HZnCl₂⁻', unit: 'reactiveSite', anchor: 'lg' },
            ],
          },
          { kind: 'arrow', top: 'Slow RDS (Sₙ1)', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'R₃C⁺', unit: 'reagent' }], subLabel: 'Planar 3° cation' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cO' }, to: { item: 0, anchor: 'lg' }, bend: 'down' },
        ],
        shortCaption: 'Tertiary carbon blocks backside Sₙ2 completely while stabilizing the Sₙ1 carbocation.',
      },
      {
        id: 'pyq161-s2',
        stepNumber: 2,
        title: 'Fast Trapping by Chloride Forms Insoluble Alkyl Chloride Turbidity',
        items: [
          { kind: 'linear', segments: [{ text: 'R₃C⁺', unit: 'reagent', anchor: 'c3' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':Cl⁻', unit: 'incoming', lonePair: 'top', anchor: 'cl' }] },
          { kind: 'arrow', top: 'Fast trap', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'R₃C—Cl', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'cl' }, to: { item: 0, anchor: 'c3' }, bend: 'up' },
        ],
        shortCaption: 'Unimolecular ionization speed confirms Tertiary alcohol by Sₙ1.',
      },
    ],
  },

  // PYQ-162: Para-substituted phenol acidity order: 4-NO2 (III) > 4-Cl (I) > 4-Me (II) > 4-OMe (IV)
  'u9-pyq-162': {
    kind: 'ladder',
    id: 'mcq-pyq-162',
    title: 'Para-Phenol Acidity Order: 4-NO₂ (III) > 4-Cl (I) > 4-CH₃ (II) > 4-OCH₃ (IV)',
    kicker: 'Strong −M/−I (−NO₂) > Net −I (−Cl) > Weak +H/+I (−CH₃) > Powerful +M Lone-Pair Donation (−OCH₃)',
    mode: 'ranked',
    directionLabel: 'Most Acidic (III · pKₐ 7.1) → Least Acidic (IV · pKₐ 10.2)',
    rungs: [
      {
        id: 'pyq162-3',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'NO₂ (−M)', unit: 'reagent' }] },
        label: 'III · 4-Nitrophenol',
        metric: 'Strongest Acid (−M & −I)',
        strength: 98,
        tone: 'reagent',
        highlight: true,
        note: 'Direct resonance delocalization into para —NO₂ yields highest acidity.',
      },
      {
        id: 'pyq162-1',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'Cl (−I > +R)', unit: 'incoming' }] },
        label: 'I · 4-Chlorophenol',
        metric: '2nd (−I dominates)',
        strength: 72,
        tone: 'incoming',
        note: 'Net electron-withdrawing inductive pull outweighs weak 2p–3p +R overlap.',
      },
      {
        id: 'pyq162-2',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'proton' }, { vertex: 3, label: 'Me (+I/+H)', unit: 'proton' }] },
        label: 'II · 4-Methylphenol',
        metric: '3rd (Weak donor)',
        strength: 44,
        tone: 'proton',
        note: 'Hyperconjugation/+I slightly destabilizes phenoxide relative to phenol.',
      },
      {
        id: 'pyq162-4',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 3, label: 'OMe (+M)', unit: 'reactiveSite' }] },
        label: 'IV · 4-Methoxyphenol',
        metric: 'Weakest (+M >> −I)',
        strength: 22,
        tone: 'reactiveSite',
        note: 'Direct +M lone-pair donation pushes charge toward oxygen, making IV weakest.',
      },
    ],
    shortCaption: 'Decreasing acid strength reads III > I > II > IV cleanly.',
  },

  // PYQ-163: Propene -> Cl2(700K) [A] -> Na2CO3 [B] -> (i) HOCl (ii) NaOH [C = Glycerol]
  'u9-pyq-163': {
    kind: 'mechanism',
    id: 'mcq-pyq-163',
    title: 'Industrial Propene → Glycerol Triol Synthesis via High-Temp Allylic Chlorination',
    kicker: '700 K Cl₂ Substitutes Allylic —CH₃ Radical (Sparing C=C) → Hydrolysis → HOCl/NaOH Triol Closure',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'CH₃—CH=CH₂', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. Cl₂/700K  2. Na₂CO₃  3. HOCl/OH⁻', topUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: 'HOCH₂—CH(OH)—CH₂OH', unit: 'incoming' }], subLabel: 'Glycerol [C]' },
      ],
    },
    rows: [
      {
        id: 'pyq163-s1',
        stepNumber: 1,
        title: 'Free-Radical Allylic Chlorination (700 K) Gives Allyl Chloride [A], Then Hydrolysis → Allyl Alcohol [B]',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₂=CHCH₂Cl', unit: 'reagent' }], subLabel: 'Allyl chloride [A]' },
          { kind: 'arrow', top: 'Na₂CO₃ / 420 K', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'CH₂=CHCH₂OH', unit: 'backbone' }], subLabel: 'Allyl alcohol [B]' },
        ],
        shortCaption: '700 K radical path preserves the C=C bond needed for next-step oxidation.',
      },
      {
        id: 'pyq163-s2',
        stepNumber: 2,
        title: 'Chlorohydrin Addition (HOCl) + Alkaline Hydrolysis Delivers Propane-1,2,3-triol (Glycerol)',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₂=CHCH₂OH', unit: 'backbone' }] },
          { kind: 'arrow', top: '1. HOCl  2. NaOH', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'HOCH₂CH(OH)CH₂OH', unit: 'incoming' }], subLabel: 'Glycerol [C]' },
        ],
        shortCaption: 'Replacing Cl on C3 completes all three —OH groups along the 3-carbon glycerol backbone.',
      },
    ],
  },

  // PYQ-164: Aspirin prep: Salicylic acid + Ac2O / H2SO4
  'u9-pyq-164': {
    kind: 'compare',
    id: 'mcq-pyq-164',
    title: 'Aspirin Synthesis Uses Salicylic Acid + Acetic Anhydride (H₂SO₄), Not Methanol',
    kicker: 'Ac₂O Acetylates the Phenolic —OH Group (Yielding 2-Acetoxybenzoic Acid); CH₃OH Esterifies —COOH Instead',
    branches: [
      {
        id: 'pyq164-asp',
        title: 'Salicylic Acid + Ac₂O / H₂SO₄ ✓',
        reagentTag: 'O-Acetylation at Phenolic —OH',
        verdict: 'favored',
        verdictLabel: 'Aspirin (Acetylsalicylic Acid)',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OAc', unit: 'reagent' }, { vertex: 1, label: 'COOH', unit: 'backbone' }] }],
        shortNote: 'Keeps —COOH free and puts the acetyl ester on the oxygen.',
      },
      {
        id: 'pyq164-win',
        title: 'Salicylic Acid + CH₃OH / H₂SO₄ ✗',
        reagentTag: 'Fischer Esterification at —COOH',
        verdict: 'alt',
        verdictLabel: 'Oil of Wintergreen (Me Salicylate)',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'COOMe', unit: 'incoming' }] }],
        shortNote: 'Useful analgesic, but it is methyl salicylate rather than aspirin.',
      },
    ],
    shortCaption: 'Acetic anhydride + catalytic H₂SO₄ converts salicylic acid directly into aspirin.',
  },

  // PYQ-165: o-nitrophenol less water soluble due to intramolecular H-bonding
  'u9-pyq-165': {
    kind: 'compare',
    id: 'mcq-pyq-165',
    title: 'Intramolecular H-Bonding Lowers o-Nitrophenol Water Solubility vs m-/p-Isomers',
    kicker: 'Because Ortho —OH Chelation Satisfies Its Donor Internally, Fewer O—H Protons Bind Solvent Water',
    branches: [
      {
        id: 'pyq165-ortho',
        title: 'o-Nitrophenol (Internal H-Bond) ✓',
        reagentTag: '6-Membered Ring Chelate',
        verdict: 'favored',
        verdictLabel: 'Low Water Solubility (Cause)',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O—H···O', unit: 'reagent' }, { vertex: 1, label: 'N⁺O₂⁻', unit: 'incoming' }], subLabel: 'Internal chelation!' }],
        shortNote: 'Intramolecular H-bonding both lowers water solubility and causes higher steam volatility.',
      },
      {
        id: 'pyq165-para',
        title: 'm-/p-Nitrophenol (Open —OH)',
        reagentTag: 'External H-Bonds With H₂O',
        verdict: 'alt',
        verdictLabel: 'Much More Soluble in H₂O',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH···OH₂', unit: 'incoming' }, { vertex: 3, label: 'NO₂', unit: 'backbone' }], subLabel: 'External solvation' }],
        shortNote: 'Exposed —OH forms extensive hydrogen bonds with surrounding H₂O molecules.',
      },
    ],
    shortCaption: 'Intramolecular hydrogen bonding is the molecular cause reducing o-nitrophenol’s solubility in water.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP10 · PYQ-166 TO PYQ-182
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-166: Phenol + KBr + KBrO3 (aq) -> 2,4,6-tribromophenol
  'u9-pyq-166': {
    kind: 'mechanism',
    id: 'mcq-pyq-166',
    title: 'In-Situ KBr + KBrO₃ Comproportionation Generates Aqueous Br₂ → 2,4,6-Tribromophenol',
    kicker: 'Weakly Acidic Phenol Drives 5 Br⁻ + BrO₃⁻ + 6 H⁺ → 3 Br₂, Rapidly Brominating C2, C4 & C6',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        { kind: 'arrow', top: 'KBr + KBrO₃ (aq.), Δ', topUnit: 'incoming' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reagent' },
            { vertex: 1, label: 'Br', unit: 'incoming' },
            { vertex: 3, label: 'Br', unit: 'incoming' },
            { vertex: 5, label: 'Br', unit: 'incoming' },
          ],
          subLabel: 'White ppt!',
        },
      ],
    },
    rows: [
      {
        id: 'pyq166-s1',
        stepNumber: 1,
        title: 'Redox Comproportionation Releases Excess Br₂ Directly Inside the Aqueous Solution',
        items: [
          { kind: 'linear', segments: [{ text: '5 Br⁻ + BrO₃⁻ + 6 H⁺', unit: 'incoming' }] },
          { kind: 'arrow', top: 'Redox', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: '3 Br₂ + 3 H₂O', unit: 'reagent' }] },
        ],
        shortCaption: 'Even phenol’s weak acidity initiates continuous Br₂ generation in water.',
      },
      {
        id: 'pyq166-s2',
        stepNumber: 2,
        title: 'Aqueous Phenoxide Undergoes Trisubstitution at Both Ortho & Para Positions',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH / O⁻', unit: 'reagent' }] },
          { kind: 'arrow', top: '3 Br₂ / H₂O', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'Br', unit: 'incoming' },
              { vertex: 3, label: 'Br', unit: 'incoming' },
              { vertex: 5, label: 'Br', unit: 'incoming' },
            ],
          },
        ],
        shortCaption: 'Water ionizes phenol to phenoxide, guaranteeing full 2,4,6-tribromination rather than mono-4-bromo.',
      },
    ],
  },

  // PYQ-167: Lucas fastest among C4 alcohols -> 2-methylpropan-2-ol (3°)
  'u9-pyq-167': {
    kind: 'ladder',
    id: 'mcq-pyq-167',
    title: 'C₄ Alcohol Lucas Reactivity: 3° 2-Methylpropan-2-ol Forms Instant Cloudiness',
    kicker: 'Don’t Confuse 2-Methylpropan-2-ol (3°, Instant) With Isobutyl 2-Methylpropan-1-ol (1°, Unreactive at RT)',
    mode: 'ranked',
    directionLabel: 'Instant Turbidity (3°) → ~5 min (2°) → Unreactive at RT (1°)',
    rungs: [
      {
        id: 'pyq167-3',
        molecule: { kind: 'linear', segments: [{ text: 'Me₃C', unit: 'reagent', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
        label: '2-Methylpropan-2-ol (3°)',
        metric: 'Instant turbidity ✓',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Stable 9 α-H tert-butyl cation ionizes at once.',
      },
      {
        id: 'pyq167-2',
        molecule: { kind: 'linear', segments: [{ text: 'EtCH(OH)Me', unit: 'incoming' }] },
        label: 'Butan-2-ol (2°)',
        metric: '~5 minutes',
        strength: 58,
        tone: 'incoming',
        note: 'Intermediate secondary carbocation rate.',
      },
      {
        id: 'pyq167-1a',
        molecule: { kind: 'linear', segments: [{ text: 'i-Bu—OH', unit: 'backbone' }] },
        label: '2-Methylpropan-1-ol (1°)',
        metric: 'Needs heat',
        strength: 24,
        tone: 'backbone',
        note: 'Isobutyl group has —OH on primary CH₂ (trap!).',
      },
      {
        id: 'pyq167-1b',
        molecule: { kind: 'linear', segments: [{ text: 'n-Bu—OH', unit: 'backbone' }] },
        label: 'Butan-1-ol (1°)',
        metric: 'Needs heat',
        strength: 18,
        tone: 'backbone',
        note: 'Slowest primary alcohol.',
      },
    ],
    shortCaption: 'Tertiary 2-methylpropan-2-ol gives immediate Lucas turbidity via the tert-butyl carbocation.',
  },

  // PYQ-168: Phenol + NaOH + CO2 -> H+ -> Salicylic acid (Kolbe–Schmidt)
  'u9-pyq-168': {
    kind: 'mechanism',
    id: 'mcq-pyq-168',
    title: 'Kolbe–Schmidt Carboxylation: Phenol + NaOH + CO₂ → Salicylic Acid',
    kicker: 'Unlike Reimer–Tiemann (CHCl₃ → Salicylaldehyde), CO₂ Installs Carboxyl —COOH Ortho to Phenolic —OH',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        { kind: 'arrow', top: 'NaOH, CO₂, Δ', topUnit: 'incoming', bottom: 'then H⁺', bottomUnit: 'proton' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'COOH', unit: 'incoming' }], subLabel: 'Salicylic acid' },
      ],
    },
    rows: [
      {
        id: 'pyq168-s1',
        stepNumber: 1,
        title: 'Na⁺ Chelation Holds Weak Electrophile CO₂ Against Activated Ortho Carbon C-2',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻Na⁺', unit: 'reagent' }, { vertex: 1, label: 'C2', unit: 'backbone', anchor: 'c2' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'O=C=O', unit: 'incoming', anchor: 'co2' }] },
          { kind: 'arrow', top: 'then H₃O⁺', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'COOH', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'c2' }, to: { item: 2, anchor: 'co2' }, bend: 'up' },
        ],
        shortCaption: 'Tautomerization and acidification furnish 2-hydroxybenzoic acid (salicylic acid).',
      },
    ],
  },

  // PYQ-169: Phenol -> conc. H2SO4 -> conc. HNO3 -> 2,4,6-trinitrophenol (Picric acid)
  'u9-pyq-169': {
    kind: 'transformation',
    id: 'mcq-pyq-169',
    title: 'High-Yield Picric Acid Synthesis: Pre-Sulfonation Tames Ring Before Conc. HNO₃',
    kicker: 'Conc. H₂SO₄ Installs 2,4-Disulfonic Acid (Preventing Tar), Then NO₂⁺ Enters via Nitration + Ipso-Desulfonation',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
      { kind: 'arrow', top: 'conc. H₂SO₄', topUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'SO₃H', unit: 'reactiveSite' }, { vertex: 3, label: 'SO₃H', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'conc. HNO₃ (ipso)', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 1, label: 'NO₂', unit: 'incoming' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
          { vertex: 5, label: 'NO₂', unit: 'incoming' },
        ],
        subLabel: 'Picric acid',
      },
    ],
    shortCaption: 'Conc. HNO₃ nitrates open C-6 and displaces both —SO₃H groups to yield 2,4,6-trinitrophenol.',
  },

  // PYQ-170: EtOH -> P+I2 -> Mg/ether -> HCHO -> H2O -> n-Propyl alcohol
  'u9-pyq-170': {
    kind: 'mechanism',
    id: 'mcq-pyq-170',
    title: 'Grignard One-Carbon Homologation: Ethanol (C₂) → EtMgI + HCHO → Propan-1-ol (C₃)',
    kicker: 'Formaldehyde Adds Exactly One —CH₂OH Unit Onto the 2-Carbon Ethyl Nucleophile (Never C₄)',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'CH₃CH₂OH', unit: 'backbone' }], subLabel: '2 carbons' },
        { kind: 'arrow', top: 'P/I₂ → Mg → HCHO/H₂O', topUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'CH₃CH₂CH₂OH', unit: 'incoming' }], subLabel: 'n-Propyl alcohol (C₃)' },
      ],
    },
    rows: [
      {
        id: 'pyq170-s1',
        stepNumber: 1,
        title: 'Convert Ethanol via Iodoethane [A] Into Nucleophilic Ethylmagnesium Iodide [B]',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃CH₂OH', unit: 'backbone' }] },
          { kind: 'arrow', top: '1. P + I₂  2. Mg / Et₂O', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'CH₃CH₂', unit: 'backbone', charge: 'd-', bondAfter: 'single' }, { text: 'MgI', unit: 'reagent' }], subLabel: 'Grignard [B]' },
        ],
        shortCaption: 'Red P + I₂ substitutes —OH cleanly to EtI [A], then Mg forms Grignard [B].',
      },
      {
        id: 'pyq170-s2',
        stepNumber: 2,
        title: 'Ethyl Carbanion Attacks Formaldehyde Carbonyl → H₂O Workup Delivers n-Propyl Alcohol',
        items: [
          { kind: 'linear', segments: [{ text: 'Et', unit: 'backbone', anchor: 'et', bondAfter: 'single' }, { text: 'MgI', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'carbonyl', left: { text: 'H', unit: 'proton' }, right: { text: 'H', unit: 'proton' }, top: { text: 'O', unit: 'incoming', bond: 'double', anchor: 'c0' }, subLabel: 'HCHO (1C)' },
          { kind: 'arrow', top: 'then H₂O', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'CH₃CH₂CH₂OH', unit: 'incoming' }], subLabel: 'Product [D]' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'et' }, to: { item: 2, anchor: 'c0' }, bend: 'up' },
        ],
        shortCaption: '2C + 1C = 3C primary alcohol (propan-1-ol / n-propyl alcohol).',
      },
    ],
  },

  // PYQ-171: PhMgBr + CH3OH -> Benzene + Mg(OMe)Br
  'u9-pyq-171': {
    kind: 'mechanism',
    id: 'mcq-pyq-171',
    title: 'Acid–Base Grignard Quench: PhMgBr + CH₃OH → Benzene + Mg(OMe)Br',
    kicker: 'Carbanion Ph⁻ (pKₐ 43) Rapidly Abstracts Acidic Methanolic O—H Proton (pKₐ 15.5) Without Sₙ2 Ether Formation',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'PhMgBr', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'CH₃O—H', unit: 'proton' }] },
        { kind: 'arrow', top: 'Acid–base quench', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'C₆H₆ + Mg(OMe)Br', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq171-s1',
        stepNumber: 1,
        title: 'Polarized Phδ⁻ Acts Purely as a Strong Brønsted Base Against Hydroxy Proton',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph', unit: 'reagent', charge: 'd-', anchor: 'ph', bondAfter: 'single' }, { text: 'MgBr', unit: 'backbone' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H', unit: 'proton', anchor: 'h', bondAfter: 'cleave', bondUnit: 'proton' }, { text: 'OMe', unit: 'incoming' }] },
          { kind: 'arrow', top: 'pKₐ 15.5 → 43', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'PhH + MeOMgBr', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph' }, to: { item: 2, anchor: 'h' }, bend: 'up' },
        ],
        shortCaption: 'Grignards never perform Sₙ2 on simple alcohols; protonolysis immediately forms benzene and Mg(OMe)Br.',
      },
    ],
  },

  // PYQ-172: CH2=CH-OCH3 + anhyd HBr (rt) -> H3C-CH(Br)-OCH3
  'u9-pyq-172': {
    kind: 'mechanism',
    id: 'mcq-pyq-172',
    title: 'Anhydrous HBr + Methyl Vinyl Ether Yields α-Bromoether H₃C—CH(Br)—OCH₃',
    kicker: 'Protonation at =CH₂ Creates a Lone-Pair-Stabilized Oxocarbenium Ion Before Br⁻ Traps C-1',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'CH₂=CH—OMe', unit: 'backbone' }] },
        { kind: 'arrow', top: 'HBr (anhyd., r.t.)', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'H₃C—CH(Br)—OMe', unit: 'incoming' }], subLabel: 'α-Bromoether' },
      ],
    },
    rows: [
      {
        id: 'pyq172-s1',
        stepNumber: 1,
        title: 'π-Bond Protonates at Terminal =CH₂ to Form Stabilized Oxocarbenium C⁺—OMe',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂', unit: 'backbone', bondAfter: 'double', bondUnit: 'reagent', bondAnchor: 'pi' },
              { text: 'CH—OMe', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H⁺', unit: 'proton', anchor: 'hPlus' }] },
          { kind: 'arrow', top: 'Oxocarbenium', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'CH₃—CH⁺=O⁺Me', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'pi' }, to: { item: 2, anchor: 'hPlus' }, bend: 'up' },
        ],
        shortCaption: 'Oxygen +M resonance beats all carbocation placement at C-2.',
      },
      {
        id: 'pyq172-s2',
        stepNumber: 2,
        title: 'Bromide Trapping at Anhydrous RT Halts Cleanly at H₃C—CH(Br)—OCH₃',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃—', unit: 'backbone' }, { text: 'CH⁺', unit: 'reagent', anchor: 'c1' }, { text: '—OMe', unit: 'reagent' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':Br⁻', unit: 'incoming', lonePair: 'top', anchor: 'br' }] },
          { kind: 'arrow', top: 'Fast trap', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'CH₃CH(Br)OMe', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'br' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: 'No aqueous cleavage occurs under dry room-temperature conditions.',
      },
    ],
  },

  // PYQ-173: Positive iodoform test: PhCH(OH)CH3
  'u9-pyq-173': {
    kind: 'gallery',
    id: 'mcq-pyq-173',
    title: 'Iodoform Audit (I₂ / NaOH): Only 1-Phenylethanol Bears the Required CH₃—CH(OH)— Motif',
    kicker: 'I₂ Oxidizes CH₃CH(OH)R → CH₃C(=O)R Followed by Cleavage to Yellow CHI₃↓',
    groups: [
      {
        id: 'pyq173-pos',
        heading: 'Positive Iodoform (CHI₃↓ Yellow Precipitate)',
        subtotalLabel: '1 active substrate',
        cards: [
          {
            id: 'pyq173-b',
            molecule: { kind: 'linear', segments: [{ text: 'Ph', unit: 'backbone', bondAfter: 'single' }, { text: 'CH(OH)CH₃', unit: 'reagent' }] },
            name: 'PhCH(OH)CH₃',
            countBadge: 'CH₃CH(OH)— ✓',
            highlight: true,
            note: 'Oxidizes to PhCOCH₃ → yields PhCOONa + CHI₃↓.',
          },
        ],
      },
      {
        id: 'pyq173-neg',
        heading: 'Negative Controls (No CH₃—CH(OH)— Group)',
        subtotalLabel: '3 unreactive alcohols',
        cards: [
          {
            id: 'pyq173-a',
            molecule: { kind: 'linear', segments: [{ text: 'iPr—CH₂OH', unit: 'backbone' }] },
            name: '2-Methylpropan-1-ol',
            countBadge: '1° (not EtOH) ✗',
          },
          {
            id: 'pyq173-c',
            molecule: { kind: 'linear', segments: [{ text: 'Et₂CH—OH', unit: 'backbone' }] },
            name: 'Pentan-3-ol',
            countBadge: 'No CH₃ at C-OH ✗',
          },
          {
            id: 'pyq173-d',
            molecule: { kind: 'linear', segments: [{ text: 'PhCH₂CH₂OH', unit: 'backbone' }] },
            name: '2-Phenylethanol',
            countBadge: '1° alcohol ✗',
          },
        ],
      },
    ],
    totalSummary: { label: 'Iodoform Positive', formula: 'Has CH₃CH(OH) =', value: 'PhCH(OH)CH₃ (B)' },
    shortCaption: 'Check specifically for terminal CH₃—CH(OH)—: pentan-3-ol fails because both arms are ethyl.',
  },

  // PYQ-174: Tribromo derivative with bromine water -> m-Cresol
  'u9-pyq-174': {
    kind: 'gallery',
    id: 'mcq-pyq-174',
    title: 'Bromine Water Needs ALL Three Ortho/Para Ring Sites Open (2, 4 & 6) → Only m-Cresol Works',
    kicker: 'In m-Cresol (3-Methylphenol), —OH & —CH₃ Jointly Reinforce Free Carbons C2, C4, and C6',
    groups: [
      {
        id: 'pyq174-tri',
        heading: 'All 3 Positions Free → 2,4,6-Tribromo Product',
        subtotalLabel: '1 compound',
        cards: [
          {
            id: 'pyq174-c',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 1, label: 'Br', unit: 'incoming' },
                { vertex: 2, label: 'Me (C3)', unit: 'backbone' },
                { vertex: 3, label: 'Br', unit: 'incoming' },
                { vertex: 5, label: 'Br', unit: 'incoming' },
              ],
            },
            name: 'm-Cresol ✓',
            countBadge: '3 Br Installed!',
            highlight: true,
          },
        ],
      },
      {
        id: 'pyq174-blocked',
        heading: 'Blocked Sites → Maximum Dibromo or Zero Ring Bromination',
        subtotalLabel: '3 isomers fail',
        cards: [
          {
            id: 'pyq174-a',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'backbone' }, { vertex: 1, label: 'Me (C2)', unit: 'reactiveSite' }] },
            name: 'o-Cresol',
            countBadge: 'C2 blocked → 2 Br max',
          },
          {
            id: 'pyq174-b',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'backbone' }, { vertex: 3, label: 'Me (C4)', unit: 'reactiveSite' }] },
            name: 'p-Cresol',
            countBadge: 'C4 blocked → 2 Br max',
          },
          {
            id: 'pyq174-d',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CH₂OH', unit: 'backbone' }] },
            name: 'Benzyl alcohol',
            countBadge: 'No phenolic —OH',
          },
        ],
      },
    ],
    totalSummary: { label: 'Tribromo Derivative', formula: '2, 4 & 6 open =', value: 'm-Cresol (C)' },
    shortCaption: 'm-Cresol leaves C-2, C-4, and C-6 completely unsubstituted for 2,4,6-tribromination.',
  },

  // PYQ-175: Reimer-Tiemann active electrophile -> Dichlorocarbene (:CCl2)
  'u9-pyq-175': {
    kind: 'mechanism',
    id: 'mcq-pyq-175',
    title: 'Active Electrophile in Reimer–Tiemann Is Neutral Electron-Deficient :CCl₂',
    kicker: 'Anionic CCl₃⁻ Ejects Cl⁻ Before Attacking Electron-Rich Phenoxide via Empty 2p Orbital',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'CHCl₃ + NaOH', unit: 'incoming' }] },
        { kind: 'arrow', top: 'α-Elimination', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: ':CCl₂ (6 e⁻)', unit: 'reagent' }], subLabel: 'Dichlorocarbene' },
      ],
    },
    rows: [
      {
        id: 'pyq175-s1',
        stepNumber: 1,
        title: 'α-Elimination of Cl⁻ Converts Anionic CCl₃⁻ Into Neutral Sextet Electrophile :CCl₂',
        items: [
          { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'reagent', lonePair: 'top' }, { text: '—', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cCl' }, { text: 'Cl⁻', unit: 'reactiveSite', anchor: 'cl' }] },
          { kind: 'arrow', top: 'RDS (−Cl⁻)', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'reagent' }], subLabel: 'Incomplete octet → Electrophile!' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cCl' }, to: { item: 0, anchor: 'cl' }, bend: 'down' },
        ],
        shortCaption: 'Do not confuse intermediate carbanion CCl₃⁻ with the actual neutral carbene electrophile :CCl₂.',
      },
    ],
  },

  // PYQ-176: Acid-catalyzed hydration of alkenes != ethene -> 2° or 3° alcohol
  'u9-pyq-176': {
    kind: 'compare',
    id: 'mcq-pyq-176',
    title: 'Acid Hydration of Substituted Alkenes Yields Secondary or Tertiary Alcohols',
    kicker: 'Markovnikov Protonation + Water Trapping Always Avoids Unstable 1° Carbocations (Ethene Is the Sole Exception)',
    branches: [
      {
        id: 'pyq176-sub',
        title: 'Any Alkene With ≥ 3 Carbons ✓',
        reagentTag: 'Markovnikov 2° or 3° R⁺',
        verdict: 'favored',
        verdictLabel: '2° or 3° Alcohol',
        items: [{ kind: 'linear', segments: [{ text: 'RCH=CH₂', unit: 'backbone' }, { text: ' → ', unit: 'proton' }, { text: 'RCH(OH)CH₃', unit: 'reagent' }] }],
        shortNote: 'Unsymmetrical propene, butenes, and branched alkenes form 2° or 3° alcohols.',
      },
      {
        id: 'pyq176-eth',
        title: 'Exception: Ethene (CH₂=CH₂)',
        reagentTag: 'Only 2-Carbon Alkene',
        verdict: 'alt',
        verdictLabel: 'Ethanol (1° Alcohol)',
        items: [{ kind: 'linear', segments: [{ text: 'CH₂=CH₂', unit: 'backbone' }, { text: ' → ', unit: 'proton' }, { text: 'CH₃CH₂OH', unit: 'incoming' }] }],
        shortNote: 'Only ethene produces a primary alcohol upon acid-catalyzed hydration.',
      },
    ],
    shortCaption: 'By carbocation stability, alkenes other than ethene hydrate predominantly into secondary or tertiary alcohols.',
  },

  // PYQ-177: Pent-3-en-2-ol -> Pent-3-en-2-one using PCC
  'u9-pyq-177': {
    kind: 'ladder',
    id: 'mcq-pyq-177',
    title: 'Allylic Alcohol Chemoselectivity: PCC Oxidizes Only —CH(OH)— Without Cleaving C=C',
    kicker: 'Pent-3-en-2-ol → Pent-3-en-2-one Requires Mild Anhydrous PCC; Aqueous Strong Oxidants Risk C=C Scission',
    mode: 'matrix',
    reagents: [
      { id: 'pcc', label: 'PCC / CH₂Cl₂', subLabel: 'Mild Cr(VI) ✓', tone: 'reagent' },
      { id: 'kmno4', label: 'H⁺ / KMnO₄', subLabel: 'Cleaves C=C', tone: 'reactiveSite' },
      { id: 'cro3', label: 'CrO₃ / AcOH', subLabel: 'Harsh acid', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-alcoh',
        molecule: { kind: 'linear', segments: [{ text: 'C=C—CH(OH)Me', unit: 'reagent' }] },
        label: 'Allylic 2° —OH',
        outcomes: {
          pcc: { status: 'reacts', productLabel: 'Oxidizes → Enone ✓' },
          kmno4: { status: 'reacts', productLabel: 'Also cleaves alkene' },
          cro3: { status: 'reacts', productLabel: 'Risk of rearrangement' },
        },
      },
      {
        id: 't-cc',
        molecule: { kind: 'alkene', tl: { text: 'Me', unit: 'backbone' }, bl: { text: 'H', unit: 'proton' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'C', unit: 'backbone' } },
        label: 'Internal C=C',
        outcomes: {
          pcc: { status: 'inert', productLabel: 'C=C Preserved ✓' },
          kmno4: { status: 'reacts', productLabel: 'Oxidative scission → AcOH' },
          cro3: { status: 'partial', productLabel: 'Acidic side reactions' },
        },
      },
    ],
    shortCaption: 'PCC in anhydrous CH₂Cl₂ cleanly oxidizes pent-3-en-2-ol to conjugated pent-3-en-2-one.',
  },

  // PYQ-178: Acetyl bromide + excess CH3MgI / sat. NH4Cl -> 2-methylpropan-2-ol
  'u9-pyq-178': {
    kind: 'mechanism',
    id: 'mcq-pyq-178',
    title: 'Acyl Bromide + Excess CH₃MgI Adds Twice → 2-Methylpropan-2-ol (tert-Butanol)',
    kicker: 'Sat. NH₄Cl Simply Hydrolyzes the Resulting Alkoxide Without Introducing Nitrogen (Not Acetamide)',
    overallReaction: {
      items: [
        { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Br', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
        { kind: 'arrow', top: '1. xs CH₃MgI', topUnit: 'incoming', bottom: '2. aq. NH₄Cl', bottomUnit: 'proton' },
        { kind: 'linear', segments: [{ text: '(CH₃)₃C—OH', unit: 'reagent' }], subLabel: '2-Me-propan-2-ol' },
      ],
    },
    rows: [
      {
        id: 'pyq178-s1',
        stepNumber: 1,
        title: '1st Equiv CH₃MgI Displaces Br⁻ to Yield Reactive Acetone Intermediate',
        items: [
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Br', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reagent', bond: 'double', anchor: 'c1' } },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', anchor: 'me1', bondAfter: 'single' }, { text: 'MgI', unit: 'backbone' }] },
          { kind: 'arrow', top: '−MgBrI', topUnit: 'reactiveSite' },
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'incoming' }, top: { text: 'O', unit: 'reagent', bond: 'double' }, subLabel: 'Acetone' },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me1' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: 'Acetone cannot be isolated when excess Grignard is present.',
      },
      {
        id: 'pyq178-s2',
        stepNumber: 2,
        title: '2nd Equiv CH₃MgI Attacks Acetone → Mild NH₄Cl Workup Protonates Alkoxide',
        items: [
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double', anchor: 'c2' } },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', anchor: 'me2', bondAfter: 'single' }, { text: 'MgI', unit: 'backbone' }] },
          { kind: 'arrow', top: 'sat. NH₄Cl', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Me₃C—OH', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me2' }, to: { item: 0, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Yields tertiary 2-methylpropan-2-ol cleanly without acid-catalyzed dehydration.',
      },
    ],
  },

  // PYQ-179: Fastest dehydration across isomers -> 3-methylpentan-3-ol (3°)
  'u9-pyq-179': {
    kind: 'ladder',
    id: 'mcq-pyq-179',
    title: 'Dehydration Ease Across C₅/C₆ Alcohols: Tertiary 3-Methylpentan-3-ol Reacts Fastest',
    kicker: 'Branching Away From Carbinol C (Like 3-Methylpentan-1-ol) Leaves a Slow 1° Alcohol!',
    mode: 'ranked',
    directionLabel: 'Fastest E1 Dehydration (3°) → Slowest (1°)',
    rungs: [
      {
        id: 'pyq179-3',
        molecule: { kind: 'linear', segments: [{ text: 'Et₂C(Me)', unit: 'reagent', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
        label: '3-Methylpentan-3-ol (3°)',
        metric: 'Fastest (3° C⁺) ✓',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Ionizes directly to stable tertiary carbocation.',
      },
      {
        id: 'pyq179-2',
        molecule: { kind: 'linear', segments: [{ text: 'PrCH(OH)Me', unit: 'incoming' }] },
        label: 'Pentan-2-ol (2°)',
        metric: 'Moderate (2° C⁺)',
        strength: 62,
        tone: 'incoming',
        note: 'Secondary carbocation intermediate.',
      },
      {
        id: 'pyq179-1b',
        molecule: { kind: 'linear', segments: [{ text: 'EtCH(Me)CH₂CH₂OH', unit: 'backbone' }] },
        label: '3-Methylpentan-1-ol (1°)',
        metric: 'Slow (1° C—OH)',
        strength: 24,
        tone: 'backbone',
        note: '—OH is still on primary CH₂ even though C3 is branched.',
      },
      {
        id: 'pyq179-1a',
        molecule: { kind: 'linear', segments: [{ text: 'n-Pentyl—OH', unit: 'backbone' }] },
        label: 'Pentan-1-ol (1°)',
        metric: 'Slow (1° C—OH)',
        strength: 18,
        tone: 'backbone',
        note: 'Linear primary alcohol.',
      },
    ],
    shortCaption: 'Always classify the carbon carrying —OH itself: 3-methylpentan-3-ol is 3° and dehydrates fastest.',
  },

  // PYQ-180: Ether more volatile than isomeric alcohol -> H-bonding in alcohols
  'u9-pyq-180': {
    kind: 'compare',
    id: 'mcq-pyq-180',
    title: 'Same Formula C₂H₆O: Intermolecular Alcohol H-Bonding Makes Ethers Far More Volatile',
    kicker: 'Ethers Lack Polar O—H Donors to Self-Associate, Boiling 100 °C Below Isomeric Alcohols',
    branches: [
      {
        id: 'pyq180-eth',
        title: 'Dimethyl Ether (b.p. −24 °C)',
        reagentTag: 'Dipole Only (No O—H···O Self H-Bond)',
        verdict: 'favored',
        verdictLabel: 'High Volatility',
        items: [{ kind: 'linear', segments: [{ text: 'Me', unit: 'backbone', bondAfter: 'single' }, { text: 'O', unit: 'incoming', bondAfter: 'single' }, { text: 'Me', unit: 'backbone' }], subLabel: 'Weak attraction' }],
        shortNote: 'Molecules escape cleanly into vapor phase.',
      },
      {
        id: 'pyq180-alc',
        title: 'Ethanol (b.p. +78 °C) ✓',
        reagentTag: 'Extensive O—H···O Chain Network',
        verdict: 'alt',
        verdictLabel: 'Strongly Associated',
        items: [{ kind: 'linear', segments: [{ text: 'EtO—H', unit: 'reagent' }, { text: '···', unit: 'proton' }, { text: 'O(H)Et', unit: 'reagent' }], subLabel: 'Reason for lower volatility' }],
        shortNote: 'Breaking intermolecular H-bonds costs extra thermal energy.',
      },
    ],
    shortCaption: 'Intermolecular hydrogen bonding present in alcohols (absent in pure ethers) explains ether volatility.',
  },

  // PYQ-181: Dehydration initiation step -> Protonation of alcohol
  'u9-pyq-181': {
    kind: 'mechanism',
    id: 'mcq-pyq-181',
    title: 'Acid Dehydration Begins With Fast Protonation of the Alcohol Molecule (Step 1)',
    kicker: 'Bad Leaving Group —OH⁻ Cannot Depart Alone; H₂SO₄ Converts —OH → Neutral Leaving Group H₂O First',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'R—CH₂CH₂OH', unit: 'backbone' }] },
        { kind: 'arrow', top: 'H₂SO₄, Δ', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'R—CH=CH₂ + H₂O', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq181-s1',
        stepNumber: 1,
        title: 'Step 1 (Initiation): Hydroxyl Oxygen Lone Pair Protonates to Alkyloxonium Ion',
        items: [
          { kind: 'linear', segments: [{ text: 'R—OH:', unit: 'reagent', lonePair: 'top', anchor: 'oh' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H—OSO₃H', unit: 'proton', anchor: 'hAcid' }] },
          { kind: 'arrow', top: 'Initiation step', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'R—O⁺H₂', unit: 'reagent' }], subLabel: 'Oxonium ion' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oh' }, to: { item: 2, anchor: 'hAcid' }, bend: 'up' },
        ],
        shortCaption: 'Carbocation formation happens only in Step 2 (slow RDS) after water is armed to leave.',
      },
    ],
  },

  // PYQ-182: Picric acid structure -> 2,4,6-trinitrophenol
  'u9-pyq-182': {
    kind: 'compare',
    id: 'mcq-pyq-182',
    title: 'Picric Acid Is 2,4,6-Trinitrophenol (pKₐ ≈ 0.38)—Zero —COOH Group!',
    kicker: 'Three Strong −M/−I Nitro Groups Delocalize Phenoxide So Well It Exceeds Acetic Acid Acidity',
    branches: [
      {
        id: 'pyq182-pic',
        title: '2,4,6-Trinitrophenol ✓',
        reagentTag: 'Picric Acid (Three —NO₂ Groups)',
        verdict: 'favored',
        verdictLabel: 'True Picric Acid',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'NO₂', unit: 'incoming' },
              { vertex: 3, label: 'NO₂', unit: 'incoming' },
              { vertex: 5, label: 'NO₂', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Phenoxide negative charge spreads onto 6 nitro oxygens, driving pKₐ down to 0.38.',
      },
      {
        id: 'pyq182-not',
        title: 'Meta-Substituted Benzoic Acids ✗',
        reagentTag: 'Contain —COOH',
        verdict: 'blocked',
        verdictLabel: 'Not Picric Acid',
        items: [{ kind: 'badge', title: '3-NO₂ / 3-OH / 3-Br Benzoic Acids', subtitle: 'All lack 2,4,6-(NO₂)₃ phenol motif', tone: 'crimson' }],
        shortNote: 'Do not assume an acid name implies a carboxylic acid.',
      },
    ],
    shortCaption: 'Picric acid is structurally 2,4,6-trinitrophenol.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP11 NUMERICAL & MULTI-SELECT · PYQ-183 TO PYQ-197
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-183: 4.7 g phenol + Zn dust (60% completion) -> 3 × 10^-2 mol benzene
  'u9-pyq-183': {
    kind: 'transformation',
    id: 'mcq-pyq-183',
    title: 'Zinc-Dust Deoxygenation: 4.7 g Phenol (0.05 mol) at 60% Yield → 3 × 10⁻² mol Benzene',
    kicker: 'M(Phenol) = 94 g/mol → n₀ = 4.7/94 = 0.05 mol; × 0.60 = 0.03 mol = 3 × 10⁻² mol',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: '4.7 g (0.05 mol)' },
      { kind: 'arrow', top: 'Zn dust, Δ', topUnit: 'proton', bottom: '60% completion (−ZnO)', bottomUnit: 'reagent' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [], subLabel: '0.03 mol (3 × 10⁻²)' },
    ],
    shortCaption: 'Multiply initial 0.05 mol phenol by 0.60 conversion factor → 0.03 mol = 3 × 10⁻² mol benzene.',
  },

  // PYQ-184: Phenol nitration to steam-volatile o-nitrophenol %O increase = 17.51% = 175 × 10^-1 %
  'u9-pyq-184': {
    kind: 'compare',
    id: 'mcq-pyq-184',
    title: 'Percent Oxygen Jump From Phenol (17.02%) to Steam-Volatile o-Nitrophenol (34.53%)',
    kicker: 'Δ(%O) = (48 / 139 × 100) − (16 / 94 × 100) = 34.53 − 17.02 = 17.51% → 175 × 10⁻¹ %',
    branches: [
      {
        id: 'pyq184-ph',
        title: 'Start: Phenol (C₆H₅OH, M = 94)',
        reagentTag: '1 Oxygen Atom = 16 g/mol',
        verdict: 'alt',
        verdictLabel: '17.02% Oxygen',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH (16 g)', unit: 'backbone' }], subLabel: '16 / 94 × 100 = 17.02%' }],
        shortNote: 'Baseline oxygen mass percentage before nitration.',
      },
      {
        id: 'pyq184-onp',
        title: 'Steam-Volatile X: o-Nitrophenol (M = 139) ✓',
        reagentTag: '3 Oxygen Atoms = 48 g/mol',
        verdict: 'favored',
        verdictLabel: '34.53% O (+17.51%)',
        items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'NO₂', unit: 'incoming' }], subLabel: '48 / 139 = 34.53% → 175!' }],
        shortNote: 'Subtract 17.02 from 34.53 to get +17.51%, scaled as 175 × 10⁻¹ %.',
      },
    ],
    shortCaption: 'Steam distillation isolates intramolecularly H-bonded o-nitrophenol; Δ(%O) = 17.51% = 175 × 10⁻¹ %.',
  },

  // PYQ-185: 2-(HOCH2)cyclopentanol -> xs CrO3 -> glycol/H+ -> MeMgI/H3O+ -> NaBH4 -> 0.1 mol = 13 g
  'u9-pyq-185': {
    kind: 'mechanism',
    id: 'mcq-pyq-185',
    title: 'Aldehyde Protection Cascade → Final Diol C₇H₁₄O₂ (M = 130): 0.1 mol = 13 g',
    kicker: '1 eq Glycol Masks Aldehyde Over Ketone → MeMgI Adds at Ketone → H₃O⁺ Unmasks → NaBH₄ Reduces —CHO Back',
    overallReaction: {
      items: [
        { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 1, label: 'CH₂OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'CrO₃→Acetal→MeMgI→NaBH₄', topUnit: 'reagent' },
        { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: 'Me, OH', unit: 'incoming' }, { vertex: 1, label: 'CH₂OH', unit: 'reagent' }], subLabel: 'C₇H₁₄O₂ (M=130)' },
      ],
    },
    rows: [
      {
        id: 'pyq185-s1',
        stepNumber: 1,
        title: 'xs CrO₃ Forms Keto-Aldehyde [P]; 1 mol Glycol Selectively Masks —CHO as Acetal [Q]',
        items: [
          { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: '=O', unit: 'reagent', bond: 'double' }, { vertex: 1, label: 'CHO', unit: 'incoming' }], subLabel: '[P]' },
          { kind: 'arrow', top: '1 eq (CH₂OH)₂ / H⁺', topUnit: 'proton' },
          { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: '=O', unit: 'reagent', bond: 'double' }, { vertex: 1, label: 'CH(OR)₂', unit: 'backbone' }], subLabel: 'Ketone free [Q]' },
        ],
        shortCaption: 'Aldehyde reacts faster than ring ketone, protecting C—CHO during Grignard addition.',
      },
      {
        id: 'pyq185-s2',
        stepNumber: 2,
        title: 'MeMgI Adds to Ketone (+ H₃O⁺ Deprotection → [R]), Then NaBH₄ → Diol [S]',
        items: [
          { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: 'Me, OH', unit: 'incoming' }, { vertex: 1, label: 'CHO', unit: 'reagent' }], subLabel: '[R]' },
          { kind: 'arrow', top: 'NaBH₄ / H₂O', topUnit: 'incoming' },
          { kind: 'ring', size: 5, substituents: [{ vertex: 0, label: 'Me, OH', unit: 'incoming' }, { vertex: 1, label: 'CH₂OH', unit: 'reagent' }], subLabel: '0.1 mol = 13 g!' },
        ],
        shortCaption: 'S = C₇H₁₄O₂ → 7(12)+14+32 = 130 g/mol, so 0.1 mol weighs 13 g.',
      },
    ],
  },

  // PYQ-186: Phenol -> conc. H2SO4 -> A (7 O) -> conc. HNO3 -> B (7 O) -> Sum = 14
  'u9-pyq-186': {
    kind: 'transformation',
    id: 'mcq-pyq-186',
    title: 'Oxygen Atom Count: Phenol-2,4-disulfonic Acid [A, 7 O] + Picric Acid [B, 7 O] = 14',
    kicker: 'Count Every Oxygen Carefully: A = 1(—OH) + 2×3(—SO₃H) = 7 · B = 1(—OH) + 3×2(—NO₂) = 7',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: 'Phenol' },
      { kind: 'arrow', top: 'conc. H₂SO₄', topUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'SO₃H', unit: 'reactiveSite' }, { vertex: 3, label: 'SO₃H', unit: 'reactiveSite' }], subLabel: 'A = 7 O atoms' },
      { kind: 'arrow', top: 'conc. HNO₃', topUnit: 'incoming' },
      { kind: 'badge', title: 'Picric Acid [B] = 7 O', subtitle: 'Total Sum A + B = 7 + 7 = 14', tone: 'teal' },
    ],
    shortCaption: 'Sulfonation installs two —SO₃H groups (A = 7 O) and conc. HNO₃ yields trinitrophenol (B = 7 O), totaling 14 oxygen atoms.',
  },

  // PYQ-187: 7a-methyloctahydroinden-1-ol + HBr -> 1,2-Me shift -> 1,2-H- shift -> 6 alpha-H = 7 hyperconjugation structures
  'u9-pyq-187': {
    kind: 'mechanism',
    id: 'mcq-pyq-187',
    title: 'Sequential 1,2-Me & 1,2-H⁻ Shifts Give 3° Bicyclic Cation (6 α-H) → 7 Hyperconjugation Structures',
    kicker: 'Count Contributing No-Bond Structures As (α-H Count) + 1 (Parent Carbocation) = 6 + 1 = 7',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: '2° Ring C⁺ (2 α-H)', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: '1,2-Me → 1,2-H⁻', topUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: '3° Bridgehead C⁺ (6 α-H)', unit: 'incoming' }], subLabel: '6 + 1 = 7' },
      ],
    },
    rows: [
      {
        id: 'pyq187-s1',
        stepNumber: 1,
        title: 'First Shift (1,2-Methyl): 2° Cation Upgrades to 3° Bridgehead Cation (4 α-H)',
        items: [
          { kind: 'linear', segments: [{ text: 'C7a(Me)—C1⁺H (2 α-H)', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '1,2-Me shift', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'C7a⁺—CH(Me) (4 α-H)', unit: 'proton' }] },
        ],
        shortCaption: 'Relieves C1 secondary instability while preserving 4 α-H neighbors.',
      },
      {
        id: 'pyq187-s2',
        stepNumber: 2,
        title: 'Second Shift (1,2-Hydride): Moves Charge Onto Methyl-Bearing C1 With 6 α-H Neighbors',
        items: [
          { kind: 'linear', segments: [{ text: 'C7a⁺', unit: 'proton', anchor: 'c7a', bondAfter: 'single' }, { text: 'C1(Me)', unit: 'incoming', bondAfter: 'single', bondAnchor: 'c1h' }, { text: 'H', unit: 'proton' }] },
          { kind: 'arrow', top: '1,2-H⁻', topUnit: 'proton' },
          { kind: 'badge', title: 'C1⁺(Me) = 6 α-H', subtitle: '3(Me)+2(CH₂)+1(CH) → 7 total', tone: 'teal' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'c1h' }, to: { item: 0, anchor: 'c7a' }, bend: 'up' },
        ],
        shortCaption: 'Including the parent canonical structure (+1) makes 6 + 1 = 7 hyperconjugative structures.',
      },
    ],
  },

  // PYQ-188: 4-hydroxybutanal (y mol) + CH3MgBr (x mol) -> pentane-1,4-diol => x/y = 2
  'u9-pyq-188': {
    kind: 'mechanism',
    id: 'mcq-pyq-188',
    title: 'Unprotected Hydroxyaldehyde Needs 2 eq CH₃MgBr (x / y = 2): 1 Acid–Base + 1 Carbonyl Addition',
    kicker: '1st Mole Sacrificed Quenching Primary —OH (CH₄↑) Even Though Workup Restores It; 2nd Mole Attacks —CHO',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'HO(CH₂)₃CHO (y)', unit: 'backbone' }] },
        { kind: 'arrow', top: 'x = 2y CH₃MgBr', topUnit: 'incoming', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'HO(CH₂)₃CH(OH)Me', unit: 'reagent' }], subLabel: 'x / y = 2' },
      ],
    },
    rows: [
      {
        id: 'pyq188-s1',
        stepNumber: 1,
        title: 'Eq 1 (Acid–Base): Methyl Anion Abstracting Acidic O—H Evolves Methane Gas',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', anchor: 'me1', bondAfter: 'single' }, { text: 'MgBr', unit: 'backbone' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H', unit: 'proton', anchor: 'oh', bondAfter: 'cleave', bondUnit: 'proton' }, { text: 'O(CH₂)₃CHO', unit: 'backbone' }] },
          { kind: 'arrow', top: '−CH₄↑', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'BrMgO(CH₂)₃CHO', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me1' }, to: { item: 2, anchor: 'oh' }, bend: 'up' },
        ],
        shortCaption: 'First equivalent cannot reach the aldehyde while the free O—H proton remains.',
      },
      {
        id: 'pyq188-s2',
        stepNumber: 2,
        title: 'Eq 2 (Addition): Second MeMgBr Attacks —CHO → Workup Restores Both —OH Groups',
        items: [
          { kind: 'linear', segments: [{ text: 'MeMgBr', unit: 'incoming', anchor: 'me2' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'BrMgO(CH₂)₃—', unit: 'backbone' }, { text: 'CHO', unit: 'reagent', anchor: 'ald' }] },
          { kind: 'arrow', top: 'then H₃O⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Pentane-1,4-diol', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me2' }, to: { item: 2, anchor: 'ald' }, bend: 'up' },
        ],
        shortCaption: 'Stoichiometry is cleanly x / y = 2.',
      },
    ],
  },

  // PYQ-189: Eugenol C10H12O2 tests -> 4 pi-bonds
  'u9-pyq-189': {
    kind: 'gallery',
    id: 'mcq-pyq-189',
    title: 'Decoding Eugenol (C₁₀H₁₂O₂, DU = 5): 1 Ring + 4 π-Bonds (3 Aromatic + 1 Allylic C=C)',
    kicker: 'Each Chemical Test Identifies a Motif; Subtracting the Benzene Ring (1) From IHD = 5 Gives 4 π-Bonds',
    groups: [
      {
        id: 'pyq189-clues',
        heading: 'Three Diagnostic Clues Converge on 4-Allyl-2-methoxyphenol',
        subtotalLabel: 'IHD = 5 → 4 π',
        cards: [
          {
            id: 'pyq189-aroh',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'OMe', unit: 'incoming' }] },
            name: 'FeCl₃ (+) & HI → CH₃I',
            countBadge: '3 Aromatic π-bonds',
            highlight: true,
            note: 'Confirms phenolic —OH + aryl methyl ether (1 ring + 3 π).',
          },
          {
            id: 'pyq189-cc',
            molecule: { kind: 'linear', segments: [{ text: 'Ar—CH₂—', unit: 'backbone' }, { text: 'CH=CH₂', unit: 'incoming' }] },
            name: 'KMnO₄ / NaOH Isomerizes',
            countBadge: '+1 Alkene π-bond',
            highlight: true,
            note: 'Allyl arm shifts into conjugation (isoeugenol) → total = 4 π-bonds!',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total π-Bonds in A', formula: 'DU (5) − Rings (1) =', value: '4' },
    shortCaption: 'Degree of unsaturation of C₁₀H₁₂O₂ is 5; removing the single benzene ring leaves 4 π-bonds.',
  },

  // PYQ-190: Benzene -> Oleum (60%) -> NaOH/H+ (50%) -> Phenol = 30% overall yield
  'u9-pyq-190': {
    kind: 'transformation',
    id: 'mcq-pyq-190',
    title: 'Sequential Reaction Yields Multiply: 60% Sulfonation × 50% Alkali Fusion = 30% Overall',
    kicker: 'Starting With 1.00 mol Benzene Leaves 0.60 mol PhSO₃H, Half of Which Converts to 0.30 mol Phenol',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [], subLabel: '1.00 mol Benzene' },
      { kind: 'arrow', top: 'Oleum (60%)', topUnit: 'proton' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'SO₃H', unit: 'reactiveSite' }], subLabel: '0.60 mol' },
      { kind: 'arrow', top: 'NaOH / H⁺ (50%)', topUnit: 'incoming' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: '0.30 mol = 30%' },
    ],
    shortCaption: 'Never average sequential yields—multiply step efficiencies (0.60 × 0.50 = 0.30 → 30%).',
  },

  // PYQ-191: Chiral alcohols with C4H10O -> 1
  'u9-pyq-191': {
    kind: 'gallery',
    id: 'mcq-pyq-191',
    title: 'Exhaustive C₄H₁₀O Alcohol Roster: Only Butan-2-ol Has a Chiral Center → Count = 1',
    kicker: 'Count Chiral Alcohol Constitutions (1), Distinguish Carefully From Enantiomeric Pair Count (2)',
    groups: [
      {
        id: 'pyq191-chiral',
        heading: 'Chiral C₄H₁₀O Alcohol',
        subtotalLabel: '1 chiral alcohol',
        cards: [
          {
            id: 'pyq191-b2',
            molecule: { kind: 'tetrahedral', chiralStar: true, top: { text: 'OH', unit: 'reagent' }, left: { text: 'Me', unit: 'backbone' }, right: { text: 'Et', unit: 'incoming' }, bottom: { text: 'H', unit: 'proton' } },
            name: 'Butan-2-ol*',
            chiralStars: 1,
            countBadge: '4 Distinct Groups ✓',
            highlight: true,
          },
        ],
      },
      {
        id: 'pyq191-achiral',
        heading: 'All Other Three C₄H₉OH Isomers (Achiral)',
        subtotalLabel: '3 achiral',
        cards: [
          { id: 'pyq191-b1', molecule: { kind: 'linear', segments: [{ text: 'Bu—OH', unit: 'backbone' }] }, name: 'Butan-1-ol', countBadge: '2× H per CH₂ ✗' },
          { id: 'pyq191-ib', molecule: { kind: 'linear', segments: [{ text: 'Me₂CHCH₂OH', unit: 'backbone' }] }, name: '2-Me-propan-1-ol', countBadge: '2× CH₃ ✗' },
          { id: 'pyq191-tb', molecule: { kind: 'linear', segments: [{ text: 'Me₃C—OH', unit: 'backbone' }] }, name: '2-Me-propan-2-ol', countBadge: '3× CH₃ ✗' },
        ],
      },
    ],
    totalSummary: { label: 'Chiral Alcohols (C₄H₁₀O)', formula: 'Only Butan-2-ol =', value: '1' },
    shortCaption: 'Out of 4 C₄H₁₀O structural alcohols, only butan-2-ol has an asymmetric carbon → 1.',
  },

  // PYQ-192: Cyclohexanol -> K2Cr2O7 -> PhMgBr -> H2O -> H+/Δ -> 1-phenylcyclohexene (8 sp2 C)
  'u9-pyq-192': {
    kind: 'mechanism',
    id: 'mcq-pyq-192',
    title: 'Cyclohexanol → Ketone → PhMgBr → Dehydration Gives 1-Phenylcyclohexene (8 sp² Carbons)',
    kicker: '6 sp² Carbons in Phenyl Ring + 2 sp² Carbons Across Conjugated Cyclohexene C=C = 8 sp² Carbons',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'Cr(VI) → PhMgBr → H⁺, Δ', topUnit: 'reagent' },
        { kind: 'ring', size: 6, doubleEdges: [0], substituents: [{ vertex: 0, label: 'Ph (6 sp²)', unit: 'incoming' }], subLabel: '6 + 2 = 8 sp² C' },
      ],
    },
    rows: [
      {
        id: 'pyq192-s1',
        stepNumber: 1,
        title: 'K₂Cr₂O₇/H⁺ Oxidizes to Cyclohexanone; PhMgBr + H₂O Gives 1-Phenylcyclohexanol',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: '=O', unit: 'reagent', bond: 'double' }] },
          { kind: 'arrow', top: '1. PhMgBr  2. H₂O', topUnit: 'incoming' },
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'Ph, OH', unit: 'reagent' }] },
        ],
        shortCaption: 'Builds tertiary benzylic alcohol primed for rapid acid dehydration.',
      },
      {
        id: 'pyq192-s2',
        stepNumber: 2,
        title: 'Acid Dehydration Installs Ring Alkene Conjugated With Phenyl Ring → Count sp² C',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: 'Ph, OH', unit: 'reagent' }] },
          { kind: 'arrow', top: 'H⁺, heat (−H₂O)', topUnit: 'proton' },
          { kind: 'ring', size: 6, doubleEdges: [0], substituents: [{ vertex: 0, label: 'Ph (6 sp²)', unit: 'incoming' }], subLabel: 'C1=C2 (+2 sp²) = 8' },
        ],
        shortCaption: 'C3–C6 stay tetrahedral sp³; only C1, C2, and all 6 phenyl carbons are sp² (2 + 6 = 8).',
      },
    ],
  },

  // PYQ-193: Phenol + conc. HNO3 -> Picric acid C = 7 O atoms
  'u9-pyq-193': {
    kind: 'transformation',
    id: 'mcq-pyq-193',
    title: 'Steam-Test Clues Identify Phenol [P] → Conc. HNO₃ Yields Picric Acid [C] With 7 Oxygen Atoms',
    kicker: 'Steam-Volatile A (o-NO₂PhOH) + Intermolecular B (p-NO₂PhOH) Confirm P = Phenol; C = C₆H₃N₃O₇ → 7 O',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: 'Phenol [P]' },
      { kind: 'arrow', top: 'conc. HNO₃', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH (1 O)', unit: 'reagent' },
          { vertex: 1, label: 'NO₂', unit: 'incoming' },
          { vertex: 3, label: 'NO₂', unit: 'incoming' },
          { vertex: 5, label: 'NO₂', unit: 'incoming' },
        ],
        subLabel: 'Picric acid [C] · 7 O atoms',
      },
    ],
    shortCaption: 'Check the compound asked: C is trinitrophenol (1 + 3×2 = 7 oxygens), not mononitrophenol A/B (3 oxygens).',
  },

  // PYQ-194: Ethyl ethanoate + MeMgBr -> 2-methylpropan-2-ol = 2 equivalents
  'u9-pyq-194': {
    kind: 'mechanism',
    id: 'mcq-pyq-194',
    title: 'Ester-to-3°-Alcohol Requires 2 Equivalents CH₃MgBr (SₙAE Acyl Substitution + Ketone Addition)',
    kicker: 'Leaving Ethoxide Exits As Neutral Mg(OEt)Br Without An Acidic Proton, Consuming Exactly 2 eq MeMgBr',
    overallReaction: {
      items: [
        { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'OEt', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
        { kind: 'arrow', top: '2 eq CH₃MgBr', topUnit: 'incoming', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'Me₃C—OH', unit: 'reagent' }], subLabel: '2 equivalents' },
      ],
    },
    rows: [
      {
        id: 'pyq194-s1',
        stepNumber: 1,
        title: 'Eq 1 Displaces —OEt via Tetrahedral Intermediate to Form Acetone',
        items: [
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'OEt', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reagent', bond: 'double', anchor: 'c1' } },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'MeMgBr', unit: 'incoming', anchor: 'me1' }] },
          { kind: 'arrow', top: '−EtOMgBr', topUnit: 'reactiveSite' },
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'incoming' }, top: { text: 'O', unit: 'reagent', bond: 'double' }, subLabel: 'Acetone' },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me1' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: 'First CH₃MgBr converts ethyl ethanoate cleanly into acetone.',
      },
      {
        id: 'pyq194-s2',
        stepNumber: 2,
        title: 'Eq 2 Adds to Acetone Carbonyl → Acidic Workup Yields 2-Methylpropan-2-ol',
        items: [
          { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double', anchor: 'c2' } },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'MeMgBr', unit: 'incoming', anchor: 'me2' }] },
          { kind: 'arrow', top: 'H₃O⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'Me₃C—OH', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me2' }, to: { item: 0, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Total CH₃MgBr consumed = 2 equivalents per mole of ester.',
      },
    ],
  },

  // PYQ-195: Phenol + CHCl3 / NaOH -> Salicylaldehyde (C7H6O2, M=122) -> %C = 69%
  'u9-pyq-195': {
    kind: 'transformation',
    id: 'mcq-pyq-195',
    title: 'Reimer–Tiemann Product Salicylaldehyde (C₇H₆O₂, M = 122) → 84/122 × 100 = 69% Carbon',
    kicker: 'Count Both Ring & Aldehyde Carbons (7 × 12 = 84 g C) Against Molar Mass 122 g/mol → 68.85% ≈ 69%',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
      { kind: 'arrow', top: 'CHCl₃, aq. NaOH', topUnit: 'incoming' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'CHO', unit: 'incoming' }], subLabel: 'C₇H₆O₂ (84/122 = 69% C)' },
    ],
    shortCaption: 'M(C₇H₆O₂) = 84 + 6 + 32 = 122 g/mol, giving 68.85% → 69% carbon by mass.',
  },

  // PYQ-196: Multi-Select 3° alcohol with excess CH3MgBr -> A, C, D (B stops at ketone)
  'u9-pyq-196': {
    kind: 'gallery',
    id: 'mcq-pyq-196',
    title: 'Multi-Select With Excess CH₃MgBr: Esters & Ketones Reach 3° Alcohols (A, C, D); Nitrile B Stops!',
    kicker: 'Nitriles (—C≡N) Hydrolyze Only to Ketones After 1 Addition; Phenolic —OH in C Simply Consumes 1 Extra Eq',
    groups: [
      {
        id: 'pyq196-yes',
        heading: 'Form 3° Alcohols With Excess CH₃MgBr (Correct: A, C, D)',
        subtotalLabel: '3 substrates',
        cards: [
          {
            id: 'pyq196-a',
            molecule: { kind: 'linear', segments: [{ text: 'CH₃COOPh', unit: 'reagent' }] },
            name: 'A · Phenyl acetate ✓',
            countBadge: 'Ester → t-BuOH',
            highlight: true,
          },
          {
            id: 'pyq196-c',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'backbone' }, { vertex: 2, label: 'COMe', unit: 'reagent' }] },
            name: 'C · 3-OH-acetophenone ✓',
            countBadge: '1 eq OH + 1 eq C=O → 3°',
            highlight: true,
          },
          {
            id: 'pyq196-d',
            molecule: { kind: 'ring', size: 6, doubleEdges: [2], substituents: [{ vertex: 0, label: '=O', unit: 'reagent', bond: 'double' }, { vertex: 3, label: '=O', unit: 'reagent', bond: 'double' }] },
            name: 'D · 1,4-Naphthoquinone ✓',
            countBadge: '2× Ketone → 3° Diol',
            highlight: true,
          },
        ],
      },
      {
        id: 'pyq196-no',
        heading: 'Fails to Reach 3° Alcohol (Stops at Methyl Ketone)',
        subtotalLabel: '1 substrate',
        cards: [
          {
            id: 'pyq196-b',
            molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CN', unit: 'reactiveSite' }, { vertex: 1, label: 'C≡CH', unit: 'backbone' }, { vertex: 3, label: 'CH₂OEt', unit: 'backbone' }] },
            name: 'B · Benzonitrile ✗',
            countBadge: '—C≡N → Ketone only',
          },
        ],
      },
    ],
    totalSummary: { label: 'Correct Choices', formula: 'Produce 3° ROH =', value: 'A, C, D' },
    shortCaption: 'Esters (A), hydroxyketones (C), and quinones (D) reach 3° alcohols; nitrile B halts cleanly at the imine → ketone.',
  },

  // PYQ-197: Multi-Select: Reacts with EtMgBr AND Decolourises Bromine Water -> B & C
  'u9-pyq-197': {
    kind: 'ladder',
    id: 'mcq-pyq-197',
    title: 'Dual Screen (EtMgBr + Br₂/H₂O): Both Conditions Pass ONLY for B & C',
    kicker: 'Substrate Needs (1) Acidic —OH or Electrophilic —CN/—CO₂Me for EtMgBr AND (2) Non-Aromatic C=C for Br₂ Water',
    mode: 'matrix',
    reagents: [
      { id: 'etmgbr', label: '+ EtMgBr', subLabel: 'Acid H or C=O/CN', tone: 'reagent' },
      { id: 'br2', label: '+ Br₂ / H₂O', subLabel: 'Non-arom. C=C?', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-a',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'backbone' }, { vertex: 1, label: 'CH=CH₂', unit: 'incoming' }] },
        label: 'A · 2-MeO-styrene',
        outcomes: {
          etmgbr: { status: 'inert', productLabel: 'Inert to EtMgBr ✗' },
          br2: { status: 'reacts', productLabel: 'Vinyl C=C decolourises' },
        },
      },
      {
        id: 't-b',
        molecule: { kind: 'ring', size: 6, doubleEdges: [0, 2], substituents: [{ vertex: 0, label: 'CN', unit: 'reagent' }, { vertex: 5, label: 'CH₂CO₂Me', unit: 'reagent' }] },
        label: 'B · Diene-CN-ester ✓',
        outcomes: {
          etmgbr: { status: 'reacts', productLabel: 'Attacks —CN & Ester ✓' },
          br2: { status: 'reacts', productLabel: 'Diene C=C decolourises ✓' },
        },
      },
      {
        id: 't-c',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'CH=CH₂', unit: 'incoming' }] },
        label: 'C · 2-Vinylphenol ✓',
        outcomes: {
          etmgbr: { status: 'reacts', productLabel: 'O—H gives C₂H₆↑ ✓' },
          br2: { status: 'reacts', productLabel: 'Vinyl C=C (+ ring) ✓' },
        },
      },
      {
        id: 't-d',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CN', unit: 'reagent' }, { vertex: 1, label: 'COMe', unit: 'reagent' }] },
        label: 'D · 2-Ac-benzonitrile',
        outcomes: {
          etmgbr: { status: 'reacts', productLabel: 'Attacks C=O & —CN ✓' },
          br2: { status: 'inert', productLabel: 'Zero alkene C=C ✗' },
        },
      },
    ],
    shortCaption: 'Check both reagent tabs: A fails EtMgBr and D fails cold Br₂/H₂O, leaving B and C as the dual-positive choices.',
  },
};

export function registerUnit9PyqPart4McqVisuals(): void {
  registerMcqVisuals(UNIT9_PYQ_PART4_MCQ_VISUALS);
}
