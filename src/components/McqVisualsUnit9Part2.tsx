import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
  type McqInkPalette,
} from './McqSvgPrimitives';

/**
 * Structure-first skeletal SVG renderer for Unit 9 Checkpoints 4 & 5:
 *   CP4 (u94-q1..q12): Malaprade HIO₄ / Pb(OAc)₄ diol cleavage, phenol bromination/nitration,
 *       acidity, Aspirin/Wintergreen/Salol, Liebermann, LiBH₄ vs B₂H₆, azo pH, phenolphthalein, 10-part map
 *   CP5 (u95-q1..q11): Victor Meyer RBC test, Zn dust, spiro-epoxide Meinwald shift, Matrix Match,
 *       Assertion–Reason, multistep chains, Pinacol vs HIO₄, 5-part master table, stereochem capstone
 */
export function renderVisualUnit9Part2(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const cInk = getMcqInk(true);

  const renderBadgeFormula = (
    topText: string,
    bottomText: string,
    topRole: keyof McqInkPalette = 'carbon',
    bottomRole: keyof McqInkPalette = 'muted'
  ) => (
    <svg viewBox="0 0 340 96" className="block w-full max-w-[340px] h-auto mx-auto select-none">
      <text
        x={170}
        y={40}
        textAnchor="middle"
        fill={ink[topRole]}
        fontSize={12}
        fontWeight={800}
        className="chem-text"
      >
        {topText}
      </text>
      <text
        x={170}
        y={66}
        textAnchor="middle"
        fill={ink[bottomRole]}
        fontSize={10.8}
        fontWeight={700}
        className="chem-text"
      >
        {bottomText}
      </text>
    </svg>
  );

  const renderReactionPrompt = (
    leftTitle: string,
    leftSub: string,
    arrowTop: string,
    arrowBot: string,
    rightText: string,
    leftRole: keyof McqInkPalette = 'carbon',
    rightRole: keyof McqInkPalette = 'nucleophile'
  ) => (
    <svg viewBox="0 0 640 132" className="block w-full max-w-[640px] h-auto mx-auto select-none">
      <McqSurfaceBg width={640} height={132} />
      <text x={170} y={58} textAnchor="middle" fill={ink[leftRole]} fontSize={13.5} fontWeight={800} className="chem-text">
        {leftTitle}
      </text>
      <text x={170} y={80} textAnchor="middle" fill={ink.muted} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
        {leftSub}
      </text>
      <McqArrow x1={326} x2={446} y={64} top={arrowTop} bottom={arrowBot} colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
      <text x={542} y={68} textAnchor="middle" fill={ink[rightRole]} fontSize={14} fontWeight={800} className="chem-text">
        {rightText}
      </text>
    </svg>
  );

  const renderTwoLineSolution = (
    line1: string,
    line2: string,
    role1: keyof McqInkPalette = 'nucleophile',
    role2: keyof McqInkPalette = 'oxygen'
  ) => (
    <svg viewBox="0 0 660 128" className="block w-full h-auto select-none">
      <McqSurfaceBg width={660} height={128} />
      <text x={330} y={48} textAnchor="middle" fill={cInk[role1]} fontSize={12} fontWeight={800} className="chem-text">
        {line1}
      </text>
      <text x={330} y={82} textAnchor="middle" fill={cInk[role2]} fontSize={11.5} fontWeight={800} className="chem-text">
        {line2}
      </text>
    </svg>
  );

  /* ==================== CP4-1: HIO4 GLYCEROL ==================== */
  if (key === 'u94-q1-prompt') {
    return (
      <svg viewBox="0 0 540 140" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={140} />
        <g transform="translate(48, 66)">
          <text x={0} y={0} fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
            HO—CH₂—CH(OH)—CH₂—OH
          </text>
          <text x={82} y={24} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>
            Glycerol (2 vicinal C—C bonds)
          </text>
        </g>
        <McqArrow x1={236} x2={364} y={66} top="excess HIO₄ (aq)" bottom="Malaprade cleavage" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <text x={454} y={70} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={800} className="chem-text">
          x HIO₄ → Products?
        </text>
      </svg>
    );
  }
  if (key === 'u94-q1-opt-a') return renderBadgeFormula('2 mol HIO₄', '2 HCHO + 1 HCOOH', 'oxygen', 'nucleophile');
  if (key === 'u94-q1-opt-b') return renderBadgeFormula('3 mol HIO₄', '3 HCHO + 1 CO₂', 'carbon', 'muted');
  if (key === 'u94-q1-opt-c') return renderBadgeFormula('1 mol HIO₄', '1 HCHO + HOCH₂CHO', 'carbon', 'muted');
  if (key === 'u94-q1-opt-d') return renderBadgeFormula('2 mol HIO₄', '2 HCOOH + 1 HCHO', 'carbon', 'muted');
  if (key === 'u94-q1-sol') {
    return renderTwoLineSolution(
      'HOCH₂ | CH(OH) | CH₂OH  +  2 HIO₄  →  2 HCHO (ends) + 1 HCOOH (middle) ✓',
      'Rule: n adjacent —OH carbons cleave (n−1) C—C bonds · middle CH(OH) → HCOOH',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP4-2: HIO4 CIS VS TRANS DIOLS ==================== */
  if (key === 'u94-q2-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        {/* Left: cis-1,2-diol on cyclopentane */}
        <g transform="translate(104, 76)">
          <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={23} y1={-7} x2={44} y2={-19} stroke={ink.oxygen} strokeWidth={2.8} />
          <text x={48} y={-16} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH (wedge)</text>
          <line x1={14} y1={20} x2={36} y2={32} stroke={ink.oxygen} strokeWidth={2.8} />
          <text x={40} y={36} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH (wedge)</text>
          <text x={0} y={56} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={700}>cis-1,2-Diol (syn)</text>
        </g>
        <text x={242} y={82} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>vs.</text>
        {/* Right: locked trans-diol */}
        <g transform="translate(362, 76)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <line x1={21} y1={-12} x2={42} y2={-24} stroke={ink.oxygen} strokeWidth={2.8} />
          <text x={46} y={-20} fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">OH (up)</text>
          <line x1={21} y1={12} x2={42} y2={24} stroke={ink.muted} strokeWidth={2} strokeDasharray="3 2" />
          <text x={46} y={28} fill={ink.muted} fontSize={12} fontWeight={800} className="chem-text">OH (locked anti)</text>
          <text x={14} y={56} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={700}>+ HIO₄ (aq) rate?</text>
        </g>
      </svg>
    );
  }
  if (key === 'u94-q2-opt-a') return renderBadgeFormula('cis-1,2-Diol cleaves FAST', 'Via 5-ring cyclic periodate', 'nucleophile', 'oxygen');
  if (key === 'u94-q2-opt-b') return renderBadgeFormula('Locked trans cleaves fastest', 'Driven by ring strain relief', 'carbon', 'muted');
  if (key === 'u94-q2-opt-c') return renderBadgeFormula('Equal Sₙ1 rates', 'Open carbocation pathway', 'carbon', 'muted');
  if (key === 'u94-q2-opt-d') return renderBadgeFormula('Only 1,3-diols cleave', 'Via 6-ring periodate ester', 'carbon', 'muted');
  if (key === 'u94-q2-sol') {
    return renderTwoLineSolution(
      'Cyclic I(VII) periodate diester requires BOTH —OH on same face (syn / cis) ✓',
      'Locked trans-decalin-9,10-diol cannot bridge iodine → resists HIO₄ cleavage',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-3: WHICH SUBSTRATE RESISTS HIO4 ==================== */
  if (key === 'u94-q3-prompt') {
    return renderReactionPrompt('Four Difunctional Substrates', 'Compare C—C functional spacing', 'HIO₄ (aq)', 'C—C cleavage?', 'NO Reaction?', 'carbon', 'oxygen');
  }
  if (key === 'u94-q3-opt-a') return renderBadgeFormula('HOCH₂—CH₂—CH₂OH', '1,3-Diol motif', 'nucleophile', 'oxygen');
  if (key === 'u94-q3-opt-b') return renderBadgeFormula('CH₃—CO—CH(OH)—CH₃', 'α-Hydroxyketone motif', 'carbon', 'muted');
  if (key === 'u94-q3-opt-c') return renderBadgeFormula('CH₃—CO—CO—CH₃', '1,2-Diketone motif', 'carbon', 'muted');
  if (key === 'u94-q3-opt-d') return renderBadgeFormula('HO—CH₂—CH(NH₂)—CH₃', '1,2-Amino alcohol motif', 'carbon', 'muted');
  if (key === 'u94-q3-sol') {
    return renderTwoLineSolution(
      'Propane-1,3-diol has a —CH₂— spacer between —OH groups → ZERO cleavage ✓',
      '1,2-Diols, α-hydroxyketones, α-diketones & 1,2-amino alcohols all cleave with HIO₄',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP4-4: PHENOL BROMINATION ==================== */
  if (key === 'u94-q4-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <g transform="translate(88, 82)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <line x1={0} y1={-26} x2={0} y2={-46} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-10} y={-50} fill={ink.oxygen} fontSize={15} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={164} x2={346} y={48} top="(I) excess Br₂ / H₂O" bottom="Polar solvent" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={11.5} />
        <McqArrow x1={164} x2={346} y={108} top="(II) Br₂ / CS₂ (273 K)" bottom="Nonpolar solvent" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={442} y={52} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">Product I ?</text>
        <text x={442} y={112} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800} className="chem-text">Product II ?</text>
      </svg>
    );
  }
  if (key === 'u94-q4-opt-a') return renderBadgeFormula('(I) 2,4,6-Tribromophenol (white ppt)', '(II) p-Bromophenol major', 'nucleophile', 'oxygen');
  if (key === 'u94-q4-opt-b') return renderBadgeFormula('(I) p-Bromophenol', '(II) 2,4,6-Tribromophenol', 'carbon', 'muted');
  if (key === 'u94-q4-opt-c') return renderBadgeFormula('(I) m-Bromophenol', '(II) o-Bromophenol only', 'carbon', 'muted');
  if (key === 'u94-q4-opt-d') return renderBadgeFormula('(I) 2,4,6-Tribromophenol', '(II) Needs FeBr₃ catalyst', 'carbon', 'muted');
  if (key === 'u94-q4-sol') {
    return renderTwoLineSolution(
      'H₂O ionizes PhOH → PhO⁻ (+M) → rapid 2,4,6-tribromophenol white ppt ✓',
      'Nonpolar CS₂ (273 K) keeps PhOH neutral → clean mono-bromination (para major)',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-5: PHENOL NITRATION ==================== */
  if (key === 'u94-q5-prompt') {
    return renderReactionPrompt('Phenol (Ph—OH)', 'Dil. HNO₃ vs. Picric Acid route', '(I) dil. HNO₃  |  (II) H₂SO₄→HNO₃', 'o/p split vs. C', 'A + B  &  Picric (C)', 'carbon', 'oxygen');
  }
  if (key === 'u94-q5-opt-a') return renderBadgeFormula('A = o-Nitrophenol · B = p-Nitrophenol', 'C via H₂SO₄ → conc. HNO₃', 'nucleophile', 'oxygen');
  if (key === 'u94-q5-opt-b') return renderBadgeFormula('A = p-Nitrophenol · B = o-Nitrophenol', 'C via NaNO₂ / HCl', 'carbon', 'muted');
  if (key === 'u94-q5-opt-c') return renderBadgeFormula('A = m-Nitrophenol · B = o-Nitrophenol', 'C via Zn dust + HNO₃', 'carbon', 'muted');
  if (key === 'u94-q5-opt-d') return renderBadgeFormula('A = o-Nitrophenol · B = Picric acid', 'Distill from NaHCO₃', 'carbon', 'muted');
  if (key === 'u94-q5-sol') {
    return renderTwoLineSolution(
      'o-Nitrophenol steam-distills (intramolecular H-bond); p-Nitrophenol stays behind ✓',
      'Conc. H₂SO₄ (sulfonation) → conc. HNO₃ gives clean high-yield Picric Acid (2,4,6-trinitro)',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP4-6: ACIDITY ORDER ==================== */
  if (key === 'u94-q6-prompt') {
    return (
      <svg viewBox="0 0 580 128" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <text x={290} y={46} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Rank Acid Strength (pKa):  p-Nitrophenol · Phenol · H₂O · EtOH · t-BuOH
        </text>
        <text x={290} y={84} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Order from strongest acid (lowest pKₐ) to weakest acid (highest pKₐ)
        </text>
      </svg>
    );
  }
  if (key === 'u94-q6-opt-a') return renderBadgeFormula('p-NO₂PhOH > PhOH > H₂O', '> EtOH > t-BuOH', 'nucleophile', 'oxygen');
  if (key === 'u94-q6-opt-b') return renderBadgeFormula('p-NO₂PhOH > EtOH > H₂O', '> PhOH > t-BuOH', 'carbon', 'muted');
  if (key === 'u94-q6-opt-c') return renderBadgeFormula('PhOH > p-NO₂PhOH > H₂O', '> t-BuOH > EtOH', 'carbon', 'muted');
  if (key === 'u94-q6-opt-d') return renderBadgeFormula('p-NO₂PhOH > H₂O > PhOH', '> EtOH > t-BuOH', 'carbon', 'muted');
  if (key === 'u94-q6-sol') {
    return renderTwoLineSolution(
      'pKa: p-NO₂-phenol (7.2) < Phenol (10.0) < H₂O (15.7) < EtOH (16) < t-BuOH (18) ✓',
      'All react with Na metal; ONLY phenols dissolve in NaOH; NONE fizz with NaHCO₃ (pKa > 6.4)',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-7: ASPIRIN / WINTERGREEN / SALOL ==================== */
  if (key === 'u94-q7-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <g transform="translate(86, 80)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-10} y={-46} fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">OH</text>
          <line x1={21} y1={-12} x2={40} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={44} y={-18} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">COOH</text>
          <text x={14} y={48} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>Salicylic Acid</text>
        </g>
        <McqArrow x1={182} x2={326} y={76} top="X, Y, Z reagents?" bottom="NaHCO₃ vs FeCl₃" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <text x={432} y={54} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800} className="chem-text">Aspirin (X)</text>
        <text x={432} y={80} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">Wintergreen (Y)</text>
        <text x={432} y={106} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={800} className="chem-text">Salol (Z)</text>
      </svg>
    );
  }
  if (key === 'u94-q7-opt-a') return renderBadgeFormula('Ac₂O/H⁺ · MeOH/H⁺ · PhOH/POCl₃', 'Aspirin: +NaHCO₃, −FeCl₃', 'nucleophile', 'oxygen');
  if (key === 'u94-q7-opt-b') return renderBadgeFormula('MeOH/H⁺ · Ac₂O/H⁺ · PhOH/POCl₃', 'Wintergreen: +NaHCO₃, −FeCl₃', 'carbon', 'muted');
  if (key === 'u94-q7-opt-c') return renderBadgeFormula('Ac₂O/H⁺ · PhOH/POCl₃ · MeOH/H⁺', 'Salol passes both tests', 'carbon', 'muted');
  if (key === 'u94-q7-opt-d') return renderBadgeFormula('AcCl/AlCl₃ · MeOH/H⁺ · NaOH', 'Aspirin fails both tests', 'carbon', 'muted');
  if (key === 'u94-q7-sol') {
    return renderTwoLineSolution(
      'Aspirin (Ac₂O/H⁺): masks —OH → FeCl₃ (−), keeps free —COOH → NaHCO₃ (+ CO₂↑) ✓',
      'Wintergreen (MeOH/H⁺) & Salol (PhOH/POCl₃): keep free phenolic —OH → FeCl₃ (+ violet)',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-8: LIEBERMANN NITROSO ==================== */
  if (key === 'u94-q8-prompt') {
    return renderReactionPrompt('Phenol  +  NaNO₂ / conc. H₂SO₄', 'Warm → Dilute (H₂O) → +NaOH', 'Blue/Green → Red', 'then → Blue!', 'Required Site?', 'carbon', 'nitrogen');
  }
  if (key === 'u94-q8-opt-a') return renderBadgeFormula('Free para site on Phenol', 'Indophenol pH indicator', 'nucleophile', 'nitrogen');
  if (key === 'u94-q8-opt-b') return renderBadgeFormula('Ortho —COOH group', '6-membered chelate ring', 'carbon', 'muted');
  if (key === 'u94-q8-opt-c') return renderBadgeFormula('1° aliphatic —CH₂OH', 'Forms nitrolic acid', 'carbon', 'muted');
  if (key === 'u94-q8-opt-d') return renderBadgeFormula('Anisole (Ph—OCH₃)', 'Ether oxygen required', 'carbon', 'muted');
  if (key === 'u94-q8-sol') {
    return renderTwoLineSolution(
      'NO⁺ attacks FREE para carbon → p-nitrosophenol + PhOH → Indophenol dye ✓',
      'Acid = Red neutral indophenol · Excess NaOH = Deep Blue indophenoxide anion',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP4-9: LIBH4 VS B2H6 ==================== */
  if (key === 'u94-q9-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <g transform="translate(88, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={-10} y={-48} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={21} y1={-12} x2={42} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={45} y={-18} fill={ink.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">COOMe</text>
          <line x1={0} y1={24} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-18} y={59} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">COOH</text>
        </g>
        <McqArrow x1={194} x2={326} y={78} top="Selective?" bottom="Reduce ONLY —COOMe" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <g transform="translate(416, 78)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={-10} y={-48} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={21} y1={-12} x2={42} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={45} y={-18} fill={ink.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">CH₂OH</text>
          <line x1={0} y1={24} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-18} y={59} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">COOH</text>
        </g>
      </svg>
    );
  }
  if (key === 'u94-q9-opt-a') return renderBadgeFormula('LiBH₄ / THF', 'Reduces ester, spares —COOH', 'nucleophile', 'oxygen');
  if (key === 'u94-q9-opt-b') return renderBadgeFormula('B₂H₆ / THF', 'Reduces ester cleanly too', 'carbon', 'muted');
  if (key === 'u94-q9-opt-c') return renderBadgeFormula('Excess LiAlH₄', 'Reduces both ester & acid', 'carbon', 'muted');
  if (key === 'u94-q9-opt-d') return renderBadgeFormula('NaBH₄ / EtOH', 'Inert to both ester & acid', 'carbon', 'muted');
  if (key === 'u94-q9-sol') {
    return renderTwoLineSolution(
      'Mirror-image selectivity: LiBH₄ reduces —COOR (spares —COOH) ✓',
      'Conversely, B₂H₆/THF reduces —COOH selectively while sparing —COOR!',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP4-10: PHENOL AZO COUPLING pH ==================== */
  if (key === 'u94-q10-prompt') {
    return renderReactionPrompt('Ph—OH  +  Ph—N₂⁺Cl⁻', '273–278 K · Orange Azo Dye', 'Buffered pH 9–10', 'Why mildly basic?', 'p-HO—Ar—N=N—Ph', 'carbon', 'oxygen');
  }
  if (key === 'u94-q10-opt-a') return renderBadgeFormula('Generates PhO⁻ nucleophile', 'Keeps PhN₂⁺ active', 'nucleophile', 'oxygen');
  if (key === 'u94-q10-opt-b') return renderBadgeFormula('Turns PhN₂⁺ into Ph⁺ cation', 'Sₙ1 coupling mechanism', 'carbon', 'muted');
  if (key === 'u94-q10-opt-c') return renderBadgeFormula('Acidic pH 1–2 makes PhO⁻', 'Best in strong HCl', 'carbon', 'muted');
  if (key === 'u94-q10-opt-d') return renderBadgeFormula('Phenol needs pH 4–5', 'Aniline needs pH 9–10', 'carbon', 'muted');
  if (key === 'u94-q10-sol') {
    return renderTwoLineSolution(
      'pH 9–10 activates PhOH → PhO⁻ without killing PhN₂⁺ into inactive diazotate ✓',
      'Aniline coupling reverses this: runs mildly acidic (pH 4–5) so PhNH₂ stays free',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-11: PHENOLPHTHALEIN ==================== */
  if (key === 'u94-q11-prompt') {
    return renderReactionPrompt('2 Phenol + Phthalic Anhydride', 'para-Condensation (−H₂O)', 'conc. H₂SO₄, Δ', 'Acid vs. Base colors?', 'Indicator X ?', 'carbon', 'oxygen');
  }
  if (key === 'u94-q11-opt-a') return renderBadgeFormula('Phenolphthalein', 'Acid: Colorless · Base: Pink', 'nucleophile', 'oxygen');
  if (key === 'u94-q11-opt-b') return renderBadgeFormula('Fluorescein', 'Acid: Pink · Base: Colorless', 'carbon', 'muted');
  if (key === 'u94-q11-opt-c') return renderBadgeFormula('Bakelite', 'Acid: Red · Base: Green', 'carbon', 'muted');
  if (key === 'u94-q11-opt-d') return renderBadgeFormula('Salol (Phenyl salicylate)', 'Violet FeCl₃ in all pH', 'carbon', 'muted');
  if (key === 'u94-q11-sol') {
    return renderTwoLineSolution(
      '2 PhOH + Phthalic Anhydride / H₂SO₄ → Phenolphthalein (colorless lactone) ✓',
      'In base (pH 8.3–10): lactone opens to bright PINK conjugated quinonoid dianion',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP4-12: 10-PART PHENOL SUMMARY TABLE ==================== */
  if (key === 'u94-q12-prompt') {
    return renderReactionPrompt('10-Part Phenol Map', 'Dow · Cumene · Br₂ · HNO₃ · RT', 'Audit full table', 'Verify every product', 'Summary Matrix ?', 'carbon', 'nucleophile');
  }
  if (key === 'u94-q12-opt-a') return renderBadgeFormula('Dow: PhCl + NaOH (623K, 300atm)', 'Br₂/H₂O → Tribromo · HNO₃ → Picric', 'nucleophile', 'oxygen');
  if (key === 'u94-q12-opt-b') return renderBadgeFormula('Dow at 298 K · Br₂/CS₂ → Tribromo', 'dil. HNO₃ → Picric acid', 'carbon', 'muted');
  if (key === 'u94-q12-opt-c') return renderBadgeFormula('Cumene → PhOH + CH₃CHO', 'PhOH fizzes with NaHCO₃', 'carbon', 'muted');
  if (key === 'u94-q12-opt-d') return renderBadgeFormula('PhN₂⁺ + H₂O → PhNH₂', 'CHCl₃ → Salicylic acid', 'carbon', 'muted');
  if (key === 'u94-q12-sol') {
    return renderTwoLineSolution(
      '4 Preps: Dow (623K/300atm), Oleum-NaOH, PhN₂⁺/warm H₂O, Cumene (+acetone) ✓',
      'Electrophilic: Br₂/H₂O (2,4,6-tribromo), CS₂ (p-bromo), H₂SO₄→HNO₃ (Picric)',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP5-1: VICTOR MEYER TEST ==================== */
  if (key === 'u95-q1-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <text x={82} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">
          Alcohol X, Y, Z
        </text>
        <McqArrow x1={154} x2={340} y={64} top="(1) P+I₂ → (2) AgNO₂" bottom="(3) HNO₂ → (4) KOH" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <text x={442} y={48} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>X → Blood RED</text>
        <text x={442} y={70} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={800}>Y → Deep BLUE</text>
        <text x={442} y={92} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>Z → COLORLESS</text>
      </svg>
    );
  }
  if (key === 'u95-q1-opt-a') return renderBadgeFormula('R = 1° · B = 2° · C = 3°', '1° Red · 2° Blue · 3° Colorless', 'nucleophile', 'oxygen');
  if (key === 'u95-q1-opt-b') return renderBadgeFormula('R = 3° · B = 2° · C = 1°', '3° Red · 2° Blue · 1° Colorless', 'carbon', 'muted');
  if (key === 'u95-q1-opt-c') return renderBadgeFormula('R = 2° · B = 1° · C = 3°', '2° Red · 1° Blue · 3° Colorless', 'carbon', 'muted');
  if (key === 'u95-q1-opt-d') return renderBadgeFormula('R = 1° · B = 3° · C = 2°', '1° Red · 3° Blue · 2° Colorless', 'carbon', 'muted');
  if (key === 'u95-q1-sol') {
    return renderTwoLineSolution(
      'Victor Meyer RBC: 1° Nitrolic Acid (RED) · 2° Pseudonitrole (BLUE) · 3° No α-H (COLORLESS) ✓',
      'Requires AgNO₂ (forms R—NO₂ nitroalkane, NOT KNO₂ alkyl nitrite)',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-2: PHENOL + ZINC DUST ==================== */
  if (key === 'u95-q2-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <g transform="translate(88, 76)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={-10} y={-44} fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
          <line x1={19} y1={-11} x2={36} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <text x={40} y={-16} fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">CHO (I)</text>
          <text x={14} y={42} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>+ p-Cresol (II)</text>
        </g>
        <McqArrow x1={202} x2={342} y={76} top="Zn dust, Δ" bottom="−ZnO" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={12} />
        <text x={442} y={66} textAnchor="middle" fill={ink.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">Product I ?</text>
        <text x={442} y={92} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">Product II ?</text>
      </svg>
    );
  }
  if (key === 'u95-q2-opt-a') return renderBadgeFormula('(I) Benzaldehyde · (II) Toluene', 'Both form hydrocarbon/aldehyde', 'nucleophile', 'oxygen');
  if (key === 'u95-q2-opt-b') return renderBadgeFormula('(I) Toluene · (II) Benzene', 'Reduces —CHO & —CH₃ groups', 'carbon', 'muted');
  if (key === 'u95-q2-opt-c') return renderBadgeFormula('(I) Salicylic acid · (II) Quinone', 'Ring oxidation products', 'carbon', 'muted');
  if (key === 'u95-q2-opt-d') return renderBadgeFormula('(I) No reaction · (II) Phenoxide salt', 'Aryl C—OH unreactive', 'carbon', 'muted');
  if (key === 'u95-q2-sol') {
    return renderTwoLineSolution(
      'Hot Zn dust replaces ONLY phenolic —OH with —H (+ ZnO) ✓',
      'Salicylaldehyde → Benzaldehyde · p-Cresol → Toluene · Phenol → Benzene',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP5-3: SPIRO-EPOXIDE MEINWALD SHIFT ==================== */
  if (key === 'u95-q3-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <g transform="translate(96, 82)">
          <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          {/* Spiro epoxide off top carbon */}
          <line x1={0} y1={-24} x2={-16} y2={-48} stroke={ink.oxygen} strokeWidth={2.2} />
          <line x1={0} y1={-24} x2={16} y2={-48} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={-16} y1={-48} x2={16} y2={-48} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-26} y={-46} fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
          <text x={24} y={-45} fill={ink.carbon} fontSize={11.5} fontWeight={700} className="chem-text">CH₂</text>
          <text x={0} y={44} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>1-Oxaspiro[2.4]heptane</text>
        </g>
        <McqArrow x1={194} x2={342} y={76} top="cat. BF₃·OEt₂" bottom="Meinwald shift" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <text x={442} y={82} textAnchor="middle" fill={ink.nucleophile} fontSize={14.5} fontWeight={800} className="chem-text">Carbonyl Product ?</text>
      </svg>
    );
  }
  if (key === 'u95-q3-opt-a') {
    return (
      <svg viewBox="0 0 210 96" className="block w-full max-w-[196px] h-auto mx-auto select-none">
        <g transform="translate(66, 52)">
          <polygon points="0,-20 20,-6 12,18 -12,18 -20,-6" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={20} y1={-6} x2={42} y2={-14} stroke={ink.carbon} strokeWidth={2} />
          <text x={46} y={-10} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">CHO</text>
        </g>
      </svg>
    );
  }
  if (key === 'u95-q3-opt-b') {
    return (
      <svg viewBox="0 0 210 96" className="block w-full max-w-[196px] h-auto mx-auto select-none">
        <g transform="translate(86, 52)">
          <HexRing cx={0} cy={0} r={21} color={ink.carbon} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-21} y2={-38} color={ink.oxygen} gap={3.2} />
          <text x={-5} y={-40} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O</text>
        </g>
      </svg>
    );
  }
  if (key === 'u95-q3-opt-c') return renderBadgeFormula('1-Methylcyclopentanol', '5-membered tertiary alcohol', 'carbon', 'muted');
  if (key === 'u95-q3-opt-d') return renderBadgeFormula('Cyclopentane-1,2-diol', 'Vicinal cyclic diol', 'carbon', 'muted');
  if (key === 'u95-q3-sol') {
    return renderTwoLineSolution(
      'BF₃ breaks 3° C(spiro)—O → [cyclopentyl-C⁺—CH₂OBF₃⁻] → 1,2-H⁻ shift → —CHO ✓',
      'Yields Cyclopentanecarbaldehyde (3° cation + rapid hydride shift controls)',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP5-4: MATRIX MATCH ==================== */
  if (key === 'u95-q4-prompt') {
    return (
      <svg viewBox="0 0 580 132" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <text x={290} y={46} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          Matrix Match:  (P) Butan-2-ol  ·  (Q) t-BuOH  ·  (R) PhCH₂OH  ·  (S) EtOH
        </text>
        <text x={290} y={84} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Tests: Victor Meyer (R/B/C) · Lucas Speed · Iodoform (CHI₃) · Active MnO₂ · Cu/573K
        </text>
      </svg>
    );
  }
  if (key === 'u95-q4-opt-a') return renderBadgeFormula('P: Blue + CHI₃(+) · Q: Instant Lucas', 'R: Instant Lucas+MnO₂ · S: Red+CHI₃(+)', 'nucleophile', 'oxygen');
  if (key === 'u95-q4-opt-b') return renderBadgeFormula('P: Red + CHI₃(−) · Q: CHI₃(+)', 'R: Clear Lucas · S: Blue VM', 'carbon', 'muted');
  if (key === 'u95-q4-opt-c') return renderBadgeFormula('P: Blue + CHI₃(−) · Q: Cu→Ketone', 'R: MnO₂ inert · S: Colorless VM', 'carbon', 'muted');
  if (key === 'u95-q4-opt-d') return renderBadgeFormula('P: Immediate Lucas · Q: Blue VM', 'R: CHI₃(+) · S: CHI₃(−)', 'carbon', 'muted');
  if (key === 'u95-q4-sol') {
    return renderTwoLineSolution(
      'Butan-2-ol (2° CH₃CHOH→Blue+CHI₃) · t-BuOH (3°→alkene) · PhCH₂OH (Benzylic→MnO₂) ✓',
      'Ethanol is the ONLY 1° alcohol positive in Iodoform (gives Red Victor Meyer + CHI₃↓)',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP5-5: A/R ETHER CLEAVAGE ==================== */
  if (key === 'u95-q5-prompt') {
    return renderReactionPrompt('Ph—O—C(CH₃)₃  +  1 eq conc. HI', 'Assertion–Reason Verification', 'Sₙ1 vs. Aryl sp²', 'Check causality', 'PhOH + (CH₃)₃C—I', 'carbon', 'nucleophile');
  }
  if (key === 'u95-q5-opt-a') return renderBadgeFormula('Both (A) & (R) TRUE', '(R) is correct explanation of (A)', 'nucleophile', 'oxygen');
  if (key === 'u95-q5-opt-b') return renderBadgeFormula('Both (A) & (R) TRUE', '(R) is NOT the explanation', 'carbon', 'muted');
  if (key === 'u95-q5-opt-c') return renderBadgeFormula('(A) TRUE, (R) FALSE', '(A) holds, (R) fails', 'carbon', 'muted');
  if (key === 'u95-q5-opt-d') return renderBadgeFormula('(A) FALSE, (R) TRUE', '(A) fails, (R) holds', 'carbon', 'muted');
  if (key === 'u95-q5-sol') {
    return renderTwoLineSolution(
      'Both TRUE & Causal: unbreakable Ph(sp²)—O + stable 3° t-Bu⁺ drive Sₙ1 to PhOH + t-BuI ✓',
      'Always test A/R with "because" — here R gives the exact mechanistic reason',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-6: A/R P-CRESOL DIENONE ==================== */
  if (key === 'u95-q6-prompt') {
    return renderReactionPrompt('p-Cresol + CHCl₃ / aq. NaOH', 'Assertion–Reason Verification', 'Attack at C4 (—CH₃)', 'Zero C4—H proton', 'C4—CHCl₂ Dienone', 'carbon', 'oxygen');
  }
  if (key === 'u95-q6-opt-a') return renderBadgeFormula('Both (A) & (R) TRUE', '(R) is correct explanation of (A)', 'nucleophile', 'oxygen');
  if (key === 'u95-q6-opt-b') return renderBadgeFormula('Both (A) & (R) TRUE', '(R) is NOT the explanation', 'carbon', 'muted');
  if (key === 'u95-q6-opt-c') return renderBadgeFormula('(A) TRUE, (R) FALSE', '(A) holds, (R) fails', 'carbon', 'muted');
  if (key === 'u95-q6-opt-d') return renderBadgeFormula('(A) FALSE, (R) TRUE', '(A) fails, (R) holds', 'carbon', 'muted');
  if (key === 'u95-q6-sol') {
    return renderTwoLineSolution(
      'Both TRUE & Causal: C4 holds —CH₃ (no H to eliminate) → traps —CHCl₂ dienone ✓',
      'Only unblocked ortho/para carbons (like C4 of 2,6-dimethylphenol) rearomatize to —CHO',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-7: 4-STEP CUMENE -> ASPIRIN ==================== */
  if (key === 'u95-q7-prompt') {
    return renderReactionPrompt('Benzene → P → Q → R → S', '(1) Propene/H⁺ (2) O₂/H₃O⁺ (3) NaOH,CO₂ (4) Ac₂O', '4-Step Chain', 'Industrial → Drug', 'Q, R, S + Tests?', 'carbon', 'nucleophile');
  }
  if (key === 'u95-q7-opt-a') return renderBadgeFormula('Q = PhOH · R = Salicylic acid', 'S = Aspirin (+NaHCO₃, −FeCl₃)', 'nucleophile', 'oxygen');
  if (key === 'u95-q7-opt-b') return renderBadgeFormula('Q = PhCOOH · R = Phthalic acid', 'S = Salol (−NaHCO₃, +FeCl₃)', 'carbon', 'muted');
  if (key === 'u95-q7-opt-c') return renderBadgeFormula('Q = PhOH · R = p-HO-ArCOOH', 'S = Wintergreen (+FeCl₃)', 'carbon', 'muted');
  if (key === 'u95-q7-opt-d') return renderBadgeFormula('Q = Acetophenone · R = o-CHO', 'S = Aspirin (−NaHCO₃)', 'carbon', 'muted');
  if (key === 'u95-q7-sol') {
    return renderTwoLineSolution(
      'Benzene → Cumene (P) → Phenol (Q) → Salicylic Acid (R) → Aspirin (S) ✓',
      'Pure Aspirin fizzes with NaHCO₃ (free —COOH) and stays colorless with neutral FeCl₃',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-8: 5-STEP ACETOPHENONE -> PHCH2CHO ==================== */
  if (key === 'u95-q8-prompt') {
    return renderReactionPrompt('Ph—CO—CH₃  (Acetophenone)', '(1) NaBH₄ (2) H₂SO₄/Δ (3) HBO (4) PCC (5) Tollens’', '5-Step Sequence', 'Regio-switch C1→C2', 'Identify A, C, D', 'carbon', 'nucleophile');
  }
  if (key === 'u95-q8-opt-a') return renderBadgeFormula('A = PhCH(OH)Me · C = PhCH₂CH₂OH', 'D = PhCH₂CHO', 'nucleophile', 'oxygen');
  if (key === 'u95-q8-opt-b') return renderBadgeFormula('A = PhCH₂CH₂OH · C = PhCH(OH)Me', 'D = PhCOCH₃', 'carbon', 'muted');
  if (key === 'u95-q8-opt-c') return renderBadgeFormula('A = PhCH(OH)Me · C = PhCH(OH)Me', 'D = PhCOOH', 'carbon', 'muted');
  if (key === 'u95-q8-opt-d') return renderBadgeFormula('A = PhCH₂CH₃ · C = PhCH₂OH', 'D = PhCHO', 'carbon', 'muted');
  if (key === 'u95-q8-sol') {
    return renderTwoLineSolution(
      'NaBH₄ → 1-Ph-ethanol (A) → Styrene (B) → HBO → 2-Ph-ethanol (C) → PCC → PhCH₂CHO (D) ✓',
      'Anti-Markovnikov HBO shifts —OH from benzylic C1 to terminal C2; PCC stops cleanly at —CHO',
      'nucleophile',
      'nitrogen'
    );
  }

  /* ==================== CP5-9: PINACOL H+ VS HIO4 ==================== */
  if (key === 'u95-q9-prompt') {
    return (
      <svg viewBox="0 0 540 156" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={156} />
        <text x={110} y={76} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          Me₂C(OH)—C(OH)Me₂
        </text>
        <text x={110} y={98} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>
          Pinacol (6C Diol)
        </text>
        <McqArrow x1={210} x2={346} y={48} top="Flask 1: dil. H₂SO₄, Δ" bottom="Pinacolone shift" colored={colored} topRole="oxygen" bottomRole="muted" fontSize={11.5} />
        <McqArrow x1={210} x2={346} y={108} top="Flask 2: aq. HIO₄" bottom="Oxidative C—C split" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={442} y={52} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">Flask 1 (6C) ?</text>
        <text x={442} y={112} textAnchor="middle" fill={ink.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">Flask 2 (2×3C) ?</text>
      </svg>
    );
  }
  if (key === 'u95-q9-opt-a') return renderBadgeFormula('Flask 1: Me₃C—CO—CH₃ (6C)', 'Flask 2: 2 mol Me₂C=O (3C+3C)', 'nucleophile', 'oxygen');
  if (key === 'u95-q9-opt-b') return renderBadgeFormula('Flask 1: 2 mol Acetone', 'Flask 2: 6C Pinacolone', 'carbon', 'muted');
  if (key === 'u95-q9-opt-c') return renderBadgeFormula('Flask 1: Conjugated diene only', 'Flask 2: 2 mol CH₃COOH', 'carbon', 'muted');
  if (key === 'u95-q9-opt-d') return renderBadgeFormula('Both yield tetramethyloxirane', 'No C—C rearrangement/cleavage', 'carbon', 'muted');
  if (key === 'u95-q9-sol') {
    return renderTwoLineSolution(
      'H₂SO₄ keeps all 6C joined via 1,2-Me shift → Pinacolone (t-Bu—CO—Me) ✓',
      'HIO₄ breaks central C2—C3 bond cleanly → 2 moles of 3C Acetone',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-10: 5-PART FULL CHAPTER MASTER TABLE ==================== */
  if (key === 'u95-q10-prompt') {
    return renderReactionPrompt('EtOH · t-BuOH · Phenol · Anisole', 'Audit NaOH · Hot Cu · HI · PCC', '5-Part Master Matrix', 'Verify 100% of cells', 'True Summary Row?', 'carbon', 'nucleophile');
  }
  if (key === 'u95-q10-opt-a') return renderBadgeFormula('NaOH: PhOH only · Cu: t-BuOH→Alkene', 'HI: PhOMe→PhOH+MeI · PCC: EtOH→MeCHO', 'nucleophile', 'oxygen');
  if (key === 'u95-q10-opt-b') return renderBadgeFormula('NaOH: EtOH & PhOH · Cu: t-BuOH (−)', 'HI: PhI+MeOH · PCC: PhOH→ketone', 'carbon', 'muted');
  if (key === 'u95-q10-opt-c') return renderBadgeFormula('NaHCO₃: PhOH (+) · Cu: EtOH→Ethene', 'HI: PhOMe inert · PCC: 3°→Acetone', 'carbon', 'muted');
  if (key === 'u95-q10-opt-d') return renderBadgeFormula('FeCl₃: EtOH (+) · Zn: PhOMe→PhH', 'HIO₄: EtOH→CO₂ · Na: PhOMe→H₂↑', 'carbon', 'muted');
  if (key === 'u95-q10-sol') {
    return renderTwoLineSolution(
      'NaOH: PhOH only · Hot Cu: 3°→alkene · HI: PhOMe→PhOH+MeI · PCC skips 3° & PhOH ✓',
      'Remember: Ethanol reacts with Na metal (H₂↑) yet is too weak for aq. NaOH',
      'nucleophile',
      'oxygen'
    );
  }

  /* ==================== CP5-11: STEREOCHEM CAPSTONE ==================== */
  if (key === 'u95-q11-prompt') {
    return renderReactionPrompt('(R)-3-Methylpentan-1-ol', '(1) PCC (2) MeMgBr/H₃O⁺ (3) Jones (4) WKR', 'Trace C3 Chirality', '2C vs 3C chains!', 'Isomers in Y & W?', 'carbon', 'nucleophile');
  }
  if (key === 'u95-q11-opt-a') return renderBadgeFormula('Y = 2 chiral diastereomers (3R)', 'W = (R)-3-methylhexane (ACTIVE)', 'nucleophile', 'oxygen');
  if (key === 'u95-q11-opt-b') return renderBadgeFormula('Y = 1 racemate (±)', 'W = optically INACTIVE achiral', 'carbon', 'muted');
  if (key === 'u95-q11-opt-c') return renderBadgeFormula('Y = 4 stereoisomers (racemized C3)', 'W = meso-3-methylhexane', 'carbon', 'muted');
  if (key === 'u95-q11-opt-d') return renderBadgeFormula('Y = 2 enantiomers', 'W = heptan-2-one', 'carbon', 'muted');
  if (key === 'u95-q11-sol') {
    return renderTwoLineSolution(
      'C3 fixed (R): MeMgBr forms 2 diastereomers (Y) · Jones → WKR gives (R)-3-Me-hexane ✓',
      'C3 carries 4 distinct groups (H, Me, Et, n-Pr) → optical activity SURVIVES 100%!',
      'nucleophile',
      'nitrogen'
    );
  }

  return null;
}
