/**
 * Wave 3 — Batch 1B: Unit 2 All 24 Core MCQ Visual Solutions
 *
 * Covers every Unit 2 MCQ (Acyl SₙAE, Strained Rings, Epoxides, Intramolecular
 * Cyclizations, Heterocumulenes, Electrophilic Amination & Transmetallation).
 */

import { registerMcqVisuals } from '../mechanismRegistry';
import type { ChemVisualSpec } from '../mechanismTypes';

const UNIT_2_MCQS: Record<string, ChemVisualSpec> = {
  // Q25: Ethylene Carbonate + Excess CH3MgBr (3 eq -> Ethylene glycol + t-BuOH)
  'q25': {
    kind: 'transformation',
    id: 'mcq-q25',
    title: 'Cyclic Carbonate Consumes 3 eq CH₃MgBr → Ethylene Glycol + t-BuOH',
    kicker: '2 Leaving Alkoxides + 1 Final Ketone Addition = 3 Equivalents',
    items: [
      {
        kind: 'badge',
        title: 'Ethylene Carbonate',
        subtitle: '(—O—CH₂CH₂—O—)C=O',
        tone: 'neutral',
      },
      {
        kind: 'arrow',
        top: '3 eq MeMgBr',
        topUnit: 'incoming',
        bottom: 'H₃O⁺ workup',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [{ text: 'HOCH₂CH₂OH', unit: 'reactiveSite' }],
        subLabel: 'Ethylene glycol',
      },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [{ text: 't-BuOH', unit: 'reagent' }],
        subLabel: '3 Me added!',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['incoming', 'reactiveSite', 'reagent', 'proton'],
    shortCaption:
      'Carbonate has two —OR leaving groups: 1st MeMgBr opens the ring, 2nd expels ethylene glycolate to form acetone, 3rd gives t-BuOH.',
  },

  // Q26: Succinic Anhydride + Excess CH3MgBr → 4-Hydroxy-4-methylpentanoic acid
  'q26': {
    kind: 'transformation',
    id: 'mcq-q26',
    title: 'Cyclic Anhydride: One End → 3° Alcohol, Expelled —COO⁻ Survives!',
    kicker: 'Resonance-Stabilized Carboxylate (—COO⁻) Resists Grignard Attack',
    items: [
      {
        kind: 'ring',
        size: 5,
        heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
        substituents: [
          { vertex: 1, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 4, label: 'O', unit: 'reactiveSite', bond: 'double' },
        ],
        subLabel: 'Succinic anhydride',
      },
      {
        kind: 'arrow',
        top: '2 eq MeMgBr',
        topUnit: 'incoming',
        bottom: 'H₃O⁺ workup',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [
          { text: 'Me₂C(OH)', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
          { text: '(CH₂)₂', unit: 'backbone', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COOH', unit: 'reactiveSite' },
        ],
        subLabel: '4-OH-4-Me-pentanoic acid',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption:
      'Two equivalents of CH₃MgBr convert one anhydride C=O into —C(OH)Me₂, while the expelled carboxylate (—COO⁻) stays untouched until H₃O⁺.',
  },

  // Q32: Benzoyl Chloride: CH3MgBr vs Soft (CH3)2Cd Compare
  'q32': {
    kind: 'compare',
    id: 'mcq-q32',
    title: 'PhCOCl: Hard CH₃MgBr Over-Adds (3° OH); Soft (CH₃)₂Cd Stops at Ketone!',
    kicker: 'Covalent C—Cd Bond Reacts Only With Acid Chlorides, Not Ketones',
    branches: [
      {
        id: 'q32-br1',
        title: '(I) Excess CH₃MgBr → H₃O⁺',
        reagentTag: 'Adds TWICE!',
        verdict: 'alt',
        verdictLabel: '3° Alcohol',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCOCl', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: '2 MeMgBr', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'PhC(OH)Me₂', unit: 'incoming' }] },
        ],
        shortNote: 'Ketone intermediate reacts even faster with a 2nd MeMgBr.',
      },
      {
        id: 'q32-br2',
        title: '(II) Soft (CH₃)₂Cd',
        reagentTag: 'Stops after 1 eq!',
        verdict: 'favored',
        verdictLabel: 'Ph—CO—Me!',
        items: [
          { kind: 'linear', segments: [{ text: 'PhCOCl', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'Me₂Cd', topUnit: 'reagent' },
          { kind: 'linear', segments: [{ text: 'Ph—COMe', unit: 'reagent' }] },
        ],
        shortNote: 'Mild organocadmium cannot attack the less-electrophilic ketone.',
      },
    ],
    shortCaption:
      'CH₃MgBr pushes PhCOCl all the way to 2-phenylpropan-2-ol, whereas softer (CH₃)₂Cd (or Me₂CuLi) stops cleanly at acetophenone.',
  },

  // Q83: α-Methylene-γ-Lactone + 1 eq MeMgBr → Intramolecular Aldol (5-ring!)
  'q83': {
    kind: 'transformation',
    id: 'mcq-q83',
    title: 'Enol-Lactone Ring Opening Launches 5-Membered Intramolecular Aldol!',
    kicker: '1 eq MeMgBr Generates Enolate Tethered to Methyl Ketone',
    items: [
      {
        kind: 'badge',
        title: 'α-Methylene-γ-Lactone',
        subtitle: 'Enol-ester leaving group',
        tone: 'neutral',
      },
      {
        kind: 'arrow',
        top: '1 eq MeMgBr',
        topUnit: 'incoming',
        bottom: '5-exo aldol → H₃O⁺',
        bottomUnit: 'reagent',
      },
      {
        kind: 'ring',
        size: 5,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 2, label: 'OH/Me', unit: 'reagent' },
        ],
        subLabel: '3-OH-3-Me-cyclopentanone',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['incoming', 'reagent', 'reactiveSite'],
    shortCaption:
      'Attack at the lactone C=O expels a tethered enolate that immediately closes a 5-membered ring onto the new methyl ketone.',
  },

  // Q60–61: Cyclopropanone + MeMgBr (1:1 vs 2:1 Compare)
  'q60-61': {
    kind: 'compare',
    id: 'mcq-q60-61',
    title: 'Cyclopropanone Ring Strain Drives Immediate Ring Opening (1:1 vs 2:1)',
    kicker: 'Relieving ~28 kcal/mol 3-Ring Strain Regenerates Butan-2-one!',
    branches: [
      {
        id: 'q60-br1',
        title: 'Q60: 1 : 1 Ratio (MeMgBr)',
        reagentTag: 'Ring opens → ketone',
        verdict: 'favored',
        verdictLabel: 'Butan-2-one',
        items: [
          {
            kind: 'ring',
            size: 3,
            substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
          },
          { kind: 'arrow', top: '1 eq MeMgBr', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Et—COMe', unit: 'reagent' }] },
        ],
        shortNote: 'Cyclopropoxide collapses to open-chain butan-2-one.',
      },
      {
        id: 'q60-br2',
        title: 'Q61: 2 : 1 Ratio (Excess)',
        reagentTag: '2nd Me adds to C=O',
        verdict: 'alt',
        verdictLabel: '3° Alcohol!',
        items: [
          { kind: 'linear', segments: [{ text: 'Et—COMe', unit: 'reagent' }] },
          { kind: 'arrow', top: '2nd MeMgBr', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'EtC(OH)Me₂', unit: 'incoming' }] },
        ],
        shortNote: '2nd equivalent converts butan-2-one into 2-methylbutan-2-ol.',
      },
    ],
    shortCaption:
      'Strain-driven collapse of the cyclopropoxide gives butan-2-one at 1:1 and 2-methylbutan-2-ol at 2:1 stoichiometry.',
  },

  // Q62: Tandem Ring-Opening & Annulation of Cyclopropanone (1:2 Ratio)
  'q62': {
    kind: 'transformation',
    id: 'mcq-q62',
    title: '1 : 2 Cyclopropanone Annulation Closes a 6-Membered Ring!',
    kicker: 'Ring-Opened Carbanion Attacks a 2nd Cyclopropanone → 6-Exo Closure',
    items: [
      {
        kind: 'ring',
        size: 3,
        substituents: [{ vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' }],
        subLabel: '2 eq Cyclopropanone',
      },
      {
        kind: 'arrow',
        top: '1 eq MeMgBr',
        topUnit: 'incoming',
        bottom: 'tandem 6-ring → H₃O⁺',
        bottomUnit: 'reagent',
      },
      {
        kind: 'ring',
        size: 6,
        substituents: [
          { vertex: 0, label: 'O', unit: 'reactiveSite', bond: 'double' },
          { vertex: 3, label: 'OH/Me', unit: 'reagent' },
        ],
        subLabel: '4-OH-4-Me-cyclohexanone',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['incoming', 'reagent', 'reactiveSite'],
    shortCaption:
      'Sequential strain-driven ring opening of two cyclopropanones forms a 6-keto carbanion that cyclizes cleanly to 4-hydroxy-4-methylcyclohexanone.',
  },

  // Q68–69: Oxirane (3-ring) vs Oxetane (4-ring) + MeMgCl Compare
  'q68-69': {
    kind: 'compare',
    id: 'mcq-q68-69',
    title: 'Chain Homologation: Oxirane Adds +2C; Oxetane Adds +3C!',
    kicker: 'Both 3- and 4-Membered Cyclic Ethers Open Rapidly via Sₙ2',
    branches: [
      {
        id: 'q68-br1',
        title: 'Q68: Oxirane (3-Ring, +2C)',
        reagentTag: '~27 kcal/mol strain',
        verdict: 'favored',
        verdictLabel: 'Propan-1-ol',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          },
          { kind: 'arrow', top: 'MeMgCl', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'MeCH₂CH₂OH', unit: 'reagent' }] },
        ],
        shortNote: '1C (Me) + 2C (oxirane) = 3C Propan-1-ol!',
      },
      {
        id: 'q68-br2',
        title: 'Q69: Oxetane (4-Ring, +3C)',
        reagentTag: '~25 kcal/mol strain',
        verdict: 'alt',
        verdictLabel: 'Butan-1-ol',
        items: [
          {
            kind: 'ring',
            size: 4,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          },
          { kind: 'arrow', top: 'MeMgCl', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Me(CH₂)₃OH', unit: 'reagent' }] },
        ],
        shortNote: '1C (Me) + 3C (oxetane) = 4C Butan-1-ol!',
      },
    ],
    shortCaption:
      'Strained 3-membered oxirane extends a Grignard chain by +2 carbons (propan-1-ol), while 4-membered oxetane extends it by +3 carbons (butan-1-ol).',
  },

  // Q70: Uncatalyzed Ring-Opening of 2,2-Dimethyloxirane (Mechanism!)
  'q70': {
    kind: 'mechanism',
    id: 'mcq-q70',
    title: 'Uncatalyzed Sₙ2 Epoxide Opening Hits Less-Hindered CH₂ → 3° Alcohol',
    kicker: 'Steric Control: Meᵟ⁻ Attacks Unhindered C3 (Not Crowded C2Me₂)',
    overallReaction: {
      items: [
        {
          kind: 'ring',
          size: 3,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          substituents: [{ vertex: 2, label: 'Me₂', unit: 'backbone' }],
        },
        { kind: 'arrow', top: '1. MeMgCl', topUnit: 'incoming', bottom: '2. H₃O⁺' },
        {
          kind: 'linear',
          segments: [
            { text: 'Me₂C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: 'Et', unit: 'incoming' },
          ],
          subLabel: '2-Methylbutan-2-ol',
        },
      ],
    },
    rows: [
      {
        id: 'q70-s1',
        stepNumber: 1,
        title: 'Backside Sₙ2 at Exposed CH₂ Relieves 3-Ring Strain Cleanly',
        items: [
          {
            kind: 'ring',
            size: 3,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            cleaveEdges: [0],
            substituents: [{ vertex: 2, label: 'Me₂', unit: 'backbone' }],
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'Me', unit: 'incoming', charge: 'd-', lonePair: 'left', anchor: 'me' },
          { kind: 'arrow', top: 'Sₙ2 → H₃O⁺', topUnit: 'incoming' },
          {
            kind: 'linear',
            segments: [
              { text: 'Me₂C(OH)', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
              { text: 'CH₂Me', unit: 'incoming' },
            ],
          },
        ],
        curvedArrows: [
          { from: { item: 2, anchor: 'me', dx: -16, dy: 4 }, to: { item: 0, anchor: 'v1', dx: 6, dy: 4 }, bend: 'down' },
          { from: { item: 0, anchor: 'edge0', dx: 2, dy: -2 }, to: { item: 0, anchor: 'v0', dx: 6, dy: -8 }, bend: 'up' },
        ],
        shortCaption:
          'Without Lewis acid, CH₃ᵟ⁻ attacks the sterically accessible CH₂ carbon, leaving —OH on the 3° carbon → 2-methylbutan-2-ol.',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'electrons'],
  },

  // Q71–72: Benzoxetene (Strained 4-Ring) vs THF (Unstrained 5-Ring) Compare
  'q71-72': {
    kind: 'compare',
    id: 'mcq-q71-72',
    title: 'Ring-Strain Cutoff: Strained 4-Ring Opens; Unstrained 5-Ring THF Does NOT!',
    kicker: 'THF Is Literally the Solvent for Grignard Reagents',
    branches: [
      {
        id: 'q71-br1',
        title: 'Q71: Benzoxetene (4-Ring)',
        reagentTag: 'Strained + ArO⁻ LG!',
        verdict: 'favored',
        verdictLabel: '2-Ethylphenol',
        items: [
          {
            kind: 'ring',
            size: 6,
            aromatic: true,
            substituents: [
              { vertex: 0, label: 'OH', unit: 'reactiveSite' },
              { vertex: 1, label: 'Et', unit: 'incoming' },
            ],
          },
        ],
        shortNote: 'Sₙ2 at benzylic CH₂ expels phenoxide → 2-ethylphenol.',
      },
      {
        id: 'q71-br2',
        title: 'Q72: THF (5-Ring Ether)',
        reagentTag: 'Zero ring strain!',
        verdict: 'blocked',
        verdictLabel: 'No Reaction!',
        items: [
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'backbone' } },
          },
          { kind: 'arrow', style: 'no-reaction', top: 'MeMgCl', topUnit: 'incoming' },
          { kind: 'badge', title: 'Solvent Only', subtitle: 'Coordinates Mg²⁺', tone: 'crimson' },
        ],
        shortNote: 'Unstrained 5-membered THF cannot be cleaved by Grignards.',
      },
    ],
    shortCaption:
      'Strained 4-membered benzoxetene opens at sp³ CH₂ to give 2-ethylphenol, whereas unstrained 5-membered THF gives no reaction.',
  },

  // Q73: Lewis-Acid (AlCl3) Catalyzed Opening of 2,2-Dimethyloxirane (Mechanism!)
  'q73': {
    kind: 'transformation',
    id: 'mcq-q73',
    title: 'AlCl₃ Flips Regioselectivity: Sₙ1-Like Attack Hits 3° Carbon → Neopentyl Alcohol!',
    kicker: 'Lewis Acid Pulls Oxygen Electrons → Large δ⁺ on Tertiary Carbon',
    items: [
      {
        kind: 'ring',
        size: 3,
        heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
        substituents: [{ vertex: 2, label: 'Me₂', unit: 'backbone' }],
        subLabel: 'δ⁺ on 3° C with AlCl₃!',
      },
      {
        kind: 'arrow',
        top: 'MeMgCl / AlCl₃',
        topUnit: 'incoming',
        bottom: 'electronic control → H₃O⁺',
        bottomUnit: 'proton',
      },
      {
        kind: 'linear',
        segments: [
          { text: 'Me₃C', unit: 'incoming', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'CH₂OH', unit: 'reactiveSite' },
        ],
        subLabel: 'Neopentyl alcohol (1° OH!)',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'incoming', 'reactiveSite', 'reagent', 'proton'],
    shortCaption:
      'AlCl₃ coordinates the epoxide oxygen and polarizes the 3° C—O bond, directing Meᵟ⁻ to the tertiary carbon to yield 2,2-dimethylpropan-1-ol.',
  },

  // Q3: Unprotected Ketone During Grignard Formation → 1-Methylcyclopentan-1-ol
  'q3': {
    kind: 'transformation',
    id: 'mcq-q3',
    title: 'Unprotected Ketone Self-Traps Into a 5-Membered Ring Alcohol!',
    kicker: 'Fast 5-Exo-Trig Intramolecular Addition Beats Intermolecular Reaction',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'BrMg(CH₂)₄', unit: 'reagent', bondAfter: 'single', bondUnit: 'backbone' },
          { text: 'COMe', unit: 'reactiveSite' },
        ],
        subLabel: 'Self-quenches instantly!',
      },
      {
        kind: 'arrow',
        top: '5-exo cyclization',
        topUnit: 'reagent',
        bottom: 'H₃O⁺ workup',
        bottomUnit: 'proton',
      },
      {
        kind: 'ring',
        size: 5,
        substituents: [{ vertex: 0, label: 'OH/Me', unit: 'reagent' }],
        subLabel: '1-Me-cyclopentan-1-ol',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'reactiveSite', 'proton'],
    shortCaption:
      'As soon as Mg inserts into C—Br, the tethered organomagnesium snaps shut onto its own ketone C=O to form 1-methylcyclopentan-1-ol.',
  },

  // Q28: 4-Chlorobutan-1-ol + CH3MgBr → THF (Mechanism!)
  'q28': {
    kind: 'mechanism',
    id: 'mcq-q28',
    title: '4-Chlorobutan-1-ol + CH₃MgBr → Acid–Base Then 5-Ring THF Closure',
    kicker: 'Deprotonation First (CH₄↑), Followed by Intramolecular Williamson Sₙ2',
    overallReaction: {
      items: [
        {
          kind: 'linear',
          segments: [
            { text: 'Cl', unit: 'reactiveSite', bondAfter: 'single', bondUnit: 'backbone' },
            { text: '(CH₂)₄', unit: 'backbone', bondAfter: 'single', bondUnit: 'reactiveSite' },
            { text: 'OH', unit: 'reactiveSite' },
          ],
        },
        { kind: 'arrow', top: 'MeMgBr', topUnit: 'incoming', bottom: '−CH₄↑, −MgBrCl' },
        {
          kind: 'ring',
          size: 5,
          heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
          subLabel: 'THF',
        },
      ],
    },
    rows: [
      {
        id: 'q28-s1',
        stepNumber: 1,
        title: 'CH₃MgBr Deprotonates —OH, Then Alkoxide Displaces Cl⁻ Intramolecularly',
        items: [
          {
            kind: 'linear',
            segments: [
              { text: 'Cl', unit: 'reactiveSite', anchor: 'cl', bondAfter: 'cleave', bondUnit: 'reactiveSite', bondAnchor: 'ccl' },
              { text: 'CH₂(CH₂)₃', unit: 'backbone', anchor: 'c4', bondAfter: 'single', bondUnit: 'reactiveSite' },
              { text: 'O', unit: 'reactiveSite', charge: '-', lonePair: 'top', anchor: 'alk' },
            ],
          },
          { kind: 'arrow', top: '5-exo Sₙ2', topUnit: 'reagent' },
          {
            kind: 'ring',
            size: 5,
            heteroatoms: { 0: { label: 'O', unit: 'reactiveSite' } },
            subLabel: 'THF (5-ring!)',
          },
          { kind: 'plus' },
          { kind: 'reagent', text: 'Cl', unit: 'reactiveSite', charge: '-' },
        ],
        curvedArrows: [
          { from: { item: 0, anchor: 'alk', dy: -12 }, to: { item: 0, anchor: 'c4', dx: -16, dy: -10 }, bend: 'up' },
          { from: { item: 0, anchor: 'ccl', dy: 7 }, to: { item: 0, anchor: 'cl', dy: 11 }, bend: 'down' },
        ],
        shortCaption:
          'Fast acid–base deprotonation forms the tethered alkoxide, which immediately closes into unstrained 5-membered THF.',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'electrons'],
  },

  // Q63–64–66: Sₙ2 Coupling Scope (EtCl vs Vinyl-Cl vs PhCl Compare)
  'q63-64-66': {
    kind: 'compare',
    id: 'mcq-q63-64-66',
    title: 'Sₙ2 Coupling Scope: sp³ Et—Cl Couples; sp² Vinyl & Aryl Halides Fail!',
    kicker: 'No Backside Inversion Possible at sp² C—Cl (Partial Double-Bond Character)',
    branches: [
      {
        id: 'q63-br1',
        title: 'Q63: Ethyl Chloride (1° sp³)',
        reagentTag: 'Clean backside Sₙ2',
        verdict: 'favored',
        verdictLabel: 'Propane ✓',
        items: [
          { kind: 'linear', segments: [{ text: 'Et—Cl', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'MeMgCl', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Me—Et', unit: 'reagent' }] },
        ],
        shortNote: 'Unhindered 1° sp³ C—Cl couples cleanly to propane.',
      },
      {
        id: 'q63-br2',
        title: 'Q64 Vinyl-Cl & Q66 Ph—Cl',
        reagentTag: 'sp² C—Cl (resonance!)',
        verdict: 'blocked',
        verdictLabel: 'No Reaction ✗',
        items: [
          { kind: 'badge', title: 'CH₂=CHCl · PhCl', subtitle: 'Backside blocked!', tone: 'crimson' },
        ],
        shortNote: 'Both vinyl chloride and chlorobenzene resist Sₙ2 completely.',
      },
    ],
    shortCaption:
      'Only primary sp³ Et—Cl undergoes Sₙ2 coupling to propane; sp² vinyl chloride and chlorobenzene give No Reaction.',
  },

  // Q65: 3° Alkyl Halide (t-BuCl) + MeMgCl → E2 Alkene + CH4↑
  'q65': {
    kind: 'transformation',
    id: 'mcq-q65',
    title: '3° Halide Blocks Backside Sₙ2 → Strong Base MeMgCl Runs E2!',
    kicker: 'Crowded t-BuCl Eliminates HCl to Isobutylene + Methane Gas',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'Me₃C', unit: 'backbone', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'Cl', unit: 'reactiveSite' },
        ],
        subLabel: '3° Halide (steric wall)',
      },
      { kind: 'arrow', top: 'MeMgCl (base)', topUnit: 'incoming', bottom: 'E2 elimination' },
      {
        kind: 'linear',
        segments: [{ text: 'Me₂C=CH₂', unit: 'reagent' }],
        subLabel: 'Isobutylene',
      },
      { kind: 'plus' },
      { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'incoming', 'reagent', 'proton'],
    shortCaption:
      'Tertiary t-BuCl completely blocks Sₙ2 backside attack, so basic CH₃MgCl abstracts a β-H to give 2-methylpropene + CH₄↑.',
  },

  // Q67: Benzylic —CH2Cl vs Aryl —Br Selectivity → 1-Bromo-3-ethylbenzene
  'q67': {
    kind: 'transformation',
    id: 'mcq-q67',
    title: 'Benzylic sp³ C—Cl Reacts Cleanly While Stronger Aryl sp² C—Br Waits!',
    kicker: 'Hybridization Beats Halide Order: Benzylic sp³ >> Aryl sp²',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'CH₂Cl', unit: 'reagent' },
          { vertex: 2, label: 'Br', unit: 'backbone' },
        ],
      },
      { kind: 'arrow', top: 'MeMgCl', topUnit: 'incoming', bottom: 'Sₙ2 at CH₂Cl only' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [
          { vertex: 0, label: 'Et', unit: 'incoming' },
          { vertex: 2, label: 'Br', unit: 'backbone' },
        ],
        subLabel: '1-Bromo-3-ethylbenzene',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reagent', 'incoming'],
    shortCaption:
      'Even though Br is a better leaving group than Cl, aryl sp² C—Br cannot undergo Sₙ2 — so Meᵟ⁻ couples selectively at benzylic —CH₂Cl.',
  },

  // Q23–24: CO2 (Acetic acid) & SO3 (Methanesulfonic acid) Compare
  'q23-24': {
    kind: 'compare',
    id: 'mcq-q23-24',
    title: 'Single Addition to Heterocumulenes: CO₂ → MeCOOH; SO₃ → MeSO₃H',
    kicker: 'Resonance-Stabilized Anion Stops Reaction Cleanly After 1 Equivalent',
    branches: [
      {
        id: 'q23-br1',
        title: 'Q23: Dry Ice (O=C=O)',
        reagentTag: 'Stops at MeCOO⁻',
        verdict: 'favored',
        verdictLabel: 'Me—COOH',
        items: [
          { kind: 'linear', segments: [{ text: 'O=C=O', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'MeMgBr → H⁺', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'MeCOOH', unit: 'reagent' }] },
        ],
        shortNote: 'Carboxylate salt resists a 2nd Grignard addition.',
      },
      {
        id: 'q23-br2',
        title: 'Q24: Sulfur Trioxide (SO₃)',
        reagentTag: 'Stops at MeSO₃⁻',
        verdict: 'alt',
        verdictLabel: 'Me—SO₃H',
        items: [
          { kind: 'linear', segments: [{ text: 'SO₃', unit: 'reactiveSite' }] },
          { kind: 'arrow', top: 'MeMgBr → H⁺', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'MeSO₃H', unit: 'incoming' }] },
        ],
        shortNote: 'Sulfonate salt protonates to methanesulfonic acid.',
      },
    ],
    shortCaption:
      'Both CO₂ and SO₃ accept exactly one equivalent of CH₃MgBr, stopping at stable anions that work up to MeCOOH and MeSO₃H.',
  },

  // Q27: Aryl Halide Carboxylation via PhMgX → Benzoic Acid
  'q27': {
    kind: 'transformation',
    id: 'mcq-q27',
    title: 'Aryl Halide → PhMgX (in THF) → Benzoic Acid (+1 Carbon!)',
    kicker: 'Classic 2-Step Route to Install —COOH on a Benzene Ring',
    items: [
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'Br', unit: 'reactiveSite' }],
      },
      { kind: 'arrow', top: '1. Mg / THF', topUnit: 'reagent', bottom: '2. CO₂ → H₃O⁺', bottomUnit: 'proton' },
      {
        kind: 'ring',
        size: 6,
        aromatic: true,
        substituents: [{ vertex: 0, label: 'COOH', unit: 'reagent' }],
        subLabel: 'Benzoic acid (PhCOOH)',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['backbone', 'reactiveSite', 'reagent', 'proton'],
    shortCaption:
      'Mg inserts into Ph—Br in THF to generate PhMgBr, which adds once to dry ice (CO₂) and works up to benzoic acid.',
  },

  // Q51–52–55: CS2, S8, SO2 Sulfur Electrophile Ladder
  'q51-52-55': {
    kind: 'ladder',
    id: 'mcq-q51-52-55',
    title: 'Sulfur Electrophile Map: CS₂ → MeCS₂H · S → MeSH · SO₂ → MeSO₂H',
    kicker: 'Single Nucleophilic Addition Followed by Aqueous Acid Workup',
    mode: 'ranked',
    directionLabel: 'Match Each Sulfur Electrophile Directly to Its Acid / Thiol Product',
    rungs: [
      {
        id: 'q51-r1',
        molecule: { kind: 'linear', segments: [{ text: 'S=C=S', unit: 'reagent' }] },
        label: 'Q51: Carbon Disulfide (CS₂)',
        metric: 'Me—CS₂H',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Dithioacetic acid (sulfur analog of CO₂)',
      },
      {
        id: 'q51-r2',
        molecule: { kind: 'linear', segments: [{ text: 'S₈ (S)', unit: 'incoming' }] },
        label: 'Q52: Elemental Sulfur',
        metric: 'Me—SH',
        strength: 75,
        tone: 'incoming',
        note: 'Methanethiol (cleaves S—S ring cleanly)',
      },
      {
        id: 'q51-r3',
        molecule: { kind: 'linear', segments: [{ text: 'O=S=O', unit: 'proton' }] },
        label: 'Q55: Sulfur Dioxide (SO₂)',
        metric: 'Me—SO₂H',
        strength: 60,
        tone: 'proton',
        note: 'Methanesulfinic acid (one O less than SO₃!)',
      },
    ],
    shortCaption:
      'Track oxygen/sulfur count cleanly: CS₂ → MeCS₂H (dithioacid), elemental S → MeSH (thiol), and SO₂ → MeSO₂H (sulfinic acid).',
  },

  // Q53–54: CH3MgCl + O2 (1:1 Hydroperoxide vs 2:1 Methanol) Compare
  'q53-54': {
    kind: 'compare',
    id: 'mcq-q53-54',
    title: 'Molecular Oxygen (O₂): 1 : 1 Gives MeOOH; 2 : 1 Cleaves to 2 MeOH!',
    kicker: 'Second Equivalent Reduces the Weak Peroxide O—O Bond',
    branches: [
      {
        id: 'q53-br1',
        title: 'Q53: 1 : 1 Ratio (MeMgCl : O₂)',
        reagentTag: 'Single O₂ insertion',
        verdict: 'favored',
        verdictLabel: 'Me—O—OH',
        items: [
          { kind: 'linear', segments: [{ text: 'Me—O—OH', unit: 'reactiveSite' }] },
        ],
        shortNote: 'Low temp + excess O₂ isolates methyl hydroperoxide.',
      },
      {
        id: 'q53-br2',
        title: 'Q54: 2 : 1 Ratio (Excess MeMgCl)',
        reagentTag: '2nd eq breaks O—O!',
        verdict: 'favored',
        verdictLabel: '2 Me—OH',
        items: [
          { kind: 'linear', segments: [{ text: '2 Me—OH', unit: 'reagent' }] },
        ],
        shortNote: '2nd MeMgCl cleaves MeO—OMgCl into 2 MeOMgCl → 2 MeOH.',
      },
    ],
    shortCaption:
      'Stoichiometry switches the O₂ product cleanly: 1:1 stops at methyl hydroperoxide (MeOOH), while 2:1 reduces the peroxide to 2 MeOH.',
  },

  // Q56: CH3MgCl + Chloramine (H2N—Cl, 2:1) → CH4 + CH3NH2
  'q56': {
    kind: 'transformation',
    id: 'mcq-q56',
    title: 'Chloramine (H₂N—Cl) + 2 eq MeMgCl → Acid–Base (CH₄) + Sₙ2 (MeNH₂)',
    kicker: 'Eq 1 Deprotonates N—H; Eq 2 Attacks Electrophilic N Displacing Cl⁻',
    items: [
      {
        kind: 'linear',
        segments: [
          { text: 'H₂N', unit: 'reagent', bondAfter: 'cleave', bondUnit: 'reactiveSite' },
          { text: 'Cl', unit: 'reactiveSite' },
        ],
        subLabel: 'Electrophilic N—Cl',
      },
      { kind: 'arrow', top: '2 eq MeMgCl', topUnit: 'incoming', bottom: 'H₃O⁺ workup' },
      { kind: 'reagent', text: 'CH₄', unit: 'proton', gasUp: true, subLabel: 'From eq 1' },
      { kind: 'plus' },
      {
        kind: 'linear',
        segments: [
          { text: 'Me', unit: 'incoming', bondAfter: 'single', bondUnit: 'reagent' },
          { text: 'NH₂', unit: 'reagent' },
        ],
        subLabel: 'From eq 2 (Sₙ2 at N!)',
        subLabelUnit: 'reagent',
      },
    ],
    traceLegend: ['reagent', 'reactiveSite', 'incoming', 'proton'],
    shortCaption:
      'First eq deprotonates H₂N—Cl (evolving CH₄↑); second eq displaces Cl⁻ at nitrogen to yield primary amine CH₃NH₂ after workup.',
  },

  // Q57: Cyanogen (NC—CN) + MeMgCl (1:1 → MeCN vs 2:1 → Acetone) Compare
  'q57': {
    kind: 'compare',
    id: 'mcq-q57',
    title: 'Cyanogen (NC—CN): 1 : 1 Gives Acetonitrile; 2 : 1 Gives Acetone!',
    kicker: 'CN⁻ Acts as a Pseudohalide Leaving Group in Step 1',
    branches: [
      {
        id: 'q57-br1',
        title: '1 : 1 Stoichiometry',
        reagentTag: 'Displaces CN⁻',
        verdict: 'favored',
        verdictLabel: 'Me—C≡N',
        items: [
          { kind: 'linear', segments: [{ text: 'NC—CN', unit: 'reagent' }] },
          { kind: 'arrow', top: '1 eq MeMgCl', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Me—CN', unit: 'reagent' }] },
        ],
        shortNote: 'Direct displacement of CN⁻ yields acetonitrile.',
      },
      {
        id: 'q57-br2',
        title: '2 : 1 Stoichiometry → H₃O⁺',
        reagentTag: '2nd eq adds to C≡N',
        verdict: 'alt',
        verdictLabel: 'Me₂C=O!',
        items: [
          { kind: 'linear', segments: [{ text: 'Me—CN', unit: 'reagent' }] },
          { kind: 'arrow', top: 'MeMgCl → H₃O⁺', topUnit: 'incoming' },
          { kind: 'linear', segments: [{ text: 'Me₂C=O', unit: 'reactiveSite' }] },
        ],
        shortNote: 'Ketimine salt hydrolyzes cleanly to acetone.',
      },
    ],
    shortCaption:
      'At 1:1 cyanogen acts like a pseudohalogen to give Me—CN; a 2nd eq adds to the nitrile and hydrolyzes to acetone.',
  },

  // Q58–59: Electrophilic Amination (NH2—OEt & PhO—NH2) Compare
  'q58-59': {
    kind: 'compare',
    id: 'mcq-q58-59',
    title: 'Electrophilic Amination: NH₂—OEt & PhO—NH₂ Both Yield CH₄ + MeNH₂',
    kicker: 'Eq 1 Deprotonates N—H (CH₄↑); Eq 2 Displaces ⁻OEt or ⁻OPh at N',
    branches: [
      {
        id: 'q58-br1',
        title: 'Q58: H₂N—OEt + 2 MeMgCl',
        reagentTag: 'Expels ⁻OEt → EtOH',
        verdict: 'favored',
        verdictLabel: 'CH₄ + MeNH₂ + EtOH',
        items: [
          { kind: 'linear', segments: [{ text: 'MeNH₂ + EtOH', unit: 'reagent' }] },
        ],
        shortNote: '1st eq gives CH₄↑; 2nd eq substitutes on N displacing ethoxide.',
      },
      {
        id: 'q58-br2',
        title: 'Q59: PhO—NH₂ + 2 MeMgCl',
        reagentTag: 'Expels ⁻OPh → PhOH',
        verdict: 'alt',
        verdictLabel: 'CH₄ + MeNH₂ + PhOH',
        items: [
          { kind: 'linear', segments: [{ text: 'MeNH₂ + PhOH', unit: 'incoming' }] },
        ],
        shortNote: 'Phenoxide is an even better leaving group on nitrogen!',
      },
    ],
    shortCaption:
      'Just like chloramine, O-alkyl/aryl hydroxylamines consume 2 eq MeMgCl (acid–base CH₄ + Sₙ2 at N) to give MeNH₂ + alcohol/phenol.',
  },

  // Q74–75: Transmetallation with SnCl4 & TiCl3 Ladder
  'q74-75': {
    kind: 'ladder',
    id: 'mcq-q74-75',
    title: 'Transmetallation: More Electropositive Mg Transfers Me to Sn & Ti',
    kicker: 'Conserve Each Metal’s Exact Oxidation State While Swapping All Cl → Me',
    mode: 'ranked',
    directionLabel: 'Complete Cl-for-Me Ligand Exchange (MgX₂ Salt Drives Reaction)',
    rungs: [
      {
        id: 'q74-r1',
        molecule: { kind: 'linear', segments: [{ text: 'SnCl₄ → Me₄Sn', unit: 'reagent' }] },
        label: 'Q74: Tin(IV) Chloride + 4 MeMgCl',
        metric: '(CH₃)₄Sn',
        strength: 100,
        tone: 'reagent',
        highlight: true,
        note: 'Sn(+4) keeps 4 ligands → Tetramethyltin',
      },
      {
        id: 'q74-r2',
        molecule: { kind: 'linear', segments: [{ text: 'TiCl₃ → Me₃Ti', unit: 'incoming' }] },
        label: 'Q75: Titanium(III) Chloride + 3 MeMgCl',
        metric: '(CH₃)₃Ti',
        strength: 80,
        tone: 'incoming',
        note: 'Ti(+3) keeps 3 ligands → Trimethyltitanium',
      },
    ],
    shortCaption:
      'Electropositive Mg transfers methyl groups cleanly to less electropositive metals, conserving oxidation state: SnCl₄ → Me₄Sn and TiCl₃ → Me₃Ti.',
  },

  // Q76–78: Transmetallation with ZnCl2, CuCl & PbCl4 Ladder
  'q76-78': {
    kind: 'ladder',
    id: 'mcq-q76-78',
    title: 'Transmetallation Triad: ZnCl₂ → Me₂Zn · CuCl → MeCu · PbCl₄ → Me₄Pb',
    kicker: 'Match Metal Valency Directly: Zn(II)=2, Cu(I)=1, Pb(IV)=4',
    mode: 'ranked',
    directionLabel: 'All Chlorides Replaced by Methyl Groups With Zero Redox Change',
    rungs: [
      {
        id: 'q76-r1',
        molecule: { kind: 'linear', segments: [{ text: 'ZnCl₂ → Me₂Zn', unit: 'reagent' }] },
        label: 'Q76: Zinc(II) Chloride + 2 MeMgCl',
        metric: '(CH₃)₂Zn',
        strength: 95,
        tone: 'reagent',
        highlight: true,
        note: 'Dimethylzinc (Zn²⁺ → 2 methyls)',
      },
      {
        id: 'q76-r2',
        molecule: { kind: 'linear', segments: [{ text: 'CuCl → MeCu', unit: 'incoming' }] },
        label: 'Q77: Copper(I) Chloride + MeMgCl',
        metric: 'CH₃Cu',
        strength: 75,
        tone: 'incoming',
        note: 'Methylcopper (Cu⁺ → 1 methyl; excess forms Gilman Me₂Cu⁻)',
      },
      {
        id: 'q76-r3',
        molecule: { kind: 'linear', segments: [{ text: 'PbCl₄ → Me₄Pb', unit: 'proton' }] },
        label: 'Q78: Lead(IV) Chloride + 4 MeMgCl',
        metric: '(CH₃)₄Pb',
        strength: 100,
        tone: 'proton',
        highlight: true,
        note: 'Tetramethyllead (Pb⁴⁺ → 4 methyls)',
      },
    ],
    shortCaption:
      'Excess CH₃MgCl swaps every Cl ligand for Me without changing oxidation state: ZnCl₂ → Me₂Zn, CuCl → MeCu, and PbCl₄ → Me₄Pb.',
  },
};

export function registerUnit2McqVisuals(): void {
  registerMcqVisuals(UNIT_2_MCQS);
}
