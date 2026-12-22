import type { McqQuestion } from './mcqQuestionsData';

/**
 * Unit 9 — Chapter Synthesis Checkpoints 4–5 (23 Exam-Style Problems):
 *   CP4: Diol Cleavage (HIO₄ / Pb(OAc)₄), Phenol Reactions, Acidity & Synthesis (12 problems)
 *   CP5: Complete Chapter Mastery — Victor Meyer, Zn Dust, Spiro-Epoxides, Matrix & A/R (11 problems)
 */
export const UNIT9_CP4_TO_CP5_QUESTIONS: readonly McqQuestion[] = [
  /* ==================== CHECKPOINT 4: DIOL CLEAVAGE & PHENOLS (12) ==================== */
  {
    id: 'cp4-q1-hio4-glycol-moles',
    pdfNumber: 'CP4-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Malaprade HIO₄ Stoichiometry on Polyols (Glycerol vs. Erythritol)',
    prompt:
      'When 1 mole of glycerol (HOCH₂—CH(OH)—CH₂OH) reacts completely with excess aqueous periodic acid (HIO₄), how many moles of HIO₄ are consumed, and what are the carbon oxidation products?',
    promptVisualKey: 'u94-q1-prompt',
    solutionVisualKey: 'u94-q1-sol',
    options: [
      {
        letter: 'A',
        label: '2 mol HIO₄ consumed → 2 mol HCHO + 1 mol HCOOH',
        visualKey: 'u94-q1-opt-a',
      },
      {
        letter: 'B',
        label: '3 mol HIO₄ consumed → 3 mol HCHO + 1 mol CO₂',
        visualKey: 'u94-q1-opt-b',
      },
      {
        letter: 'C',
        label: '1 mol HIO₄ consumed → 1 mol HCHO + 1 mol HOCH₂CHO',
        visualKey: 'u94-q1-opt-c',
      },
      {
        letter: 'D',
        label: '2 mol HIO₄ consumed → 2 mol HCOOH + 1 mol HCHO',
        visualKey: 'u94-q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the adjacent C—C bonds between vicinal —OH carbons: each broken C—C bond uses 1 HIO₄ and adds one —OH to each severed carbon!',
    verdict:
      'Glycerol has two adjacent vicinal C—C bonds (C1—C2 and C2—C3), so it consumes 2 mol HIO₄: the two terminal —CH₂OH carbons become 2 HCHO, and the twice-cleaved middle —CH(OH)— becomes 1 HCOOH.',
    solutionSteps: [
      'Vicinal bond count rule: a continuous chain of n carbons bearing adjacent —OH groups has (n − 1) cleavable C—C bonds and consumes (n − 1) equivalents of HIO₄. Here n = 3 → 2 mol HIO₄.',
      'Terminal —CH₂OH breaks once (gaining 1 O/OH equivalents → CH₂(OH)₂ → HCHO formaldehyde), while middle —CH(OH)— breaks on BOTH sides → H—C(OH)₃ → HCOOH (formic acid).',
      'Check carbon balance: 2 HCHO (2 C) + 1 HCOOH (1 C) = 3 carbons total, matching glycerol.',
    ],
    trapNote:
      'Do not convert internal —CH(OH)— into CO₂: only α-keto acids or C=O flanked on both sides by C=O / OH that hit +4 oxidation state (like —CO— in triketones) give CO₂ with HIO₄.',
  },
  {
    id: 'cp4-q2-hio4-cis-vs-trans-diol',
    pdfNumber: 'CP4-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Cyclic Periodate Ester Geometry: cis vs. Locked trans Diols',
    prompt:
      'Compare the rates of HIO₄ cleavage across cis-cyclopentane-1,2-diol, trans-cyclopentane-1,2-diol, and conformationally locked trans-decalin-9,10-diol.',
    promptVisualKey: 'u94-q2-prompt',
    solutionVisualKey: 'u94-q2-sol',
    options: [
      {
        letter: 'A',
        label: 'cis-1,2-diol cleaves rapidly via a 5-membered cyclic periodate; locked trans-diol is inert',
        visualKey: 'u94-q2-opt-a',
      },
      {
        letter: 'B',
        label: 'trans-1,2-diol cleaves faster because steric repulsion helps break the C—C bond',
        visualKey: 'u94-q2-opt-b',
      },
      {
        letter: 'C',
        label: 'Both cis and locked trans-decalin-9,10-diol cleave at identical speeds via an open Sₙ1 cation',
        visualKey: 'u94-q2-opt-c',
      },
      {
        letter: 'D',
        label: 'Only 1,3-diols form cyclic periodate esters with HIO₄',
        visualKey: 'u94-q2-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Periodic acid must bridge BOTH oxygens simultaneously into a 5-membered cyclic periodate diester before C—C bond cleavage can happen.',
    verdict:
      'HIO₄ cleavage requires a 5-membered cyclic periodate diester intermediate: syn/cis vicinal diols bridge cleanly and cleave rapidly, whereas locked trans/anti-periplanar diols cannot close the 5-ring and resist cleavage.',
    solutionSteps: [
      'Mechanism of Malaprade cleavage: HIO₄ condenses with both adjacent —OH groups to form a 5-membered cyclic periodate ester, which undergoes concerted [2+2+2] fragmentation.',
      'In cis-cyclopentane-1,2-diol, both —OH groups sit on the same face (small dihedral angle), allowing rapid cyclic ester formation → pentanedial (OHC—(CH₂)₃—CHO).',
      'In rigid trans-cyclopentane-1,2-diol or diaxial/anti-locked trans-decalin-9,10-diol, the two oxygens are held too far apart on opposite faces to bridge a single iodine atom — so cleavage is extremely slow or zero.',
    ],
    trapNote:
      'Contrast with Pb(OAc)₄: Pb(OAc)₄ can slowly oxidize flexible trans-1,2-diols by a non-cyclic stepwise pathway, whereas aqueous HIO₄ strongly prefers syn/cis coplanar diols.',
  },
  {
    id: 'cp4-q3-hio4-alpha-hydroxy-carbonyl',
    pdfNumber: 'CP4-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Which Functional Pair Resists Periodic Acid (HIO₄) Cleavage?',
    prompt:
      'Which of the following four substrates gives NO C—C bond cleavage when treated with periodic acid (HIO₄) or lead tetraacetate (Pb(OAc)₄)?',
    promptVisualKey: 'u94-q3-prompt',
    solutionVisualKey: 'u94-q3-sol',
    options: [
      {
        letter: 'A',
        label: 'Propane-1,3-diol  (HOCH₂—CH₂—CH₂OH)',
        visualKey: 'u94-q3-opt-a',
      },
      {
        letter: 'B',
        label: '3-Hydroxybutan-2-one  (α-hydroxyketone)',
        visualKey: 'u94-q3-opt-b',
      },
      {
        letter: 'C',
        label: 'Butane-2,3-dione  (α-diketone)',
        visualKey: 'u94-q3-opt-c',
      },
      {
        letter: 'D',
        label: '2-Aminopropan-1-ol  (vicinal amino alcohol)',
        visualKey: 'u94-q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'HIO₄ strictly cleaves 1,2-difunctional molecules (—OH, C=O, or —NH₂ on ADJACENT C1–C2 carbons) — a —CH₂— spacer breaks the circuit!',
    verdict:
      'Propane-1,3-diol has a methylene spacer separating its two —OH groups, so it cannot form the 5-membered cyclic periodate intermediate and resists HIO₄ cleavage.',
    solutionSteps: [
      'Valid 1,2-HIO₄ substrates require two oxygen/nitrogen groups (—OH, C=O, or —NH₂/—NHR) on ADJACENT carbons: 1,2-diols, α-hydroxyaldehydes/ketones, α-diketones (via hydrate), and 1,2-amino alcohols all cleave cleanly.',
      'Propane-1,3-diol places C2 (—CH₂—) between the two —OH groups (1,3-relationship) — no vicinal bond exists to cleave.',
      'Double check 3-hydroxybutan-2-one: cleaves to CH₃COOH + CH₃CHO! Butane-2,3-dione gives 2 CH₃COOH!',
    ],
    trapNote:
      'Ethers and tert-butyl esters next to —OH (such as 2-methoxyethanol) also FAIL to cleave with HIO₄ because —OR cannot form the covalent O—I(=O)₃ periodate ester.',
  },
  {
    id: 'cp4-q4-phenol-br2-h2o-vs-cs2',
    pdfNumber: 'CP4-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Solvent Control in Phenol Bromination: Br₂/H₂O vs. Br₂/CS₂',
    prompt:
      'Predict the major products when phenol reacts separately with (I) excess bromine water (Br₂ / H₂O) and (II) Br₂ in CS₂ at 273 K.',
    promptVisualKey: 'u94-q4-prompt',
    solutionVisualKey: 'u94-q4-sol',
    options: [
      {
        letter: 'A',
        label: '(I) 2,4,6-Tribromophenol (white ppt)  ·  (II) p-Bromophenol (major)',
        visualKey: 'u94-q4-opt-a',
      },
      {
        letter: 'B',
        label: '(I) p-Bromophenol  ·  (II) 2,4,6-Tribromophenol',
        visualKey: 'u94-q4-opt-b',
      },
      {
        letter: 'C',
        label: '(I) m-Bromophenol  ·  (II) o-Bromophenol exclusively',
        visualKey: 'u94-q4-opt-c',
      },
      {
        letter: 'D',
        label: '(I) 2,4,6-Tribromophenol  ·  (II) No reaction without AlCl₃ / FeBr₃',
        visualKey: 'u94-q4-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'In water, phenol ionizes partially to phenoxide (ArO⁻), which super-activates ALL three ortho/para sites; nonpolar CS₂ keeps phenol un-ionized so it stops at mono-bromination.',
    verdict:
      'Aqueous Br₂ ionizes phenol into hyper-reactive ArO⁻ to precipitate white 2,4,6-tribromophenol immediately, whereas low-polarity Br₂/CS₂ at 273 K stops at mono-bromination (para-bromophenol major).',
    solutionSteps: [
      'In polar protic H₂O (high dielectric constant), PhOH ⇌ PhO⁻ + H₃O⁺ produces phenoxide anion, whose intense +M donation drives immediate trisubstitution at C2, C4, and C6 → 2,4,6-tribromophenol (white solid).',
      'In nonpolar CS₂ (or CHCl₃ / CCl₄ at 273 K), ionization is suppressed and Br₂ polarizes gently without needing a Lewis acid catalyst, yielding predominantly para-bromophenol (>80%) with minor ortho.',
      'Even salicylic acid or sulfanilic acid undergoes ipso-decarboxylation/desulfonation with Br₂/H₂O to give the same 2,4,6-tribromophenol white precipitate!',
    ],
    trapNote:
      'Remember that neither reaction needs FeBr₃ — the phenolic —OH group alone makes the aromatic ring reactive enough to polarize Br₂.',
  },
  {
    id: 'cp4-q5-phenol-nitration-dil-vs-conc',
    pdfNumber: 'CP4-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Phenol Nitration: Steam-Volatile Dilute Isomer vs. Picric Acid',
    prompt:
      'Phenol reacts with dilute HNO₃ (298 K) to form a mixture of A (steam-volatile) and B (higher boiling). Treating phenol with conc. HNO₃ / H₂SO₄ directly oxidizes much of the ring—what superior two-step route yields pure picric acid (C)?',
    promptVisualKey: 'u94-q5-prompt',
    solutionVisualKey: 'u94-q5-sol',
    options: [
      {
        letter: 'A',
        label: 'A = o-Nitrophenol, B = p-Nitrophenol; treat phenol first with conc. H₂SO₄ then conc. HNO₃ → Picric acid',
        visualKey: 'u94-q5-opt-a',
      },
      {
        letter: 'B',
        label: 'A = p-Nitrophenol, B = o-Nitrophenol; treat directly with NaNO₂ / HCl → Picric acid',
        visualKey: 'u94-q5-opt-b',
      },
      {
        letter: 'C',
        label: 'A = m-Nitrophenol, B = o-Nitrophenol; reduce with Zn dust then add conc. HNO₃',
        visualKey: 'u94-q5-opt-c',
      },
      {
        letter: 'D',
        label: 'A = o-Nitrophenol, B = Picric acid; steam-distill after adding NaHCO₃',
        visualKey: 'u94-q5-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Intramolecular H-bonding keeps o-nitrophenol monomeric and volatile in steam; to avoid destructive oxidation during trinitration, deactivate/protect the ring with —SO₃H groups first!',
    verdict:
      'Dilute HNO₃ separates cleanly by steam distillation into volatile o-nitrophenol (intramolecular H-bond) and non-volatile p-nitrophenol; high-yield picric acid is made via phenol-2,4-disulfonic acid followed by conc. HNO₃.',
    solutionSteps: [
      'Dilute HNO₃ (298 K): gives o-nitrophenol (steam-distills easily thanks to 6-membered intramolecular H-bonding) and p-nitrophenol (associated via intermolecular H-bonds, higher b.p.).',
      'Direct conc. HNO₃ oxidizes electron-rich phenol into tarry quinone/oxalic acid byproducts (low yield of picric acid).',
      'Industrial/textbook route: sulfonate phenol with conc. H₂SO₄ → phenol-2,4-disulfonic acid (deactivated against oxidation, blocks & activates positions) → conc. HNO₃ replaces both —SO₃H groups by ipso-nitration to give high-yield 2,4,6-trinitrophenol (Picric acid)!',
    ],
    trapNote:
      'Picric acid has ZERO —COOH groups yet is a strong enough acid (pKa ≈ 0.4) to liberate brisk CO₂↑ from aq. NaHCO₃!',
  },
  {
    id: 'cp4-q6-acidity-order-phenols-alcohols',
    pdfNumber: 'CP4-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Acidity Order Across Alcohols, Water, Phenols & NaHCO₃ Cutoff',
    prompt:
      'Arrange the following five compounds in strictly DECREASING order of acidic strength (most acidic → least acidic): (1) p-Nitrophenol, (2) Phenol, (3) Water, (4) Ethanol, (5) tert-Butanol.',
    promptVisualKey: 'u94-q6-prompt',
    solutionVisualKey: 'u94-q6-sol',
    options: [
      {
        letter: 'A',
        label: 'p-Nitrophenol  >  Phenol  >  Water  >  Ethanol  >  tert-Butanol',
        visualKey: 'u94-q6-opt-a',
      },
      {
        letter: 'B',
        label: 'p-Nitrophenol  >  Ethanol  >  Water  >  Phenol  >  tert-Butanol',
        visualKey: 'u94-q6-opt-b',
      },
      {
        letter: 'C',
        label: 'Phenol  >  p-Nitrophenol  >  Water  >  tert-Butanol  >  Ethanol',
        visualKey: 'u94-q6-opt-c',
      },
      {
        letter: 'D',
        label: 'p-Nitrophenol  >  Water  >  Phenol  >  Ethanol  >  tert-Butanol',
        visualKey: 'u94-q6-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Electron-withdrawing −M/—NO₂ stabilizes phenoxide most, resonance-stabilized phenoxide beats OH⁻, and OH⁻ beats every aliphatic alkoxide (except methanol in water) due to +I destabilization.',
    verdict:
      'Stronger conjugate-base stabilization sets acidity as p-nitrophenol (pKa 7.2) > phenol (pKa 10.0) > H₂O (pKa 15.7) > ethanol (pKa 16) > tert-butanol (pKa 18).',
    solutionSteps: [
      'p-Nitrophenol (pKa ≈ 7.2) carries a powerful −M and −I nitro group para to —O⁻, delocalizing negative charge directly onto the nitro oxygens.',
      'Unsubstituted phenol (pKa ≈ 10.0) is ~10⁶× more acidic than aliphatic alcohols because phenoxide delocalizes negative charge around the benzene ring (even though H₂O/ROH do not).',
      'Across H₂O vs. aliphatic alcohols, +I alkyl groups push electron density onto alkoxide O⁻ (RO⁻ is a stronger base than OH⁻), so H₂O > 1° EtOH > 3° t-BuOH! (Only CH₃OH marginally beats water in aqueous pKa 15.5 vs. 15.7.)',
    ],
    trapNote:
      'All five compounds shown react with Na metal (H₂↑), ONLY the phenols dissolve in aq. NaOH, and NONE of these five (not even p-nitrophenol, pKa 7.2 > H₂CO₃ 6.4) give CO₂ with NaHCO₃!',
  },
  {
    id: 'cp4-q7-kolbe-aspirin-wintergreen-salol',
    pdfNumber: 'CP4-7',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Salicylic Acid Derivatives: Aspirin vs. Oil of Wintergreen vs. Salol',
    prompt:
      'Salicylic acid is converted separately into Aspirin (X), Oil of Wintergreen (Y), and Salol (Z). Identify the correct reagents AND which derivative fizzes with NaHCO₃ but fails the neutral FeCl₃ violet test.',
    promptVisualKey: 'u94-q7-prompt',
    solutionVisualKey: 'u94-q7-sol',
    options: [
      {
        letter: 'A',
        label: 'X = Ac₂O/H⁺, Y = MeOH/H⁺, Z = PhOH/POCl₃; Aspirin (X) passes NaHCO₃ and fails FeCl₃',
        visualKey: 'u94-q7-opt-a',
      },
      {
        letter: 'B',
        label: 'X = MeOH/H⁺, Y = Ac₂O/H⁺, Z = PhOH/POCl₃; Oil of Wintergreen passes NaHCO₃ and fails FeCl₃',
        visualKey: 'u94-q7-opt-b',
      },
      {
        letter: 'C',
        label: 'X = Ac₂O/H⁺, Y = PhOH/POCl₃, Z = MeOH/H⁺; Salol passes NaHCO₃ and passes FeCl₃',
        visualKey: 'u94-q7-opt-c',
      },
      {
        letter: 'D',
        label: 'X = AcCl/AlCl₃, Y = MeOH/H⁺, Z = NaOH; Aspirin fails both NaHCO₃ and FeCl₃',
        visualKey: 'u94-q7-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check which hydroxyl group changes: Ac₂O masks phenolic —OH (leaving free —COOH), whereas MeOH or PhOH esterifies —COOH (leaving free phenolic —OH).',
    verdict:
      'Ac₂O/H⁺ acetylates —OH to Aspirin (+NaHCO₃, −FeCl₃), MeOH/H⁺ esterifies —COOH to Oil of Wintergreen (−NaHCO₃, +FeCl₃), and PhOH/POCl₃ builds Salol (phenyl salicylate).',
    solutionSteps: [
      'Aspirin (2-acetoxybenzoic acid) retains its free carboxylic acid (—COOH → brisk CO₂ with NaHCO₃) while its phenolic —OH becomes —OCOCH₃ (negative FeCl₃ test!).',
      'Oil of Wintergreen (methyl salicylate, MeOH/H⁺) and Salol (phenyl salicylate, PhOH/POCl₃) convert —COOH into esters (no NaHCO₃ fizz) while leaving phenolic —OH intact (bright violet FeCl₃ complex!).',
      'Purity check: an impure Aspirin sample containing unreacted salicylic acid turns violet with neutral FeCl₃!',
    ],
    trapNote:
      'Never use aq. NaOH to distinguish Aspirin by hydrolysis if warmed — hot NaOH saponifies the ester linkages back into salicylate.',
  },
  {
    id: 'cp4-q8-liebermann-nitroso-fecl3-tests',
    pdfNumber: 'CP4-8',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Liebermann Nitroso Test vs. Neutral FeCl₃ on Phenols',
    prompt:
      'When phenol is warmed with NaNO₂ and conc. H₂SO₄ (Liebermann nitroso reaction), a deep green/blue color develops that turns red upon dilution with water and returns to blue upon adding excess NaOH. Which structural feature is essential for this test?',
    promptVisualKey: 'u94-q8-prompt',
    solutionVisualKey: 'u94-q8-sol',
    options: [
      {
        letter: 'A',
        label: 'A phenolic —OH with a FREE para position (forms p-nitrosophenol → indophenol dye)',
        visualKey: 'u94-q8-opt-a',
      },
      {
        letter: 'B',
        label: 'A carboxylic acid group ortho to —OH (forms a six-membered salicylic chelate)',
        visualKey: 'u94-q8-opt-b',
      },
      {
        letter: 'C',
        label: 'Any 1° aliphatic alcohol capable of forming a red nitrolic acid salt',
        visualKey: 'u94-q8-opt-c',
      },
      {
        letter: 'D',
        label: 'Anisole (Ph—O—CH₃) with a blocked methoxy oxygen and no free —OH',
        visualKey: 'u94-q8-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'HONO generates electrophilic NO⁺ that attacks phenol at the para carbon first, then couples with a second phenol molecule to build an indophenol pH indicator!',
    verdict:
      'Liebermann nitroso test requires a phenol (or 2° amine) with an unsubstituted para site: para-nitrosation followed by condensation with a second phenol yields red indophenol in acid and blue indophenoxide ion in base.',
    solutionSteps: [
      'Step 1: NaNO₂ + conc. H₂SO₄ generates nitrosonium ion (NO⁺), which nitrosates phenol selectively at the para position to form p-nitrosophenol (tautomerizes with p-benzoquinone monoxime).',
      'Step 2: Condensation with a second phenol molecule in conc. H₂SO₄ builds the conjugated indophenol cation (deep blue/green).',
      'Step 3: Diluting with water gives neutral red indophenol; adding excess aq. NaOH deprotonates it to the intense blue indophenoxide anion! (p-Substituted phenols like p-cresol fail because the para position is blocked.)',
    ],
    trapNote:
      'Note the dual name: 2° amines (R₂NH) ALSO give yellow oily N-nitrosamines that yield the blue/green→red→blue Liebermann sequence with phenol + H₂SO₄.',
  },
  {
    id: 'cp4-q9-libh4-vs-nabh4-ester-acid',
    pdfNumber: 'CP4-9',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'LiBH₄ vs. NaBH₄ Chemoselectivity on Phenolic Ester-Acids',
    prompt:
      'Consider a benzene ring carrying phenolic —OH, methyl ester (—COOCH₃), and carboxylic acid (—COOH). Which reagent selectively reduces the —COOCH₃ ester to —CH₂OH while leaving BOTH —COOH and phenolic —OH intact?',
    promptVisualKey: 'u94-q9-prompt',
    solutionVisualKey: 'u94-q9-sol',
    options: [
      {
        letter: 'A',
        label: 'LiBH₄ / THF  (stronger Li⁺ Lewis acidity activates the ester —COOCH₃ cleanly)',
        visualKey: 'u94-q9-opt-a',
      },
      {
        letter: 'B',
        label: 'B₂H₆ / THF  (reduces —COOCH₃ faster than —COOH)',
        visualKey: 'u94-q9-opt-b',
      },
      {
        letter: 'C',
        label: 'Excess LiAlH₄ / Et₂O  (spares —COOH cleanly)',
        visualKey: 'u94-q9-opt-c',
      },
      {
        letter: 'D',
        label: 'NaBH₄ / EtOH at 25 °C  (rapidly reduces esters to alcohols)',
        visualKey: 'u94-q9-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall the contrasting selective pair: B₂H₆ reduces —COOH over —COOR, whereas swapping Na⁺ for Lewis-acidic Li⁺ in LiBH₄ activates —COOR without reducing —COOH!',
    verdict:
      'LiBH₄ selectively reduces esters (—COOCH₃ → —CH₂OH) while sparing carboxylic acids and phenols, because harder Li⁺ coordinates and activates the ester carbonyl far better than Na⁺.',
    solutionSteps: [
      'Standard NaBH₄ reduces aldehydes, ketones, and acid chlorides—NOT esters or carboxylic acids.',
      'Replacing Na⁺ with strongly Lewis-acidic Li⁺ (LiBH₄) boosts hydride reactivity enough to reduce esters and lactones to alcohols cleanly while still sparing —COOH and phenolic —OH.',
      'Compare with the mirror-image reagent B₂H₆/THF (which reduces electron-rich —COOH rapidly while sparing —COOR) and LiAlH₄ (which reduces BOTH —COOH and —COOR).',
    ],
    trapNote:
      'Do not confuse the pair: to keep —COOH untouched and reduce ester → use LiBH₄; to keep ester untouched and reduce —COOH → use B₂H₆/THF!',
  },
  {
    id: 'cp4-q10-phenol-azo-coupling-ph',
    pdfNumber: 'CP4-10',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Optimal pH for Phenol Coupling with Benzenediazonium Chloride',
    prompt:
      'Phenol couples with benzenediazonium chloride (Ph—N₂⁺Cl⁻) at 273–278 K to form an orange-red para-hydroxyazobenzene dye. Why MUST this reaction be buffered mildly alkaline (pH 9–10) rather than strongly acidic or strongly basic?',
    promptVisualKey: 'u94-q10-prompt',
    solutionVisualKey: 'u94-q10-sol',
    options: [
      {
        letter: 'A',
        label: 'At pH 9–10 phenol forms reactive PhO⁻ without converting PhN₂⁺ into inactive PhN=N—OH / diazotate',
        visualKey: 'u94-q10-opt-a',
      },
      {
        letter: 'B',
        label: 'At pH 9–10 PhN₂⁺ decomposes cleanly into phenyl cation (Ph⁺) for Sₙ1 coupling',
        visualKey: 'u94-q10-opt-b',
      },
      {
        letter: 'C',
        label: 'Acidic pH 1–2 turns phenol into phenoxide and precipitates azo dye fastest',
        visualKey: 'u94-q10-opt-c',
      },
      {
        letter: 'D',
        label: 'Aniline couples identically at pH 9–10, whereas phenol requires pH 4–5',
        visualKey: 'u94-q10-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'PhN₂⁺ is a weak electrophile that needs reactive phenoxide (ArO⁻, favored at higher pH), yet too much OH⁻ destroys PhN₂⁺ by turning it into diazohydroxide / diazotate!',
    verdict:
      'Phenol coupling requires mildly basic pH 9–10 to generate nucleophilic phenoxide ion (PhO⁻) while preventing excess OH⁻ from converting electrophilic PhN₂⁺ into unreactive diazotate.',
    solutionSteps: [
      'Weak electrophile Ph—N≡N⁺ cannot attack neutral phenol fast enough in acidic medium (pH < 5).',
      'Mildly alkaline pH 9–10 shifts PhOH (pKa 10) into nucleophilic PhO⁻ (strong +M activator), driving rapid para electrophilic substitution → p-hydroxyazobenzene (orange dye).',
      'Excess NaOH (pH > 12) kills the electrophile via PhN₂⁺ + 2 OH⁻ → Ph—N=N—O⁻ (unreactive diazotate)! Contrast with aniline coupling, which runs mildly ACIDIC (pH 4–5) so PhNH₂ stays free without protonating completely to PhNH₃⁺.',
    ],
    trapNote:
      'Keep the two optimal pH zones memorized side-by-side: Phenol + ArN₂⁺ = pH 9–10 (mildly basic); Aniline + ArN₂⁺ = pH 4–5 (mildly acidic).',
  },
  {
    id: 'cp4-q11-phenol-phthalic-anhydride-dye',
    pdfNumber: 'CP4-11',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Phenol + Phthalic Anhydride Condensation → Phenolphthalein',
    prompt:
      'Heating 2 equivalents of phenol with 1 equivalent of phthalic anhydride in the presence of conc. H₂SO₄ produces indicator X. Identify X and its color behavior in acidic vs. alkaline solution.',
    promptVisualKey: 'u94-q11-prompt',
    solutionVisualKey: 'u94-q11-sol',
    options: [
      {
        letter: 'A',
        label: 'Phenolphthalein — colorless lactone in acid (pH < 8.2), pink quinonoid dianion in base (pH 8.3–10)',
        visualKey: 'u94-q11-opt-a',
      },
      {
        letter: 'B',
        label: 'Fluorescein — yellow in acid and colorless in aqueous NaOH',
        visualKey: 'u94-q11-opt-b',
      },
      {
        letter: 'C',
        label: 'Bakelite — cross-linked thermosetting polymer from para condensation',
        visualKey: 'u94-q11-opt-c',
      },
      {
        letter: 'D',
        label: 'Phenyl salicylate (Salol) — violet with neutral FeCl₃ in both acid and base',
        visualKey: 'u94-q11-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Two phenol rings attach at their para carbons to one carbonyl of phthalic anhydride via electrophilic condensation (−H₂O) to build the classic acid–base titration indicator!',
    verdict:
      'Phenol (2 eq) + phthalic anhydride / conc. H₂SO₄ (−H₂O) condenses at the para positions of both phenols to form phenolphthalein, which opens from a colorless lactone into a pink conjugated quinonoid dianion in base.',
    solutionSteps: [
      'Friedel–Crafts-type acid-catalyzed condensation: conc. H₂SO₄ activates one C=O of phthalic anhydride, and two phenol molecules attack para to —OH with elimination of H₂O.',
      'The isolated product is neutral Phenolphthalein (colorless spirolactone ring at low/neutral pH).',
      'Above pH 8.3 (OH⁻), the lactone ring opens and two protons are removed to create an extended planar quinonoid dianion that absorbs green light and glows bright pink! (By contrast, Resorcinol + phthalic anhydride gives green-fluorescent Fluorescein; Phenol + HCHO gives Bakelite.)',
    ],
    trapNote:
      'Wait on strong base trap: in VERY concentrated NaOH (pH > 13), OH⁻ attacks the central carbon of phenolphthalein and slowly turns the pink solution back to colorless!',
  },
  {
    id: 'cp4-q12-10-part-phenol-synthesis-table',
    pdfNumber: 'CP4-12',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: '10-Reaction Phenol Map: Industrial Routes & Ring Substitutions',
    prompt:
      'Which combination pairs EVERY industrial phenol synthesis and key electrophilic product accurately in the 10-part Phenol Summary Table?',
    promptVisualKey: 'u94-q12-prompt',
    solutionVisualKey: 'u94-q12-sol',
    options: [
      {
        letter: 'A',
        label: 'Dow: PhCl + NaOH (623 K, 300 atm) → PhOH; PhOH + Br₂/H₂O → 2,4,6-Tribromophenol; PhOH + conc. HNO₃/H₂SO₄ → Picric acid',
        visualKey: 'u94-q12-opt-a',
      },
      {
        letter: 'B',
        label: 'Dow: PhCl + H₂O (298 K) → PhOH; PhOH + Br₂/CS₂ → 2,4,6-Tribromophenol; PhOH + dil. HNO₃ → Picric acid',
        visualKey: 'u94-q12-opt-b',
      },
      {
        letter: 'C',
        label: 'Cumene + O₂ / H₃O⁺ → PhOH + CH₃CHO; PhOH + NaHCO₃ → CO₂↑; PhONa + CO₂ → para-COOH major',
        visualKey: 'u94-q12-opt-c',
      },
      {
        letter: 'D',
        label: 'PhN₂⁺Cl⁻ + warm H₂O → PhNH₂; PhOH + CHCl₃/NaOH → Salicylic acid; PhOH + CCl₄/NaOH → Salicylaldehyde',
        visualKey: 'u94-q12-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check all 3 segments: Dow process harsh T/P (623 K, 300 atm), aqueous Br₂ trisubstitution, and conc. nitration vs. dil. mono-nitration.',
    verdict:
      'Dow’s process hydrolyzes chlorobenzene at 623 K / 300 atm (via benzyne/elimination–addition) to phenoxide → phenol; Br₂/H₂O precipitates 2,4,6-tribromophenol, and full nitration gives picric acid.',
    solutionSteps: [
      '4 classic ways to make Phenol: (1) Dow: PhCl + NaOH (623 K, 300 atm), then H⁺; (2) Oleum + PhH → PhSO₃H → molten NaOH, then H⁺; (3) Diazonium salt PhN₂⁺Cl⁻ + warm H₂O (283–298 K); (4) Cumene + O₂ → hydroperoxide → H₃O⁺ (gives PhOH + acetone).',
      'Core Phenol reactions: Br₂/H₂O → 2,4,6-tribromophenol (vs. Br₂/CS₂ → p-bromophenol); dil. HNO₃ → o/p-nitrophenol (vs. H₂SO₄ then conc. HNO₃ → picric acid).',
      'Named ortho-additions: RT (CHCl₃/NaOH → o-CHO; CCl₄/NaOH → o-COOH), Kolbe (PhONa + CO₂ → o-COOH; PhOK → p-COOH), and coupling at pH 9–10.',
    ],
    trapNote:
      'Remember that Cumene gives Acetone (CH₃COCH₃) as coproduct (not acetaldehyde), and only CCl₄/NaOH gives salicylic acid while CHCl₃/NaOH gives salicylaldehyde.',
  },

  /* ==================== CHECKPOINT 5: COMPLETE CHAPTER MASTERY (11) ==================== */
  {
    id: 'cp5-q1-victor-meyer-rbc-test',
    pdfNumber: 'CP5-1',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Victor Meyer Test ("RBC" Sequence) for 1°, 2° & 3° Alcohols',
    prompt:
      'An unknown alcohol X (C₄H₁₀O) is treated sequentially with (1) Red P + I₂, (2) AgNO₂, (3) HNO₂, and (4) aqueous KOH. The final solution turns blood-RED for isomer X, BLUE for isomer Y, and stays COLORLESS for isomer Z. Identify X, Y, and Z.',
    promptVisualKey: 'u95-q1-prompt',
    solutionVisualKey: 'u95-q1-sol',
    options: [
      {
        letter: 'A',
        label: 'X (Red) = 1° alcohol (butan-1-ol)  ·  Y (Blue) = 2° (butan-2-ol)  ·  Z (Colorless) = 3° (tert-butanol)',
        visualKey: 'u95-q1-opt-a',
      },
      {
        letter: 'B',
        label: 'X (Red) = 3° (tert-butanol)  ·  Y (Blue) = 2° (butan-2-ol)  ·  Z (Colorless) = 1° (butan-1-ol)',
        visualKey: 'u95-q1-opt-b',
      },
      {
        letter: 'C',
        label: 'X (Red) = 2° (butan-2-ol)  ·  Y (Blue) = 1° (butan-1-ol)  ·  Z (Colorless) = 3° (tert-butanol)',
        visualKey: 'u95-q1-opt-c',
      },
      {
        letter: 'D',
        label: 'X (Red) = 1° alcohol  ·  Y (Blue) = 3° alcohol  ·  Z (Colorless) = 2° alcohol',
        visualKey: 'u95-q1-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Use the classic 1-2-3 → R-B-C ladder: 1° nitroalkane (2 α-H) reacts with HNO₂ to give blood-Red nitrolic acid; 2° (1 α-H) gives Blue pseudonitrole; 3° (0 α-H) gives Colorless!',
    verdict:
      'Victor Meyer’s test follows "1° Red, 2° Blue, 3° Colorless" (RBC): 1° forms a nitrolic acid salt (blood-red in KOH), 2° forms a blue pseudonitrole, and 3° has zero α-H on the —C—NO₂ carbon so HNO₂ cannot react.',
    solutionSteps: [
      'Step 1–2: R—OH + P/I₂ → R—I + AgNO₂ → R—NO₂ (major nitroalkane, preserving the carbon degree!).',
      'Step 3 (HNO₂): 1° R—CH₂—NO₂ has two α-H → nitrosation + tautomerization → R—C(=NOH)—NO₂ (nitrolic acid, dissolves in KOH as blood-RED salt!).',
      '2° R₂CH—NO₂ has one α-H → R₂C(NO)(NO₂) (pseudonitrole, BLUE in KOH/CHCl₃); 3° R₃C—NO₂ has ZERO α-H → NO reaction with HNO₂ (COLORLESS).',
    ],
    trapNote:
      'Watch step 2 reagent carefully: AgNO₂ gives R—NO₂ (nitroalkane via soft Ag⁺–O coordination so N attacks), whereas KNO₂ / NaNO₂ gives mostly R—O—N=O (alkyl nitrite)!',
  },
  {
    id: 'cp5-q2-phenol-zn-dust-deoxygenation',
    pdfNumber: 'CP5-2',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Phenol & Substituted Phenols + Zinc Dust Distillation',
    prompt:
      'Distilling phenolic substrates with Zn dust strips away the phenolic —OH group completely. Predict the organic products formed from (I) Salicylaldehyde + Zn dust, Δ and (II) p-Cresol + Zn dust, Δ.',
    promptVisualKey: 'u95-q2-prompt',
    solutionVisualKey: 'u95-q2-sol',
    options: [
      {
        letter: 'A',
        label: '(I) Benzaldehyde (Ph—CHO)  ·  (II) Toluene (Ph—CH₃) + ZnO',
        visualKey: 'u95-q2-opt-a',
      },
      {
        letter: 'B',
        label: '(I) Toluene (reduces both —OH and —CHO)  ·  (II) Benzene (removes —CH₃ too)',
        visualKey: 'u95-q2-opt-b',
      },
      {
        letter: 'C',
        label: '(I) Salicylic acid  ·  (II) p-Benzoquinone',
        visualKey: 'u95-q2-opt-c',
      },
      {
        letter: 'D',
        label: '(I) No reaction (aryl C—O cannot break)  ·  (II) Ph—O—Zn—OH',
        visualKey: 'u95-q2-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Hot Zn dust specifically reduces phenolic —OH to Ar—H (+ ZnO) without removing alkyl chains (—CH₃) or ordinary carbonyls like —CHO!',
    verdict:
      'Heating phenols with Zn dust replaces only the phenolic —OH with —H (eliminating ZnO), turning salicylaldehyde into benzaldehyde and p-cresol into toluene.',
    solutionSteps: [
      'Whereas conc. HI cannot break the strong sp² aryl C—OH bond, heating with metallic Zinc dust reduces Ph—OH → Ph—H + ZnO cleanly.',
      'Crucial selectivity: Zn dust removes the phenolic —OH oxygen while leaving other carbon substituents intact: Phenol → Benzene; o/m/p-Cresol → Toluene; α/β-Naphthol → Naphthalene; Salicylaldehyde → Benzaldehyde; Salicylic acid → Benzoic acid!',
    ],
    trapNote:
      'Distinguish Zn dust (removes ONLY phenolic —OH → H) from Red P / HI (strips carbonyl C=O / aliphatic —OH / —COOH to alkanes) and soda-lime NaOH/CaO (decarboxylates —COOH completely as CO₂!).',
  },
  {
    id: 'cp5-q3-spiro-epoxide-acid-rearrangement',
    pdfNumber: 'CP5-3',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Meinwald Spiro-Epoxide Rearrangement (1-Oxaspiro[2.4]heptane)',
    prompt:
      '1-Oxaspiro[2.4]heptane (spiro-epoxide fused onto a cyclopentane ring) is treated with catalytic BF₃·OEt₂ (or H⁺ / Δ). Predict the major rearranged carbonyl product.',
    promptVisualKey: 'u95-q3-prompt',
    solutionVisualKey: 'u95-q3-sol',
    options: [
      {
        letter: 'A',
        label: 'Cyclopentanecarbaldehyde  (C1—O breaks to 3° spiro C1⁺, followed by 1,2-hydride shift)',
        visualKey: 'u95-q3-opt-a',
      },
      {
        letter: 'B',
        label: 'Cyclohexanone  (unhindered CH₂—O breaks to 1° CH₂⁺ followed by ring shift)',
        visualKey: 'u95-q3-opt-b',
      },
      {
        letter: 'C',
        label: '1-Methylcyclopentan-1-ol  (epoxide reduces without rearrangement)',
        visualKey: 'u95-q3-opt-c',
      },
      {
        letter: 'D',
        label: 'Cyclopentane-1,2-diol  (BF₃ adds H₂O across the epoxide)',
        visualKey: 'u95-q3-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1 opens whichever C—O bond builds the MORE stable carbocation (3° spiro C1⁺ vs. 1° CH₂⁺); Step 2 uses the highest migratory aptitude group on the —CH₂O⁻ carbon!',
    verdict:
      'In 1-oxaspiro[2.4]heptane + BF₃·OEt₂, C1—O cleaves preferentially to generate the stabilized 3° spiro carbocation, and a rapid 1,2-hydride shift from the adjacent —CH₂—OBF₃⁻ carbon yields cyclopentanecarbaldehyde.',
    solutionSteps: [
      'Meinwald epoxide rearrangement Step 1: BF₃ coordinates oxygen and cleaves the 3° spiro C1—O bond (far lower barrier than forming a primary CH₂⁺ carbocation!).',
      'This produces zwitterionic intermediate [cyclopentyl-C⁺—CH₂—O⁻BF₃].',
      'Step 2: Because the adjacent carbon carries two H atoms, a fast 1,2-hydride shift onto C1⁺ locks in the carbonyl C=O → cyclopentanecarbaldehyde (with minor ring contraction only in strained cyclobutyl systems).',
    ],
    trapNote:
      'Do not confuse Meinwald Lewis-acid rearrangement (C1—O breaks first to 3° C1⁺ → H⁻ shifts → aldehyde) with basic/halide semipinacol ring expansion (where Hal⁻ first opens CH₂—O via Sₙ2!).',
  },
  {
    id: 'cp5-q4-matrix-match-alcohol-tests',
    pdfNumber: 'CP5-4',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Matrix Match: Matching Four Diagnostic Reagents to Alcohol Substrates',
    prompt:
      'Match List-I (Substrates) to List-II (Positive Diagnostic Signature): (P) Butan-2-ol, (Q) tert-Butyl alcohol, (R) Benzyl alcohol, (S) Ethanol. Select the 100% accurate full 4-way match.',
    promptVisualKey: 'u95-q4-prompt',
    solutionVisualKey: 'u95-q4-sol',
    options: [
      {
        letter: 'A',
        label: 'P → Blue Victor Meyer + Iodoform (+); Q → Hot Cu alkene + Instant Lucas; R → Instant Lucas + MnO₂ → PhCHO; S → Red Victor Meyer + Iodoform (+)',
        visualKey: 'u95-q4-opt-a',
      },
      {
        letter: 'B',
        label: 'P → Red Victor Meyer + Iodoform (−); Q → Instant Lucas + Iodoform (+); R → Clear Lucas at 25 °C; S → Blue Victor Meyer',
        visualKey: 'u95-q4-opt-b',
      },
      {
        letter: 'C',
        label: 'P → Blue Victor Meyer + Iodoform (−); Q → Hot Cu ketone; R → Instant Lucas + MnO₂ inert; S → Colorless Victor Meyer',
        visualKey: 'u95-q4-opt-c',
      },
      {
        letter: 'D',
        label: 'P → Immediate Lucas (< 2 s); Q → Blue Victor Meyer; R → Red Victor Meyer + Iodoform (+); S → Clear Iodoform (−)',
        visualKey: 'u95-q4-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Check two classic traps inside this 4-way match: Ethanol is the ONLY 1° alcohol positive in Iodoform, and Benzyl alcohol (1° benzylic!) turns Lucas cloudy IMMEDIATELY.',
    verdict:
      'Every single cell matches cleanly: butan-2-ol (2° CH₃CH(OH)—) gives Blue VM & CHI₃↓; t-BuOH gives instant Lucas & Cu/573K alkene; PhCH₂OH gives instant Lucas & active MnO₂ → PhCHO; ethanol gives Red VM & CHI₃↓.',
    solutionSteps: [
      '(P) Butan-2-ol (CH₃CH(OH)CH₂CH₃): 2° alcohol (Blue Victor Meyer, 5–10 min Lucas) carrying a CH₃CH(OH)— unit (positive yellow CHI₃↓ Iodoform!).',
      '(Q) tert-Butyl alcohol: 3° alcohol → immediate Lucas cloudiness, colorless Victor Meyer, and dehydration (−H₂O) to isobutene over Hot Cu at 573 K.',
      '(R) Benzyl alcohol (PhCH₂OH): resonance-stabilized benzylic cation gives immediate Lucas turbidity AND active MnO₂ selectively oxidizes it to benzaldehyde.',
      '(S) Ethanol (CH₃CH₂OH): 1° alcohol (Red Victor Meyer) and the ONLY 1° alcohol that passes the Iodoform test (CHI₃↓).',
    ],
    trapNote:
      'In matrix matches, verify BOTH columns for every row — a single flipped Iodoform or Lucas cell invalidates the entire option.',
  },
  {
    id: 'cp5-q5-assertion-reason-ether-phenol',
    pdfNumber: 'CP5-5',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Assertion–Reason: Why Ph—O—C(CH₃)₃ + HI Gives Phenol + t-BuI',
    prompt:
      'Assertion (A): Cleavage of tert-butyl phenyl ether with 1 eq conc. HI yields phenol and tert-butyl iodide (not iodobenzene + tert-butanol). Reason (R): The aryl C(sp²)—O bond has partial double-bond character, and dissociation of the protonated ether cleanly forms a stable 3° carbocation.',
    promptVisualKey: 'u95-q5-prompt',
    solutionVisualKey: 'u95-q5-sol',
    options: [
      {
        letter: 'A',
        label: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
        visualKey: 'u95-q5-opt-a',
      },
      {
        letter: 'B',
        label: 'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
        visualKey: 'u95-q5-opt-b',
      },
      {
        letter: 'C',
        label: '(A) is true, but (R) is false',
        visualKey: 'u95-q5-opt-c',
      },
      {
        letter: 'D',
        label: '(A) is false, but (R) is true',
        visualKey: 'u95-q5-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Test both halves independently first (true or false?), then test whether the double-bond resonance + 3° cation stability directly cause I⁻ to bond to tert-butyl!',
    verdict:
      'Both Assertion and Reason are completely true, and Reason directly explains why cleavage proceeds via Sₙ1 on the 3° alkyl C—O bond while sparing the aryl sp² C—O bond.',
    solutionSteps: [
      'Check Assertion: Ph—O—C(CH₃)₃ + HI → Ph—OH + (CH₃)₃C—I cleanly via Sₙ1. The Assertion statement is TRUE.',
      'Check Reason: Oxygen lone-pair donation into the benzene π-system strengthens C(sp²)—O (partial double-bond character), while 3° (CH₃)₃C⁺ is stabilized by 9 hyperconjugative C—H bonds. The Reason statement is TRUE.',
      'Causality check: Because breaking Ph—O is energetically forbidden and breaking O—tBu generates a stable 3° carbocation trapped by I⁻, the Reason directly explains the Assertion.',
    ],
    trapNote:
      'Never pick "not the correct explanation" just because both statements look factual — insert "because" between the Assertion and Reason to verify direct mechanistic causation.',
  },
  {
    id: 'cp5-q6-assertion-reason-rt-pcresol',
    pdfNumber: 'CP5-6',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Assertion–Reason: Unhydrolyzed —CHCl₂ in p-Cresol Reimer–Tiemann',
    prompt:
      'Assertion (A): Treating p-cresol with CHCl₃ / aq. NaOH gives an isolable cyclohexadienone carrying an intact —CHCl₂ group alongside the normal ortho-aldehyde. Reason (R): C4 already carries a —CH₃ group and lacks a ring proton to eliminate for rearomatization and phenoxide-assisted Cl⁻ hydrolysis.',
    promptVisualKey: 'u95-q6-prompt',
    solutionVisualKey: 'u95-q6-sol',
    options: [
      {
        letter: 'A',
        label: 'Both (A) and (R) are true, and (R) is the correct explanation of (A)',
        visualKey: 'u95-q6-opt-a',
      },
      {
        letter: 'B',
        label: 'Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)',
        visualKey: 'u95-q6-opt-b',
      },
      {
        letter: 'C',
        label: '(A) is true, but (R) is false',
        visualKey: 'u95-q6-opt-c',
      },
      {
        letter: 'D',
        label: '(A) is false, but (R) is true',
        visualKey: 'u95-q6-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Recall why the ortho-C2 adduct turns into —CHO while the para-C4 adduct on p-cresol freezes at —CHCl₂!',
    verdict:
      'Both statements are true, and the absence of a C4—H proton in p-cresol directly explains both why the ring stays non-aromatic (dienone) and why —CHCl₂ cannot hydrolyze to —CHO.',
    solutionSteps: [
      'Check Assertion: p-Cresol + CHCl₃ / NaOH yields 2-hydroxy-5-methylbenzaldehyde (normal) + 4-methyl-4-(dichloromethyl)cyclohexa-2,5-dien-1-one (abnormal). TRUE.',
      'Check Reason: Without a C4—H atom, base cannot rearomatize the ring into a phenoxide; without an electron-rich phenoxide oxygen pushing out Cl⁻ (o/p-quinonemethide route), —CHCl₂ remains completely unhydrolyzed. TRUE and exact causal explanation!',
    ],
    trapNote:
      'In 2,6-dimethylphenol, para C4 DOES carry an H atom — so C4 rearomatizes and hydrolyzes all the way to the para-aldehyde.',
  },
  {
    id: 'cp5-q7-multistep-cumene-kolbe-aspirin',
    pdfNumber: 'CP5-7',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Four-Step Industrial Chain: Benzene → Cumene → Phenol → Aspirin',
    prompt:
      'Trace the 4-step synthesis starting from benzene: (1) Propene / H₃PO₄ → P; (2) O₂, Δ then H₃O⁺ → Q + acetone; (3) NaOH, CO₂ (400 K), then H₃O⁺ → R; (4) Ac₂O / H⁺ → S. Identify Q, R, and S along with S’s diagnostic test results.',
    promptVisualKey: 'u95-q7-prompt',
    solutionVisualKey: 'u95-q7-sol',
    options: [
      {
        letter: 'A',
        label: 'Q = Phenol, R = Salicylic acid, S = Aspirin  (NaHCO₃ positive, neutral FeCl₃ negative)',
        visualKey: 'u95-q7-opt-a',
      },
      {
        letter: 'B',
        label: 'Q = Benzoic acid, R = Phthalic acid, S = Salol  (NaHCO₃ negative, neutral FeCl₃ positive)',
        visualKey: 'u95-q7-opt-b',
      },
      {
        letter: 'C',
        label: 'Q = Phenol, R = p-Hydroxybenzoic acid, S = Oil of Wintergreen  (FeCl₃ positive)',
        visualKey: 'u95-q7-opt-c',
      },
      {
        letter: 'D',
        label: 'Q = Acetophenone, R = Salicylaldehyde, S = Aspirin  (NaHCO₃ negative)',
        visualKey: 'u95-q7-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Step 1–2 is the Cumene process; Step 3 with Na⁺ at 400 K is Kolbe–Schmitt ortho-carboxylation; Step 4 acetylates the phenolic —OH!',
    verdict:
      'Cumene process converts benzene into Phenol (Q), Kolbe–Schmitt with NaOH/CO₂ installs ortho —COOH to Salicylic acid (R), and Ac₂O/H⁺ acetylates —OH to Aspirin (S: +NaHCO₃, −FeCl₃).',
    solutionSteps: [
      'Step 1–2 (Cumene Process): Benzene + propene/H₃PO₄ → Cumene (P) → O₂/H₃O⁺ → Phenol (Q) + acetone.',
      'Step 3 (Kolbe–Schmitt): Phenol + NaOH + CO₂ (400 K, 4–7 atm) → H₃O⁺ → Salicylic acid (R, ortho isomer favored by Na⁺ chelation).',
      'Step 4 (O-Acetylation): Salicylic acid + Ac₂O / H⁺ → Aspirin (S, 2-acetoxybenzoic acid), which fizzes with NaHCO₃ (free —COOH) and stays colorless with neutral FeCl₃ (no free phenolic —OH).',
    ],
    trapNote:
      'Check the metal cation in Step 3: PhONa gives ortho-salicylic acid (→ Aspirin), whereas PhOK at 473 K would flip selectivity to the para isomer.',
  },
  {
    id: 'cp5-q8-multistep-haloform-lucas-reduction',
    pdfNumber: 'CP5-8',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: '5-Step Sequence: Acetophenone → HBO → Phenylacetaldehyde',
    prompt:
      'Acetophenone (Ph—CO—CH₃) goes through five steps: (1) NaBH₄/EtOH → A; (2) conc. H₂SO₄, Δ → B; (3) B₂H₆/THF then H₂O₂/OH⁻ → C; (4) PCC / CH₂Cl₂ → D; (5) Tollens’ reagent → E. Identify intermediates A, C, and D.',
    promptVisualKey: 'u95-q8-prompt',
    solutionVisualKey: 'u95-q8-sol',
    options: [
      {
        letter: 'A',
        label: 'A = 1-Phenylethanol (immediate Lucas!) · C = 2-Phenylethanol · D = PhCH₂CHO',
        visualKey: 'u95-q8-opt-a',
      },
      {
        letter: 'B',
        label: 'A = 2-Phenylethanol · C = 1-Phenylethanol · D = PhCOCH₃',
        visualKey: 'u95-q8-opt-b',
      },
      {
        letter: 'C',
        label: 'A = 1-Phenylethanol · C = 1-Phenylethanol · D = PhCOOH',
        visualKey: 'u95-q8-opt-c',
      },
      {
        letter: 'D',
        label: 'A = Ethylbenzene · C = Benzyl alcohol · D = Benzaldehyde',
        visualKey: 'u95-q8-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'After dehydrating 1-phenylethanol to styrene (PhCH=CH₂), HBO installs —OH at the LESS substituted terminal carbon (2-phenylethanol), and anhydrous PCC stops at the aldehyde!',
    verdict:
      'NaBH₄ gives benzylic 1-phenylethanol (compound A), acid dehydration yields styrene (compound B), anti-Markovnikov HBO installs —OH at C2 to give 2-phenylethanol (compound C), and anhydrous PCC stops cleanly at phenylacetaldehyde (compound D).',
    solutionSteps: [
      'Step 1: Ph—CO—CH₃ + NaBH₄ → Ph—CH(OH)—CH₃ (compound A: a 2° benzylic alcohol, so it clouds Lucas immediately AND passes Iodoform!).',
      'Step 2: Heating compound A with conc. H₂SO₄ eliminates H₂O → Ph—CH=CH₂ (Styrene, compound B).',
      'Step 3: HBO (B₂H₆ / H₂O₂, OH⁻) performs anti-Markovnikov hydration → Ph—CH₂—CH₂OH (2-phenylethanol, compound C).',
      'Step 4–5: Anhydrous PCC/CH₂Cl₂ stops oxidation of compound C cleanly at Ph—CH₂—CHO (compound D), which reduces Tollens’ reagent to a silver mirror (PhCH₂COO⁻, compound E)!',
    ],
    trapNote:
      'Notice the carbon-shift outcome: A had —OH at C1 (benzylic), whereas D/C moves —OH out to terminal C2 via dehydration + anti-Markovnikov HBO!',
  },
  {
    id: 'cp5-q9-diol-pinacol-hio4-comparison',
    pdfNumber: 'CP5-9',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Same Substrate, Opposite Cleavages: Pinacol with H⁺ vs. HIO₄',
    prompt:
      'Pinacol (2,3-dimethylbutane-2,3-diol) is split into two flasks: Flask 1 is heated with dil. H₂SO₄; Flask 2 is treated with aqueous HIO₄. Compare the carbon skeletons and products in both flasks.',
    promptVisualKey: 'u95-q9-prompt',
    solutionVisualKey: 'u95-q9-sol',
    options: [
      {
        letter: 'A',
        label: 'Flask 1 (H⁺): 6C rearranged Pinacolone (Me₃C—COMe)  ·  Flask 2 (HIO₄): 2 mol Acetone (3C + 3C)',
        visualKey: 'u95-q9-opt-a',
      },
      {
        letter: 'B',
        label: 'Flask 1 (H⁺): 2 mol Acetone  ·  Flask 2 (HIO₄): 6C Pinacolone',
        visualKey: 'u95-q9-opt-b',
      },
      {
        letter: 'C',
        label: 'Flask 1 (H⁺): 2,3-Dimethylbuta-1,3-diene exclusively  ·  Flask 2 (HIO₄): 2 mol Acetic acid',
        visualKey: 'u95-q9-opt-c',
      },
      {
        letter: 'D',
        label: 'Both flasks stop at 2,2,3,3-tetramethyloxirane without C—C change',
        visualKey: 'u95-q9-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Dilute H₂SO₄ dehydrates and shifts a methyl group WITHOUT breaking the C2—C3 bond (still 6 carbons!), whereas HIO₄ snips the central C2—C3 bond cleanly in half!',
    verdict:
      'Dilute H₂SO₄ drives Pinacol–Pinacolone rearrangement to 6-carbon t-butyl methyl ketone (3,3-dimethylbutan-2-one), whereas HIO₄ cleaves the vicinal C2—C3 bond cleanly into two 3-carbon acetone molecules.',
    solutionSteps: [
      'Flask 1 (H₂SO₄, Δ): Protonation and loss of H₂O leaves 3° carbocation Me₂C⁺—C(OH)Me₂; 1,2-methyl shift keeps all 6 carbons connected as pinacolone ((CH₃)₃C—CO—CH₃), which tests positive in Iodoform (CHI₃↓) and 2,4-DNP!',
      'Flask 2 (HIO₄): Cyclic periodate cleavage snaps the central C2—C3 bond between both tertiary —OH carbons, splitting the 6C diol into 2 equivalents of 3C acetone (CH₃COCH₃).',
    ],
    trapNote:
      'Notice both products (Pinacolone AND Acetone) give a yellow Iodoform precipitate (both carry CH₃—C=O—) — yet H⁺ keeps 6C intact while HIO₄ cuts it into two 3C ketones!',
  },
  {
    id: 'cp5-q10-chapter-5part-synthesis-table',
    pdfNumber: 'CP5-10',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: '5-Part Full Chapter Master Table: Alcohols, Phenols & Ethers',
    prompt:
      'Audit all 5 reagent columns across Ethanol (1° ROH), t-BuOH (3° ROH), Phenol (ArOH), and Anisole (PhOMe). Which row reports 100% accurate reactivity across every reagent?',
    promptVisualKey: 'u95-q10-prompt',
    solutionVisualKey: 'u95-q10-sol',
    options: [
      {
        letter: 'A',
        label: 'NaOH: Phenol (+) only · Hot Cu (573 K): EtOH→CHO, t-BuOH→Alkene · HI: Anisole→PhOH+MeI · PCC: EtOH→MeCHO, 3°/Phenol (−)',
        visualKey: 'u95-q10-opt-a',
      },
      {
        letter: 'B',
        label: 'NaOH: EtOH & Phenol (+) · Hot Cu (573 K): t-BuOH→No reaction · HI: Anisole→PhI+MeOH · PCC: Phenol→Cyclohexanone',
        visualKey: 'u95-q10-opt-b',
      },
      {
        letter: 'C',
        label: 'NaHCO₃: Phenol (+) · Hot Cu (573 K): EtOH→Ethene · HI: Anisole inert · PCC: 3° t-BuOH→Acetone',
        visualKey: 'u95-q10-opt-c',
      },
      {
        letter: 'D',
        label: 'FeCl₃: EtOH (+) · Zn dust: Anisole→Benzene · HIO₄: Ethanol→CO₂ · Na metal: Anisole→H₂↑',
        visualKey: 'u95-q10-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Eliminate every broken cell: alcohols do NOT dissolve in aq. NaOH, aryl C(sp²)—O NEVER breaks with HI, and PCC does not touch 3° alcohols or simple phenols.',
    verdict:
      'In the full chapter matrix: aq. NaOH deprotonates only Phenol; Hot Cu (573 K) dehydrogenates 1° EtOH to aldehyde while dehydrating 3° t-BuOH to alkene; HI turns anisole into PhOH + MeI; PCC oxidizes 1° EtOH to CH₃CHO while sparing 3° and phenol.',
    solutionSteps: [
      'Acid–base split: Na metal gives H₂↑ with EtOH, t-BuOH, and Phenol (zero reaction with Anisole); aq. NaOH dissolves ONLY Phenol; aq. NaHCO₃ dissolves NONE of these four.',
      'Oxidation & Cu: PCC oxidizes 1° EtOH → CH₃CHO (spares t-BuOH & PhOH); Hot Cu (573 K) gives CH₃CHO (1°), isobutene via −H₂O (3°), and leaves PhOH/anisole untouched.',
      'HI & Zn dust: Anhydrous HI cleaves PhOMe → PhOH + MeI (Sₙ2; PhOH stays intact); Zn dust reduces Phenol → Benzene + ZnO.',
    ],
    trapNote:
      'Keep aq. NaOH vs. Na metal sharp: alcohols (pKa ~16–18) react with Na metal to evolve H₂↑, yet are too weakly acidic to dissolve in aq. NaOH (where pKa 15.7 water wins back OH⁻)!',
  },
  {
    id: 'cp5-q11-capstone-stereochem-deoxygenation',
    pdfNumber: 'CP5-11',
    topic: 'ethers-pinacol-checkpoints',
    mode: 'single',
    title: 'Chapter Capstone: Stereochemical Tracking Through Oxidation & WKR',
    prompt:
      'Starting from optically pure (R)-3-methylpentan-1-ol: (1) PCC / CH₂Cl₂ → X; (2) CH₃MgBr then H₃O⁺ → Y; (3) Jones CrO₃ / H₂SO₄ → Z; (4) NH₂NH₂ / KOH, Δ → W. How many stereoisomers exist in Y, and what is the optical activity of W?',
    promptVisualKey: 'u95-q11-prompt',
    solutionVisualKey: 'u95-q11-sol',
    options: [
      {
        letter: 'A',
        label: 'Y = 2 chiral diastereomers (both retain 3R) · W = 3-methylhexane (CHIRAL & optically active!)',
        visualKey: 'u95-q11-opt-a',
      },
      {
        letter: 'B',
        label: 'Y = 1 single stereoisomer (racemic mixture) · W = optically inactive achiral alkane',
        visualKey: 'u95-q11-opt-b',
      },
      {
        letter: 'C',
        label: 'Y = 4 stereoisomers (total racemization at C3) · W = meso-3-methylhexane',
        visualKey: 'u95-q11-opt-c',
      },
      {
        letter: 'D',
        label: 'Y = 2 enantiomers · W = heptan-2-one',
        visualKey: 'u95-q11-opt-d',
      },
    ],
    correctLetters: ['A'],
    hint: 'Count the carbons flanking C3 in the final alkane W! Start with 3-methylpentane chain + 1 carbon from MeMgBr at C1 → C3 bears H, CH₃, C₂H₅ (ethyl) and C₃H₇ (n-propyl)!',
    verdict:
      'Because C3 retains its fixed (R) center while C1 converts to a new chiral alcohol, Y forms as a pair of diastereomers; after Jones oxidation + Wolff–Kishner reduction turns that side chain into n-propyl, C3 carries four distinct groups (H, —CH₃, —C₂H₅, and —C₃H₇) and W remains chiral and optically active.',
    solutionSteps: [
      'Step 1 (PCC): (R)-CH₃CH₂—*CH(CH₃)—CH₂—CH₂OH → (R)-3-methylpentanal (X, C3 stays 100% R because no bond to C3 breaks).',
      'Step 2 (CH₃MgBr): Attack on planar —CHO generates a new chiral alcohol center at C2 — giving TWO optically active diastereomers ((2R,4R)- and (2S,4R)-4-methylhexan-2-ol, Y).',
      'Step 3–4 (Jones → WKR): Jones oxidizes the 2° alcohol to chiral 4-methylhexan-2-one (Z), and Wolff–Kishner deoxygenates C2=O → CH₂, yielding (R)-3-methylhexane (W). Because C3 bears H, —CH₃, —C₂H₅, and —C₃H₇, optical activity survives cleanly.',
    ],
    trapNote:
      'Contrast carefully: had we started with (R)-3-methylbutan-1-ol + EtMgBr (yielding ethyl on both sides of C3), C3 would gain two identical ethyl chains and turn optically INACTIVE; here C1 grows into n-propyl (3C) vs. ethyl (2C), keeping C3 chiral!',
  },
];
