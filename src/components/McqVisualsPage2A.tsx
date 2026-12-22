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

export function renderVisualPage2A(
  visualKey: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==================== Q106: Benzene 6-step Stephen -> Benzaldehyde ==================== */
  if (visualKey === 'q106-prompt') {
    return (
      <svg viewBox="0 0 560 176" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={176} />
        <g transform="translate(88, 90)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} strokeWidth={2.2} />
        </g>
        <g fontSize={12.5} fontWeight={600} className="chem-text">
          <text x={286} y={32} textAnchor="middle" fill={ink.oxygen}>(1) HNO₃ / H₂SO₄</text>
          <text x={286} y={50} textAnchor="middle" fill={ink.nucleophile}>(2) Sn / HCl</text>
          <McqArrow x1={154} x2={418} y={90} colored={colored} />
          <text x={286} y={110} textAnchor="middle" fill={ink.nitrogen}>(3) NaNO₂ / HCl, 273 K</text>
          <text x={286} y={128} textAnchor="middle" fill={ink.nitrogen}>(4) CuCN / KCN</text>
          <text x={286} y={146} textAnchor="middle" fill={ink.nucleophile}>(5) SnCl₂ / HCl    (6) H₂O</text>
        </g>
        <circle cx={462} cy={90} r={18} fill="none" stroke={ink.electrons} strokeWidth={2.2} />
        <text x={462} y={96} textAnchor="middle" fill={ink.electrons} fontSize={17} fontWeight={700} className="chem-text">P</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q106-opt-')) {
    const sub =
      visualKey === 'q106-opt-a'
        ? { label: 'CHO', color: ink.oxygen }
        : visualKey === 'q106-opt-b'
          ? { label: 'CH₂NH₂', color: ink.nitrogen }
          : visualKey === 'q106-opt-c'
            ? { label: 'COOH', color: ink.oxygen }
            : { label: 'CH₃', color: ink.carbon };
    return (
      <svg viewBox="0 0 180 112" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(90, 72)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={sub.color} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fill={sub.color} fontSize={14} className="chem-text">{sub.label}</text>
        </g>
      </svg>
    );
  }
  if (visualKey === 'q106-sol') {
    return (
      <svg viewBox="0 0 680 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={124} />
        <g transform="translate(46, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} strokeWidth={2} />
          <McqArrow x1={30} x2={110} y={0} top="HNO₃/H₂SO₄" bottom="Sn/HCl" colored={true} topRole="oxygen" bottomRole="nucleophile" fontSize={10.5} />
          <text x={120} y={5} fill={ink.nitrogen} fontSize={14.5} className="chem-text">Ph—NH₂</text>
          <McqArrow x1={186} x2={278} y={0} top="NaNO₂/HCl" bottom="CuCN/KCN" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={10.5} />
          <text x={288} y={5} fill={ink.nitrogen} fontSize={14.5} className="chem-text">Ph—C≡N</text>
          <McqArrow x1={358} x2={456} y={0} top="SnCl₂/HCl (2e⁻)" bottom="then H₂O" colored={true} topRole="nucleophile" bottomRole="hydrogen" fontSize={10.5} />
          <g transform="translate(524, 6)">
            <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-21} x2={0} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
            <text x={0} y={-43} textAnchor="middle" fill={ink.oxygen} fontSize={14} className="chem-text">CHO</text>
            <text x={0} y={36} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>P = Benzaldehyde ✓</text>
          </g>
        </g>
      </svg>
    );
  }

  /* ==================== Q107: 1,3,5-Trinitrobenzene -> Mesitylene ==================== */
  if (visualKey === 'q107-prompt') {
    return (
      <svg viewBox="0 0 580 184" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={184} />
        {/* Exact Slide 67 orientation: 1,3,5-trinitrobenzene */}
        <g transform="translate(106, 98)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-28} x2={0} y2={-48} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={0} y={-54} textAnchor="middle" fill={ink.nitrogen} fontSize={14.5} className="chem-text">NO₂</text>
          <line x1={-24.2} y1={14} x2={-42} y2={24} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={-64} y={32} fill={ink.nitrogen} fontSize={14.5} className="chem-text">O₂N</text>
          <line x1={24.2} y1={14} x2={42} y2={24} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={45} y={32} fill={ink.nitrogen} fontSize={14.5} className="chem-text">NO₂</text>
        </g>
        <g fontSize={12.5} fontWeight={600} className="chem-text">
          <text x={324} y={40} textAnchor="middle" fill={ink.nucleophile}>(1) Sn / HCl</text>
          <text x={324} y={58} textAnchor="middle" fill={ink.nitrogen}>(2) NaNO₂ / HCl, 273 K</text>
          <McqArrow x1={196} x2={452} y={96} colored={colored} />
          <text x={324} y={116} textAnchor="middle" fill={ink.nitrogen}>(3) CuCN / KCN</text>
          <text x={324} y={134} textAnchor="middle" fill={ink.electrons}>(4) SnCl₂ / HCl (then H₂O)</text>
          <text x={324} y={152} textAnchor="middle" fill={ink.oxygen}>(5) Zn–Hg / HCl</text>
        </g>
        <circle cx={496} cy={96} r={18} fill="none" stroke={ink.electrons} strokeWidth={2.2} />
        <text x={496} y={102} textAnchor="middle" fill={ink.electrons} fontSize={17} fontWeight={700} className="chem-text">P</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q107-opt-')) {
    const g =
      visualKey === 'q107-opt-a'
        ? { top: 'CH₃', bl: 'H₃C', br: 'CH₃', c: ink.carbon }
        : visualKey === 'q107-opt-b'
          ? { top: 'CHO', bl: 'OHC', br: 'CHO', c: ink.oxygen }
          : visualKey === 'q107-opt-c'
            ? { top: 'NH₂', bl: 'H₂N', br: 'NH₂', c: ink.nitrogen }
            : { top: 'CN', bl: 'NC', br: 'CN', c: ink.nitrogen };
    return (
      <svg viewBox="0 0 180 120" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(90, 68)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-22} x2={0} y2={-38} stroke={g.c} strokeWidth={1.9} />
          <text x={0} y={-43} textAnchor="middle" fill={g.c} fontSize={12.5} className="chem-text">{g.top}</text>
          <line x1={-19} y1={11} x2={-34} y2={20} stroke={g.c} strokeWidth={1.9} />
          <text x={-37} y={28} textAnchor="end" fill={g.c} fontSize={12.5} className="chem-text">{g.bl}</text>
          <line x1={19} y1={11} x2={34} y2={20} stroke={g.c} strokeWidth={1.9} />
          <text x={37} y={28} textAnchor="start" fill={g.c} fontSize={12.5} className="chem-text">{g.br}</text>
        </g>
      </svg>
    );
  }
  if (visualKey === 'q107-sol') {
    return (
      <svg viewBox="0 0 680 138" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={138} />
        <g transform="translate(76, 70)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
          <text x={0} y={-24} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} className="chem-text">NO₂</text>
          <text x={-24} y={24} textAnchor="end" fill={ink.nitrogen} fontSize={11.5} className="chem-text">O₂N</text>
          <text x={24} y={24} textAnchor="start" fill={ink.nitrogen} fontSize={11.5} className="chem-text">NO₂</text>
        </g>
        <McqArrow x1={134} x2={224} y={70} top="(1)–(3)" bottom="→ 3× CN" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={11} />
        <g transform="translate(274, 70)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
          <text x={0} y={-24} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} className="chem-text">CN</text>
          <text x={-24} y={24} textAnchor="end" fill={ink.nitrogen} fontSize={11.5} className="chem-text">NC</text>
          <text x={24} y={24} textAnchor="start" fill={ink.nitrogen} fontSize={11.5} className="chem-text">CN</text>
        </g>
        <McqArrow x1={322} x2={412} y={70} top="SnCl₂/HCl" bottom="→ 3× CHO" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={11} />
        <g transform="translate(462, 70)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
          <text x={0} y={-24} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} className="chem-text">CHO</text>
          <text x={-24} y={24} textAnchor="end" fill={ink.oxygen} fontSize={11.5} className="chem-text">OHC</text>
          <text x={24} y={24} textAnchor="start" fill={ink.oxygen} fontSize={11.5} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={514} x2={582} y={70} top="Zn–Hg" bottom="HCl" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={11} />
        <g transform="translate(626, 70)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-19} x2={0} y2={-33} stroke={ink.carbon} strokeWidth={2} />
          <line x1={-16.5} y1={9.5} x2={-28} y2={16} stroke={ink.carbon} strokeWidth={2} />
          <line x1={16.5} y1={9.5} x2={28} y2={16} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={48} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>Mesitylene ✓</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q108: Mg2C3 7-step -> Mesitylene ==================== */
  if (visualKey === 'q108-prompt') {
    return (
      <svg viewBox="0 0 580 184" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={184} />
        <text x={82} y={96} textAnchor="middle" fill={ink.carbon} fontSize={20} className="chem-text">Mg₂C₃</text>
        <g fontSize={12.5} fontWeight={600} className="chem-text">
          <text x={306} y={28} textAnchor="middle" fill={ink.hydrogen}>(1) H₂O    (2) Red hot Fe tube</text>
          <text x={306} y={48} textAnchor="middle" fill={ink.oxygen}>(3) KMnO₄ / KOH, Δ    (4) H⊕</text>
          <McqArrow x1={154} x2={456} y={90} colored={colored} />
          <text x={306} y={112} textAnchor="middle" fill={ink.oxygen}>(5) SOCl₂ (xs)</text>
          <text x={306} y={132} textAnchor="middle" fill={ink.nucleophile}>(6) H₂ / Pd, BaSO₄ (Rosenmund)</text>
          <text x={306} y={152} textAnchor="middle" fill={ink.oxygen}>(7) Red P / HI</text>
        </g>
        <circle cx={498} cy={90} r={18} fill="none" stroke={ink.electrons} strokeWidth={2.2} />
        <text x={498} y={96} textAnchor="middle" fill={ink.electrons} fontSize={17} fontWeight={700} className="chem-text">P</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q108-opt-')) {
    return (
      <svg viewBox="0 0 180 116" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {visualKey === 'q108-opt-a' && (
          <g transform="translate(90, 64)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-19} y1={11} x2={-32} y2={19} stroke={ink.carbon} strokeWidth={2} />
            <line x1={19} y1={11} x2={32} y2={19} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {visualKey === 'q108-opt-b' && (
          <g transform="translate(90, 60)">
            <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {visualKey === 'q108-opt-c' && (
          <g transform="translate(90, 66)">
            <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={12} className="chem-text">CHO</text>
            <line x1={-17.3} y1={10} x2={-30} y2={18} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={-33} y={24} textAnchor="end" fill={ink.oxygen} fontSize={12} className="chem-text">OHC</text>
            <line x1={17.3} y1={10} x2={30} y2={18} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={33} y={24} textAnchor="start" fill={ink.oxygen} fontSize={12} className="chem-text">CHO</text>
          </g>
        )}
        {visualKey === 'q108-opt-d' && (
          <g transform="translate(90, 64)">
            <HexRing cx={0} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-19} y1={11} x2={-32} y2={19} stroke={ink.carbon} strokeWidth={2} />
            <line x1={19} y1={11} x2={32} y2={19} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
      </svg>
    );
  }
  if (visualKey === 'q108-sol') {
    return (
      <svg viewBox="0 0 680 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={124} />
        <g transform="translate(26, 64)" fontSize={13.5} className="chem-text">
          <text x={0} y={4} fill={ink.carbon}>Mg₂C₃</text>
          <McqArrow x1={52} x2={112} y={0} top="H₂O" colored={true} topRole="hydrogen" fontSize={10.5} />
          <text x={120} y={4} fill={ink.electrons}>CH₃C≡CH</text>
          <McqArrow x1={194} x2={264} y={0} top="Red hot Fe" bottom="3× trimer" colored={true} topRole="oxygen" bottomRole="muted" fontSize={10} />
          <text x={274} y={4} fill={ink.carbon}>Mesitylene</text>
          <McqArrow x1={356} x2={446} y={0} top="KMnO₄→SOCl₂" bottom="Rosenmund" colored={true} topRole="oxygen" bottomRole="nucleophile" fontSize={10} />
          <text x={454} y={4} fill={ink.oxygen}>C₆H₃(CHO)₃</text>
          <McqArrow x1={538} x2={598} y={0} top="Red P" bottom="HI" colored={true} topRole="oxygen" bottomRole="hydrogen" fontSize={10} />
          <g transform="translate(626, 2)">
            <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-17} x2={0} y2={-29} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-14.7} y1={8.5} x2={-24} y2={14} stroke={ink.carbon} strokeWidth={2} />
            <line x1={14.7} y1={8.5} x2={24} y2={14} stroke={ink.carbon} strokeWidth={2} />
          </g>
        </g>
      </svg>
    );
  }

  /* ==================== Q109: Benzamide dual synthesis -> P & Q ==================== */
  if (visualKey === 'q109-prompt') {
    return (
      <svg viewBox="0 0 640 190" className="block w-full max-w-[640px] h-auto mx-auto select-none">
        <McqSurfaceBg width={640} height={190} />
        {/* Left product P */}
        <circle cx={44} cy={102} r={18} fill="none" stroke={ink.electrons} strokeWidth={2.2} />
        <text x={44} y={108} textAnchor="middle" fill={ink.electrons} fontSize={17} fontWeight={700} className="chem-text">P</text>

        {/* Left-pointing arrow from centered Benzamide to P */}
        <line x1={266} y1={102} x2={72} y2={102} stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" />
        <polyline points="82,96 72,102 82,108" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <g fontSize={11.5} fontWeight={600} className="chem-text" textAnchor="middle">
          <text x={170} y={44} fill={ink.nucleophile}>(1) B₂H₆, then H₂O</text>
          <text x={170} y={62} fill={ink.nitrogen}>(2) HNO₂, 278 K</text>
          <text x={170} y={80} fill={ink.oxygen}>(3) Red P / Cl₂</text>
          <text x={170} y={124} fill={ink.nitrogen}>(4) AgNO₂</text>
          <text x={170} y={142} fill={ink.hydrogen}>(5) H₂ / Ni</text>
        </g>

        {/* Exact Slide 68 centered Benzamide */}
        <g transform="translate(320, 108)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-26} x2={0} y2={-46} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={0} y={-52} textAnchor="middle" fill={ink.nitrogen} fontSize={15} className="chem-text">CONH₂</text>
        </g>

        {/* Right-pointing arrow from centered Benzamide to Q */}
        <McqArrow x1={374} x2={564} y={102} colored={colored} />
        <g fontSize={11.5} fontWeight={600} className="chem-text" textAnchor="middle">
          <text x={468} y={44} fill={ink.nucleophile}>(1) LiAlH₄</text>
          <text x={468} y={62} fill={ink.nitrogen}>(2) NaNO₂ / HCl</text>
          <text x={468} y={80} fill={ink.oxygen}>(3) HCl / ZnCl₂</text>
          <text x={468} y={124} fill={ink.oxygen}>(4) NaI / acetone</text>
          <text x={468} y={142} fill={ink.nitrogen}>(5) AgCN</text>
        </g>

        <circle cx={596} cy={102} r={18} fill="none" stroke={ink.oxygen} strokeWidth={2.2} />
        <text x={596} y={108} textAnchor="middle" fill={ink.oxygen} fontSize={17} fontWeight={700} className="chem-text">Q</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q109-opt-')) {
    const pair =
      visualKey === 'q109-opt-a'
        ? { p: 'Ph—CH₂—NH₂', q: 'Ph—CH₂—NC' }
        : visualKey === 'q109-opt-b'
          ? { p: 'Ph—CH₂—NH₂', q: 'Ph—CH₂—CN' }
          : visualKey === 'q109-opt-c'
            ? { p: 'Ph—CH₂—OH', q: 'Ph—CH₂—NC' }
            : { p: 'Ph—NH₂', q: 'Ph—NC' };
    return (
      <svg viewBox="0 0 220 76" className="block w-full max-w-[200px] h-auto mx-auto select-none">
        <text x={110} y={28} textAnchor="middle" fill={ink.electrons} fontSize={13.5} fontWeight={700} className="chem-text">P: {pair.p}</text>
        <text x={110} y={54} textAnchor="middle" fill={ink.nitrogen} fontSize={13.5} fontWeight={700} className="chem-text">Q: {pair.q}</text>
      </svg>
    );
  }
  if (visualKey === 'q109-sol') {
    return (
      <svg viewBox="0 0 680 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={128} />
        <g fontSize={12.5} className="chem-text">
          <text x={24} y={44}>
            <tspan fill={ink.electrons} fontWeight={700}>Path P: </tspan>
            <tspan fill={ink.carbon}>PhCONH₂</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.nitrogen}>PhCH₂NH₂</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.oxygen}>PhCH₂OH</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.oxygen}>PhCH₂Cl</tspan>
            <tspan fill={ink.muted}> —[AgNO₂]→ </tspan>
            <tspan fill={ink.nitrogen}>PhCH₂NO₂</tspan>
            <tspan fill={ink.muted}> —[H₂/Ni]→ </tspan>
            <tspan fill={ink.nitrogen} fontWeight={700}>PhCH₂NH₂ ✓</tspan>
          </text>
          <text x={24} y={88}>
            <tspan fill={ink.oxygen} fontWeight={700}>Path Q: </tspan>
            <tspan fill={ink.carbon}>PhCONH₂</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.nitrogen}>PhCH₂NH₂</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.oxygen}>PhCH₂OH</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.oxygen}>PhCH₂Cl</tspan>
            <tspan fill={ink.muted}> → </tspan>
            <tspan fill={ink.oxygen}>PhCH₂I</tspan>
            <tspan fill={ink.muted}> —[AgCN]→ </tspan>
            <tspan fill={ink.nitrogen} fontWeight={700}>PhCH₂NC ✓</tspan>
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q110–Q111: CH3CHO & Acetone ==================== */
  if (visualKey === 'q110-prompt' || visualKey === 'q110-sol') {
    const isSol = visualKey === 'q110-sol';
    return (
      <svg viewBox="0 0 650 184" className="block w-full max-w-[650px] h-auto mx-auto select-none">
        <McqSurfaceBg width={650} height={184} />
        {/* Q110: CH3CHO */}
        <g transform="translate(46, 56)">
          <text x={0} y={5} fill={ink.carbon} fontSize={16} className="chem-text">Q110:  CH₃CHO</text>
          <McqArrow x1={142} x2={346} y={0} top="Clemmensen  /  Wolff–Kishner  /  Red P/HI" colored={colored || isSol} topRole="nucleophile" fontSize={11.5} />
          <text x={368} y={5} fill={isSol ? ink.nitrogen : ink.muted} fontSize={16} fontWeight={700} className="chem-text">
            {isSol ? 'CH₃—CH₃ (Ethane ✓)' : '?'}
          </text>
        </g>
        {/* Q111: Acetone exact inverted-Y orientation */}
        <g transform="translate(46, 134)">
          <text x={0} y={5} fill={ink.carbon} fontSize={15} className="chem-text">Q111:</text>
          <g transform="translate(88, 2)">
            <VDoubleBond x={0} y1={-4} y2={-24} color={ink.oxygen} />
            <text x={-6} y={-29} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
            <line x1={0} y1={-2} x2={-20} y2={14} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={-2} x2={20} y2={14} stroke={ink.carbon} strokeWidth={2.1} />
          </g>
          <McqArrow x1={142} x2={346} y={0} top="Clemmensen  /  Wolff–Kishner  /  Red P/HI" colored={colored || isSol} topRole="nucleophile" fontSize={11.5} />
          <text x={368} y={5} fill={isSol ? ink.nitrogen : ink.muted} fontSize={16} fontWeight={700} className="chem-text">
            {isSol ? 'CH₃—CH₂—CH₃ (Propane ✓)' : '?'}
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q112: 4-Oxo-4-phenylbutanoic acid ==================== */
  if (visualKey === 'q112-prompt') {
    return (
      <svg viewBox="0 0 580 154" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={154} />
        {/* Exact Slide 69 Q112 orientation */}
        <g transform="translate(76, 86)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} strokeWidth={2.1} />
          <polyline points="22.5,-13 46,-26 70,-13 94,-26 118,-13 142,-26" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={46} y1={-26} y2={-48} color={ink.oxygen} />
          <text x={40} y={-53} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <VDoubleBond x={118} y1={-13} y2={10} color={ink.oxygen} />
          <text x={112} y={26} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={146} y={-22} fill={ink.oxygen} fontSize={15} className="chem-text">OH</text>
        </g>
        <McqArrow x1={264} x2={446} y={80} top="C.R.  /  W.K.R.  /  Red P/HI" colored={colored} topRole="nucleophile" fontSize={12} />
        <text x={476} y={86} fill={ink.muted} fontSize={20} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q112-opt-')) {
    return (
      <svg viewBox="0 0 230 96" className="block w-full max-w-[216px] h-auto mx-auto select-none">
        {(visualKey === 'q112-opt-a' || visualKey === 'q112-opt-b') && (
          <g transform="translate(46, 54)">
            <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={2} />
            <polyline points="17.3,-10 36,-20 55,-10 74,-20 93,-10 112,-20" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
            <VDoubleBond x={93} y1={-10} y2={10} color={ink.oxygen} gap={4} />
            <text x={87} y={24} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={115} y={-16} fill={ink.oxygen} fontSize={13} className="chem-text">OH</text>
          </g>
        )}
        {visualKey === 'q112-opt-c' && (
          <g transform="translate(56, 54)">
            <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={2} />
            <polyline points="17.3,-10 36,-20 55,-10 74,-20 93,-10" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
          </g>
        )}
        {visualKey === 'q112-opt-d' && (
          <g transform="translate(56, 54)">
            <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={2} />
            <polyline points="17.3,-10 36,-20 55,-10 74,-20 93,-10" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
          </g>
        )}
      </svg>
    );
  }
  if (visualKey === 'q112-sol') {
    return (
      <svg viewBox="0 0 660 150" className="block w-full h-auto select-none">
        <McqSurfaceBg width={660} height={150} />
        <g transform="translate(42, 46)">
          <text x={0} y={4} fill={ink.electrons} fontSize={13} fontWeight={700}>C.R. &amp; W.K.R. (ketone only):</text>
          <g transform="translate(260, 4)">
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} strokeWidth={1.9} />
            <polyline points="15.6,-9 34,-18 52,-9 70,-18 88,-9 106,-18" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <VDoubleBond x={88} y1={-9} y2={8} color={ink.oxygen} gap={3.8} />
            <text x={82} y={20} fill={ink.oxygen} fontSize={12} className="chem-text">O</text>
            <text x={110} y={-14} fill={ink.oxygen} fontSize={12.5} className="chem-text">OH</text>
            <text x={156} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>4-Phenylbutanoic acid ✓</text>
          </g>
        </g>
        <g transform="translate(42, 112)">
          <text x={0} y={4} fill={ink.oxygen} fontSize={13} fontWeight={700}>Red P / HI (ketone + COOH):</text>
          <g transform="translate(260, 0)">
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} strokeWidth={1.9} />
            <polyline points="15.6,-9 34,-18 52,-9 70,-18 88,-9" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <text x={156} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>n-Butylbenzene ✓</text>
          </g>
        </g>
      </svg>
    );
  }

  /* ==================== Q113–Q114: (3R) & (3S)-3-Methylcyclohexanone ==================== */
  if (visualKey === 'q113-prompt' || visualKey === 'q113-sol') {
    const isSol = visualKey === 'q113-sol';
    return (
      <svg viewBox="0 0 600 180" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={180} />
        {/* Q113 Dashed Me */}
        <g transform="translate(96, 56)">
          <text x={-64} y={5} fill={ink.muted} fontSize={12.5} fontWeight={700}>Q113</text>
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={ink.oxygen} gap={4} />
          <text x={-5} y={-44} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          <DashedWedge x1={19} y1={11} x2={38} y2={22} color={ink.nucleophile} halfWidth={4} />
        </g>
        {/* Q114 Wedged Me */}
        <g transform="translate(96, 134)">
          <text x={-64} y={5} fill={ink.muted} fontSize={12.5} fontWeight={700}>Q114</text>
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={ink.oxygen} gap={4} />
          <text x={-5} y={-44} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          <SolidWedge x1={19} y1={11} x2={38} y2={22} color={ink.nucleophile} halfWidth={4} />
        </g>

        <McqArrow x1={164} x2={354} y={95} top="C.R. / W.K.R. / Red P/HI" colored={colored || isSol} topRole="nucleophile" fontSize={12} />

        {isSol ? (
          <g transform="translate(454, 95)">
            <HexRing cx={0} cy={0} r={24} color={ink.carbon} strokeWidth={2.1} />
            <line x1={20.8} y1={12} x2={40} y2={23} stroke={ink.carbon} strokeWidth={2.1} />
            {/* Symmetry plane dashed line through C3 and C6 */}
            <line x1={-32} y1={-18} x2={46} y2={26} stroke={ink.electrons} strokeWidth={1.6} strokeDasharray="4 4" />
            <text x={6} y={46} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700}>
              Same Achiral Product (POS ✓)
            </text>
          </g>
        ) : (
          <text x={404} y={102} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Same or Enantiomers?</text>
        )}
      </svg>
    );
  }

  /* ==================== Q115–Q116: Trialdehyde vs Benzoic acid ==================== */
  if (visualKey === 'q115-prompt' || visualKey === 'q115-sol') {
    const isSol = visualKey === 'q115-sol';
    return (
      <svg viewBox="0 0 640 192" className="block w-full max-w-[640px] h-auto mx-auto select-none">
        <McqSurfaceBg width={640} height={192} />
        {/* Q115 top */}
        <g transform="translate(108, 60)">
          <text x={-82} y={4} fill={ink.muted} fontSize={12.5} fontWeight={700}>Q115</text>
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} className="chem-text">CHO</text>
          <line x1={-17.3} y1={10} x2={-30} y2={17} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={-33} y={22} textAnchor="end" fill={ink.oxygen} fontSize={12} className="chem-text">OHC</text>
          <line x1={17.3} y1={10} x2={30} y2={17} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={33} y={22} textAnchor="start" fill={ink.oxygen} fontSize={12} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={188} x2={364} y={60} top="C.R. / W.K.R. / Red P/HI" colored={colored || isSol} topRole="nucleophile" fontSize={11.5} />
        <text x={382} y={65} fill={isSol ? ink.nitrogen : ink.muted} fontSize={14} fontWeight={700} className="chem-text">
          {isSol ? 'All 3 → Mesitylene ✓' : '?'}
        </text>

        {/* Q116 bottom */}
        <g transform="translate(108, 146)">
          <text x={-82} y={4} fill={ink.muted} fontSize={12.5} fontWeight={700}>Q116</text>
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={2} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.oxygen} strokeWidth={1.8} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} className="chem-text">COOH</text>
        </g>
        <McqArrow x1={188} x2={364} y={146} top="C.R. / W.K.R. / Red P/HI" colored={colored || isSol} topRole="oxygen" fontSize={11.5} />
        {isSol ? (
          <g transform="translate(382, 138)" fontSize={12.5} fontWeight={700}>
            <text x={0} y={0} fill={ink.oxygen}>C.R. / W.K.R. → No reduction</text>
            <text x={0} y={20} fill={ink.nitrogen}>Red P / HI → Toluene (Ph—CH₃) ✓</text>
          </g>
        ) : (
          <text x={382} y={151} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  /* ==================== Q117: 2,6-Diisopropylcyclohexane-1,4-dione ==================== */
  if (visualKey === 'q117-prompt' || visualKey === 'q117-sol') {
    const isSol = visualKey === 'q117-sol';
    return (
      <svg viewBox="0 0 560 176" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={176} />
        {/* Exact Slide 69 Q117 orientation */}
        <g transform="translate(116, 88)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-26} y2={-46} color={ink.oxygen} />
          <text x={-6} y={-51} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
          <VDoubleBond x={0} y1={26} y2={46} color={ink.oxygen} />
          <text x={-6} y={62} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
          {/* Left isopropyl at upper-left vertex (-22.5, -13) */}
          <line x1={-22.5} y1={-13} x2={-42} y2={-24} stroke={ink.carbon} strokeWidth={2} />
          <line x1={-42} y1={-24} x2={-42} y2={-42} stroke={ink.carbon} strokeWidth={2} />
          <line x1={-42} y1={-24} x2={-58} y2={-15} stroke={ink.carbon} strokeWidth={2} />
          {/* Right isopropyl at upper-right vertex (22.5, -13) */}
          <line x1={22.5} y1={-13} x2={42} y2={-24} stroke={ink.carbon} strokeWidth={2} />
          <line x1={42} y1={-24} x2={42} y2={-42} stroke={ink.carbon} strokeWidth={2} />
          <line x1={42} y1={-24} x2={58} y2={-15} stroke={ink.carbon} strokeWidth={2} />
        </g>

        <McqArrow x1={206} x2={366} y={88} top="Excess C.R. / W.K.R." bottom="or Red P/HI" colored={colored || isSol} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />

        {isSol ? (
          <g transform="translate(454, 88)">
            <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
            <line x1={-22.5} y1={-13} x2={-42} y2={-24} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-42} y1={-24} x2={-42} y2={-42} stroke={ink.carbon} strokeWidth={2} />
            <line x1={-42} y1={-24} x2={-58} y2={-15} stroke={ink.carbon} strokeWidth={2} />
            <line x1={22.5} y1={-13} x2={42} y2={-24} stroke={ink.carbon} strokeWidth={2} />
            <line x1={42} y1={-24} x2={42} y2={-42} stroke={ink.carbon} strokeWidth={2} />
            <line x1={42} y1={-24} x2={58} y2={-15} stroke={ink.carbon} strokeWidth={2} />
            <text x={0} y={54} textAnchor="middle" fill={ink.nitrogen} fontSize={12} fontWeight={700}>
              1,3-Diisopropylcyclohexane ✓
            </text>
          </g>
        ) : (
          <text x={426} y={94} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q117-opt-')) {
    return (
      <svg viewBox="0 0 180 112" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {(visualKey === 'q117-opt-a' || visualKey === 'q117-opt-c' || visualKey === 'q117-opt-d') && (
          <g transform="translate(90, 62)">
            <HexRing cx={0} cy={0} r={22} aromatic={visualKey === 'q117-opt-d'} color={ink.carbon} strokeWidth={2} />
            {visualKey === 'q117-opt-c' && (
              <>
                <VDoubleBond x={0} y1={-22} y2={-38} color={ink.oxygen} gap={3.8} />
                <text x={-5} y={-42} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
              </>
            )}
            <line x1={-19} y1={-11} x2={-34} y2={-20} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={-34} y1={-20} x2={-34} y2={-34} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={-34} y1={-20} x2={-46} y2={-13} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={19} y1={-11} x2={34} y2={-20} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={34} y1={-20} x2={34} y2={-34} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={34} y1={-20} x2={46} y2={-13} stroke={ink.carbon} strokeWidth={1.9} />
          </g>
        )}
        {visualKey === 'q117-opt-b' && (
          <g transform="translate(90, 58)">
            <HexRing cx={0} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-22} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={-35} x2={-11} y2={-44} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={-35} x2={11} y2={-44} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={22} x2={0} y2={35} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={35} x2={-11} y2={44} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={0} y1={35} x2={11} y2={44} stroke={ink.carbon} strokeWidth={1.9} />
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q118: 1-(4-Hydroxycyclohexyl)ethanone ==================== */
  if (visualKey === 'q118-prompt' || visualKey === 'q118-sol') {
    const isSol = visualKey === 'q118-sol';
    return (
      <svg viewBox="0 0 600 184" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={184} />
        {/* Exact Slide 69 Q118 orientation */}
        <g transform="translate(106, 98)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
          <line x1={-22.5} y1={13} x2={-42} y2={24} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-68} y={34} fill={ink.oxygen} fontSize={15} className="chem-text">HO</text>
          <line x1={22.5} y1={-13} x2={46} y2={-26} stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={46} y1={-26} y2={-48} color={ink.oxygen} />
          <text x={40} y={-53} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <line x1={46} y1={-26} x2={70} y2={-13} stroke={ink.carbon} strokeWidth={2.1} />
        </g>

        {/* Branched arrows for C.R. (top) and W.K.R. (bottom) */}
        <line x1={194} y1={96} x2={224} y2={96} stroke={ink.arrow} strokeWidth={2} />
        <line x1={224} y1={52} x2={224} y2={138} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={224} x2={344} y={52} top="C.R. (Zn–Hg/HCl)" colored={colored || isSol} topRole="oxygen" fontSize={11.5} />
        <McqArrow x1={224} x2={344} y={138} top="W.K.R. (N₂H₄/KOH, Δ)" colored={colored || isSol} topRole="electrons" fontSize={11.5} />

        {isSol ? (
          <>
            {/* Top: Ethylcyclohexane */}
            <g transform="translate(420, 52)">
              <HexRing cx={0} cy={0} r={21} color={ink.carbon} strokeWidth={2} />
              <polyline points="18.2,-10.5 36,-20 54,-10.5" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={72} y={4} fill={ink.oxygen} fontSize={12} fontWeight={700}>—OH lost ✓</text>
            </g>
            {/* Bottom: 4-Ethylcyclohexanol */}
            <g transform="translate(420, 138)">
              <HexRing cx={0} cy={0} r={21} color={ink.carbon} strokeWidth={2} />
              <line x1={-18.2} y1={10.5} x2={-34} y2={20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-56} y={27} fill={ink.oxygen} fontSize={13} className="chem-text">HO</text>
              <polyline points="18.2,-10.5 36,-20 54,-10.5" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={72} y={4} fill={ink.nitrogen} fontSize={12} fontWeight={700}>—OH intact ✓</text>
            </g>
          </>
        ) : (
          <>
            <text x={378} y={58} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={378} y={144} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q118-opt-')) {
    const showCrOh = visualKey === 'q118-opt-b' || visualKey === 'q118-opt-c';
    const showCrAlkene = visualKey === 'q118-opt-d';
    const showWkrOh = visualKey === 'q118-opt-a' || visualKey === 'q118-opt-b';
    return (
      <svg viewBox="0 0 240 86" className="block w-full max-w-[228px] h-auto mx-auto select-none">
        <g transform="translate(48, 46)">
          <text x={-42} y={-24} fill={ink.muted} fontSize={10.5} fontWeight={700}>C.R.</text>
          <HexRing cx={0} cy={0} r={17} color={ink.carbon} strokeWidth={1.9} />
          {showCrOh && (
            <>
              <line x1={-14.7} y1={8.5} x2={-26} y2={15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={-44} y={20} fill={ink.oxygen} fontSize={11} className="chem-text">HO</text>
            </>
          )}
          {showCrAlkene && <line x1={-11} y1={-6} x2={-11} y2={6} stroke={ink.electrons} strokeWidth={1.9} />}
          <polyline points="14.7,-8.5 29,-16 43,-8.5" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
        </g>
        <g transform="translate(166, 46)">
          <text x={-42} y={-24} fill={ink.muted} fontSize={10.5} fontWeight={700}>W.K.R.</text>
          <HexRing cx={0} cy={0} r={17} color={ink.carbon} strokeWidth={1.9} />
          {showWkrOh && (
            <>
              <line x1={-14.7} y1={8.5} x2={-26} y2={15} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={-44} y={20} fill={ink.oxygen} fontSize={11} className="chem-text">HO</text>
            </>
          )}
          <polyline points="14.7,-8.5 29,-16 43,-8.5" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
        </g>
      </svg>
    );
  }

  /* ==================== Q119: 4-(2-Trimethylammonioethyl)benzaldehyde ==================== */
  if (visualKey === 'q119-prompt' || visualKey === 'q119-sol') {
    const isSol = visualKey === 'q119-sol';
    return (
      <svg viewBox="0 0 600 198" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={198} />
        {/* Exact Slide 70 Q119 orientation */}
        <g transform="translate(96, 86)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fill={ink.oxygen} fontSize={14.5} className="chem-text">CHO</text>
          {/* —CH2—CH2—N+Me3 Cl- hanging cleanly below */}
          <polyline points="0,24 0,44 20,56 20,74" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
          <text x={24} y={92} textAnchor="middle" fill={ink.nitrogen} fontSize={13.5} className="chem-text">⊕NMe₃ Cl⊖</text>
        </g>

        <line x1={164} y1={96} x2={194} y2={96} stroke={ink.arrow} strokeWidth={2} />
        <line x1={194} y1={52} x2={194} y2={144} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={194} x2={316} y={52} top="C.R. (Acidic)" colored={colored || isSol} topRole="oxygen" fontSize={12} />
        <McqArrow x1={194} x2={316} y={144} top="W.K.R. (KOH, Δ)" colored={colored || isSol} topRole="electrons" fontSize={12} />

        {isSol ? (
          <>
            <g transform="translate(342, 46)" fontSize={13} className="chem-text">
              <text x={0} y={4} fill={ink.carbon}>4-CH₃—C₆H₄—CH₂CH₂—<tspan fill={ink.nitrogen}>⊕NMe₃Cl⊖</tspan></text>
              <text x={0} y={24} fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>Salt stable in acid ✓</text>
            </g>
            <g transform="translate(342, 138)" fontSize={13} className="chem-text">
              <text x={0} y={4} fill={ink.carbon}>4-CH₃—C₆H₄—<tspan fill={ink.electrons}>CH=CH₂</tspan>  <tspan fill={ink.muted}>(+ NMe₃)</tspan></text>
              <text x={0} y={24} fill={ink.electrons} fontSize={11.5} fontWeight={700}>Hofmann E2 → 4-Methylstyrene ✓</text>
            </g>
          </>
        ) : (
          <>
            <text x={352} y={58} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={352} y={150} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q119-opt-')) {
    const p =
      visualKey === 'q119-opt-a'
        ? { top: 'C.R.: p-Me—C₆H₄—CH₂CH₂N⁺Me₃', bot: 'W.K.R.: p-Me—C₆H₄—CH=CH₂' }
        : visualKey === 'q119-opt-b'
          ? { top: 'C.R.: p-Me—C₆H₄—CH=CH₂', bot: 'W.K.R.: p-Me—C₆H₄—CH₂CH₂N⁺Me₃' }
          : visualKey === 'q119-opt-c'
            ? { top: 'C.R.: p-Me—C₆H₄—CH₂CH₂N⁺Me₃', bot: 'W.K.R.: p-Me—C₆H₄—CH₂CH₂N⁺Me₃' }
            : { top: 'C.R.: p-Me—C₆H₄—CH₂CH₃', bot: 'W.K.R.: p-Me—C₆H₄—CH=CH₂' };
    return (
      <svg viewBox="0 0 250 72" className="block w-full max-w-[238px] h-auto mx-auto select-none">
        <text x={125} y={26} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={600} className="chem-text">{p.top}</text>
        <text x={125} y={52} textAnchor="middle" fill={ink.electrons} fontSize={12} fontWeight={600} className="chem-text">{p.bot}</text>
      </svg>
    );
  }

  return null;
}
