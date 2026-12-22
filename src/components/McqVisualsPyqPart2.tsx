import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Monochrome-until-reveal skeletal bond-line, kinetics plot & scheme SVG renderer
 * for Unit 9 Chapter-End Extra Practice Part 2 (PYQ-31 to PYQ-65).
 */
export function renderVisualPyqPart2(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-31: Benzene-1,2-diol ==================== */
  if (key === 'pyq31-prompt') {
    return (
      <svg viewBox="0 0 540 130" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={130} />
        <g transform="translate(182, 66)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-40} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={0} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">OH</text>
          <line x1={20.8} y1={-12} x2={36} y2={-21} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={40} y={-19} fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">OH</text>
        </g>
        <text x={346} y={70} textAnchor="middle" fill={ink.muted} fontSize={14.5} fontWeight={700} className="chem-text">
          Benzene-1,2-diol = ?
        </text>
      </svg>
    );
  }
  if (key === 'pyq31-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        {[
          { x: 105, name: 'Catechol (1,2)', ox: 19, oy: -11, lx: 34, ly: -19, labelAnchor: 'start' as const, active: true },
          { x: 300, name: 'Resorcinol (1,3)', ox: 19, oy: 11, lx: 34, ly: 23, labelAnchor: 'start' as const, active: false },
          { x: 495, name: 'Quinol (1,4)', ox: 0, oy: 22, lx: 0, ly: 39, labelAnchor: 'middle' as const, active: false },
        ].map((item) => (
          <g key={item.name} transform={`translate(${item.x}, 62)`}>
            <HexRing cx={0} cy={0} r={21} aromatic color={item.active ? solInk.nitrogen : solInk.carbon} />
            <line x1={0} y1={-21} x2={0} y2={-35} stroke={solInk.oxygen} strokeWidth={2} />
            <text x={0} y={-38} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            <line x1={item.ox} y1={item.oy} x2={item.ox * 1.65} y2={item.oy * 1.65} stroke={solInk.oxygen} strokeWidth={2} />
            <text x={item.lx} y={item.ly} textAnchor={item.labelAnchor} fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            <text x={0} y={56} textAnchor="middle" fill={item.active ? solInk.nitrogen : solInk.muted} fontSize={11.5} fontWeight={800}>
              {item.name}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== PYQ-32: Match Phenol reactions ==================== */
  if (key === 'pyq32-prompt') {
    return (
      <svg viewBox="0 0 600 178" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={178} />
        <text x={184} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List I (Reactants)</text>
        <text x={480} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List II (Product)</text>
        <line x1={24} y1={40} x2={576} y2={40} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <line x1={374} y1={16} x2={374} y2={166} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <g fontSize={12.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={30} y={64}>(A)  Phenol, Zn / Δ</text>
          <text x={30} y={94}>(B)  Phenol, CHCl₃, NaOH, HCl</text>
          <text x={30} y={124}>(C)  Phenol, CO₂, NaOH, HCl</text>
          <text x={30} y={154}>(D)  Phenol, Conc. HNO₃</text>

          <text x={392} y={64}>(I)   Salicylaldehyde</text>
          <text x={392} y={94}>(II)  Salicylic acid</text>
          <text x={392} y={124}>(III) Benzene</text>
          <text x={392} y={154}>(IV) Picric acid</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq32-sol') {
    return (
      <svg viewBox="0 0 660 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={132} />
        <text x={330} y={36} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          A (Zn/Δ) → Benzene (III)   ·   B (CHCl₃/NaOH) → Salicylaldehyde (I)
        </text>
        <text x={330} y={70} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          C (CO₂/NaOH/H⁺) → Salicylic acid (II)   ·   D (Conc. HNO₃) → Picric acid (IV)
        </text>
        <text x={330} y={104} textAnchor="middle" fill={solInk.nitrogen} fontSize={12} fontWeight={700}>
          Deoxygenation vs. ortho-Formylation (R–T) vs. ortho-Carboxylation (Kolbe) vs. 2,4,6-Trinitration
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-33: Highest boiling point ==================== */
  if (key === 'pyq33-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>Butan-1-ol (117 °C)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>Butanal (75 °C)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>Et₂O (35 °C)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.muted}>Butane (−0.5 °C)</tspan>
        </text>
        <text x={320} y={84} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Only CH₃(CH₂)₃—OH forms extensive intermolecular O—H···O hydrogen bonds
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-34: Alcohols nucleophiles & electrophiles ==================== */
  if (key === 'pyq34-sol') {
    return (
      <svg viewBox="0 0 640 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={128} />
        <text x={320} y={40} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nucleophile}>Nucleophile: R—ÖH (O—H breaks)</tspan>
          <tspan fill={solInk.muted}>   ·   </tspan>
          <tspan fill={solInk.oxygen}>Electrophile: R—O⁺H₂ (C—O breaks)</tspan>
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Active metals (Na, K, Al) prove O—H acidity (both true, R does not explain A)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-35: pKa phenol vs ethanol ==================== */
  if (key === 'pyq35-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={46} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>Phenol (pKₐ 10.0)</tspan>
          <tspan fill={solInk.nitrogen}> ≫ stronger acid than </tspan>
          <tspan fill={solInk.muted}>Ethanol (pKₐ 15.9)</tspan>
        </text>
        <text x={320} y={84} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={700}>
          Lower pKₐ = stronger acid (resonance-stabilized PhO⁻ vs. +I destabilized EtO⁻)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-36: Salicylaldehyde from phenol ==================== */
  if (key === 'pyq36-prompt') {
    return (
      <svg viewBox="0 0 540 126" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={126} />
        <g transform="translate(104, 68)">
          <HexRing cx={0} cy={0} r={23} aromatic color={ink.carbon} />
          <line x1={0} y1={-23} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={174} x2={342} y={68} top="Reagent ?" colored={colored} topRole="nucleophile" fontSize={13.5} />
        <g transform="translate(412, 68)">
          <HexRing cx={0} cy={0} r={23} aromatic color={ink.carbon} />
          <line x1={0} y1={-23} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-41} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">OH</text>
          <line x1={20} y1={-11.5} x2={36} y2={-20} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={38} y={-17} fill={ink.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">CHO</text>
        </g>
      </svg>
    );
  }
  if (key.startsWith('pyq36-opt-')) {
    return (
      <svg viewBox="0 0 230 92" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        {key === 'pyq36-opt-a' && (
          <text x={115} y={52} textAnchor="middle" fill={ink.nucleophile} fontSize={15} fontWeight={800} className="chem-text">
            HCCl₃ , NaOH
          </text>
        )}
        {key === 'pyq36-opt-b' && (
          <text x={115} y={52} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
            O=C=O , NaOH
          </text>
        )}
        {key === 'pyq36-opt-c' && (
          <g transform="translate(88, 60)">
            <VDoubleBond x={0} y1={0} y2={-22} color={ink.oxygen} gap={4} />
            <text x={0} y={-26} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
            <line x1={0} y1={0} x2={-24} y2={14} stroke={ink.carbon} strokeWidth={2} />
            <text x={-32} y={20} textAnchor="end" fill={ink.hydrogen} fontSize={14} fontWeight={800} className="chem-text">H</text>
            <line x1={0} y1={0} x2={24} y2={14} stroke={ink.carbon} strokeWidth={2} />
            <text x={28} y={20} fill={ink.nucleophile} fontSize={14} fontWeight={800} className="chem-text">Cl, NaOH</text>
          </g>
        )}
        {key === 'pyq36-opt-d' && (
          <text x={115} y={52} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
            CCl₄ , NaOH
          </text>
        )}
      </svg>
    );
  }
  if (key === 'pyq36-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(88, 70)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={154} x2={346} y={70} top="HCCl₃, NaOH → :CCl₂" bottom="then H₃O⁺" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <g transform="translate(418, 70)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={19} y1={-11} x2={36} y2={-20} stroke={solInk.nitrogen} strokeWidth={2} />
          <text x={40} y={-17} fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">CHO (salicylaldehyde)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-37: Reimer-Tiemann IUPAC name ==================== */
  if (key === 'pyq37-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <g transform="translate(110, 66)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={174} x2={358} y={66} top="(i) CHCl₃, NaOH" bottom="(ii) H⁺ / H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <text x={442} y={71} textAnchor="middle" fill={ink.muted} fontSize={14.5} fontWeight={800} className="chem-text">IUPAC name?</text>
      </svg>
    );
  }
  if (key === 'pyq37-sol') {
    return (
      <svg viewBox="0 0 600 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={128} />
        <g transform="translate(132, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH (C2)</text>
          <line x1={19} y1={-11} x2={36} y2={-20} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={40} y={-17} fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">CHO (C1)</text>
        </g>
        <text x={392} y={72} textAnchor="middle" fill={solInk.nitrogen} fontSize={14.5} fontWeight={800}>
          2-Hydroxybenzaldehyde (✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-38: Match pKa table ==================== */
  if (key === 'pyq38-prompt') {
    return (
      <svg viewBox="0 0 540 178" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={178} />
        <text x={160} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List I (Compound)</text>
        <text x={410} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List II (pKₐ value)</text>
        <line x1={24} y1={40} x2={516} y2={40} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <line x1={296} y1={16} x2={296} y2={166} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <g fontSize={12.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={44} y={64}>(A)  Ethanol</text>
          <text x={44} y={94}>(B)  Phenol</text>
          <text x={44} y={124}>(C)  m-Nitrophenol</text>
          <text x={44} y={154}>(D)  p-Nitrophenol</text>

          <text x={352} y={64}>(I)   10.0</text>
          <text x={352} y={94}>(II)  15.9</text>
          <text x={352} y={124}>(III) 7.1</text>
          <text x={352} y={154}>(IV) 8.3</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq38-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>p-NO₂ (7.1)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nucleophile}>m-NO₂ (8.3)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.oxygen}>Phenol (10.0)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.carbon}>Ethanol (15.9)</tspan>
        </text>
        <text x={320} y={84} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          para −M + −I (strongest) beats meta −I alone, far stronger than alkoxide EtO⁻
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-39: p-EtO-C6H4-CH=CH2 + excess conc HBr ==================== */
  if (key === 'pyq39-prompt') {
    return (
      <svg viewBox="0 0 540 134" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={134} />
        <g transform="translate(114, 67)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={4} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">O—CH₂CH₃</text>
          <line x1={0} y1={22} x2={0} y2={35} stroke={ink.carbon} strokeWidth={2} />
          <text x={4} y={49} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">CH=CH₂</text>
        </g>
        <McqArrow x1={212} x2={382} y={67} top="conc. HBr (excess)" bottom="Heat (Δ)" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={12.5} />
        <text x={436} y={72} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800} className="chem-text">(P)</text>
      </svg>
    );
  }
  if (key.startsWith('pyq39-opt-')) {
    const topGrp = key === 'pyq39-opt-b' || key === 'pyq39-opt-d' ? 'Br' : 'OH';
    const topCol = topGrp === 'Br' ? ink.nucleophile : ink.oxygen;
    const botGrp = key === 'pyq39-opt-a' || key === 'pyq39-opt-d' ? 'CH₂CH₂Br' : 'CH(Br)CH₃';
    return (
      <svg viewBox="0 0 220 120" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(110, 60)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-33} stroke={topCol} strokeWidth={2} />
          <text x={0} y={-36} textAnchor="middle" fill={topCol} fontSize={13} fontWeight={800} className="chem-text">{topGrp}</text>
          <line x1={0} y1={21} x2={0} y2={33} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={46} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">{botGrp}</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq39-sol') {
    return (
      <svg viewBox="0 0 600 134" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={134} />
        <g transform="translate(96, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-33} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={2} y={-37} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O—Et</text>
          <line x1={0} y1={21} x2={0} y2={33} stroke={solInk.carbon} strokeWidth={2} />
          <text x={2} y={46} textAnchor="middle" fill={solInk.carbon} fontSize={12.5} fontWeight={800} className="chem-text">CH=CH₂</text>
        </g>
        <McqArrow x1={174} x2={340} y={68} top="HBr (excess), Δ" bottom="Ar—O inert + benzylic C⁺" colored={true} topRole="nucleophile" bottomRole="electrons" fontSize={11.5} />
        <g transform="translate(426, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-33} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
          <line x1={0} y1={21} x2={0} y2={33} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={0} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">CH(Br)CH₃</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-40: t-Bu-O-Ph + HI ==================== */
  if (key === 'pyq40-prompt') {
    return (
      <svg viewBox="0 0 540 130" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={130} />
        <g transform="translate(94, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={19} y1={-11} x2={35} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <text x={45} y={-16} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800} className="chem-text">O</text>
          <line x1={55} y1={-20} x2={80} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <line x1={68} y1={-20} x2={92} y2={-20} stroke={ink.carbon} strokeWidth={2} />
          <line x1={80} y1={-32} x2={80} y2={-8} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={230} x2={376} y={68} top="HI" colored={colored} topRole="nucleophile" fontSize={14} />
        <text x={442} y={72} textAnchor="middle" fill={ink.muted} fontSize={14.5} fontWeight={800} className="chem-text">Mixture?</text>
      </svg>
    );
  }
  if (key.startsWith('pyq40-opt-')) {
    const arGrp = key === 'pyq40-opt-a' || key === 'pyq40-opt-c' ? 'I' : 'OH';
    const arCol = arGrp === 'I' ? ink.nucleophile : ink.oxygen;
    const alkGrp = key === 'pyq40-opt-a' || key === 'pyq40-opt-d' ? '(CH₃)₃C—I' : '(CH₃)₃C—OH';
    return (
      <svg viewBox="0 0 250 112" className="block w-full max-w-[238px] h-auto mx-auto select-none">
        <g transform="translate(46, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={arCol} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle" fill={arCol} fontSize={13} fontWeight={800} className="chem-text">{arGrp}</text>
        </g>
        <text x={152} y={70} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          + {alkGrp}
        </text>
      </svg>
    );
  }
  if (key === 'pyq40-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(70, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={18} y1={-10} x2={34} y2={-19} stroke={solInk.carbon} strokeWidth={2} />
          <text x={44} y={-15} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">O</text>
          <line x1={52} y1={-26} x2={52} y2={-6} stroke={solInk.hydrogen} strokeWidth={2} strokeDasharray="3 3" />
          <text x={82} y={-15} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800} className="chem-text">C(CH₃)₃</text>
        </g>
        <McqArrow x1={216} x2={348} y={68} top="HI (Sₙ1)" bottom="3° C⁺ stability" colored={true} topRole="nucleophile" bottomRole="electrons" fontSize={12} />
        <g transform="translate(396, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={solInk.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-33} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-36} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
        </g>
        <text x={498} y={73} textAnchor="middle" fill={solInk.nucleophile} fontSize={14} fontWeight={800} className="chem-text">
          + (CH₃)₃C—I
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-41: Match Phenol reactions ==================== */
  if (key === 'pyq41-prompt') {
    return (
      <svg viewBox="0 0 640 184" className="block w-full max-w-[640px] h-auto mx-auto select-none">
        <McqSurfaceBg width={640} height={184} />
        <text x={160} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List I (Phenol transformation)</text>
        <text x={464} y={30} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List II (Reagent(s))</text>
        <line x1={20} y1={40} x2={620} y2={40} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <line x1={302} y1={16} x2={302} y2={170} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.2} />
        <g fontSize={12.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={28} y={64}>(A)  Phenol → Salicylic acid</text>
          <text x={28} y={96}>(B)  Phenol → Salicylaldehyde</text>
          <text x={28} y={128}>(C)  Phenol → p-Benzoquinone</text>
          <text x={28} y={160}>(D)  Phenol → Anisole</text>

          <text x={318} y={64}>(I)   Na₂Cr₂O₇, H₂SO₄</text>
          <text x={318} y={96}>(II)  (i) NaOH  (ii) CH₃Cl</text>
          <text x={318} y={128}>(III) (i) NaOH, CHCl₃  (ii) NaOH  (iii) HCl</text>
          <text x={318} y={160}>(IV) (i) NaOH  (ii) CO₂  (iii) HCl</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq41-sol') {
    return (
      <svg viewBox="0 0 600 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={128} />
        <text x={300} y={40} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>A (Salicylic acid) → IV</tspan>
          <tspan fill={solInk.muted}>   ·   </tspan>
          <tspan fill={solInk.nucleophile}>B (Salicylaldehyde) → III</tspan>
        </text>
        <text x={300} y={76} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.electrons}>C (p-Benzoquinone) → I</tspan>
          <tspan fill={solInk.muted}>   ·   </tspan>
          <tspan fill={solInk.nitrogen}>D (Anisole) → II</tspan>
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-42: Styrene -> HBO -> HBr -> Mg/HCHO ==================== */
  if (key === 'pyq42-prompt') {
    return (
      <svg viewBox="0 0 560 126" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={126} />
        <text x={94} y={70} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
          Ph—CH=CH₂
        </text>
        <McqArrow x1={174} x2={418} y={66} top="(i) BH₃  (ii) H₂O₂, OH⁻" bottom="(iii) HBr  (iv) Mg/Et₂O, HCHO/H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <text x={474} y={70} textAnchor="middle" fill={ink.muted} fontSize={16.5} fontWeight={800} className="chem-text">A</text>
      </svg>
    );
  }
  if (key.startsWith('pyq42-opt-')) {
    const labelMap: Record<string, string> = {
      'pyq42-opt-a': 'Ph—CH(CH₃)—CH₂OH',
      'pyq42-opt-b': 'Ph—CH(CH₃)₂',
      'pyq42-opt-c': 'Ph—CH₂—CH₂—CH₂—OH',
      'pyq42-opt-d': 'Ph—CH₂—CH₂—CH₃',
    };
    return (
      <svg viewBox="0 0 240 84" className="block w-full max-w-[228px] h-auto mx-auto select-none">
        <text x={120} y={48} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          {labelMap[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq42-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.carbon}>PhCH=CH₂</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nucleophile}>PhCH₂CH₂OH (anti-M)</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.oxygen}>PhCH₂CH₂Br</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nitrogen}>PhCH₂CH₂CH₂OH</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={700}>
          Grignard addition to HCHO extends the carbon chain by one —CH₂OH unit
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-43: Nitrophenol acidity & Lucas EtOH ==================== */
  if (key === 'pyq43-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>Acidity: p-NO₂ (7.15) &gt; o-NO₂ (7.23, H-bond) &gt; m-NO₂ (8.35)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>
          1° Ethanol shows NO immediate turbidity with Lucas reagent (ZnCl₂/HCl)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-44: 5 compounds acidity ==================== */
  if (key === 'pyq44-prompt') {
    return (
      <svg viewBox="0 0 580 138" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={138} />
        <text x={68} y={62} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">A: Bu—OH</text>
        {[
          { x: 184, lbl: 'B', left: 'O₂N', bot: '' },
          { x: 294, lbl: 'C', left: 'MeO', bot: '' },
          { x: 392, lbl: 'D', left: '', bot: '' },
          { x: 496, lbl: 'E', left: 'O₂N', bot: 'NO₂' },
        ].map((item) => (
          <g key={item.lbl} transform={`translate(${item.x}, 58)`}>
            <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
            <line x1={19 * 0.866} y1={-9.5} x2={27} y2={-15} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={29} y={-12} fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">OH</text>
            {item.left && (
              <>
                <line x1={-19 * 0.866} y1={9.5} x2={-28} y2={15} stroke={ink.nitrogen} strokeWidth={1.8} />
                <text x={-31} y={19} textAnchor="end" fill={ink.nitrogen} fontSize={11} fontWeight={800} className="chem-text">{item.left}</text>
              </>
            )}
            {item.bot && (
              <>
                <line x1={0} y1={19} x2={0} y2={30} stroke={ink.nitrogen} strokeWidth={1.8} />
                <text x={0} y={41} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={800} className="chem-text">{item.bot}</text>
              </>
            )}
            <text x={0} y={62} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>{item.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'pyq44-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={13} fontWeight={800} className="chem-text">
          <tspan fill={solInk.muted}>A: BuOH (16)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.oxygen}>C: p-MeO (10.2)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.carbon}>D: PhOH (10.0)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nucleophile}>B: p-NO₂ (7.1)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nitrogen}>E: 2,4-(NO₂)₂ (4.1)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={700}>
          p-OMe (+M &gt; −I) lowers acidity slightly below parent phenol
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-45: CH2=CH-CN + HO-CH2-CH2-SH ==================== */
  if (key === 'pyq45-prompt') {
    return (
      <svg viewBox="0 0 540 126" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={126} />
        <text x={110} y={72} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
          CH₂=CH—CN
        </text>
        <McqArrow x1={194} x2={382} y={68} top="HO—CH₂—CH₂—SH" colored={colored} topRole="nucleophile" fontSize={13} />
        <text x={448} y={72} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">Major?</text>
      </svg>
    );
  }
  if (key.startsWith('pyq45-opt-')) {
    const map: Record<string, string> = {
      'pyq45-opt-a': 'HS—CH₂CH₂—O—CH₂CH₂—CN',
      'pyq45-opt-b': 'HO—CH₂CH₂—S—CH₂CH₂—CN',
      'pyq45-opt-c': 'CH₂=CH—C(=NH)—O—CH₂CH₂SH',
      'pyq45-opt-d': 'CH₂=CH—C(=NH)—S—CH₂CH₂OH',
    };
    return (
      <svg viewBox="0 0 260 84" className="block w-full max-w-[248px] h-auto mx-auto select-none">
        <text x={130} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          {map[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq45-sol') {
    return (
      <svg viewBox="0 0 640 126" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={126} />
        <text x={320} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>HO</tspan>
          <tspan fill={solInk.carbon}>—CH₂—CH₂—</tspan>
          <tspan fill={solInk.nucleophile}>SH</tspan>
          <tspan fill={solInk.muted}>  +  CH₂=CH—CN  →  </tspan>
          <tspan fill={solInk.oxygen}>HO</tspan>
          <tspan fill={solInk.carbon}>—CH₂CH₂—</tspan>
          <tspan fill={solInk.nucleophile}>S</tspan>
          <tspan fill={solInk.carbon}>—CH₂CH₂CN</tspan>
        </text>
        <text x={320} y={84} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Softer, stronger —SH nucleophile selectively does 1,4-Michael addition at β-C
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-46: o-Cl vs p-F vs m-Et phenol ==================== */
  if (key === 'pyq46-prompt') {
    return (
      <svg viewBox="0 0 540 138" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={138} />
        {/* A: o-chlorophenol */}
        <g transform="translate(124, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={18.2} y1={-10.5} x2={31} y2={-18} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={34} y={-15} fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">Cl</text>
          <text x={0} y={52} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>A</text>
        </g>
        {/* B: p-fluorophenol */}
        <g transform="translate(270, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={0} y1={21} x2={0} y2={33} stroke={ink.nucleophile} strokeWidth={2} />
          <text x={0} y={45} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">F</text>
          <text x={-32} y={52} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>B</text>
        </g>
        {/* C: m-ethylphenol */}
        <g transform="translate(416, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <polyline points="18.2,10.5 32,18 44,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <text x={58} y={13} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">CH₃</text>
          <text x={0} y={52} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>C</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq46-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>o-Cl (pKₐ 8.56, close −I)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>p-F (pKₐ 9.89, −I offset by +M)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.oxygen}>m-Et (+I)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          F &gt; Cl in −I is true, yet does NOT explain why ortho-Cl outperforms para-F
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-47: 2,5-dimethylphenol + NaNO2/HCl -> NH4SH ==================== */
  if (key === 'pyq47-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={21} x2={0} y2={35} stroke={ink.carbon} strokeWidth={2} />
          <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
          <text x={35} y={24} fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={174} x2={278} y={66} top="NaNO₂" bottom="HCl" colored={colored} topRole="nitrogen" bottomRole="hydrogen" fontSize={12} />
        <text x={300} y={71} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800} className="chem-text">A</text>
        <McqArrow x1={322} x2={426} y={66} top="NH₄SH" bottom="H₂O" colored={colored} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <text x={464} y={71} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">B (Maj)</text>
      </svg>
    );
  }
  if (key.startsWith('pyq47-opt-')) {
    return (
      <svg viewBox="0 0 220 124" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(110, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={21} x2={0} y2={35} stroke={ink.carbon} strokeWidth={2} />
          {key === 'pyq47-opt-a' && (
            <>
              <line x1={-18.2} y1={-10.5} x2={-32} y2={-18} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={-35} y={-15} textAnchor="end" fill={ink.nitrogen} fontSize={12.5} fontWeight={800} className="chem-text">NH₂</text>
              <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={24} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            </>
          )}
          {key === 'pyq47-opt-b' && (
            <>
              <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={35} y={24} fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">SH</text>
            </>
          )}
          {key === 'pyq47-opt-c' && (
            <>
              <line x1={-18.2} y1={-10.5} x2={-32} y2={-18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-35} y={-15} textAnchor="end" fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">HS</text>
              <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={24} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq47-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={solInk.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={0} y1={20} x2={0} y2={32} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={17.3} y1={10} x2={29} y2={17} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={32} y={22} fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={164} x2={288} y={66} top="NaNO₂ / HCl" bottom="para-NO⁺" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={11.5} />
        <text x={326} y={71} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800}>4-NO phenol</text>
        <McqArrow x1={368} x2={466} y={66} top="NH₄SH" bottom="−N=O → −NH₂" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={11.5} />
        <g transform="translate(522, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={solInk.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={0} y1={20} x2={0} y2={32} stroke={solInk.carbon} strokeWidth={2} />
          <line x1={-17.3} y1={-10} x2={-28} y2={-16} stroke={solInk.nitrogen} strokeWidth={2} />
          <text x={-30} y={-13} textAnchor="end" fill={solInk.nitrogen} fontSize={12} fontWeight={800} className="chem-text">NH₂</text>
          <line x1={17.3} y1={10} x2={28} y2={16} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={30} y={22} fill={solInk.oxygen} fontSize={12} fontWeight={800} className="chem-text">OH</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-48: Butan-2-ol + NaI/H3PO4 -> Mg -> D2O ==================== */
  if (key === 'pyq48-prompt') {
    return (
      <svg viewBox="0 0 560 124" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={124} />
        <text x={112} y={68} textAnchor="middle" fill={ink.carbon} fontSize={14.5} fontWeight={800} className="chem-text">
          CH₃—CH₂—CH(OH)—CH₃
        </text>
        <McqArrow x1={216} x2={416} y={64} top="(i) NaI, H₃PO₄  (ii) Mg, ether" bottom="(iii) D₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        <text x={476} y={68} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800} className="chem-text">[X]</text>
      </svg>
    );
  }
  if (key.startsWith('pyq48-opt-')) {
    const map: Record<string, string> = {
      'pyq48-opt-a': 'CH₃—CH₂—CH(OH)—CH₃',
      'pyq48-opt-b': 'CH₃—CH₂—CH(D)—CH₃',
      'pyq48-opt-c': 'CH₃—CH=CH—CH₃',
      'pyq48-opt-d': 'CH₃—CH₂—CH=CH₂',
    };
    return (
      <svg viewBox="0 0 240 84" className="block w-full max-w-[228px] h-auto mx-auto select-none">
        <text x={120} y={48} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          {map[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq48-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>sec-BuOH</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nucleophile}>sec-Bu—I</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.electrons}>sec-Bu—MgI</tspan>
          <tspan fill={solInk.muted}> + D₂O → </tspan>
          <tspan fill={solInk.hydrogen}>CH₃CH₂CH(D)CH₃</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Grignard carbanion at C2 abstracts D⁺ cleanly from D₂O
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-49: Fused tetralin / chroman EAS ==================== */
  if (key === 'pyq49-prompt') {
    const drawTetralin = (
      x: number,
      lbl: string,
      topGroup: 'right-oh' | 'left-oh' | 'right-oxo' | 'chroman-oh'
    ) => {
      const r = 19;
      const dx = r * 0.866;
      const dy = r * 0.5;
      const rx = dx * 2;
      return (
        <g key={lbl} transform={`translate(${x}, 62)`}>
          <HexRing cx={0} cy={0} r={r} aromatic color={ink.carbon} />
          {/* Fused right ring */}
          {topGroup === 'chroman-oh' ? (
            <>
              <polyline
                points={`${dx},${-dy} ${dx * 1.68},${-dy * 1.62}`}
                fill="none"
                stroke={ink.carbon}
                strokeWidth={2}
              />
              <text x={rx} y={-r + 5} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">O</text>
              <polyline
                points={`${rx + 6},${-r + 4} ${rx + dx},${-dy} ${rx + dx},${dy} ${rx},${r} ${dx},${dy}`}
                fill="none"
                stroke={ink.carbon}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </>
          ) : (
            <polyline
              points={`${dx},${-dy} ${rx},${-r} ${rx + dx},${-dy} ${rx + dx},${dy} ${rx},${r} ${dx},${dy}`}
              fill="none"
              stroke={ink.carbon}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          )}
          {(topGroup === 'left-oh' || topGroup === 'chroman-oh') && (
            <>
              <line x1={0} y1={-r} x2={0} y2={-r - 12} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-r - 15} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            </>
          )}
          {topGroup === 'right-oh' && (
            <>
              <line x1={rx} y1={-r} x2={rx} y2={-r - 12} stroke={ink.oxygen} strokeWidth={2} />
              <text x={rx} y={-r - 15} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            </>
          )}
          {topGroup === 'right-oxo' && (
            <>
              <VDoubleBond x={rx} y1={-r} y2={-r - 13} color={ink.oxygen} gap={4} />
              <text x={rx} y={-r - 16} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O</text>
            </>
          )}
          <text x={rx / 2} y={42} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>{lbl}</text>
        </g>
      );
    };
    return (
      <svg viewBox="0 0 560 124" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={124} />
        {drawTetralin(68, 'a', 'right-oh')}
        {drawTetralin(198, 'b', 'left-oh')}
        {drawTetralin(328, 'c', 'right-oxo')}
        {drawTetralin(456, 'd', 'chroman-oh')}
      </svg>
    );
  }
  if (key === 'pyq49-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={13} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>c (Ar—C=O, −M)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.carbon}>a (Ar—CH(OH), +I)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nucleophile}>b (Ar—OH, 1× +M)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nitrogen}>d (Ar—OH + Ar—O—, 2× +M)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={700}>
          More π-donating oxygens directly bonded to the benzene ring = faster EAS rate
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-50: 5 hydroxyl compounds acidity ==================== */
  if (key === 'pyq50-prompt') {
    return (
      <svg viewBox="0 0 580 126" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={126} />
        <text x={82} y={48} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">A: CH₃OH</text>
        <text x={82} y={84} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">B: (CH₃)₃COH</text>
        {[
          { x: 220, lbl: 'C', left: '' },
          { x: 356, lbl: 'D', left: 'MeO' },
          { x: 492, lbl: 'E', left: 'O₂N' },
        ].map((item) => (
          <g key={item.lbl} transform={`translate(${item.x}, 54)`}>
            <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
            <line x1={19} y1={0} x2={30} y2={0} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={32} y={5} fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">OH</text>
            {item.left && (
              <>
                <line x1={-19} y1={0} x2={-28} y2={0} stroke={ink.nucleophile} strokeWidth={1.8} />
                <text x={-31} y={5} textAnchor="end" fill={ink.nucleophile} fontSize={11.5} fontWeight={800} className="chem-text">{item.left}</text>
              </>
            )}
            <text x={0} y={44} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>{item.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'pyq50-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={13} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>E: p-NO₂ (7.1)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>C: PhOH (10.0)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.oxygen}>D: p-OMe (10.2)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>A: MeOH (15.5) &gt; B: t-BuOH (18)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Phenols outrank aliphatic alcohols; MeO⁻ beats sterically hindered +I t-BuO⁻
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-51: Non-alcohol synthesis ==================== */
  if (key === 'pyq51-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>R₂C=CR′₂ + O₃, Zn/H₂O → R₂C=O + O=CR′₂ (Aldehydes / Ketones)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          HBO, Ketone + RMgBr, and R—X + aq. NaOH all synthesize alcohols cleanly
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-52: Williamson Anisole ==================== */
  if (key === 'pyq52-prompt') {
    return (
      <svg viewBox="0 0 540 120" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={120} />
        <g transform="translate(360, 62)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={18.2} y1={-10.5} x2={34} y2={-19} stroke={ink.oxygen} strokeWidth={2} />
          <text x={37} y={-16} fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">O—CH₃ (Anisole)</text>
        </g>
        <text x={156} y={66} textAnchor="middle" fill={ink.nucleophile} fontSize={14} fontWeight={800} className="chem-text">
          Suitable Williamson pair →
        </text>
      </svg>
    );
  }
  if (key === 'pyq52-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>PhO⁻ Na⁺</tspan>
          <tspan fill={solInk.muted}> + </tspan>
          <tspan fill={solInk.nucleophile}>CH₃—Br (sp³ Sₙ2 ✓)</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nitrogen}>Ph—O—CH₃ + NaBr</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={700}>
          Ph—Br + MeO⁻ fails: aryl C(sp²)—Br cannot undergo backside Sₙ2
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-53: Butan-1-ol vs Ethoxyethane b.p. ==================== */
  if (key === 'pyq53-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>R—O—H ··· O(H)—R ··· O(H)—R</tspan>
          <tspan fill={solInk.nitrogen}>  (Intermolecular H-bonding = 117 °C ✓)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Both Assertion A and Reason R are true, and H-bonding directly explains A
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-54: Water gas + Co catalyst ==================== */
  if (key === 'pyq54-prompt') {
    return (
      <svg viewBox="0 0 540 116" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={116} />
        <text x={118} y={64} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
          (CO + H₂) + H₂
        </text>
        <McqArrow x1={210} x2={366} y={60} top="Co catalyst, Δ, P" colored={colored} topRole="nucleophile" fontSize={12.5} />
        <text x={436} y={64} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">Product?</text>
      </svg>
    );
  }
  if (key === 'pyq54-sol') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={300} y={46} textAnchor="middle" fontSize={14.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.carbon}>CO(g) + 2 H₂(g)</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nitrogen}>CH₃OH (Methanol / Wood Spirit)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          1 carbon in CO → C₁ alcohol (methanol); no C—C bond formation
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-55: Strongest acid (m-substituted phenols) ==================== */
  if (key.startsWith('pyq55-opt-')) {
    const subMap: Record<string, string> = {
      'pyq55-opt-a': 'CH₃',
      'pyq55-opt-b': 'NO₂',
      'pyq55-opt-c': '',
      'pyq55-opt-d': 'Cl',
    };
    const sub = subMap[key];
    return (
      <svg viewBox="0 0 220 116" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          {sub && (
            <>
              <line x1={17.3} y1={10} x2={30} y2={17} stroke={key === 'pyq55-opt-b' ? ink.nitrogen : ink.carbon} strokeWidth={2} />
              <text x={33} y={22} fill={key === 'pyq55-opt-b' ? ink.nitrogen : ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">{sub}</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq55-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>m-NO₂ (pKₐ 8.3)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>m-Cl (9.0)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>Phenol (10.0)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.oxygen}>m-CH₃ (10.1)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Inductive stabilization from meta: −NO₂ (−I strongest) wins clearly
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-56: Kinetics graph Ph3C-Cl + OH- ==================== */
  if (key === 'pyq56-prompt') {
    return (
      <svg viewBox="0 0 540 122" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={122} />
        <text x={118} y={68} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800} className="chem-text">
          (C₆H₅)₃C—Cl
        </text>
        <McqArrow x1={194} x2={348} y={64} top="OH⁻" bottom="Pyridine" colored={colored} topRole="nucleophile" bottomRole="nitrogen" fontSize={12.5} />
        <text x={436} y={68} textAnchor="middle" fill={ink.oxygen} fontSize={15} fontWeight={800} className="chem-text">
          (C₆H₅)₃C—OH
        </text>
      </svg>
    );
  }
  if (key.startsWith('pyq56-opt-')) {
    const xLblMap: Record<string, string> = {
      'pyq56-opt-a': '[(C₆H₅)₃C—Cl]',
      'pyq56-opt-b': '[OH⁻]',
      'pyq56-opt-c': '[Pyridine]',
      'pyq56-opt-d': '[(C₆H₅)₃C—Cl]',
    };
    const flat = key === 'pyq56-opt-d';
    return (
      <svg viewBox="0 0 230 118" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        {/* Axes */}
        <polyline points="62,16 62,88 188,88" fill="none" stroke={ink.carbon} strokeWidth={2} />
        <polyline points="57,23 62,15 67,23" fill="none" stroke={ink.carbon} strokeWidth={1.8} />
        <polyline points="181,83 189,88 181,93" fill="none" stroke={ink.carbon} strokeWidth={1.8} />
        <text x={42} y={54} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>rate</text>
        <text x={125} y={107} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800} className="chem-text">
          {xLblMap[key]}
        </text>
        {flat ? (
          <line x1={62} y1={52} x2={174} y2={52} stroke={ink.nucleophile} strokeWidth={2.4} />
        ) : (
          <line x1={62} y1={88} x2={172} y2={24} stroke={ink.nucleophile} strokeWidth={2.4} />
        )}
      </svg>
    );
  }
  if (key === 'pyq56-sol') {
    return (
      <svg viewBox="0 0 600 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={128} />
        <text x={300} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.electrons}>Ph₃C—Cl  (slow Sₙ1) → Ph₃C⁺ + Cl⁻</tspan>
          <tspan fill={solInk.muted}>   ⇒   </tspan>
          <tspan fill={solInk.nucleophile}>Rate = k[Ph₃C—Cl]¹</tspan>
        </text>
        <text x={300} y={84} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Linear through origin vs. [(C₆H₅)₃C—Cl]; zero-order (flat) vs. [OH⁻] and [Pyridine]
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-57: Dehydration rate of 4 alcohols ==================== */
  if (key === 'pyq57-prompt') {
    const r = 19;
    const dx = r * 0.866;
    const dy = r * 0.5;
    return (
      <svg viewBox="0 0 560 124" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={124} />
        {/* a: phenol */}
        <g transform="translate(86, 56)">
          <HexRing cx={0} cy={0} r={r} aromatic color={ink.carbon} />
          <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy} stroke={ink.oxygen} strokeWidth={2} />
          <text x={dx + 17} y={-dy + 4} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <text x={0} y={42} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>a</text>
        </g>
        {/* b: cyclohexa-2,4-dien-1-ol */}
        <g transform="translate(216, 56)">
          <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
          <line x1={-dx + 3.5} y1={-dy + 1} x2={-dx + 3.5} y2={dy - 1} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={dx - 2} y1={dy - 2} x2={1} y2={r - 3.5} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy} stroke={ink.oxygen} strokeWidth={2} />
          <text x={dx + 17} y={-dy + 4} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <text x={0} y={42} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>b</text>
        </g>
        {/* c: cyclohexanol */}
        <g transform="translate(346, 56)">
          <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
          <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy} stroke={ink.oxygen} strokeWidth={2} />
          <text x={dx + 17} y={-dy + 4} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <text x={0} y={42} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>c</text>
        </g>
        {/* d: cyclohex-2-en-1-ol */}
        <g transform="translate(472, 56)">
          <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
          <line x1={-dx + 3.5} y1={-dy + 1} x2={-dx + 3.5} y2={dy - 1} stroke={ink.carbon} strokeWidth={1.8} />
          <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy} stroke={ink.oxygen} strokeWidth={2} />
          <text x={dx + 17} y={-dy + 4} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <text x={0} y={42} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800}>d</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq57-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>b (→ Benzene, aromatic!)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>d (allylic C⁺)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>c (2° C⁺)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.oxygen}>a (Phenol: inert)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Driving force toward 6π aromaticity makes b dehydrate fastest; Ph—OH does not dehydrate
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-58: C6H6O + Br2 in CS2 ==================== */
  if (key === 'pyq58-prompt') {
    return (
      <svg viewBox="0 0 540 122" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={122} />
        <text x={112} y={65} textAnchor="middle" fill={ink.carbon} fontSize={14.5} fontWeight={800} className="chem-text">
          C₆H₆O (sooty flame)
        </text>
        <McqArrow x1={216} x2={382} y={62} top="Br₂ / low-polarity solvent" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={450} y={66} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">B (major)</text>
      </svg>
    );
  }
  if (key.startsWith('pyq58-opt-')) {
    return (
      <svg viewBox="0 0 230 122" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          {key === 'pyq58-opt-a' && (
            <>
              <line x1={0} y1={-20} x2={0} y2={-32} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">Br</text>
              <line x1={17.3} y1={-10} x2={29} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={32} y={-14} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            </>
          )}
          {key === 'pyq58-opt-b' && (
            <>
              <line x1={0} y1={-20} x2={0} y2={-32} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.nucleophile} fontSize={12} fontWeight={800} className="chem-text">Br</text>
              <line x1={17.3} y1={-10} x2={29} y2={-17} stroke={ink.carbon} strokeWidth={2} />
              <text x={32} y={-14} fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">CH₂CH₃</text>
              <line x1={-17.3} y1={10} x2={-29} y2={16} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-31} y={20} textAnchor="end" fill={ink.nucleophile} fontSize={12} fontWeight={800} className="chem-text">Br</text>
            </>
          )}
          {key === 'pyq58-opt-c' && (
            <>
              <line x1={17.3} y1={-10} x2={29} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={32} y={-14} fill={ink.oxygen} fontSize={11} fontWeight={800} className="chem-text">OCH₂CH₂Br</text>
            </>
          )}
          {key === 'pyq58-opt-d' && (
            <>
              <line x1={0} y1={-20} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
              <line x1={0} y1={20} x2={0} y2={32} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={0} y={44} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">Br</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq58-sol') {
    return (
      <svg viewBox="0 0 600 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={128} />
        <g transform="translate(108, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={solInk.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={164} x2={348} y={66} top="Br₂ / CS₂ (273 K)" bottom="no phenoxide ionization" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={12} />
        <g transform="translate(426, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={solInk.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={0} y={-35} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={0} y1={20} x2={0} y2={32} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={0} y={44} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">Br (major para)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-59: pKa order of para phenols ==================== */
  if (key === 'pyq59-prompt') {
    const items = [
      { x: 100, lbl: 'a', sub: '' },
      { x: 230, lbl: 'b', sub: 'N(CH₃)₂' },
      { x: 360, lbl: 'c', sub: 'NO₂' },
      { x: 486, lbl: 'd', sub: 'CH(CH₃)₂' },
    ];
    return (
      <svg viewBox="0 0 580 140" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={140} />
        {items.map((item) => (
          <g key={item.lbl} transform={`translate(${item.x}, 60)`}>
            <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
            <line x1={0} y1={-19} x2={0} y2={-31} stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
            {item.sub && (
              <>
                <line x1={0} y1={19} x2={0} y2={30} stroke={item.lbl === 'c' ? ink.nitrogen : ink.carbon} strokeWidth={2} />
                <text x={0} y={42} textAnchor="middle" fill={item.lbl === 'c' ? ink.nitrogen : ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">
                  {item.sub}
                </text>
              </>
            )}
            <text x={0} y={62} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={800}>{item.lbl}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (key === 'pyq59-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>b: p-NMe₂ (+M)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.carbon}>d: p-iPr (+I)</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nucleophile}>a: PhOH</tspan>
          <tspan fill={solInk.muted}> &gt; </tspan>
          <tspan fill={solInk.nitrogen}>c: p-NO₂ (−M)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Strongest donor → weakest acid → HIGHEST pKₐ (b &gt; d &gt; a &gt; c)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-60: Cyclopentyl-alcohol ring expansion ==================== */
  if (key === 'pyq60-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(106, 68)">
          {/* Clean pentagon pointing right to vertex (22, 0) */}
          <polygon points="-18,-15 8,-22 22,0 8,22 -18,15" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={22} y1={0} x2={42} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          <text x={45} y={-19} fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">CH₃</text>
          <polyline points="22,0 42,18 62,18" fill="none" stroke={ink.carbon} strokeWidth={2} />
          <line x1={42} y1={18} x2={42} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={42} y={46} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={224} x2={370} y={68} top="H₃O⁺, Δ" colored={colored} topRole="hydrogen" fontSize={13.5} />
        <text x={442} y={72} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">Major</text>
      </svg>
    );
  }
  if (key.startsWith('pyq60-opt-')) {
    const r = 21;
    const dx = r * 0.866;
    const dy = r * 0.5;
    return (
      <svg viewBox="0 0 220 116" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        {key === 'pyq60-opt-a' && (
          <g transform="translate(92, 58)">
            <polygon points="-18,-15 8,-22 22,0 8,22 -18,15" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
            <line x1={22} y1={0} x2={40} y2={-16} stroke={ink.carbon} strokeWidth={2} />
            <line x1={22} y1={0} x2={40} y2={16} stroke={ink.carbon} strokeWidth={2} />
            <line x1={40} y1={14} x2={64} y2={14} stroke={ink.carbon} strokeWidth={2} />
            <line x1={40} y1={19} x2={64} y2={19} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq60-opt-b' && (
          <g transform="translate(102, 58)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={1} y1={-r + 3.5} x2={dx - 2} y2={-dy + 2} stroke={ink.carbon} strokeWidth={1.8} />
            <line x1={dx} y1={-dy} x2={dx + 16} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx} y1={dy} x2={dx + 16} y2={dy + 9} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq60-opt-c' && (
          <g transform="translate(102, 58)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={dx - 3.5} y1={-dy + 1} x2={dx - 3.5} y2={dy - 1} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={dx} y1={-dy} x2={dx + 16} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx} y1={dy} x2={dx + 16} y2={dy + 9} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq60-opt-d' && (
          <g transform="translate(102, 58)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={dx - 1} y1={-dy - 2} x2={dx + 15} y2={-dy - 11} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx + 1.5} y1={-dy + 2} x2={dx + 17.5} y2={-dy - 7} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx} y1={dy} x2={dx + 16} y2={dy + 9} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
      </svg>
    );
  }
  if (key === 'pyq60-sol') {
    return (
      <svg viewBox="0 0 640 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={128} />
        <text x={320} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>5-ring C⁺(2°)</tspan>
          <tspan fill={solInk.muted}> → (ring expansion) → </tspan>
          <tspan fill={solInk.electrons}>6-ring C⁺(3°)</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nitrogen}>1,2-Dimethylcyclohex-1-ene (4-sub ✓)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Ring strain relief (5 → 6) + Zaitsev rule favors the tetra-substituted alkene
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-61: 5 named phenols pKa ==================== */
  if (key === 'pyq61-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nitrogen}>A: 2,4-(NO₂)₂ (4.1)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.nucleophile}>B: 4-NO₂ (7.1)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.carbon}>E: 3-Cl (9.0)</tspan>
          <tspan fill={solInk.muted}> &lt; </tspan>
          <tspan fill={solInk.oxygen}>D: PhOH (10.0) &lt; C: Me₃ (10.9)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Increasing pKₐ runs opposite to acidity: A, B, E, D, C
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-62: 2,2,6-trimethylcyclohexan-1-ol + H2SO4 ==================== */
  if (key === 'pyq62-prompt') {
    const r = 22;
    const dx = r * 0.866;
    const dy = r * 0.5;
    return (
      <svg viewBox="0 0 540 136" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={136} />
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
          {/* C2 Me up-right */}
          <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy - 10} stroke={ink.carbon} strokeWidth={2} />
          {/* C1 OH down-right */}
          <line x1={dx} y1={dy} x2={dx + 14} y2={dy + 10} stroke={ink.oxygen} strokeWidth={2} />
          <text x={dx + 16} y={dy + 18} fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">OH</text>
          {/* Gem-dimethyl at bottom C4 */}
          <line x1={0} y1={r} x2={-12} y2={r + 14} stroke={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={r} x2={12} y2={r + 14} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={212} x2={382} y={66} top="Conc. H₂SO₄" bottom="Δ" colored={colored} topRole="hydrogen" bottomRole="oxygen" fontSize={12.5} />
        <text x={450} y={70} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">Major</text>
      </svg>
    );
  }
  if (key.startsWith('pyq62-opt-')) {
    const r = 20;
    const dx = r * 0.866;
    const dy = r * 0.5;
    return (
      <svg viewBox="0 0 220 120" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        {key === 'pyq62-opt-a' && (
          <g transform="translate(102, 54)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={dx - 3.5} y1={-dy + 1} x2={dx - 3.5} y2={dy - 1} stroke={ink.carbon} strokeWidth={1.8} />
            <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={-12} y2={r + 13} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={12} y2={r + 13} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq62-opt-b' && (
          <g transform="translate(102, 54)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={1} y1={-r + 3.5} x2={dx - 2} y2={-dy + 2} stroke={ink.carbon} strokeWidth={1.8} />
            <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={-12} y2={r + 13} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={12} y2={r + 13} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq62-opt-c' && (
          <g transform="translate(102, 54)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx - 1} y1={dy + 2} x2={dx + 13} y2={dy + 11} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx + 2} y1={dy - 2} x2={dx + 16} y2={dy + 7} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={0} y2={r + 15} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq62-opt-d' && (
          <g transform="translate(102, 54)">
            <HexRing cx={0} cy={0} r={r} color={ink.carbon} />
            <line x1={dx - 2} y1={dy - 2} x2={1} y2={r - 3.5} stroke={ink.carbon} strokeWidth={1.8} />
            <line x1={dx} y1={-dy} x2={dx + 14} y2={-dy - 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={dx} y1={dy} x2={dx + 14} y2={dy + 9} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={r} x2={0} y2={r + 15} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
      </svg>
    );
  }
  if (key === 'pyq62-sol') {
    return (
      <svg viewBox="0 0 600 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={128} />
        <text x={300} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>2° C1⁺</tspan>
          <tspan fill={solInk.muted}> → (1,2-Me shift from C2) → </tspan>
          <tspan fill={solInk.electrons}>3° C2⁺</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nitrogen}>1,2,3-Trimethylcyclohexene (4-sub ✓)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          1,2-Methyl migration unlocks the stable tetra-substituted Zaitsev alkene
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-63: Cumene process intermediate ==================== */
  if (key === 'pyq63-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.carbon} strokeWidth={2} />
          <line x1={34} y1={-19} x2={48} y2={-30} stroke={ink.carbon} strokeWidth={2} />
          <line x1={34} y1={-19} x2={48} y2={-8} stroke={ink.carbon} strokeWidth={2} />
        </g>
        <McqArrow x1={164} x2={278} y={66} top="O₂ (air)" colored={colored} topRole="oxygen" fontSize={12.5} />
        <text x={312} y={71} textAnchor="middle" fill={ink.nucleophile} fontSize={15} fontWeight={800} className="chem-text">[Int ?]</text>
        <McqArrow x1={346} x2={428} y={66} top="H₃O⁺" colored={colored} topRole="hydrogen" fontSize={12} />
        <text x={484} y={71} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">PhOH + Me₂CO</text>
      </svg>
    );
  }
  if (key.startsWith('pyq63-opt-')) {
    return (
      <svg viewBox="0 0 230 118" className="block w-full max-w-[218px] h-auto mx-auto select-none">
        <g transform="translate(76, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          {key === 'pyq63-opt-a' && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-32} x2={-14} y2={-42} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-32} x2={14} y2={-42} stroke={ink.carbon} strokeWidth={2} />
            </>
          )}
          {key === 'pyq63-opt-b' && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={4} y={-32} fill={ink.oxygen} fontSize={12} fontWeight={800} className="chem-text">O—CH(CH₃)₂</text>
            </>
          )}
          {key === 'pyq63-opt-c' && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={2} />
              <text x={4} y={-32} fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">O—CH₂C(=O)CH₃</text>
            </>
          )}
          {key === 'pyq63-opt-d' && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-33} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-33} x2={-13} y2={-43} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-33} x2={-13} y2={-23} stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={-33} x2={16} y2={-33} stroke={ink.oxygen} strokeWidth={2} />
              <text x={20} y={-29} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O—O—H</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq63-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.carbon}>Ph—CH(CH₃)₂</tspan>
          <tspan fill={solInk.muted}> + O₂ → </tspan>
          <tspan fill={solInk.oxygen}>Ph—C(CH₃)₂—O—O—H (Cumene hydroperoxide ✓)</tspan>
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={700}>
          Acid-catalyzed 1,2-phenyl migration occurs in the NEXT step (dil. H₂SO₄) → PhOH + Me₂CO
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-64: Dual p-HO-C6H4-CH2OH & p-HO-C6H4-OCH3 + HBr ==================== */
  if (key === 'pyq64-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <g transform="translate(86, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-29} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-32} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={0} y1={19} x2={0} y2={29} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={40} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">CH₂OH</text>
        </g>
        <McqArrow x1={134} x2={224} y={66} top="HBr, Δ" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={246} y={71} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>A</text>
        <g transform="translate(348, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-29} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-32} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">OH</text>
          <line x1={0} y1={19} x2={0} y2={29} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={40} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">OCH₃</text>
        </g>
        <McqArrow x1={396} x2={486} y={66} top="HBr, Δ" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={508} y={71} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>B</text>
      </svg>
    );
  }
  if (key.startsWith('pyq64-opt-')) {
    const pairs: Record<string, [string, string, string, string]> = {
      'pyq64-opt-a': ['Br', 'CH₂OH', 'Br', 'Br'],
      'pyq64-opt-b': ['OH', 'CH₂Br', 'Br', 'OCH₃'],
      'pyq64-opt-c': ['OH', 'CH₂Br', 'OH', 'OH'],
      'pyq64-opt-d': ['OH', 'CH₂Br', 'OH', 'Br'],
    };
    const [aTop, aBot, bTop, bBot] = pairs[key];
    return (
      <svg viewBox="0 0 264 114" className="block w-full max-w-[250px] h-auto mx-auto select-none">
        <g transform="translate(64, 58)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={0} y1={-18} x2={0} y2={-28} stroke={aTop === 'Br' ? ink.nucleophile : ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-31} textAnchor="middle" fill={aTop === 'Br' ? ink.nucleophile : ink.oxygen} fontSize={11} fontWeight={800} className="chem-text">{aTop}</text>
          <line x1={0} y1={18} x2={0} y2={28} stroke={ink.carbon} strokeWidth={1.8} />
          <text x={0} y={39} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">{aBot}</text>
          <text x={-30} y={4} textAnchor="end" fill={ink.muted} fontSize={11.5} fontWeight={800}>A:</text>
        </g>
        <g transform="translate(198, 58)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={0} y1={-18} x2={0} y2={-28} stroke={bTop === 'Br' ? ink.nucleophile : ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-31} textAnchor="middle" fill={bTop === 'Br' ? ink.nucleophile : ink.oxygen} fontSize={11} fontWeight={800} className="chem-text">{bTop}</text>
          <line x1={0} y1={18} x2={0} y2={28} stroke={bBot === 'Br' ? ink.nucleophile : ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={39} textAnchor="middle" fill={bBot === 'Br' ? ink.nucleophile : ink.oxygen} fontSize={11} fontWeight={800} className="chem-text">{bBot}</text>
          <text x={-30} y={4} textAnchor="end" fill={ink.muted} fontSize={11.5} fontWeight={800}>B:</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq64-sol') {
    return (
      <svg viewBox="0 0 640 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={128} />
        <text x={320} y={44} textAnchor="middle" fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>C(sp²)–OH stays intact</tspan>
          <tspan fill={solInk.muted}>   ·   </tspan>
          <tspan fill={solInk.nucleophile}>A = p-HO—C₆H₄—CH₂Br</tspan>
          <tspan fill={solInk.muted}>   ·   </tspan>
          <tspan fill={solInk.nitrogen}>B = p-HO—C₆H₄—OH (+ MeBr)</tspan>
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          HBr cleaves sp³ benzylic C—OH and ether O—CH₃, never aryl C(sp²)—O
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-65: EtOH + conc H2SO4 -> gas + Baeyer's ==================== */
  if (key === 'pyq65-prompt') {
    return (
      <svg viewBox="0 0 540 120" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={120} />
        <text x={94} y={64} textAnchor="middle" fill={ink.carbon} fontSize={14.5} fontWeight={800} className="chem-text">
          CH₃CH₂OH
        </text>
        <McqArrow x1={154} x2={270} y={60} top="Conc. H₂SO₄" bottom="443 K" colored={colored} topRole="hydrogen" bottomRole="oxygen" fontSize={11.5} />
        <text x={300} y={64} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={800} className="chem-text">Gas</text>
        <McqArrow x1={332} x2={456} y={60} top="Cold dil. KMnO₄" bottom="Baeyer’s" colored={colored} topRole="electrons" bottomRole="muted" fontSize={11} />
        <text x={496} y={64} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800} className="chem-text">?</text>
      </svg>
    );
  }
  if (key === 'pyq65-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={300} y={44} textAnchor="middle" fontSize={14} fontWeight={800} className="chem-text">
          <tspan fill={solInk.carbon}>CH₃CH₂OH</tspan>
          <tspan fill={solInk.muted}> → </tspan>
          <tspan fill={solInk.nucleophile}>CH₂=CH₂ (gas)</tspan>
          <tspan fill={solInk.muted}> + cold dil. KMnO₄ → </tspan>
          <tspan fill={solInk.nitrogen}>HO—CH₂—CH₂—OH (Glycol ✓)</tspan>
        </text>
        <text x={300} y={82} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={700}>
          Cold dilute Baeyer’s reagent adds two syn —OH groups without breaking C—C
        </text>
      </svg>
    );
  }

  return null;
}
