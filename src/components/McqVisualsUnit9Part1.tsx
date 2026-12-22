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
 * Structure-first skeletal bond-line SVG renderer for Unit 9 Checkpoints 1–3:
 *   CP1: Ethers, Williamson Synthesis, Conc. HI Cleavage & Acid Dehydration
 *   CP2: Alkene Hydration Triad, MnO₂, Hot Cu 573 K & Phenetole / Epoxides
 *   CP3: Epoxides (Acid vs Base), Pinacol–Pinacolone, Lucas & Bredt's Rule
 */
export function renderVisualUnit9Part1(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  const renderBadgeFormula = (
    topText: string,
    bottomText: string,
    topRole: keyof McqInkPalette = 'carbon',
    bottomRole: keyof McqInkPalette = 'muted'
  ) => (
    <svg viewBox="0 0 320 92" className="block w-full max-w-[320px] h-auto mx-auto select-none">
      <text
        x={160}
        y={40}
        textAnchor="middle"
        fill={ink[topRole]}
        fontSize={12.5}
        fontWeight={800}
        className="chem-text"
      >
        {topText}
      </text>
      <text
        x={160}
        y={64}
        textAnchor="middle"
        fill={ink[bottomRole]}
        fontSize={11}
        fontWeight={700}
        className="chem-text"
      >
        {bottomText}
      </text>
    </svg>
  );

  const renderEtherReaction = (
    leftText: string,
    arrowTop: string,
    arrowBot: string,
    rightText: string,
    leftRole: keyof McqInkPalette = 'carbon',
    rightRole: keyof McqInkPalette = 'nucleophile'
  ) => (
    <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
      <McqSurfaceBg width={520} height={124} />
      <text x={118} y={66} textAnchor="middle" fill={ink[leftRole]} fontSize={13} fontWeight={800} className="chem-text">
        {leftText}
      </text>
      <McqArrow x1={216} x2={346} y={62} top={arrowTop} bottom={arrowBot} colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
      <text x={436} y={66} textAnchor="middle" fill={ink[rightRole]} fontSize={14} fontWeight={800} className="chem-text">
        {rightText}
      </text>
    </svg>
  );

  const renderTwoLineSolution = (line1: string, line2: string, role1: keyof McqInkPalette = 'nucleophile', role2: keyof McqInkPalette = 'oxygen') => {
    const c = getMcqInk(true);
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={48} textAnchor="middle" fill={c[role1]} fontSize={12.5} fontWeight={800} className="chem-text">
          {line1}
        </text>
        <text x={320} y={80} textAnchor="middle" fill={c[role2]} fontSize={12} fontWeight={800} className="chem-text">
          {line2}
        </text>
      </svg>
    );
  };

  /* ==================== CP1-1: CATECHOL / RESORCINOL / QUINOL ==================== */
  if (key === 'u91-q1-prompt') {
    return (
      <svg viewBox="0 0 520 144" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={144} />
        {/* 1,2-diol */}
        <g transform="translate(86, 58)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <line x1={16} y1={-9} x2={28} y2={-15} stroke={ink.oxygen} strokeWidth={2} />
          <text x={32} y={-13} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>1,2-Diol</text>
        </g>
        {/* 1,3-diol */}
        <g transform="translate(256, 58)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <line x1={16} y1={9} x2={28} y2={15} stroke={ink.oxygen} strokeWidth={2} />
          <text x={32} y={20} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>1,3-Diol</text>
        </g>
        {/* 1,4-diol */}
        <g transform="translate(422, 58)">
          <HexRing cx={0} cy={0} r={19} color={ink.carbon} aromatic />
          <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <line x1={0} y1={19} x2={0} y2={30} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>1,4-Diol</text>
        </g>
      </svg>
    );
  }
  if (key === 'u91-q1-sol') {
    return renderTwoLineSolution(
      '1,2 = Catechol  |  1,3 = Resorcinol  |  1,4 = Quinol ✓',
      'Ortho chelation (O—H···O) lowers intermolecular attraction → highest steam volatility'
    );
  }
  if (key === 'u91-q1-opt-a') return renderBadgeFormula('1,2 Catechol · 1,3 Resorcinol · 1,4 Quinol', '1,2 isomer: intramolecular H-bond', 'nucleophile', 'oxygen');
  if (key === 'u91-q1-opt-b') return renderBadgeFormula('1,2 Resorcinol · 1,3 Catechol · 1,4 Quinol', '1,4 isomer: steam-volatile', 'hydrogen', 'muted');
  if (key === 'u91-q1-opt-c') return renderBadgeFormula('1,2 Quinol · 1,3 Catechol · 1,4 Resorcinol', '1,3 isomer: steam-volatile', 'hydrogen', 'muted');
  if (key === 'u91-q1-opt-d') return renderBadgeFormula('1,2 Catechol · 1,3 Quinol · 1,4 Resorcinol', '1,4 isomer: intramolecular H-bond', 'hydrogen', 'muted');

  /* ==================== CP1-2: WILLIAMSON ETHER SYNTHESIS ==================== */
  if (key === 'u91-q2-prompt') {
    return renderEtherReaction('(CH₃)₃C—O—CH₂CH₃', 'Williamson', 'Sₙ2 pair?', 'RO⁻ + R′—X');
  }
  if (key === 'u91-q2-sol') {
    return renderTwoLineSolution(
      '(CH₃)₃C—O⁻Na⁺  +  CH₃CH₂—Br  →  (CH₃)₃C—O—CH₂CH₃ (Sₙ2 ✓)',
      'Reverse (EtO⁻ + t-BuBr) undergoes E2 elimination → isobutene!'
    );
  }
  if (key === 'u91-q2-opt-a') return renderBadgeFormula('t-BuO⁻Na⁺  +  CH₃CH₂—Br', '3° alkoxide + 1° halide', 'nucleophile', 'oxygen');
  if (key === 'u91-q2-opt-b') return renderBadgeFormula('CH₃CH₂O⁻Na⁺  +  t-Bu—Br', '1° alkoxide + 3° halide', 'hydrogen', 'muted');
  if (key === 'u91-q2-opt-c') return renderBadgeFormula('PhO⁻Na⁺  +  t-Bu—Br', 'Phenoxide + 3° halide', 'hydrogen', 'muted');
  if (key === 'u91-q2-opt-d') return renderBadgeFormula('CH₃CH₂OH  +  t-Bu—Cl', 'Neutral alcohol + 3° chloride', 'hydrogen', 'muted');

  /* ==================== CP1-3: HI CLEAVAGE ANISOLE vs t-Bu-O-Ph ==================== */
  if (key === 'u91-q3-prompt') {
    return renderEtherReaction('Ph—O—C(CH₃)₃', '1 eq conc. HI', 'Cleavage mode?', 'Products?');
  }
  if (key === 'u91-q3-sol') {
    return renderTwoLineSolution(
      'Ph—OH⁺—C(CH₃)₃  →  Ph—OH  +  (CH₃)₃C⁺  →  (CH₃)₃C—I  (Sₙ1 ✓)',
      'Contrast Anisole: Ph—O—CH₃ + HI → Ph—OH + CH₃I (Sₙ2 at methyl)'
    );
  }
  if (key === 'u91-q3-opt-a') return renderBadgeFormula('Ph—OH  +  (CH₃)₃C—I', 'Via 3° t-Bu⁺ pathway', 'nucleophile', 'oxygen');
  if (key === 'u91-q3-opt-b') return renderBadgeFormula('Ph—I  +  (CH₃)₃C—OH', 'Via substitution at phenyl C', 'hydrogen', 'muted');
  if (key === 'u91-q3-opt-c') return renderBadgeFormula('Ph—I  +  CH₂=C(CH₃)₂', 'Ar—O cleavage + elimination', 'hydrogen', 'muted');
  if (key === 'u91-q3-opt-d') return renderBadgeFormula('No reaction with HI', 'Sterically hindered ether', 'muted', 'muted');

  /* ==================== CP1-4: BENZYL METHYL ETHER + 1 eq vs EXCESS HI ==================== */
  if (key === 'u91-q4-prompt') {
    return renderEtherReaction('Ph—CH₂—O—CH₃', '(1) 1 eq HI cold', '(2) Excess HI, Δ', 'Products?');
  }
  if (key === 'u91-q4-sol') {
    return renderTwoLineSolution(
      '1 eq cold HI (Sₙ1 benzylic):  Ph—CH₂—I  +  CH₃OH ✓',
      'Excess hot HI:  Ph—CH₂—I  +  CH₃—I  +  H₂O ✓'
    );
  }
  if (key === 'u91-q4-opt-a') return renderBadgeFormula('1 eq HI: Ph—CH₂—I + CH₃OH', 'Benzylic cleavage product', 'nucleophile', 'oxygen');
  if (key === 'u91-q4-opt-b') return renderBadgeFormula('Excess HI: Ph—CH₂—I + CH₃I', 'Complete cleavage of both C—O', 'nucleophile', 'nitrogen');
  if (key === 'u91-q4-opt-c') return renderBadgeFormula('1 eq HI: Ph—CH₂—OH + CH₃I', 'Methyl C—O cleavage product', 'hydrogen', 'muted');
  if (key === 'u91-q4-opt-d') return renderBadgeFormula('Resonance PhCH₂⁺ governs Sₙ1', 'Carbocation stability factor', 'oxygen', 'muted');

  /* ==================== CP1-5: ETHANOL 413 K vs 443 K ==================== */
  if (key === 'u91-q5-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={106} y={68} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>CH₃CH₂—OH</text>
        <McqArrow x1={184} x2={342} y={44} top="conc. H₂SO₄, 413 K" colored={colored} topRole="nucleophile" fontSize={11.5} />
        <McqArrow x1={184} x2={342} y={88} top="conc. H₂SO₄, 443 K" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={428} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={800}>P (413 K)?</text>
        <text x={428} y={92} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800}>Q (443 K)?</text>
      </svg>
    );
  }
  if (key === 'u91-q5-sol') {
    return renderTwoLineSolution(
      '413 K (140 °C):  Et—O—Et  (Sₙ2 coupling of 2 EtOH ✓)',
      '443 K (170 °C):  CH₂=CH₂  (Intramolecular dehydration ✓)'
    );
  }
  if (key === 'u91-q5-opt-a') return renderBadgeFormula('P = Et—O—Et (Sₙ2, 413 K)', 'Q = CH₂=CH₂ (Elimination, 443 K)', 'nucleophile', 'oxygen');
  if (key === 'u91-q5-opt-b') return renderBadgeFormula('P = CH₂=CH₂ (413 K)', 'Q = Et—O—Et (443 K)', 'hydrogen', 'muted');
  if (key === 'u91-q5-opt-c') return renderBadgeFormula('P = EtOSO₃H (413 K)', 'Q = Et—O—Et (443 K)', 'hydrogen', 'muted');
  if (key === 'u91-q5-opt-d') return renderBadgeFormula('Both 413 K & 443 K → Ethene', 'Elimination at both temperatures', 'muted', 'muted');

  /* ==================== CP1-6: NEOPENTYL ALCOHOL DEHYDRATION ==================== */
  if (key === 'u91-q6-prompt') {
    return renderEtherReaction('(CH₃)₃C—CH₂OH', 'conc. H₂SO₄', '443 K (Δ)', 'Major Alkene?');
  }
  if (key === 'u91-q6-sol') {
    return renderTwoLineSolution(
      '(CH₃)₃C—CH₂OH₂⁺  →  (CH₃)₂C⁺—CH₂CH₃  (1,2-Me shift)',
      'Zaitsev elimination → (CH₃)₂C=CH—CH₃ (2-methylbut-2-ene ✓)'
    );
  }
  if (key === 'u91-q6-opt-a') return renderBadgeFormula('(CH₃)₂C=CH—CH₃', '2-Methylbut-2-ene', 'nucleophile', 'oxygen');
  if (key === 'u91-q6-opt-b') return renderBadgeFormula('(CH₃)₃C—CH=CH₂', '3,3-Dimethylbut-1-ene', 'hydrogen', 'muted');
  if (key === 'u91-q6-opt-c') return renderBadgeFormula('CH₂=C(Me)—CH₂CH₃', '2-Methylbut-1-ene', 'hydrogen', 'muted');
  if (key === 'u91-q6-opt-d') return renderBadgeFormula('No alkene formed', 'Lacks a β-hydrogen atom', 'muted', 'muted');

  /* ==================== CP2-1: 3-METHYLBUT-1-ENE HYDRATION TRIAD ==================== */
  if (key === 'u92-q1-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={118} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>(CH₃)₂CH—CH=CH₂</text>
        <McqArrow x1={216} x2={346} y={62} top="1) H₃O⁺  2) OMDM" bottom="3) HBO (B₂H₆/H₂O₂)" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={11.5} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>3 Alcohols?</text>
      </svg>
    );
  }
  if (key === 'u92-q1-sol') {
    return renderTwoLineSolution(
      'H₃O⁺ → 2-Me-butan-2-ol (1,2-H⁻ shift) | OMDM → 3-Me-butan-2-ol (no shift)',
      'HBO (B₂H₆ / H₂O₂) → 3-methylbutan-1-ol (anti-Markovnikov ✓)'
    );
  }
  if (key === 'u92-q1-opt-a') return renderBadgeFormula('H⁺: 2-Me-2-ol · OMDM: 3-Me-2-ol', 'HBO: 3-methylbutan-1-ol', 'nucleophile', 'oxygen');
  if (key === 'u92-q1-opt-b') return renderBadgeFormula('H⁺: 3-Me-2-ol · OMDM: 2-Me-2-ol', 'HBO: 3-methylbutan-1-ol', 'hydrogen', 'muted');
  if (key === 'u92-q1-opt-c') return renderBadgeFormula('All 3 → 3-methylbutan-2-ol', 'No hydride shift or anti-M', 'hydrogen', 'muted');
  if (key === 'u92-q1-opt-d') return renderBadgeFormula('H⁺ & OMDM → 1-ol · HBO → 3°', '1° vs 3° alcohol distribution', 'hydrogen', 'muted');

  /* ==================== CP2-2: HBO STEREOCHEMISTRY (1-METHYLCYCLOHEXENE + BD3) ==================== */
  if (key === 'u92-q2-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} />
          <line x1={15} y1={-8} x2={15} y2={8} stroke={ink.carbon} strokeWidth={2} />
          <line x1={19} y1={-11} x2={36} y2={-21} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={40} y={-19} fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
        </g>
        <McqArrow x1={182} x2={348} y={62} top="(1) BD₃ / THF" bottom="(2) H₂O₂ / NaOH" colored={colored} topRole="nitrogen" bottomRole="oxygen" fontSize={11.5} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Stereo + Regio?</text>
      </svg>
    );
  }
  if (key === 'u92-q2-sol') {
    return renderTwoLineSolution(
      'Anti-Markovnikov: D at C1, —OH at C2 (100% syn C—D & C—OH ✓)',
      'Because D & OH share one face, —OH is TRANS to —CH₃ (trans-2-methylcyclohexanol)'
    );
  }
  if (key === 'u92-q2-opt-a') return renderBadgeFormula('D on C1 · —OH on C2', 'Regioselectivity at double bond', 'nucleophile', 'oxygen');
  if (key === 'u92-q2-opt-b') return renderBadgeFormula('—D cis to —OH (SYN)', 'trans-2-Methylcyclohexanol', 'nucleophile', 'nitrogen');
  if (key === 'u92-q2-opt-c') return renderBadgeFormula('H₂O₂ oxidizes C—B (Retention)', 'Stereochemical outcome at C2', 'oxygen', 'nitrogen');
  if (key === 'u92-q2-opt-d') return renderBadgeFormula('D & OH add ANTI (cis-Me/OH)', 'cis-2-Methylcyclohexanol', 'hydrogen', 'muted');

  /* ==================== CP2-3: MnO2 CHEMOSELECTIVITY ==================== */
  if (key === 'u92-q3-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={144} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>Ar—CH₂OH  +  C=C—CH(OH)Me</text>
        <text x={144} y={82} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={700}>+  R—CH₂CH₂—OH (saturated)</text>
        <McqArrow x1={282} x2={394} y={62} top="excess MnO₂" bottom="25 °C" colored={colored} topRole="oxygen" fontSize={12} />
        <text x={456} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Oxidized?</text>
      </svg>
    );
  }
  if (key === 'u92-q3-sol') {
    return renderTwoLineSolution(
      'Activated MnO₂ oxidizes BOTH π-activated alcohols: Ar—CHO + C=C—C(=O)Me ✓',
      'Unactivated saturated R—CH₂CH₂—OH stays 100% intact!'
    );
  }
  if (key === 'u92-q3-opt-a') return renderBadgeFormula('Benzylic + Allylic → C=O', 'Saturated —CH₂CH₂OH untouched', 'nucleophile', 'oxygen');
  if (key === 'u92-q3-opt-b') return renderBadgeFormula('All 3 → —COOH / Ketones', 'Exhaustive oxidation of all 3', 'hydrogen', 'muted');
  if (key === 'u92-q3-opt-c') return renderBadgeFormula('Only saturated 1° → —CHO', 'Allylic & benzylic untouched', 'hydrogen', 'muted');
  if (key === 'u92-q3-opt-d') return renderBadgeFormula('Only allylic oxidizes', 'Benzylic Ar—CH₂OH untouched', 'hydrogen', 'muted');

  /* ==================== CP2-4: HOT Cu AT 573 K ==================== */
  if (key === 'u92-q4-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={118} y={40} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>1°: Propan-1-ol</text>
        <text x={118} y={66} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>2°: Propan-2-ol</text>
        <text x={118} y={92} textAnchor="middle" fill={ink.hydrogen} fontSize={12.5} fontWeight={800}>3°: t-BuOH</text>
        <McqArrow x1={212} x2={348} y={62} top="Cu / 573 K" bottom="(300 °C vapors)" colored={colored} topRole="oxygen" fontSize={12} />
        <text x={434} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>3 Products?</text>
      </svg>
    );
  }
  if (key === 'u92-q4-sol') {
    return renderTwoLineSolution(
      '1° → Propanal (−H₂)  |  2° → Propanone (−H₂)',
      '3° (zero α-H) → Dehydrates (−H₂O) cleanly to Isobutene ✓'
    );
  }
  if (key === 'u92-q4-opt-a') return renderBadgeFormula('1° Ald · 2° Ketone · 3° Alkene', '−H₂ on 1°/2° · −H₂O on 3°', 'nucleophile', 'oxygen');
  if (key === 'u92-q4-opt-b') return renderBadgeFormula('1° Acid · 2° Ketone · 3° NR', 'Full oxidation + NR at 3°', 'hydrogen', 'muted');
  if (key === 'u92-q4-opt-c') return renderBadgeFormula('All 3 dehydrate to alkenes', '−H₂O across 1°, 2°, 3°', 'hydrogen', 'muted');
  if (key === 'u92-q4-opt-d') return renderBadgeFormula('1° Propene · 3° t-Bu radical', 'Alkene on 1° · radical on 3°', 'hydrogen', 'muted');

  /* ==================== CP2-5: PHENETOLE + HI -> KOLBE ==================== */
  if (key === 'u92-q5-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={96} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Ph—O—Et</text>
        <McqArrow x1={154} x2={266} y={62} top="excess HI, Δ" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={302} y={66} textAnchor="middle" fill={ink.nucleophile} fontSize={13} fontWeight={800}>P + Q</text>
        <McqArrow x1={336} x2={456} y={62} top="P + NaOH/CO₂" bottom="400 K, H⁺" colored={colored} topRole="nitrogen" fontSize={11} />
        <text x={486} y={66} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800}>R?</text>
      </svg>
    );
  }
  if (key === 'u92-q5-sol') {
    return renderTwoLineSolution(
      'Ph—O—Et + HI → Phenol [P] + CH₃CH₂I [Q] ✓',
      'Phenol + NaOH + CO₂ (400 K, 4–7 atm) → H⁺ → Salicylic acid [R] ✓'
    );
  }
  if (key === 'u92-q5-opt-a') return renderBadgeFormula('P = Phenol · Q = EtI', 'R = Salicylic acid', 'nucleophile', 'oxygen');
  if (key === 'u92-q5-opt-b') return renderBadgeFormula('P = PhI · Q = EtOH', 'R = Benzoic acid', 'hydrogen', 'muted');
  if (key === 'u92-q5-opt-c') return renderBadgeFormula('P = Phenol · Q = EtOH', 'R = Aspirin', 'hydrogen', 'muted');
  if (key === 'u92-q5-opt-d') return renderBadgeFormula('P = Phenol · Q = EtI', 'R = Salicylaldehyde', 'hydrogen', 'muted');

  /* ==================== CP2-6: GRIGNARD PROCHIRAL vs CHIRAL EPOXIDE ==================== */
  if (key === 'u92-q6-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={142} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>1) Ph—CHO + MeMgBr → X</text>
        <text x={142} y={84} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>2) (R)-2-Me-Oxirane + EtMgBr → Y</text>
        <McqArrow x1={276} x2={376} y={62} top="H₃O⁺" bottom="Optical?" colored={colored} fontSize={11.5} />
        <text x={448} y={66} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>Active / (±)?</text>
      </svg>
    );
  }
  if (key === 'u92-q6-sol') {
    return renderTwoLineSolution(
      'X = (±)-1-Phenylethanol (planar sp² aldehyde → 50:50 racemic)',
      'Y = Single optically active (R)-pentan-2-ol (attack hits achiral C3 ✓)'
    );
  }
  if (key === 'u92-q6-opt-a') return renderBadgeFormula('X = Racemic (±)', 'Y = Optically active (C2 retained)', 'nucleophile', 'oxygen');
  if (key === 'u92-q6-opt-b') return renderBadgeFormula('Both X & Y racemic (±)', 'Both give 50:50 mixtures', 'hydrogen', 'muted');
  if (key === 'u92-q6-opt-c') return renderBadgeFormula('X = Active (R) · Y = Racemic', 'Active X and racemic Y', 'hydrogen', 'muted');
  if (key === 'u92-q6-opt-d') return renderBadgeFormula('EtMgBr attacks C2 (hindered)', 'Ring opens at substituted C2', 'hydrogen', 'muted');

  /* ==================== CP3-1: 14C UNSYMMETRICAL EPOXIDE BASE vs ACID ==================== */
  if (key === 'u93-q1-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <g transform="translate(106, 68)">
          <polygon points="-22,10 22,10 0,-20" fill="none" stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-24} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
          <text x={-26} y={14} textAnchor="end" fill={ink.hydrogen} fontSize={12} fontWeight={800}>Me₂*C</text>
          <text x={26} y={14} textAnchor="start" fill={ink.nucleophile} fontSize={12} fontWeight={800}>CH₂</text>
        </g>
        <McqArrow x1={182} x2={342} y={44} top="1) NaOMe / MeOH" colored={colored} topRole="nucleophile" fontSize={11.5} />
        <McqArrow x1={182} x2={342} y={88} top="2) H₂SO₄ / MeOH" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={436} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800}>—OMe on?</text>
        <text x={436} y={92} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>—OMe on?</text>
      </svg>
    );
  }
  if (key === 'u93-q1-sol') {
    return renderTwoLineSolution(
      'Base (NaOMe/MeOH): Sₙ2 at less hindered CH₂ → Me₂*C(OH)—CH₂OMe ✓',
      'Acid (H₂SO₄/MeOH): 3° δ⁺ at *C(Me)₂ → Me₂*C(OMe)—CH₂OH ✓'
    );
  }
  if (key === 'u93-q1-opt-a') return renderBadgeFormula('Base → —OMe at CH₂', 'Acid → —OMe at 3° *C', 'nucleophile', 'oxygen');
  if (key === 'u93-q1-opt-b') return renderBadgeFormula('Base → *C · Acid → CH₂', 'Basic at *C, acidic at CH₂', 'hydrogen', 'muted');
  if (key === 'u93-q1-opt-c') return renderBadgeFormula('Both place —OMe at CH₂', 'CH₂ attack in acid and base', 'hydrogen', 'muted');
  if (key === 'u93-q1-opt-d') return renderBadgeFormula('Both place —OMe at *C', '3° *C attack in acid and base', 'hydrogen', 'muted');

  /* ==================== CP3-2: UNSYMMETRICAL PINACOL Ph2C(OH)-C(OH)Me2 ==================== */
  if (key === 'u93-q2-prompt') {
    return renderEtherReaction('Ph₂C(OH)—C(OH)Me₂', 'dil. H₂SO₄, Δ', 'Pinacol shift', 'Ketone?');
  }
  if (key === 'u93-q2-sol') {
    return renderTwoLineSolution(
      'Step 1: Ph₂C⁺—C(OH)Me₂ forms first (dibenzhydryl stability >> Me₂C⁺)',
      'Step 2: —CH₃ shifts onto Ph₂C⁺ → Ph₂(Me)C—C(=O)Me ✓'
    );
  }
  if (key === 'u93-q2-opt-a') return renderBadgeFormula('Ph₂(Me)C—C(=O)Me', 'From Ph₂C⁺ intermediate', 'nucleophile', 'oxygen');
  if (key === 'u93-q2-opt-b') return renderBadgeFormula('Ph—C(=O)—C(Ph)Me₂', 'From Me₂C⁺ intermediate', 'hydrogen', 'muted');
  if (key === 'u93-q2-opt-c') return renderBadgeFormula('50 : 50 Ketone Mixture', 'Equal rearrangement rate', 'hydrogen', 'muted');
  if (key === 'u93-q2-opt-d') return renderBadgeFormula('Ph₂C=C(Me)₂ Diene', 'Double dehydration pathway', 'muted', 'muted');

  /* ==================== CP3-3: LUCAS TURBIDITY KINETICS ==================== */
  if (key === 'u93-q3-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={144} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>PhCH₂OH · t-BuOH</text>
        <text x={144} y={82} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>Butan-2-ol · Butan-1-ol</text>
        <McqArrow x1={250} x2={378} y={62} top="ZnCl₂ / conc. HCl" bottom="25 °C cloudiness" colored={colored} topRole="nucleophile" fontSize={11.5} />
        <text x={448} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Rate Order?</text>
      </svg>
    );
  }
  if (key === 'u93-q3-sol') {
    return renderTwoLineSolution(
      'Immediate: 3° t-BuOH ≈ Benzyl alcohol (stable 3° & PhCH₂⁺ cations ✓)',
      '5–10 min: Butan-2-ol (2°)  >>  No cloudiness cold: Butan-1-ol (1°)'
    );
  }
  if (key === 'u93-q3-opt-a') return renderBadgeFormula('t-BuOH ≈ PhCH₂OH (Immed.)', '> Butan-2-ol (5m) >> Butan-1-ol', 'nucleophile', 'oxygen');
  if (key === 'u93-q3-opt-b') return renderBadgeFormula('Butan-1-ol > 2-ol > t-BuOH', '1° faster than 2° and 3°', 'hydrogen', 'muted');
  if (key === 'u93-q3-opt-c') return renderBadgeFormula('PhCH₂OH < Butan-1-ol', 'Benzyl slowest of all four', 'hydrogen', 'muted');
  if (key === 'u93-q3-opt-d') return renderBadgeFormula('2° > 3° turbidity rate', 'Butan-2-ol faster than t-BuOH', 'hydrogen', 'muted');

  /* ==================== CP3-4: BREDT'S RULE BICYCLIC DEHYDRATION ==================== */
  if (key === 'u93-q4-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <g transform="translate(106, 66)">
          <polygon points="-24,14 -24,-14 0,-26 24,-14 24,14 0,26" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <polyline points="-24,-14 0,0 24,-14" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={24} y1={-14} x2={44} y2={-28} stroke={ink.oxygen} strokeWidth={2} />
          <text x={48} y={-26} fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
          <line x1={24} y1={-14} x2={44} y2={-2} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={48} y={2} fill={ink.nucleophile} fontSize={11} fontWeight={800}>Me</text>
          <text x={-35} y={-10} fill={ink.hydrogen} fontSize={10.5} fontWeight={800}>C1</text>
        </g>
        <McqArrow x1={196} x2={346} y={62} top="H₃PO₄, Δ" bottom="Bredt’s Rule?" colored={colored} topRole="oxygen" fontSize={12} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Alkene?</text>
      </svg>
    );
  }
  if (key === 'u93-q4-sol') {
    return renderTwoLineSolution(
      'Bridgehead C1=C2 alkene is FORBIDDEN by Bredt’s rule (orthogonal p-orbitals!)',
      'Deprotonation at —CH₃ gives exocyclic 2-methylenenorbornane ✓'
    );
  }
  if (key === 'u93-q4-opt-a') return renderBadgeFormula('Exocyclic =CH₂ alkene forms', '2-Methylenenorbornane major', 'nucleophile', 'oxygen');
  if (key === 'u93-q4-opt-b') return renderBadgeFormula('Bridgehead C1=C2 forms major', 'Zaitsev trisubstituted alkene', 'hydrogen', 'muted');
  if (key === 'u93-q4-opt-c') return renderBadgeFormula('C2=C3 endocyclic disallowed', 'Non-bridgehead C2—C3 bond', 'hydrogen', 'muted');
  if (key === 'u93-q4-opt-d') return renderBadgeFormula('Zero dehydration occurs', 'Unreactive under acid/heat', 'muted', 'muted');

  /* ==================== CP3-5: CYCLIC SPIRO PINACOL ==================== */
  if (key === 'u93-q5-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <g transform="translate(114, 66)">
          <polygon points="-50,0 -36,-19 -14,-12 -14,12 -36,19" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-14} y1={0} x2={14} y2={0} stroke={ink.nucleophile} strokeWidth={2.2} />
          <polygon points="50,0 36,-19 14,-12 14,12 36,19" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-16} y={-20} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
          <text x={16} y={-20} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={196} x2={346} y={62} top="dil. H₂SO₄, Δ" bottom="Ring shift?" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Spiro Ketone?</text>
      </svg>
    );
  }
  if (key === 'u93-q5-sol') {
    return renderTwoLineSolution(
      '1,2-Ring bond shift expands a 5-ring → 6-ring around spiro center ✓',
      'Product: Spiro[4.5]decan-6-one (6-membered ketone fused to 5-ring)'
    );
  }
  if (key === 'u93-q5-opt-a') return renderBadgeFormula('Spiro[4.5]decan-6-one', '6-ring ketone fused to 5-ring', 'nucleophile', 'oxygen');
  if (key === 'u93-q5-opt-b') return renderBadgeFormula('Spiro[3.4]octan-1-one', '4-ring ketone fused to 5-ring', 'hydrogen', 'muted');
  if (key === 'u93-q5-opt-c') return renderBadgeFormula('Bicyclopent-1-en-1′-ol', 'Unrearranged enol product', 'hydrogen', 'muted');
  if (key === 'u93-q5-opt-d') return renderBadgeFormula('C1—C1′ cleavage to ketones', 'Oxidative C—C bond scission', 'muted', 'muted');

  /* ==================== CP3-6: COMBINED LUCAS + MnO2 + Br2 + IODOFORM ==================== */
  if (key === 'u93-q6-prompt') {
    return (
      <svg viewBox="0 0 520 124" className="block w-full max-w-[520px] h-auto mx-auto select-none">
        <McqSurfaceBg width={520} height={124} />
        <text x={106} y={66} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>C₄H₈O (X)</text>
        <McqArrow x1={180} x2={344} y={42} top="Lucas → Immediate" bottom="Br₂/CCl₄ → Decolorized" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={11} />
        <McqArrow x1={180} x2={344} y={90} top="MnO₂ → Ketone!" colored={colored} topRole="nitrogen" fontSize={11.5} />
        <text x={436} y={66} textAnchor="middle" fill={ink.muted} fontSize={13.5} fontWeight={800}>Structure X?</text>
      </svg>
    );
  }
  if (key === 'u93-q6-sol') {
    return renderTwoLineSolution(
      'CH₂=CH—CH(OH)—CH₃ (But-3-en-2-ol): DBE = 1, 2° allylic —OH ✓',
      'Gives immediate Lucas + MnO₂ ketone (CH₂=CHCOCH₃) + yellow CHI₃!'
    );
  }
  if (key === 'u93-q6-opt-a') return renderBadgeFormula('CH₂=CH—CH(OH)—CH₃', '2° Allylic alcohol (C₄H₈O)', 'nucleophile', 'oxygen');
  if (key === 'u93-q6-opt-b') return renderBadgeFormula('Allylic R⁺ → Immediate Lucas', 'Conjugated carbocation intermediate', 'nucleophile', 'nitrogen');
  if (key === 'u93-q6-opt-c') return renderBadgeFormula('I₂ / NaOH → Yellow CHI₃ (+)', 'Contains —CH(OH)CH₃ motif', 'oxygen', 'nitrogen');
  if (key === 'u93-q6-opt-d') return renderBadgeFormula('X must be a 3° alcohol', 'Requires 3° —OH carbon center', 'hydrogen', 'muted');

  return null;
}
