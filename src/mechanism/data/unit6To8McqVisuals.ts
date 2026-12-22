/**
 * Wave 3 — Batch 3B: All 34 Units 6, 7 & 8 MCQ Visual Solutions
 * - Unit 6 (11 MCQs): Dihalocarbenes, Stereospecific Cyclopropanation & Carbylamine Test
 * - Unit 7 (13 MCQs): Reimer–Tiemann, Abnormal Ring Expansion, Kolbe–Schmitt & Aspirin Tests
 * - Unit 8 (10 MCQs): Cumene Hydroperoxide 1,2-Aryl Shift & Baeyer–Villiger Migratory Aptitude
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT6_TO_8_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 6 · CARBENES, CYCLOPROPANATION & CARBYLAMINE (11 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // Q165: Singlet Dihalocarbene Stability Ladder
  'q165-halocarbene-stability': {
    kind: 'ladder',
    id: 'mcq-q165-carbene',
    title: 'Singlet Dihalocarbene Stability: 2pπ–2pπ Back-Bonding Beats −I!',
    kicker: 'Empty 2p Orbital on Carbon Matches Best With Same-Size Fluorine 2p Lone Pairs',
    mode: 'ranked',
    directionLabel: 'Most Stable (:CF₂) → Least Stable (:CI₂)',
    rungs: [
      {
        id: 'q165-r1',
        molecule: { kind: 'linear', segments: [{ text: ':CF₂', unit: 'reagent' }] },
        label: 'Difluorocarbene (:CF₂)',
        metric: '2p–2p overlap (best!)',
        strength: 96,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'q165-r2',
        molecule: { kind: 'linear', segments: [{ text: ':CCl₂', unit: 'incoming' }] },
        label: 'Dichlorocarbene (:CCl₂)',
        metric: '2p–3p overlap (moderate)',
        strength: 68,
        tone: 'incoming',
      },
      {
        id: 'q165-r3',
        molecule: { kind: 'linear', segments: [{ text: ':CBr₂', unit: 'backbone' }] },
        label: 'Dibromocarbene (:CBr₂)',
        metric: '2p–4p overlap (weak)',
        strength: 42,
        tone: 'backbone',
      },
      {
        id: 'q165-r4',
        molecule: { kind: 'linear', segments: [{ text: ':CI₂', unit: 'reactiveSite' }] },
        label: 'Diiodocarbene (:CI₂)',
        metric: '2p–5p mismatch (weakest)',
        strength: 20,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Halogen lone pairs donate into the empty carbon 2p orbital; 2p–2p overlap gives the strict stability order :CF₂ > :CCl₂ > :CBr₂ > :CI₂.',
  },

  // Q165b: Selective α-Elimination of CHFClBr → :CFCl (Mechanism!)
  'q165b-chfclbr-elimination': {
    kind: 'mechanism',
    id: 'mcq-q165b-chfclbr',
    title: 'CHFClBr + KOH → Ejects Best Leaving Group Br⁻ to Form :CFCl!',
    kicker: 'Weakest C—Br Bond Breaks Selectively While Fluorine Stabilizes :CFCl',
    overallReaction: {
      items: [
        {
          kind: 'tetrahedral',
          top: { text: 'H', unit: 'proton' },
          left: { text: 'F', unit: 'reagent' },
          right: { text: 'Cl', unit: 'incoming' },
          bottom: { text: 'Br', unit: 'reactiveSite' },
        },
        { kind: 'arrow', top: 'aq. KOH, Δ', topUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: ':CFCl', unit: 'reagent' }], subLabel: '+ KBr + H₂O' },
      ],
    },
    rows: [
      {
        id: 'q165b-s1',
        stepNumber: 1,
        title: 'OH⁻ Strips Acidic H⁺, Then Rate-Determining Br⁻ Loss Gives :CFCl',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: '⁻C(F)(Cl)', unit: 'reagent', bondAfter: 'single', bondUnit: 'reactiveSite', anchor: 'cCar', bondAnchor: 'cBr' },
              { text: 'Br', unit: 'reactiveSite', anchor: 'brAtom' },
            ],
            subLabel: 'Carbanion',
          },
          { kind: 'arrow', top: 'RDS: −Br⁻', topUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: ':CFCl', unit: 'reagent' }], subLabel: 'Singlet (2p–2p F)' },
          { kind: 'plus' },
          { kind: 'reagent', text: 'Br⁻', unit: 'reactiveSite' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cBr', dx: 0, dy: -6 }, to: { item: 0, anchor: 'brAtom', dx: -2, dy: -10 }, bend: 'up' },
        ],
        shortCaption: 'After fast OH⁻ deprotonation, breaking the weakest C—Br bond ejects Br⁻ fastest, leaving singlet :CFCl stabilized by 2p–2p F donation.',
      },
    ],
    traceLegend: ['proton', 'reagent', 'incoming', 'reactiveSite', 'electrons'],
  },

  // Q165c: Electronic Structure & Reactivity of Singlet :CCl₂ (Compare!)
  'q165c-singlet-vs-triplet': {
    kind: 'compare',
    id: 'mcq-q165c-singlet',
    title: 'Singlet :CCl₂ vs Triplet Carbene: Bent sp², Paired Electrons & 6e⁻ Electrophile',
    kicker: 'Zero Unpaired Electrons = Diamagnetic Sextet Carbene That Attacks π-Bonds Syn',
    branches: [
      {
        id: 'q165c-br1',
        title: 'Singlet :CCl₂ (From CHCl₃/KOH)',
        reagentTag: 'sp² · Bent ~109° · Diamagnetic',
        verdict: 'favored',
        verdictLabel: '6e⁻ Sextet Electrophile ✓',
        items: [
          { kind: 'badge', title: 'sp² Lone Pair (2e⁻ paired)', subtitle: '+ Empty 2p orbital', tone: 'teal' },
        ],
        shortNote: 'All electrons paired (diamagnetic); vacant 2p orbital attacks C=C syn in 1 step.',
      },
      {
        id: 'q165c-br2',
        title: 'Triplet Carbene (Not :CCl₂ Ground)',
        reagentTag: 'sp · Near-linear · Paramagnetic',
        verdict: 'blocked',
        verdictLabel: 'Diradical (2 Unpaired e⁻) ✗',
        items: [
          { kind: 'badge', title: '2 Parallel Unpaired e⁻', subtitle: 'Stepwise radical addition', tone: 'crimson' },
        ],
        shortNote: 'Dihalocarbenes favor the singlet ground state due to Cl lone-pair back-bonding.',
      },
    ],
    shortCaption: 'Singlet :CCl₂ is bent (sp², ~109°), diamagnetic (paired non-bonding e⁻), and an electron-deficient 6e⁻ electrophile with an empty 2p orbital.',
  },

  // Q165d: Isotopic D₂O Evidence for CHCl₃ / NaOD E1cb Mechanism (Mechanism!)
  'q165d-chcl3-koh-electrophile': {
    kind: 'mechanism',
    id: 'mcq-q165d-d2o',
    title: 'D₂O Exchange Proof: CHCl₃ ⇌ ⁻CCl₃ Carbanion Reversibility!',
    kicker: 'Rapid H/D Exchange to CDCl₃ Proves Fast Deprotonation Before Slow Cl⁻ Loss',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'CHCl₃', unit: 'backbone' }] },
        { kind: 'arrow', top: 'NaOD / D₂O', topUnit: 'proton', bottom: 'Fast exchange!', bottomUnit: 'reagent' },
        { kind: 'linear', segments: [{ text: 'CDCl₃', unit: 'proton' }], subLabel: 'Via ⁻CCl₃ intermediate' },
      ],
    },
    rows: [
      {
        id: 'q165d-s1',
        stepNumber: 1,
        title: 'Fast Reversible Carbanion Formation + D⁺ Capture Before Slow Cl⁻ Loss',
        items: [
          { kind: 'reagent', text: 'DO', unit: 'proton', charge: '-', lonePair: 'right', anchor: 'od' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone', anchor: 'hAtom', bondAnchor: 'chBond' },
              { text: 'CCl₃', unit: 'backbone', anchor: 'ccl3' },
            ],
          },
          { kind: 'arrow', top: 'Fast ⇌', topUnit: 'reagent', bottom: 'D₂O → CDCl₃', bottomUnit: 'proton' },
          { kind: 'reagent', text: '⁻CCl₃', unit: 'reagent', anchor: 'carbanion' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'od', dx: 12, dy: -2 }, to: { item: 2, anchor: 'hAtom', dx: -4, dy: -8 }, bend: 'up' },
          { from: { item: 2, anchor: 'chBond', dx: 0, dy: 4 }, to: { item: 2, anchor: 'ccl3', dx: -6, dy: 8 }, bend: 'down' },
        ],
        shortCaption: 'Because Cl⁻ loss is rate-determining, discrete ⁻CCl₃ lives long enough to grab D⁺ from D₂O (forming CDCl₃), ruling out concerted E2-like α-loss.',
      },
    ],
    traceLegend: ['backbone', 'proton', 'reagent', 'electrons'],
  },

  // Q166: Carbylamine Test Screening Gallery
  'q166-carbylamine-screen': {
    kind: 'gallery',
    id: 'mcq-q166-carbyl',
    title: 'Carbylamine Test (CHCl₃ / alc. KOH): Strictly Specific for 1° Amines!',
    kicker: 'Aliphatic & Aromatic 1° Amines Form Foul Isocyanides; 2°, 3° & Amides Fail',
    groups: [
      {
        id: 'q166-g1',
        heading: 'Nitrogen Substrates Screened With Warm CHCl₃ / Alc. KOH',
        subtotalLabel: '2 positive · 2 negative',
        cards: [
          {
            id: 'q166-c1',
            name: 'tert-Butylamine (1°)',
            countBadge: 'Positive ✓',
            molecule: { kind: 'linear', segments: [{ text: 't-Bu—N⁺≡C⁻', unit: 'reagent' }] },
            note: '1° amine → isocyanide',
          },
          {
            id: 'q166-c2',
            name: 'p-Toluidine (1° ArNH₂)',
            countBadge: 'Positive ✓',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'N⁺≡C⁻', unit: 'reagent' },
                { vertex: 3, label: 'Me', unit: 'backbone' },
              ],
            },
            note: '1° aryl amine passes!',
          },
          {
            id: 'q166-c3',
            name: 'N-Methylaniline (2°)',
            countBadge: 'Negative ✗',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [{ vertex: 0, label: 'NHMe', unit: 'reactiveSite' }],
            },
            note: '2° amine (only 1 N—H)',
          },
          {
            id: 'q166-c4',
            name: 'Benzamide (Amide)',
            countBadge: 'Negative ✗',
            molecule: {
              kind: 'carbonyl',
              left: { text: 'Ph', unit: 'backbone' },
              right: { text: 'NH₂', unit: 'reactiveSite' },
              top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
            },
            note: 'Amide resonance blocks!',
          },
        ],
      },
    ],
    totalSummary: { label: 'Positive Carbylamine Substrates', value: 'tert-Butylamine & p-Toluidine' },
    shortCaption: 'Only primary amines (both 1° aliphatic tert-butylamine and 1° aromatic p-toluidine) convert into foul-smelling isocyanides; 2° amines and amides fail.',
  },

  // Q168: Aniline → Carbylamine → LiAlH₄ Reduction Sequence
  'q168-aniline-carbylamine': {
    kind: 'transformation',
    id: 'mcq-q168-aniline',
    title: 'Aniline + CHCl₃/KOH → Ph—NC [X] → LiAlH₄ → N-Methylaniline [Y]!',
    kicker: 'Nitrogen Remains Directly Bonded to Phenyl; Terminal Carbon Becomes —CH₃',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'NH₂', unit: 'reagent' }],
      },
      { kind: 'arrow', top: 'CHCl₃ / KOH', topUnit: 'incoming', bottom: 'Δ (Carbyl.)', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'N≡C', unit: 'incoming' }],
        subLabel: 'X (Ph—NC)',
      },
      { kind: 'arrow', top: 'LiAlH₄ / H₂O', topUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'NHMe', unit: 'reagent' }],
        subLabel: 'Y (2° Amine!)',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'proton'],
    shortCaption: 'Carbylamine converts aniline to phenyl isocyanide (Ph—NC), which LiAlH₄ reduces cleanly to the 2° amine N-methylaniline (Ph—NH—CH₃).',
  },

  // Q170: Nitrobenzene → Carbylamine → Acidic Hydrolysis Chain
  'q170-carbylamine-chain': {
    kind: 'transformation',
    id: 'mcq-q170-hydrolysis',
    title: 'Ph—NO₂ → Ph—NH₂ → Ph—NC + H₃O⁺ → Anilinium (PhNH₃⁺) + Formic Acid!',
    kicker: 'Isocyanides Hydrolyze Strictly in ACID (via Formanilide) to 1° Amine Salt + HCOOH',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'NO₂', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: '1. Sn/HCl', topUnit: 'proton', bottom: '2. CHCl₃/KOH', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'N≡C', unit: 'incoming' }],
      },
      { kind: 'arrow', top: '3. Excess H₃O⁺, Δ', topUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'NH₃⁺', unit: 'reagent' }],
        subLabel: '+ H—COOH!',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption: 'Sn/HCl + carbylamine gives Ph—NC; acidic hydrolysis breaks N≡C cleanly back to the anilinium ion (PhNH₃⁺) plus formic acid (HCOOH).',
  },

  // Q183: Stereospecific Syn-Addition of :CCl₂ to cis-2-Butene (Compare!)
  'q183-cis-butene-ccl2': {
    kind: 'compare',
    id: 'mcq-q183-cis',
    title: 'Singlet :CCl₂ + cis-2-Butene → 100% cis Meso Cyclopropane (1 Product)!',
    kicker: 'Concerted 1-Step Syn-Addition Locks Both Methyls on the Same Face → Mirror Plane!',
    branches: [
      {
        id: 'q183-br1',
        title: 'Formed: cis-2,3-Me (Both Wedge)',
        reagentTag: 'Concerted syn-cheletropic ✓',
        verdict: 'favored',
        verdictLabel: '1 Meso Product (Achiral)',
        items: [
          { kind: 'alkene', tl: { text: 'Me', unit: 'incoming' }, tr: { text: 'Me', unit: 'incoming' }, bl: { text: 'H' }, br: { text: 'H' } },
          { kind: 'arrow', top: ':CCl₂ (syn)', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 3,
            substituents: [
              { vertex: 0, label: 'Cl₂', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
              { vertex: 2, label: 'Me', unit: 'incoming', bond: 'wedge' },
            ],
            subLabel: 'Internal σ plane',
          },
        ],
        shortNote: 'Mirror plane slices CCl₂ and mid-C2—C3 → optically inactive (meso).',
      },
      {
        id: 'q183-br2',
        title: 'Blocked: trans Isomer',
        reagentTag: 'Requires rotation (triplet only)',
        verdict: 'blocked',
        verdictLabel: '0% Formed! ✗',
        items: [
          { kind: 'badge', title: 'No Free Rotation', subtitle: 'Single concerted TS', tone: 'crimson' },
        ],
        shortNote: 'Singlet :CCl₂ forms both C—C bonds simultaneously without an open radical.',
      },
    ],
    shortCaption: 'Singlet :CCl₂ adds concertedly syn to cis-2-butene, freezing both methyls cis to yield a single achiral meso cyclopropane.',
  },

  // Q184: Stereospecific Syn-Addition of :CCl₂ to trans-2-Butene (Compare!)
  'q184-trans-butene-ccl2': {
    kind: 'compare',
    id: 'mcq-q184-trans',
    title: 'Singlet :CCl₂ + trans-2-Butene → Racemic (±)-trans Cyclopropanes (2 Enantiomers)!',
    kicker: 'Trans Relationship Preserved; Top vs Bottom Face Attack Gives Equal (2R,3R) + (2S,3S)',
    branches: [
      {
        id: 'q184-br1',
        title: 'Top-Face Attack → (2R,3R)',
        reagentTag: '50% yield',
        verdict: 'favored',
        verdictLabel: 'Enantiomer 1',
        items: [
          {
            kind: 'ring',
            size: 3,
            substituents: [
              { vertex: 0, label: 'Cl₂', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'incoming', bond: 'wedge' },
              { vertex: 2, label: 'Me', unit: 'incoming', bond: 'dash' },
            ],
          },
        ],
        shortNote: 'No plane or center of symmetry → chiral enantiomer.',
      },
      {
        id: 'q184-br2',
        title: 'Bottom-Face Attack → (2S,3S)',
        reagentTag: '50% yield (equal rate)',
        verdict: 'favored',
        verdictLabel: 'Enantiomer 2 (± Racemic)',
        items: [
          {
            kind: 'ring',
            size: 3,
            substituents: [
              { vertex: 0, label: 'Cl₂', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'incoming', bond: 'dash' },
              { vertex: 2, label: 'Me', unit: 'incoming', bond: 'wedge' },
            ],
          },
        ],
        shortNote: '50:50 mixture of non-superimposable mirror images = (±) racemic.',
      },
    ],
    shortCaption: 'Concerted syn-addition to trans-2-butene preserves the trans geometry and creates a 50:50 racemic mixture of (2R,3R) and (2S,3S) enantiomers.',
  },

  // Q186: Regioselective Mono-Cyclopropanation of an Unsymmetrical Diene (Compare!)
  'q186-diene-regioselectivity': {
    kind: 'compare',
    id: 'mcq-q186-diene',
    title: '1 eq :CCl₂ Chooses the Electron-Rich Trisubstituted Alkene C4=C5!',
    kicker: 'Sextet :CCl₂ Is Electrophilic → Attacks the Higher-HOMO Double Bond Fastest',
    branches: [
      {
        id: 'q186-br1',
        title: 'C4=C5 (Trisubstituted Alkene)',
        reagentTag: '3 alkyl donors (+I / hyperconj.) ✓',
        verdict: 'favored',
        verdictLabel: 'Major Cyclopropane ✓',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₂=CHCH₂', unit: 'backbone', bondAfter: 'single' },
              { text: '[C3Cl₂(CMe₂)]', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Higher π-electron density reacts dramatically faster with electrophilic :CCl₂.',
      },
      {
        id: 'q186-br2',
        title: 'C1=C2 (Monosubstituted Alkene)',
        reagentTag: 'Only 1 alkyl group',
        verdict: 'blocked',
        verdictLabel: 'Left Intact! ✗',
        items: [
          { kind: 'badge', title: 'CH₂=CH— Stays Free', subtitle: 'Lower π-nucleophilicity', tone: 'crimson' },
        ],
        shortNote: '1 equivalent of :CCl₂ spares the terminal double bond completely.',
      },
    ],
    shortCaption: 'Because singlet :CCl₂ is strongly electrophilic, 1 equivalent cyclopropanates the electron-rich trisubstituted C4=C5 bond while leaving C1=C2 intact.',
  },

  // Q187: Bicyclic Ring Construction: Cyclohexene + CHCl₃ / KOH
  'q187-cyclohexene-ccl2': {
    kind: 'transformation',
    id: 'mcq-q187-cyclohexene',
    title: 'Cyclohexene + CHCl₃ / KOH → cis-7,7-Dichlorobicyclo[4.1.0]heptane!',
    kicker: 'Syn-Addition Builds a cis-Fused 6,3-Bicyclic System (Achiral Meso)',
    items: [
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [0],
      },
      { kind: 'arrow', top: 'CHCl₃ / aq. KOH', topUnit: 'reagent', bottom: '(:CCl₂ syn)', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: '—CCl₂—', unit: 'reagent' },
          { vertex: 1, label: 'cis bridge', unit: 'incoming' },
        ],
        subLabel: '7,7-Cl₂-bicyclo[4.1.0]heptane',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming'],
    shortCaption: 'Singlet :CCl₂ adds concertedly syn across cyclohexene C=C to construct meso cis-7,7-dichlorobicyclo[4.1.0]heptane.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 7 · PHENOLIC NAMED REACTIONS: REIMER–TIEMANN & KOLBE (13 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // Q171: Major Product & Electrophile in Reimer–Tiemann Formylation (Mechanism!)
  'q171-rt-electrophile': {
    kind: 'mechanism',
    id: 'mcq-q171-rt',
    title: 'Reimer–Tiemann: Phenoxide + Neutral :CCl₂ → Salicylaldehyde (Ortho Major)!',
    kicker: 'Na⁺ Chelation Steers :CCl₂ to Ortho C2; Base Hydrolyzes —CHCl₂ → —CHO',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
        },
        { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'reagent', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'CHO', unit: 'incoming' },
          ],
          subLabel: 'Salicylaldehyde',
        },
      ],
    },
    rows: [
      {
        id: 'q171-s1',
        stepNumber: 1,
        title: 'Activated Phenoxide Attacks Neutral Electrophile :CCl₂ at Ortho Carbon',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'O⁻', unit: 'reactiveSite', anchor: 'oxO' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: ':CCl₂', unit: 'incoming', anchor: 'carbene' },
          { kind: 'arrow', top: 'H⁺ taut. → OH⁻', topUnit: 'reagent', bottom: 'H₃O⁺', bottomUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'CHO', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'v1', dx: 6, dy: 0 }, to: { item: 2, anchor: 'carbene', dx: -8, dy: 4 }, bend: 'down' },
        ],
        shortCaption: 'Phenoxide attacks sextet :CCl₂ at C2 (chelated by Na⁺ + internal H-bond in product), then hydrolysis converts —CHCl₂ to —CHO.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
  },

  // Q173: Reimer–Tiemann Carboxylation Using CCl₄ / NaOH
  'q173-rt-ccl4-carboxylation': {
    kind: 'transformation',
    id: 'mcq-q173-ccl4',
    title: 'CCl₄ (4 Chlorines) Instead of CHCl₃ → Salicylic Acid After H₃O⁺!',
    kicker: 'Ortho —CCl₃ Hydrolyzes via Ortho-Triol (—C(OH)₃ − H₂O) Directly to —COOH',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: 'CCl₄ / aq. NaOH', topUnit: 'reagent', bottom: 'then H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'O⁻', unit: 'reactiveSite' },
          { vertex: 1, label: 'CCl₃', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: '3 OH⁻ − H₂O', topUnit: 'reagent', bottom: 'H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'incoming' },
        ],
        subLabel: 'Salicylic Acid',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption: 'Replacing CHCl₃ with CCl₄ installs an ortho —CCl₃ group that hydrolyzes in aqueous base + H₃O⁺ directly to salicylic acid.',
  },

  // Q175: Blocked-Position Cyclohexadienone Trap on p-Cresol
  'q175-pcresol-dienone': {
    kind: 'transformation',
    id: 'mcq-q175-pcresol',
    title: 'p-Cresol Para Attack Has Zero H to Lose → Cyclohexa-2,5-dien-1-one Trap!',
    kicker: 'Methyl Blocks Rearomatization, So —CCl₂⁻ Simply Grabs H⁺ to Form —CHCl₂!',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'O⁻', unit: 'reactiveSite' },
          { vertex: 3, label: 'Me', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: ':CCl₂ at C4', topUnit: 'reagent', bottom: 'H₂O quench', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        doubleEdges: [1, 4],
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'Me / CHCl₂', unit: 'incoming' },
        ],
        subLabel: 'Quaternary C4 (non-aromatic!)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption: 'When :CCl₂ attacks the methylated C4 carbon of p-cresol, no proton can depart to restore aromaticity, isolating the geminal dichloromethyl dienone.',
  },

  // Q177: Reimer–Tiemann Selectivity on 2,6-Dimethylphenol (Compare!)
  'q177-rt-blocked-26dimethyl': {
    kind: 'compare',
    id: 'mcq-q177-26di',
    title: 'Both Ortho Sites Blocked → :CCl₂ Steers to Open Para C4 → Para-Aldehyde!',
    kicker: 'C2 & C6 Carry Methyl Groups, Leaving C4 as the Only Rearomatizable Position',
    branches: [
      {
        id: 'q177-br1',
        title: 'Para Attack at Open C4 (Ar—H intact!)',
        reagentTag: 'Rearomatizes cleanly ✓',
        verdict: 'favored',
        verdictLabel: '4-Hydroxy-3,5-diMe-PhCHO',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 5, label: 'Me', unit: 'backbone' },
              { vertex: 3, label: 'CHO', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'C4 proton leaves to restore aromaticity → para-hydroxybenzaldehyde.',
      },
      {
        id: 'q177-br2',
        title: 'Blocked Ortho C2 / C6 Sites',
        reagentTag: 'No ortho H to eliminate ✗',
        verdict: 'blocked',
        verdictLabel: 'No Ortho Aldehyde!',
        items: [
          { kind: 'badge', title: 'Methyls Block C2 & C6', subtitle: 'Cannot form salicylaldehyde', tone: 'crimson' },
        ],
        shortNote: 'No methyl migration occurs; only minor non-aromatic dienone forms there.',
      },
    ],
    shortCaption: 'With C2 and C6 blocked by methyl groups, :CCl₂ attacks open C4 and rearomatizes cleanly to 4-hydroxy-3,5-dimethylbenzaldehyde.',
  },

  // Q178: Regioselective Reimer–Tiemann Formylation of β-Naphthol (Compare!)
  'q178-rt-beta-naphthol': {
    kind: 'compare',
    id: 'mcq-q178-naphthol',
    title: 'β-Naphthol R–T: C1 Attack Preserves Intact Benzene Ring; C3 Breaks Both!',
    kicker: 'Higher C1=C2 Bond Order & Lower σ-Complex Energy Give 100% 2-Hydroxy-1-naphthaldehyde',
    branches: [
      {
        id: 'q178-br1',
        title: 'C1 Attack (Exclusive!)',
        reagentTag: 'Left 6π benzene intact ✓',
        verdict: 'favored',
        verdictLabel: '2-OH-1-naphthaldehyde',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'CHO', unit: 'incoming' },
              { vertex: 1, label: 'OH', unit: 'reactiveSite' },
              { vertex: 4, label: 'fused Ph', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Keeps full 150 kJ/mol resonance energy of the fused benzene ring!',
      },
      {
        id: 'q178-br2',
        title: 'C3 Attack (Forbidden)',
        reagentTag: 'Disrupts BOTH rings ✗',
        verdict: 'blocked',
        verdictLabel: 'High-Energy TS (0%)',
        items: [
          { kind: 'badge', title: 'Loss of Benzene Sextet', subtitle: 'Non-benzenoid quinoid TS', tone: 'crimson' },
        ],
        shortNote: 'Forced to disturb the aromaticity of the adjacent ring → never competes.',
      },
    ],
    shortCaption: 'Attacking C1 of β-naphthol preserves an unbroken 6π benzene ring in the σ-complex, yielding exclusively 2-hydroxy-1-naphthaldehyde.',
  },

  // Q179: Abnormal Reimer–Tiemann Ring Expansion of Pyrrole (Mechanism!)
  'q179-pyrrole-ring-expansion': {
    kind: 'mechanism',
    id: 'mcq-q179-pyrrole',
    title: 'Abnormal Reimer–Tiemann: Pyrrole + :CCl₂ Expands 5-Ring → 3-Chloropyridine!',
    kicker: 'Bicyclic Cyclopropane Across C2=C3 Pops Open With Nitrogen Pushing Cl⁻ Out (−HCl)',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 5,
          heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
          doubleEdges: [1, 3],
          subLabel: 'Pyrrole',
        },
        { kind: 'arrow', top: 'CHCl₃ / KOtBu', topUnit: 'incoming', bottom: '(−HCl)', bottomUnit: 'reactiveSite' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
          substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
          subLabel: '3-Chloropyridine',
        },
      ],
    },
    rows: [
      {
        id: 'q179-s1',
        stepNumber: 1,
        title: ':CCl₂ Cyclopropanates C2=C3, Then C—C Cleavage Inserts C—Cl Between C2 & C3',
        items: [
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
            doubleEdges: [3],
            cleaveEdges: [1],
            substituents: [{ vertex: 1, label: 'CCl₂', unit: 'incoming' }],
            subLabel: 'Bicyclo[3.1.0] adduct',
          },
          { kind: 'arrow', top: '−Cl⁻ / −H⁺', topUnit: 'reactiveSite' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
            substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
            subLabel: 'C—Cl at β (C3)!',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'v0', dx: 4, dy: 4 }, to: { item: 0, anchor: 'v4', dx: 0, dy: -6 }, bend: 'down' },
          { from: { item: 0, anchor: 'edge1', dx: -4, dy: 0 }, to: { item: 0, anchor: 'sub1', dx: 0, dy: 6 }, bend: 'up' },
        ],
        shortCaption: 'Because the carbene inserts between C2 and C3 (next to N and opposite C4), the surviving chlorine lands at β (C3) → 3-chloropyridine.',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'electrons'],
  },

  // Q180: Abnormal Reimer–Tiemann Expansion of Indole → 3-Chloroquinoline
  'q180-indole-ring-expansion': {
    kind: 'transformation',
    id: 'mcq-q180-indole',
    title: 'Indole + CHCl₃ / NaOH → C2=C3 Ring Expansion to 3-Chloroquinoline!',
    kicker: 'Exposed C2=C3 Double Bond Expands the 5-Membered Ring While Benzene Stays Intact',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
        doubleEdges: [1],
        substituents: [{ vertex: 3, label: 'fused Ph', unit: 'backbone' }],
        subLabel: 'Indole (6,5-fused)',
      },
      { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'incoming', bottom: '(−HCl)', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
        substituents: [
          { vertex: 2, label: 'Cl', unit: 'reactiveSite' },
          { vertex: 4, label: 'fused Ph', unit: 'backbone' },
        ],
        subLabel: '3-Chloroquinoline (6,6-fused)',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite'],
    shortCaption: ':CCl₂ cyclopropanates indole’s exposed C2=C3 bond; ring opening with Cl⁻ loss inserts C—Cl at C3 to give 3-chloroquinoline.',
  },

  // Q181: All-Carbon 5-to-6 Ring Expansion of Cyclopentadiene → Chlorobenzene
  'q181-cyclopentadiene-chlorobenzene': {
    kind: 'transformation',
    id: 'mcq-q181-cp',
    title: 'Cyclopentadiene (pKₐ 16) + CHCl₃ / Base → Chlorobenzene (6π Aromatic)!',
    kicker: '6π Cyclopentadienyl Anion Undergoes :CCl₂ Insertion & Cl⁻ Loss Driven by Benzene Stability',
    items: [
      {
        kind: 'ring',
        size: 5,
        doubleEdges: [1, 3],
        substituents: [{ vertex: 0, label: 'H₂', unit: 'proton' }],
      },
      { kind: 'arrow', top: 'OH⁻ / CHCl₃', topUnit: 'reagent', bottom: '−HCl', bottomUnit: 'reactiveSite' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'Cl', unit: 'reactiveSite' }],
        subLabel: 'Chlorobenzene',
      },
    ],
    traceLegend: ['backbone', 'proton', 'reagent', 'reactiveSite'],
    shortCaption: 'Base deprotonates cyclopentadiene (pKₐ ≈ 16); :CCl₂ insertion + ring expansion expels Cl⁻ to produce aromatic chlorobenzene.',
  },

  // Q182: Competing Normal & Abnormal Products of Pyrrole + CHCl₃ / NaOH (Compare!)
  'q182-pyrrole-normal-vs-abnormal': {
    kind: 'compare',
    id: 'mcq-q182-pyrrole-both',
    title: 'Pyrrole + CHCl₃ / NaOH Yields BOTH Normal C2-Aldehyde & 3-Chloropyridine!',
    kicker: 'Two Competing Pathways Run Side-by-Side Under Aqueous Reimer–Tiemann Conditions',
    branches: [
      {
        id: 'q182-br1',
        title: 'Normal Reimer–Tiemann (C2 EAS)',
        reagentTag: 'Electrophilic substitution + OH⁻',
        verdict: 'favored',
        verdictLabel: 'Pyrrole-2-carbaldehyde',
        items: [
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'NH', unit: 'reagent' } },
            doubleEdges: [1, 3],
            substituents: [{ vertex: 1, label: 'CHO', unit: 'incoming' }],
          },
        ],
        shortNote: 'C2 substitution + hydrolysis retains the 5-membered pyrrole ring.',
      },
      {
        id: 'q182-br2',
        title: 'Abnormal Ring Expansion (C2=C3)',
        reagentTag: 'Cyclopropanation + −HCl',
        verdict: 'alt',
        verdictLabel: '3-Chloropyridine',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            heteroatoms: { 0: { label: 'N', unit: 'reagent' } },
            substituents: [{ vertex: 2, label: 'Cl', unit: 'reactiveSite' }],
          },
        ],
        shortNote: 'Simultaneous ring expansion builds 6-membered 3-chloropyridine.',
      },
    ],
    shortCaption: 'Pyrrole reacts with CHCl₃/aq. NaOH via both normal EAS (→ pyrrole-2-carbaldehyde) and abnormal ring expansion (→ 3-chloropyridine).',
  },

  // Q188: Kolbe–Schmitt Carboxylation of Sodium Phenoxide
  'q188-kolbe-salicylic': {
    kind: 'transformation',
    id: 'mcq-q188-kolbe',
    title: 'Kolbe–Schmitt (NaOH, CO₂ at 125 °C, 4–7 atm) → Salicylic Acid!',
    kicker: 'Small Na⁺ Forms a Tight 6-Ring Chelate With O⁻ and CO₂ at the Ortho Position',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'O⁻Na⁺', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: 'CO₂ (4–7 atm)', topUnit: 'incoming', bottom: '400 K → H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'incoming' },
        ],
        subLabel: 'Salicylic Acid (Ortho!)',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'proton'],
    shortCaption: 'Sodium phenoxide activates the ring toward weak electrophile CO₂; Na⁺ chelation + 125 °C gives salicylic acid cleanly after acidification.',
  },

  // Q189: Counterion & Temperature Switch in Kolbe–Schmitt (Compare!)
  'q189-kolbe-potassium-para': {
    kind: 'compare',
    id: 'mcq-q189-kolbe-k',
    title: 'Kolbe Switch: Na⁺ (125 °C) Gives Ortho; K⁺ (200 °C) Gives Para!',
    kicker: 'Diffuse K⁺ Chelates Weakly + High Thermal Equilibrium Favors Unhindered Para C4',
    branches: [
      {
        id: 'q189-br1',
        title: 'PhO⁻ Na⁺ + CO₂ (125 °C)',
        reagentTag: 'Tight Na⁺ chelation',
        verdict: 'favored',
        verdictLabel: 'Salicylic Acid (Ortho)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOH', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Strong Na⁺ coordination anchors CO₂ at ortho C2.',
      },
      {
        id: 'q189-br2',
        title: 'PhO⁻ K⁺ + CO₂ (200 °C)',
        reagentTag: 'Weak K⁺ + steric relief',
        verdict: 'alt',
        verdictLabel: '4-OH-Benzoic Acid (Para!)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'COOH', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Larger K⁺ avoids ortho steric crowding → major para isomer.',
      },
    ],
    shortCaption: 'Switching from NaOH (125 °C) to KOH at 200 °C weakens ortho chelation and drives Kolbe carboxylation selectively to para-hydroxybenzoic acid.',
  },

  // Q190: Synthesizing Aspirin vs Oil of Wintergreen from Salicylic Acid (Compare!)
  'q190-aspirin-vs-wintergreen': {
    kind: 'compare',
    id: 'mcq-q190-aspirin',
    title: 'Salicylic Acid Derivatives: Ac₂O Acetylates —OH (Aspirin); MeOH Esterifies —COOH!',
    kicker: 'Spot Which Functional Group Acts as Nucleophile Under Acid Catalysis',
    branches: [
      {
        id: 'q190-br1',
        title: 'Ac₂O / H₂SO₄ → Aspirin ✓',
        reagentTag: 'Phenolic —OH attacks Ac₂O',
        verdict: 'favored',
        verdictLabel: '2-Acetoxybenzoic Acid',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OAc', unit: 'incoming' },
              { vertex: 1, label: 'COOH', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Phenolic —OH is acetylated to —OCOCH₃ while —COOH stays free!',
      },
      {
        id: 'q190-br2',
        title: 'MeOH / H₂SO₄ → Wintergreen',
        reagentTag: 'Carboxylic —COOH esterified',
        verdict: 'alt',
        verdictLabel: 'Methyl Salicylate',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'COOMe', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Fischer esterification turns —COOH into —COOMe leaving —OH free.',
      },
    ],
    shortCaption: 'Warming salicylic acid with Ac₂O/H⁺ acetylates phenolic —OH to give Aspirin; reacting with MeOH/H⁺ esterifies —COOH to give Oil of Wintergreen.',
  },

  // Q191: Lab Distinction of Phenol, Salicylic Acid & Pure Aspirin (Interactive Matrix!)
  'q191-salicylic-bicarbonate-fecl3': {
    kind: 'ladder',
    id: 'mcq-q191-tests',
    title: 'Lab Diagnostic Matrix: Phenol vs Salicylic Acid vs Pure Aspirin',
    kicker: 'Tap Each Reagent Test: Aspirin Evolves CO₂ (—COOH) But Gives NO Violet FeCl₃!',
    mode: 'matrix',
    reagents: [
      { id: 'r-nahco3', label: 'Aq. NaHCO₃', subLabel: 'CO₂↑ test', tone: 'reagent' },
      { id: 'r-fecl3', label: 'Neutral FeCl₃', subLabel: 'Violet complex', tone: 'reactiveSite' },
    ],
    targets: [
      {
        id: 't-phenol',
        label: 'Phenol (Ph—OH only)',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
        outcomes: {
          'r-nahco3': { status: 'inert', productLabel: 'Negative (pKₐ 10 > H₂CO₃)' },
          'r-fecl3': { status: 'reacts', productLabel: 'Positive (Deep Violet!)' },
        },
      },
      {
        id: 't-salicylic',
        label: 'Salicylic Acid (OH + COOH)',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'reactiveSite' },
            { vertex: 1, label: 'COOH', unit: 'reagent' },
          ],
        },
        outcomes: {
          'r-nahco3': { status: 'reacts', productLabel: 'Positive (CO₂↑ bubbles!)' },
          'r-fecl3': { status: 'reacts', productLabel: 'Positive (Deep Violet!)' },
        },
      },
      {
        id: 't-aspirin',
        label: 'Pure Aspirin (OAc + COOH)',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OAc', unit: 'backbone' },
            { vertex: 1, label: 'COOH', unit: 'reagent' },
          ],
        },
        outcomes: {
          'r-nahco3': { status: 'reacts', productLabel: 'Positive (CO₂↑ bubbles!)' },
          'r-fecl3': { status: 'inert', productLabel: 'Negative (No free —OH!)' },
        },
      },
    ],
    shortCaption: 'Pure aspirin evolves CO₂ with aq. NaHCO₃ (free —COOH) and stays colorless with neutral FeCl₃ because phenolic —OH is acetylated.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 8 · PERACID REARRANGEMENTS: CUMENE & BAEYER–VILLIGER (10 MCQs)
  // ═══════════════════════════════════════════════════════════════════════════

  // Q192: Industrial Cumene Route: Intermediate & Co-Products
  'q192-cumene-industrial-products': {
    kind: 'transformation',
    id: 'mcq-q192-cumene',
    title: 'Industrial Cumene Process: Cumene → Hydroperoxide → Phenol + Acetone!',
    kicker: 'Propene + Benzene Builds Isopropylbenzene; O₂ + H₃O⁺ Delivers 2 Bulk Chemicals at Once',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CHMe₂', unit: 'backbone' }],
        subLabel: 'Cumene',
      },
      { kind: 'arrow', top: 'O₂ (air)', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'CMe₂OOH', unit: 'incoming' }],
        subLabel: 'Hydroperoxide',
      },
      { kind: 'arrow', top: 'H₃O⁺, Δ', topUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'OH', unit: 'incoming' }],
        subLabel: 'Phenol + Acetone',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'proton'],
    shortCaption: 'Auto-oxidation of cumene gives cumene hydroperoxide, which acid-cleaves cleanly to phenol + acetone.',
  },

  // Q193: Isotopic ¹⁸O Tracking in Cumene Hydroperoxide Cleavage (Mechanism!)
  'q193-cumene-hydroperoxide-18o': {
    kind: 'mechanism',
    id: 'mcq-q193-18o',
    title: '¹⁸O₂ Isotope Proof: Inner ¹⁸O Enters PHENOL; Outer ¹⁸OH Leaves as H₂¹⁸O!',
    kicker: '1,2-Phenyl Shift Occurs Directly Onto the Inner Oxygen While Water Exits',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Ph—CMe₂—¹⁸O—¹⁸OH', unit: 'incoming' }] },
        { kind: 'arrow', top: 'H⁺, H₂¹⁶O', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [{ vertex: 0, label: '¹⁸OH', unit: 'incoming' }],
          subLabel: '+ Me₂C=¹⁶O!',
        },
      ],
    },
    rows: [
      {
        id: 'q193-s1',
        stepNumber: 1,
        title: 'Phenyl Migrates Onto Inner ¹⁸O Simultaneously With H₂¹⁸O Loss',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'backbone', bondAfter: 'single', anchor: 'ph', bondAnchor: 'cPh' },
              { text: 'CMe₂', unit: 'reagent', bondAfter: 'single' },
              { text: '¹⁸O', unit: 'incoming', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'oInner', bondAnchor: 'ooBond' },
              { text: '¹⁸OH₂⁺', unit: 'reactiveSite', anchor: 'oOuter' },
            ],
          },
          { kind: 'arrow', top: '−H₂¹⁸O', topUnit: 'reactiveSite', bottom: '+H₂¹⁶O', bottomUnit: 'proton' },
          { kind: 'badge', title: 'Ph—¹⁸OH + Me₂C=¹⁶O', subtitle: 'Acetone oxygen comes from solvent!', tone: 'teal' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cPh', dx: 0, dy: -6 }, to: { item: 0, anchor: 'oInner', dx: -4, dy: -8 }, bend: 'up' },
          { from: { item: 0, anchor: 'ooBond', dx: 0, dy: 4 }, to: { item: 0, anchor: 'oOuter', dx: -6, dy: 8 }, bend: 'down' },
        ],
        shortCaption: '1,2-Phenyl shift bonds Ph strictly to the inner ¹⁸O (becoming Ph—¹⁸OH); solvent ¹⁶OH₂ traps C⁺(Me)₂ to form Me₂C=¹⁶O.',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming', 'reactiveSite', 'proton'],
  },

  // Q194: Electronic Control of 1,2-Aryl Migration Rate (Ranked Ladder!)
  'q194-cumene-para-substituent': {
    kind: 'ladder',
    id: 'mcq-q194-para',
    title: 'Cumene 1,2-Aryl Shift Rate: Strong +M Donors Accelerate Bridged Phenonium TS!',
    kicker: 'Electron-Poor Migrating Oxygen Demands Electron Density From the Aromatic Ring',
    mode: 'ranked',
    directionLabel: 'Fastest Rearrangement → Slowest',
    rungs: [
      {
        id: 'q194-r1',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'reagent' }] },
        label: 'p-OCH₃ (+M Donor)',
        metric: 'Fastest! (stabilizes δ⁺ TS)',
        strength: 97,
        tone: 'reagent',
        highlight: true,
      },
      {
        id: 'q194-r2',
        molecule: { kind: 'ring', size: 6, aromatic: true },
        label: 'H (Unsubstituted Ph)',
        metric: 'Baseline rate',
        strength: 62,
        tone: 'backbone',
      },
      {
        id: 'q194-r3',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'Cl', unit: 'incoming' }] },
        label: 'p-Cl (−I > +M)',
        metric: 'Slower',
        strength: 38,
        tone: 'incoming',
      },
      {
        id: 'q194-r4',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'NO₂ / CF₃', unit: 'reactiveSite' }] },
        label: 'p-NO₂ / p-CF₃ (−M, −I)',
        metric: 'Slowest (destabilizes δ⁺)',
        strength: 16,
        tone: 'reactiveSite',
      },
    ],
    shortCaption: 'Because the migrating ring bears δ⁺ charge in the bridged phenonium TS, strong +M donor —OCH₃ speeds up 1,2-aryl migration fastest.',
  },

  // Q194b: ¹⁴C Carbon-Skeleton Fate in Cumene Rearrangement
  'q194b-cumene-14c-label': {
    kind: 'transformation',
    id: 'mcq-q194b-14c',
    title: '¹⁴C Tracking: C2 (*CH) of Propene Becomes Acetone’s Carbonyl (*C=O)!',
    kicker: 'Secondary Carbocation Anchors *C Directly Onto Benzene as Cumene’s Benzylic Carbon',
    items: [
      { kind: 'linear', segments: [{ text: 'Me—*CH=CH₂', unit: 'reagent' }], subLabel: '+ PhH / H₃PO₄' },
      { kind: 'arrow', top: 'Friedel–Crafts', topUnit: 'backbone' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: '*CHMe₂', unit: 'reagent' }],
      },
      { kind: 'arrow', top: 'O₂ → H₃O⁺', topUnit: 'incoming' },
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: 'Me', unit: 'backbone' },
        top: { text: 'O', unit: 'incoming', bond: 'double' },
        subLabel: '*C=O (+ unlabeled PhOH)',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming'],
    shortCaption: 'The *C2 carbon of propene forms the benzylic *C(Me)₂ center of cumene, which ends up strictly as the *C=O carbonyl of acetone.',
  },

  // Q195: Criegee Stereochemistry & ¹⁸O Retention in Baeyer–Villiger (Mechanism!)
  'q195-bv-criegee-retention': {
    kind: 'mechanism',
    id: 'mcq-q195-bv',
    title: 'Baeyer–Villiger Rules: 2° > Ph Migration, 100% Retention & C=¹⁸O Stays Put!',
    kicker: 'Concerted 1,2-Shift From the Same Face Retains Stereochemistry While Leaving C=¹⁸O Untouched',
    overallReaction: {
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Ph', unit: 'backbone' },
          right: { text: '*CH(Me)Et', unit: 'reagent' },
          top: { text: '¹⁸O', unit: 'incoming', bond: 'double' },
        },
        { kind: 'arrow', top: 'm-CPBA', topUnit: 'reactiveSite' },
        {
          kind: 'carbonyl',
          left: { text: 'Ph', unit: 'backbone' },
          right: { text: 'O—*CH(Me)Et', unit: 'reagent' },
          top: { text: '¹⁸O', unit: 'incoming', bond: 'double' },
          subLabel: '100% Retention!',
        },
      ],
    },
    rows: [
      {
        id: 'q195-s1',
        stepNumber: 1,
        title: 'Chiral 2° Alkyl (R*) Migrates Onto Peracid O With Same-Face Retention',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph—C(¹⁸O⁻)(OH)', unit: 'incoming', bondAfter: 'single', anchor: 'cTet', bondAnchor: 'cR' },
              { text: '*R', unit: 'reagent', bondAfter: 'single', anchor: 'rChiral', bondAnchor: 'rAttach' },
              { text: 'O—OAr', unit: 'reactiveSite', anchor: 'oPer', bondAnchor: 'ooCleav' },
            ],
            subLabel: 'Criegee TS',
          },
          { kind: 'arrow', top: '1,2-shift', topUnit: 'reagent', bottom: '−ArCOO⁻', bottomUnit: 'reactiveSite' },
          { kind: 'badge', title: 'Ph—C(=¹⁸O)—O—*R', subtitle: '2° > Ph + Zero inversion!', tone: 'teal' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'cR', dx: 0, dy: -6 }, to: { item: 0, anchor: 'oPer', dx: -8, dy: -8 }, bend: 'up' },
        ],
        shortCaption: 'Migratory order (2° > Ph) shifts the chiral *R group onto oxygen with 100% retention, keeping ¹⁸O strictly in the ester C=¹⁸O.',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reagent', 'reactiveSite', 'electrons'],
  },

  // Q197: Phenyl vs Methyl vs tert-Butyl Migratory Aptitude (Compare!)
  'q197-bv-migratory-order': {
    kind: 'compare',
    id: 'mcq-q197-order',
    title: 'Baeyer–Villiger Ranking (3° > Ph > Me): Ph Beats Me, But t-Bu Beats Ph!',
    kicker: 'Compare Acetophenone vs tert-Butyl Phenyl Ketone With Excess m-CPBA',
    branches: [
      {
        id: 'q197-br1',
        title: 'Ph—CO—CH₃ (Ph > Me)',
        reagentTag: 'Phenyl migrates ✓',
        verdict: 'favored',
        verdictLabel: 'Phenyl Acetate (MeCOOPh)',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'OPh', unit: 'reagent' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
        ],
        shortNote: 'Ph stabilizes δ⁺ far better than CH₃ → oxygen inserts next to Ph.',
      },
      {
        id: 'q197-br2',
        title: 'Ph—CO—t-Bu (3° t-Bu > Ph)',
        reagentTag: 'tert-Butyl migrates ✓',
        verdict: 'favored',
        verdictLabel: 'tert-Butyl Benzoate',
        items: [
          {
            kind: 'carbonyl',
            left: { text: 'Ph', unit: 'backbone' },
            right: { text: 'O—t-Bu', unit: 'incoming' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
        ],
        shortNote: '3° t-Bu outranks phenyl → Ph—CO—O—t-Bu!',
      },
    ],
    shortCaption: 'Because migratory aptitude follows 3° > 2° > Ph > 1° > Me, acetophenone gives phenyl acetate while PhCOtBu gives tert-butyl benzoate.',
  },

  // Q199: Aldehyde Oxidation: Why H Migrates to Give Carboxylic Acids
  'q199-bv-aldehyde-to-acid': {
    kind: 'compare',
    id: 'mcq-q199-ald',
    title: 'Aldehydes + m-CPBA: Hydride (H) Migrates Fastest → Carboxylic Acids (Not Formates)!',
    kicker: 'Full Migration Order Starts With H > 3° > 2° > Ph > 1° > Me',
    branches: [
      {
        id: 'q199-br1',
        title: 'Ph—CHO + m-CPBA',
        reagentTag: 'H > Ph (even Ph loses to H!)',
        verdict: 'favored',
        verdictLabel: 'Benzoic Acid (PhCOOH)',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'COOH', unit: 'reagent' }],
          },
        ],
        shortNote: 'Hydrogen migrates ahead of phenyl → benzoic acid (not phenyl formate!).',
      },
      {
        id: 'q199-br2',
        title: 'Cy—CHO + m-CPBA',
        reagentTag: 'H > Cy (2°)',
        verdict: 'favored',
        verdictLabel: 'Cy—COOH',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'COOH', unit: 'reagent' }],
          },
        ],
        shortNote: 'Hydrogen outranks cyclohexyl too → cyclohexanecarboxylic acid.',
      },
    ],
    shortCaption: 'Because H tops the Baeyer–Villiger aptitude series (H > 3° > 2° > Ph), both PhCHO and CyCHO convert cleanly into their carboxylic acids.',
  },

  // Q201: Ring Expansion of Unsymmetrical Cyclic Ketones: 2-Methylcyclohexanone
  'q201-bv-2methylcyclohexanone': {
    kind: 'transformation',
    id: 'mcq-q201-2mecyclo',
    title: '2-Methylcyclohexanone + m-CPBA → 7-Methyloxepan-2-one (2° Beats 1°)!',
    kicker: 'Oxygen Inserts Specifically Between C=O and the Substituted C2 (—CHMe—) Carbon',
    items: [
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 1, label: 'Me', unit: 'incoming' },
        ],
      },
      { kind: 'arrow', top: 'CF₃CO₃H', topUnit: 'reagent', bottom: 'or m-CPBA', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        heteroatoms: { 1: { label: 'O', unit: 'reagent' } },
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 2, label: 'Me', unit: 'incoming' },
        ],
        subLabel: '7-Membered Lactone!',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent'],
    shortCaption: 'Following 2° > CH₂, the methyl-substituted C2 carbon migrates onto oxygen, expanding the 6-ring ketone into 7-methyloxepan-2-one.',
  },

  // Q203: Competing Aryl Migration in Unsymmetrical Diaryl Ketones (Compare!)
  'q203-bv-para-aryl-ketone': {
    kind: 'compare',
    id: 'mcq-q203-diaryl',
    title: 'Diaryl Ketone B–V: Electron-Rich p-MeO Ring Migrates; p-NO₂ Ring Stays!',
    kicker: 'Migrating Group Supplies Electrons to O: p-MeO-Ar > Ph > p-Cl-Ar > p-NO₂-Ar',
    branches: [
      {
        id: 'q203-br1',
        title: 'Electron-Rich p-MeO—C₆H₄ Migrates ✓',
        reagentTag: '+M donor stabilizes δ⁺ TS',
        verdict: 'favored',
        verdictLabel: 'p-MeO-Ph 4-NO₂-benzoate',
        items: [
          { kind: 'badge', title: 'O₂N—Ar—C(=O)—O—Ar—OMe', subtitle: 'Oxygen inserts next to p-MeO ring', tone: 'teal' },
        ],
        shortNote: '—OCH₃ donates electron density into the migrating σ bond.',
      },
      {
        id: 'q203-br2',
        title: 'Electron-Poor p-NO₂—C₆H₄ Stays With C=O',
        reagentTag: '−M pulls electrons away ✗',
        verdict: 'blocked',
        verdictLabel: 'Cannot Migrate!',
        items: [
          { kind: 'badge', title: 'NO₂ Destabilizes δ⁺ TS', subtitle: 'Remains attached to carbonyl', tone: 'crimson' },
        ],
        shortNote: 'Strong electron-withdrawing groups strongly resist 1,2-migration.',
      },
    ],
    shortCaption: 'Electron-donating p-OCH₃ dramatically lowers the migration barrier, so the p-methoxyphenyl ring shifts onto oxygen to give p-methoxyphenyl 4-nitrobenzoate.',
  },

  // Q205: Bicyclic Ketone Ring Expansion & Peracid Reactivity Order (Compare!)
  'q205-bv-bicyclic-lactone': {
    kind: 'compare',
    id: 'mcq-q205-norcamphor',
    title: 'Norcamphor + CF₃CO₃H: Bridgehead C1 Migrates & CF₃COO⁻ Is Fast Leaving Group!',
    kicker: 'Substituted Bridgehead Carbon Outranks —CH₂— (Zero Bredt Violation Because No Bridgehead C=C!)',
    branches: [
      {
        id: 'q205-br1',
        title: 'Bridgehead C1 Migration (Not C3 CH₂!)',
        reagentTag: 'More substituted 2°/3° CH ✓',
        verdict: 'favored',
        verdictLabel: 'O Inserts Next to C1 Bridgehead',
        items: [
          { kind: 'badge', title: 'Single C—O Expansion', subtitle: 'No bridgehead π-bond → Bredt ok!', tone: 'teal' },
        ],
        shortNote: 'Higher substitution at bridgehead C1 stabilizes δ⁺ transition state better than C3.',
      },
      {
        id: 'q205-br2',
        title: 'Why CF₃CO₃H Beats CH₃CO₃H',
        reagentTag: 'Stronger CF₃COOH (pKₐ 0.2)',
        verdict: 'favored',
        verdictLabel: 'CF₃COO⁻ Leaves Far Faster!',
        items: [
          { kind: 'badge', title: 'CF₃COO⁻ << Basicity', subtitle: 'Best carboxylate leaving group', tone: 'teal' },
        ],
        shortNote: 'Weaker conjugate base CF₃COO⁻ lowers the O—O cleavage barrier dramatically.',
      },
    ],
    shortCaption: 'Substituted bridgehead C1 migrates selectively onto oxygen (no Bredt violation), and CF₃CO₃H reacts fastest because CF₃COO⁻ is a superior leaving group.',
  },
};

export function registerUnit6To8McqVisuals(): void {
  registerMcqVisuals(UNIT6_TO_8_MCQ_VISUALS);
}
