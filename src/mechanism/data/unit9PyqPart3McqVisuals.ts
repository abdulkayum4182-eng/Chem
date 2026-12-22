/**
 * Wave 3 — Batch 7: Unit 9 Extra Practice / PYQs Part 3 (Q99–Q148 = 50 MCQs)
 * - EP6 Tail (Q99–Q105): Naphthyl Ether HI, Nitrile Grignard, CAN/Carbylamine, SOCl₂, CS₂ vs R-T, o-NO₂PhOH, Oxalate Pyrolysis
 * - EP7 (Q106–Q125): Phthalein Test, 1,2-H⁻ Shift, Enone, Ether+Dehydration, CrO₃/CAN, Nerol, Indanone, LiAlH₄ vs NaBH₄
 * - EP8 Tail (Q126–Q148): Disconnections, Ipso-Desulfonation, pKₐ Order, Birch/O-Methylation, Bouveault–Blanc, Victor–Meyer, Fluorescein
 *
 * Need-based 5-archetype authoring, responsive-safe for 390px iPhone & 1440px Desktop.
 */

import type { ChemVisualSpec } from '../mechanismTypes';
import { registerMcqVisuals } from '../mechanismRegistry';

const UNIT9_PYQ_PART3_MCQ_VISUALS: Record<string, ChemVisualSpec> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // EP6 TAIL · PYQ-99 TO PYQ-105
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-99: 1-methoxynaphthalene + HI -> 1-naphthol + CH3I
  'u9-pyq-99': {
    kind: 'compare',
    id: 'mcq-pyq-99',
    title: '1-Methoxynaphthalene + HI: I⁻ Attacks Unhindered sp³ Methyl, Sparing sp² Aryl C—O',
    kicker: 'Partial Double-Bond Character Blocks Sₙ2 at C-1 of Naphthalene Ring → Always Yields 1-Naphthol + CH₃I',
    branches: [
      {
        id: 'pyq99-fav',
        title: 'Sₙ2 at sp³ —CH₃ Carbon ✓',
        reagentTag: 'Yields 1-Naphthol + CH₃I',
        verdict: 'favored',
        verdictLabel: '1-Naphthol + MeI',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'NaphO⁺H', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'CH₃', unit: 'incoming' },
            ],
          },
          { kind: 'arrow', top: 'I⁻ (Sₙ2)', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: '1-Naphthol + CH₃I', unit: 'incoming' }] },
        ],
        shortNote: 'Accessible sp³ methyl receives clean backside Sₙ2 attack even with excess HI.',
      },
      {
        id: 'pyq99-blk',
        title: 'Attack at sp² Ring Carbon ✗',
        reagentTag: 'Partial C=O Character',
        verdict: 'blocked',
        verdictLabel: 'No 1-Iodonaphthalene',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }],
            subLabel: 'C(sp²)—O stays intact',
          },
        ],
        shortNote: 'Naphthyl cations are unstable and sp² backside Sₙ2 attack is geometrically impossible.',
      },
    ],
    shortCaption: 'Protonation at oxygen followed by Sₙ2 attack of I⁻ on —CH₃ gives 1-naphthol and CH₃I—never 1-iodonaphthalene.',
  },

  // PYQ-100: 2-(1-methoxyethyl)benzonitrile + 1 eq PhMgBr -> H3O+ -> ketone keeping chiral ether
  'u9-pyq-100': {
    kind: 'mechanism',
    id: 'mcq-pyq-100',
    title: '1 eq PhMgBr Converts Nitrile (—C≡N) → Ketone While Chiral Ether (—OMe) Stays Spectator',
    kicker: 'Ethers Do Not React With Grignard Reagents · 1 eq Grignard + H₃O⁺ Stops at Diaryl Ketone',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'C≡N', unit: 'reactiveSite' },
            { vertex: 1, label: 'CH(Me)OMe*', unit: 'reagent' },
          ],
        },
        { kind: 'arrow', top: '1. PhMgBr (1 eq)', topUnit: 'incoming', bottom: '2. H₃O⁺', bottomUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'C(=O)Ph', unit: 'incoming' },
            { vertex: 1, label: 'CH(Me)OMe*', unit: 'reagent' },
          ],
        },
      ],
    },
    rows: [
      {
        id: 'pyq100-s1',
        stepNumber: 1,
        title: 'Nucleophilic Addition of 1 eq PhMgBr to Electrophilic Nitrile Carbon Forms Imine Salt',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ar', unit: 'backbone', bondAfter: 'single' },
              { text: 'C', unit: 'reactiveSite', anchor: 'cN', bondAfter: 'triple', bondUnit: 'reactiveSite' },
              { text: 'N', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'Ph', unit: 'incoming', anchor: 'ph', bondAfter: 'single' }, { text: 'MgBr', unit: 'reagent' }] },
          { kind: 'arrow', top: 'Add once', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'ArC(Ph)=NMgBr', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'ph' }, to: { item: 0, anchor: 'cN' }, bend: 'up' },
        ],
        shortCaption: 'Hard Ph⁻ adds once to —C≡N; ortho —CH(Me)OMe is inert to RMgX.',
      },
      {
        id: 'pyq100-s2',
        stepNumber: 2,
        title: 'Acidic Hydrolysis (H₃O⁺) Converts Imine Salt Into Diaryl Ketone (Chiral Ether Preserved)',
        items: [
          { kind: 'linear', segments: [{ text: 'ArC(Ph)=NMgBr', unit: 'incoming' }] },
          { kind: 'arrow', top: 'H₃O⁺ hydrolysis', topUnit: 'proton' },
          { kind: 'carbonyl', left: { text: 'Ar(ether*)', unit: 'reagent' }, right: { text: 'Ph', unit: 'incoming' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        ],
        shortCaption: 'Yields [2-(1-methoxyethyl)phenyl](phenyl)methanone without touching the stereogenic ether.',
      },
    ],
  },

  // PYQ-101: CAN test & Carbylamine identification
  'u9-pyq-101': {
    kind: 'ladder',
    id: 'mcq-pyq-101',
    title: 'Diagnostic Matrix: CAN Detects Alcohols (Red) & CHCl₃/alc. KOH Detects 1° Amines',
    kicker: 'Match Both Classical Lab Tests: Red Alkoxy-Ce(IV) vs Foul Isocyanide Odour',
    mode: 'matrix',
    reagents: [
      { id: 'can', label: 'CAN Test', subLabel: '(NH₄)₂Ce(NO₃)₆', tone: 'reactiveSite' },
      { id: 'carb', label: 'CHCl₃/KOH', subLabel: 'Carbylamine', tone: 'reagent' },
    ],
    targets: [
      {
        id: 't-alc',
        molecule: { kind: 'linear', segments: [{ text: 'R', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'Alcohol ✓',
        outcomes: {
          can: { status: 'reacts', productLabel: 'Red [Ce(NO₃)₄(OR)₂] ✓' },
          carb: { status: 'inert', productLabel: 'No isocyanide' },
        },
      },
      {
        id: 't-amine',
        molecule: { kind: 'linear', segments: [{ text: 'R', unit: 'backbone', bondAfter: 'single' }, { text: 'NH₂', unit: 'reagent' }] },
        label: '1° Amine ✓',
        outcomes: {
          can: { status: 'inert', productLabel: 'Not alcohol test' },
          carb: { status: 'reacts', productLabel: 'Foul R—N≡C ✓' },
        },
      },
      {
        id: 't-ph',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'proton' }] },
        label: 'Phenol',
        outcomes: {
          can: { status: 'inert', productLabel: 'Brown-black (not clear red)' },
          carb: { status: 'inert', productLabel: 'Gives aldehyde, not R—NC' },
        },
      },
    ],
    shortCaption: 'CAN identifies alcohols (clear red complex) and CHCl₃/alc. KOH identifies primary amines (carbylamine test).',
  },

  // PYQ-102: Triol-phenol + excess SOCl2 -> keeps phenolic OH, replaces 1° & 2° OH with Cl
  'u9-pyq-102': {
    kind: 'transformation',
    id: 'mcq-pyq-102',
    title: 'Chemoselective SOCl₂: Replaces sp³ Alcohols (1° & 2°), Leaves Phenolic C(sp²)—OH Untouched',
    kicker: 'Alkyl Chlorosulfites Collapse Cleanly to —Cl; Phenolic —OH Has Partial Double-Bond Character',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH (Ar)', unit: 'backbone' },
          { vertex: 2, label: 'CH₂OH (1°)', unit: 'reactiveSite' },
          { vertex: 4, label: 'CH(OH)R (2°)', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'excess SOCl₂', topUnit: 'reagent', bottom: 'sp³ only (−SO₂, HCl)', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH (Intact)', unit: 'backbone' },
          { vertex: 2, label: 'CH₂Cl', unit: 'incoming' },
          { vertex: 4, label: 'CH(Cl)R', unit: 'incoming' },
        ],
      },
    ],
    shortCaption: 'Excess SOCl₂ substitutes both aliphatic/benzylic alcohols (—OH → —Cl) while keeping the aromatic C(sp²)—OH intact.',
  },

  // PYQ-103: Phenol parallel: Br2/CS2 at 273 K (4-bromophenol A) vs CHCl3/NaOH then H3O+ (salicylaldehyde B)
  'u9-pyq-103': {
    kind: 'compare',
    id: 'mcq-pyq-103',
    title: 'Parallel Phenol Reactions: Nonpolar Br₂/CS₂ (Para-Br) vs Reimer–Tiemann (Ortho-CHO)',
    kicker: 'Product A = 4-Bromophenol (Monobromination) · Product B = Salicylaldehyde (Ortho Chelated Formylation)',
    substrate: {
      label: 'Starting Phenol',
      items: [{ kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] }],
    },
    branches: [
      {
        id: 'pyq103-a',
        title: 'Br₂ in CS₂ (273 K) → Product A',
        reagentTag: 'Low-Polarity · Para Major',
        verdict: 'favored',
        verdictLabel: '4-Bromophenol',
        items: [
          { kind: 'arrow', top: 'Br₂ / CS₂', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 3, label: 'Br', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Unionized phenol in nonpolar CS₂ substitutes predominantly at unhindered para C-4.',
      },
      {
        id: 'pyq103-b',
        title: 'CHCl₃, NaOH → H₃O⁺ → Product B',
        reagentTag: 'Reimer–Tiemann · Ortho',
        verdict: 'alt',
        verdictLabel: 'Salicylaldehyde',
        items: [
          { kind: 'arrow', top: 'CHCl₃ / NaOH', topUnit: 'incoming' },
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
        shortNote: 'Na⁺ chelation directs dichlorocarbene predominantly ortho → 2-hydroxybenzaldehyde.',
      },
    ],
    shortCaption: 'Br₂/CS₂ stops cleanly at 4-bromophenol (A), while Reimer–Tiemann formylation installs ortho —CHO to give salicylaldehyde (B).',
  },

  // PYQ-104: o-Nitrophenol Steam volatility & melting point
  'u9-pyq-104': {
    kind: 'compare',
    id: 'mcq-pyq-104',
    title: 'o-Nitrophenol vs p-Nitrophenol: Intramolecular H-Bonding Lowers m.p. & Aids Steam Volatility',
    kicker: 'Statement I True (Steam Volatile at ~45 °C) · Statement II False (Low Melting Point, Not High!)',
    branches: [
      {
        id: 'pyq104-o',
        title: 'o-Nitrophenol (Statement I ✓ / II ✗)',
        reagentTag: 'Intramolecular Chelation · m.p. 45 °C',
        verdict: 'favored',
        verdictLabel: 'Steam Volatile · Low m.p.',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH···', unit: 'reagent' },
              { vertex: 1, label: '···NO₂', unit: 'incoming' },
            ],
            subLabel: '6-Ring internal H-bond',
          },
        ],
        shortNote: 'Self-chelating —OH prevents intermolecular chains → weak crystal lattice & easy steam distillation.',
      },
      {
        id: 'pyq104-p',
        title: 'p-Nitrophenol (Contrast)',
        reagentTag: 'Intermolecular H-Bonds · m.p. 114 °C',
        verdict: 'alt',
        verdictLabel: 'Non-Volatile · High m.p.',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 3, label: 'NO₂', unit: 'reactiveSite' },
            ],
            subLabel: 'Links neighboring molecules',
          },
        ],
        shortNote: 'Extended intermolecular H-bonding gives high melting point (114 °C) and traps it in water.',
      },
    ],
    shortCaption: 'Intramolecular H-bonding gives o-nitrophenol steam volatility (Statement I true) and a LOW melting point of 45 °C (Statement II false).',
  },

  // PYQ-105: Ethylene glycol + oxalic acid at 210 °C -> Ethene
  'u9-pyq-105': {
    kind: 'mechanism',
    id: 'mcq-pyq-105',
    title: 'Glycol + Oxalic Acid (210 °C): Cyclic Oxalate Diester Extrudes 2 CO₂ to Ethene',
    kicker: 'Contrasts With 110 °C Formic Acid Hydrolysis; High-Temp Pyrolysis Gives Clean Alkene',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'HOCH₂CH₂OH', unit: 'backbone' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: '(COOH)₂', unit: 'reagent' }] },
        { kind: 'arrow', top: '210 °C', topUnit: 'proton', bottom: '−2 H₂O −2 CO₂', bottomUnit: 'reactiveSite' },
        { kind: 'alkene', tl: { text: 'H', unit: 'proton' }, bl: { text: 'H', unit: 'proton' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'H', unit: 'proton' } },
      ],
    },
    rows: [
      {
        id: 'pyq105-s1',
        stepNumber: 1,
        title: 'Double Esterification Closes the 6-Membered Cyclic Oxalate Diester (−2 H₂O)',
        items: [
          { kind: 'linear', segments: [{ text: 'HO(CH₂)₂OH + HO₂CCO₂H', unit: 'backbone' }] },
          { kind: 'arrow', top: '−2 H₂O', topUnit: 'reactiveSite' },
          { kind: 'badge', title: '1,4-Dioxane-2,3-dione', subtitle: 'Cyclic oxalate diester', tone: 'teal' },
        ],
        shortCaption: 'Both hydroxyls esterify oxalic acid into a 6-membered cyclic diester.',
      },
      {
        id: 'pyq105-s2',
        stepNumber: 2,
        title: 'Pyrolysis at 210 °C Extrudes Two CO₂ Molecules to Leave Ethene Gas',
        items: [
          { kind: 'linear', segments: [{ text: '—O—CH₂—CH₂—O—CO—CO—', unit: 'reagent', anchor: 'oxalate' }] },
          { kind: 'arrow', top: '210 °C (−2 CO₂↑)', topUnit: 'proton' },
          { kind: 'alkene', tl: { text: 'H', unit: 'proton' }, bl: { text: 'H', unit: 'proton' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'H', unit: 'proton' }, subLabel: 'CH₂=CH₂' },
        ],
        shortCaption: 'Thermal decarboxylation breaks both C—O bonds symmetrically to liberate CH₂=CH₂.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP7 · PYQ-106 TO PYQ-125
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-106: Free para position in phthalein test (2-propylphenol positive)
  'u9-pyq-106': {
    kind: 'gallery',
    id: 'mcq-pyq-106',
    title: 'Phthalein Pink Colour Test: Only 2-Propylphenol Keeps an Unsubstituted Para C—H',
    kicker: 'Phthalic Anhydride + H₂SO₄ Condenses at C-4 Para to —OH; Alkyl Groups Blocking C-4 Prevent Dye Formation',
    groups: [
      {
        id: 'pyq106-pos',
        heading: 'Positive Pink Colour (Free Para Position)',
        subtotalLabel: '1 active substrate',
        cards: [
          {
            id: 'pyq106-c',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'reagent' },
                { vertex: 1, label: 'Pr', unit: 'backbone' },
                { vertex: 3, label: 'H (Free!)', unit: 'incoming' },
              ],
            },
            name: '2-Propylphenol',
            countBadge: 'Pink in NaOH ✓',
            highlight: true,
            note: 'Ortho propyl leaves C-4 open for phthalein condensation.',
          },
        ],
      },
      {
        id: 'pyq106-neg',
        heading: 'Fail Test (All Positions Para to —OH Occupied)',
        subtotalLabel: '3 blocked phenols',
        cards: [
          {
            id: 'pyq106-a',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'backbone' },
                { vertex: 1, label: 'OH', unit: 'backbone' },
                { vertex: 3, label: 'Me', unit: 'reactiveSite' },
                { vertex: 4, label: 'Pr', unit: 'reactiveSite' },
              ],
            },
            name: '1,2-Diol isomer',
            countBadge: 'Blocked C4 & C5',
          },
          {
            id: 'pyq106-b',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'backbone' },
                { vertex: 2, label: 'OH', unit: 'backbone' },
                { vertex: 3, label: 'Me', unit: 'reactiveSite' },
                { vertex: 5, label: 'Pr', unit: 'reactiveSite' },
              ],
            },
            name: '1,3-Diol isomer',
            countBadge: 'Blocked C4 & C6',
          },
          {
            id: 'pyq106-d',
            molecule: {
              kind: 'ring',
              size: 6,
              aromatic: true,
              substituents: [
                { vertex: 0, label: 'OH', unit: 'backbone' },
                { vertex: 3, label: 'Pr', unit: 'reactiveSite' },
              ],
            },
            name: '4-Propylphenol',
            countBadge: 'Blocked C4',
          },
        ],
      },
    ],
    totalSummary: { label: 'Positive Phthalein Test', formula: 'Open para C-4 =', value: '2-Propylphenol' },
    shortCaption: 'Even catechol and resorcinol fail the phthalein test when substituents block all carbons para to their —OH groups.',
  },

  // PYQ-107: 1-(2-methylcyclohexyl)ethan-1-ol + HCl -> 1-chloro-1-ethyl-2-methylcyclohexane
  'u9-pyq-107': {
    kind: 'mechanism',
    id: 'mcq-pyq-107',
    title: '1,2-Hydride Shift Into C1 Turns 2° Cation Into 3° Ring Cation Before Cl⁻ Capture',
    kicker: 'Side-Chain 2° R⁺ Upgrades to 3° Ring R⁺ (5 α-H) → 1-Chloro-1-ethyl-2-methylcyclohexane',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'CH(OH)Me', unit: 'reactiveSite' },
            { vertex: 1, label: 'Me', unit: 'backbone' },
          ],
        },
        { kind: 'arrow', top: 'HCl', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          substituents: [
            { vertex: 0, label: 'Cl, Et', unit: 'incoming' },
            { vertex: 1, label: 'Me', unit: 'backbone' },
          ],
        },
      ],
    },
    rows: [
      {
        id: 'pyq107-s1',
        stepNumber: 1,
        title: 'Dehydration Gives Exocyclic 2° Cation; Ring C1 Hydride Shifts Onto CH⁺Me',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'H', unit: 'proton', bondAfter: 'single', bondUnit: 'proton', bondAnchor: 'c1h' },
              { text: 'C1(2-Me-ring)', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH⁺Me', unit: 'reactiveSite', anchor: 'sideC' },
            ],
            subLabel: '4 α-H (2° R⁺)',
          },
          { kind: 'arrow', top: '1,2-H⁻ shift', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: '+, Et', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
            subLabel: '5 α-H (3° R⁺ at C1)',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'c1h' }, to: { item: 0, anchor: 'sideC' }, bend: 'up' },
        ],
        shortCaption: 'Shifting H⁻ from C1 produces a more stable 3° carbocation at the ring junction.',
      },
      {
        id: 'pyq107-s2',
        stepNumber: 2,
        title: 'Nucleophilic Chloride Traps Tertiary C-1 to Install Ethyl + Cl on Same Ring Carbon',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Et (+)', unit: 'reagent', anchor: 'c1' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':Cl⁻', unit: 'incoming', lonePair: 'top', anchor: 'cl' }] },
          { kind: 'arrow', top: 'Fast trap', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'Cl, Et', unit: 'incoming' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'cl' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: 'Wait for the H⁻ shift first—never pick unrearranged 1-(1-chloroethyl)-2-methylcyclohexane.',
      },
    ],
  },

  // PYQ-108: 3-ethyl-3-hydroxycyclohexan-1-one + H2SO4 -> 3-ethylcyclohex-2-en-1-one
  'u9-pyq-108': {
    kind: 'compare',
    id: 'mcq-pyq-108',
    title: 'β-Hydroxy Ketone Dehydration Selects Conjugated Enone (3-Ethylcyclohex-2-en-1-one)',
    kicker: 'Loss of H⁺ at α-Carbon C2 Establishes Reso-Stabilized C=C—C=O Conjugation (+Trisubstituted Alkene)',
    branches: [
      {
        id: 'pyq108-conj',
        title: 'Toward C2 (Conjugated Enone) ✓',
        reagentTag: 'O=C1—C2=C3(Et) Resonance',
        verdict: 'favored',
        verdictLabel: '3-Ethylcyclohex-2-en-1-one',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' },
              { vertex: 2, label: 'Et', unit: 'incoming' },
            ],
            subLabel: 'Conjugated π-system!',
          },
        ],
        shortNote: 'Acidic α-proton removal at C2 locks C=C directly into conjugation with C=O.',
      },
      {
        id: 'pyq108-unconj',
        title: 'Toward C4 or Exocyclic ✗',
        reagentTag: 'No C=C—C=O Overlap',
        verdict: 'blocked',
        verdictLabel: 'Isolated Alkene (Minor)',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [2],
            substituents: [
              { vertex: 0, label: '=O', unit: 'backbone', bond: 'double' },
              { vertex: 2, label: 'Et', unit: 'backbone' },
            ],
            subLabel: 'Unconjugated C3=C4',
          },
        ],
        shortNote: 'Double bond at C3=C4 misses stabilizing carbonyl conjugation.',
      },
    ],
    shortCaption: 'H₂SO₄ eliminates the β-hydroxy ketone toward C-2 to form conjugated 3-ethylcyclohex-2-en-1-one.',
  },

  // PYQ-109: 1-ethoxy-2-methylbutane + HI/Δ -> EtI + 2-methylbutan-1-ol -> H2SO4/Δ -> 2-methylbut-2-ene
  'u9-pyq-109': {
    kind: 'mechanism',
    id: 'mcq-pyq-109',
    title: 'HI Ether Cleavage Spares Bulky 2-Methylbutan-1-ol [A] → 1,2-H⁻ Dehydration to 2-Methylbut-2-ene [B]',
    kicker: 'I⁻ Attacks Unhindered Ethyl Carbon First (Freeing [A]), Then 1° → 3° Shift Gives Zaitsev Alkene',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'EtO—CH₂CH(Me)Et', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. HI  2. H₂SO₄, Δ', topUnit: 'proton' },
        { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Me', unit: 'incoming' }, br: { text: 'H', unit: 'proton' }, subLabel: '2-Me-but-2-ene [B]' },
      ],
    },
    rows: [
      {
        id: 'pyq109-s1',
        stepNumber: 1,
        title: 'Sₙ2 Iodide Attack Prefers Unhindered Ethyl, Releasing 2-Methylbutan-1-ol [A]',
        items: [
          { kind: 'linear', segments: [{ text: 'Et', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'O⁺HCH₂CH(Me)Et', unit: 'backbone' }] },
          { kind: 'arrow', top: 'I⁻ (Sₙ2)', topUnit: 'proton', bottom: '−EtI', bottomUnit: 'reactiveSite' },
          { kind: 'linear', segments: [{ text: 'HOCH₂CH(Me)Et', unit: 'incoming' }], subLabel: 'Alcohol [A]' },
        ],
        shortCaption: 'β-Branching blocks Sₙ2 on C₅, cleanly liberating EtI + 2-methylbutan-1-ol [A].',
      },
      {
        id: 'pyq109-s2',
        stepNumber: 2,
        title: 'Acid Dehydration With 1,2-Hydride Shift Yields Zaitsev 2-Methylbut-2-ene [B]',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Et', unit: 'backbone', bondAfter: 'single' },
              { text: 'C(Me)', unit: 'backbone', bondAfter: 'single', bondAnchor: 'c2h' },
              { text: 'H', unit: 'proton', anchor: 'hShift' },
              { text: '—CH₂', unit: 'reactiveSite', anchor: 'c1', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'OH₂⁺', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: '1,2-H⁻, −H⁺', topUnit: 'proton' },
          { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Me', unit: 'incoming' }, br: { text: 'H', unit: 'proton' }, subLabel: '[B]' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'hShift' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: '1° → 3° hydride shift drives clean formation of trisubstituted 2-methylbut-2-ene.',
      },
    ],
  },

  // PYQ-110: Ethyne + LiNH2 + 2-bromo-3-methylbutane -> [P] -> HgSO4/H2SO4, NaBH4 -> [Q] -> H2SO4/Δ -> 2,3-dimethylpent-2-ene
  'u9-pyq-110': {
    kind: 'mechanism',
    id: 'mcq-pyq-110',
    title: 'Alkyne Assembly → Ketone Hydration/Reduction → 1,2-H⁻ Shift to 2,3-Dimethylpent-2-ene',
    kicker: 'HC≡C⁻ + i-PrCH(Br)Me → [P] (C7 Alkyne) → [Q] (2° Alcohol) → Tetrasubstituted Alkene [R]',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'HC≡C—CH(Me)iPr', unit: 'backbone' }], subLabel: '[P] (C7 yne)' },
        { kind: 'arrow', top: 'Hg²⁺→NaBH₄→H⁺/Δ', topUnit: 'reagent' },
        { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Et', unit: 'incoming' }, br: { text: 'Me', unit: 'backbone' }, subLabel: '2,3-Me₂pent-2-ene' },
      ],
    },
    rows: [
      {
        id: 'pyq110-s1',
        stepNumber: 1,
        title: 'Kucherov Hydration + NaBH₄ Converts Terminal Alkyne [P] Into 2° Alcohol [Q]',
        items: [
          { kind: 'linear', segments: [{ text: 'HC≡C—CH(Me)iPr', unit: 'backbone' }] },
          { kind: 'arrow', top: '1. Hg²⁺/H⁺  2. NaBH₄', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'MeCH(OH)CH(Me)iPr', unit: 'reagent' }], subLabel: 'Alcohol [Q]' },
        ],
        shortCaption: 'Markovnikov hydration yields the methyl ketone, which NaBH₄ reduces to C7 2° alcohol [Q].',
      },
      {
        id: 'pyq110-s2',
        stepNumber: 2,
        title: 'Dehydration With C3→C2 1,2-Hydride Shift Yields Tetrasubstituted Alkene [R]',
        items: [
          { kind: 'linear', segments: [{ text: 'MeCH(OH₂⁺)CH(Me)iPr', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'H₂SO₄, Δ (1,2-H⁻)', topUnit: 'proton' },
          { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Et', unit: 'incoming' }, br: { text: 'Me', unit: 'backbone' }, subLabel: '[R]' },
        ],
        shortCaption: 'C3—H⁻ migrates to C2⁺ so H⁺ loss across C2=C3 gives tetrasubstituted 2,3-dimethylpent-2-ene.',
      },
    ],
  },

  // PYQ-111: Neopentyl alcohol dehydration ratio (85:15 2-methylbut-2-ene : 2-methylbut-1-ene)
  'u9-pyq-111': {
    kind: 'mechanism',
    id: 'mcq-pyq-111',
    title: 'Neopentyl Alcohol + H⁺: Concerted 1,2-Me Shift Splits Into 85% Zaitsev & 15% Terminal Alkene',
    kicker: 'Both Products Arise From the Rearranged 2-Methylbutan-2-yl Cation (Never Unrearranged 3-Methylbut-1-ene)',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Me₃C—CH₂OH', unit: 'backbone' }] },
        { kind: 'arrow', top: 'H⁺, Δ (1,2-Me)', topUnit: 'proton' },
        { kind: 'linear', segments: [{ text: 'Me₂C=CHMe (85%)', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'CH₂=C(Me)Et (15%)', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq111-s1',
        stepNumber: 1,
        title: 'Concerted Loss of H₂O & 1,2-Methyl Shift Generates Tertiary 2-Methylbutan-2-yl Cation',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me', unit: 'reagent', anchor: 'me', bondAfter: 'single' },
              { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂', unit: 'backbone', anchor: 'ch2', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
              { text: 'OH₂⁺', unit: 'reactiveSite' },
            ],
          },
          { kind: 'arrow', top: '1,2-Me (−H₂O)', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Me₂C⁺—CH₂CH₃', unit: 'incoming' }], subLabel: '3° R⁺ (C2)' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'me' }, to: { item: 0, anchor: 'ch2' }, bend: 'up' },
        ],
        shortCaption: 'Methyl migrates simultaneously as H₂O leaves, completely bypassing any primary neopentyl cation.',
      },
      {
        id: 'pyq111-s2',
        stepNumber: 2,
        title: 'Deprotonation at Internal CH₂ (85%) Dominates Over Terminal CH₃ (15%)',
        items: [
          { kind: 'linear', segments: [{ text: 'Me₂C⁺Et', unit: 'incoming' }] },
          { kind: 'arrow', top: '−H⁺ (C3 vs C1)', topUnit: 'proton' },
          { kind: 'badge', title: '85% 2-Me-2-ene', subtitle: 'Zaitsev (A)', tone: 'teal' },
          { kind: 'badge', title: '15% 2-Me-1-ene', subtitle: 'Terminal (B)', tone: 'violet' },
        ],
        shortCaption: 'Neither product is 3-methylbut-1-ene because the methyl migration occurs first.',
      },
    ],
  },

  // PYQ-112: Polyhydroxy substrate + CrO3 -> CAN red test ONLY from remaining 3° alcohol (b)
  'u9-pyq-112': {
    kind: 'ladder',
    id: 'mcq-pyq-112',
    title: 'Anhydrous CrO₃ + CAN Test Filter: Only 3° Alcohol (b) Survives & Gives Clear Red Ce(IV) Complex',
    kicker: '1° (a) & 2° (c) Oxidize to C=O · Phenol (d) Survives CrO₃ But Turns Brown-Black With CAN (Not Red)',
    mode: 'matrix',
    reagents: [
      { id: 'cro3', label: 'CrO₃ (anh.)', subLabel: 'Oxidation', tone: 'reactiveSite' },
      { id: 'can', label: 'CAN Test', subLabel: 'Red Ce(IV)?', tone: 'reagent' },
    ],
    targets: [
      {
        id: 't-ac',
        molecule: { kind: 'linear', segments: [{ text: '1° (a) / 2° (c)', unit: 'backbone' }] },
        label: 'Aliphatic a & c',
        outcomes: {
          cro3: { status: 'reacts', productLabel: 'Oxidized to CHO / C=O' },
          can: { status: 'inert', productLabel: 'Gone before CAN' },
        },
      },
      {
        id: 't-b',
        molecule: { kind: 'linear', segments: [{ text: '3° R₃C—OH (b)', unit: 'reagent' }] },
        label: 'Tertiary (b) ✓',
        outcomes: {
          cro3: { status: 'inert', productLabel: 'Survives (no α-H) ✓' },
          can: { status: 'reacts', productLabel: 'Positive Red CAN ✓' },
        },
      },
      {
        id: 't-d',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH (d)', unit: 'proton' }] },
        label: 'Phenolic (d)',
        outcomes: {
          cro3: { status: 'inert', productLabel: 'Remains Ar—OH' },
          can: { status: 'inert', productLabel: 'Brown-black (not red)' },
        },
      },
    ],
    shortCaption: 'CrO₃ removes 1° (a) and 2° (c); between surviving 3° alcohol (b) and phenol (d), only aliphatic —OH (b) gives a positive red CAN test.',
  },

  // PYQ-113: Benzyl vinyl ether (C9H10O) + HI -> PhCH2I (yellow AgI) + CH2=CHOH -> CH3CHO (Iodoform+)
  'u9-pyq-113': {
    kind: 'transformation',
    id: 'mcq-pyq-113',
    title: 'Benzyl Vinyl Ether [A, C₉H₁₀O] + HI → PhCH₂I (AgI↓) + Vinyl Alcohol → CH₃CHO (Iodoform+)',
    kicker: 'sp² Vinyl C—O Resists Cleavage; Benzylic CH₂—O Cleaves to Give AgI-Active Iodide + Tautomerizing Enol',
    items: [
      { kind: 'linear', segments: [{ text: 'PhCH₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' }, { text: 'O—CH=CH₂', unit: 'incoming' }], subLabel: 'A (C₉H₁₀O)' },
      { kind: 'arrow', top: 'conc. HI', topUnit: 'proton' },
      { kind: 'linear', segments: [{ text: 'PhCH₂I', unit: 'reagent' }], subLabel: 'B (AgNO₃ → AgI↓)' },
      { kind: 'plus' },
      { kind: 'linear', segments: [{ text: 'CH₂=CHOH ⇌ CH₃CHO', unit: 'incoming' }], subLabel: 'C ⇌ D (Iodoform +)' },
    ],
    shortCaption: 'Cleaving the benzylic C—O bond releases benzyl iodide (B) plus vinyl alcohol (C), which tautomerizes to acetaldehyde (D).',
  },

  // PYQ-114: Nitration of 2-methyl-5-nitrophenol -> 2-methyl-4,5-dinitrophenol
  'u9-pyq-114': {
    kind: 'compare',
    id: 'mcq-pyq-114',
    title: 'Regioselective Nitration of 2-Methyl-5-nitrophenol Selects Open Para C-4 Over Crowded C-6',
    kicker: 'Strongest +M —OH Directs Both C-4 (Para) and C-6 (Ortho), While Sterics Decide Cleanly for C-4',
    branches: [
      {
        id: 'pyq114-c4',
        title: 'Attack Para to —OH (Open C-4) ✓',
        reagentTag: 'Unhindered · Both —OH & Me Agree',
        verdict: 'favored',
        verdictLabel: '2-Me-4,5-dinitrophenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 3, label: 'NO₂ (new)', unit: 'incoming' },
              { vertex: 4, label: 'NO₂', unit: 'proton' },
            ],
          },
        ],
        shortNote: 'Sterically accessible C-4 nitration yields 2-methyl-4,5-dinitrophenol and stops (two NO₂ groups).',
      },
      {
        id: 'pyq114-c6',
        title: 'Attack Ortho Between —OH & —NO₂ (C-6) ✗',
        reagentTag: 'Flanked By Two Groups',
        verdict: 'blocked',
        verdictLabel: 'Sterically Crowded',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'backbone' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 4, label: 'NO₂', unit: 'proton' },
              { vertex: 5, label: 'NO₂ (clash)', unit: 'reactiveSite' },
            ],
          },
        ],
        shortNote: 'Double ortho crowding next to 1-OH and 5-NO₂ strongly suppresses substitution at C-6.',
      },
    ],
    shortCaption: 'Strongly activating —OH directs NO₂⁺ selectively to open para C-4, yielding 2-methyl-4,5-dinitrophenol.',
  },

  // PYQ-115: 2-methyl-2H-chromene -> xs HBr -> alc. KOH/H+ -> O3/Zn, H3O+ -> Salicylaldehyde
  'u9-pyq-115': {
    kind: 'mechanism',
    id: 'mcq-pyq-115',
    title: '2-Methyl-2H-chromene Cascade: sp³ Ether Ring Cleavage + E2 + Ozonolysis → Salicylaldehyde',
    kicker: 'Phenolic C(sp²)—O Stays Intact Throughout; Reductive O₃/Zn Stops at Ortho —CHO',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O—C(Me)=', unit: 'reactiveSite' }, { vertex: 1, label: 'CH=CH', unit: 'backbone' }], subLabel: 'Chromene' },
        { kind: 'arrow', top: '1. xs HBr  2. KOH  3. O₃/Zn', topUnit: 'reagent' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'CHO', unit: 'incoming' }], subLabel: 'Salicylaldehyde [C]' },
      ],
    },
    rows: [
      {
        id: 'pyq115-s1',
        stepNumber: 1,
        title: 'Excess HBr Cleaves sp³ C—O (Preserving Phenolic —OH), Followed by Double E2 to Diene [B]',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'CHBrC₂H₃BrMe', unit: 'reactiveSite' },
            ],
            subLabel: 'Dibromide [A]',
          },
          { kind: 'arrow', top: 'alc. KOH / H⁺', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: '(CH=CH)₂H', unit: 'backbone' },
            ],
            subLabel: 'Diene [B]',
          },
        ],
        shortCaption: 'sp² Ar—O never breaks; double elimination builds conjugated ortho-butadienylphenol [B].',
      },
      {
        id: 'pyq115-s2',
        stepNumber: 2,
        title: 'Reductive Ozonolysis Cleaves Exocyclic C=C Directly to Ortho-Hydroxybenzaldehyde [C]',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'CH=CH—R', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: 'O₃ / Zn, H₃O⁺', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'CHO', unit: 'incoming' },
            ],
            subLabel: 'Product [C]',
          },
        ],
        shortCaption: 'Zn-reductive ozonolysis stops at the aldehyde → 2-hydroxybenzaldehyde (salicylaldehyde).',
      },
    ],
  },

  // PYQ-116: C9H18O3 boiling point (1,3,5-tris(hydroxymethyl)cyclohexane vs trimethoxycyclohexane)
  'u9-pyq-116': {
    kind: 'compare',
    id: 'mcq-pyq-116',
    title: 'Isomers C₉H₁₈O₃: Three H-Bonding —CH₂OH Arms (A) Boil Far Higher Than Three —OMe (B)',
    kicker: 'Match Both Identical Formula (C₉H₁₈O₃) and Extensive Intermolecular O—H···O Networking',
    branches: [
      {
        id: 'pyq116-a',
        title: 'Higher b.p. A: 1,3,5-(CH₂OH)₃ ✓',
        reagentTag: 'C₉H₁₈O₃ · 3× O—H···O H-Bonds',
        verdict: 'favored',
        verdictLabel: 'Higher Boiling Point (A)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'CH₂OH', unit: 'reagent' },
              { vertex: 2, label: 'CH₂OH', unit: 'reagent' },
              { vertex: 4, label: 'CH₂OH', unit: 'reagent' },
            ],
          },
        ],
        shortNote: 'Three primary hydroxyls form extensive 3D hydrogen bonding between cyclohexane rings.',
      },
      {
        id: 'pyq116-b',
        title: 'Lower b.p. B: 1,3,5-(OMe)₃',
        reagentTag: 'C₉H₁₈O₃ · No —OH Proton',
        verdict: 'alt',
        verdictLabel: 'Lower Boiling Point (B)',
        items: [
          {
            kind: 'ring',
            size: 6,
            substituents: [
              { vertex: 0, label: 'OMe', unit: 'backbone' },
              { vertex: 2, label: 'OMe', unit: 'backbone' },
              { vertex: 4, label: 'OMe', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'Exact constitutional isomer lacking O—H bonds → weak dipole forces only.',
      },
    ],
    shortCaption: 'Both are C₉H₁₈O₃ isomers; three —OH groups make 1,3,5-tris(hydroxymethyl)cyclohexane (A) boil higher than trimethoxycyclohexane (B).',
  },

  // PYQ-117: Increasing C—OH bond length: phenol < p-ethoxyphenol < methanol
  'u9-pyq-117': {
    kind: 'ladder',
    id: 'mcq-pyq-117',
    title: 'Increasing C—OH Bond Length: Phenol (136 pm) < p-Ethoxyphenol < Methanol (142 pm)',
    kicker: 'sp² Partial Double-Bond Character Shortens Phenolic C—O; Para +M —OEt Slightly Weakens That Delocalization',
    mode: 'ranked',
    directionLabel: 'Shortest C—O Bond (Phenol) → Longest Single C(sp³)—O Bond (Methanol)',
    rungs: [
      {
        id: 'pyq117-ph',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        label: 'Phenol (Strongest C=O Character)',
        metric: '~136 pm (Shortest)',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'sp² ring carbon + strong O→ring lone-pair π conjugation pulls C and O tightly together.',
      },
      {
        id: 'pyq117-peo',
        molecule: {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH', unit: 'incoming' },
            { vertex: 3, label: 'OEt (+M)', unit: 'proton' },
          ],
        },
        label: 'p-Ethoxyphenol (+M Competes)',
        metric: '~137–138 pm',
        strength: 72,
        tone: 'incoming',
        note: 'Para +M —OEt donates density into the ring, slightly reducing —OH → ring partial double bonding.',
      },
      {
        id: 'pyq117-me',
        molecule: { kind: 'linear', segments: [{ text: 'CH₃', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reactiveSite' }] },
        label: 'Methanol (Pure sp³ Single Bond)',
        metric: '~142 pm (Longest)',
        strength: 30,
        tone: 'reactiveSite',
        note: 'No π-resonance and larger sp³ carbon radius give a full single bond.',
      },
    ],
    shortCaption: 'Bond length increases as C=O partial double-bond character drops: phenol < p-ethoxyphenol < methanol.',
  },

  // PYQ-118: Nerol + dil. H2SO4 -> alpha-terpineol
  'u9-pyq-118': {
    kind: 'mechanism',
    id: 'mcq-pyq-118',
    title: 'Nerol Z-Allylic Cyclization in dil. H₂SO₄ → 6-Membered α-Terpineol',
    kicker: 'Loss of Allylic H₂O + Geometric (Z)-Fold Lets C6=C7 π-Bond Close a Strain-Free Cyclohexene Ring',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'Nerol (Z-diene-ol)', unit: 'backbone' }] },
        { kind: 'arrow', top: 'dil. H₂SO₄', topUnit: 'proton', bottom: '6-endo cyclize', bottomUnit: 'reagent' },
        {
          kind: 'ring',
          size: 6,
          doubleEdges: [1],
          substituents: [
            { vertex: 1, label: 'Me', unit: 'backbone' },
            { vertex: 4, label: 'C(OH)Me₂', unit: 'incoming' },
          ],
          subLabel: 'α-Terpineol',
        },
      ],
    },
    rows: [
      {
        id: 'pyq118-s1',
        stepNumber: 1,
        title: 'Z-Allylic Cation Pre-Organizes C6=C7 Opposite C1⁺ for 6-Endo Ring Closure',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C', unit: 'backbone', bondAfter: 'double', bondAnchor: 'c6pi', bondUnit: 'reagent' },
              { text: 'CH(CH₂)₂C(Me)=CH', unit: 'backbone', bondAfter: 'single' },
              { text: 'CH₂⁺', unit: 'reactiveSite', anchor: 'c1' },
            ],
          },
          { kind: 'arrow', top: 'Intramolecular 6-endo', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 4, label: 'C⁺Me₂', unit: 'incoming' },
            ],
            subLabel: '3° Terpinyl cation',
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'c6pi' }, to: { item: 0, anchor: 'c1' }, bend: 'up' },
        ],
        shortCaption: 'Closing to C1 leaves the positive charge on the tertiary exocyclic C-7 carbon.',
      },
      {
        id: 'pyq118-s2',
        stepNumber: 2,
        title: 'Water Capture Followed by Deprotonation Delivers α-Terpineol',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 4, label: 'C⁺Me₂', unit: 'reagent', anchor: 'c7' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H₂O:', unit: 'incoming', lonePair: 'top', anchor: 'h2o' }] },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1],
            substituents: [
              { vertex: 1, label: 'Me', unit: 'backbone' },
              { vertex: 4, label: 'C(OH)Me₂', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'h2o' }, to: { item: 0, anchor: 'c7' }, bend: 'up' },
        ],
        shortCaption: 'Z-stereochemistry places the leaving group close to C6=C7, driving rapid monoterpene cyclization.',
      },
    ],
  },

  // PYQ-119: Nitro-alkoxide stability (C > B > A)
  'u9-pyq-119': {
    kind: 'ladder',
    id: 'mcq-pyq-119',
    title: 'Nitro-Alkoxide Stability: Direct −M to O₂N (C) > Enolate + −I (B) > No Resonance (A)',
    kicker: 'Conjugated O⁻ Delocalization Into Nitro Oxygens Beats Cross-Conjugated Enolate & sp³ Alkoxide',
    mode: 'ranked',
    directionLabel: 'Most Stable Anion (C) → Least Stable Localized Alkoxide (A)',
    rungs: [
      {
        id: 'pyq119-c',
        molecule: { kind: 'linear', segments: [{ text: 'O₂N—CH=CH', unit: 'reagent', bondAfter: 'single' }, { text: 'O⁻', unit: 'incoming' }] },
        label: '(C) O₂N—CH=CH—O⁻',
        metric: 'Full −M onto —NO₂',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'O⁻ lone pair delocalizes all the way onto electronegative oxygens of the nitro group.',
      },
      {
        id: 'pyq119-b',
        molecule: { kind: 'linear', segments: [{ text: 'CH₂=C(NO₂)', unit: 'incoming', bondAfter: 'single' }, { text: 'O⁻', unit: 'reactiveSite' }] },
        label: '(B) CH₂=C(NO₂)—O⁻',
        metric: 'Enolate + −I',
        strength: 66,
        tone: 'incoming',
        note: 'Resonates onto CH₂ carbon as an enolate while —NO₂ pulls inductively (−I).',
      },
      {
        id: 'pyq119-a',
        molecule: { kind: 'linear', segments: [{ text: 'CH₃CH(NO₂)', unit: 'backbone', bondAfter: 'single' }, { text: 'O⁻', unit: 'reactiveSite' }] },
        label: '(A) CH₃CH(NO₂)—O⁻',
        metric: 'Zero resonance',
        strength: 30,
        tone: 'reactiveSite',
        note: 'sp³ CH blocks π conjugation; charge sits localized on one oxygen (weak −I only).',
      },
    ],
    shortCaption: 'Decreasing stability of the three oxyanions is cleanly (C) > (B) > (A).',
  },

  // PYQ-120: m-Cresol + propargyl bromide + K2CO3/acetone -> O-alkylated propargyl ether
  'u9-pyq-120': {
    kind: 'mechanism',
    id: 'mcq-pyq-120',
    title: 'Williamson O-Alkylation of m-Cresol With Propargyl Bromide in K₂CO₃/Acetone',
    kicker: 'Polar Aprotic Acetone Drives Exclusive O-Alkylation (No Ring C-Alkylation) via Sₙ2',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'Me', unit: 'backbone' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'HC≡CCH₂Br', unit: 'incoming' }] },
        { kind: 'arrow', top: 'K₂CO₃ / acetone', topUnit: 'proton' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OCH₂C≡CH', unit: 'incoming' }, { vertex: 2, label: 'Me', unit: 'backbone' }] },
      ],
    },
    rows: [
      {
        id: 'pyq120-s1',
        stepNumber: 1,
        title: 'Weak Base K₂CO₃ Deprotonates m-Cresol to 3-Methylphenoxide Anion',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 2, label: 'Me', unit: 'backbone' }] },
          { kind: 'arrow', top: 'K₂CO₃', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent' }, { vertex: 2, label: 'Me', unit: 'backbone' }] },
        ],
        shortCaption: 'Deprotonation unlocks the strongly nucleophilic phenoxide oxygen.',
      },
      {
        id: 'pyq120-s2',
        stepNumber: 2,
        title: 'Sₙ2 Displacement at Primary Propargylic —CH₂Br Yields Aryl Propargyl Ether',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'O⁻', unit: 'reagent', lonePair: 'top', anchor: 'oNeg' }, { vertex: 2, label: 'Me', unit: 'backbone' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'Br', unit: 'reactiveSite', bondAfter: 'cleave', bondUnit: 'reactiveSite', anchor: 'br', bondAnchor: 'cBr' },
              { text: 'CH₂C≡CH', unit: 'incoming', anchor: 'c1' },
            ],
          },
          { kind: 'arrow', top: 'Sₙ2 (acetone)', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'm-MeC₆H₄—OCH₂C≡CH', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oNeg' }, to: { item: 2, anchor: 'c1' }, bend: 'up' },
          { from: { item: 2, anchor: 'cBr' }, to: { item: 2, anchor: 'br' }, bend: 'down' },
        ],
        shortCaption: 'Gives 1-methyl-3-(prop-2-yn-1-yloxy)benzene as major product.',
      },
    ],
  },

  // PYQ-121: 3-(3-hydroxyphenyl)propan-1-ol -> CrO3 -> SOCl2 -> Δ -> 5-hydroxyindan-1-one
  'u9-pyq-121': {
    kind: 'mechanism',
    id: 'mcq-pyq-121',
    title: 'CrO₃ + SOCl₂ + Thermal Intramolecular Acylation Para to —OH → 5-Hydroxyindan-1-one',
    kicker: 'SOCl₂ Converts Carboxylic Acid to —COCl Without Harming Phenolic —OH; Ring Closes Para to —OH',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: '(CH₂)₃OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'CrO₃ → SOCl₂ → Δ', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH (C5)', unit: 'reagent' },
            { vertex: 2, label: 'C₂H₄', unit: 'backbone' },
            { vertex: 3, label: 'CO (C1)', unit: 'incoming' },
          ],
          subLabel: '5-OH-indan-1-one',
        },
      ],
    },
    rows: [
      {
        id: 'pyq121-s1',
        stepNumber: 1,
        title: 'CrO₃ Oxidizes 1° —OH to —COOH, Then SOCl₂ Forms Acid Chloride While Sparing Phenol',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: '(CH₂)₃OH', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '1. CrO₃  2. SOCl₂', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: '(CH₂)₂COCl', unit: 'incoming' }] },
        ],
        shortCaption: 'Aliphatic chain becomes a tethered acyl chloride ready for electrophilic cyclization.',
      },
      {
        id: 'pyq121-s2',
        stepNumber: 2,
        title: 'Thermal Intramolecular Acylation Closes Unhindered Ring Para to —OH',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: '(CH₂)₂COCl', unit: 'incoming' }] },
          { kind: 'arrow', top: 'Δ (Para FC)', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH (C5)', unit: 'reagent' },
              { vertex: 2, label: 'C₂H₄', unit: 'backbone' },
              { vertex: 3, label: 'CO (C1)', unit: 'incoming' },
            ],
          },
        ],
        shortCaption: 'Ring closure avoids crowded C2 between substituents, yielding 5-hydroxyindan-1-one.',
      },
    ],
  },

  // PYQ-122: Bifunctional Ar-OMe + Ar-CH(CN)OiPr + excess HI -> 2-(3-hydroxyphenyl)-2-iodoacetonitrile
  'u9-pyq-122': {
    kind: 'compare',
    id: 'mcq-pyq-122',
    title: 'Excess HI on Dual Ether: Aryl —OMe Stays Phenol, Benzylic —CH(CN)OiPr Installs Iodine',
    kicker: 'Sₙ2 Methyl Loss Protects Phenolic —OH; Benzylic Cation Stabilization Puts —I on CH(CN)',
    substrate: {
      label: '3-MeO—C₆H₄—CH(CN)—O—i-Pr + Excess HI',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OMe (Aryl)', unit: 'reagent' },
            { vertex: 2, label: 'CH(CN)OiPr', unit: 'incoming' },
          ],
        },
      ],
    },
    branches: [
      {
        id: 'pyq122-aryl',
        title: 'Site 1: Aryl Methyl Ether → Phenol ✓',
        reagentTag: 'C(sp²)—O Bond Never Breaks',
        verdict: 'favored',
        verdictLabel: 'Keeps —OH (+ MeI)',
        items: [{ kind: 'linear', segments: [{ text: 'ArO⁺H—Me + I⁻', unit: 'reagent' }, { text: ' → ', unit: 'proton' }, { text: 'Ar—OH + MeI', unit: 'reagent' }] }],
        shortNote: 'Iodide cannot displace phenolic oxygen from the sp² benzene carbon.',
      },
      {
        id: 'pyq122-benz',
        title: 'Site 2: Benzylic Ether → Benzylic Iodide ✓',
        reagentTag: 'Resonance-Stabilized Benzylic C⁺',
        verdict: 'alt',
        verdictLabel: 'Installs —I (+ iPrOH/iPrI)',
        items: [{ kind: 'linear', segments: [{ text: 'ArCH(CN)O⁺HiPr', unit: 'incoming' }, { text: ' → ', unit: 'proton' }, { text: 'ArCH(I)CN', unit: 'incoming' }] }],
        shortNote: 'Protonated —OiPr leaves cleanly as iPrOH to give 2-(3-hydroxyphenyl)-2-iodoacetonitrile.',
      },
    ],
    shortCaption: 'Two independent ether rules converge cleanly: phenolic —OH persists at C-3 while I⁻ substitutes the benzylic α-cyano position.',
  },

  // PYQ-123: 3-hydroxycyclohexan-1-one -> PBr3 -> alc. KOH -> cyclohex-2-en-1-one
  'u9-pyq-123': {
    kind: 'mechanism',
    id: 'mcq-pyq-123',
    title: 'PBr₃ + Alc. KOH on 3-Hydroxycyclohexanone Yields Conjugated Cyclohex-2-en-1-one',
    kicker: 'Step 1 Replaces —OH → —Br; Step 2 Abstracts Acidic α-Proton at C-2 to Form Conjugated Enone',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' }, { vertex: 2, label: 'OH', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: '1. PBr₃', topUnit: 'reagent', bottom: '2. alc. KOH', bottomUnit: 'incoming' },
        { kind: 'ring', size: 6, doubleEdges: [1], substituents: [{ vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' }], subLabel: 'Cyclohex-2-en-1-one' },
      ],
    },
    rows: [
      {
        id: 'pyq123-s1',
        stepNumber: 1,
        title: 'PBr₃ Converts 2° Alcohol Into 3-Bromocyclohexan-1-one',
        items: [
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' }, { vertex: 2, label: 'OH', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'PBr₃', topUnit: 'reagent' },
          { kind: 'ring', size: 6, substituents: [{ vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' }, { vertex: 2, label: 'Br', unit: 'reagent' }] },
        ],
        shortCaption: 'Clean nucleophilic bromination installs a good —Br leaving group at C-3.',
      },
      {
        id: 'pyq123-s2',
        stepNumber: 2,
        title: 'E2 Loss Removes Acidic C-2 Proton Between C=O and C—Br (Conjugated Enone)',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'O=C1', unit: 'reactiveSite', bondAfter: 'single' },
              { text: 'CH', unit: 'backbone', bondAfter: 'single', bondAnchor: 'c2H' },
              { text: 'H', unit: 'proton', anchor: 'h2' },
              { text: '—CH(Br)', unit: 'reagent' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: ':OH⁻', unit: 'incoming', lonePair: 'top', anchor: 'oh' }] },
          { kind: 'arrow', top: 'E2 (Conjugate)', topUnit: 'incoming' },
          { kind: 'ring', size: 6, doubleEdges: [1], substituents: [{ vertex: 0, label: '=O', unit: 'reactiveSite', bond: 'double' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'oh' }, to: { item: 0, anchor: 'h2' }, bend: 'up' },
        ],
        shortCaption: 'C=C forms between C-2 and C-3 (conjugated with C=O), avoiding unconjugated C-3=C-4.',
      },
    ],
  },

  // PYQ-124: CH3-CH=CH-CO2CH3 + LiAlH4 -> CH3-CH=CH-CH2OH
  'u9-pyq-124': {
    kind: 'transformation',
    id: 'mcq-pyq-124',
    title: 'LiAlH₄ Chemoselectively Reduces Aliphatic Ester (—CO₂Me) While Sparing C=C',
    kicker: 'Non-Aryl α,β-Unsaturated Ester Stops at Allylic Alcohol CH₃—CH=CH—CH₂OH (No Alkene Reduction)',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'MeCH=CH', unit: 'backbone', bondAfter: 'single' },
          { text: 'CO₂Me', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: '1. LiAlH₄  2. H₂O', topUnit: 'reagent', bottom: '−MeOH', bottomUnit: 'proton' },
      {
        kind: 'linear',
        segments: [
          { text: 'MeCH=CH', unit: 'backbone', bondAfter: 'single' },
          { text: 'CH₂OH', unit: 'incoming' },
        ],
        subLabel: 'But-2-en-1-ol',
      },
    ],
    shortCaption: 'LiAlH₄ converts the ester carbonyl via two hydride additions to —CH₂OH, keeping the aliphatic C=C bond intact.',
  },

  // PYQ-125: 3-methoxystyrene + excess conc. HBr -> 3-(1-bromoethyl)phenol
  'u9-pyq-125': {
    kind: 'transformation',
    id: 'mcq-pyq-125',
    title: '3-Methoxystyrene + Excess HBr, Δ: Markovnikov Benzylic Br + Aryl Ether → Phenol',
    kicker: 'Protonates Terminal =CH₂ to Benzylic Cation While Breaking sp³ Methyl Ether Bond (Sparing C(sp²)—O)',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OMe', unit: 'reagent' },
          { vertex: 2, label: 'CH=CH₂', unit: 'reactiveSite' },
        ],
      },
      { kind: 'arrow', top: 'Excess conc. HBr, Δ', topUnit: 'proton', bottom: '−MeBr', bottomUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 2, label: 'CH(Br)Me', unit: 'incoming' },
        ],
        subLabel: '3-(1-Bromoethyl)phenol',
      },
    ],
    shortCaption: 'HBr both adds Markovnikov across the vinyl styrene (benzylic cation) and cleaves —OMe to phenolic —OH.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP8 · PYQ-126 TO PYQ-148
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-126: 2-phenylbutan-2-ol cannot be prepared by HCHO + PhCH(Me)CH2MgX
  'u9-pyq-126': {
    kind: 'gallery',
    id: 'mcq-pyq-126',
    title: 'Retro-Synthesis of 3° Alcohol PhC(OH)(Me)(Et): Three Valid Ketone Routes vs 1° HCHO Trap',
    kicker: 'Formaldehyde (HCHO) + Any R—MgX Always Produces a 1° Alcohol —CH₂OH, Never Tertiary 2-Phenylbutan-2-ol',
    groups: [
      {
        id: 'pyq126-bad',
        heading: 'Cannot Give 3° Target (Yields 1° Alcohol Instead!)',
        subtotalLabel: '1 invalid route',
        cards: [
          {
            id: 'pyq126-d',
            molecule: {
              kind: 'linear',
              segments: [
                { text: 'HCHO', unit: 'reactiveSite' },
                { text: ' + ', unit: 'proton' },
                { text: 'RMgX', unit: 'backbone' },
              ],
            },
            name: '1° PhCH(Me)CH₂CH₂OH',
            countBadge: 'Wrong (1° ROH) ✗',
            highlight: true,
            note: 'Formaldehyde can only ever build primary alcohols R—CH₂OH.',
          },
        ],
      },
      {
        id: 'pyq126-ok',
        heading: 'All Three Valid Ketone + RMgX Disconnections',
        subtotalLabel: 'Give PhC(OH)(Me)(Et)',
        cards: [
          {
            id: 'pyq126-a',
            molecule: { kind: 'carbonyl', left: { text: 'Et', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
            name: 'Butan-2-one + PhMgX',
            countBadge: 'Valid 3° ✓',
          },
          {
            id: 'pyq126-b',
            molecule: { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
            name: 'PhCOMe + EtMgX',
            countBadge: 'Valid 3° ✓',
          },
          {
            id: 'pyq126-c',
            molecule: { kind: 'carbonyl', left: { text: 'Ph', unit: 'backbone' }, right: { text: 'Et', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
            name: 'PhCOEt + MeMgX',
            countBadge: 'Valid 3° ✓',
          },
        ],
      },
    ],
    totalSummary: { label: 'Fails 3° Synthesis', formula: 'HCHO always gives', value: '1° Alcohol (D)' },
    shortCaption: 'Any two groups + ketone plus the third via RMgX builds 2-phenylbutan-2-ol; HCHO + RMgX stops at a 1° alcohol.',
  },

  // PYQ-127: 3-(but-3-en-1-yl)phenol + HCl -> AlCl3 -> 1-methyl-2,3-dihydro-1H-inden-5-ol
  'u9-pyq-127': {
    kind: 'mechanism',
    id: 'mcq-pyq-127',
    title: 'Markovnikov HCl + Para Friedel–Crafts Cyclization → 1-Methyl-2,3-dihydro-1H-inden-5-ol',
    kicker: 'AlCl₃ Forms a 2° Side-Chain Carbocation That Closes Onto Unhindered Para Carbon Keeping Phenolic —OH',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: '(CH₂)₂CH=CH₂', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: '(i) HCl  (ii) AlCl₃', topUnit: 'proton' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH (C5)', unit: 'reagent' },
            { vertex: 2, label: 'CH₂—CH₂', unit: 'backbone' },
            { vertex: 3, label: 'CHMe (C1)', unit: 'incoming' },
          ],
        },
      ],
    },
    rows: [
      {
        id: 'pyq127-s1',
        stepNumber: 1,
        title: 'HCl Adds Markovnikov Across Terminal Alkene → 3-(3-Chlorobutyl)phenol',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'C₂H₄CH=CH₂', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'HCl (Mark.)', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'C₂H₄CHClMe', unit: 'incoming' }] },
        ],
        shortCaption: 'Secondary carbocation places —Cl at internal C-3 while leaving phenolic —OH intact.',
      },
      {
        id: 'pyq127-s2',
        stepNumber: 2,
        title: 'Anhydrous AlCl₃ Triggers Intramolecular Ring Closure at Unhindered Para Carbon C-4',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 2, label: '(CH₂)₂CH⁺Me', unit: 'incoming', anchor: 'cat' },
              { vertex: 3, label: 'C4 (para)', unit: 'backbone', anchor: 'paraC' },
            ],
          },
          { kind: 'arrow', top: 'AlCl₃ (−HCl)', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH (C5)', unit: 'reagent' },
              { vertex: 2, label: 'CH₂—CH₂', unit: 'backbone' },
              { vertex: 3, label: 'CHMe (C1)', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'paraC' }, to: { item: 0, anchor: 'cat' }, bend: 'down' },
        ],
        shortCaption: 'Builds a strain-free 5-membered indane ring fused para to —OH.',
      },
    ],
  },

  // PYQ-128: 4-hydroxybenzenesulfonic acid + excess Br2 (aq.) -> 2,4,6-tribromophenol (ipso desulfonation)
  'u9-pyq-128': {
    kind: 'mechanism',
    id: 'mcq-pyq-128',
    title: 'Ipso-Desulfonation in Excess Aqueous Br₂: —SO₃H Ejected to Yield 2,4,6-Tribromophenol',
    kicker: 'Strong —OH Activation Plus Reversible Sulfonation Lets Br⁺ Displace Both Ortho H’s AND Para —SO₃H',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'SO₃H', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'excess Br₂ / H₂O', topUnit: 'incoming' },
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
          subLabel: '2,4,6-Tribromophenol',
        },
      ],
    },
    rows: [
      {
        id: 'pyq128-s1',
        stepNumber: 1,
        title: 'Rapid Ortho Bromination Gives 2,6-Dibromo-4-hydroxybenzenesulfonic Acid',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'SO₃H', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '2 Br₂ / H₂O', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reagent' },
              { vertex: 1, label: 'Br', unit: 'incoming' },
              { vertex: 3, label: 'SO₃H', unit: 'reactiveSite' },
              { vertex: 5, label: 'Br', unit: 'incoming' },
            ],
          },
        ],
        shortCaption: 'Phenoxide activation fills both open ortho positions first.',
      },
      {
        id: 'pyq128-s2',
        stepNumber: 2,
        title: 'Ipso-Attack at C-4 Extrudes SO₃ / H₂SO₄ Directly to Precipitate 2,4,6-Tribromophenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            doubleEdges: [1, 4],
            substituents: [
              { vertex: 0, label: '=O⁺H', unit: 'reagent', bond: 'double' },
              { vertex: 1, label: 'Br', unit: 'backbone' },
              { vertex: 3, label: 'Br, SO₃H', unit: 'reactiveSite', anchor: 'ipso' },
              { vertex: 5, label: 'Br', unit: 'backbone' },
            ],
          },
          { kind: 'arrow', top: '−SO₃ / H₂SO₄', topUnit: 'reactiveSite' },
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
        shortCaption: 'Remember: —SO₃H at C-4 is not an irreversible blocker against excess aqueous Br₂!',
      },
    ],
  },

  // PYQ-129: o-Cresol + (i) aq. NaOH (ii) CH3I -> 2-methylanisole
  'u9-pyq-129': {
    kind: 'mechanism',
    id: 'mcq-pyq-129',
    title: 'Williamson O-Methylation of o-Cresol (2-Methylphenol → 2-Methylanisole)',
    kicker: 'Mild Aqueous Base + CH₃I Methylates Oxygen Cleanly via Sₙ2 Without Any Friedel–Crafts Ring Methylation',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 1, label: 'Me', unit: 'backbone' }] },
        { kind: 'arrow', top: '(i) NaOH  (ii) CH₃I', topUnit: 'incoming' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OMe', unit: 'incoming' }, { vertex: 1, label: 'Me', unit: 'backbone' }], subLabel: '2-Methylanisole' },
      ],
    },
    rows: [
      {
        id: 'pyq129-s1',
        stepNumber: 1,
        title: 'NaOH Forms Phenoxide; Oxygen Lone Pair Displaces I⁻ From CH₃I via Sₙ2',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'O⁻', unit: 'reagent', lonePair: 'top', anchor: 'oNeg' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
          },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃', unit: 'incoming', anchor: 'me', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cI' },
              { text: 'I', unit: 'reactiveSite', anchor: 'iAtom' },
            ],
          },
          { kind: 'arrow', top: 'Sₙ2 O-methylation', topUnit: 'incoming' },
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OMe', unit: 'incoming' },
              { vertex: 1, label: 'Me', unit: 'backbone' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oNeg' }, to: { item: 2, anchor: 'me' }, bend: 'up' },
          { from: { item: 2, anchor: 'cI' }, to: { item: 2, anchor: 'iAtom' }, bend: 'down' },
        ],
        shortCaption: 'C-methylation requires AlCl₃; mild basic conditions methylate solely at oxygen.',
      },
    ],
  },

  // PYQ-130: Increasing pKa order: 4-NO2 (B) < 3-NO2 (C) < Phenol (A) < 4-MeO (D)
  'u9-pyq-130': {
    kind: 'ladder',
    id: 'mcq-pyq-130',
    title: 'Increasing Phenol pKₐ Order: 4-NO₂ (B) < 3-NO₂ (C) < Phenol (A) < 4-MeO (D)',
    kicker: 'Strongest Acid B Gives Lowest pKₐ; +R > −I at Para Makes 4-Methoxyphenol (D) Slightly Higher Than Phenol',
    mode: 'ranked',
    directionLabel: 'Lowest pKₐ B (7.1) → Highest pKₐ D (10.2)',
    rungs: [
      {
        id: 'pyq130-b',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 3, label: 'NO₂ (−M)', unit: 'reagent' }] },
        label: 'B · 4-Nitrophenol (−M & −I)',
        metric: 'pKₐ ≈ 7.1 (Lowest)',
        strength: 20,
        tone: 'reagent',
        highlight: true,
        note: 'Direct resonance delocalization onto para —NO₂ yields strongest acid.',
      },
      {
        id: 'pyq130-c',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'NO₂ (−I)', unit: 'incoming' }] },
        label: 'C · 3-Nitrophenol (meta −I)',
        metric: 'pKₐ ≈ 8.3',
        strength: 45,
        tone: 'incoming',
        note: 'Inductive stabilization without −M conjugation.',
      },
      {
        id: 'pyq130-a',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }] },
        label: 'A · Phenol',
        metric: 'pKₐ ≈ 10.0',
        strength: 72,
        tone: 'proton',
        note: 'Unsubstituted baseline.',
      },
      {
        id: 'pyq130-d',
        molecule: { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }, { vertex: 3, label: 'OMe (+M)', unit: 'reactiveSite' }] },
        label: 'D · 4-Methoxyphenol (+M > −I)',
        metric: 'pKₐ ≈ 10.2 (Highest)',
        strength: 95,
        tone: 'reactiveSite',
        note: '+M lone-pair donation outweighs −I at para, raising pKₐ above plain phenol.',
      },
    ],
    shortCaption: 'Decreasing acidity B > C > A > D reverses cleanly to increasing pKₐ: B < C < A < D.',
  },

  // PYQ-131: Methyl 2-(6-oxocyclohex-2-en-1-yl)acetate + NaBH4/MeOH -> reduces ketone only
  'u9-pyq-131': {
    kind: 'ladder',
    id: 'mcq-pyq-131',
    title: 'Chemoselectivity Audit: NaBH₄ / MeOH Reduces Only the Ring Ketone C=O',
    kicker: 'Esters (—CO₂Me) & Unconjugated Ring C=C Both Resist NaBH₄, Yielding Hydroxy-Ester X',
    mode: 'matrix',
    reagents: [
      { id: 'nabh4', label: 'NaBH₄/MeOH', subLabel: 'Used in Q131', tone: 'reagent' },
      { id: 'lialh4', label: 'LiAlH₄', subLabel: 'Contrast', tone: 'incoming' },
      { id: 'h2pd', label: 'H₂ / Pd', subLabel: 'Contrast', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-ket',
        molecule: { kind: 'carbonyl', left: { text: 'Ring', unit: 'backbone' }, right: { text: 'CH', unit: 'backbone' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
        label: 'Ring Ketone C=O',
        outcomes: {
          nabh4: { status: 'reacts', productLabel: 'Reduces → 2° —OH ✓' },
          lialh4: { status: 'reacts', productLabel: 'Reduces → 2° —OH' },
          h2pd: { status: 'inert', productLabel: 'Mild H₂/Pd spares C=O' },
        },
      },
      {
        id: 't-est',
        molecule: { kind: 'carbonyl', left: { text: 'CH₂', unit: 'backbone' }, right: { text: 'OMe', unit: 'reactiveSite' }, top: { text: 'O', unit: 'backbone', bond: 'double' } },
        label: 'Methyl Ester',
        outcomes: {
          nabh4: { status: 'inert', productLabel: 'Intact —CO₂Me ✓' },
          lialh4: { status: 'reacts', productLabel: 'Reduces → —CH₂OH' },
          h2pd: { status: 'inert', productLabel: 'Intact —CO₂Me' },
        },
      },
      {
        id: 't-alk',
        molecule: { kind: 'alkene', tl: { text: 'R', unit: 'backbone' }, bl: { text: 'H', unit: 'proton' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'R′', unit: 'backbone' } },
        label: 'Ring Alkene C=C',
        outcomes: {
          nabh4: { status: 'inert', productLabel: 'Intact C=C ✓' },
          lialh4: { status: 'inert', productLabel: 'Intact C=C' },
          h2pd: { status: 'reacts', productLabel: 'Saturates → Alkane' },
        },
      },
    ],
    shortCaption: 'NaBH₄ selectively reduces only the ring ketone C=O while preserving both the ester and cyclohexene double bond.',
  },

  // PYQ-132: Cumene + O2 then dil. HCl -> Phenol + Acetone
  'u9-pyq-132': {
    kind: 'mechanism',
    id: 'mcq-pyq-132',
    title: 'Industrial Hock Process: Cumene + O₂ → Cumene Hydroperoxide → Phenol + Acetone',
    kicker: '1,2-Phenyl Shift Onto Oxygen Leaves Oxygen Bound to Benzene Ring While Expelling Acetone',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'CHMe₂', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. O₂  2. dil. HCl', topUnit: 'reagent' },
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }], subLabel: 'Phenol' },
        { kind: 'plus' },
        { kind: 'carbonyl', left: { text: 'Me', unit: 'backbone' }, right: { text: 'Me', unit: 'backbone' }, top: { text: 'O', unit: 'incoming', bond: 'double' }, subLabel: 'Acetone' },
      ],
    },
    rows: [
      {
        id: 'pyq132-s1',
        stepNumber: 1,
        title: 'Air Autoxidation Inserts O₂ Into 3° Benzylic C—H → Cumene Hydroperoxide',
        items: [
          { kind: 'linear', segments: [{ text: 'Ph—C(Me)₂', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'proton' }, { text: 'H', unit: 'proton' }] },
          { kind: 'arrow', top: 'O₂ (autoxidation)', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Ph—C(Me)₂—O—O—H', unit: 'reagent' }] },
        ],
        shortCaption: 'Tertiary benzylic radical reacts smoothly with O₂ to form the hydroperoxide.',
      },
      {
        id: 'pyq132-s2',
        stepNumber: 2,
        title: 'Dilute HCl Triggers 1,2-Phenyl Shift + Hydrolysis → Phenol + Propanone',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Ph', unit: 'reagent', anchor: 'ph', bondAfter: 'single' },
              { text: 'C(Me)₂', unit: 'backbone', bondAfter: 'single' },
              { text: 'O', unit: 'incoming', anchor: 'ox', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'oo' },
              { text: 'OH₂⁺', unit: 'reactiveSite', anchor: 'oh2' },
            ],
          },
          { kind: 'arrow', top: 'dil. HCl / H₂O', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'PhOH + Me₂C=O', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ph' }, to: { item: 0, anchor: 'ox' }, bend: 'up' },
          { from: { item: 0, anchor: 'oo' }, to: { item: 0, anchor: 'oh2' }, bend: 'down' },
        ],
        shortCaption: 'Phenyl migration outcompetes methyl shift, guaranteeing clean conversion to phenol and acetone.',
      },
    ],
  },

  // PYQ-133: Phenol -> CO2/NaOH, H+ (Salicylic acid X) -> Ac2O/H+ -> Aspirin
  'u9-pyq-133': {
    kind: 'transformation',
    id: 'mcq-pyq-133',
    title: 'Kolbe–Schmitt Carboxylation + O-Acetylation: Phenol → Salicylic Acid [X] → Aspirin',
    kicker: 'CO₂ / NaOH + H⁺ Installs Ortho —COOH; Ac₂O / cat. H₂SO₄ Acetylates Phenolic —OH to 2-Acetoxybenzoic Acid',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }], subLabel: 'Phenol' },
      { kind: 'arrow', top: '1. NaOH, CO₂', topUnit: 'reagent', bottom: '2. H⁺ (Kolbe)', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reactiveSite' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
        subLabel: 'Salicylic acid [X]',
      },
      { kind: 'arrow', top: '(CH₃CO)₂O / H⁺', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OAc', unit: 'incoming' },
          { vertex: 1, label: 'COOH', unit: 'reagent' },
        ],
        subLabel: 'Aspirin',
      },
    ],
    shortCaption: 'Kolbe carboxylation gives ortho-hydroxybenzoic acid (X), and O-acetylation with acetic anhydride forms aspirin.',
  },

  // PYQ-134: Phenol + ClCO2Me/NaOH -> Methyl phenyl carbonate (A) -> Br2 -> 4-bromophenyl methyl carbonate (B)
  'u9-pyq-134': {
    kind: 'transformation',
    id: 'mcq-pyq-134',
    title: 'Phenoxide O-Acylation (Carbonate A) Followed by Para-Selective Monobromination (B)',
    kicker: 'ClCO₂CH₃ + NaOH O-Acylates to Ph—O—CO₂Me [A]; Ortho/Para-Directing —OCO₂Me Directs Br₂ Para',
    items: [
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'ClCO₂Me / NaOH', topUnit: 'reagent' },
      { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OCO₂Me', unit: 'reagent' }], subLabel: 'Methyl phenyl carbonate [A]' },
      { kind: 'arrow', top: 'Br₂ (Para)', topUnit: 'incoming' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OCO₂Me', unit: 'reagent' },
          { vertex: 3, label: 'Br', unit: 'incoming' },
        ],
        subLabel: '4-Br-phenyl Me carbonate [B]',
      },
    ],
    shortCaption: 'Acylation gives methyl phenyl carbonate (A), whose bulky ortho/para-directing —OCO₂Me group steers Br₂ para (B).',
  },

  // PYQ-135: 1-ethoxy-2-(1-methoxyethyl)benzene + HI, heat -> 2-(1-iodoethyl)phenol
  'u9-pyq-135': {
    kind: 'compare',
    id: 'mcq-pyq-135',
    title: 'Dual Cleavage With Hot HI: Aryl Ethyl Ether → Phenol; Benzylic Methyl Ether → Benzylic Iodide',
    kicker: 'sp² C(aryl)—O Keeps —OH on the Ring (−EtI), While sp³ Benzylic C—OMe Exchanges to —CH(I)Me (−MeOH)',
    substrate: {
      label: '1-Ethoxy-2-(1-methoxyethyl)benzene + HI, Δ',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OEt (Aryl)', unit: 'reagent' },
            { vertex: 1, label: 'CH(Me)OMe', unit: 'incoming' },
          ],
        },
      ],
    },
    branches: [
      {
        id: 'pyq135-aryl',
        title: 'Aryl —OEt Cleavage → —OH',
        reagentTag: 'Sₙ2 at sp³ Ethyl (−EtI)',
        verdict: 'favored',
        verdictLabel: 'Phenolic —OH Kept',
        items: [{ kind: 'linear', segments: [{ text: 'Ar—O⁺H—Et + I⁻', unit: 'reagent' }, { text: ' → ', unit: 'proton' }, { text: 'Ar—OH + EtI', unit: 'reagent' }] }],
        shortNote: 'C(sp²)—O bond resists breaking, guaranteeing the ring oxygen remains as phenolic —OH.',
      },
      {
        id: 'pyq135-benz',
        title: 'Benzylic —CH(Me)OMe → —CH(I)Me',
        reagentTag: 'Benzylic Carbocation (−MeOH)',
        verdict: 'alt',
        verdictLabel: 'Installs —I at Benzylic C',
        items: [{ kind: 'linear', segments: [{ text: 'ArCH⁺Me + I⁻', unit: 'incoming' }, { text: ' → ', unit: 'proton' }, { text: 'ArCH(I)Me', unit: 'incoming' }] }],
        shortNote: 'Final product: 2-(1-iodoethyl)phenol.',
      },
    ],
    shortCaption: 'Cleaving ethyl off aryl oxygen preserves phenol, while benzylic stabilization directs I⁻ to the side chain → 2-(1-iodoethyl)phenol.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EP8 TAIL · PYQ-136 TO PYQ-148
  // ═══════════════════════════════════════════════════════════════════════════

  // PYQ-136: (E/Z)-1-isopropoxy-2-methylbut-1-ene + HBr -> 4 optically active stereoisomers
  'u9-pyq-136': {
    kind: 'gallery',
    id: 'mcq-pyq-136',
    title: 'HBr Addition to Enol Ether Creates 2 Unsymmetric Chiral Centers → 2² = 4 Active Isomers',
    kicker: 'H⁺ Adds to C-2 Giving C-1 Oxocarbenium (CH⁺=O⁺i-Pr); Br⁻ Trapping Creates Dissimilar C1* & C2*',
    groups: [
      {
        id: 'pyq136-isom',
        heading: 'All 4 Distinct Optically Active Stereoisomers (No Internal Symmetry Plane)',
        subtotalLabel: '2 enantiomeric pairs',
        cards: [
          {
            id: 'pyq136-1',
            molecule: { kind: 'linear', segments: [{ text: 's-Bu*—CH*(Br)OiPr', unit: 'reagent' }] },
            name: '(1R, 2R) & (1S, 2S)',
            chiralStars: 2,
            countBadge: '2 Enantiomers',
            highlight: true,
            note: 'Pair 1 of optically active stereoisomers.',
          },
          {
            id: 'pyq136-2',
            molecule: { kind: 'linear', segments: [{ text: 's-Bu*—CH*(Br)OiPr', unit: 'incoming' }] },
            name: '(1R, 2S) & (1S, 2R)',
            chiralStars: 2,
            countBadge: '2 Enantiomers',
            highlight: true,
            note: 'Pair 2 (diastereomeric pair); neither pair is meso.',
          },
        ],
      },
    ],
    totalSummary: { label: 'Optically Active Isomers', formula: '2ⁿ (n = 2) =', value: '4' },
    shortCaption: 'Oxocarbenium Markovnikov addition builds sec-Bu*—CH*(Br)—Oi-Pr with 2 dissimilar stereocenters → 4 optically active compounds.',
  },

  // PYQ-137: 3-methoxyphenol + (i) ClCH2CH2COCl (ii) AlCl3 -> 7-methoxy-3,4-dihydrocoumarin
  'u9-pyq-137': {
    kind: 'mechanism',
    id: 'mcq-pyq-137',
    title: 'O-Acylation First (No AlCl₃) Followed by Para-to-OMe Friedel–Crafts → Dihydrocoumarin',
    kicker: 'Step (i) Builds Aryl Ester (Locking Carbonyl Next to O); Step (ii) Closes Para to —OMe',
    overallReaction: {
      items: [
        { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent' }, { vertex: 2, label: 'OMe', unit: 'backbone' }] },
        { kind: 'arrow', top: '(i) Cl(CH₂)₂COCl', topUnit: 'reactiveSite', bottom: '(ii) AlCl₃', bottomUnit: 'incoming' },
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'O—C(=O)', unit: 'reactiveSite' },
            { vertex: 1, label: 'CH₂CH₂', unit: 'backbone' },
            { vertex: 4, label: 'OMe (C7)', unit: 'incoming' },
          ],
          subLabel: '7-MeO-3,4-dihydrocoumarin',
        },
      ],
    },
    rows: [
      {
        id: 'pyq137-s1',
        stepNumber: 1,
        title: 'Step (i) Without Lewis Acid Performs Clean Phenolic O-Acylation',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OH', unit: 'reagent', anchor: 'oh' }, { vertex: 2, label: 'OMe', unit: 'backbone' }] },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'ClCO', unit: 'reactiveSite', anchor: 'acyl' }, { text: 'CH₂CH₂Cl', unit: 'backbone' }] },
          { kind: 'arrow', top: '−HCl', topUnit: 'proton' },
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OCO(CH₂)₂Cl', unit: 'reagent' }, { vertex: 2, label: 'OMe', unit: 'backbone' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'oh' }, to: { item: 2, anchor: 'acyl' }, bend: 'up' },
        ],
        shortCaption: 'Absence of AlCl₃ ensures reaction happens at nucleophilic oxygen (ester), not ring C-acylation.',
      },
      {
        id: 'pyq137-s2',
        stepNumber: 2,
        title: 'Step (ii) AlCl₃ Ionizes Terminal —CH₂Cl to Cyclize Para to —OMe (Chroman-2-one)',
        items: [
          { kind: 'ring', size: 6, aromatic: true, substituents: [{ vertex: 0, label: 'OCOCH₂CH₂Cl', unit: 'reagent' }, { vertex: 2, label: 'OMe', unit: 'backbone' }] },
          { kind: 'arrow', top: 'AlCl₃ (Para to OMe)', topUnit: 'incoming' },
          { kind: 'badge', title: '7-MeO-3,4-dihydrocoumarin', subtitle: 'Lactone oxygen at C-1 (chroman-2-one)', tone: 'violet' },
        ],
        shortCaption: 'Cyclization selects open C-6 (para to —OMe) rather than sterically hindered C-2.',
      },
    ],
  },

  // PYQ-138: Boiling point ranking: Propane (III) < EtOMe (IV) < EtCl (II) < EtOH (I)
  'u9-pyq-138': {
    kind: 'ladder',
    id: 'mcq-pyq-138',
    title: 'Boiling Point Rank: Propane (III) < Methoxyethane (IV) < Chloroethane (II) < Ethanol (I)',
    kicker: 'Dispersion Only (−42 °C) < Ether Dipole (7 °C) < Larger Haloalkane Dipole (12 °C) < H-Bonded Alcohol (78 °C)',
    mode: 'ranked',
    directionLabel: 'Lowest b.p. (III) → Highest b.p. (I)',
    rungs: [
      {
        id: 'pyq138-3',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅—CH₃', unit: 'backbone' }] },
        label: '(III) Propane (London dispersion only)',
        metric: '−42 °C (Lowest)',
        strength: 18,
        tone: 'backbone',
        note: 'Nonpolar hydrocarbon with weakest intermolecular attraction.',
      },
      {
        id: 'pyq138-4',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅', unit: 'backbone', bondAfter: 'single' }, { text: 'O', unit: 'proton', bondAfter: 'single' }, { text: 'CH₃', unit: 'backbone' }] },
        label: '(IV) Methoxyethane (μ ≈ 1.2 D)',
        metric: '7 °C',
        strength: 45,
        tone: 'proton',
        note: 'Modest ether dipole; zero O—H hydrogen bonding.',
      },
      {
        id: 'pyq138-2',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅', unit: 'backbone', bondAfter: 'single' }, { text: 'Cl', unit: 'incoming' }] },
        label: '(II) Chloroethane (μ ≈ 2.0 D, 64.5 g/mol)',
        metric: '12 °C',
        strength: 62,
        tone: 'incoming',
        note: 'Stronger dipole + slightly higher molar mass beat methoxyethane.',
      },
      {
        id: 'pyq138-1',
        molecule: { kind: 'linear', segments: [{ text: 'C₂H₅', unit: 'backbone', bondAfter: 'single' }, { text: 'OH', unit: 'reagent' }] },
        label: '(I) Ethanol (O—H···O H-bonds)',
        metric: '78 °C (Highest)',
        strength: 96,
        tone: 'reagent',
        highlight: true,
        note: 'Extensive intermolecular H-bonding dominates.',
      },
    ],
    shortCaption: 'Boiling point order increases as III (propane) < IV (methoxyethane) < II (chloroethane) < I (ethanol).',
  },

  // PYQ-139: 2-(2-hydroxyphenyl)ethan-1-ol + K2CO3 + 1 eq CH3I -> 2-(2-methoxyphenyl)ethan-1-ol
  'u9-pyq-139': {
    kind: 'compare',
    id: 'mcq-pyq-139',
    title: 'Chemoselective K₂CO₃ + 1 eq MeI: pKₐ 10 Phenolic —OH Beats pKₐ 16 Primary Alcohol',
    kicker: 'Weak Carbonate Deprotonates Phenolic —OH Exclusively (10⁶× More Acidic), Preserving —CH₂CH₂OH',
    substrate: {
      label: '2-(2-Hydroxyphenyl)ethan-1-ol + K₂CO₃, 1 eq CH₃I',
      items: [
        {
          kind: 'ring',
          size: 6,
          aromatic: true,
          substituents: [
            { vertex: 0, label: 'OH (pKₐ 10)', unit: 'reagent' },
            { vertex: 1, label: 'CH₂CH₂OH (pKₐ 16)', unit: 'backbone' },
          ],
        },
      ],
    },
    branches: [
      {
        id: 'pyq139-ph',
        title: 'Phenolic —OH Deprotonates → —OMe ✓',
        reagentTag: 'pKₐ ≈ 10 (Reacts With K₂CO₃)',
        verdict: 'favored',
        verdictLabel: '2-(2-MeO-Ph)ethan-1-ol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OMe', unit: 'reagent' },
              { vertex: 1, label: 'CH₂CH₂OH', unit: 'backbone' },
            ],
          },
        ],
        shortNote: 'K₂CO₃ forms phenoxide ArO⁻ quantitatively, driving clean Sₙ2 O-methylation.',
      },
      {
        id: 'pyq139-alc',
        title: 'Aliphatic —CH₂CH₂OH Remains Neutral ✗',
        reagentTag: 'pKₐ ≈ 16 (Too Weak)',
        verdict: 'blocked',
        verdictLabel: 'No Side-Chain Ether',
        items: [{ kind: 'badge', title: 'RCH₂OH Stays Intact', subtitle: 'CO₃²⁻ cannot deprotonate', tone: 'crimson' }],
        shortNote: 'Primary alcohols are too weakly acidic for carbonate deprotonation.',
      },
    ],
    shortCaption: 'Because phenol is a million times more acidic than a 1° alcohol, K₂CO₃/CH₃I yields 2-(2-methoxyphenyl)ethan-1-ol cleanly.',
  },

  // PYQ-140: CH3MgBr + CH3OH -> CH4 gas
  'u9-pyq-140': {
    kind: 'transformation',
    id: 'mcq-pyq-140',
    title: 'Acid–Base Grignard Protonolysis: CH₃MgBr + CH₃OH Evolved Methane Gas (CH₄↑)',
    kicker: 'Strong Carbanion Base (CH₃⁻, pKₐ ~50) Abstracts Acidic Hydroxyl Proton (pKₐ 15.5) Instantaneously',
    items: [
      { kind: 'linear', segments: [{ text: 'CH₃', unit: 'incoming', charge: 'd-', bondAfter: 'single', bondUnit: 'reagent' }, { text: 'MgBr', unit: 'reagent' }] },
      { kind: 'plus' },
      { kind: 'linear', segments: [{ text: 'CH₃O', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'proton' }, { text: 'H', unit: 'proton' }] },
      { kind: 'arrow', top: 'Acid–base transfer', topUnit: 'proton' },
      { kind: 'linear', segments: [{ text: 'CH₄', unit: 'incoming', gasUp: true }], subLabel: 'Methane gas!' },
    ],
    shortCaption: 'Grignard methyl carbanion protonates rapidly on methanol O—H to liberate methane (CH₄↑) and CH₃OMgBr—never ethane.',
  },

  // PYQ-141: Bouveault–Blanc reduction (ester + Na / C2H5OH)
  'u9-pyq-141': {
    kind: 'ladder',
    id: 'mcq-pyq-141',
    title: 'Named Reductions Audited: Bouveault–Blanc Pairs Carboxylic Ester + Na / C₂H₅OH',
    kicker: 'Distinguish Four Classic Reductions: Bouveault–Blanc (Ester), Rosenmund (RCOCl), Clemmensen (C=O)',
    mode: 'matrix',
    reagents: [
      { id: 'bb', label: 'Na / EtOH', subLabel: 'Bouveault–Blanc', tone: 'reagent' },
      { id: 'ros', label: 'H₂ / Pd-BaSO₄', subLabel: 'Rosenmund', tone: 'incoming' },
      { id: 'clem', label: 'Zn(Hg)/HCl', subLabel: 'Clemmensen', tone: 'proton' },
    ],
    targets: [
      {
        id: 't-est',
        molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'OR′', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reagent', bond: 'double' } },
        label: 'Ester (RCO₂R′)',
        outcomes: {
          bb: { status: 'reacts', productLabel: 'RCH₂OH + R′OH ✓' },
          ros: { status: 'inert', productLabel: 'No reduction' },
          clem: { status: 'inert', productLabel: 'No alkane' },
        },
      },
      {
        id: 't-rcocl',
        molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'Cl', unit: 'reactiveSite' }, top: { text: 'O', unit: 'reactiveSite', bond: 'double' } },
        label: 'Acyl Chloride',
        outcomes: {
          bb: { status: 'inert', productLabel: 'Reacts directly with EtOH' },
          ros: { status: 'reacts', productLabel: 'Aldehyde R—CHO ✓' },
          clem: { status: 'inert', productLabel: 'Not Clemmensen' },
        },
      },
      {
        id: 't-ket',
        molecule: { kind: 'carbonyl', left: { text: 'R', unit: 'backbone' }, right: { text: 'R′', unit: 'backbone' }, top: { text: 'O', unit: 'proton', bond: 'double' } },
        label: 'Ketone / Aldehyde',
        outcomes: {
          bb: { status: 'partial', productLabel: 'Gives 1°/2° alcohol' },
          ros: { status: 'inert', productLabel: 'Poisoned for RCOCl' },
          clem: { status: 'reacts', productLabel: 'Alkane RCH₂R′ ✓' },
        },
      },
    ],
    shortCaption: 'Bouveault–Blanc reduction specifically reduces esters (RCOOR′) into primary alcohols using sodium metal in ethanol.',
  },

  // PYQ-142: 2-chloro-2-methylpentane + NaOMe/MeOH -> All of these (a ether, b 1-ene, c 2-ene)
  'u9-pyq-142': {
    kind: 'gallery',
    id: 'mcq-pyq-142',
    title: 'Tertiary Chloride + NaOMe/MeOH Yields All Three Products: E2 Alkenes + Minor Sₙ1 Ether',
    kicker: 'Major Product Is Zaitsev 2-Methylpent-2-ene (c), Accompanied by Hofmann 1-Ene (b) & Sₙ1 Ether (a)',
    groups: [
      {
        id: 'pyq142-prods',
        heading: 'Three Co-Produced Species in Methanol Solvolysis / Elimination',
        subtotalLabel: 'All 3 form',
        cards: [
          {
            id: 'pyq142-c',
            molecule: { kind: 'alkene', tl: { text: 'Me', unit: 'reagent' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'Et', unit: 'incoming' }, br: { text: 'H', unit: 'proton' } },
            name: '(c) 2-Methylpent-2-ene',
            countBadge: 'Major (Zaitsev E2)',
            highlight: true,
          },
          {
            id: 'pyq142-b',
            molecule: { kind: 'alkene', tl: { text: 'Pr', unit: 'backbone' }, bl: { text: 'Me', unit: 'backbone' }, tr: { text: 'H', unit: 'proton' }, br: { text: 'H', unit: 'proton' } },
            name: '(b) 2-Methylpent-1-ene',
            countBadge: 'Minor (Hofmann E2)',
          },
          {
            id: 'pyq142-a',
            molecule: { kind: 'linear', segments: [{ text: 'PrC(Me)₂', unit: 'backbone', bondAfter: 'single' }, { text: 'OMe', unit: 'proton' }] },
            name: '(a) 2-MeO-2-Mepentane',
            countBadge: 'Minor (Sₙ1 trap)',
          },
        ],
      },
    ],
    totalSummary: { label: 'Products Present', formula: 'a + b + c =', value: 'All of these' },
    shortCaption: 'Because the question asks which products form (not solely the major product), Zaitsev alkene (c), Hofmann alkene (b), and ether (a) all appear.',
  },

  // PYQ-143: 4-tert-butylcyclohexene + (1) NBS/hν (2) H2O/K2CO3 -> 5-tert-butylcyclohex-2-en-1-ol
  'u9-pyq-143': {
    kind: 'transformation',
    id: 'mcq-pyq-143',
    title: 'Unhindered Allylic Bromination (NBS/hν) + Mild Hydrolysis → 5-t-Butylcyclohex-2-en-1-ol',
    kicker: 'NBS Selects Less Crowded Allylic C6 Away From C4 t-Bu; aq. K₂CO₃ Hydrolyzes C—Br Without Oxidation',
    items: [
      { kind: 'ring', size: 6, doubleEdges: [0], substituents: [{ vertex: 3, label: 't-Bu', unit: 'backbone' }] },
      { kind: 'arrow', top: 'NBS / hν', topUnit: 'reagent', bottom: 'Open C6 side', bottomUnit: 'proton' },
      { kind: 'ring', size: 6, doubleEdges: [0], substituents: [{ vertex: 3, label: 't-Bu', unit: 'backbone' }, { vertex: 5, label: 'Br', unit: 'reactiveSite' }] },
      { kind: 'arrow', top: 'H₂O / K₂CO₃', topUnit: 'incoming' },
      { kind: 'ring', size: 6, doubleEdges: [0], substituents: [{ vertex: 3, label: 't-Bu', unit: 'backbone' }, { vertex: 5, label: 'OH', unit: 'incoming' }], subLabel: 'Allylic alcohol X' },
    ],
    shortCaption: 'Aqueous K₂CO₃ substitutes the allylic bromide with —OH without oxidizing the alcohol to an enone or acid.',
  },

  // PYQ-144: Williamson ether synthesis -> Nucleophilic substitution (SN2)
  'u9-pyq-144': {
    kind: 'mechanism',
    id: 'mcq-pyq-144',
    title: 'Williamson Ether Synthesis: Classic Bimolecular Nucleophilic Substitution (Sₙ2)',
    kicker: 'Alkoxide Oxygen Lone Pair Attacks Backside of sp³ Alkyl Halide Carbon, Expelling X⁻',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'R′O⁻Na⁺', unit: 'reagent' }] },
        { kind: 'plus' },
        { kind: 'linear', segments: [{ text: 'R—X (1° sp³)', unit: 'reactiveSite' }] },
        { kind: 'arrow', top: 'Sₙ2 Substitution', topUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'R′—O—R + NaX', unit: 'incoming' }] },
      ],
    },
    rows: [
      {
        id: 'pyq144-s1',
        stepNumber: 1,
        title: 'Concerted Backside Nucleophilic Attack on sp³ C—X With Simultaneous Halide Departure',
        items: [
          { kind: 'linear', segments: [{ text: 'R′O⁻', unit: 'reagent', lonePair: 'top', anchor: 'ro' }] },
          { kind: 'plus' },
          {
            kind: 'linear',
            segments: [
              { text: 'RCH₂', unit: 'backbone', anchor: 'c1', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'cX' },
              { text: 'X', unit: 'reactiveSite', anchor: 'x' },
            ],
          },
          { kind: 'arrow', top: 'Concerted Sₙ2', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'R′OCH₂R', unit: 'incoming' }] },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'ro' }, to: { item: 2, anchor: 'c1' }, bend: 'up' },
          { from: { item: 2, anchor: 'cX' }, to: { item: 2, anchor: 'x' }, bend: 'down' },
        ],
        shortCaption: 'Defines Williamson synthesis unequivocally as nucleophilic substitution (with E2 competing on 3° halides).',
      },
    ],
  },

  // PYQ-145: Allylbenzene + Hg(OAc)2/H2O, NaBH4 -> 1-phenylpropan-2-ol
  'u9-pyq-145': {
    kind: 'mechanism',
    id: 'mcq-pyq-145',
    title: 'Oxymercuration–Demercuration of Allylbenzene: Clean Markovnikov 1-Phenylpropan-2-ol',
    kicker: 'Cyclic Mercurinium Ion Opens Regioselectively at Internal C-2 Without Rearrangement',
    overallReaction: {
      items: [
        { kind: 'linear', segments: [{ text: 'PhCH₂—CH=CH₂', unit: 'backbone' }] },
        { kind: 'arrow', top: '1. Hg(OAc)₂, H₂O', topUnit: 'reagent', bottom: '2. NaBH₄', bottomUnit: 'incoming' },
        { kind: 'linear', segments: [{ text: 'PhCH₂—CH(OH)—CH₃', unit: 'incoming' }], subLabel: '1-Phenylpropan-2-ol' },
      ],
    },
    rows: [
      {
        id: 'pyq145-s1',
        stepNumber: 1,
        title: 'H₂O Opens Bridged Mercurinium Ion at More Substituted Internal Carbon C-2',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'Hg⁺', unit: 'reagent' } },
            substituents: [
              { vertex: 1, label: 'H₂', unit: 'backbone' },
              { vertex: 2, label: 'CH₂Ph', unit: 'reactiveSite', anchor: 'c2' },
            ],
          },
          { kind: 'plus' },
          { kind: 'linear', segments: [{ text: 'H₂O:', unit: 'incoming', lonePair: 'top', anchor: 'h2o' }] },
          { kind: 'arrow', top: '−H⁺', topUnit: 'proton' },
          { kind: 'linear', segments: [{ text: 'PhCH₂CH(OH)CH₂HgOAc', unit: 'reagent' }] },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'h2o' }, to: { item: 0, anchor: 'c2' }, bend: 'up' },
        ],
        shortCaption: 'Bridged Hg⁺ ion blocks carbocation rearrangement so —OH lands cleanly at C-2.',
      },
      {
        id: 'pyq145-s2',
        stepNumber: 2,
        title: 'NaBH₄ Replaces —HgOAc With H → 1-Phenylpropan-2-ol',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCH₂CH(OH)CH₂HgOAc', unit: 'reagent' }] },
          { kind: 'arrow', top: 'NaBH₄', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'PhCH₂CH(OH)CH₃', unit: 'incoming' }] },
        ],
        shortCaption: 'Yields pure Markovnikov secondary alcohol 1-phenylpropan-2-ol.',
      },
    ],
  },

  // PYQ-146: Victor-Meyer test colours: Red (1°), Blue (2°), Colourless (3°)
  'u9-pyq-146': {
    kind: 'ladder',
    id: 'mcq-pyq-146',
    title: 'Victor–Meyer Colour Signature (R–B–C): 1° Blood-Red · 2° Blue · 3° Colourless',
    kicker: 'ROH → RI (P/I₂) → RNO₂ (AgNO₂) → HNO₂ + KOH Diagnostic Colours',
    mode: 'matrix',
    reagents: [
      { id: 'hno2', label: '+ HNO₂', subLabel: 'Alkyl NO₂ stage', tone: 'reagent' },
      { id: 'koh', label: '+ Base KOH', subLabel: 'Final colour!', tone: 'incoming' },
    ],
    targets: [
      {
        id: 't-1',
        molecule: { kind: 'linear', segments: [{ text: 'RCH₂—NO₂ (1°)', unit: 'reactiveSite' }] },
        label: '1° Alcohol (R)',
        outcomes: {
          hno2: { status: 'reacts', productLabel: 'Nitrolic acid' },
          koh: { status: 'reacts', productLabel: 'Blood-RED salt ✓' },
        },
      },
      {
        id: 't-2',
        molecule: { kind: 'linear', segments: [{ text: 'R₂CH—NO₂ (2°)', unit: 'incoming' }] },
        label: '2° Alcohol (B)',
        outcomes: {
          hno2: { status: 'reacts', productLabel: 'Pseudonitrole' },
          koh: { status: 'partial', productLabel: 'BLUE colour ✓' },
        },
      },
      {
        id: 't-3',
        molecule: { kind: 'linear', segments: [{ text: 'R₃C—NO₂ (3°)', unit: 'backbone' }] },
        label: '3° Alcohol (C)',
        outcomes: {
          hno2: { status: 'inert', productLabel: 'No α-H → no reaction' },
          koh: { status: 'inert', productLabel: 'COLOURLESS ✓' },
        },
      },
    ],
    shortCaption: 'Remember R–B–C for 1°, 2°, 3° alcohols in Victor–Meyer: Red nitrolic salt, Blue pseudonitrole, Colourless 3°.',
  },

  // PYQ-147: Phthalic acid + Resorcinol / conc. H2SO4 -> Fluorescein
  'u9-pyq-147': {
    kind: 'transformation',
    id: 'mcq-pyq-147',
    title: 'Phthalic Acid + 2 eq Resorcinol (conc. H₂SO₄): Double Condensation + Xanthene Closure → Fluorescein',
    kicker: 'Extra Ortho —OH Groups in Resorcinol Condense With H₂SO₄ Loss to Close Fluorescent Xanthene Bridge',
    items: [
      { kind: 'linear', segments: [{ text: 'Phthalic acid', unit: 'backbone' }] },
      { kind: 'plus' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'OH', unit: 'reagent' },
          { vertex: 2, label: 'OH', unit: 'reagent' },
        ],
        subLabel: '2 eq Resorcinol',
      },
      { kind: 'arrow', top: 'conc. H₂SO₄, Δ', topUnit: 'proton', bottom: '−3 H₂O (Xanthene)', bottomUnit: 'reactiveSite' },
      { kind: 'badge', title: 'Fluorescein', subtitle: 'Green-fluorescent xanthene dye', tone: 'teal' },
    ],
    shortCaption: 'Phenol yields phenolphthalein, whereas 1,3-dihydroxybenzene (resorcinol) cyclizes its adjacent —OH pair into fluorescein.',
  },

  // PYQ-148: False statement check: C—O bond length in CH3OH (142 pm) vs Phenol (136 pm)
  'u9-pyq-148': {
    kind: 'compare',
    id: 'mcq-pyq-148',
    title: 'False Claim Exposed: Phenol C(sp²)—O (136 pm) Is SHORTER Than Methanol C(sp³)—O (142 pm)',
    kicker: 'Both sp² Hybridization & O→Ring Resonance Shorten Phenol’s C—O Bond Relative to Methanol',
    branches: [
      {
        id: 'pyq148-ph',
        title: 'Phenol C—O: ~136 pm (Shorter!)',
        reagentTag: 'sp² Carbon + Partial C=O',
        verdict: 'favored',
        verdictLabel: 'Shorter & Stronger Bond',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [{ vertex: 0, label: 'OH', unit: 'reagent', bond: 'double', bondUnit: 'reagent' }],
            subLabel: 'O lone pair conjugates',
          },
        ],
        shortNote: 'Resonance and greater s-character contract the phenolic C—O bond well below 142 pm.',
      },
      {
        id: 'pyq148-me',
        title: 'Methanol C—O: ~142 pm (Statement C ✗)',
        reagentTag: 'Pure sp³ Single Bond',
        verdict: 'blocked',
        verdictLabel: 'NOT Shorter Than Phenol!',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'CH₃', unit: 'backbone', bondAfter: 'single' },
              { text: 'OH', unit: 'reactiveSite' },
            ],
            subLabel: 'C—O—H angle 108.9°',
          },
        ],
        shortNote: 'Statement C wrongly asserts CH₃OH C—O is shorter; A (H₂O > ROH), B (1°>2°>3°), and D (108.9°) are all true.',
      },
    ],
    shortCaption: 'Resonance gives phenol a 136 pm partial double C(sp²)—O bond—making Option C (“CH₃OH is shorter”) the false statement.',
  },
};

export function registerUnit9PyqPart3McqVisuals(): void {
  registerMcqVisuals(UNIT9_PYQ_PART3_MCQ_VISUALS);
}
