/**
 * Wave 3 — Batch 1A: Unit 1 Remaining 19 Core MCQ Visual Solutions
 *
 * Completes 24/24 Unit 1 MCQs (paired with the 5 Pilot MCQs in unit1PilotMechanisms.ts).
 * Every MCQ uses its exact need-based archetype (`gallery`, `ladder`, `compare`,
 * `mechanism`, or `transformation`) with crisp mobile/iOS readability.
 */

import { registerMcqVisuals } from '../mechanismRegistry';
import type { ChemVisualSpec } from '../mechanismTypes';

const UNIT_1_MCQS: Record<string, ChemVisualSpec> = {
  // Q42–44: Retro-Grignard Counting for Ethane (1), Propane (2), n-Butane (3)
  'q42-44': {
    kind: 'gallery',
    id: 'mcq-q42-44',
    title: 'Retro-Grignard R—X Precursor Count: Ethane, Propane & n-Butane',
    kicker: 'Count Every Unique Carbon Position (Including Chiral d/l Pairs!)',
    groups: [
      {
        id: 'q42-g1',
        heading: 'Distinct R—X Sites (Including Stereoisomers)',
        subtotalLabel: '1  ·  2  ·  3 precursors',
        cards: [
          {
            id: 'q42-c1',
            name: 'Ethane → Et—X',
            countBadge: '1 precursor',
            chiralStars: 0,
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Me—CH₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
                { text: 'X', unit: 'reactiveSite' },
              ],
            },
            note: 'Both C atoms equivalent',
          },
          {
            id: 'q42-c2',
            name: 'Propane → 1° + 2°',
            countBadge: '2 precursors',
            chiralStars: 0,
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Pr—X', unit: 'reagent' },
                { text: ' / iPr—X', unit: 'incoming' },
              ],
            },
            note: 'No chiral center in either',
          },
          {
            id: 'q42-c3',
            name: 'n-Butane → 1 + 2 (d,l)',
            countBadge: '3 precursors!',
            chiralStars: 1,
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'Me', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
                { text: '*CH(X)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
                { text: 'Et', unit: 'backbone' },
              ],
            },
            note: '1-X (1) + 2-X (d,l = 2) = 3!',
          },
        ],
      },
    ],
    totalSummary: { label: 'Ethane / Propane / n-Butane', value: '1  |  2  |  3' },
    shortCaption:
      '2-Halobutane is chiral (d,l = 2 enantiomers), lifting n-butane’s total R—X precursor count from 2 structural to 3 stereoisomers.',
  },

  // Q45–46: Retro-Grignard Counting: Isopentane (6) & 3-Methylpentane (8)
  'q45-46': {
    kind: 'compare',
    id: 'mcq-q45-46',
    title: 'Retro-Grignard Stereoisomer Count: Isopentane (6) vs 3-Methylpentane (8)',
    kicker: 'Count Each Distinct Carbon & Multiply by 2 When Chiral!',
    branches: [
      {
        id: 'q45-br-iso',
        title: 'Isopentane (Me₂CH—CH₂—Me)',
        reagentTag: '4 unique C positions',
        verdict: 'favored',
        verdictLabel: '6 Total R—X',
        items: [
          {
            kind: 'badge',
            title: 'C1(2) + C2(1) + C3(2) + C4(1)',
            subtitle: 'C1 & C3 create chiral *C!',
            tone: 'teal',
          },
        ],
        shortNote: '2 + 1 + 2 + 1 = 6 stereoisomeric R—X precursors.',
      },
      {
        id: 'q45-br-3mp',
        title: '3-Methylpentane (Et₂CH—Me)',
        reagentTag: '4 unique C positions',
        verdict: 'alt',
        verdictLabel: '8 Total R—X',
        items: [
          {
            kind: 'badge',
            title: 'C1(2) + C2(4) + C3(1) + Me(1)',
            subtitle: 'C2 creates 2 chiral centers (4)!',
            tone: 'violet',
          },
        ],
        shortNote: '2 + 4 (2 diastereomer pairs) + 1 + 1 = 8 precursors.',
      },
    ],
    shortCaption:
      'Placing —X on C2 of 3-methylpentane creates TWO chiral carbons (2² = 4 stereoisomers), bringing the total to 8.',
  },

  // Q47: Retro-Grignard Counting for Methylcyclohexane (12 total)
  'q47': {
    kind: 'ladder',
    id: 'mcq-q47',
    title: 'Retro-Grignard Precursor Breakdown for Methylcyclohexane (Total = 12)',
    kicker: 'Count Every Ring Carbon + Exocyclic Methyl Stereoisomers',
    mode: 'ranked',
    directionLabel: 'Sum All 5 Unique Carbon Sites on Methylcyclohexane',
    rungs: [
      {
        id: 'q47-r1',
        molecule: {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'Me', unit: 'backbone' },
            { vertex: 1, label: 'X', unit: 'reactiveSite' },
          ],
        },
        label: 'C2 (1,2-disubstituted) & C3 (1,3-disubstituted)',
        metric: '4 + 4 = 8',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Each has cis (d,l = 2) + trans (d,l = 2) = 4!',
      },
      {
        id: 'q47-r2',
        molecule: {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'Me', unit: 'backbone' },
            { vertex: 3, label: 'X', unit: 'incoming' },
          ],
        },
        label: 'C4 (1,4-disubstituted)',
        metric: '2 (cis + trans)',
        strength: 45,
        tone: 'incoming',
        note: 'Both cis and trans have a mirror plane (achiral)',
      },
      {
        id: 'q47-r3',
        molecule: {
          kind: 'ring',
          size: 6,
          substituents: [{ vertex: 0, label: 'CH₂X', unit: 'proton' }],
        },
        label: 'C1 (1) + Exocyclic —CH₂X (1)',
        metric: '1 + 1 = 2',
        strength: 35,
        tone: 'proton',
        note: 'Achiral sites → Total = 8 + 2 + 2 = 12!',
      },
    ],
    shortCaption:
      'Adding all 5 unique sites gives 1 (C1) + 4 (C2) + 4 (C3) + 2 (C4) + 1 (—CH₂X) = 12 stereoisomeric R—X precursors.',
  },

  // Q48–49: Acid-Base Relay in Retro-Grignard D2O Quenching
  'q48-49': {
    kind: 'compare',
    id: 'mcq-q48-49',
    title: 'Intramolecular Acid–Base Relay Channels Every Halide to N—D or ≡C—D!',
    kicker: 'Carbanion Immediately Grabs the Acidic N—H or ≡C—H Before D₂O',
    branches: [
      {
        id: 'q48-br1',
        title: 'Q48: N-H Bearing Precursors',
        reagentTag: 'Relay to N—MgX → N—D',
        verdict: 'favored',
        verdictLabel: '11 Isomers',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'R—NH', unit: 'reagent', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'D', unit: 'proton' },
            ],
            subLabel: 'Every C—MgX quenches on N—H!',
          },
        ],
        shortNote: 'All 11 stereoisomeric C—X halides converge to the SAME N—D product!',
      },
      {
        id: 'q48-br2',
        title: 'Q49: Terminal Alkyne Precursors',
        reagentTag: 'Relay to ≡C—MgX → ≡C—D',
        verdict: 'alt',
        verdictLabel: '4 Isomers',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'R—C≡C', unit: 'incoming', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'D', unit: 'proton' },
            ],
            subLabel: 'Every C—MgX quenches on ≡C—H!',
          },
        ],
        shortNote: 'All 4 stereoisomeric halides relay to sp acetylide before D₂O!',
      },
    ],
    shortCaption:
      'Internal acid–base relay moves MgX onto the most acidic proton (N—H or ≡C—H), so every positional halide yields the same deuterated product.',
  },

  // Q2: Competing Intramolecular Sites —SH vs C=S vs C—Br
  'q2': {
    kind: 'mechanism',
    id: 'mcq-q2',
    title: 'Intramolecular Acid–Base Quench on —SH Beats Everything',
    kicker: 'Acidic Thiol (pKa ≈ 10) Quenches RMgX Far Faster Than C=S or C—Br',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'HS', unit: 'proton', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'R(C=S)', unit: 'backbone', bondAfter: 'single', bondUnit: 'reagent' },
            { text: 'MgBr', unit: 'reagent' },
          ],
        },
        { kind: 'arrow', top: 'instant H⁺', topUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'BrMgS', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'R(C=S)', unit: 'backbone', bondAfter: 'single', bondUnit: 'proton' },
            { text: 'H', unit: 'proton' },
          ],
        },
      ],
    },
    rows: [
      {
        id: 'q2-s1',
        stepNumber: 1,
        title: 'Strongly Basic Carbanion Instantly Abstracts Thiol —SH Proton',
        items: [
          { kind: 'reagent', text: 'R—CH₂', unit: 'incoming', charge: '-', lonePair: 'right', anchor: 'carb' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', anchor: 'hS', bondAfter: 'single', bondUnit: 'reactiveSite', bondAnchor: 'shB' },
              { text: 'SR′', unit: 'reactiveSite', anchor: 'sA' },
            ],
          },
          { kind: 'arrow', top: 'pKa 10 << 50', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'R—Me', unit: 'incoming' }] },
          { kind: 'plus' },
          { kind: 'reagent', text: 'R′S', unit: 'reactiveSite', charge: '-' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'carb', dy: -10 }, to: { item: 2, anchor: 'hS', dy: -11 }, bend: 'up' },
          { from: { item: 2, anchor: 'shB', dy: 7 }, to: { item: 2, anchor: 'sA', dy: 11 }, bend: 'down' },
        ],
        shortCaption:
          'Acid–base transfer from —SH (pKa ≈ 10) is diffusion-controlled and destroys the carbanion before C=S addition or Sₙ2 can occur.',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'proton', 'reactiveSite', 'reagent', 'electrons'],
  },

  // Q5–8: Active-Hydrogen Acid-Base Quench (RNH2, R2NH, RSH pass; R3N fails)
  'q5-8': {
    kind: 'ladder',
    id: 'mcq-q5-8',
    title: 'Active Heteroatom Protons That Liberate CH₄↑ With CH₃MgBr',
    kicker: 'Any O—H, N—H, or S—H Proton Quenches CH₃MgBr; 3° R₃N Has Zero!',
    mode: 'ranked',
    directionLabel: 'Evolves CH₄↑ (Has Heteroatom H)  →  No Reaction (0 Active H)',
    rungs: [
      {
        id: 'q5-r1',
        molecule: { kind: 'linear', segments: [{ text: 'R—SH', unit: 'reagent' }] },
        label: 'Thiol (R—SH, pKa ≈ 10)',
        metric: 'CH₄↑ (+)',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Strongly acidic S—H proton quenches fast',
      },
      {
        id: 'q5-r2',
        molecule: { kind: 'linear', segments: [{ text: 'RNH₂ / R₂NH', unit: 'incoming' }] },
        label: '1° & 2° Amines (N—H, pKa ≈ 36)',
        metric: 'CH₄↑ (+)',
        strength: 78,
        tone: 'incoming',
        highlight: true,
        note: 'Far more acidic than CH₄ (pKa ≈ 50)',
      },
      {
        id: 'q5-r3',
        molecule: { kind: 'linear', segments: [{ text: 'R₃N', unit: 'reactiveSite' }] },
        label: '3° Amine (R₃N — ZERO N—H!)',
        metric: 'No CH₄ (−)',
        strength: 15,
        tone: 'reactiveSite',
        note: 'Only coordinates Mg²⁺ as a Lewis base',
      },
    ],
    shortCaption:
      'R—SH, R—NH₂, and R₂NH all donate active protons to CH₃ᵟ⁻ to release CH₄↑ gas; R₃N has zero N—H protons.',
  },

  // Q9: Acidic C-H Compounds That Quench CH3MgBr
  'q9': {
    kind: 'ladder',
    id: 'mcq-q9',
    title: 'Which C—H Bonds Are Acidic Enough to Quench CH₃MgBr?',
    kicker: 'Stabilized Resonance / Aromatic Anions Win (pKa < 25)',
    mode: 'ranked',
    directionLabel: 'Quenches CH₃MgBr (Evolves CH₄↑)  →  Unreactive C—H',
    rungs: [
      {
        id: 'q9-r1',
        molecule: { kind: 'linear', segments: [{ text: 'Ac—CH₂—Ac', unit: 'reagent' }] },
        label: 'Pentane-2,4-dione (Active CH₂)',
        metric: 'pKa ≈ 9 (+)',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Doubly resonance-stabilized enolate',
      },
      {
        id: 'q9-r2',
        molecule: { kind: 'ring', size: 5, doubleEdges: [1, 3] },
        label: 'Cyclopenta-1,3-diene',
        metric: 'pKa ≈ 16 (+)',
        strength: 82,
        tone: 'incoming',
        highlight: true,
        note: 'Forms aromatic 6π Cp⁻ anion!',
      },
      {
        id: 'q9-r3',
        molecule: { kind: 'linear', segments: [{ text: '1,4-Pentadiene', unit: 'reactiveSite' }] },
        label: 'Acyclic 1,4-Diene / Alkane',
        metric: 'pKa > 35 (−)',
        strength: 20,
        tone: 'reactiveSite',
        note: 'No aromaticity or carbonyl stabilization',
      },
    ],
    shortCaption:
      'Pentane-2,4-dione (enolate, pKa 9) and cyclopentadiene (6π aromatic Cp⁻, pKa 16) both liberate CH₄↑ rapidly.',
  },

  // Q30: Counting Moles of CH3MgBr on Hexasubstituted Benzene (x = 8)
  'q30': {
    kind: 'ladder',
    id: 'mcq-q30',
    title: 'Stoichiometry Tally on Hexasubstituted Benzene: Total x = 8 Moles',
    kicker: 'Count Active-H Deprotonations (3) + Carbonyl Additions (5)',
    mode: 'ranked',
    directionLabel: 'Add Every Consuming Group Site-by-Site',
    rungs: [
      {
        id: 'q30-r1',
        molecule: { kind: 'linear', segments: [{ text: '3 Active H', unit: 'proton' }] },
        label: 'Acid–Base Quenches (—OH, —COOH, —NH₂ / ≡CH)',
        metric: '3 moles',
        strength: 60,
        tone: 'proton',
        highlight: true,
        note: 'Each active H consumes 1 eq CH₃MgBr (3 CH₄↑)',
      },
      {
        id: 'q30-r2',
        molecule: { kind: 'linear', segments: [{ text: 'C=O / Ester / Cl', unit: 'reagent' }] },
        label: 'Nucleophilic Carbonyl & Acyl Additions',
        metric: '5 moles',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Aldehyde/ketone = 1 eq; ester/acyl-Cl = 2 eq; —COO⁻ = 0 eq!',
      },
    ],
    shortCaption:
      'Total CH₃MgBr consumption equals 3 equivalents (acid–base quenches) + 5 equivalents (carbonyl/acyl additions) = 8 moles.',
  },

  // Q85: Gas Volume from 4-Ethynylbenzoic Acid + 1 Mole CH3MgBr
  'q85': {
    kind: 'transformation',
    id: 'mcq-q85',
    title: 'Limiting 1 mol CH₃MgBr Deprotonates —COOH First → 22.4 L CH₄',
    kicker: 'pKa (—COOH ≈ 4.2) << pKa (≡C—H ≈ 25) · Limiting Reagent Sets Volume',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'COOH', unit: 'reactiveSite' },
          { vertex: 3, label: 'C≡CH', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: '1 mol CH₃MgBr', topUnit: 'reagent', bottom: 'limiting!' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'COO⁻', unit: 'reagent' },
          { vertex: 3, label: 'C≡CH', unit: 'backbone' },
        ],
      },
      { kind: 'plus' },
      { kind: 'reagent', text: '1 mol CH₄', unit: 'proton', gasUp: true, subLabel: '22.4 L at STP!' },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption:
      '1 mol limiting CH₃MgBr reacts selectively with the far more acidic —COOH to evolve exactly 1 mol = 22.4 L CH₄ at STP.',
  },

  // Q86a: Counting Moles of CH3MgBr on Polyfunctional Bicyclic (10 moles)
  'q86a': {
    kind: 'ladder',
    id: 'mcq-q86a',
    title: 'Polyfunctional Bicyclic Tally: 4 Acid–Base + 6 Additions = 10 Moles!',
    kicker: 'Don’t Under-Count the Cyclic Carbonate (Needs 3 eq, Not 1!)',
    mode: 'ranked',
    directionLabel: 'Exact Equivalent Breakdown Across All Reactive Sites',
    rungs: [
      {
        id: 'q86a-r1',
        molecule: { kind: 'linear', segments: [{ text: '4 Active H', unit: 'proton' }] },
        label: 'Acid–Base Deprotonations',
        metric: '4 eq',
        strength: 66,
        tone: 'proton',
        highlight: true,
        note: 'All 4 acidic protons quench first',
      },
      {
        id: 'q86a-r2',
        molecule: { kind: 'linear', segments: [{ text: 'Cyclic Carbonate', unit: 'reactiveSite' }] },
        label: 'Cyclic Carbonate (—O—CO—O—)',
        metric: '3 eq!',
        strength: 100,
        tone: 'reactiveSite',
        highlight: true,
        note: '2 leaving alkoxides + 1 ketone → 3 eq total!',
      },
      {
        id: 'q86a-r3',
        molecule: { kind: 'linear', segments: [{ text: 'Other C=O / Ester', unit: 'reagent' }] },
        label: 'Remaining Carbonyl Additions',
        metric: '3 eq',
        strength: 55,
        tone: 'reagent',
        note: '4 + 3 + 3 = 10 moles CH₃MgBr total!',
      },
    ],
    shortCaption:
      'A cyclic carbonate consumes 3 equivalents (forming t-BuOH + diol), bringing total consumption to 4 (acid–base) + 6 (additions) = 10 moles.',
  },

  // Q86b: Minimum CH3MgBr for Complete H/D/T Exchange (x_min = 3)
  'q86b': {
    kind: 'compare',
    id: 'mcq-q86b',
    title: 'Kinetic Isotope Effect: O—H Reacts Fastest, O—T Slowest → Need 3 Moles!',
    kicker: 'Lowest Zero-Point Energy Breaks Slowest: k(O—H) > k(O—D) > k(O—T)',
    branches: [
      {
        id: 'q86b-br1',
        title: '1–2 Moles CH₃MgBr',
        reagentTag: 'O—H & O—D react first',
        verdict: 'blocked',
        verdictLabel: 'O—T Left Behind!',
        items: [
          { kind: 'badge', title: 'k(H) > k(D) > k(T)', subtitle: 'Strongest O—T waits last', tone: 'crimson' },
        ],
        shortNote: '2 moles leave the slowest O—T arm untouched!',
      },
      {
        id: 'q86b-br2',
        title: 'x_min = 3 Moles CH₃MgBr',
        reagentTag: 'All 3 arms deprotonated',
        verdict: 'favored',
        verdictLabel: 'Complete Exchange!',
        items: [
          { kind: 'linear', segments: [{ text: 'CH₄ + CH₃D + CH₃T', unit: 'reagent' }] },
        ],
        shortNote: 'All 3 hydroxyl arms (—OH, —OD, —OT) react completely.',
      },
    ],
    shortCaption:
      'Because C—H/O—H breaks faster than O—D and O—T (primary KIE), you need x_min = 3 moles to guarantee complete reaction of all three arms.',
  },

  // Q1: Chemoselectivity Ketone C=O vs Primary C—Cl
  'q1': {
    kind: 'transformation',
    id: 'mcq-q1',
    title: 'Chemoselectivity: Polar Ketone C=O Beats Primary C—Cl',
    kicker: 'Low-LUMO π* (C=O) Reacts Far Faster Than Unstrained σ* (C—Cl)',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Cl(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COMe', unit: 'reactiveSite' },
        ],
        subLabel: 'Two electrophilic sites',
      },
      {
        kind: 'arrow',
        top: '1. MeMgBr / Et₂O',
        topUnit: 'incoming',
        bottom: '2. H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [
          { text: 'Cl(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'C(OH)Me₂', unit: 'reagent' },
        ],
        subLabel: '6-Chloro-2-Me-hexan-2-ol',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption:
      'CH₃MgBr attacks the strongly polarized ketone π* orbital cleanly while leaving the primary sp³ C—Cl bond intact.',
  },

  // Q29: Grignard Addition with Heavy Water (D2O) Workup
  'q29': {
    kind: 'mechanism',
    id: 'mcq-q29',
    title: 'PhMgBr Addition + D₂O Workup Places —OD Strictly on Oxygen!',
    kicker: 'Carbon Keeps Ph; Heavy Water Deuterates Only the Alkoxide —O⁻',
    overallReaction: {
      items: [
        {
          kind: 'carbonyl',
          left: { text: 'Me', unit: 'backbone' },
          right: { text: 'Et', unit: 'backbone' },
          top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
        },
        { kind: 'arrow', top: '1. PhMgBr', topUnit: 'incoming', bottom: '2. D₂O', bottomUnit: 'proton' },
        {
          kind: 'linear',
          segments: [
            { text: 'Ph(Et)MeC', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'OD', unit: 'proton' },
          ],
          subLabel: 'Racemic (±) —OD!',
        },
      ],
    },
    rows: [
      {
        id: 'q29-s1',
        stepNumber: 1,
        title: 'Phᵟ⁻ Attacks Planar Ketone C=O From Both Faces → Racemic Alkoxide',
        items: [
          { kind: 'reagent', text: 'Ph', unit: 'incoming', charge: 'd-', lonePair: 'right', anchor: 'ph' },
          { kind: 'plus' },
          {
            kind: 'carbonyl',
            left: { text: 'Me', unit: 'backbone' },
            right: { text: 'Et', unit: 'backbone' },
            top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
          },
          { kind: 'arrow', top: 'Et₂O', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'Ph(Et)MeC', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'O', unit: 'reactiveSite', charge: '-' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph', dy: -8 }, to: { item: 2, anchor: 'carbonylC', dy: -6 }, bend: 'up' },
          { from: { item: 2, anchor: 'piBond', dy: -4 }, to: { item: 2, anchor: 'carbonylO', dx: 8, dy: -6 }, bend: 'up' },
        ],
        shortCaption: 'Nucleophilic Phᵟ⁻ forges the C—Ph bond and pushes π electrons onto oxygen.',
      },
      {
        id: 'q29-s2',
        stepNumber: 2,
        title: 'D₂O Workup Deuterates Alkoxide Oxygen → 2-Phenylbutan-2-ol-O-d',
        items: [
          { kind: 'reagent', text: 'R₃C—O', unit: 'reactiveSite', charge: '-', lonePair: 'right', anchor: 'alk' },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'D', unit: 'proton', anchor: 'd1', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'odB' },
              { text: 'OD', unit: 'proton', anchor: 'od2' },
            ],
          },
          { kind: 'arrow', top: 'quench', topUnit: 'proton' },
          {
            kind: 'linear',
            segments: [
              { text: 'R₃C—O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'proton' },
              { text: 'D', unit: 'proton' },
            ],
            subLabel: '—OD on C2 (±)',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'alk', dy: -10 }, to: { item: 2, anchor: 'd1', dy: -11 }, bend: 'up' },
          { from: { item: 2, anchor: 'odB', dy: 7 }, to: { item: 2, anchor: 'od2', dy: 11 }, bend: 'down' },
        ],
        shortCaption: 'D₂O deuterates ONLY the oxygen atom to form racemic 2-phenylbutan-2-ol-O-d.',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'proton', 'electrons'],
  },

  // Q31: Total Stereoisomeric Alcohols from C4H8O + CH3MgBr (5 products)
  'q31': {
    kind: 'gallery',
    id: 'mcq-q31',
    title: 'All C₄H₈O Carbonyls + CH₃MgBr → 5 Stereoisomeric Alcohols',
    kicker: '2 Aldehydes + 1 Ketone: Count Chiral (±) vs Achiral Products!',
    groups: [
      {
        id: 'q31-g1',
        heading: 'All 3 Carbonyl Isomers of C₄H₈O + MeMgBr',
        subtotalLabel: '2 + 2 + 1 = 5 products',
        cards: [
          {
            id: 'q31-c1',
            name: 'From Butanal',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: 'Pentan-2-ol (chiral)',
          },
          {
            id: 'q31-c2',
            name: 'From Isobutanal',
            countBadge: '2 enantiomers (±)',
            chiralStars: 1,
            molecule: {
              kind: 'tetrahedral',
              chiralStar: true,
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'i-Pr', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'H', unit: 'proton' },
            },
            note: '3-Me-butan-2-ol (chiral)',
          },
          {
            id: 'q31-c3',
            name: 'From Butan-2-one',
            countBadge: '1 achiral product',
            chiralStars: 0,
            molecule: {
              kind: 'tetrahedral',
              top: { text: 'OH', unit: 'reactiveSite' },
              left: { text: 'Et', unit: 'backbone' },
              right: { text: 'Me', unit: 'incoming' },
              bottom: { text: 'Me', unit: 'backbone' },
            },
            note: '2 identical Me → achiral!',
          },
        ],
      },
    ],
    totalSummary: { label: 'Total Stereoisomeric Alcohols', value: '2 + 2 + 1 = 5' },
    shortCaption:
      'Butanal (2) and 2-methylpropanal (2) yield racemic chiral 2° alcohols, while butan-2-one adds a 2nd Me to give 1 achiral 3° alcohol = 5 total.',
  },

  // Q84: Sterically Hindered Ketone + i-PrMgCl → β-Hydride Reduction + Propene
  'q84': {
    kind: 'transformation',
    id: 'mcq-q84',
    title: 'Steric Crowding Switches i-PrMgCl to 6-Ring β-Hydride Reduction!',
    kicker: 'Di-tert-butyl Ketone Blocks C—C Addition → Transfers β-H Instead',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 't-Bu', unit: 'backbone' },
        right: { text: 't-Bu', unit: 'backbone' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      {
        kind: 'arrow',
        top: 'i-PrMgCl (β-H)',
        topUnit: 'proton',
        bottom: '6-ring TS → H₃O⁺',
        bottomUnit: 'reagent',
      },
      {
        kind: 'linear',
        segments: [
          { text: 't-Bu₂CH', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
          { text: 'OH', unit: 'reactiveSite' },
        ],
        subLabel: '2° Alcohol (reduced!)',
        subLabelUnit: 'reagent',
      },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [{ text: 'MeCH=CH₂', unit: 'proton' }],
        subLabel: 'Propene byproduct',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'proton', 'reagent'],
    shortCaption:
      'Two bulky t-Bu groups block isopropyl addition, so i-PrMgCl delivers a β-hydride via a cyclic 6-membered TS to give the 2° alcohol + propene.',
  },

  // Q102: Retrosynthesis of 2-Phenylbutan-2-ol (3 Valid Ketone + RMgX Routes!)
  'q102': {
    kind: 'gallery',
    id: 'mcq-q102',
    title: '3 Distinct Carbon Groups on Carbinol C → 3 Valid Grignard Routes!',
    kicker: 'Disconnect Ph, Et, or Me One at a Time From Ph(Et)(Me)C—OH',
    groups: [
      {
        id: 'q102-g1',
        heading: 'All 3 Valid Disconnections (A, B & C)',
        subtotalLabel: '3 Ketone + RMgX Pairs',
        cards: [
          {
            id: 'q102-c1',
            name: 'Cut Ph Bond',
            countBadge: 'Route A ✓',
            molecule: { kind: 'linear', segments: [{ text: 'EtCOMe + PhMgBr', unit: 'reagent' }] },
            note: 'Butan-2-one + PhMgBr',
          },
          {
            id: 'q102-c2',
            name: 'Cut Et Bond',
            countBadge: 'Route B ✓',
            molecule: { kind: 'linear', segments: [{ text: 'PhCOMe + EtMgBr', unit: 'incoming' }] },
            note: 'Acetophenone + EtMgBr',
          },
          {
            id: 'q102-c3',
            name: 'Cut Me Bond',
            countBadge: 'Route C ✓',
            molecule: { kind: 'linear', segments: [{ text: 'PhCOEt + MeMgBr', unit: 'proton' }] },
            note: 'Propiophenone + MeMgBr',
          },
        ],
      },
    ],
    totalSummary: { label: 'Target: Ph(Et)(Me)C—OH', value: 'All 3 Routes Valid!' },
    shortCaption:
      'Because 2-phenylbutan-2-ol carries three different alkyl/aryl groups (Ph, Et, Me) on C—OH, all three ketone + Grignard routes succeed.',
  },

  // Q103: Retrosynthesis of 2-Methyl-1-phenylpropan-2-ol (2 Valid Routes!)
  'q103': {
    kind: 'compare',
    id: 'mcq-q103',
    title: 'Two Identical Methyls on C—OH → Exactly 2 Grignard Routes!',
    kicker: 'Cut the Benzyl (—CH₂Ph) Bond OR Cut Either Methyl Bond',
    branches: [
      {
        id: 'q103-br1',
        title: 'Route A: Cut —CH₂Ph Bond',
        reagentTag: 'Symmetrical acetone',
        verdict: 'favored',
        verdictLabel: 'Acetone + PhCH₂MgX',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₂C=O + PhCH₂MgX', unit: 'reagent' }] },
        ],
        shortNote: 'Delivers benzyl directly to acetone.',
      },
      {
        id: 'q103-br2',
        title: 'Route B: Cut —Me Bond',
        reagentTag: 'Phenylacetone',
        verdict: 'favored',
        verdictLabel: 'PhCH₂COMe + MeMgX',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCH₂COMe + MeMgX', unit: 'incoming' }] },
        ],
        shortNote: 'Adds the 2nd identical methyl to 1-phenylpropan-2-one.',
      },
    ],
    shortCaption:
      'Target PhCH₂—C(OH)Me₂ has only two distinct group types (benzyl & methyl), giving exactly two valid ketone + Grignard pairs.',
  },

  // Q104: Intermolecular & Intramolecular Routes to 1-Methylcyclohexan-1-ol
  'q104': {
    kind: 'compare',
    id: 'mcq-q104',
    title: 'Building 1-Methylcyclohexan-1-ol: Intermolecular vs Intramolecular',
    kicker: 'Cut the Exocyclic Me Bond OR Open a Ring C—C Bond!',
    branches: [
      {
        id: 'q104-br1',
        title: 'Route A: Intermolecular',
        reagentTag: 'Cut exocyclic —Me',
        verdict: 'favored',
        verdictLabel: 'Cyclohexanone + MeMgX',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'MeMgX', unit: 'incoming' },
        ],
        shortNote: 'Direct addition to cyclohexanone.',
      },
      {
        id: 'q104-br2',
        title: 'Route B: Intramolecular 6-Ring',
        reagentTag: 'Cut internal ring C—C',
        verdict: 'favored',
        verdictLabel: '6-Exo-Trig Closure!',
        items: [
          { kind: 'linear', segments: [{ text: 'XMg(CH₂)₅COMe', unit: 'reagent' }] },
        ],
        shortNote: 'Fast 6-membered cyclization forms the exact same ring alcohol!',
      },
    ],
    shortCaption:
      'Both intermolecular MeMgX addition to cyclohexanone and intramolecular 6-ring closure of XMg(CH₂)₅COMe build 1-methylcyclohexan-1-ol.',
  },

  // Q105: Grignard Reagent for Butan-2-ol from Acetaldehyde
  'q105': {
    kind: 'transformation',
    id: 'mcq-q105',
    title: 'Acetaldehyde (2C) → Butan-2-ol (4C) Requires Ethylmagnesium Halide',
    kicker: 'Match the Missing 2-Carbon Ethyl Piece on C2',
    items: [
      {
        kind: 'carbonyl',
        left: { text: 'Me', unit: 'backbone' },
        right: { text: 'H', unit: 'proton' },
        top: { text: 'O', unit: 'reactiveSite', bond: 'double' },
      },
      { kind: 'arrow', top: '1. EtMgX', topUnit: 'incoming', bottom: '2. H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'Me—CH(OH)', unit: 'backbone', bondAfter: 'single', bondUnit: 'incoming' },
          { text: 'Et', unit: 'incoming' },
        ],
        subLabel: 'Butan-2-ol (2° alcohol)',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'proton'],
    shortCaption:
      'Acetaldehyde supplies Me—CH(OH)—, so adding 2-carbon EtMgX followed by aqueous workup yields butan-2-ol.',
  },
};

export function registerUnit1McqVisuals(): void {
  registerMcqVisuals(UNIT_1_MCQS);
}
