import React from 'react';
import {
  getMcqInk,
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
} from './McqSvgPrimitives';

export function renderVisualPyqPart4A(
  key: string,
  colored: boolean,
): React.ReactNode | null {
  const ink = getMcqInk(colored);
  const solInk = getMcqInk(true);

  /* ==================== PYQ-101: CAN + Carbylamine ==================== */
  if (key === 'pyq101-prompt') {
    return (
      <svg viewBox="0 0 600 116" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={116} />
        <text x={152} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={13.5} fontWeight={800}>
          Ceric Ammonium Nitrate
        </text>
        <text x={152} y={76} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={700} className="chem-text">
          (NH₄)₂[Ce(NO₃)₆] → Red complex
        </text>
        <line x1={300} y1={18} x2={300} y2={98} stroke={ink.muted} strokeOpacity={0.35} strokeWidth={1.3} />
        <text x={448} y={48} textAnchor="middle" fill={ink.nitrogen} fontSize={13.5} fontWeight={800}>
          Carbylamine Test
        </text>
        <text x={448} y={76} textAnchor="middle" fill={ink.muted} fontSize={12.5} fontWeight={700} className="chem-text">
          CHCl₃ / alc. KOH → Foul isocyanide
        </text>
      </svg>
    );
  }
  if (key === 'pyq101-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={160} y={46} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">
          R—OH + Ce(IV) → Red [Ce(NO₃)₅(OR)]²⁻
        </text>
        <text x={160} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Diagnostic for alcohols
        </text>
        <line x1={320} y1={18} x2={320} y2={102} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.4} />
        <text x={480} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          R—NH₂ + CHCl₃/KOH → R—N≡C ↑
        </text>
        <text x={480} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Diagnostic for 1° amines
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-102: Tetrahydronaphthol triol + SOCl2 ==================== */
  if (key === 'pyq102-prompt') {
    return (
      <svg viewBox="0 0 560 144" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={144} />
        <g transform="translate(150, 74)">
          <HexRing cx={-16.45} cy={0} r={19} aromatic={false} color={ink.carbon} />
          <HexRing cx={16.45} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={16.45} y1={-19} x2={16.45} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={16.45} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
          <line x1={-16.45} y1={19} x2={-16.45} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-26} y={44} textAnchor="end" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>HO</text>
          <line x1={16.45} y1={19} x2={16.45} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={24} y={44} fill={ink.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">CH₂OH</text>
        </g>
        <McqArrow x1={232} x2={346} y={74} top="SOCl₂" colored={colored} />
        <text x={410} y={78} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>
          A (Major)
        </text>
      </svg>
    );
  }
  if (
    key === 'pyq102-opt-a' ||
    key === 'pyq102-opt-b' ||
    key === 'pyq102-opt-c' ||
    key === 'pyq102-opt-d'
  ) {
    const topGroup = key === 'pyq102-opt-a' || key === 'pyq102-opt-d' ? 'Cl' : 'OH';
    const leftBot = key === 'pyq102-opt-a' || key === 'pyq102-opt-c' ? 'Cl' : 'OH';
    const rightBot = key === 'pyq102-opt-d' ? 'CH₂OH' : 'CH₂Cl';
    return (
      <svg viewBox="0 0 260 132" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={132} />
        <g transform="translate(124, 68)">
          <HexRing cx={-15.6} cy={0} r={18} aromatic={false} color={ink.carbon} />
          <HexRing cx={15.6} cy={0} r={18} aromatic color={ink.carbon} />
          <line x1={15.6} y1={-18} x2={15.6} y2={-32} stroke={ink.carbon} strokeWidth={2} />
          <text x={15.6} y={-37} textAnchor="middle" fill={topGroup === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={12} fontWeight={800}>
            {topGroup}
          </text>
          <line x1={-15.6} y1={18} x2={-15.6} y2={32} stroke={ink.carbon} strokeWidth={2} />
          <text x={-15.6} y={44} textAnchor="middle" fill={leftBot === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={12} fontWeight={800}>
            {leftBot}
          </text>
          <line x1={15.6} y1={18} x2={15.6} y2={32} stroke={ink.carbon} strokeWidth={2} />
          <text x={22} y={44} fill={rightBot === 'CH₂OH' ? ink.oxygen : ink.nucleophile} fontSize={11.5} fontWeight={800} className="chem-text">
            {rightBot}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq102-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <text x={198} y={56} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>
          C(sp²)—OH (phenol): unreactive to SOCl₂
        </text>
        <text x={198} y={84} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          Both sp³ —OH groups → —Cl and —CH₂Cl
        </text>
        <McqArrow x1={356} x2={438} y={68} top="SOCl₂" colored topRole="nucleophile" />
        <g transform="translate(524, 68)">
          <HexRing cx={-14.7} cy={0} r={17} aromatic={false} color={solInk.carbon} />
          <HexRing cx={14.7} cy={0} r={17} aromatic color={solInk.carbon} />
          <line x1={14.7} y1={-17} x2={14.7} y2={-30} stroke={solInk.oxygen} strokeWidth={2} />
          <text x={14.7} y={-34} textAnchor="middle" fill={solInk.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={-14.7} y1={17} x2={-14.7} y2={30} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={-14.7} y={42} textAnchor="middle" fill={solInk.nucleophile} fontSize={12} fontWeight={800}>Cl</text>
          <line x1={14.7} y1={17} x2={14.7} y2={30} stroke={solInk.nucleophile} strokeWidth={2} />
          <text x={20} y={42} fill={solInk.nucleophile} fontSize={11.5} fontWeight={800} className="chem-text">CH₂Cl</text>
        </g>
      </svg>
    );
  }

  /* ==================== PYQ-103: Phenol branching reactions ==================== */
  if (key === 'pyq103-prompt') {
    return (
      <svg viewBox="0 0 600 130" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={130} />
        <text x={72} y={76} textAnchor="middle" fill={ink.nitrogen} fontSize={15} fontWeight={800}>B</text>
        <g>
          <line x1={246} y1={72} x2={96} y2={72} stroke={ink.arrow} strokeWidth={2} />
          <path d="M 103 67 L 96 72 L 103 77" fill="none" stroke={ink.arrow} strokeWidth={2} strokeLinecap="round" />
          <text x={171} y={56} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={700} className="chem-text">
            (i) CHCl₃, NaOH
          </text>
          <text x={171} y={90} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700} className="chem-text">
            (ii) H₃O⁺
          </text>
        </g>
        <g transform="translate(298, 72)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={348} x2={498} y={72} top="Br₂ in CS₂" bottom="273 K" colored={colored} fontSize={12} />
        <text x={524} y={76} textAnchor="middle" fill={ink.nucleophile} fontSize={15} fontWeight={800}>A</text>
      </svg>
    );
  }
  if (
    key === 'pyq103-opt-a' ||
    key === 'pyq103-opt-b' ||
    key === 'pyq103-opt-c' ||
    key === 'pyq103-opt-d'
  ) {
    const aPos = key === 'pyq103-opt-a' || key === 'pyq103-opt-b' ? 'ortho' : 'para';
    const bPos = key === 'pyq103-opt-a' || key === 'pyq103-opt-c' ? 'para' : 'ortho';
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(64, 62)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          <line x1={0} y1={-17} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          {aPos === 'ortho' ? (
            <>
              <line x1={14.7} y1={-8.5} x2={26} y2={-14} stroke={ink.nucleophile} strokeWidth={1.9} />
              <text x={30} y={-11} fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>Br</text>
            </>
          ) : (
            <>
              <line x1={0} y1={17} x2={0} y2={30} stroke={ink.nucleophile} strokeWidth={1.9} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>Br</text>
            </>
          )}
        </g>
        <text x={128} y={66} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>and</text>
        <g transform="translate(186, 62)">
          <HexRing cx={0} cy={0} r={17} aromatic color={ink.carbon} />
          <line x1={0} y1={-17} x2={0} y2={-30} stroke={ink.oxygen} strokeWidth={1.9} />
          <text x={0} y={-34} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          {bPos === 'ortho' ? (
            <>
              <line x1={14.7} y1={-8.5} x2={26} y2={-14} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={29} y={-10} fill={ink.nitrogen} fontSize={11} fontWeight={800}>CHO</text>
            </>
          ) : (
            <>
              <line x1={0} y1={17} x2={0} y2={30} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={0} y={42} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={800}>CHO</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq103-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={175} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13.5} fontWeight={800}>
          A: Br₂ / CS₂ (273 K) → 4-Bromophenol
        </text>
        <text x={175} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Nonpolar medium stops at para-mono-Br
        </text>
        <line x1={340} y1={18} x2={340} y2={106} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.4} />
        <text x={492} y={46} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800}>
          B: CHCl₃ / NaOH → Salicylaldehyde
        </text>
        <text x={492} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          Reimer–Tiemann puts —CHO majorly ortho
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-104: o-Nitrophenol H-bonding ==================== */
  if (key === 'pyq104-prompt' || key === 'pyq104-sol') {
    const pInk = key === 'pyq104-sol' ? solInk : ink;
    return (
      <svg viewBox="0 0 600 124" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={124} />
        <g transform="translate(150, 64)">
          <HexRing cx={0} cy={0} r={20} aromatic color={pInk.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={pInk.oxygen} strokeWidth={2} />
          <text x={6} y={-35} fill={pInk.oxygen} fontSize={12} fontWeight={800}>O—H</text>
          <line x1={17.3} y1={-10} x2={34} y2={-18} stroke={pInk.nitrogen} strokeWidth={2} />
          <text x={37} y={-14} fill={pInk.nitrogen} fontSize={12} fontWeight={800}>NO₂</text>
          <line x1={32} y1={-37} x2={44} y2={-26} stroke={pInk.electrons} strokeWidth={1.8} strokeDasharray="3 3" />
          <text x={0} y={38} textAnchor="middle" fill={pInk.carbon} fontSize={12} fontWeight={800}>
            Intramolecular H-bond (mp ~45 °C)
          </text>
        </g>
        <line x1={314} y1={18} x2={314} y2={106} stroke={pInk.muted} strokeOpacity={0.35} strokeWidth={1.3} />
        <text x={456} y={54} textAnchor="middle" fill={pInk.carbon} fontSize={13} fontWeight={800}>
          Steam volatile (weak intermolecular forces)
        </text>
        <text x={456} y={80} textAnchor="middle" fill={pInk.muted} fontSize={12} fontWeight={700}>
          vs p-nitrophenol intermolecular H-bond (mp ~114 °C)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-105: Ethylene glycol + oxalic acid (210°C) ==================== */
  if (key === 'pyq105-prompt') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={118} y={50} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₂—OH
        </text>
        <line x1={104} y1={56} x2={104} y2={70} stroke={ink.carbon} strokeWidth={2} />
        <text x={118} y={84} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">
          CH₂—OH
        </text>
        <text x={228} y={68} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>
          + Oxalic acid
        </text>
        <McqArrow x1={296} x2={410} y={64} top="210 °C" colored={colored} />
        <text x={476} y={62} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={800}>X</text>
        <text x={476} y={82} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>(major product)</text>
      </svg>
    );
  }
  if (
    key === 'pyq105-opt-a' ||
    key === 'pyq105-opt-b' ||
    key === 'pyq105-opt-c' ||
    key === 'pyq105-opt-d'
  ) {
    const labelMap: Record<string, string> = {
      'pyq105-opt-a': 'HOCH₂—CHO',
      'pyq105-opt-b': 'CH₂=CH—OH',
      'pyq105-opt-c': 'CH₂=CH₂',
      'pyq105-opt-d': 'OHC—CHO',
    };
    return (
      <svg viewBox="0 0 260 96" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={96} />
        <text x={130} y={53} textAnchor="middle" fill={ink.carbon} fontSize={15.5} fontWeight={800} className="chem-text">
          {labelMap[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq105-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={13.5} fontWeight={800} className="chem-text">
          (CH₂OH)₂ + (COOH)₂
        </text>
        <McqArrow x1={206} x2={292} y={60} top="− 2 H₂O" colored topRole="oxygen" />
        <text x={378} y={64} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800}>
          Cyclic oxalate
        </text>
        <McqArrow x1={438} x2={528} y={60} top="210 °C" bottom="− 2 CO₂" colored topRole="nucleophile" />
        <text x={582} y={64} textAnchor="middle" fill={solInk.nitrogen} fontSize={15} fontWeight={800} className="chem-text">
          CH₂=CH₂
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-106: Phthalein pink test ==================== */
  if (
    key === 'pyq106-opt-a' ||
    key === 'pyq106-opt-b' ||
    key === 'pyq106-opt-c' ||
    key === 'pyq106-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(120, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          {key === 'pyq106-opt-a' && (
            <>
              <line x1={-17.3} y1={-10} x2={-30} y2={-17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-33} y={-14} textAnchor="end" fill={ink.oxygen} fontSize={11} fontWeight={800}>HO</text>
              <line x1={-17.3} y1={10} x2={-30} y2={17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-33} y={20} textAnchor="end" fill={ink.oxygen} fontSize={11} fontWeight={800}>HO</text>
              <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={-15} fill={ink.carbon} fontSize={10.5} fontWeight={800}>Pr</text>
              <line x1={17.3} y1={10} x2={34} y2={19} stroke={ink.carbon} strokeWidth={2} />
              <text x={37} y={22} fill={ink.carbon} fontSize={10.5} fontWeight={800}>Me</text>
            </>
          )}
          {key === 'pyq106-opt-b' && (
            <>
              <line x1={-17.3} y1={-10} x2={-30} y2={-17} stroke={ink.carbon} strokeWidth={2} />
              <text x={-33} y={-14} textAnchor="end" fill={ink.carbon} fontSize={10.5} fontWeight={800}>Me</text>
              <line x1={17.3} y1={-10} x2={32} y2={-18} stroke={ink.carbon} strokeWidth={2} />
              <text x={35} y={-14} fill={ink.carbon} fontSize={10.5} fontWeight={800}>Pr</text>
              <line x1={-17.3} y1={10} x2={-30} y2={17} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-33} y={20} textAnchor="end" fill={ink.oxygen} fontSize={11} fontWeight={800}>HO</text>
              <line x1={17.3} y1={10} x2={32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={22} fill={ink.oxygen} fontSize={11} fontWeight={800}>OH</text>
            </>
          )}
          {key === 'pyq106-opt-c' && (
            <>
              <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
              <text x={0} y={-39} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
              <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.carbon} strokeWidth={2} />
              <line x1={34} y1={-19} x2={49} y2={-10} stroke={ink.carbon} strokeWidth={2} />
              <text x={52} y={-7} fill={ink.carbon} fontSize={10.5} fontWeight={800}>CH₃</text>
            </>
          )}
          {key === 'pyq106-opt-d' && (
            <>
              <line x1={-17.3} y1={10} x2={-32} y2={18} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-35} y={22} textAnchor="end" fill={ink.oxygen} fontSize={11} fontWeight={800}>HO</text>
              <line x1={17.3} y1={-10} x2={34} y2={-19} stroke={ink.carbon} strokeWidth={2} />
              <line x1={34} y1={-19} x2={49} y2={-10} stroke={ink.carbon} strokeWidth={2} />
              <text x={52} y={-7} fill={ink.carbon} fontSize={10.5} fontWeight={800}>CH₃</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq106-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          Phthalein test requires an open para position to phenolic —OH
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Only 2-propylphenol has C4 unoccupied → condenses with phthalic anhydride → pink dianion in NaOH
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-107: 1-(2-methylcyclohexyl)ethanol + HCl ==================== */
  if (key === 'pyq107-prompt') {
    return (
      <svg viewBox="0 0 560 138" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={138} />
        <g transform="translate(110, 74)">
          <HexRing cx={0} cy={0} r={21} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.carbon} fontSize={12} fontWeight={800}>CH₃</text>
          <line x1={18.2} y1={-10.5} x2={40} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <line x1={40} y1={-22} x2={60} y2={-10} stroke={ink.carbon} strokeWidth={2} />
          <text x={63} y={-6} fill={ink.carbon} fontSize={12} fontWeight={800}>CH₃</text>
          <line x1={40} y1={-22} x2={40} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
          <text x={40} y={-42} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
        </g>
        <McqArrow x1={246} x2={358} y={74} top="HCl" colored={colored} />
        <text x={436} y={70} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>&apos;A&apos;</text>
        <text x={436} y={88} textAnchor="middle" fill={ink.muted} fontSize={11.5} fontWeight={700}>Major product</text>
      </svg>
    );
  }
  if (
    key === 'pyq107-opt-a' ||
    key === 'pyq107-opt-b' ||
    key === 'pyq107-opt-c' ||
    key === 'pyq107-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 128" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={128} />
        <g transform="translate(102, 70)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-38} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
          {key === 'pyq107-opt-a' && (
            <>
              <line x1={17.3} y1={-10} x2={34} y2={-22} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={37} y={-19} fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>Cl</text>
              <line x1={17.3} y1={-10} x2={42} y2={-2} stroke={ink.carbon} strokeWidth={2} />
              <text x={45} y={2} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₂CH₃</text>
            </>
          )}
          {key === 'pyq107-opt-b' && (
            <>
              <line x1={17.3} y1={-10} x2={36} y2={-18} stroke={ink.carbon} strokeWidth={2} />
              <text x={39} y={-14} fill={ink.carbon} fontSize={11} fontWeight={800}>CH=CH₂</text>
            </>
          )}
          {key === 'pyq107-opt-c' && (
            <>
              <HDoubleBond x1={17.3} x2={42} y={-10} color={ink.carbon} gap={3.6} />
              <text x={45} y={-6} fill={ink.carbon} fontSize={11} fontWeight={800}>CHCH₃</text>
            </>
          )}
          {key === 'pyq107-opt-d' && (
            <>
              <line x1={17.3} y1={-10} x2={36} y2={-18} stroke={ink.carbon} strokeWidth={2} />
              <line x1={36} y1={-18} x2={54} y2={-10} stroke={ink.carbon} strokeWidth={2} />
              <text x={57} y={-6} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
              <line x1={36} y1={-18} x2={36} y2={-33} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={36} y={-37} textAnchor="middle" fill={ink.nucleophile} fontSize={11.5} fontWeight={800}>Cl</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq107-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13} fontWeight={800}>
          2° side-chain cation (C⁺HCH₃)
        </text>
        <McqArrow x1={226} x2={334} y={58} top="1,2-H⁻ shift" colored topRole="nucleophile" />
        <text x={420} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>
          3° C1 ring cation
        </text>
        <McqArrow x1={490} x2={560} y={58} top="Cl⁻" colored topRole="nucleophile" />
        <text x={598} y={62} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          1-Cl-1-Et
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-108: 3-ethyl-3-hydroxycyclohexanone + H2SO4 ==================== */
  if (key === 'pyq108-prompt') {
    return (
      <svg viewBox="0 0 560 138" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={138} />
        <g transform="translate(132, 74)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={ink.carbon} />
          <line x1={0} y1={-22} x2={-16} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-19} y={-35} textAnchor="end" fill={ink.oxygen} fontSize={12} fontWeight={800}>HO</text>
          <line x1={0} y1={-22} x2={16} y2={-35} stroke={ink.carbon} strokeWidth={2} />
          <text x={19} y={-33} fill={ink.carbon} fontSize={12} fontWeight={800}>CH₂CH₃</text>
          <line x1={19.1} y1={11} x2={34} y2={20} stroke={ink.oxygen} strokeWidth={3.2} />
          <text x={37} y={24} fill={ink.oxygen} fontSize={12.5} fontWeight={800}>O</text>
        </g>
        <McqArrow x1={236} x2={358} y={74} top="H₂SO₄" bottom="Δ" colored={colored} />
        <text x={422} y={78} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Enone</text>
      </svg>
    );
  }
  if (
    key === 'pyq108-opt-a' ||
    key === 'pyq108-opt-b' ||
    key === 'pyq108-opt-c' ||
    key === 'pyq108-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 124" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={124} />
        <g transform="translate(120, 66)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={ink.carbon} />
          <line x1={17.3} y1={10} x2={31} y2={18} stroke={ink.oxygen} strokeWidth={3} />
          <text x={34} y={22} fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
          {key === 'pyq108-opt-a' && (
            <>
              <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-39} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH=CH₂</text>
            </>
          )}
          {key === 'pyq108-opt-b' && (
            <>
              <line x1={-1} y1={-15} x2={-14} y2={-7.5} stroke={ink.carbon} strokeWidth={2.2} />
              <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-39} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₂CH₃</text>
            </>
          )}
          {key === 'pyq108-opt-c' && (
            <>
              <line x1={1} y1={-15} x2={14} y2={-7.5} stroke={ink.carbon} strokeWidth={2.2} />
              <line x1={0} y1={-20} x2={0} y2={-35} stroke={ink.carbon} strokeWidth={2} />
              <text x={0} y={-39} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₂CH₃</text>
            </>
          )}
          {key === 'pyq108-opt-d' && (
            <>
              <VDoubleBond x={0} y1={-20} y2={-36} color={ink.carbon} gap={3.6} />
              <text x={0} y={-40} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CHCH₃</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq108-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={320} y={48} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          3-Ethylcyclohex-2-en-1-one (conjugated C=C—C=O)
        </text>
        <text x={320} y={80} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          Dehydration removes H⁺ from C2 (between C3⁺ and C1=O) to gain π-conjugation stability
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-109: 1-ethoxy-2-methylbutane ==================== */
  if (key === 'pyq109-prompt') {
    return (
      <svg viewBox="0 0 600 120" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={120} />
        <text x={144} y={66} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          CH₃CH₂CH(CH₃)CH₂—O—CH₂CH₃
        </text>
        <McqArrow x1={276} x2={358} y={62} top="HI" bottom="Heat" colored={colored} />
        <text x={392} y={66} textAnchor="middle" fill={ink.oxygen} fontSize={13} fontWeight={800}>[A] ROH</text>
        <McqArrow x1={430} x2={520} y={62} top="H₂SO₄" bottom="Δ" colored={colored} />
        <text x={552} y={66} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>[B]</text>
      </svg>
    );
  }
  if (key === 'pyq109-opt-c' || key === 'pyq109-opt-d') {
    return (
      <svg viewBox="0 0 260 106" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={106} />
        <text x={130} y={58} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          {key === 'pyq109-opt-c' ? 'CH₃—CH=C(CH₃)—CH₃' : 'CH₃—CH₂—C(CH₃)=CH₂'}
        </text>
      </svg>
    );
  }
  if (key === 'pyq109-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={122} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">
          2-methylbutan-1-ol [A]
        </text>
        <McqArrow x1={222} x2={342} y={60} top="H⁺, −H₂O" bottom="1,2-H⁻ shift" colored topRole="nucleophile" />
        <text x={428} y={64} textAnchor="middle" fill={solInk.electrons} fontSize={13} fontWeight={800} className="chem-text">
          Me₂C⁺CH₂CH₃
        </text>
        <McqArrow x1={488} x2={554} y={60} top="− H⁺" colored topRole="hydrogen" />
        <text x={596} y={64} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800} className="chem-text">
          Me₂C=CHMe
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-110: Acetylide -> Hydration -> NaBH4 -> H2SO4 ==================== */
  if (key === 'pyq110-prompt') {
    return (
      <svg viewBox="0 0 600 132" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={132} />
        <text x={52} y={50} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          HC≡CH
        </text>
        <McqArrow x1={88} x2={228} y={46} top="(i) LiNH₂/ether" bottom="(ii) CH₃CH(Br)iPr" colored={colored} fontSize={11} />
        <text x={248} y={50} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>[P]</text>
        <McqArrow x1={270} x2={394} y={46} top="(i) HgSO₄/H₂SO₄" bottom="(ii) NaBH₄" colored={colored} fontSize={11} />
        <text x={414} y={50} textAnchor="middle" fill={ink.oxygen} fontSize={14} fontWeight={800}>[Q]</text>
        <McqArrow x1={436} x2={534} y={46} top="conc. H₂SO₄" bottom="Δ" colored={colored} fontSize={11} />
        <text x={556} y={50} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>[R]</text>
        <text x={300} y={102} textAnchor="middle" fill={ink.muted} fontSize={12} fontWeight={700}>
          Trace 1,2-hydride shift during acid dehydration of alcohol [Q]
        </text>
      </svg>
    );
  }
  if (
    key === 'pyq110-opt-a' ||
    key === 'pyq110-opt-b' ||
    key === 'pyq110-opt-c' ||
    key === 'pyq110-opt-d'
  ) {
    const formulas: Record<string, string> = {
      'pyq110-opt-a': 'CH₂=C(CHMe₂)—CH₂CH₃',
      'pyq110-opt-b': '(CH₃)₂CH—CH(CH₃)—CH=CH₂',
      'pyq110-opt-c': 'CH₃CH₂(CH₃)C=C(CH₃)₂',
      'pyq110-opt-d': '(CH₃)₂CH(CH₃)C=CH—CH₃',
    };
    return (
      <svg viewBox="0 0 260 104" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={104} />
        <text x={130} y={56} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          {formulas[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq110-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={128} y={54} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800} className="chem-text">
          [Q]: MeCH(OH)CH(Me)CHMe₂
        </text>
        <McqArrow x1={236} x2={348} y={50} top="H⁺, −H₂O" bottom="1,2-H⁻ shift" colored topRole="nucleophile" />
        <text x={450} y={54} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={800} className="chem-text">
          Et(Me)C⁺—CHMe₂
        </text>
        <McqArrow x1={526} x2={580} y={50} top="−H⁺" colored topRole="hydrogen" />
        <text x={320} y={92} textAnchor="middle" fill={solInk.nitrogen} fontSize={13.5} fontWeight={800} className="chem-text">
          [R]: Et(Me)C=C(Me)₂ (tetrasubstituted Zaitsev alkene)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-111: Neopentyl alcohol dehydration 85:15 ==================== */
  if (
    key === 'pyq111-opt-a' ||
    key === 'pyq111-opt-b' ||
    key === 'pyq111-opt-c' ||
    key === 'pyq111-opt-d'
  ) {
    const pairs: Record<string, [string, string]> = {
      'pyq111-opt-a': ['Me₂C=CHMe', 'CH₂=C(Me)CH₂Me'],
      'pyq111-opt-b': ['Me₂CHCH=CH₂', 'CH₂=C(Me)CH₂Me'],
      'pyq111-opt-c': ['CH₂=C(Me)CH₂Me', 'Me₂CHCH=CH₂'],
      'pyq111-opt-d': ['Me₂C=CHMe', 'Me₂CHCH=CH₂'],
    };
    const [aStr, bStr] = pairs[key];
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <text x={130} y={42} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={800} className="chem-text">
          A: {aStr}
        </text>
        <text x={130} y={78} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={800} className="chem-text">
          B: {bStr}
        </text>
      </svg>
    );
  }
  if (key === 'pyq111-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={112} y={64} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">
          Me₃C—CH₂OH
        </text>
        <McqArrow x1={182} x2={300} y={60} top="H⁺, −H₂O" bottom="1,2-Me shift" colored topRole="nucleophile" />
        <text x={380} y={64} textAnchor="middle" fill={solInk.electrons} fontSize={13} fontWeight={800} className="chem-text">
          Me₂C⁺CH₂Me
        </text>
        <McqArrow x1={444} x2={514} y={60} top="−H⁺" colored topRole="hydrogen" />
        <text x={578} y={50} textAnchor="middle" fill={solInk.nitrogen} fontSize={12.5} fontWeight={800}>85% Me₂C=CHMe</text>
        <text x={578} y={76} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>15% CH₂=C(Me)Et</text>
      </svg>
    );
  }

  /* ==================== PYQ-112: Polyhydroxy steroid-like + CrO3 -> CAN test ==================== */
  if (key === 'pyq112-prompt' || key === 'pyq112-sol') {
    const pInk = key === 'pyq112-sol' ? solInk : ink;
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <g transform="translate(150, 82)">
          <HexRing cx={-34.6} cy={0} r={20} aromatic color={pInk.carbon} />
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={pInk.carbon} />
          <HexRing cx={34.6} cy={0} r={20} aromatic={false} color={pInk.carbon} />
          {/* d phenolic OH at -52,-10 */}
          <line x1={-51.9} y1={-10} x2={-68} y2={-18} stroke={pInk.oxygen} strokeWidth={2} />
          <text x={-72} y={-16} textAnchor="end" fill={pInk.oxygen} fontSize={11.5} fontWeight={800}>HO(d)</text>
          {/* c 2° benzylic OH at 0,-20 */}
          <line x1={0} y1={-20} x2={0} y2={-36} stroke={pInk.oxygen} strokeWidth={2} />
          <text x={0} y={-41} textAnchor="middle" fill={pInk.oxygen} fontSize={11.5} fontWeight={800}>OH(c)</text>
          {/* b 3° OH at 52,-10 + Me */}
          <line x1={51.9} y1={-10} x2={68} y2={-22} stroke={pInk.carbon} strokeWidth={2} />
          <text x={71} y={-20} fill={pInk.carbon} fontSize={11} fontWeight={800}>CH₃</text>
          <line x1={51.9} y1={-10} x2={68} y2={4} stroke={pInk.nucleophile} strokeWidth={2} />
          <text x={71} y={9} fill={pInk.nucleophile} fontSize={11.5} fontWeight={800}>OH(b)</text>
          {/* a allylic primary OH at 52,+10 */}
          <line x1={51.9} y1={10} x2={72} y2={22} stroke={pInk.carbon} strokeWidth={2} />
          <line x1={72} y1={22} x2={96} y2={16} stroke={pInk.carbon} strokeWidth={2} />
          <text x={100} y={20} fill={pInk.oxygen} fontSize={11.5} fontWeight={800}>=CH—CH₂OH(a)</text>
        </g>
        <McqArrow x1={392} x2={492} y={82} top="CrO₃" colored={key === 'pyq112-sol' || colored} />
        <text x={528} y={86} textAnchor="middle" fill={pInk.nitrogen} fontSize={14} fontWeight={800}>
          P (CAN?)
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-113: C9H10O + conc. HI ==================== */
  if (
    key === 'pyq113-opt-a' ||
    key === 'pyq113-opt-b' ||
    key === 'pyq113-opt-c' ||
    key === 'pyq113-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <g transform="translate(56, 58)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} />
          {key === 'pyq113-opt-a' && (
            <>
              <line x1={-18} y1={0} x2={-30} y2={0} stroke={ink.carbon} strokeWidth={2} />
              <text x={-32} y={4} textAnchor="end" fill={ink.carbon} fontSize={10.5} fontWeight={800}>H₃C</text>
              <line x1={18} y1={0} x2={34} y2={0} stroke={ink.oxygen} strokeWidth={2} />
              <text x={37} y={4} fill={ink.carbon} fontSize={11.5} fontWeight={800} className="chem-text">O—CH=CH₂</text>
            </>
          )}
          {key === 'pyq113-opt-b' && (
            <>
              <line x1={18} y1={0} x2={34} y2={0} stroke={ink.oxygen} strokeWidth={2} />
              <text x={37} y={4} fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">O—CH₂CH=CH₂</text>
            </>
          )}
          {key === 'pyq113-opt-c' && (
            <>
              <line x1={18} y1={0} x2={32} y2={0} stroke={ink.carbon} strokeWidth={2} />
              <text x={35} y={4} fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">CH₂—O—CH=CH₂</text>
            </>
          )}
          {key === 'pyq113-opt-d' && (
            <>
              <line x1={18} y1={0} x2={32} y2={0} stroke={ink.oxygen} strokeWidth={2} />
              <text x={35} y={4} fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">O—CH=CH—CH₃</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq113-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={13.5} fontWeight={800} className="chem-text">
          PhCH₂—O—CH=CH₂
        </text>
        <McqArrow x1={216} x2={320} y={58} top="conc. HI" colored topRole="nucleophile" />
        <text x={410} y={46} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>PhCH₂I (→ AgI ↓)</text>
        <text x={410} y={78} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800} className="chem-text">
          + CH₂=CH—OH
        </text>
        <McqArrow x1={488} x2={548} y={74} top="taut." colored topRole="nitrogen" fontSize={11.5} />
        <text x={594} y={78} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>CH₃CHO</text>
      </svg>
    );
  }

  /* ==================== PYQ-114: 2-methyl-5-nitrophenol nitration ==================== */
  if (key === 'pyq114-prompt') {
    return (
      <svg viewBox="0 0 560 134" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={134} />
        <g transform="translate(150, 68)">
          <HexRing cx={0} cy={0} r={21} aromatic color={ink.carbon} />
          <line x1={0} y1={-21} x2={0} y2={-35} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>OH</text>
          <line x1={-18.2} y1={-10.5} x2={-32} y2={-18} stroke={ink.carbon} strokeWidth={2} />
          <text x={-35} y={-15} textAnchor="end" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
          <line x1={18.2} y1={10.5} x2={32} y2={18} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={35} y={22} fill={ink.nitrogen} fontSize={11.5} fontWeight={800}>NO₂</text>
        </g>
        <McqArrow x1={238} x2={382} y={68} top="conc. HNO₃" bottom="conc. H₂SO₄" colored={colored} />
        <text x={442} y={72} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>Major Product</text>
      </svg>
    );
  }
  if (
    key === 'pyq114-opt-a' ||
    key === 'pyq114-opt-b' ||
    key === 'pyq114-opt-c' ||
    key === 'pyq114-opt-d'
  ) {
    return (
      <svg viewBox="0 0 260 128" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={128} />
        <g transform="translate(130, 66)">
          <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} />
          <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-36} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800}>OH</text>
          <line x1={-16.5} y1={-9.5} x2={-28} y2={-16} stroke={ink.carbon} strokeWidth={2} />
          <text x={-31} y={-13} textAnchor="end" fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
          <line x1={16.5} y1={9.5} x2={28} y2={16} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={31} y={20} fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
          {(key === 'pyq114-opt-a' || key === 'pyq114-opt-b') && (
            <>
              <line x1={16.5} y1={-9.5} x2={28} y2={-16} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={31} y={-13} fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
            </>
          )}
          {(key === 'pyq114-opt-a' || key === 'pyq114-opt-c') && (
            <>
              <line x1={0} y1={19} x2={0} y2={32} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={0} y={44} textAnchor="middle" fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>NO₂</text>
            </>
          )}
          {key === 'pyq114-opt-d' && (
            <>
              <line x1={-16.5} y1={9.5} x2={-28} y2={16} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={-31} y={20} textAnchor="end" fill={ink.nitrogen} fontSize={10.5} fontWeight={800}>O₂N</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'pyq114-sol') {
    return (
      <svg viewBox="0 0 640 124" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={124} />
        <text x={320} y={50} textAnchor="middle" fill={solInk.nitrogen} fontSize={14} fontWeight={800}>
          2-Methyl-4,5-dinitrophenol (substitution para to —OH)
        </text>
        <text x={320} y={82} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          C4 is unhindered and activated by —OH, whereas C6 is crowded between —OH and 5-NO₂
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-115: 2-Methyl-2H-chromene -> HBr -> alc KOH -> O3 ==================== */
  if (key === 'pyq115-prompt') {
    return (
      <svg viewBox="0 0 600 134" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={134} />
        <g transform="translate(82, 70)">
          <HexRing cx={-16.45} cy={0} r={19} aromatic color={ink.carbon} />
          {/* fused 2H-pyran ring with O at bottom vertex (16.45, 19), C2-Me at (32.9, 9.5) */}
          <polyline
            points="0,-9.5 16.45,-19 32.9,-9.5 32.9,9.5 23,15"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={0} y1={9.5} x2={10} y2={15} stroke={ink.oxygen} strokeWidth={2} />
          <text x={16.5} y={22} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={800}>O</text>
          <line x1={16.45} y1={-13.5} x2={29} y2={-6.5} stroke={ink.carbon} strokeWidth={2} />
          <line x1={32.9} y1={9.5} x2={47} y2={17} stroke={ink.carbon} strokeWidth={2} />
          <text x={50} y={22} fill={ink.carbon} fontSize={11} fontWeight={800}>CH₃</text>
        </g>
        <McqArrow x1={154} x2={244} y={70} top="HBr (excess)" bottom="Δ" colored={colored} fontSize={11.5} />
        <text x={258} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>A</text>
        <McqArrow x1={276} x2={382} y={70} top="(i) alc. KOH" bottom="(ii) H⁺" colored={colored} fontSize={11.5} />
        <text x={398} y={74} textAnchor="middle" fill={ink.carbon} fontSize={14} fontWeight={800}>B</text>
        <McqArrow x1={416} x2={520} y={70} top="O₃" bottom="Zn / H₃O⁺" colored={colored} fontSize={11.5} />
        <text x={542} y={74} textAnchor="middle" fill={ink.nitrogen} fontSize={14} fontWeight={800}>C</text>
      </svg>
    );
  }
  if (
    key === 'pyq115-opt-a' ||
    key === 'pyq115-opt-b' ||
    key === 'pyq115-opt-c' ||
    key === 'pyq115-opt-d'
  ) {
    const topGrp = key === 'pyq115-opt-a' || key === 'pyq115-opt-b' ? 'OH' : 'Br';
    const orthoGrp = key === 'pyq115-opt-b' || key === 'pyq115-opt-c' ? 'CHO' : 'CH₂CO₂H';
    return (
      <svg viewBox="0 0 260 120" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={120} />
        <g transform="translate(106, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} />
          <line x1={17.3} y1={-10} x2={32} y2={-18} stroke={topGrp === 'OH' ? ink.oxygen : ink.nucleophile} strokeWidth={2} />
          <text x={35} y={-14} fill={topGrp === 'OH' ? ink.oxygen : ink.nucleophile} fontSize={12} fontWeight={800}>
            {topGrp}
          </text>
          <line x1={17.3} y1={10} x2={32} y2={18} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={35} y={23} fill={ink.nitrogen} fontSize={11.5} fontWeight={800} className="chem-text">
            {orthoGrp}
          </text>
        </g>
      </svg>
    );
  }
  if (key === 'pyq115-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={62} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>
          Chromene + HBr → o-Phenol dibromide
        </text>
        <McqArrow x1={238} x2={324} y={58} top="alc. KOH" colored topRole="nucleophile" fontSize={11.5} />
        <text x={402} y={62} textAnchor="middle" fill={solInk.carbon} fontSize={12.5} fontWeight={800}>
          o-(Butadienyl)phenol
        </text>
        <McqArrow x1={478} x2={554} y={58} top="O₃ / Zn" colored topRole="nitrogen" fontSize={11.5} />
        <text x={596} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>
          Salicylaldehyde
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-116: C9H18O3 boiling point A > B ==================== */
  if (
    key === 'pyq116-opt-a' ||
    key === 'pyq116-opt-b' ||
    key === 'pyq116-opt-c' ||
    key === 'pyq116-opt-d'
  ) {
    const labels: Record<string, [string, string]> = {
      'pyq116-opt-a': ['A = 1,3,5-(MeO)₃-cyclohexane', 'B = 3,5-(CH₂OH)₂-cyclohexanol (C₈)'],
      'pyq116-opt-b': ['A = 1,3,5-(MeO)₃-cyclohexane', 'B = 1,3,5-(CH₂OH)₃-cyclohexane'],
      'pyq116-opt-c': ['A = 1,3-(CH₂OH)₂-5-OH (C₈)', 'B = longer-chain triol (C₁₀)'],
      'pyq116-opt-d': ['A = 1,3,5-(CH₂OH)₃-cyclohexane', 'B = 1,3,5-(MeO)₃-cyclohexane'],
    };
    const [top, bot] = labels[key];
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <text x={130} y={44} textAnchor="middle" fill={ink.carbon} fontSize={11} fontWeight={800} className="chem-text">
          {top}
        </text>
        <text x={130} y={76} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={800} className="chem-text">
          {bot}
        </text>
      </svg>
    );
  }
  if (key === 'pyq116-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={176} y={50} textAnchor="middle" fill={solInk.oxygen} fontSize={13} fontWeight={800}>
          A: 1,3,5-Tris(hydroxymethyl)cyclohexane (C₉H₁₈O₃)
        </text>
        <text x={176} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          3 × —OH → strong H-bonding → higher bp
        </text>
        <line x1={352} y1={18} x2={352} y2={102} stroke="var(--mcq-divider, #CBD5E1)" strokeWidth={1.4} />
        <text x={496} y={50} textAnchor="middle" fill={solInk.nucleophile} fontSize={13} fontWeight={800}>
          B: 1,3,5-Trimethoxycyclohexane (C₉H₁₈O₃)
        </text>
        <text x={496} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12} fontWeight={700}>
          No O—H bonds → weaker dipole forces → lower bp
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-117: C-OH bond length ==================== */
  if (key === 'pyq117-sol') {
    return (
      <svg viewBox="0 0 640 116" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={116} />
        <text x={320} y={46} textAnchor="middle" fill={solInk.carbon} fontSize={14} fontWeight={800}>
          C—OH Bond Length: Phenol (136 pm) &lt; p-Ethoxyphenol &lt; Methanol (142 pm)
        </text>
        <text x={320} y={78} textAnchor="middle" fill={solInk.muted} fontSize={12.5} fontWeight={700}>
          +M —OEt reduces —OH → ring resonance slightly vs phenol; aliphatic C(sp³)—O has zero C=O character
        </text>
      </svg>
    );
  }

  /* ==================== PYQ-118: Nerol + dil. H2SO4 -> alpha-terpineol ==================== */
  if (key === 'pyq118-prompt') {
    return (
      <svg viewBox="0 0 560 128" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={128} />
        <text x={156} y={64} textAnchor="middle" fill={ink.carbon} fontSize={12.5} fontWeight={800} className="chem-text">
          Me₂C=CH—CH₂—CH₂—C(Me)=CH—CH₂OH (Z)
        </text>
        <McqArrow x1={322} x2={428} y={60} top="dil. H₂SO₄" colored={colored} />
        <text x={488} y={64} textAnchor="middle" fill={ink.nitrogen} fontSize={13.5} fontWeight={800}>
          Major Product
        </text>
      </svg>
    );
  }
  if (
    key === 'pyq118-opt-a' ||
    key === 'pyq118-opt-b' ||
    key === 'pyq118-opt-c' ||
    key === 'pyq118-opt-d'
  ) {
    if (key === 'pyq118-opt-b') {
      return (
        <svg viewBox="0 0 260 132" className="block w-full max-w-[260px] h-auto select-none">
          <McqSurfaceBg width={260} height={132} />
          <g transform="translate(120, 66)">
            <HexRing cx={0} cy={0} r={19} aromatic={false} color={ink.carbon} />
            <line x1={0} y1={-19} x2={0} y2={-34} stroke={ink.carbon} strokeWidth={2} />
            <text x={0} y={-38} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>CH₃</text>
            <line x1={14.5} y1={-8} x2={14.5} y2={8} stroke={ink.carbon} strokeWidth={2.2} />
            <line x1={0} y1={19} x2={0} y2={33} stroke={ink.carbon} strokeWidth={2} />
            <text x={0} y={45} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={800} className="chem-text">
              C(OH)(CH₃)₂
            </text>
          </g>
        </svg>
      );
    }
    const labels: Record<string, string> = {
      'pyq118-opt-a': 'Open-chain triol (hydrates both C=C)',
      'pyq118-opt-c': 'Open-chain saturated diol-ether',
      'pyq118-opt-d': '5-Membered vinylcyclopentane alcohol',
    };
    return (
      <svg viewBox="0 0 260 112" className="block w-full max-w-[260px] h-auto select-none">
        <McqSurfaceBg width={260} height={112} />
        <text x={130} y={60} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={800}>
          {labels[key]}
        </text>
      </svg>
    );
  }
  if (key === 'pyq118-sol') {
    return (
      <svg viewBox="0 0 640 120" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={120} />
        <text x={118} y={62} textAnchor="middle" fill={solInk.oxygen} fontSize={12.5} fontWeight={800}>
          Z-Allylic cation (C1⁺)
        </text>
        <McqArrow x1={206} x2={318} y={58} top="6-endo attack" bottom="by C6=C7" colored topRole="nucleophile" />
        <text x={410} y={62} textAnchor="middle" fill={solInk.electrons} fontSize={12.5} fontWeight={800}>
          Cyclohexenyl 3° cation
        </text>
        <McqArrow x1={496} x2={560} y={58} top="H₂O" colored topRole="oxygen" />
        <text x={600} y={62} textAnchor="middle" fill={solInk.nitrogen} fontSize={13} fontWeight={800}>α-Terpineol</text>
      </svg>
    );
  }

  return null;
}
