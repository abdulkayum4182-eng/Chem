import React from 'react';
import {
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

export function renderVisualPage2B(
  visualKey: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==================== Q120: D-Glucose/D-Fructose with Red P/HI vs Ac2O/Py ==================== */
  if (visualKey === 'q120-prompt' || visualKey === 'q120-sol') {
    const isSol = visualKey === 'q120-sol';
    return (
      <svg viewBox="0 0 600 174" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={174} />
        <g transform="translate(88, 76)" textAnchor="middle" fontSize={15} fontWeight={700}>
          <text x={0} y={-8} fill={ink.carbon}>D-Glucose</text>
          <text x={0} y={14} fill={ink.muted} fontSize={13}>or</text>
          <text x={0} y={36} fill={ink.carbon}>D-Fructose</text>
        </g>

        <line x1={146} y1={88} x2={176} y2={88} stroke={ink.arrow} strokeWidth={2} />
        <line x1={176} y1={48} x2={176} y2={128} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={176} x2={346} y={48} top="Red P / HI  or  HI, Δ" colored={colored || isSol} topRole="oxygen" fontSize={12} />
        <McqArrow x1={176} x2={346} y={128} top="Ac₂O (excess)" bottom="Pyridine" colored={colored || isSol} topRole="electrons" bottomRole="nitrogen" fontSize={12} />

        {isSol ? (
          <>
            <g transform="translate(376, 48)">
              <polyline points="0,6 16,-6 32,6 48,-6 64,6 80,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
              <text x={96} y={5} fill={ink.nitrogen} fontSize={13} fontWeight={700}>n-Hexane ✓</text>
            </g>
            <g transform="translate(376, 128)">
              <text x={0} y={5} fill={ink.electrons} fontSize={13.5} fontWeight={700}>Penta-O-acetyl derivative ✓</text>
              <text x={0} y={24} fill={ink.muted} fontSize={11.5}>(Confirms 5 free —OH groups)</text>
            </g>
          </>
        ) : (
          <>
            <text x={386} y={54} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={386} y={134} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }

  /* ==================== Q121: Cyclopentanone Hydrazone + KOH/Delta ==================== */
  if (visualKey === 'q121-prompt' || visualKey === 'q121-sol') {
    const isSol = visualKey === 'q121-sol';
    return (
      <svg viewBox="0 0 560 144" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={144} />
        {/* Exact Slide 70 Q121 orientation: flat-left pentagon with =N-NH2 pointing right */}
        <g transform="translate(96, 74)">
          <polygon points="-24,-18 4,-26 24,0 4,26 -24,18" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={24} x2={48} y={0} color={ink.nitrogen} />
          <text x={52} y={6} fill={ink.nitrogen} fontSize={16.5} className="chem-text">N—NH₂</text>
        </g>

        <McqArrow x1={228} x2={378} y={74} top="KOH / Δ" bottom="Ethylene Glycol" colored={colored || isSol} topRole="electrons" bottomRole="muted" fontSize={12.5} />

        {isSol ? (
          <g transform="translate(442, 74)">
            <polygon points="-24,-18 4,-26 24,0 4,26 -24,18" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <text x={36} y={6} fill={ink.nitrogen} fontSize={15} fontWeight={700} className="chem-text">+ N₂↑</text>
          </g>
        ) : (
          <text x={426} y={80} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q121-opt-')) {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(86, 48)">
          <polygon points="-22,-16 4,-24 22,0 4,24 -22,16" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          {visualKey === 'q121-opt-b' && <line x1={-16} y1={-11} x2={-16} y2={11} stroke={ink.electrons} strokeWidth={2} />}
          {visualKey === 'q121-opt-c' && (
            <>
              <line x1={22} y1={0} x2={40} y2={0} stroke={ink.nitrogen} strokeWidth={2} />
              <text x={44} y={5} fill={ink.nitrogen} fontSize={13.5} className="chem-text">NH₂</text>
            </>
          )}
          {visualKey === 'q121-opt-d' && (
            <>
              <line x1={22} y1={0} x2={40} y2={0} stroke={ink.oxygen} strokeWidth={2} />
              <text x={44} y={5} fill={ink.oxygen} fontSize={13.5} className="chem-text">OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }

  /* ==================== Q122: 5-Chloro-6-methylheptanal ==================== */
  if (visualKey === 'q122-prompt' || visualKey === 'q122-sol') {
    const isSol = visualKey === 'q122-sol';
    return (
      <svg viewBox="0 0 600 180" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={180} />
        {/* Exact Slide 70 Q122 orientation */}
        <g transform="translate(36, 96)">
          {/* Isopropyl left fork */}
          <line x1={0} y1={-16} x2={16} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={16} x2={16} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          {/* Zigzag backbone to aldehyde */}
          <polyline points="16,0 40,-14 66,0 92,-14 118,0 142,-14" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          {/* Cl up on C5 (40, -14) */}
          <line x1={40} y1={-14} x2={40} y2={-38} stroke={ink.oxygen} strokeWidth={2} />
          <text x={33} y={-44} fill={ink.oxygen} fontSize={15} className="chem-text">Cl</text>
          {/* =O down on C1 (118, 0) */}
          <VDoubleBond x={118} y1={0} y2={24} color={ink.oxygen} />
          <text x={112} y={40} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={145} y={-11} fill={ink.hydrogen} fontSize={15} className="chem-text">H</text>
        </g>

        <line x1={206} y1={90} x2={232} y2={90} stroke={ink.arrow} strokeWidth={2} />
        <line x1={232} y1={50} x2={232} y2={132} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={232} x2={342} y={50} top="C.R. (Zn–Hg/HCl)" colored={colored || isSol} topRole="oxygen" fontSize={11.5} />
        <McqArrow x1={232} x2={342} y={132} top="W.K.R. (KOH, Δ)" colored={colored || isSol} topRole="electrons" fontSize={11.5} />

        {isSol ? (
          <>
            {/* Top: 2-Methylheptane */}
            <g transform="translate(376, 52)">
              <line x1={0} y1={-14} x2={14} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
              <line x1={0} y1={14} x2={14} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
              <polyline points="14,0 38,-14 62,0 86,-14 110,0" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              <text x={122} y={5} fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>2-Me-heptane ✓</text>
            </g>
            {/* Bottom: 2-Methylhept-2-ene (E2) */}
            <g transform="translate(376, 134)">
              <line x1={0} y1={-14} x2={14} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
              <line x1={0} y1={14} x2={14} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
              <polyline points="14,0 38,-14 62,0 86,-14 110,0" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              {/* Double bond between C2 (14,0) and C3 (38,-14) */}
              <line x1={18} y1={4} x2={38} y2={-8} stroke={ink.electrons} strokeWidth={2.1} />
              <text x={122} y={5} fill={ink.electrons} fontSize={11.5} fontWeight={700}>E2 (Zaitsev) ✓</text>
            </g>
          </>
        ) : (
          <>
            <text x={378} y={56} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={378} y={138} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q122-opt-')) {
    const crCl = visualKey === 'q122-opt-b';
    const crE2 = visualKey === 'q122-opt-c';
    const wkrE2Delta2 = visualKey === 'q122-opt-a' || visualKey === 'q122-opt-b';
    const wkrE2Delta3 = visualKey === 'q122-opt-d';
    return (
      <svg viewBox="0 0 240 94" className="block w-full max-w-[228px] h-auto mx-auto select-none">
        <g transform="translate(26, 30)">
          <text x={-16} y={-14} fill={ink.muted} fontSize={10} fontWeight={700}>C.R.</text>
          <line x1={0} y1={-8} x2={10} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={8} x2={10} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
          <polyline points="10,0 28,-10 46,0 64,-10 82,0" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
          {crCl && (
            <>
              <line x1={28} y1={-10} x2={28} y2={-22} stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={22} y={-24} fill={ink.oxygen} fontSize={10.5} className="chem-text">Cl</text>
            </>
          )}
          {crE2 && <line x1={13} y1={3} x2={28} y2={-5} stroke={ink.electrons} strokeWidth={1.9} />}
        </g>
        <g transform="translate(136, 30)">
          <text x={-16} y={-14} fill={ink.muted} fontSize={10} fontWeight={700}>W.K.R.</text>
          <line x1={0} y1={-8} x2={10} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={8} x2={10} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
          <polyline points="10,0 28,-10 46,0 64,-10 82,0" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
          {wkrE2Delta2 && <line x1={13} y1={3} x2={28} y2={-5} stroke={ink.electrons} strokeWidth={1.9} />}
          {wkrE2Delta3 && <line x1={28} y1={-5} x2={44} y2={4} stroke={ink.electrons} strokeWidth={1.9} />}
        </g>
      </svg>
    );
  }

  /* ==================== Q123: 3-(1,3-Dioxolan-2-yl)cyclohexanone ==================== */
  if (visualKey === 'q123-prompt' || visualKey === 'q123-sol') {
    const isSol = visualKey === 'q123-sol';
    return (
      <svg viewBox="0 0 600 192" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={192} />
        {/* Exact Slide 70 Q123 orientation */}
        <g transform="translate(86, 86)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={0} y1={-24} y2={-44} color={ink.oxygen} />
          <text x={-6} y={-49} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
          {/* Cyclic 1,3-dioxolane acetal attached to lower-right C3 (20.8, 12) */}
          <line x1={20.8} y1={12} x2={40} y2={24} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={40} y1={24} x2={56} y2={16} stroke={ink.oxygen} strokeWidth={2} />
          <text x={58} y={20} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          <line x1={40} y1={24} x2={40} y2={42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={34} y={56} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          <polyline points="69,24 76,44 62,56 48,52" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
        </g>

        <line x1={184} y1={96} x2={212} y2={96} stroke={ink.arrow} strokeWidth={2} />
        <line x1={212} y1={54} x2={212} y2={140} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={212} x2={342} y={54} top="Clemmensen" colored={colored || isSol} topRole="oxygen" fontSize={12} />
        <McqArrow x1={212} x2={342} y={140} top="Wolff–Kishner" colored={colored || isSol} topRole="electrons" fontSize={12} />

        {isSol ? (
          <>
            <g transform="translate(414, 54)">
              <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={2} />
              <line x1={17.3} y1={10} x2={34} y2={20} stroke={ink.carbon} strokeWidth={2} />
              <text x={52} y={5} fill={ink.oxygen} fontSize={12} fontWeight={700}>Acetal cleaved → Me ✓</text>
            </g>
            <g transform="translate(414, 136)">
              <HexRing cx={0} cy={0} r={20} color={ink.carbon} strokeWidth={2} />
              <line x1={17.3} y1={10} x2={32} y2={19} stroke={ink.carbon} strokeWidth={2} />
              <polygon points="32,19 48,13 56,28 45,38 32,33" fill="none" stroke={ink.oxygen} strokeWidth={1.8} />
              <text x={68} y={5} fill={ink.nitrogen} fontSize={12} fontWeight={700}>Acetal intact ✓</text>
            </g>
          </>
        ) : (
          <>
            <text x={378} y={60} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={378} y={146} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q123-opt-')) {
    const p =
      visualKey === 'q123-opt-a'
        ? { top: 'C.R.: Methylcyclohexane', bot: 'W.K.R.: 2-Cyclohexyl-1,3-dioxolane' }
        : visualKey === 'q123-opt-b'
          ? { top: 'C.R.: 2-Cyclohexyl-1,3-dioxolane', bot: 'W.K.R.: Methylcyclohexane' }
          : visualKey === 'q123-opt-c'
            ? { top: 'C.R.: 2-Cyclohexyl-1,3-dioxolane', bot: 'W.K.R.: 2-Cyclohexyl-1,3-dioxolane' }
            : { top: 'C.R.: Cyclohexanecarbaldehyde', bot: 'W.K.R.: 2-Cyclohexyl-1,3-dioxolane' };
    return (
      <svg viewBox="0 0 276 72" className="block w-full max-w-[260px] h-auto mx-auto select-none">
        <text x={138} y={26} textAnchor="middle" fill={ink.carbon} fontSize={11.5} fontWeight={600} className="chem-text">{p.top}</text>
        <text x={138} y={52} textAnchor="middle" fill={ink.electrons} fontSize={11.5} fontWeight={600} className="chem-text">{p.bot}</text>
      </svg>
    );
  }

  /* ==================== Q124: 3-Nitrobenzaldehyde ==================== */
  if (visualKey === 'q124-prompt' || visualKey === 'q124-sol') {
    const isSol = visualKey === 'q124-sol';
    return (
      <svg viewBox="0 0 580 184" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={184} />
        {/* Exact Slide 70 Q124 orientation */}
        <g transform="translate(96, 98)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={-24} x2={0} y2={-42} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-48} textAnchor="middle" fill={ink.oxygen} fontSize={14.5} className="chem-text">CHO</text>
          <line x1={20.8} y1={12} x2={38} y2={22} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={42} y={30} fill={ink.nitrogen} fontSize={14.5} className="chem-text">NO₂</text>
        </g>

        <line x1={174} y1={96} x2={204} y2={96} stroke={ink.arrow} strokeWidth={2} />
        <line x1={204} y1={52} x2={204} y2={140} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={204} x2={318} y={52} top="C.R. (Zn–Hg/HCl)" colored={colored || isSol} topRole="oxygen" fontSize={11.5} />
        <McqArrow x1={204} x2={318} y={140} top="W.K.R. (N₂H₄/KOH)" colored={colored || isSol} topRole="electrons" fontSize={11.5} />

        {isSol ? (
          <>
            <g transform="translate(384, 52)">
              <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={16.5} y1={9.5} x2={29} y2={17} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={32} y={22} fill={ink.nitrogen} fontSize={12.5} className="chem-text">NH₂</text>
              <text x={74} y={4} fill={ink.nitrogen} fontSize={12} fontWeight={700}>m-Toluidine ✓</text>
            </g>
            <g transform="translate(384, 140)">
              <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={1.9} />
              <line x1={0} y1={-19} x2={0} y2={-32} stroke={ink.carbon} strokeWidth={1.9} />
              <line x1={16.5} y1={9.5} x2={29} y2={17} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={32} y={22} fill={ink.nitrogen} fontSize={12.5} className="chem-text">NO₂</text>
              <text x={74} y={4} fill={ink.electrons} fontSize={12} fontWeight={700}>m-Nitrotoluene ✓</text>
            </g>
          </>
        ) : (
          <>
            <text x={356} y={58} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 1 ?</text>
            <text x={356} y={146} fill={ink.muted} fontSize={16} fontWeight={700} className="chem-text">Product 2 ?</text>
          </>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q124-opt-')) {
    const cfg =
      visualKey === 'q124-opt-a'
        ? { cTop: 'CH₃', cMeta: 'NH₂', wTop: 'CH₃', wMeta: 'NO₂' }
        : visualKey === 'q124-opt-b'
          ? { cTop: 'CH₃', cMeta: 'NO₂', wTop: 'CH₃', wMeta: 'NH₂' }
          : visualKey === 'q124-opt-c'
            ? { cTop: 'CH₃', cMeta: 'NO₂', wTop: 'CH₃', wMeta: 'NO₂' }
            : { cTop: 'CHO', cMeta: 'NH₂', wTop: 'CH₃', wMeta: 'NO₂' };
    return (
      <svg viewBox="0 0 240 94" className="block w-full max-w-[228px] h-auto mx-auto select-none">
        <g transform="translate(52, 54)">
          <text x={-44} y={-28} fill={ink.muted} fontSize={10} fontWeight={700}>C.R.</text>
          <HexRing cx={0} cy={0} r={16} aromatic color={ink.carbon} strokeWidth={1.8} />
          <line x1={0} y1={-16} x2={0} y2={-27} stroke={ink.carbon} strokeWidth={1.8} />
          <text x={0} y={-30} textAnchor="middle" fill={ink.carbon} fontSize={10.5} className="chem-text">{cfg.cTop}</text>
          <line x1={13.9} y1={8} x2={24} y2={14} stroke={ink.nitrogen} strokeWidth={1.8} />
          <text x={26} y={19} fill={ink.nitrogen} fontSize={10.5} className="chem-text">{cfg.cMeta}</text>
        </g>
        <g transform="translate(166, 54)">
          <text x={-44} y={-28} fill={ink.muted} fontSize={10} fontWeight={700}>W.K.R.</text>
          <HexRing cx={0} cy={0} r={16} aromatic color={ink.carbon} strokeWidth={1.8} />
          <line x1={0} y1={-16} x2={0} y2={-27} stroke={ink.carbon} strokeWidth={1.8} />
          <text x={0} y={-30} textAnchor="middle" fill={ink.carbon} fontSize={10.5} className="chem-text">{cfg.wTop}</text>
          <line x1={13.9} y1={8} x2={24} y2={14} stroke={ink.nitrogen} strokeWidth={1.8} />
          <text x={26} y={19} fill={ink.nitrogen} fontSize={10.5} className="chem-text">{cfg.wMeta}</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q125: 4-Oxopentanamide ==================== */
  if (visualKey === 'q125-prompt' || visualKey === 'q125-sol') {
    const isSol = visualKey === 'q125-sol';
    return (
      <svg viewBox="0 0 600 172" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={172} />
        {/* Exact Slide 70 Q125 orientation */}
        <g transform="translate(56, 94)">
          <text x={-32} y={18} fill={ink.nitrogen} fontSize={14.5} className="chem-text">H₂N</text>
          <polyline points="2,8 28,-8 54,8 80,-8 106,8 132,-8" fill="none" stroke={ink.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={28} y1={-8} y2={-30} color={ink.oxygen} />
          <text x={22} y={-35} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
          <VDoubleBond x={106} y1={8} y2={30} color={ink.oxygen} />
          <text x={100} y={46} fill={ink.oxygen} fontSize={14.5} className="chem-text">O</text>
        </g>

        <line x1={210} y1={88} x2={236} y2={88} stroke={ink.arrow} strokeWidth={2} />
        <line x1={236} y1={52} x2={236} y2={124} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={236} x2={340} y={52} top="C.R. (HCl, Δ)" colored={colored || isSol} topRole="oxygen" fontSize={11.5} />
        <McqArrow x1={236} x2={340} y={124} top="W.K.R. (KOH, Δ)" colored={colored || isSol} topRole="electrons" fontSize={11.5} />

        {isSol ? (
          <>
            <text x={358} y={57} fill={ink.nitrogen} fontSize={12.5} fontWeight={700} className="chem-text">
              Ketone → CH₂  |  —CONH₂ → —COOH ✓
            </text>
            <text x={358} y={129} fill={ink.electrons} fontSize={12.5} fontWeight={700} className="chem-text">
              Ketone → CH₂  |  —CONH₂ → —COO⁻ ✓
            </text>
          </>
        ) : (
          <>
            <text x={370} y={58} fill={ink.muted} fontSize={15} fontWeight={700} className="chem-text">C.R. Outcome ?</text>
            <text x={370} y={130} fill={ink.muted} fontSize={15} fontWeight={700} className="chem-text">W.K.R. Outcome ?</text>
          </>
        )}
      </svg>
    );
  }

  /* ==================== Q126: Haworth Tetralin Synthesis ==================== */
  if (visualKey === 'q126-prompt') {
    return (
      <svg viewBox="0 0 580 184" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={184} />
        {/* Exact Slide 70 Q126 orientation */}
        <g transform="translate(92, 108)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} strokeWidth={2.2} />
        </g>
        {/* (1) Succinic anhydride drawn above arrow */}
        <g transform="translate(274, 52)">
          <text x={-48} y={4} fill={ink.electrons} fontSize={13} fontWeight={700}>(1)</text>
          <polygon points="-14,-16 8,-22 22,0 8,22 -14,16" fill="none" stroke={ink.electrons} strokeWidth={2} strokeLinejoin="round" />
          <rect x={16} y={-7} width={13} height={14} fill="var(--mcq-plate-fill, #E7EDF5)" />
          <text x={22} y={5} textAnchor="middle" fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          <VDoubleBond x={8} y1={-22} y2={-38} color={ink.oxygen} gap={3.6} />
          <text x={3} y={-41} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
          <VDoubleBond x={8} y1={22} y2={38} color={ink.oxygen} gap={3.6} />
          <text x={3} y={50} fill={ink.oxygen} fontSize={12.5} className="chem-text">O</text>
        </g>

        <McqArrow x1={154} x2={434} y={108} colored={colored} />
        <g fontSize={12.5} fontWeight={600} className="chem-text" textAnchor="middle">
          <text x={294} y={130} fill={ink.nucleophile}>(2) Zn–Hg / HCl</text>
          <text x={294} y={148} fill={ink.oxygen}>(3) H₂SO₄, Δ</text>
          <text x={294} y={166} fill={ink.electrons}>(4) N₂H₄ / NaOH, Δ</text>
        </g>
        <text x={476} y={114} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (visualKey.startsWith('q126-opt-')) {
    return (
      <svg viewBox="0 0 200 100" className="block w-full max-w-[186px] h-auto mx-auto select-none">
        {visualKey === 'q126-opt-a' && (
          <g transform="translate(78, 52)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
            <HexRing cx={38.1} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {visualKey === 'q126-opt-b' && (
          <g transform="translate(78, 56)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
            <HexRing cx={38.1} cy={0} r={22} color={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={38.1} y1={-22} y2={-38} color={ink.oxygen} gap={3.8} />
            <text x={33} y={-41} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          </g>
        )}
        {visualKey === 'q126-opt-c' && (
          <g transform="translate(78, 52)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {visualKey === 'q126-opt-d' && (
          <g transform="translate(46, 54)">
            <HexRing cx={0} cy={0} r={19} aromatic color={ink.carbon} strokeWidth={2} />
            <polyline points="16.5,-9.5 34,-19 52,-9.5 70,-19 88,-9.5 104,-19" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <text x={107} y={-15} fill={ink.oxygen} fontSize={12} className="chem-text">OH</text>
            <VDoubleBond x={88} y1={-9.5} y2={8} color={ink.oxygen} gap={3.6} />
            <text x={83} y={20} fill={ink.oxygen} fontSize={12} className="chem-text">O</text>
          </g>
        )}
      </svg>
    );
  }
  if (visualKey === 'q126-sol') {
    return (
      <svg viewBox="0 0 680 128" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={128} />
        <g transform="translate(42, 68)">
          <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} strokeWidth={1.9} />
          <McqArrow x1={26} x2={96} y={0} top="(1) FC" bottom="(2) C.R." colored={true} topRole="electrons" bottomRole="nucleophile" fontSize={10} />
          <text x={104} y={4} fill={ink.carbon} fontSize={12.5} className="chem-text">Ph(CH₂)₃COOH</text>
          <McqArrow x1={208} x2={278} y={0} top="(3) H₂SO₄" bottom="Δ (ring)" colored={true} topRole="oxygen" bottomRole="muted" fontSize={10} />
          {/* α-Tetralone */}
          <g transform="translate(314, 0)">
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} strokeWidth={1.9} />
            <HexRing cx={31.2} cy={0} r={18} color={ink.carbon} strokeWidth={1.9} />
            <VDoubleBond x={31.2} y1={-18} y2={-32} color={ink.oxygen} gap={3.4} />
            <text x={27} y={-35} fill={ink.oxygen} fontSize={11.5} className="chem-text">O</text>
          </g>
          <McqArrow x1={382} x2={466} y={0} top="(4) N₂H₄" bottom="NaOH, Δ" colored={true} topRole="nitrogen" bottomRole="electrons" fontSize={10} />
          {/* Tetralin */}
          <g transform="translate(508, 0)">
            <HexRing cx={0} cy={0} r={18} aromatic color={ink.carbon} strokeWidth={2} />
            <HexRing cx={31.2} cy={0} r={18} color={ink.carbon} strokeWidth={2} />
            <text x={16} y={36} textAnchor="middle" fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>Tetralin ✓</text>
          </g>
        </g>
      </svg>
    );
  }

  /* ==================== Q127: 4-Hydroxycyclohexanone + Zn-Hg/HCl, Delta ==================== */
  if (visualKey === 'q127-prompt' || visualKey === 'q127-sol') {
    const isSol = visualKey === 'q127-sol';
    return (
      <svg viewBox="0 0 540 168" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={168} />
        {/* Exact Slide 71 Q127 orientation */}
        <g transform="translate(106, 84)">
          <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-26} y2={-48} color={ink.oxygen} />
          <text x={-6} y={-53} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <line x1={0} y1={26} x2={0} y2={48} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={-12} y={64} fill={ink.oxygen} fontSize={15} className="chem-text">OH</text>
        </g>

        <McqArrow x1={174} x2={342} y={84} top="Zn–Hg / HCl" bottom="Δ" colored={colored || isSol} topRole="nucleophile" bottomRole="oxygen" fontSize={13} />

        {isSol ? (
          <g transform="translate(422, 84)">
            <HexRing cx={0} cy={0} r={26} color={ink.carbon} strokeWidth={2.2} />
            <text x={0} y={50} textAnchor="middle" fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>Cyclohexane ✓</text>
          </g>
        ) : (
          <text x={402} y={90} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q127-opt-')) {
    return (
      <svg viewBox="0 0 180 112" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(90, 56)">
          <HexRing cx={0} cy={0} r={22} aromatic={visualKey === 'q127-opt-d'} color={ink.carbon} strokeWidth={2.1} />
          {visualKey === 'q127-opt-b' && (
            <>
              <line x1={0} y1={22} x2={0} y2={38} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-10} y={51} fill={ink.oxygen} fontSize={13} className="chem-text">OH</text>
            </>
          )}
          {visualKey === 'q127-opt-c' && (
            <>
              <line x1={0} y1={-22} x2={0} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-10} y={-40} fill={ink.oxygen} fontSize={13} className="chem-text">OH</text>
              <line x1={0} y1={22} x2={0} y2={36} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-10} y={49} fill={ink.oxygen} fontSize={13} className="chem-text">OH</text>
            </>
          )}
        </g>
      </svg>
    );
  }

  /* ==================== Q128: 3-Formylcyclopentanecarbonyl chloride + WKR ==================== */
  if (visualKey === 'q128-prompt' || visualKey === 'q128-sol') {
    const isSol = visualKey === 'q128-sol';
    return (
      <svg viewBox="0 0 560 176" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={176} />
        {/* Exact Slide 71 Q128 orientation: pointy-top pentagon with CHO top, COCl lower-right */}
        <g transform="translate(106, 94)">
          <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.oxygen} strokeWidth={2} />
          <text x={0} y={-50} textAnchor="middle" fill={ink.oxygen} fontSize={15} className="chem-text">CHO</text>
          <line x1={14} y1={20} x2={32} y2={34} stroke={ink.oxygen} strokeWidth={2} />
          <text x={35} y={44} fill={ink.oxygen} fontSize={15} className="chem-text">COCl</text>
        </g>

        <McqArrow x1={204} x2={348} y={94} top="N₂H₄" bottom="NaOH, Δ (then H⁺)" colored={colored || isSol} topRole="nitrogen" bottomRole="electrons" fontSize={12.5} />

        {isSol ? (
          <g transform="translate(432, 94)">
            <polygon points="0,-24 23,-7 14,20 -14,20 -23,-7" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.carbon} strokeWidth={2.1} />
            <text x={0} y={-49} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">CH₃</text>
            <line x1={14} y1={20} x2={32} y2={34} stroke={ink.oxygen} strokeWidth={2} />
            <text x={35} y={44} fill={ink.oxygen} fontSize={14.5} className="chem-text">COOH</text>
          </g>
        ) : (
          <text x={412} y={100} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
        )}
      </svg>
    );
  }
  if (visualKey.startsWith('q128-opt-')) {
    const g =
      visualKey === 'q128-opt-a'
        ? { top: 'CH₃', br: 'COOH', tc: ink.carbon, bc: ink.oxygen }
        : visualKey === 'q128-opt-b'
          ? { top: 'CH₃', br: 'COCl', tc: ink.carbon, bc: ink.oxygen }
          : visualKey === 'q128-opt-c'
            ? { top: 'CH₃', br: 'CH₃', tc: ink.carbon, bc: ink.carbon }
            : { top: 'CHO', br: 'COOH', tc: ink.oxygen, bc: ink.oxygen };
    return (
      <svg viewBox="0 0 180 116" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        <g transform="translate(82, 62)">
          <polygon points="0,-20 19,-6 12,17 -12,17 -19,-6" fill="none" stroke={ink.carbon} strokeWidth={2} strokeLinejoin="round" />
          <line x1={0} y1={-20} x2={0} y2={-34} stroke={g.tc} strokeWidth={1.9} />
          <text x={0} y={-38} textAnchor="middle" fill={g.tc} fontSize={12.5} className="chem-text">{g.top}</text>
          <line x1={12} y1={17} x2={26} y2={28} stroke={g.bc} strokeWidth={1.9} />
          <text x={29} y={36} fill={g.bc} fontSize={12.5} className="chem-text">{g.br}</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q129: Optically active M=100 carbonyls -> achiral alkanes ==================== */
  if (visualKey === 'q129-prompt') {
    return (
      <svg viewBox="0 0 580 128" className="block w-full max-w-[580px] h-auto mx-auto select-none">
        <McqSurfaceBg width={580} height={128} />
        <g transform="translate(44, 68)" fontSize={15} fontWeight={700} className="chem-text">
          <text x={0} y={0} fill={ink.carbon}>Optically active CₙH₂ₙO</text>
          <text x={22} y={22} fill={ink.muted} fontSize={12.5}>(Molar mass = 100 g/mol)</text>
          <McqArrow x1={212} x2={342} y={4} top="Zn–Hg / HCl" colored={colored} topRole="nucleophile" fontSize={12.5} />
          <text x={358} y={0} fill={ink.electrons}>Optically INACTIVE</text>
          <text x={378} y={22} fill={ink.muted} fontSize={12.5}>alkane (C₆H₁₄)</text>
        </g>
      </svg>
    );
  }
  if (visualKey === 'q129-sol') {
    return (
      <svg viewBox="0 0 680 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={680} height={156} />
        <text x={340} y={24} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={700}>
          14n + 16 = 100  ⇒  C₆H₁₂O   (4 chiral skeletons × 2 enantiomers = 8 total ✓)
        </text>
        <g fontSize={12.5} className="chem-text">
          <text x={28} y={58} fill={ink.electrons} fontWeight={700}>1. 2-Methylpentanal (R, S):</text>
          <text x={224} y={58} fill={ink.carbon}>CH₃CH₂CH₂—<tspan fill={ink.oxygen} fontWeight={700}>C*H</tspan>(CH₃)—CHO  →  2-methylpentane (achiral)</text>

          <text x={28} y={84} fill={ink.electrons} fontWeight={700}>2. 3-Methylpentanal (R, S):</text>
          <text x={224} y={84} fill={ink.carbon}>CH₃CH₂—<tspan fill={ink.oxygen} fontWeight={700}>C*H</tspan>(CH₃)—CH₂CHO  →  3-methylpentane (achiral)</text>

          <text x={28} y={110} fill={ink.electrons} fontWeight={700}>3. 2,3-Dimethylbutanal (R, S):</text>
          <text x={224} y={110} fill={ink.carbon}>(CH₃)₂CH—<tspan fill={ink.oxygen} fontWeight={700}>C*H</tspan>(CH₃)—CHO  →  2,3-dimethylbutane (achiral)</text>

          <text x={28} y={136} fill={ink.nitrogen} fontWeight={700}>4. 3-Methylpentan-2-one (R, S):</text>
          <text x={224} y={136} fill={ink.carbon}>CH₃CH₂—<tspan fill={ink.oxygen} fontWeight={700}>C*H</tspan>(CH₃)—COCH₃  →  3-methylpentane (achiral)</text>
        </g>
      </svg>
    );
  }

  return null;
}
