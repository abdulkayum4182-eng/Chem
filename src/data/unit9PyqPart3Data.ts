import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 9 Chapter-End Extra Practice — Part 3 (PYQ-66 to PYQ-100)
 * Alcohols, Phenols, and Ethers Archive Problems with anti-leak monochrome
 * prompts/options, shuffled-safe explanations, and conserved mechanistic color-coding.
 */
export const UNIT9_PYQ_Q66_TO_Q100: readonly McqQuestion[] = [
  /* ==================== PYQ-66: Acidic phenol solubility & FeCl3 ==================== */
  {
    id: 'u9-pyq-66',
    pdfNumber: 'PYQ-66',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Distinguishing Phenols from Alcohols by NaOH, NaHCO₃ & FeCl₃',
    prompt:
      "A compound 'X' is acidic and soluble in aqueous NaOH solution, but insoluble in NaHCO₃ solution. Compound 'X' also gives a violet colour with neutral FeCl₃ solution. Identify 'X'.",
    solutionVisualKey: 'pyq66-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohexanol',
        sublabel: 'Saturated 2° cyclic alcohol (pKₐ ≈ 17)',
        visualKey: 'pyq66-opt-a',
      },
      {
        letter: 'B',
        label: 'Phenol',
        sublabel: 'Phenolic —OH (pKₐ ≈ 10; neutral FeCl₃ violet complex)',
        visualKey: 'pyq66-opt-b',
      },
      {
        letter: 'C',
        label: 'Benzyl alcohol',
        sublabel: 'Primary benzylic alcohol (PhCH₂OH, pKₐ ≈ 15.4)',
        visualKey: 'pyq66-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclohexylmethanol',
        sublabel: 'Saturated primary alcohol (C₆H₁₁CH₂OH)',
        visualKey: 'pyq66-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Find the compound whose acidity lies between water (pKₐ ≈ 15.7) and carbonic acid (pKₐ ≈ 6.4), and whose —OH sits directly on a benzene ring.',
    verdict:
      'Phenol dissolves in aqueous NaOH, does not liberate CO₂ from NaHCO₃, and forms a characteristic violet complex with neutral FeCl₃.',
    solutionSteps: [
      'Phenoxide resonance lowers phenol pKₐ to ~10—strong enough to react completely with NaOH (forming water-soluble C₆H₅O⁻Na⁺), yet too weak to protonate HCO₃⁻ (from H₂CO₃, pKₐ ≈ 6.4).',
      'Direct attachment of —OH to an sp² benzene carbon is required for the violet [Fe(OC₆H₅)₆]³⁻ complex with neutral FeCl₃.',
      'Cyclohexanol, benzyl alcohol, and cyclohexylmethanol all have aliphatic sp³ C—OH bonds (pKₐ ≈ 15–17), so they fail both the NaOH solubility test and the FeCl₃ colour test.',
    ],
    trapNote:
      'Benzyl alcohol contains a benzene ring, yet its —OH sits on a benzylic CH₂ group rather than the ring—only true phenols give the neutral FeCl₃ violet colour.',
  },

  /* ==================== PYQ-67: Isopropyl phenyl ether + conc. HI then Zn/Δ ==================== */
  {
    id: 'u9-pyq-67',
    pdfNumber: 'PYQ-67',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Aryl Ether Cleavage with Conc. HI Followed by Zn Deoxygenation',
    prompt:
      'Isopropyl phenyl ether is heated with concentrated HI to give a hydroxy compound A, which is further heated with zinc dust to give compound B. Identify A and B.',
    promptVisualKey: 'pyq67-prompt',
    solutionVisualKey: 'pyq67-sol',
    options: [
      {
        letter: 'A',
        label: 'A = Propan-2-ol, B = Propane',
        sublabel: 'Incorrectly breaks the sp² C(aryl)—O bond first',
        visualKey: 'pyq67-opt-a',
      },
      {
        letter: 'B',
        label: 'A = Phenol, B = p-Benzoquinone',
        sublabel: 'Confuses Zn reduction with chromate oxidation',
        visualKey: 'pyq67-opt-b',
      },
      {
        letter: 'C',
        label: 'A = 2-Isopropylphenol, B = Cumene',
        sublabel: 'Assumes Fries-type alkyl migration instead of C—O cleavage',
        visualKey: 'pyq67-opt-c',
      },
      {
        letter: 'D',
        label: 'A = Phenol, B = Benzene',
        sublabel: 'sp³ C(i-Pr)—O cleaves with HI; Zn/Δ removes phenolic oxygen',
        visualKey: 'pyq67-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'An sp² aryl C—O bond resists cleavage by HI; Zn dust at high temperature reduces phenols to the parent arene.',
    verdict:
      'Conc. HI selectively cleaves the isopropyl—O bond to give phenol (product A) and isopropyl iodide; heating phenol with Zn dust yields benzene (product B).',
    solutionSteps: [
      'Protonation of isopropyl phenyl ether gives Ph—O⁺H—CH(CH₃)₂. Because the C(sp²)—O bond has partial double-bond character, I⁻ attacks the isopropyl group exclusively to produce phenol (product A) + (CH₃)₂CHI.',
      'Heating phenol with zinc dust deoxygenates the phenolic —OH group to benzene (product B) + ZnO.',
    ],
    trapNote:
      'Even hot concentrated HI never converts phenol into iodobenzene via nucleophilic substitution—always cleave the sp³ alkyl—O bond.',
  },

  /* ==================== PYQ-68: Oxymercuration vs Hydroboration ==================== */
  {
    id: 'u9-pyq-68',
    pdfNumber: 'PYQ-68',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Regioselectivity of Oxymercuration–Demercuration vs. Hydroboration–Oxidation',
    prompt:
      'Choose the correct statement describing products A and B formed from 3,3-dimethylbut-1-ene in the two hydration pathways shown.',
    promptVisualKey: 'pyq68-prompt',
    solutionVisualKey: 'pyq68-sol',
    options: [
      {
        letter: 'A',
        label: "'A' and 'B' are both Markovnikov addition products.",
        sublabel: 'Overlooks anti-Markovnikov hydroboration regioselectivity',
      },
      {
        letter: 'B',
        label: "'A' is Markovnikov product and 'B' is anti-Markovnikov product.",
        sublabel: 'Hg(OAc)₂/NaBH₄ puts —OH on C-2; (BH₃)₂/H₂O₂ puts —OH on C-1',
      },
      {
        letter: 'C',
        label: "'A' and 'B' are both anti-Markovnikov products.",
        sublabel: 'Reverses oxymercuration regioselectivity',
      },
      {
        letter: 'D',
        label: "'B' is Markovnikov and 'A' is anti-Markovnikov product.",
        sublabel: 'Swaps the two reagents',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare which pathway places —OH on the more substituted internal alkene carbon (via a bridged mercurinium ion) versus the less hindered terminal carbon.',
    verdict:
      'Pathway A (oxymercuration–demercuration) yields the unrearranged Markovnikov alcohol, while pathway B (hydroboration–oxidation) yields the anti-Markovnikov primary alcohol.',
    solutionSteps: [
      'Oxymercuration–demercuration (Hg(OAc)₂, H₂O / NaBH₄) opens a cyclic mercurinium ion at the more substituted C-2 position without carbocation rearrangement, giving 3,3-dimethylbutan-2-ol (Markovnikov product A).',
      'Hydroboration–oxidation ((BH₃)₂ / H₂O₂, OH⁻) adds boron to the less sterically hindered terminal carbon C-1, yielding 3,3-dimethylbutan-1-ol (anti-Markovnikov product B).',
    ],
    trapNote:
      'With acid-catalyzed H₃O⁺, 3,3-dimethylbut-1-ene rearranges via a 1,2-methyl shift—oxymercuration completely avoids this rearrangement.',
  },

  /* ==================== PYQ-69: Benzene -> Cumene -> Phenol -> A & B ==================== */
  {
    id: 'u9-pyq-69',
    pdfNumber: 'PYQ-69',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Cumene Phenol Synthesis Followed by Chromate Oxidation & Bromination',
    prompt:
      'Identify the major products A and B for the reaction sequence starting from benzene via intermediate P.',
    promptVisualKey: 'pyq69-prompt',
    solutionVisualKey: 'pyq69-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohexanol and 4-bromophenol',
        sublabel: 'Mistakes Na₂Cr₂O₇/H₂SO₄ oxidation for ring hydrogenation',
        visualKey: 'pyq69-opt-a',
      },
      {
        letter: 'B',
        label: 'p-Benzoquinone and 4-bromophenol',
        sublabel: 'Phenol oxidizes to benzoquinone and monobrominates at para in CS₂',
        visualKey: 'pyq69-opt-b',
      },
      {
        letter: 'C',
        label: 'p-Benzoquinone and 2,4,6-tribromophenol',
        sublabel: 'Confuses CS₂ monobromination with aqueous tribromination',
        visualKey: 'pyq69-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclohexanol and 2,4,6-tribromophenol',
        sublabel: 'Both products misassigned',
        visualKey: 'pyq69-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Identify P from Friedel–Crafts isopropylation followed by O₂ / H₃O⁺ cleavage, then compare Na₂Cr₂O₇/H₂SO₄ oxidation with low-polarity Br₂/CS₂.',
    verdict:
      'Intermediate P is phenol, which Na₂Cr₂O₇/H₂SO₄ oxidizes to p-benzoquinone (product A) and Br₂ in CS₂ monobrominates at the para position to 4-bromophenol (product B).',
    solutionSteps: [
      'Benzene + 2-chloropropane/AlCl₃ gives cumene; aerial oxidation and acid cleavage convert cumene into phenol (P) + acetone.',
      'Chromic acid (Na₂Cr₂O₇ / H₂SO₄) oxidizes phenol cleanly to the conjugated diketone p-benzoquinone (product A).',
      'In nonpolar CS₂, phenol does not ionize to phenoxide and undergoes selective monobromination to 4-bromophenol (product B) as major product.',
    ],
    trapNote:
      '2,4,6-Tribromophenol forms only with bromine water (Br₂/H₂O), not in nonpolar CS₂ or CHCl₃.',
  },

  /* ==================== PYQ-70: 4-Hydroxybenzyl alcohol + HCl/Δ -> NaI ==================== */
  {
    id: 'u9-pyq-70',
    pdfNumber: 'PYQ-70',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chemoselective Benzylic Substitution vs. Inert Phenolic —OH',
    prompt:
      'Identify the final product B when 4-hydroxybenzyl alcohol reacts first with HCl (Δ) to give A, and then with NaI.',
    promptVisualKey: 'pyq70-prompt',
    solutionVisualKey: 'pyq70-sol',
    options: [
      {
        letter: 'A',
        label: '4-(Iodomethyl)phenol',
        sublabel: 'Benzylic —CH₂OH converts via —CH₂Cl to —CH₂I; phenolic —OH stays intact',
        visualKey: 'pyq70-opt-a',
      },
      {
        letter: 'B',
        label: '1-Iodo-4-(iodomethyl)benzene',
        sublabel: 'Incorrectly assumes phenolic C(sp²)—OH also converts to C—I',
        visualKey: 'pyq70-opt-b',
      },
      {
        letter: 'C',
        label: '4-(Chloromethyl)phenol',
        sublabel: 'Stops at intermediate A before Finkelstein Cl⁻ → I⁻ exchange',
        visualKey: 'pyq70-opt-c',
      },
      {
        letter: 'D',
        label: '1-(Chloromethyl)-4-iodobenzene',
        sublabel: 'Replaces phenolic —OH instead of benzylic chloride',
        visualKey: 'pyq70-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Only the aliphatic benzylic —CH₂OH undergoes nucleophilic substitution; C(sp²)—OH does not react with HCl or NaI.',
    verdict:
      'HCl converts only the benzylic alcohol into 4-(chloromethyl)phenol (intermediate A), and NaI exchanges the benzylic chloride for iodide to yield 4-(iodomethyl)phenol (product B).',
    solutionSteps: [
      'Protonation and loss of water occur rapidly at the benzylic —CH₂OH carbon to give a resonance-stabilized carbocation, forming 4-(chloromethyl)phenol (intermediate A); phenolic C(sp²)—OH resists HCl substitution.',
      'Treatment with NaI replaces the reactive benzylic —CH₂Cl via Sₙ2 (Finkelstein-type halogen exchange) to give 4-(iodomethyl)phenol (product B).',
    ],
    trapNote:
      'Phenolic —OH cannot leave as water under HX because aryl cations are extremely unstable and C(sp²)—O has partial double-bond character.',
  },

  /* ==================== PYQ-71: Hydrolysis giving carbolic acid ==================== */
  {
    id: 'u9-pyq-71',
    pdfNumber: 'PYQ-71',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Hydrolysis Route to Carbolic Acid (Phenol)',
    prompt: 'Hydrolysis of which compound will give carbolic acid?',
    solutionVisualKey: 'pyq71-sol',
    options: [
      {
        letter: 'A',
        label: 'Cumene',
        sublabel: 'Needs O₂ autoxidation to cumene hydroperoxide before acid cleavage',
      },
      {
        letter: 'B',
        label: 'Benzenediazonium chloride',
        sublabel: 'Warming in water extrudes N₂(g) to give phenol (carbolic acid)',
      },
      {
        letter: 'C',
        label: 'Benzal chloride',
        sublabel: 'PhCHCl₂ hydrolyses to benzaldehyde, not phenol',
      },
      {
        letter: 'D',
        label: 'Ethylene glycol ketal',
        sublabel: 'Hydrolyses back to a ketone and ethane-1,2-diol',
      },
    ],
    correctLetters: ['B'],
    hint: '"Carbolic acid" is the traditional name for phenol; look for the aryl derivative containing a superb N₂ leaving group.',
    verdict:
      'Warming aqueous benzenediazonium chloride hydrolyses it cleanly with nitrogen gas evolution to yield carbolic acid (phenol).',
    solutionSteps: [
      'Carbolic acid is the classical name for phenol (C₆H₅OH).',
      'Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻) loses N₂ smoothly upon warming with water (H₂O), substituting —OH onto the ring to form phenol + N₂↑ + HCl.',
      'Benzal chloride (PhCHCl₂) hydrolyses to benzaldehyde; cumene requires prior O₂ peroxidation rather than simple hydrolysis.',
    ],
    trapNote:
      'Remember both common names: carbolic acid = phenol, while picric acid = 2,4,6-trinitrophenol.',
  },

  /* ==================== PYQ-72: Phenol + Br2 solvent polarity effect ==================== */
  {
    id: 'u9-pyq-72',
    pdfNumber: 'PYQ-72',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Role of Solvent Polarity in Phenol Bromination',
    prompt:
      'The difference in the reaction of phenol with bromine in chloroform and bromine in water medium is due to:',
    solutionVisualKey: 'pyq72-sol',
    options: [
      {
        letter: 'A',
        label: 'Hyperconjugation in substrate',
        sublabel: 'Phenolic —OH acts via +M resonance, not C—H hyperconjugation',
      },
      {
        letter: 'B',
        label: 'Polarity of solvent',
        sublabel: 'Polar H₂O ionizes phenol to phenoxide and polarizes Br₂; CHCl₃ does not',
      },
      {
        letter: 'C',
        label: 'Free radical formation',
        sublabel: 'Both are electrophilic aromatic substitutions, not radical reactions',
      },
      {
        letter: 'D',
        label: 'Electromeric effect of the substrate',
        sublabel: 'Does not explain the mono- vs. tri-substitution switch',
      },
    ],
    correctLetters: ['B'],
    hint: 'Compare whether phenol stays neutral (in CHCl₃) or partially ionizes to the hyper-reactive phenoxide ion (in H₂O).',
    verdict:
      'Solvent polarity controls the outcome: polar H₂O promotes phenoxide formation and Br₂ polarization for 2,4,6-tribromination, whereas low-polarity CHCl₃ gives monobromination.',
    solutionSteps: [
      'In polar protic water (dielectric constant ≈ 80), phenol ionizes slightly to C₆H₅O⁻, an extraordinarily strong ortho/para activator, while water strongly polarizes Br₂—driving rapid 2,4,6-tribromophenol precipitation.',
      'In weakly polar chloroform (dielectric constant ≈ 4.8), ionization is suppressed and phenol reacts calmly as neutral PhOH to give mainly 4-bromophenol.',
    ],
    trapNote:
      'The switch from monobromination to tribromination reflects solvent-controlled phenoxide ionization and Br₂ polarization, not a change to a radical mechanism.',
  },

  /* ==================== PYQ-73: Ph2C(OH)CH3 from 1 mole PhMgBr ==================== */
  {
    id: 'u9-pyq-73',
    pdfNumber: 'PYQ-73',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Synthesizing 1,1-Diphenylethanol with 1 Equivalent of PhMgBr',
    prompt:
      'Which reactant will give the tertiary alcohol shown on reaction with one mole of phenylmagnesium bromide (PhMgBr) followed by acidic hydrolysis?',
    promptVisualKey: 'pyq73-prompt',
    solutionVisualKey: 'pyq73-sol',
    options: [
      {
        letter: 'A',
        label: 'CH₃—C≡N',
        sublabel: '1 eq PhMgBr + nitrile hydrolyses to a ketone (acetophenone), not alcohol',
      },
      {
        letter: 'B',
        label: 'Ph—C≡N',
        sublabel: 'Gives benzophenone after hydrolysis, lacking the CH₃ group',
      },
      {
        letter: 'C',
        label: 'Phenyl acetate (CH₃CO₂Ph)',
        sublabel: '1 eq Grignard on an ester stops at acetophenone rather than tertiary alcohol',
        visualKey: 'pyq73-opt-c',
      },
      {
        letter: 'D',
        label: 'Acetophenone (PhCOCH₃)',
        sublabel: 'Ketone adds 1 mol PhMgBr directly to give Ph₂C(OH)CH₃',
        visualKey: 'pyq73-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Count how many equivalents of PhMgBr are specified: only a ketone already bearing one Ph and one CH₃ gives a tertiary alcohol with 1 mole.',
    verdict:
      'Acetophenone (Ph—CO—CH₃) requires exactly 1 mole of PhMgBr followed by acidic workup to yield 1,1-diphenylethanol.',
    solutionSteps: [
      'Target alcohol is Ph₂C(OH)CH₃, which carries two Ph groups and one CH₃ group on the carbinol carbon.',
      'Supplying one Ph from PhMgBr means the starting carbonyl must already carry Ph and CH₃: acetophenone (PhCOCH₃).',
      'Nitriles (CH₃CN, PhCN) stop at ketones after hydrolysis, and an ester requires 2 moles of Grignard reagent to reach a tertiary alcohol.',
    ],
    trapNote:
      'With 2 moles of PhMgBr, an acetate ester CH₃COOR would work—but with strictly 1 mole, you must start from the ketone PhCOCH₃.',
  },

  /* ==================== PYQ-74: o-Nitroanisole Birch reduction ==================== */
  {
    id: 'u9-pyq-74',
    pdfNumber: 'PYQ-74',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Birch Reduction Regioselectivity of 2-Nitroanisole',
    prompt:
      'Identify the major cyclohexa-1,4-diene product formed in the Birch reduction of 2-nitroanisole using Na / liq. NH₃ and ethanol.',
    promptVisualKey: 'pyq74-prompt',
    solutionVisualKey: 'pyq74-sol',
    options: [
      {
        letter: 'A',
        label: '1-Methoxy-6-nitrocyclohexa-1,4-diene',
        sublabel: 'EDG —OCH₃ stays on C=C; EWG —NO₂ sits on the sp³ reduced carbon',
        visualKey: 'pyq74-opt-a',
      },
      {
        letter: 'B',
        label: '6-Methoxycyclohexa-1,5-dien-1-amine',
        sublabel: 'Incorrectly reduces —NO₂ completely to —NH₂',
        visualKey: 'pyq74-opt-b',
      },
      {
        letter: 'C',
        label: '2-Nitrocyclohexa-1,4-dien-1-ol',
        sublabel: 'Wrongly cleaves —OCH₃ to —OH and keeps both groups on C=C',
        visualKey: 'pyq74-opt-c',
      },
      {
        letter: 'D',
        label: '6-Methoxy-1-nitrocyclohexa-1,4-diene',
        sublabel: 'Inverts the Birch rule: reduces the —OCH₃ carbon instead of —NO₂ carbon',
        visualKey: 'pyq74-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In Birch reduction, electron-donating groups (—OCH₃) remain on the sp² alkene carbons while electron-withdrawing groups (—NO₂) end up on the sp³ reduced carbons.',
    verdict:
      'Na / liq. NH₃ + EtOH reduces the ipso C—NO₂ and its para carbon to sp³ CH centers, keeping the electron-donating —OCH₃ on a double bond.',
    solutionSteps: [
      'During Birch reduction (Na / liq. NH₃, EtOH), anisole-type electron-donating groups (—OCH₃) destabilize radical anions at their ipso carbon, forcing —OCH₃ to stay on an sp² C=C bond.',
      'Conversely, electron-withdrawing groups (—NO₂) stabilize negative charge at the ipso and para carbons, directing protonation to C-NO₂ and its para partner.',
      'Since —OCH₃ and —NO₂ are ortho to each other, both substituent rules reinforce cleanly to produce 1-methoxy-6-nitrocyclohexa-1,4-diene.',
    ],
    trapNote:
      'Avoid putting an sp³ proton onto the carbon bearing —OCH₃ or converting —OCH₃ into a phenol under mild Birch conditions.',
  },

  /* ==================== PYQ-75: TsCl/Pyridine then NaCN/DMF ==================== */
  {
    id: 'u9-pyq-75',
    pdfNumber: 'PYQ-75',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Tosylation (Retention) Followed by Sₙ2 Cyanide Displacement (Inversion)',
    prompt:
      'Identify the major stereoisomeric product formed when the chiral secondary alcohol reacts sequentially with (i) TsCl, pyridine and (ii) NaCN, DMF.',
    promptVisualKey: 'pyq75-prompt',
    solutionVisualKey: 'pyq75-sol',
    options: [
      {
        letter: 'A',
        label: 'Planar nitrile at C-2 with wedge ethyl at C-3',
        sublabel: 'Loses stereochemical definition at the displaced carbinol center',
        visualKey: 'pyq75-opt-a',
      },
      {
        letter: 'B',
        label: 'Rotated 180° view: wedge —CN (Sₙ2 inverted) & dash C-3 ethyl',
        sublabel: 'Matches R → S inversion at C-2 while C-3 configuration stays unchanged',
        visualKey: 'pyq75-opt-b',
      },
      {
        letter: 'C',
        label: 'Wedge —CN & wedge C-3 ethyl (syn retention)',
        sublabel: 'Incorrectly depicts net retention at C-2 after rotation',
        visualKey: 'pyq75-opt-c',
      },
      {
        letter: 'D',
        label: 'Dash —CN at C-2 & dash C-3 ethyl',
        sublabel: 'Shows the incorrect diastereomer after rotation',
        visualKey: 'pyq75-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Step (i) breaks only the O—H bond (100% retention at carbon), while step (ii) is Sₙ2 inversion; carefully check molecular rotation when comparing 3D drawings.',
    verdict:
      'Tosylation retains configuration at C-2, and CN⁻ displaces —OTs via Sₙ2 with complete inversion (shown rotated 180° around the vertical axis so —CN points wedge and the intact ethyl points dash).',
    solutionSteps: [
      'TsCl / pyridine converts —OH into —OTs without breaking the chiral C—O bond, so the C-2 configuration is preserved.',
      'CN⁻ in polar aprotic DMF performs backside Sₙ2 displacement on the tosylate with clean inversion at C-2, while the adjacent C-3 stereocentre does not participate and stays unaltered.',
      'Rotating the inverted product 180° around the vertical axis puts C-3 on the left (ethyl switches from wedge to dash) and C-2 on the right (the inverted dash —CN appears as a wedge, flipping C-2 from R to S).',
    ],
    trapNote:
      'Always determine (R)/(S) independently when an option flips the backbone left-to-right; a 180° vertical rotation flips every wedge into a dash!',
  },

  /* ==================== PYQ-76: Glycerol + KHSO4 acrolein statements ==================== */
  {
    id: 'u9-pyq-76',
    pdfNumber: 'PYQ-76',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acrolein Test for Glycerol (Dehydration & Odour)',
    prompt:
      "Given below are two statements:\nStatement I: On heating with KHSO₄, glycerol is dehydrated and acrolein is formed.\nStatement II: Acrolein has a fruity odour and can be used to test glycerol's presence.\nChoose the correct option.",
    solutionVisualKey: 'pyq76-sol',
    options: [
      {
        letter: 'A',
        label: 'Both Statement I and Statement II are correct.',
        sublabel: 'Incorrectly attributes a fruity ester smell to acrolein',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are incorrect.',
        sublabel: 'Misses that KHSO₄ dehydration indeed yields acrolein',
      },
      {
        letter: 'C',
        label: 'Statement I is correct but Statement II is incorrect.',
        sublabel: 'Acrolein forms as CH₂=CH—CHO, but has a pungent irritating smell',
      },
      {
        letter: 'D',
        label: 'Statement I is incorrect but Statement II is correct.',
        sublabel: 'Reverses the validity of both statements',
      },
    ],
    correctLetters: ['C'],
    hint: 'Recall the acrolein (propenal) dehydration test for glycerol: esters smell fruity, whereas α,β-unsaturated aldehydes smell quite differently.',
    verdict:
      'Statement I is correct (glycerol loses two H₂O molecules with KHSO₄ to form acrolein), whereas Statement II is incorrect because acrolein has a sharp, pungent, irritating odour—not fruity.',
    solutionSteps: [
      'Heating propane-1,2,3-triol (glycerol) with KHSO₄ eliminates two molecules of water via enol tautomerization to give propenal (acrolein, CH₂=CH—CHO). So Statement I is true.',
      'Acrolein is identified in the lab by its piercing, acrid, tear-inducing smell rather than a pleasant fruity odour (characteristic of esters). So Statement II is false.',
    ],
    trapNote:
      'Do not confuse the pungent smell of acrolein (CH₂=CH—CHO) with the fruity fragrance of volatile carboxylic esters.',
  },

  /* ==================== PYQ-77: Diazonium + EtOH -> Benzene -> Phenol ==================== */
  {
    id: 'u9-pyq-77',
    pdfNumber: 'PYQ-77',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Diazonium Reduction by Ethanol & Alkali Fusion of Sulfonate to Phenol',
    prompt:
      'Consider the reaction sequence starting from A + CH₃CH₂OH → Benzene → (i) H₂SO₄ (oleum), Δ (ii) NaOH (iii) HCl → B. Identify A and B.',
    promptVisualKey: 'pyq77-prompt',
    solutionVisualKey: 'pyq77-sol',
    options: [
      {
        letter: 'A',
        label: 'A = C₆H₅NH₂, B = Chlorobenzene',
        sublabel: 'Aniline is not reduced to benzene by ethanol',
        visualKey: 'pyq77-opt-a',
      },
      {
        letter: 'B',
        label: 'A = C₆H₅N₂⁺Cl⁻, B = Phenol',
        sublabel: 'EtOH reduces PhN₂⁺Cl⁻ to benzene; sulfonation + NaOH fusion yields phenol',
        visualKey: 'pyq77-opt-b',
      },
      {
        letter: 'C',
        label: 'A = Chlorobenzene, B = C₆H₅NH₂',
        sublabel: 'Swaps chlorobenzene and aniline',
        visualKey: 'pyq77-opt-c',
      },
      {
        letter: 'D',
        label: 'A = Phenol, B = C₆H₅N₂⁺Cl⁻',
        sublabel: 'Reverses both steps',
        visualKey: 'pyq77-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Ethanol (like H₃PO₂) reduces a diazonium salt to an arene while oxidizing itself to acetaldehyde; oleum + molten NaOH + H⁺ is the classical industrial synthesis of phenol.',
    verdict:
      'Reactant A is benzenediazonium chloride (reduced by EtOH to benzene), and product B is phenol (via benzenesulfonic acid and alkali fusion).',
    solutionSteps: [
      'Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻, A) reacts with ethanol to give benzene + CH₃CHO + N₂↑ + HCl.',
      'Benzene is sulfonated with oleum to benzenesulfonic acid (C₆H₅SO₃H), fused with excess NaOH to sodium phenoxide, and acidified with HCl to phenol (product B).',
    ],
    trapNote:
      'Remember both mild reducing agents for ArN₂⁺Cl⁻ → ArH: hypophosphorous acid (H₃PO₂/H₂O) and ethanol (CH₃CH₂OH).',
  },

  /* ==================== PYQ-78: Phenol acidity statements ==================== */
  {
    id: 'u9-pyq-78',
    pdfNumber: 'PYQ-78',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Relative Acidity of Phenols vs. Water and Alcohols',
    prompt:
      'Given below are two statements:\nStatement I: Phenols are weakly acidic.\nStatement II: Therefore they are freely soluble in NaOH solution and are weaker acids than alcohols and water.\nChoose the most appropriate option.',
    solutionVisualKey: 'pyq78-sol',
    options: [
      {
        letter: 'A',
        label: 'Both Statement I and Statement II are correct.',
        sublabel: 'Fails to notice the reversed acidity comparison in Statement II',
      },
      {
        letter: 'B',
        label: 'Both Statement I and Statement II are incorrect.',
        sublabel: 'Phenols are indeed weak acids (Kₐ ≈ 10⁻¹⁰)',
      },
      {
        letter: 'C',
        label: 'Statement I is correct but Statement II is incorrect.',
        sublabel: 'Phenol (pKₐ ~10) is actually MORE acidic than water (~15.7) and alcohols (~16–18)',
      },
      {
        letter: 'D',
        label: 'Statement I is incorrect but Statement II is correct.',
        sublabel: 'Reverses both truth values',
      },
    ],
    correctLetters: ['C'],
    hint: 'Compare the stability of phenoxide (C₆H₅O⁻, resonance-delocalized) versus hydroxide (HO⁻) and alkoxide (RO⁻).',
    verdict:
      'Statement I is true (phenols are weak organic acids), while Statement II is false because phenols are stronger—not weaker—acids than water and aliphatic alcohols.',
    solutionSteps: [
      'With Kₐ ≈ 10⁻¹⁰ (pKₐ ≈ 10), phenol is a weak acid compared to mineral acids or carboxylic acids, confirming Statement I.',
      'Delocalization of the negative charge over the ortho and para ring carbons makes phenoxide much more stable than HO⁻ or RO⁻; hence acidity follows phenol > water > aliphatic alcohol, falsifying Statement II.',
    ],
    trapNote:
      'Read two-clause statements carefully: even though phenols are soluble in NaOH, the comparison "weaker than alcohols and water" makes Statement II false.',
  },

  /* ==================== PYQ-79: 2,2,5-trimethylcyclohexanol dehydration ==================== */
  {
    id: 'u9-pyq-79',
    pdfNumber: 'PYQ-79',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acid Dehydration with 1,2-Methyl Shift in a Substituted Cyclohexanol',
    prompt:
      'What is the major alkene product (P) formed upon treating 2,2,5-trimethylcyclohexan-1-ol with H⁺ (where Me = —CH₃)?',
    promptVisualKey: 'pyq79-prompt',
    solutionVisualKey: 'pyq79-sol',
    options: [
      {
        letter: 'A',
        label: '3,3,6-Trimethylcyclohex-1-ene (unrearranged minor product)',
        sublabel: 'Leaves quaternary gem-dimethyl intact via direct 2° E1 loss',
        visualKey: 'pyq79-opt-a',
      },
      {
        letter: 'B',
        label: '1,3,5-Trimethylcyclohexene (wrong regioisomer)',
        sublabel: 'Places double bond at wrong ring bond away from C1–C2',
        visualKey: 'pyq79-opt-b',
      },
      {
        letter: 'C',
        label: '1,2,4-Trimethylcyclohexene (Zaitsev tetrasubstituted alkene)',
        sublabel: '1,2-Me shift gives 3° carbocation → most substituted tetrasubstituted C=C',
        visualKey: 'pyq79-opt-c',
      },
      {
        letter: 'D',
        label: 'Exocyclic methylene alkene',
        sublabel: 'Less stable exocyclic alkene after methyl shift',
        visualKey: 'pyq79-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Loss of water from C-1 creates a secondary carbocation right next to a quaternary C-2 carrying two methyl groups.',
    verdict:
      'A rapid 1,2-methyl shift from C-2 to C-1 generates a tertiary carbocation that loses a proton to yield the tetrasubstituted alkene 1,2,4-trimethylcyclohexene.',
    solutionSteps: [
      'Protonation of —OH and departure of H₂O form a 2° carbocation at C-1 adjacent to C(CH₃)₂ at C-2.',
      'A 1,2-methyl shift creates a more stable 3° carbocation at C-2.',
      'Zaitsev deprotonation removes the C-1 hydrogen to form the internal tetrasubstituted double bond between C-1 and C-2 (giving 1,2,4-trimethylcyclohexene).',
    ],
    trapNote:
      'Whenever a 2° alcohol sits next to a quaternary carbon under H⁺, check the 1,2-alkyl shift before eliminating H⁺.',
  },

  /* ==================== PYQ-80: Match 4 Phenol conversions ==================== */
  {
    id: 'u9-pyq-80',
    pdfNumber: 'PYQ-80',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matching Classical Phenol Transformations to Reagents',
    prompt:
      'Match the four phenol conversions shown in List I with the reagents in List II:\nI. Br₂ in CS₂ · II. Na₂Cr₂O₇ / H₂SO₄ · III. Zn · IV. CHCl₃ / NaOH.',
    promptVisualKey: 'pyq80-prompt',
    solutionVisualKey: 'pyq80-sol',
    options: [
      {
        letter: 'A',
        label: 'A–IV, B–III, C–II, D–I',
        sublabel: 'R–T → salicylaldehyde; Zn → benzene; Cr(VI) → quinone; Br₂/CS₂ → 4-bromophenol',
      },
      {
        letter: 'B',
        label: 'A–IV, B–III, C–I, D–II',
        sublabel: 'Swaps dichromate oxidation and Br₂/CS₂ bromination',
      },
      {
        letter: 'C',
        label: 'A–II, B–III, C–I, D–IV',
        sublabel: 'Mismatches dichromate and Reimer–Tiemann conversions',
      },
      {
        letter: 'D',
        label: 'A–IV, B–II, C–III, D–I',
        sublabel: 'Swaps Zn reduction and dichromate oxidation',
      },
    ],
    correctLetters: ['A'],
    hint: 'Identify ortho-formylation (Reimer–Tiemann), deoxygenation (Zn), oxidation to p-benzoquinone, and nonpolar monobromination.',
    verdict:
      'Conversion A uses CHCl₃/NaOH (IV), B uses Zn (III), C uses Na₂Cr₂O₇/H₂SO₄ (II), and D uses Br₂ in CS₂ (I).',
    solutionSteps: [
      'Phenol → salicylaldehyde is the Reimer–Tiemann reaction (CHCl₃/NaOH, reagent IV).',
      'Phenol → benzene is Zn dust deoxygenation (reagent III).',
      'Phenol → p-benzoquinone is chromic oxidation with Na₂Cr₂O₇/H₂SO₄ (reagent II).',
      'Phenol → 4-bromophenol is low-polarity monobromination using Br₂ in CS₂ (reagent I).',
    ],
    trapNote:
      'Double-check B (deoxygenation by Zn) vs C (oxidation to p-benzoquinone by Na₂Cr₂O₇) before selecting the final permutation.',
  },

  /* ==================== PYQ-81: BrMgCH2CH2MgBr + pentane-2,4-dione ==================== */
  {
    id: 'u9-pyq-81',
    pdfNumber: 'PYQ-81',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Bifunctional Grignard Cyclization with a 1,3-Diketone',
    prompt:
      'Identify the major product B formed when ethane-1,2-di(magnesium bromide) reacts with pentane-2,4-dione followed by water hydrolysis.',
    promptVisualKey: 'pyq81-prompt',
    solutionVisualKey: 'pyq81-sol',
    options: [
      {
        letter: 'A',
        label: '1,3-Dimethylcyclopentane-1,3-diol',
        sublabel: 'Two —CH₂— + three diketone carbons close a 5-membered 1,3-diol',
        visualKey: 'pyq81-opt-a',
      },
      {
        letter: 'B',
        label: 'Cyclohexane-1,4-diol',
        sublabel: 'Wrong 6-membered ring size and missing methyl groups',
        visualKey: 'pyq81-opt-b',
      },
      {
        letter: 'C',
        label: '2,3-Dimethylcyclopentane-1,4-diol',
        sublabel: 'Wrong substituent pattern around the cyclopentane ring',
        visualKey: 'pyq81-opt-c',
      },
      {
        letter: 'D',
        label: '4,5-Dimethylcyclopentane-1,3-dione',
        sublabel: 'Retains diketone carbonyls instead of forming alcohols',
        visualKey: 'pyq81-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the ring carbons formed by joining the C2–C3–C4 segment of pentane-2,4-dione with the —CH₂—CH₂— bridge of the bis-Grignard reagent.',
    verdict:
      'Each Grignard carbon attacks one ketone carbonyl of pentane-2,4-dione, closing a 5-membered ring that carries both a methyl and an —OH at C-1 and C-3.',
    solutionSteps: [
      'BrMg—CH₂—CH₂—MgBr contributes 2 carbons, while C-2, C-3, and C-4 of CH₃CO—CH₂—COCH₃ contribute 3 carbons, yielding a 5-membered cyclopentane ring.',
      'Nucleophilic addition converts both carbonyl carbons (C-1 and C-3 of the new ring) into tertiary alkoxides bearing one —CH₃ each.',
      'Hydrolysis with H₂O protonates both alkoxides to give 1,3-dimethylcyclopentane-1,3-diol.',
    ],
    trapNote:
      'Keep track of which carbons become the ring vertices: the terminal methyl groups of pentane-2,4-dione stay exocyclic on the two alcohol carbons.',
  },

  /* ==================== PYQ-82: 2A + Mg/THF + Methyl benzoate -> Ph3COH ==================== */
  {
    id: 'u9-pyq-82',
    pdfNumber: 'PYQ-82',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Preparing Triphenylmethanol from Methyl Benzoate',
    prompt:
      "Identify halide 'A' that converts into a Grignard reagent (2 equivalents in THF) and reacts with methyl benzoate followed by H₂O/H⁺ to yield triphenylmethanol.",
    promptVisualKey: 'pyq82-prompt',
    solutionVisualKey: 'pyq82-sol',
    options: [
      {
        letter: 'A',
        label: 'Benzyl bromide',
        sublabel: 'Would attach two PhCH₂— groups instead of phenyl rings',
      },
      {
        letter: 'B',
        label: 'Bromobenzene',
        sublabel: 'Forms PhMgBr; adds twice to PhCO₂Me to yield Ph₃C—OH',
      },
      {
        letter: 'C',
        label: 'Cyclohexyl bromide',
        sublabel: 'Introduces saturated cyclohexyl rings rather than phenyl groups',
      },
      {
        letter: 'D',
        label: 'Methyl bromide',
        sublabel: 'Introduces methyl groups to give 2-phenylpropan-2-ol',
      },
    ],
    correctLetters: ['B'],
    hint: 'Methyl benzoate already supplies the central carbon and one phenyl group; count what the two Grignard equivalents must deliver directly to that carbon.',
    verdict:
      'Two equivalents of phenylmagnesium bromide—prepared from bromobenzene (halide A) and Mg in THF—add to methyl benzoate to yield triphenylmethanol.',
    solutionSteps: [
      'Methyl benzoate (C₆H₅CO₂CH₃) supplies one C₆H₅ group and the central carbinol carbon.',
      'The remaining two C₆H₅ groups attached directly to the tertiary alcohol carbon come from 2 moles of C₆H₅MgBr.',
      'C₆H₅MgBr is generated from bromobenzene (C₆H₅Br) with Mg in anhydrous THF.',
    ],
    trapNote:
      'Do not confuse phenyl (C₆H₅— from bromobenzene) with benzyl (C₆H₅CH₂— from benzyl bromide).',
  },

  /* ==================== PYQ-83: 3-methylbutan-1-ol + dihydropyran / H+ ==================== */
  {
    id: 'u9-pyq-83',
    pdfNumber: 'PYQ-83',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Tetrahydropyranyl (THP) Ether Protection of an Alcohol',
    prompt:
      'What is the major acetal product formed when 3-methylbutan-1-ol reacts with 3,4-dihydro-2H-pyran in the presence of catalytic H⁺?',
    promptVisualKey: 'pyq83-prompt',
    solutionVisualKey: 'pyq83-sol',
    options: [
      {
        letter: 'A',
        label: 'Ether attached at C-3 of the tetrahydropyran ring',
        sublabel: 'Places the oxygen substituent beta instead of at the anomeric C-2',
        visualKey: 'pyq83-opt-a',
      },
      {
        letter: 'B',
        label: 'Ring-opened unsaturated alcohol',
        sublabel: 'Incorrectly opens the stable cyclic ether ring',
        visualKey: 'pyq83-opt-b',
      },
      {
        letter: 'C',
        label: 'Ring-opened aldehyde ether',
        sublabel: 'Does not form under dry acid-catalyzed ROH addition',
        visualKey: 'pyq83-opt-c',
      },
      {
        letter: 'D',
        label: 'THP acetal attached at C-2 next to ring oxygen',
        sublabel: 'Resonance-stabilized oxocarbenium ion traps ROH at C-2',
        visualKey: 'pyq83-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Protonation of the enol ether double bond generates the most stable carbocation adjacent to the ring oxygen atom (an oxocarbenium ion).',
    verdict:
      'Protonation at C-3 creates a resonance-stabilized oxocarbenium cation at C-2 (next to ring O), which the alcohol traps to form the cyclic THP acetal.',
    solutionSteps: [
      '3,4-Dihydro-2H-pyran is a cyclic enol ether: acid protonates C-3 so that the positive charge resides at C-2, stabilized by lone-pair donation from the adjacent ring oxygen.',
      '3-Methylbutan-1-ol attacks C-2 followed by deprotonation to yield the tetrahydropyranyl (THP) ether, a classic acid-labile/base-stable alcohol protecting group.',
    ],
    trapNote:
      'In a THP acetal, both oxygens must share the same anomeric carbon (O—CH—O); attachment one carbon further away is a common distractor.',
  },

  /* ==================== PYQ-84: Reimer-Tiemann intermediate X ==================== */
  {
    id: 'u9-pyq-84',
    pdfNumber: 'PYQ-84',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Key Ortho-Dichloromethyl Phenoxide Intermediate in Reimer–Tiemann',
    prompt:
      'Identify the trapped intermediate [X] in the Reimer–Tiemann conversion of phenol with CHCl₃ and aqueous NaOH before further hydrolysis and acidification.',
    promptVisualKey: 'pyq84-prompt',
    solutionVisualKey: 'pyq84-sol',
    options: [
      {
        letter: 'A',
        label: '2-(Trichloromethyl)phenol',
        sublabel: 'Wrong halogen count (3 Cl) and un-ionized phenolic —OH',
        visualKey: 'pyq84-opt-a',
      },
      {
        letter: 'B',
        label: '2-(Dichloromethyl)phenol',
        sublabel: 'Has —CHCl₂ but misses deprotonated —O⁻Na⁺ in aqueous NaOH',
        visualKey: 'pyq84-opt-b',
      },
      {
        letter: 'C',
        label: 'Sodium 2-(dichloromethyl)phenoxide',
        sublabel: 'Neutral :CCl₂ insertion + proton shift in base leaves —O⁻Na⁺ and —CHCl₂',
        visualKey: 'pyq84-opt-c',
      },
      {
        letter: 'D',
        label: 'Sodium 2-(trichloromethyl)phenoxide',
        sublabel: 'Matches Kolbe/CCl₄ trichloromethyl intermediate rather than CHCl₃',
        visualKey: 'pyq84-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Reaction occurs in strongly basic aqueous NaOH with dichlorocarbene (:CCl₂); count both chlorines and check the protonation state of phenol.',
    verdict:
      'Dichlorocarbene (:CCl₂) adds ortho to sodium phenoxide, tautomerizing to sodium 2-(dichloromethyl)phenoxide [X] before alkaline hydrolysis to salicylaldehyde.',
    solutionSteps: [
      'Base removes H⁺ from CHCl₃ and eliminates Cl⁻ to generate neutral dichlorocarbene (:CCl₂), while converting phenol into sodium phenoxide.',
      'Electrophilic attack of :CCl₂ at the ortho carbon followed by rearomatization produces the ortho —CHCl₂ group on the phenoxide salt (—O⁻Na⁺, —CHCl₂).',
      'Subsequent hydrolysis replaces both chlorines to form the aldehyde salt, which acidifies to salicylaldehyde.',
    ],
    trapNote:
      'Keep —CHCl₂ (from CHCl₃ → salicylaldehyde) separate from —CCl₃ (from CCl₄ → salicylic acid), and remember phenol stays as phenoxide salt in aqueous NaOH.',
  },

  /* ==================== PYQ-85: Cumene + O2 -> H+/H2O -> A and B ==================== */
  {
    id: 'u9-pyq-85',
    pdfNumber: 'PYQ-85',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acid-Catalyzed Rearrangement of Cumene Hydroperoxide',
    prompt:
      'In the industrial cumene oxidation and acid cleavage sequence shown, identify the final products A and B.',
    promptVisualKey: 'pyq85-prompt',
    solutionVisualKey: 'pyq85-sol',
    options: [
      {
        letter: 'A',
        label: 'Toluene and CH₃COOH',
        sublabel: 'Confuses cumene cleavage with side-chain oxidation',
        visualKey: 'pyq85-opt-a',
      },
      {
        letter: 'B',
        label: 'Resorcinol and CH₃COCH₃',
        sublabel: 'Incorrectly introduces two hydroxyl groups onto the benzene ring',
        visualKey: 'pyq85-opt-b',
      },
      {
        letter: 'C',
        label: 'Phenol and CH₃COCH₃ (acetone)',
        sublabel: '1,2-Phenyl migration onto electron-deficient O cleaves cleanly to phenol + acetone',
        visualKey: 'pyq85-opt-c',
      },
      {
        letter: 'D',
        label: 'Catechol and CH₃COCH₃',
        sublabel: 'Incorrectly hydroxylates the ortho position as well',
        visualKey: 'pyq85-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Protonation of the terminal —OH of cumene hydroperoxide triggers a 1,2-phenyl shift accompanied by loss of H₂O.',
    verdict:
      'Acid treatment of cumene hydroperoxide rearranges it to a hemiacetal that cleaves to phenol and acetone (propanone).',
    solutionSteps: [
      'O₂ inserts into the weak tertiary benzylic C—H bond of cumene to give cumene hydroperoxide.',
      'Protonation of the terminal —OH leaves an electron-deficient oxygen as H₂O departs, triggering concerted 1,2-phenyl migration to give [Ph—O—C⁺(CH₃)₂].',
      'Trapping by H₂O and breakdown of the hemiketal yield phenol + acetone (CH₃COCH₃) in one of the world’s largest industrial organic processes.',
    ],
    trapNote:
      'Phenyl has a much higher migratory aptitude than methyl—so the aromatic ring migrates to oxygen, guaranteeing phenol + acetone.',
  },

  /* ==================== PYQ-86: 3,3-dimethylbutan-2-ol + conc H2SO4 ==================== */
  {
    id: 'u9-pyq-86',
    pdfNumber: 'PYQ-86',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Neopentyl-Type Methyl Shift During Dehydration of 3,3-Dimethylbutan-2-ol',
    prompt:
      'What is the major alkene product formed when 3,3-dimethylbutan-2-ol is warmed with a few drops of conc. H₂SO₄?',
    promptVisualKey: 'pyq86-prompt',
    solutionVisualKey: 'pyq86-sol',
    options: [
      {
        letter: 'A',
        label: '2,3-Dimethylbut-2-ene',
        sublabel: '1,2-Methyl shift → 3° carbocation → Zaitsev tetrasubstituted alkene',
        visualKey: 'pyq86-opt-a',
      },
      {
        letter: 'B',
        label: '2-Methylpent-2-ene',
        sublabel: 'Mislocates the methyl branch along the chain',
        visualKey: 'pyq86-opt-b',
      },
      {
        letter: 'C',
        label: '3,3-Dimethylbut-1-ene',
        sublabel: 'Unrearranged terminal alkene (minor product)',
        visualKey: 'pyq86-opt-c',
      },
      {
        letter: 'D',
        label: '3-Methylpent-2-ene',
        sublabel: 'Incorrect 5-carbon main chain after skeletal error',
        visualKey: 'pyq86-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Loss of water from C-2 leaves a 2° cation next to a tert-butyl group; shift a methyl group and take the Zaitsev alkene.',
    verdict:
      '3,3-Dimethylbutan-2-ol undergoes a 1,2-methyl shift to form a tertiary carbocation, followed by Zaitsev elimination to 2,3-dimethylbut-2-ene.',
    solutionSteps: [
      'Protonation and dehydration generate the secondary 3,3-dimethylbutan-2-yl cation.',
      'A 1,2-methyl shift from C-3 produces the much more stable tertiary 2,3-dimethylbutan-2-yl cation.',
      'Deprotonation at C-3 yields the heavily substituted tetrasubstituted alkene 2,3-dimethylbut-2-ene as the major product.',
    ],
    trapNote:
      'Do not pick the unrearranged monosubstituted alkene 3,3-dimethylbut-1-ene—E1 carbocation rearrangement dominates strongly in H₂SO₄.',
  },

  /* ==================== PYQ-87: Propene + Br2 water Assertion/Reason ==================== */
  {
    id: 'u9-pyq-87',
    pdfNumber: 'PYQ-87',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Halohydrin Regioselectivity with Propene and Bromine Water',
    prompt:
      'Given below are two statements: one is labelled Assertion (A) and the other Reason (R).\nAssertion (A): Treatment of bromine water with propene yields 1-bromopropan-2-ol.\nReason (R): Attack of water on the bromonium ion follows the Markovnikov rule and results in 1-bromopropan-2-ol.\nChoose the most appropriate answer.',
    solutionVisualKey: 'pyq87-sol',
    options: [
      {
        letter: 'A',
        label: 'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
        sublabel: 'Underestimates how Markovnikov ring opening explains the product',
      },
      {
        letter: 'B',
        label: '(A) is false but (R) is true',
        sublabel: 'Product name 1-bromopropan-2-ol is genuinely correct',
      },
      {
        letter: 'C',
        label: 'Both (A) and (R) are true and (R) is the correct explanation of (A)',
        sublabel: 'H₂O attacks the more δ⁺ secondary C-2 of the cyclic bromonium ion',
      },
      {
        letter: 'D',
        label: '(A) is true but (R) is false',
        sublabel: 'Wait—Markovnikov water attack at C-2 directly creates 1-bromopropan-2-ol',
      },
    ],
    correctLetters: ['C'],
    hint: 'In an unsymmetrical cyclic bromonium ion from propene, does water attack the primary C-1 or the more stabilized δ⁺ secondary C-2?',
    verdict:
      'Both statements are true and Reason accurately explains Assertion: water attacks the more substituted C-2 carbon of the bromonium ion, leaving Br on C-1.',
    solutionSteps: [
      'Propene reacts with Br₂/H₂O to form a cyclic three-membered bromonium ion carrying greater partial positive charge (δ⁺) at the secondary C-2 carbon.',
      'Water (present in large solvent excess) attacks C-2 via an Sₙ2-like backside opening—matching Markovnikov placement of the —OH group—to yield 1-bromopropan-2-ol.',
    ],
    trapNote:
      'Double-check IUPAC numbering: —OH takes priority over —Br, so BrCH₂—CH(OH)—CH₃ is 1-bromopropan-2-ol (not 2-hydroxy-1-bromopropane).',
  },

  /* ==================== PYQ-88: Phenol + 1-bromo-3-methylbut-2-ene + K2CO3 ==================== */
  {
    id: 'u9-pyq-88',
    pdfNumber: 'PYQ-88',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Williamson Allylic Etherification via Sₙ2 (Zero Allylic Rearrangement)',
    prompt:
      'Identify the major product of the Williamson etherification between phenol and 1-bromo-3-methylbut-2-ene in K₂CO₃/acetone if it proceeds by an Sₙ2 mechanism.',
    promptVisualKey: 'pyq88-prompt',
    solutionVisualKey: 'pyq88-sol',
    options: [
      {
        letter: 'A',
        label: 'Di-ether byproduct across the double bond',
        sublabel: 'Does not add two phenoxide units in basic K₂CO₃',
        visualKey: 'pyq88-opt-a',
      },
      {
        letter: 'B',
        label: '3-Methyl-3-phenoxybut-1-ene (Sₙ1 / Sₙ2′ rearranged ether)',
        sublabel: 'Would arise from attack at the tertiary allylic carbon',
        visualKey: 'pyq88-opt-b',
      },
      {
        letter: 'C',
        label: '3-Methyl-1-phenoxybut-3-ene (homoallylic isomer)',
        sublabel: 'Shifts the double bond incorrectly',
        visualKey: 'pyq88-opt-c',
      },
      {
        letter: 'D',
        label: '(3-Methylbut-2-en-1-yl) phenyl ether (direct Sₙ2 at C—Br)',
        sublabel: 'Phenoxide attacks the primary C—Br carbon directly without rearrangement',
        visualKey: 'pyq88-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'In an Sₙ2 mechanism in acetone (polar aprotic), phenoxide attacks solely at the carbon bearing the —Br leaving group.',
    verdict:
      'K₂CO₃ deprotonates phenol to phenoxide, which displaces Br⁻ from the primary allylic carbon in one concerted Sₙ2 step to give (3-methylbut-2-en-1-yl) phenyl ether.',
    solutionSteps: [
      'K₂CO₃ / acetone converts phenol into the nucleophilic phenoxide ion (C₆H₅O⁻).',
      'Acetone promotes concerted Sₙ2 substitution right at the primary —CH₂Br carbon, forming the unrearranged prenyl phenyl ether (Ph—O—CH₂—CH=C(CH₃)₂).',
    ],
    trapNote:
      'Because the prompt explicitly specifies the Sₙ2 mechanism, rule out carbocation/Sₙ1 attack at the tertiary allylic position.',
  },

  /* ==================== PYQ-89: Propyne -> NaNH2 -> bromobutanol -> H2/Pd-C -> CrO3 ==================== */
  {
    id: 'u9-pyq-89',
    pdfNumber: 'PYQ-89',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Multi-Step Alkyne Coupling, Complete Hydrogenation & Oxidation',
    prompt:
      'In the four-step sequence starting from propyne and 4-bromobutan-2-ol, identify the final product D.',
    promptVisualKey: 'pyq89-prompt',
    solutionVisualKey: 'pyq89-sol',
    options: [
      {
        letter: 'A',
        label: 'Heptanal (CH₃CH₂CH₂CH₂CH₂CHO)',
        sublabel: 'Misplaces the hydroxyl carbon at C-1 instead of C-2',
        visualKey: 'pyq89-opt-a',
      },
      {
        letter: 'B',
        label: 'Hept-5-enoic acid (CH₃—CH=CH—CH₂—CH₂—CH₂—COOH)',
        sublabel: 'Leaves alkene unreduced and invents a carboxylic acid',
      },
      {
        letter: 'C',
        label: 'Hept-5-en-2-ol (H₃C—CH=CH—CH(OH)—CH₂—CH₂—CH₃)',
        sublabel: 'Stops at Lindlar-like alkene without Pd/C saturation or CrO₃ oxidation',
      },
      {
        letter: 'D',
        label: 'Heptan-2-one (CH₃CH₂CH₂CH₂CH₂COCH₃)',
        sublabel: 'Full Pd/C hydrogenation + CrO₃ oxidation of the 2° alcohol gives heptan-2-one',
        visualKey: 'pyq89-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Count total carbons (3 from propyne + 4 from 4-bromobutan-2-ol = 7), check whether H₂/Pd-C stops at alkene or goes to alkane, and oxidize the 2° alcohol with CrO₃.',
    verdict:
      'Complete hydrogenation with H₂/Pd–C saturates the alkyne to heptan-2-ol (intermediate C), which CrO₃ oxidizes cleanly to heptan-2-one (product D).',
    solutionSteps: [
      'CH₃—C≡CH + NaNH₂ gives sodium propynide (intermediate A), which displaces Br⁻ from 4-bromobutan-2-ol to give hept-5-yn-2-ol (intermediate B).',
      'H₂ / Pd–C (unpoisoned catalyst) reduces the internal triple bond completely to a saturated single bond, giving heptan-2-ol (intermediate C).',
      'CrO₃ oxidizes the secondary —CH(OH)CH₃ group at C-2 to the ketone heptan-2-one (product D).',
    ],
    trapNote:
      'Poisoned Lindlar catalyst stops at a cis-alkene, whereas ordinary Pd–C hydrogenates alkynes all the way to alkanes.',
  },

  /* ==================== PYQ-90: Ethyl phenyl ether Williamson A/R ==================== */
  {
    id: 'u9-pyq-90',
    pdfNumber: 'PYQ-90',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Correct Electrophile–Nucleophile Pairing for Aryl Alkyl Ethers',
    prompt:
      'Given below are two statements: one is labelled Assertion (A) and the other Reason (R).\nAssertion (A): Synthesis of ethyl phenyl ether may be achieved by Williamson synthesis.\nReason (R): Reaction of bromobenzene with sodium ethoxide yields ethyl phenyl ether.\nChoose the most appropriate answer.',
    solutionVisualKey: 'pyq90-sol',
    options: [
      {
        letter: 'A',
        label: 'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
        sublabel: 'Wrongly assumes Sₙ2 works on aryl halide bromobenzene',
      },
      {
        letter: 'B',
        label: '(A) is correct but (R) is not correct',
        sublabel: 'Must pair sodium phenoxide + ethyl bromide, NOT bromobenzene + ethoxide',
      },
      {
        letter: 'C',
        label: '(A) is not correct but (R) is correct',
        sublabel: 'Reverses both chemistry facts',
      },
      {
        letter: 'D',
        label: 'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
        sublabel: 'Bromobenzene cannot react via Sₙ2 under mild Williamson conditions',
      },
    ],
    correctLetters: ['B'],
    hint: 'Can phenoxide + C₂H₅Br make ethyl phenyl ether? Yes. Can C₂H₅O⁻ + bromobenzene react via Sₙ2? No!',
    verdict:
      'The Assertion is correct (using sodium phenoxide + bromoethane), whereas the Reason is false because bromobenzene does not undergo Sₙ2 substitution with ethoxide.',
    solutionSteps: [
      'Williamson synthesis successfully prepares phenetole (C₆H₅OC₂H₅) when sodium phenoxide (C₆H₅O⁻Na⁺) attacks primary ethyl bromide (C₂H₅Br). So the Assertion is true.',
      'Reversing the partners fails: the C(sp²)—Br bond in bromobenzene has partial double-bond character and resists backside nucleophilic attack, so bromobenzene + NaOEt gives no reaction. Reason (R) is false.',
    ],
    trapNote:
      'In every aryl alkyl Williamson synthesis, the aryl ring MUST serve as the phenoxide nucleophile while the aliphatic group carries the halide leaving group.',
  },

  /* ==================== PYQ-91: Phthalein dye test negative for p-cresol ==================== */
  {
    id: 'u9-pyq-91',
    pdfNumber: 'PYQ-91',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Free Para-Position Requirement in the Phthalein Dye Test',
    prompt:
      'Which one of the following phenols does NOT give colour when condensed with phthalic anhydride in the presence of concentrated H₂SO₄ (followed by aqueous NaOH)?',
    solutionVisualKey: 'pyq91-sol',
    options: [
      {
        letter: 'A',
        label: 'Phenol',
        sublabel: 'Free para position gives red-pink phenolphthalein dye',
        visualKey: 'pyq91-opt-a',
      },
      {
        letter: 'B',
        label: 'p-Cresol (4-methylphenol)',
        sublabel: 'Para position blocked by —CH₃ — no phthalein condensation colour',
        visualKey: 'pyq91-opt-b',
      },
      {
        letter: 'C',
        label: 'Resorcinol (benzene-1,3-diol)',
        sublabel: 'Free para positions condense cleanly to fluorescent fluorescein',
        visualKey: 'pyq91-opt-c',
      },
      {
        letter: 'D',
        label: 'Catechol (benzene-1,2-diol)',
        sublabel: 'Free para position allows phthalein dye formation',
        visualKey: 'pyq91-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Two equivalents of the phenol must attack phthalic anhydride exclusively through the ring position para to the phenolic —OH.',
    verdict:
      'p-Cresol fails the phthalein dye test because its para position is already occupied by a methyl substituent.',
    solutionSteps: [
      'In conc. H₂SO₄, two phenol units attack one carbonyl carbon of phthalic anhydride via electrophilic aromatic substitution strictly at the position para to —OH.',
      'Phenol, resorcinol (1,3-diol), and catechol (1,2-diol) all retain an unsubstituted CH para to at least one —OH group and form colourful phthalein/fluorescein dyes.',
      'In p-cresol (4-methylphenol), C-4 is blocked by —CH₃, preventing phthalein dye condensation.',
    ],
    trapNote:
      'Check both —OH groups in diols: catechol (C-4 & C-5 free) and resorcinol (C-4 & C-6 free) pass easily, whereas hydroquinone (quinol) or p-cresol have blocked para positions.',
  },

  /* ==================== PYQ-92: Phenol + Br2/H2O vs Br2/CS2 ==================== */
  {
    id: 'u9-pyq-92',
    pdfNumber: 'PYQ-92',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Poly- vs. Mono-Bromination of Phenol Controlled by Solvent',
    prompt:
      'Identify products A (formed with excess Br₂ / H₂O) and B (formed with Br₂ / CS₂ below 5 °C) in the reactions of phenol.',
    promptVisualKey: 'pyq92-prompt',
    solutionVisualKey: 'pyq92-sol',
    options: [
      {
        letter: 'A',
        label: 'A = 2,4,6-Tribromophenol, B = 2,4-Dibromophenol',
        sublabel: 'Over-brominates product B in nonpolar CS₂',
        visualKey: 'pyq92-opt-a',
      },
      {
        letter: 'B',
        label: 'A = 2,4,6-Tribromophenol, B = 4-Bromophenol',
        sublabel: 'Br₂/H₂O gives 2,4,6-tribromophenol; Br₂/CS₂ (<5 °C) gives 4-bromophenol',
        visualKey: 'pyq92-opt-b',
      },
      {
        letter: 'C',
        label: 'A = 2,3,4,6-Tetrabromophenol, B = 2,6-Dibromophenol',
        sublabel: 'Places Br at strongly disfavored meta C-3 position',
        visualKey: 'pyq92-opt-c',
      },
      {
        letter: 'D',
        label: 'A = 4-Bromophenol, B = 4-Bromophenol',
        sublabel: 'Ignores exhaustive tribromination in aqueous Br₂',
        visualKey: 'pyq92-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Recall the white precipitate formed in bromine water versus mild para-monobromination in cold nonpolar CS₂.',
    verdict:
      'Excess bromine water yields 2,4,6-tribromophenol (product A), whereas Br₂ in CS₂ below 5 °C stops cleanly at 4-bromophenol (product B).',
    solutionSteps: [
      'In aqueous solution, phenol generates phenoxide ions that undergo rapid exhaustive EAS at all activated ortho and para positions (2, 4, 6) to precipitate 2,4,6-tribromophenol (product A).',
      'In cold nonpolar CS₂ (<5 °C), phenol stays unionized and undergoes selective monobromination primarily at the less hindered para position to yield 4-bromophenol (product B).',
    ],
    trapNote:
      'Watch ortho vs para selectivity in CS₂: para-bromophenol (>80%) strongly dominates over ortho-bromophenol because of steric hindrance near —OH.',
  },

  /* ==================== PYQ-93: Allylic hydroxy ester + conc. HBr ==================== */
  {
    id: 'u9-pyq-93',
    pdfNumber: 'PYQ-93',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Conjugate Allylic Carbocation Rearrangement in Conc. HBr',
    prompt:
      'What is the major product "P" formed when methyl 3-hydroxy-2-methylenebutanoate is treated with concentrated HBr?',
    promptVisualKey: 'pyq93-prompt',
    solutionVisualKey: 'pyq93-sol',
    options: [
      {
        letter: 'A',
        label: 'Methyl 3-bromo-2-methylenebutanoate',
        sublabel: 'Direct substitution without shifting the double bond into conjugation',
        visualKey: 'pyq93-opt-a',
      },
      {
        letter: 'B',
        label: '(E)-Methyl 2-(bromomethyl)but-2-enoate',
        sublabel: 'Br⁻ attacks the terminal allylic cation carbon to yield the trisubstituted conjugated ester',
        visualKey: 'pyq93-opt-b',
      },
      {
        letter: 'C',
        label: 'Methyl 3-(bromooxy)-2-methylenebutanoate',
        sublabel: 'Implausible O—Br hypobromite formation',
        visualKey: 'pyq93-opt-c',
      },
      {
        letter: 'D',
        label: '3-Bromo-2-methylenebutanoyl bromide',
        sublabel: 'Wrongly cleaves the ester methoxy group to acyl bromide',
        visualKey: 'pyq93-opt-d',
      },
    ],
    correctLetters: ['B'],
    hint: 'Protonation and loss of —OH form a resonance-delocalized allylic carbocation next to the ester carbonyl; check which resonance form yields the more substituted alkene.',
    verdict:
      'Bromide attacks the less hindered terminal methylene carbon of the allylic cation (Sₙ1′ path), producing the thermodynamically more stable trisubstituted conjugated ester.',
    solutionSteps: [
      'Conc. HBr protonates the secondary allylic —OH, losing water to generate a resonance-stabilized allylic carbocation [CH₃—C⁺H—C(=CH₂)—CO₂Me ↔ CH₃—CH=C(—CH₂⁺)—CO₂Me].',
      'Trapping by Br⁻ at the less sterically hindered primary terminal carbon gives (E)-methyl 2-(bromomethyl)but-2-enoate.',
      'This pathway relieves steric crowding and creates a more stable trisubstituted conjugated C=C bond.',
    ],
    trapNote:
      'An allylic cation has two electrophilic carbons; when substitution forms a more highly substituted, conjugated alkene, Sₙ1′/conjugate capture wins cleanly.',
  },

  /* ==================== PYQ-94: 1-phenylpropan-1-ol + conc. H2SO4 -> E vs Z ==================== */
  {
    id: 'u9-pyq-94',
    pdfNumber: 'PYQ-94',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'E1 Stereoselectivity: (E)- vs. (Z)-1-Phenylprop-1-ene',
    prompt:
      'Consider the acid-catalyzed dehydration of 1-phenylpropan-1-ol into stereoisomers A (trans/E) and B (cis/Z), and choose the correct statement.',
    promptVisualKey: 'pyq94-prompt',
    solutionVisualKey: 'pyq94-sol',
    options: [
      {
        letter: 'A',
        label: 'The reaction is not possible in acidic medium',
        sublabel: 'Alcohols readily undergo E1 dehydration in hot conc. H₂SO₄',
      },
      {
        letter: 'B',
        label: 'Both compounds A and B are formed equally',
        sublabel: 'Ignores eclipsing steric strain between phenyl and methyl in cis isomer B',
      },
      {
        letter: 'C',
        label: 'Compound A will be the major product',
        sublabel: 'Trans (E)-1-phenylprop-1-ene minimizes Ph···CH₃ steric repulsion',
      },
      {
        letter: 'D',
        label: 'Compound B will be the major product',
        sublabel: 'Favors the sterically strained cis (Z) alkene',
      },
    ],
    correctLetters: ['C'],
    hint: 'Compare the steric stability of trans isomer A vs. cis isomer B of 1-phenylprop-1-ene formed via the planar benzylic carbocation.',
    verdict:
      'Compound A ((E)-1-phenylprop-1-ene) is the major product because placing Ph and CH₃ trans minimizes steric repulsion and maintains better coplanar ring–alkene conjugation.',
    solutionSteps: [
      'Hot conc. H₂SO₄ converts 1-phenylpropan-1-ol into a secondary benzylic carbocation.',
      'Deprotonation at C-2 yields conjugated 1-phenylprop-1-ene as two diastereomers: trans (E, labelled A) and cis (Z, labelled B).',
      'In A, the bulky phenyl and methyl groups lie on opposite sides, avoiding steric clash and preserving planarity—making A the major product.',
    ],
    trapNote:
      'In cis isomer B, steric crowding between Ph and CH₃ even twists the phenyl ring slightly out of plane, reducing π-conjugation.',
  },

  /* ==================== PYQ-95: Cyclohexylmethanol + H3PO4 -> (BH3)2/H2O2 ==================== */
  {
    id: 'u9-pyq-95',
    pdfNumber: 'PYQ-95',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Dehydration with Hydride Shift Followed by Hydroboration–Oxidation',
    prompt:
      'Identify the major product P obtained from cyclohexylmethanol via H₃PO₄ (120 °C) followed by hydroboration–oxidation.',
    promptVisualKey: 'pyq95-prompt',
    solutionVisualKey: 'pyq95-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclohexylmethanol',
        sublabel: 'Unchanged starting primary alcohol',
        visualKey: 'pyq95-opt-a',
      },
      {
        letter: 'B',
        label: '1-Methylcyclohexan-1-ol',
        sublabel: 'Markovnikov hydration product of 1-methylcyclohexene',
        visualKey: 'pyq95-opt-b',
      },
      {
        letter: 'C',
        label: '2-(Hydroxymethyl)cyclohexan-1-ol',
        sublabel: 'Incorrect diol structure',
        visualKey: 'pyq95-opt-c',
      },
      {
        letter: 'D',
        label: '2-Methylcyclohexan-1-ol',
        sublabel: '1,2-H⁻ shift gives 1-methylcyclohexene (intermediate A); anti-Markovnikov hydroboration gives 2° alcohol',
        visualKey: 'pyq95-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Step 1 forms a 1° carbocation next to a 3° ring carbon—triggering a 1,2-hydride shift to the Zaitsev endocyclic alkene before anti-Markovnikov hydroboration.',
    verdict:
      'Dehydration rearranges cyclohexylmethanol to 1-methylcyclohexene (intermediate A), and anti-Markovnikov hydroboration–oxidation yields 2-methylcyclohexan-1-ol (product P).',
    solutionSteps: [
      'Heating cyclohexylmethanol with H₃PO₄ at 120 °C ionizes C—OH concertedly with a 1,2-hydride shift from C-1 of the ring to give the tertiary 1-methylcyclohexyl cation.',
      'Loss of H⁺ yields the trisubstituted alkene 1-methylcyclohexene (intermediate A) as major intermediate.',
      'Hydroboration–oxidation ((BH₃)₂, H₂O₂/OH⁻) places —OH at the less substituted alkene carbon (C-2), producing 2-methylcyclohexan-1-ol (P).',
    ],
    trapNote:
      'Do not stop at methylenecyclohexane or put —OH back onto the tertiary methyl-bearing carbon during hydroboration—(BH₃)₂/H₂O₂ is strictly anti-Markovnikov.',
  },

  /* ==================== PYQ-96: MVK + EtMgBr then H2O, HCl ==================== */
  {
    id: 'u9-pyq-96',
    pdfNumber: 'PYQ-96',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Grignard Addition to Methyl Vinyl Ketone Under HCl Workup',
    prompt:
      "Identify the major product 'P' when but-3-en-2-one (methyl vinyl ketone) is treated with (i) C₂H₅MgBr in dry ether and (ii) H₂O, HCl.",
    promptVisualKey: 'pyq96-prompt',
    solutionVisualKey: 'pyq96-sol',
    options: [
      {
        letter: 'A',
        label: '3-Methylpent-1-en-3-ol',
        sublabel: 'Direct 1,2-addition alcohol before HCl addition across the alkene',
        visualKey: 'pyq96-opt-a',
      },
      {
        letter: 'B',
        label: '3-Methylnonan-3-ol',
        sublabel: 'Unrelated long-chain hydrocarbon tail',
        visualKey: 'pyq96-opt-b',
      },
      {
        letter: 'C',
        label: '4-Chloro-3-methylpentan-3-ol',
        sublabel: '1,2-Grignard addition followed by Markovnikov HCl addition across C=C',
        visualKey: 'pyq96-opt-c',
      },
      {
        letter: 'D',
        label: '1-Chloro-3-methylpentan-3-ol',
        sublabel: 'Anti-Markovnikov placement of Cl on the terminal alkene carbon',
        visualKey: 'pyq96-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'Hard C₂H₅MgBr adds 1,2 to the carbonyl carbon; with HCl present in step (ii), also account for Markovnikov addition of HCl across the remaining terminal alkene.',
    verdict:
      'C₂H₅MgBr executes 1,2-carbonyl addition to give 3-methylpent-1-en-3-ol, and the aqueous HCl medium undergoes Markovnikov addition across the terminal vinyl group to yield 4-chloro-3-methylpentan-3-ol.',
    solutionSteps: [
      'C₂H₅MgBr in dry ether behaves as a hard nucleophile and attacks the C=O carbon (1,2-addition) of but-3-en-2-one to yield the tertiary magnesium alkoxide.',
      'Acidification hydrolyzes —OMgBr to —OH (forming 3-methylpent-1-en-3-ol).',
      'Under the H₂O/HCl condition treated by the official key, the remaining terminal C=C bond protonates at C-1 to form the secondary C-2 carbocation, which Cl⁻ traps to give 4-chloro-3-methylpentan-3-ol.',
    ],
    trapNote:
      'Official key nuance: gentle neutral/NH₄Cl workup stops cleanly at 3-methylpent-1-en-3-ol, whereas the key here credits HCl Markovnikov addition across the vinyl double bond to 4-chloro-3-methylpentan-3-ol.',
  },

  /* ==================== PYQ-97: A(C6H6O) FeCl3 -> CHCl3/KOH -> B; C + PCC -> B ==================== */
  {
    id: 'u9-pyq-97',
    pdfNumber: 'PYQ-97',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Connecting Reimer–Tiemann Formylation & Mild PCC Oxidation of Salicyl Alcohol',
    prompt:
      'An organic compound A (C₆H₆O) gives dark green colouration with ferric chloride. On treatment with CHCl₃ and KOH followed by acidification it gives compound B. Compound B can also be obtained from compound C on reaction with pyridinium chlorochromate (PCC). Identify A, B and C.',
    solutionVisualKey: 'pyq97-sol',
    options: [
      {
        letter: 'A',
        label: 'A = Phenol, B = Salicylaldehyde, C = 2-Hydroxybenzyl alcohol',
        sublabel: 'R–T installs ortho —CHO; PCC selectively oxidizes benzylic —CH₂OH to —CHO',
        visualKey: 'pyq97-opt-a',
      },
      {
        letter: 'B',
        label: 'A = Phenol, B = 2-Hydroxybenzyl alcohol, C = Salicylaldehyde',
        sublabel: 'Swaps B and C (PCC oxidizes alcohol → aldehyde, not vice versa)',
        visualKey: 'pyq97-opt-b',
      },
      {
        letter: 'C',
        label: 'A = 2-Hydroxybenzyl alcohol, B = Salicylaldehyde, C = Phenol',
        sublabel: 'Does not match formula C₆H₆O for A',
        visualKey: 'pyq97-opt-c',
      },
      {
        letter: 'D',
        label: 'A = Salicylaldehyde, B = 2-Hydroxybenzyl alcohol, C = Phenol',
        sublabel: 'Incorrect molecular formula and reaction directions',
        visualKey: 'pyq97-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Only one phenol has molecular formula C₆H₆O; trace its Reimer–Tiemann aldehyde product B and remember PCC oxidizes 1° alcohols to aldehydes.',
    verdict:
      'A is phenol (C₆H₆O), B is salicylaldehyde (via Reimer–Tiemann), and C is 2-hydroxybenzyl alcohol (salicyl alcohol, oxidized by PCC to B).',
    solutionSteps: [
      'A (C₆H₆O) gives a positive FeCl₃ test for a phenolic —OH, so A must be phenol.',
      'Phenol + CHCl₃/KOH followed by H⁺ yields salicylaldehyde (2-hydroxybenzaldehyde, B) via Reimer–Tiemann formylation.',
      'Because PCC oxidizes a primary benzylic —CH₂OH cleanly to —CHO without harming the phenolic —OH, C is 2-hydroxybenzyl alcohol.',
    ],
    trapNote:
      'Check the molecular formula first: C₆H₆O uniquely fixes A as phenol, immediately ruling out disubstituted rings as A.',
  },

  /* ==================== PYQ-98: 3-bromo-2,2-dimethylbutane + EtOH ==================== */
  {
    id: 'u9-pyq-98',
    pdfNumber: 'PYQ-98',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Sₙ1 Ethanolysis with 1,2-Methyl Shift in 3-Bromo-2,2-dimethylbutane',
    prompt:
      "In the solvolysis reaction:\n3-Bromo-2,2-dimethylbutane —(C₂H₅OH)→ 'A' (Major Product)\nProduct A is:",
    solutionVisualKey: 'pyq98-sol',
    options: [
      {
        letter: 'A',
        label: '2-Ethoxy-3,3-dimethylbutane',
        sublabel: 'Unrearranged Sₙ1 / Sₙ2 substitution product',
      },
      {
        letter: 'B',
        label: '1-Ethoxy-3,3-dimethylbutane',
        sublabel: 'Wrong terminal attachment',
      },
      {
        letter: 'C',
        label: '2-Ethoxy-2,3-dimethylbutane',
        sublabel: '1,2-Methyl shift yields a 3° carbocation trapped by ethanol at C-2',
      },
      {
        letter: 'D',
        label: '2-Hydroxy-3,3-dimethylbutane',
        sublabel: 'Assumes aqueous hydrolysis instead of ethanolysis',
      },
    ],
    correctLetters: ['C'],
    hint: 'Weakly nucleophilic polar protic ethanol triggers Sₙ1 ionization; rearrange the secondary carbocation to a tertiary cation before solvent capture.',
    verdict:
      'Ionization of the 2° bromide triggers a rapid 1,2-methyl shift to a tertiary carbocation, which ethanol captures to give 2-ethoxy-2,3-dimethylbutane.',
    solutionSteps: [
      'In polar protic ethanol without strong base, 3-bromo-2,2-dimethylbutane undergoes Sₙ1 ionization to (CH₃)₃C—CH⁺—CH₃.',
      'A 1,2-methyl shift from C-2 to C-3 yields the much more stable tertiary carbocation (CH₃)₂C⁺—CH(CH₃)₂.',
      'Ethanol attacks the 3° carbocation and loses H⁺ to form 2-ethoxy-2,3-dimethylbutane.',
    ],
    trapNote:
      'Note carefully which substituent is at C-2: renumbering the rearranged skeleton places both —OCH₂CH₃ and one —CH₃ at C-2 and the other —CH₃ at C-3.',
  },

  /* ==================== PYQ-99: 1-methoxynaphthalene + HI ==================== */
  {
    id: 'u9-pyq-99',
    pdfNumber: 'PYQ-99',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Hydroiodic Acid Cleavage of an Aryl Methyl Ether (1-Methoxynaphthalene)',
    prompt:
      'What are the main products formed during the reaction of 1-methoxynaphthalene with hydroiodic acid (HI)?',
    solutionVisualKey: 'pyq99-sol',
    options: [
      {
        letter: 'A',
        label: '1-Iodonaphthalene and CH₃I',
        sublabel: 'Incorrectly replaces the aryl C(sp²)—O bond with iodine',
        visualKey: 'pyq99-opt-a',
      },
      {
        letter: 'B',
        label: '1-Naphthol and CH₃OH',
        sublabel: 'Forms two —OH products instead of methyl iodide',
        visualKey: 'pyq99-opt-b',
      },
      {
        letter: 'C',
        label: '1-Iodonaphthalene and CH₃OH',
        sublabel: 'Breaks the stronger aryl C(sp²)—O bond via Sₙ2—impossible on a ring carbon',
        visualKey: 'pyq99-opt-c',
      },
      {
        letter: 'D',
        label: '1-Naphthol and CH₃I',
        sublabel: 'I⁻ attacks the unhindered sp³ methyl carbon via Sₙ2, sparing the aryl C—O bond',
        visualKey: 'pyq99-opt-d',
      },
    ],
    correctLetters: ['D'],
    hint: 'Compare an sp² naphthalene carbon versus an sp³ methyl carbon for nucleophilic backside attack by I⁻.',
    verdict:
      'Protonation of 1-methoxynaphthalene is followed by Sₙ2 attack of I⁻ exclusively on the methyl group, yielding 1-naphthol and CH₃I.',
    solutionSteps: [
      'HI protonates the ether oxygen of 1-methoxynaphthalene to generate Ar—O⁺(H)—CH₃.',
      'The aryl C(sp²)—O bond has partial double-bond character and blocks backside Sₙ2 attack, so I⁻ attacks the accessible sp³ methyl carbon instead.',
      'Cleavage yields 1-naphthol (C₁₀H₇OH) and iodomethane (CH₃I).',
    ],
    trapNote:
      'Even if excess HI is used, 1-naphthol does not convert to 1-iodonaphthalene.',
  },

  /* ==================== PYQ-100: 2-(1-methoxyethyl)benzonitrile + 1 eq PhMgBr ==================== */
  {
    id: 'u9-pyq-100',
    pdfNumber: 'PYQ-100',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chemoselective Grignard Addition to a Nitrile Leaving an Ether Untouched',
    prompt:
      'Identify the major product X obtained when the chiral benzonitrile ether shown reacts with (i) 1.0 equivalent C₆H₅MgBr in dry ether followed by (ii) H₃O⁺.',
    promptVisualKey: 'pyq100-prompt',
    solutionVisualKey: 'pyq100-sol',
    options: [
      {
        letter: 'A',
        label: 'Substituted amine displacing —OCH₃',
        sublabel: 'Wrongly reduces —CN to —CH₂NH₂ and substitutes —OCH₃',
        visualKey: 'pyq100-opt-a',
      },
      {
        letter: 'B',
        label: 'Amine keeping —OCH₃',
        sublabel: 'Wrongly converts —CN to —CH₂NH₂ with Grignard reagent',
        visualKey: 'pyq100-opt-b',
      },
      {
        letter: 'C',
        label: '[2-(1-Methoxyethyl)phenyl](phenyl)methanone',
        sublabel: 'Nitrile adds 1 eq PhMgBr + H₃O⁺ → ketone; stereogenic benzylic ether stays intact',
        visualKey: 'pyq100-opt-c',
      },
      {
        letter: 'D',
        label: 'Ketone with —OCH₃ displaced by Ph',
        sublabel: 'Ether C—OMe does not undergo substitution with 1 eq PhMgBr',
        visualKey: 'pyq100-opt-d',
      },
    ],
    correctLetters: ['C'],
    hint: 'One equivalent of RMgX converts a nitrile (Ar—C≡N) into an imine salt that hydrolyses to a ketone, while simple ethers (even chiral benzylic —OCH₃) are unreactive.',
    verdict:
      'PhMgBr adds selectively to the electrophilic —C≡N carbon to form a phenyl ketone after acid hydrolysis, while the chiral —CH(CH₃)OCH₃ side chain remains completely unchanged.',
    solutionSteps: [
      'C₆H₅MgBr (1.0 equiv) adds nucleophilically to the triple bond of Ar—C≡N to yield the imine magnesium salt Ar—C(C₆H₅)=NMgBr.',
      'Aqueous acid hydrolysis (H₃O⁺) converts the imine into the corresponding diaryl ketone Ar—C(=O)—C₆H₅.',
      'The alkyl ether linkage (—CH(OCH₃)CH₃) does not react with PhMgBr and stays intact with its stereochemistry preserved.',
    ],
    trapNote:
      'Grignard reagents convert nitriles to ketones (with 1 equiv + H₃O⁺), never to primary amines (—CH₂NH₂ requires LiAlH₄ or H₂ reduction).',
  },
];
