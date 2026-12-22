import React from 'react';
import {
  DashedWedge,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  SolidWedge,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Monochrome-until-reveal skeletal bond-line & scheme SVG renderer
 * for Unit 9 Chapter-End Extra Practice Part 1 (PYQ-1 to PYQ-30).
 */
export function renderVisualPyqPart1(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-1: Benzyl phenyl ether + HI ==================== */
  if (key === 'pyq1-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <g transform="translate(88, 66)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={20.8} y1={-12} x2={42} y2={-24} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={52} y={-20} textAnchor="middle" fill={ink.oxygen} fontSize={15} fontWeight={800} className="chem-text">O</text>
          <text x={82} y={-20} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800} className="chem-text">—CH₂—</text>
          <HexRing cx={126} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={105.2} y1={-12} x2={98} y2={-16} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
        <text x={256} y={71} fill={ink.nucleophile} fontSize={15.5} fontWeight={800} className="chem-text">+ HI</text>
        <McqArrow x1={308} x2={410} y={66} colored={colored} />
        <text x={456} y={71} textAnchor="middle" fill={ink.muted} fontSize={17} fontWeight={800} className="chem-text">Product</text>
      </svg>
    );
  }
  if (key === 'pyq1-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <g transform="translate(64, 68)">
          <HexRing cx={0} cy={0} r={23} aromatic color={solInk.carbon} />
          <line x1={20} y1={-11.5} x2={38} y2={-22} stroke={solInk.carbon} strokeWidth={2.1} />
          <text x={48} y={-18} textAnchor="middle" fill={solInk.oxygen} fontSize={14.5} fontWeight={800} className="chem-text">O</text>
          <line x1={58} y1={-24} x2={82} y2={-24} stroke={solInk.hydrogen} strokeWidth={2.3} strokeDasharray="3 3" />
          <line x1={70} y1={-36} x2={70} y2={-12} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={96} y={-18} textAnchor="middle" fill={solInk.carbon} fontSize={14} fontWeight={800} className="chem-text">CH₂</text>
          <HexRing cx={136} cy={0} r={23} aromatic color={solInk.carbon} />
          <line x1={116} y1={-11.5} x2={108} y2={-17} stroke={solInk.carbon} strokeWidth={2.1} />
          <text x={70} y={-44} textAnchor="middle" fill={solInk.oxygen} fontSize={10.5} fontWeight={800}>cleaves here</text>
        </g>
        <McqArrow x1={234} x2={342} y={68} top="+ HI" bottom="C(sp²)–O inert" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <g transform="translate(402, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-36} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={-40} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">OH</text>
          <text x={42} y={5} fill={solInk.muted} fontSize={16} fontWeight={800}>+</text>
          <HexRing cx={88} cy={0} r={22} aromatic color={solInk.carbon} />
          <line x1={107} y1={-11} x2={126} y2={-22} stroke={solInk.carbon} strokeWidth={2.1} />
          <text x={130} y={-19} fill={solInk.hydrogen} fontSize={13.5} fontWeight={800} className="chem-text">CH₂I</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-2: t-BuOH + Cu/573K -> PhCOOH/H+ ==================== */
  if (key === 'pyq2-prompt') {
    return (
      <svg viewBox="0 0 540 130" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={130} />
        <g transform="translate(88, 66)">
          <line x1={-26} y1={0} x2={22} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-26} x2={0} y2={26} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={28} y={5} fill={ink.oxygen} fontSize={16} fontWeight={800} className="chem-text">OH</text>
        </g>
        <McqArrow x1={174} x2={410} y={66} top="(i) Cu / 573 K" bottom="(ii) H⁺, PhCOOH" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={13} />
        <text x={452} y={71} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800} className="chem-text">P</text>
      </svg>
    );
  }
  if (key.startsWith('pyq2-opt-')) {
    return (
      <svg viewBox="0 0 220 120" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        {key === 'pyq2-opt-a' && (
          <g transform="translate(104, 62)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
            <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
            <text x={36} y={-20} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">COOH</text>
            <line x1={-19} y1={11} x2={-38} y2={22} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-50} y1={22} x2={-26} y2={22} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-38} y1={10} x2={-38} y2={34} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq2-opt-b' && (
          <g transform="translate(104, 62)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
            <line x1={19} y1={11} x2={34} y2={20} stroke={ink.oxygen} strokeWidth={2} />
            <text x={36} y={26} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">COOH</text>
            <line x1={-19} y1={11} x2={-38} y2={22} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-50} y1={22} x2={-26} y2={22} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-38} y1={10} x2={-38} y2={34} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq2-opt-c' && (
          <g transform="translate(52, 68)">
            <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
            <polyline points="18.2,-10.5 40,-23 61,-11" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={40} y1={-23} y2={-42} color={ink.oxygen} gap={4} />
            <text x={40} y={-45} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O</text>
            <text x={71} y={-4} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">O</text>
            <line x1={81} y1={-11} x2={106} y2={-24} stroke={ink.carbon} strokeWidth={2} />
            <line x1={94} y1={-24} x2={118} y2={-24} stroke={ink.carbon} strokeWidth={2} />
            <line x1={106} y1={-36} x2={106} y2={-12} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq2-opt-d' && (
          <g transform="translate(50, 68)">
            <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
            <polyline points="18.2,-10.5 38,-22 58,-10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={38} y1={-22} y2={-41} color={ink.oxygen} gap={4} />
            <text x={38} y={-44} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">O</text>
            <text x={66} y={-5} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800} className="chem-text">O</text>
            <polyline points="74,-10 92,-22 112,-10 132,-22" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={112} y1={-10} x2={112} y2={10} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
      </svg>
    );
  }
  if (key === 'pyq2-sol') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <text x={72} y={70} textAnchor="middle" fill={solInk.carbon} fontSize={14} fontWeight={800} className="chem-text">(CH₃)₃C—<tspan fill={solInk.oxygen}>OH</tspan></text>
        <McqArrow x1={134} x2={228} y={66} top="Cu / 573 K" bottom="3° dehydrates" colored={true} topRole="oxygen" bottomRole="muted" fontSize={11.5} />
        <text x={294} y={70} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">(CH₃)₂C=CH₂</text>
        <McqArrow x1={358} x2={450} y={66} top="H⁺, PhCOOH" bottom="3° C⁺ trap" colored={true} topRole="nitrogen" bottomRole="muted" fontSize={11.5} />
        <text x={526} y={70} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">PhCOO—<tspan fill={solInk.nucleophile}>C(CH₃)₃</tspan></text>
      </svg>
    );
  }

  /* ==================== PYQ-3: Pentan-1-ol & Butane-1,3-diol ==================== */
  if (key === 'pyq3-sol') {
    return (
      <svg viewBox="0 0 660 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={124} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          A (CH₃(CH₂)₄<tspan fill={solInk.oxygen}>OH</tspan>) —(<tspan fill={solInk.nucleophile}>conc. H₂SO₄ or H₃PO₄</tspan>)→ B (CH₂=CH—C₃H₇)
        </text>
        <text x={330} y={82} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800} className="chem-text">
          C (HOCH₂CH₂CH(OH)CH₃) —(<tspan fill={solInk.nucleophile}>excess D, −2 H₂O</tspan>)→ <tspan fill={solInk.nitrogen}>CH₂=CH—CH=CH₂ (E)</tspan>
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-4: Phenolphthalein excess NaOH ==================== */
  if (key === 'pyq4-prompt') {
    return (
      <svg viewBox="0 0 580 128" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <text x={96} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">2 PhOH + Phthalic Anhydride</text>
        <McqArrow x1={188} x2={278} y={62} top="conc. H₂SO₄" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={324} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">Phenolphthalein</text>
        <McqArrow x1={374} x2={440} y={62} top="NaOH" bottom="(Pink)" colored={colored} topRole="nucleophile" bottomRole="oxygen" fontSize={11} />
        <McqArrow x1={448} x2={520} y={62} top="Excess" bottom="NaOH" colored={colored} topRole="nucleophile" fontSize={11} />
        <text x={548} y={66} textAnchor="middle" fill={ink.muted} fontSize={16} fontWeight={800}>X</text>
      </svg>
    );
  }
  if (key === 'pyq4-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={156} y={62} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">Pink Quinonoid Dianion (sp² C)</text>
        <McqArrow x1={276} x2={384} y={58} top="+ OH⁻ (Excess NaOH)" bottom="Nucleophilic attack" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={510} y={54} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">sp³ Carbinol Trianion (X)</text>
        <text x={510} y={78} textAnchor="middle" fill={solInk.nitrogen} fontSize={12} fontWeight={700}>Conjugation broken → Colourless ✓</text>
      </svg>
    );
  }

  /* ==================== PYQ-5: Alkane / Alkene oxidation table ==================== */
  if (key === 'pyq5-prompt') {
    return (
      <svg viewBox="0 0 580 184" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={184} />
        <g fontSize={13.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={36} y={36}>I.   CH₄ + O₂  (Mo₂O₃, Δ) → ?</text>
          <text x={36} y={68}>II.  2 CH₃CH₃ + 3 O₂  ((CH₃COO)₂Mn, Δ) → ?</text>
          <text x={36} y={100}>III. (CH₃)₃CH  (KMnO₄) → ?</text>
          <text x={36} y={132}>IV. 2 CH₄ + O₂  (Cu / 523 K / 100 atm) → ?</text>
          <text x={36} y={164}>V.  CH₃—CH=CH—CH₃  (KMnO₄ / H⁺) → ?</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq5-sol') {
    return (
      <svg viewBox="0 0 620 184" className="block w-full h-auto select-none">
        <McqSurfaceBg width={620} height={184} />
        <g fontSize={13} fontWeight={700} className="chem-text">
          <text x={32} y={36} fill={solInk.muted}>I.   CH₄ + O₂ (Mo₂O₃, Δ) → HCHO (aldehyde ✗)</text>
          <text x={32} y={68} fill={solInk.muted}>II.  C₂H₆ + O₂ (Mn(OAc)₂, Δ) → CH₃COOH (acid ✗)</text>
          <text x={32} y={100} fill={solInk.nitrogen}>III. (CH₃)₃CH + KMnO₄ → (CH₃)₃C—OH (3° alcohol ✓)</text>
          <text x={32} y={132} fill={solInk.nitrogen}>IV. 2 CH₄ + O₂ (Cu, 523 K, 100 atm) → 2 CH₃OH (alcohol ✓)</text>
          <text x={32} y={164} fill={solInk.muted}>V.  But-2-ene + KMnO₄/H⁺ → 2 CH₃COOH (acid ✗)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-6: Kolbe-Schmitt sequence ==================== */
  if (key === 'pyq6-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <text x={110} y={54} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Compound x</text>
        <text x={110} y={76} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>76.6% C, 6.38% H · VD = 47</text>
        <McqArrow x1={206} x2={372} y={62} top="(i) CO₂, NaOH, 120 °C, high P" bottom="(ii) H₃O⁺" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={11} />
        <text x={456} y={56} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800}>Compound y</text>
        <text x={456} y={76} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={700}>Neutral FeCl₃ +ve</text>
      </svg>
    );
  }
  if (key === 'pyq6-sol') {
    return (
      <svg viewBox="0 0 580 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={580} height={132} />
        <g transform="translate(86, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic color={solInk.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-38} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={-42} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <text x={0} y={44} textAnchor="middle" fill={solInk.muted} fontSize={11} fontWeight={800}>x = Phenol (pKₐ ≈ 10)</text>
        </g>
        <McqArrow x1={164} x2={346} y={68} top="(i) CO₂, NaOH, Δ, P" bottom="(ii) H₃O⁺ (Kolbe–Schmitt)" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={11.5} />
        <g transform="translate(446, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic color={solInk.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-38} stroke={solInk.oxygen} strokeWidth={2.1} />
          <text x={0} y={-42} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>OH</text>
          <line x1={21} y1={-12} x2={36} y2={-20} stroke={solInk.nucleophile} strokeWidth={2.1} />
          <text x={38} y={-18} fill={solInk.nucleophile} fontSize={12.5} fontWeight={800}>COOH</text>
          <text x={14} y={44} textAnchor="middle" fill={solInk.nitrogen} fontSize={11} fontWeight={800}>y = Salicylic acid (pKₐ ≈ 3.0 ✓)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-7: 6 polyols (I–VI) ==================== */
  if (key === 'pyq7-prompt' || key === 'pyq7-sol') {
    const isSol = key === 'pyq7-sol';
    const c = isSol ? solInk : ink;
    const hitStroke = isSol ? solInk.nitrogen : ink.oxygen;
    const missStroke = isSol ? solInk.muted : ink.oxygen;

    return (
      <svg viewBox="0 0 600 264" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={264} />
        {/* (I) Triethanolamine (1° only) */}
        <g transform="translate(96, 64)">
          <text x={-64} y={-8} fill={missStroke} fontSize={11.5} fontWeight={800}>HO</text>
          <polyline points="-44,-12 -26,-22 -8,-12 10,-22 28,-12 46,-22" fill="none" stroke={c.carbon} strokeWidth={1.8} />
          <text x={48} y={-20} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={-8} y={2} textAnchor="middle" fill={c.nitrogen} fontSize={11.5} fontWeight={800}>N</text>
          <polyline points="-8,6 -8,22 10,32 28,22" fill="none" stroke={c.carbon} strokeWidth={1.8} />
          <text x={30} y={25} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={0} y={50} textAnchor="middle" fill={isSol ? solInk.muted : c.muted} fontSize={11} fontWeight={800}>
            (I){isSol ? ' 0 (only 1°)' : ''}
          </text>
        </g>

        {/* (II) Butane-1,2-diol (has 2° ✓) */}
        <g transform="translate(296, 64)">
          <polyline points="-48,14 -26,-6 -4,14 20,-6 42,14" fill="none" stroke={c.carbon} strokeWidth={1.9} />
          <line x1={-4} y1={14} x2={-22} y2={28} stroke={hitStroke} strokeWidth={2} />
          <text x={-42} y={32} fill={hitStroke} fontSize={11.5} fontWeight={800}>HO</text>
          <DashedWedge x1={-4} y1={14} x2={12} y2={26} color={c.carbon} steps={4} halfWidth={3.5} />
          <text x={15} y={31} fill={c.carbon} fontSize={11} fontWeight={800}>H</text>
          <text x={45} y={18} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={0} y={50} textAnchor="middle" fill={isSol ? solInk.nitrogen : c.muted} fontSize={11} fontWeight={800}>
            (II){isSol ? ' 2° ✓' : ''}
          </text>
        </g>

        {/* (III) Cyclopropyl 3°-diol (0 secondary) */}
        <g transform="translate(496, 64)">
          <polygon points="-24,0 -2,-18 -2,18" fill="none" stroke={c.carbon} strokeWidth={1.9} />
          <line x1={-2} y1={-18} x2={18} y2={-30} stroke={c.carbon} strokeWidth={1.8} />
          <line x1={-2} y1={-18} x2={18} y2={-18} stroke={missStroke} strokeWidth={1.8} />
          <text x={22} y={-14} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <line x1={-2} y1={18} x2={18} y2={30} stroke={c.carbon} strokeWidth={1.8} />
          <line x1={-2} y1={18} x2={18} y2={18} stroke={missStroke} strokeWidth={1.8} />
          <text x={22} y={22} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={0} y={50} textAnchor="middle" fill={isSol ? solInk.muted : c.muted} fontSize={11} fontWeight={800}>
            (III){isSol ? ' 0 (only 3°)' : ''}
          </text>
        </g>

        {/* (IV) Furanose polyol (has 2° ✓) */}
        <g transform="translate(96, 186)">
          <polygon points="0,-24 24,-6 15,22 -15,22 -24,-6" fill="none" stroke={c.carbon} strokeWidth={1.9} />
          <text x={22} y={-3} textAnchor="middle" fill={c.oxygen} fontSize={12} fontWeight={800}>O</text>
          <polyline points="-24,-6 -40,-16 -54,-8" fill="none" stroke={c.carbon} strokeWidth={1.8} />
          <text x={-72} y={-4} fill={missStroke} fontSize={11.5} fontWeight={800}>HO</text>
          <line x1={0} y1={-24} x2={0} y2={-38} stroke={missStroke} strokeWidth={1.8} />
          <text x={-9} y={-42} fill={missStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <line x1={-15} y1={22} x2={-28} y2={36} stroke={hitStroke} strokeWidth={2} />
          <text x={-48} y={42} fill={hitStroke} fontSize={11.5} fontWeight={800}>HO</text>
          <line x1={15} y1={22} x2={26} y2={36} stroke={hitStroke} strokeWidth={2} />
          <text x={28} y={42} fill={hitStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={isSol ? solInk.nitrogen : c.muted} fontSize={11} fontWeight={800}>
            (IV){isSol ? ' 2° ✓' : ''}
          </text>
        </g>

        {/* (V) 2°-diol (has 2° ✓) */}
        <g transform="translate(296, 186)">
          <polyline points="-44,18 -24,0 -2,18 22,0 44,18" fill="none" stroke={c.carbon} strokeWidth={1.9} />
          <line x1={-24} y1={0} x2={-42} y2={-14} stroke={hitStroke} strokeWidth={2} />
          <text x={-62} y={-12} fill={hitStroke} fontSize={11.5} fontWeight={800}>HO</text>
          <line x1={22} y1={0} x2={22} y2={-20} stroke={hitStroke} strokeWidth={2} />
          <text x={14} y={-24} fill={hitStroke} fontSize={11.5} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={isSol ? solInk.nitrogen : c.muted} fontSize={11} fontWeight={800}>
            (V){isSol ? ' 2° ✓' : ''}
          </text>
        </g>

        {/* (VI) Two 3° + one 1° alcohol (0 secondary) */}
        <g transform="translate(496, 186)">
          <polyline points="-22,-14 0,0 -22,14" fill="none" stroke={c.carbon} strokeWidth={1.8} />
          <line x1={0} y1={0} x2={26} y2={0} stroke={c.carbon} strokeWidth={1.9} />
          <line x1={-22} y1={-14} x2={-22} y2={-30} stroke={missStroke} strokeWidth={1.8} />
          <text x={-30} y={-34} fill={missStroke} fontSize={11} fontWeight={800}>OH</text>
          <line x1={-22} y1={-14} x2={-40} y2={-18} stroke={c.carbon} strokeWidth={1.8} />
          <line x1={-22} y1={14} x2={-22} y2={30} stroke={missStroke} strokeWidth={1.8} />
          <text x={-30} y={40} fill={missStroke} fontSize={11} fontWeight={800}>OH</text>
          <line x1={-22} y1={14} x2={-40} y2={18} stroke={c.carbon} strokeWidth={1.8} />
          <polyline points="26,0 44,-14 60,0" fill="none" stroke={c.carbon} strokeWidth={1.8} />
          <text x={62} y={4} fill={missStroke} fontSize={11} fontWeight={800}>OH</text>
          <text x={0} y={62} textAnchor="middle" fill={isSol ? solInk.muted : c.muted} fontSize={11} fontWeight={800}>
            (VI){isSol ? ' 0 (3° & 1°)' : ''}
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-8: Complete acetylation molar mass ==================== */
  if (key === 'pyq8-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          —<tspan fill={solInk.oxygen}>OH</tspan> (17) → —<tspan fill={solInk.nucleophile}>OCOCH₃</tspan> (59) : ΔM per group = +42 g mol⁻¹
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800} className="chem-text">
          n = (290 − 122) / 42 = 168 / 42 = 4 hydroxyl groups ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-9: Mixed ether -> HI -> NaOH -> iodoform ==================== */
  if (key.startsWith('pyq9-opt-')) {
    return (
      <svg viewBox="0 0 220 108" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        {key === 'pyq9-opt-a' && (
          <g transform="translate(22, 62)">
            <polyline points="0,8 22,-8 44,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={54} y={13} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800}>O</text>
            <polyline points="64,8 86,-8 108,8 130,-8 152,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={86} y1={-8} x2={86} y2={-26} stroke={ink.carbon} strokeWidth={2} />
            <text x={86} y={-30} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800}>Ph</text>
          </g>
        )}
        {key === 'pyq9-opt-b' && (
          <g transform="translate(32, 62)">
            <polyline points="0,8 24,-8 48,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={58} y={13} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800}>O</text>
            <polyline points="68,8 92,-8 116,8 140,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={92} y1={-8} x2={92} y2={-32} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq9-opt-c' && (
          <g transform="translate(34, 62)">
            <text x={8} y={12} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800}>Ph</text>
            <polyline points="20,8 42,-8 64,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={74} y={13} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800}>O</text>
            <polyline points="84,8 108,-8 132,8 156,-8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={108} y1={-8} x2={108} y2={-32} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'pyq9-opt-d' && (
          <g transform="translate(18, 62)">
            <polyline points="0,8 22,-8 44,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={54} y={13} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800}>O</text>
            <polyline points="64,8 86,-8 108,8 130,-8 152,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={108} y1={8} x2={108} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
      </svg>
    );
  }
  if (key === 'pyq9-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={118} y={64} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.nucleophile}>CH₃CH₂</tspan>—<tspan fill={solInk.oxygen}>O</tspan>—<tspan fill={solInk.hydrogen}>CH(CH₃)C₂H₅</tspan>
        </text>
        <McqArrow x1={222} x2={348} y={60} top="HI, Δ → aq. NaOH" colored={true} topRole="oxygen" fontSize={11.5} />
        <text x={476} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800} className="chem-text">
          CH₃CH₂OH (NaOI → CHI₃↓ ✓)
        </text>
        <text x={476} y={78} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          + CH₃CH(OH)CH₂CH₃ (NaOI → CHI₃↓ ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-10: Synthesis of 3,3-dimethylbutan-2-ol ==================== */
  if (key === 'pyq10-prompt') {
    return (
      <svg viewBox="0 0 650 188" className="block w-full max-w-[650px] h-auto mx-auto select-none">
        <McqSurfaceBg width={650} height={188} />
        <g fontSize={12.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={28} y={36}>I.   (CH₃)₃C—CHO  ((i) MeMgBr / ether, (ii) H₃O⁺) → ?</text>
          <text x={28} y={68}>II.  (CH₃)₂C=C(CH₃)₂  (H₂O / H⁺) → ?</text>
          <text x={28} y={100}>III. (CH₃)₃C—C(CH₃)=CH₂  ((i) O₃ / Zn–H₂O, (ii) NaBH₄ / MeOH) → ?</text>
          <text x={28} y={132}>IV. (CH₃)₃C—C(=O)—CH₃  (LiAlH₄ / H₃O⁺) → ?</text>
          <text x={28} y={164}>V.  (CH₃)₃C—C≡CH  (H₂O, Hg²⁺ / H⁺) → ?</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq10-sol') {
    return (
      <svg viewBox="0 0 640 184" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={184} />
        <g fontSize={13} fontWeight={700} className="chem-text">
          <text x={28} y={36} fill={solInk.nitrogen}>I.   t-Bu—CHO + MeMgBr → 3,3-dimethylbutan-2-ol ✓</text>
          <text x={28} y={68} fill={solInk.oxygen}>II.  2,3-dimethylbut-2-ene + H₃O⁺ → 2,3-dimethylbutan-2-ol (3°, fails ✗)</text>
          <text x={28} y={100} fill={solInk.nitrogen}>III. O₃ → pinacolone → NaBH₄ → 3,3-dimethylbutan-2-ol ✓</text>
          <text x={28} y={132} fill={solInk.nitrogen}>IV. Pinacolone + LiAlH₄ → 3,3-dimethylbutan-2-ol ✓</text>
          <text x={28} y={164} fill={solInk.oxygen}>V.  t-Bu—C≡CH + Hg²⁺/H⁺/H₂O → pinacolone ketone (no alcohol ✗)</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-11: Reimer-Tiemann ==================== */
  if (key === 'pyq11-sol') {
    return (
      <svg viewBox="0 0 680 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={124} />
        <text x={340} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          Major isomer: o-hydroxybenzaldehyde (salicylaldehyde) — Stmt I false
        </text>
        <text x={340} y={80} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={700} className="chem-text">
          Intramolecular H-bond (ortho) = steam-volatile · Intermolecular (para) = non-volatile ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-12: Williamson ether synthesis ==================== */
  if (key.startsWith('pyq12-opt-')) {
    return (
      <svg viewBox="0 0 280 96" className="block w-full max-w-[266px] h-auto mx-auto select-none">
        {key === 'pyq12-opt-a' && (
          <g transform="translate(36, 48)">
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
            <line x1={18} y1={0} x2={30} y2={0} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={44} y={5} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O⁻Na⁺</text>
            <text x={128} y={5} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={700}>+ n-PrBr → n-Pr—O—Ph</text>
          </g>
        )}
        {key === 'pyq12-opt-b' && (
          <text x={140} y={52} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">
            iso-BuO⁻Na⁺ + sec-BuBr → sec-Bu—O—iso-Bu
          </text>
        )}
        {key === 'pyq12-opt-c' && (
          <g transform="translate(32, 48)">
            <HexRing cx={0} cy={0} r={18} aromatic={false} color={ink.carbon} />
            <line x1={18} y1={0} x2={28} y2={0} stroke={ink.oxygen} strokeWidth={1.8} />
            <text x={110} y={5} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={700}>O⁻Na⁺ + CH₃Br → Cy—OCH₃</text>
          </g>
        )}
        {key === 'pyq12-opt-d' && (
          <text x={140} y={52} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
            t-BuO⁻Na⁺ + EtBr → t-Bu—O—Et
          </text>
        )}
      </svg>
    );
  }
  if (key === 'pyq12-sol') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={170} y={62} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800} className="chem-text">
          iso-BuO⁻ Na⁺ + <tspan fill={solInk.oxygen}>sec-Bu—Br (2°)</tspan>
        </text>
        <McqArrow x1={276} x2={382} y={58} top="E2 dominates" bottom="β-H abstraction" colored={true} topRole="oxygen" bottomRole="muted" fontSize={11.5} />
        <text x={496} y={62} textAnchor="middle" fill={solInk.hydrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          But-2-ene + iso-BuOH
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-13: Ether solubility & Na drying ==================== */
  if (key === 'pyq13-sol') {
    return (
      <svg viewBox="0 0 660 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={120} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          I: Me₂O miscible with H₂O · Bulky ethyl groups make Et₂O sparingly soluble ✓
        </text>
        <text x={330} y={78} textAnchor="middle" fill={solInk.nucleophile} fontSize={12.5} fontWeight={800} className="chem-text">
          II: Et₂O (no active H) dried safely by Na · 2 EtOH + 2 Na → 2 EtONa + H₂↑ ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-14: A -> B -> C -> D chain ==================== */
  if (key === 'pyq14-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          <tspan fill={solInk.oxygen}>CH₃OH (A)</tspan> → <tspan fill={solInk.nucleophile}>CH₃COOH (B)</tspan> —(B₂H₆)→ <tspan fill={solInk.nitrogen}>CH₃CH₂OH (C)</tspan>
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.hydrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          C —(oleum / H₂SO₄, 140 °C)→ CH₃CH₂—O—CH₂CH₃ (Diethyl ether, D) ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-15: Benzene -> PhSO3H -> PhOH -> Zn -> Benzene ==================== */
  if (key === 'pyq15-prompt') {
    return (
      <svg viewBox="0 0 560 124" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={124} />
        <HexRing cx={64} cy={64} r={24} aromatic color={ink.carbon} />
        <McqArrow x1={104} x2={194} y={64} top="Oleum" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={218} y={69} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>X</text>
        <McqArrow x1={238} x2={342} y={64} top="(i) NaOH (melt)" bottom="(ii) H⁺" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={11} />
        <text x={366} y={69} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>Y</text>
        <McqArrow x1={386} x2={472} y={64} top="Zn dust, Δ" colored={colored} topRole="electrons" fontSize={11.5} />
        <text x={500} y={69} textAnchor="middle" fill={ink.muted} fontSize={17} fontWeight={800}>Z</text>
      </svg>
    );
  }
  if (key.startsWith('pyq15-opt-')) {
    return (
      <svg viewBox="0 0 150 112" className="block w-full max-w-[140px] h-auto mx-auto select-none">
        <g transform="translate(72, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          {key === 'pyq15-opt-a' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
              <line x1={19} y1={-11} x2={32} y2={-18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={-16} fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq15-opt-b' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
              <line x1={0} y1={22} x2={0} y2={36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={48} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq15-opt-d' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq15-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={118} y={66} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>Ph—<tspan fill={solInk.oxygen}>SO₃H (X)</tspan></text>
        <McqArrow x1={184} x2={292} y={62} top="molten NaOH; H⁺" colored={true} topRole="nucleophile" fontSize={11.5} />
        <text x={338} y={66} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>Ph—OH (Y)</text>
        <McqArrow x1={388} x2={486} y={62} top="Zn, Δ (−ZnO)" colored={true} topRole="electrons" fontSize={11.5} />
        <HexRing cx={536} cy={62} r={22} aromatic color={solInk.nitrogen} />
      </svg>
    );
  }

  /* ==================== PYQ-16: Which with HBr gives phenol ==================== */
  if (key.startsWith('pyq16-opt-')) {
    return (
      <svg viewBox="0 0 230 112" className="block w-full max-w-[220px] h-auto mx-auto select-none">
        <g transform="translate(52, 62)">
          <HexRing cx={0} cy={0} r={22} aromatic={key === 'pyq16-opt-a' || key === 'pyq16-opt-b'} color={ink.carbon} />
          {key === 'pyq16-opt-a' && (
            <>
              <line x1={19} y1={-11} x2={36} y2={-20} stroke={ink.carbon} strokeWidth={2} />
              <text x={44} y={-18} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>O</text>
              <line x1={52} y1={-18} x2={72} y2={-6} stroke={ink.carbon} strokeWidth={2} />
              <text x={75} y={-2} fill={ink.carbon} fontSize={13} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq16-opt-b' && (
            <>
              <polyline points="19,-11 38,-22 58,-11" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={58} y1={-11} x2={58} y2={-29} stroke={ink.oxygen} strokeWidth={2} />
              <text x={58} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OCH₃</text>
              <line x1={58} y1={-11} x2={76} y2={-1} stroke={ink.oxygen} strokeWidth={2} />
              <text x={78} y={4} fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OCH₃</text>
            </>
          )}
          {key === 'pyq16-opt-c' && (
            <>
              <line x1={19} y1={-11} x2={36} y2={-20} stroke={ink.carbon} strokeWidth={2} />
              <text x={40} y={-18} fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O—C(CH₃)₃</text>
            </>
          )}
          {key === 'pyq16-opt-d' && (
            <>
              <polyline points="19,-11 40,-23 62,-11" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={66} y={-7} fill={ink.oxygen} fontSize={13} fontWeight={800}>OCH₃</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq16-sol') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={134} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={14} fontWeight={800}>
          C₆H₅—<tspan fill={solInk.oxygen}>O</tspan>—<tspan fill={solInk.nucleophile}>CH₃</tspan> + HBr
        </text>
        <McqArrow x1={232} x2={342} y={58} top="Sₙ2 at CH₃" bottom="C(sp²)–O inert" colored={true} topRole="nucleophile" bottomRole="muted" fontSize={11.5} />
        <text x={464} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          C₆H₅OH + CH₃Br ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-17: Boiling points statements ==================== */
  if (key === 'pyq17-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          More carbons → stronger dispersion forces → higher BP (Stmt I ✓)
        </text>
        <text x={320} y={76} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          Intermolecular O—H···O H-bonds beat ethers & haloalkanes (Stmt II ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-18: PhCl -> Dow -> Cr(VI) -> p-benzoquinone ==================== */
  if (key === 'pyq18-prompt') {
    return (
      <svg viewBox="0 0 560 126" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={126} />
        <g transform="translate(76, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>Cl</text>
        </g>
        <McqArrow x1={124} x2={292} y={66} top="(i) NaOH, 623 K, 300 atm" bottom="(ii) H⁺" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={11.5} />
        <text x={320} y={71} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>[A]</text>
        <McqArrow x1={346} x2={468} y={66} top="Na₂Cr₂O₇" bottom="H₂SO₄" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={498} y={71} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>[B]</text>
      </svg>
    );
  }
  if (key.startsWith('pyq18-opt-')) {
    return (
      <svg viewBox="0 0 220 120" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        <g transform="translate(58, 62)">
          <text x={-38} y={4} fill={ink.muted} fontSize={11.5} fontWeight={800}>[A]</text>
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          {(key === 'pyq18-opt-b' || key === 'pyq18-opt-c') && (
            <>
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
        </g>
        <g transform="translate(154, 62)">
          <text x={-38} y={4} fill={ink.muted} fontSize={11.5} fontWeight={800}>[B]</text>
          {key === 'pyq18-opt-a' && (
            <>
              <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq18-opt-b' && (
            <>
              <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
              <line x1={-12} y1={-7} x2={-12} y2={7} stroke={ink.carbon} strokeWidth={1.7} />
              <line x1={12} y1={-7} x2={12} y2={7} stroke={ink.carbon} strokeWidth={1.7} />
              <VDoubleBond x={0} y1={-19} y2={-33} color={ink.oxygen} gap={3.6} />
              <text x={0} y={-36} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
              <VDoubleBond x={0} y1={19} y2={33} color={ink.oxygen} gap={3.6} />
              <text x={0} y={44} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          )}
          {key === 'pyq18-opt-c' && (
            <>
              <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={14} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O⁻Na⁺</text>
            </>
          )}
          {key === 'pyq18-opt-d' && (
            <>
              <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
              <VDoubleBond x={0} y1={-19} y2={-33} color={ink.oxygen} gap={3.6} />
              <text x={0} y={-36} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>O</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq18-sol') {
    return (
      <svg viewBox="0 0 600 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <text x={94} y={66} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>Ph—<tspan fill={solInk.oxygen}>Cl</tspan></text>
        <McqArrow x1={134} x2={264} y={62} top="Dow’s (NaOH, 623K; H⁺)" colored={true} topRole="nucleophile" fontSize={11} />
        <text x={312} y={66} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>Ph—OH [A]</text>
        <McqArrow x1={362} x2={472} y={62} top="Na₂Cr₂O₇/H₂SO₄" colored={true} topRole="oxygen" fontSize={11} />
        <text x={534} y={66} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>p-Benzoquinone [B]</text>
      </svg>
    );
  }

  /* ==================== PYQ-19: 2g Phenol + Br2 ==================== */
  if (key === 'pyq19-sol') {
    return (
      <svg viewBox="0 0 620 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={620} height={116} />
        <text x={310} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          1 mol PhOH (94 g) + <tspan fill={solInk.oxygen}>3 mol Br₂</tspan> (3 × 160 = 480 g) → 2,4,6-Tribromophenol
        </text>
        <text x={310} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          Mass of Br₂ = (2 / 94) × 480 = 10.21 g ≈ 10.22 g ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-20: List I / List II Match ==================== */
  if (key === 'pyq20-prompt') {
    return (
      <svg viewBox="0 0 580 166" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={166} />
        <text x={150} y={28} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List I (Reactions)</text>
        <text x={450} y={28} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={800}>List II (Products)</text>
        <g fontSize={12.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={28} y={56}>I.   PhNH₂ + (i) NaNO₂/HCl (ii) H₂O, Δ</text>
          <text x={28} y={86}>II.  PhOH + Na₂Cr₂O₇ / H₂SO₄</text>
          <text x={28} y={116}>III. PhOH + (i) CHCl₃/NaOH (ii) H⁺</text>
          <text x={28} y={146}>IV. PhOH + (i) NaOH (ii) CO₂, Δ (iii) H⁺</text>

          <text x={364} y={56}>1. Salicylaldehyde</text>
          <text x={364} y={86}>2. Phenol</text>
          <text x={364} y={116}>3. Salicylic acid</text>
          <text x={364} y={146}>4. p-Benzoquinone</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq20-sol') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={300} y={44} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          I → 2 (Phenol) · II → 4 (p-Benzoquinone)
        </text>
        <text x={300} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          III → 1 (Salicylaldehyde, R–T) · IV → 3 (Salicylic acid, Kolbe) ✓
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-21: Dilute NaOH reaction ==================== */
  if (key === 'pyq21-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          C₆H₅OH (pKₐ ≈ 10) + NaOH → C₆H₅O⁻ Na⁺ (resonance stabilized ✓) + H₂O
        </text>
        <text x={320} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Aliphatic R—OH (PhCH₂OH, EtOH, t-BuOH) have pKₐ ≈ 15.4–18 → unreactive
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-22: 1-Methylcyclohexanol A & B ==================== */
  if (key === 'pyq22-prompt') {
    return (
      <svg viewBox="0 0 540 132" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={132} />
        <text x={44} y={72} fill={ink.muted} fontSize={16} fontWeight={800}>B</text>
        <McqArrow x1={174} x2={68} y={66} top="CH₃COCl" bottom="Pyridine" colored={colored} topRole="nucleophile" fontSize={11.5} />
        <g transform="translate(238, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic={false} color={ink.carbon} />
          <line x1={20.8} y1={-12} x2={40} y2={-24} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={44} y={-22} fill={ink.carbon} fontSize={13.5} fontWeight={800}>CH₃</text>
          <line x1={20.8} y1={-12} x2={42} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={46} y={5} fill={ink.oxygen} fontSize={13.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={328} x2={456} y={66} top="Conc. H₂SO₄" bottom="Δ" colored={colored} topRole="oxygen" fontSize={11.5} />
        <text x={486} y={72} fill={ink.muted} fontSize={16} fontWeight={800}>A</text>
      </svg>
    );
  }
  if (key.startsWith('pyq22-opt-')) {
    return (
      <svg viewBox="0 0 256 120" className="block w-full max-w-[244px] h-auto mx-auto select-none">
        {/* Left ring: A */}
        <g transform="translate(46, 64)">
          <text x={-34} y={4} fill={ink.muted} fontSize={11} fontWeight={800}>A</text>
          <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
          {(key === 'pyq22-opt-a' || key === 'pyq22-opt-c') ? (
            <>
              <line x1={15.5} y1={-11.5} x2={32} y2={-21} stroke={ink.carbon} strokeWidth={1.8} />
              <line x1={18.5} y1={-7.5} x2={35} y2={-17} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={36} y={-17} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₂</text>
            </>
          ) : (
            <>
              <line x1={1} y1={-14} x2={14} y2={-6.5} stroke={ink.carbon} strokeWidth={1.8} />
              <line x1={16.5} y1={-9.5} x2={32} y2={-19} stroke={ink.carbon} strokeWidth={1.9} />
              <text x={34} y={-18} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
            </>
          )}
        </g>
        {/* Right ring: B */}
        <g transform="translate(154, 64)">
          <text x={-32} y={4} fill={ink.muted} fontSize={11} fontWeight={800}>B</text>
          <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
          <line x1={16.5} y1={-9.5} x2={30} y2={-19} stroke={ink.carbon} strokeWidth={1.8} />
          <text x={32} y={-19} fill={ink.carbon} fontSize={10.5} fontWeight={800}>CH₃</text>
          {key === 'pyq22-opt-a' && (
            <>
              <line x1={16.5} y1={-9.5} x2={32} y2={-2} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={34} y={2} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
              <line x1={16.5} y1={9.5} x2={30} y2={18} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={32} y={23} fill={ink.carbon} fontSize={10.5} fontWeight={800}>COCH₃</text>
            </>
          )}
          {key === 'pyq22-opt-b' && (
            <>
              <line x1={16.5} y1={-9.5} x2={32} y2={2} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={33} y={8} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OCOCH₃</text>
            </>
          )}
          {key === 'pyq22-opt-c' && (
            <>
              <line x1={16.5} y1={-9.5} x2={32} y2={2} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={33} y={8} fill={ink.carbon} fontSize={10.5} fontWeight={800}>COCH₃</text>
            </>
          )}
          {key === 'pyq22-opt-d' && (
            <>
              <line x1={16.5} y1={-9.5} x2={32} y2={0} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={34} y={4} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OH</text>
              <line x1={-16.5} y1={9.5} x2={-28} y2={19} stroke={ink.carbon} strokeWidth={1.8} />
              <text x={-50} y={31} fill={ink.carbon} fontSize={9.5} fontWeight={800}>CH₃CO</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq22-sol') {
    return (
      <svg viewBox="0 0 660 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={120} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          A (conc. H₂SO₄, Δ): Zaitsev trisubstituted 1-methylcyclohexene (endocyclic C=C ✓)
        </text>
        <text x={330} y={78} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          B (CH₃COCl / Py): O-acylation → 1-methylcyclohexyl acetate (—<tspan fill={solInk.oxygen}>O</tspan>COCH₃ ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-23: Anisole -> HNO3/H2SO4 -> Br2(excess)/Fe ==================== */
  if (key === 'pyq23-prompt') {
    return (
      <svg viewBox="0 0 560 130" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={130} />
        <g transform="translate(76, 72)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} />
          <line x1={0} y1={-22} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>OCH₃</text>
        </g>
        <McqArrow x1={124} x2={264} y={70} top="HNO₃, H₂SO₄" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={294} y={75} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>‘A’</text>
        <McqArrow x1={322} x2={468} y={70} top="Br₂ (excess)" bottom="Fe" colored={colored} topRole="oxygen" fontSize={12} />
        <text x={502} y={75} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>‘B’</text>
      </svg>
    );
  }
  if (key.startsWith('pyq23-opt-')) {
    return (
      <svg viewBox="0 0 220 124" className="block w-full max-w-[210px] h-auto mx-auto select-none">
        {/* A */}
        <g transform="translate(52, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OCH₃</text>
          {(key === 'pyq23-opt-a' || key === 'pyq23-opt-c') && (
            <>
              <line x1={0} y1={19} x2={0} y2={30} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
            </>
          )}
          {(key === 'pyq23-opt-b' || key === 'pyq23-opt-d') && (
            <>
              <line x1={16.5} y1={-9.5} x2={27} y2={-15} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={30} y={-13} fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
            </>
          )}
          <text x={52} y={4} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700}>,</text>
        </g>
        {/* B */}
        <g transform="translate(158, 62)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-33} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>OCH₃</text>
          {key === 'pyq23-opt-a' && (
            <>
              <line x1={0} y1={19} x2={0} y2={30} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
              <line x1={16.5} y1={-9.5} x2={27} y2={-15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={29} y={-13} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
              <line x1={-16.5} y1={-9.5} x2={-27} y2={-15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={-42} y={-13} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
            </>
          )}
          {key === 'pyq23-opt-b' && (
            <>
              <line x1={16.5} y1={-9.5} x2={27} y2={-15} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={29} y={-13} fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
              <line x1={0} y1={19} x2={0} y2={30} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={0} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
            </>
          )}
          {key === 'pyq23-opt-c' && (
            <>
              <line x1={0} y1={19} x2={0} y2={30} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
              <line x1={16.5} y1={-9.5} x2={27} y2={-15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={29} y={-13} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
            </>
          )}
          {key === 'pyq23-opt-d' && (
            <>
              <line x1={16.5} y1={-9.5} x2={27} y2={-15} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={29} y={-13} fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
              <line x1={-16.5} y1={-9.5} x2={-27} y2={-15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={-42} y={-13} fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
              <line x1={0} y1={19} x2={0} y2={30} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={0} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={10.5} fontWeight={800}>Br</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq23-sol') {
    return (
      <svg viewBox="0 0 660 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={120} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          A = 4-Nitroanisole (p-major) · —OCH₃ (o/p) + —NO₂ (meta) BOTH direct to C2 & C6
        </text>
        <text x={330} y={78} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>
          Excess Br₂ / Fe → B = 2,6-dibromo-4-nitroanisole (2 Br introduced ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-24: Reimer-Tiemann intermediate ==================== */
  if (key.startsWith('pyq24-opt-')) {
    return (
      <svg viewBox="0 0 180 112" className="block w-full max-w-[170px] h-auto mx-auto select-none">
        <g transform="translate(68, 60)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={14} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>
            {key === 'pyq24-opt-a' ? 'OH' : 'O⁻Na⁺'}
          </text>
          <line x1={17.3} y1={-10} x2={30} y2={-17} stroke={ink.nucleophile} strokeWidth={1.8} />
          <text x={33} y={-14} fill={ink.nucleophile} fontSize={12} fontWeight={800}>
            {key === 'pyq24-opt-c' ? 'CH₃' : key === 'pyq24-opt-d' ? 'CHO' : 'CHCl₂'}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq24-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          C₆H₅<tspan fill={solInk.oxygen}>O⁻Na⁺</tspan> + <tspan fill={solInk.nucleophile}>:CCl₂</tspan> → o-(<tspan fill={solInk.oxygen}>O⁻Na⁺</tspan>)—C₆H₄—<tspan fill={solInk.nucleophile}>CHCl₂</tspan> (Intermediate ✓)
        </text>
        <text x={320} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          In aq. NaOH the phenol stays ionized as O⁻Na⁺; —CHCl₂ later hydrolyzes to —CHO
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-25: Picric acid ==================== */
  if (key === 'pyq25-sol') {
    return (
      <svg viewBox="0 0 660 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={116} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>
          Picric acid = 2,4,6-trinitrophenol (NOT trinitrotoluene → Stmt I false)
        </text>
        <text x={330} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>
          Phenol-2,4-disulphonic acid + conc. HNO₃ → Picric acid in high yield (Stmt II ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-26: Ethanol -> Jones -> KMnO4 -> Soda lime ==================== */
  if (key === 'pyq26-prompt') {
    return (
      <svg viewBox="0 0 540 124" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={124} />
        <text x={96} y={66} textAnchor="middle" fill={ink.carbon} fontSize={16} fontWeight={800} className="chem-text">CH₃CH₂—OH</text>
        <McqArrow x1={174} x2={414} y={62} top2="(i) Jones’ Reagent" top="(ii) KMnO₄" bottom="(iii) NaOH, CaO, Δ" colored={colored} topRole="oxygen" bottomRole="nucleophile" fontSize={12} />
        <text x={458} y={67} textAnchor="middle" fill={ink.muted} fontSize={18} fontWeight={800}>P</text>
      </svg>
    );
  }
  if (key === 'pyq26-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          CH₃CH₂OH —(Jones / KMnO₄)→ <tspan fill={solInk.oxygen}>CH₃COOH</tspan>
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          CH₃COOH —(NaOH, CaO, Δ · −CO₂/Na₂CO₃)→ CH₄ (Methane ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-27: Not possible reaction ==================== */
  if (key.startsWith('pyq27-opt-')) {
    return (
      <svg viewBox="0 0 240 106" className="block w-full max-w-[230px] h-auto mx-auto select-none">
        <g transform="translate(36, 54)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          <line x1={0} y1={-17} x2={0} y2={-27} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-30} textAnchor="middle" fill={ink.oxygen} fontSize={10} fontWeight={800}>
            {key === 'pyq27-opt-b' ? 'Cl' : key === 'pyq27-opt-c' ? 'OH' : 'OCH₃'}
          </text>
        </g>
        <McqArrow
          x1={66}
          x2={150}
          y={54}
          top={
            key === 'pyq27-opt-a'
              ? 'Cl₂ / AlCl₃'
              : key === 'pyq27-opt-b'
                ? 'NaOH'
                : key === 'pyq27-opt-c'
                  ? 'HCl'
                  : 'HBr'
          }
          bottom={key === 'pyq27-opt-b' ? 'High T, H⁺' : undefined}
          colored={colored}
          fontSize={10.5}
        />
        <g transform="translate(190, 54)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          <line x1={0} y1={-17} x2={0} y2={-27} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-30} textAnchor="middle" fill={ink.oxygen} fontSize={10} fontWeight={800}>
            {key === 'pyq27-opt-a' ? 'OCH₃' : key === 'pyq27-opt-c' ? 'Cl' : 'OH'}
          </text>
          {key === 'pyq27-opt-a' && (
            <>
              <line x1={0} y1={17} x2={0} y2={27} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={0} y={38} textAnchor="middle" fill={ink.oxygen} fontSize={10} fontWeight={800}>Cl</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq27-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={44} textAnchor="middle" fill={solInk.oxygen} fontSize={14} fontWeight={800}>
          C₆H₅—OH + HCl  ↛  C₆H₅—Cl (NOT possible)
        </text>
        <text x={320} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          C(sp²)–O partial double bond & unstable aryl cation block nucleophilic halide attack
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-28: Bromination of phenol in CS2/CHCl3 ==================== */
  if (key === 'pyq28-sol') {
    return (
      <svg viewBox="0 0 660 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={116} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>
          Phenol in CS₂ / CHCl₃ needs NO Lewis acid catalyst (Stmt I false)
        </text>
        <text x={330} y={76} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800}>
          When present (e.g. FeBr₃ on benzene), Lewis acid polarizes Br₂ → Br⁺ (Stmt II ✓)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-29: Boiling points comparison ==================== */
  if (key === 'pyq29-prompt') {
    return (
      <svg viewBox="0 0 540 154" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={154} />
        <g fontSize={13.5} fontWeight={700} fill={ink.carbon} className="chem-text">
          <text x={44} y={38}>I.   H₃C—CH₂—O—CH₂—CH₂—CH₃ (Ethoxypropane)</text>
          <text x={44} y={70}>II.  H₃C—CH₂—CH₂—CH₂—CH₃ (Pentane)</text>
          <text x={44} y={102}>III. CH₃—CH₂—C(=O)—CH₂—CH₃ (Pentan-3-one)</text>
          <text x={44} y={134}>IV. H₃C—CH(OH)—CH₂—CH₂—CH₃ (Pentan-2-ol)</text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq29-sol') {
    return (
      <svg viewBox="0 0 660 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={120} />
        <text x={330} y={44} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          <tspan fill={solInk.muted}>II. Pentane (36 °C)</tspan> &lt; <tspan fill={solInk.nucleophile}>I. Ether (63 °C)</tspan> &lt; <tspan fill={solInk.oxygen}>III. Ketone (102 °C)</tspan> &lt; <tspan fill={solInk.nitrogen}>IV. Alcohol (119 °C)</tspan>
        </text>
        <text x={330} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Dispersion &lt; weak C—O dipole &lt; strong C=O dipole &lt; intermolecular H-bonding
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-30: Chlorobenzene -> Dow's -> conc HNO3 -> Picric acid ==================== */
  if (key === 'pyq30-prompt') {
    return (
      <svg viewBox="0 0 560 126" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={126} />
        <g transform="translate(64, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-33} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-37} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>Cl</text>
        </g>
        <McqArrow x1={104} x2={252} y={66} top="+ NaOH, 623 K" bottom="300 atm" colored={colored} topRole="nucleophile" fontSize={11} />
        <text x={274} y={71} textAnchor="middle" fill={ink.carbon} fontSize={14.5} fontWeight={800}>X</text>
        <McqArrow x1={296} x2={364} y={66} top="HCl" colored={colored} topRole="hydrogen" fontSize={11.5} />
        <text x={386} y={71} textAnchor="middle" fill={ink.carbon} fontSize={14.5} fontWeight={800}>Y</text>
        <McqArrow x1={408} x2={498} y={66} top="Conc. HNO₃" colored={colored} topRole="oxygen" fontSize={11} />
        <text x={524} y={71} textAnchor="middle" fill={ink.muted} fontSize={15} fontWeight={800}>Z</text>
      </svg>
    );
  }
  if (key.startsWith('pyq30-opt-')) {
    return (
      <svg viewBox="0 0 156 118" className="block w-full max-w-[146px] h-auto mx-auto select-none">
        <g transform="translate(78, 60)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-31} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-35} textAnchor="middle" fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
          {(key === 'pyq30-opt-a' || key === 'pyq30-opt-b' || key === 'pyq30-opt-d') && (
            <>
              <line x1={0} y1={20} x2={0} y2={31} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={0} y={44} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={800}>NO₂</text>
            </>
          )}
          {(key === 'pyq30-opt-b' || key === 'pyq30-opt-c' || key === 'pyq30-opt-d') && (
            <>
              <line x1={17.3} y1={-10} x2={28} y2={-16} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={31} y={-13} fill={ink.nitrogen} fontSize={11} fontWeight={800}>NO₂</text>
            </>
          )}
          {key === 'pyq30-opt-b' && (
            <>
              <line x1={-17.3} y1={-10} x2={-28} y2={-16} stroke={ink.nitrogen} strokeWidth={1.8} />
              <text x={-52} y={-13} fill={ink.nitrogen} fontSize={11} fontWeight={800}>O₂N</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq30-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={92} y={66} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>PhO⁻Na⁺ (X)</text>
        <McqArrow x1={152} x2={228} y={62} top="HCl" colored={true} topRole="hydrogen" fontSize={11.5} />
        <text x={274} y={66} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800}>PhOH (Y)</text>
        <McqArrow x1={322} x2={426} y={62} top="conc. HNO₃" colored={true} topRole="oxygen" fontSize={11.5} />
        <text x={534} y={66} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>2,4,6-Trinitrophenol (Z) ✓</text>
      </svg>
    );
  }

  return null;
}
