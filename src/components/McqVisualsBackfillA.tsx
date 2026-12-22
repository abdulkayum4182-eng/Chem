import React from 'react';
import {
  getMcqInk,
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
} from './McqSvgPrimitives';

export function renderVisualBackfillA(
  visualKey: string,
  colored: boolean
): React.ReactNode | null {
  const ink = getMcqInk(colored);

  /* ==================== Q1: 6-Chlorohexan-2-one + CH3MgBr ==================== */
  if (visualKey === 'q1-prompt' || visualKey === 'q1-sol') {
    const isSol = visualKey === 'q1-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        {/* Exact slide orientation: Me down-left, C2(=O up), C3 down, C4 up, C5 down, C6 up, Cl down-right */}
        <g transform="translate(46, 100)">
          <polyline
            points="0,10 22,-4 44,10 66,-4 88,10 110,-4 128,7"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <VDoubleBond x={22} y1={-4} y2={-30} color={ink.oxygen} />
          <text x={15} y={-35} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <text x={131} y={17} fill={ink.oxygen} fontSize={16} className="chem-text">Cl</text>
          {isSol && (
            <text x={4} y={32} fill={ink.nucleophile} fontSize={11.5} fontWeight={700}>
              C=O faster than C—Cl
            </text>
          )}
        </g>
        <McqArrow
          x1={212}
          x2={352}
          y={94}
          top="(1) CH₃MgBr"
          bottom="(2) aqueous work up"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={12.5}
        />
        {isSol ? (
          <g transform="translate(384, 100)">
            <polyline
              points="0,10 24,-4 46,10 68,-4 90,10 112,-4 130,7"
              fill="none"
              stroke={ink.carbon}
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1={24} y1={-4} x2={14} y2={-28} stroke={ink.nucleophile} strokeWidth={2.2} />
            <line x1={24} y1={-4} x2={38} y2={-26} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={4} y={-32} fill={ink.nucleophile} fontSize={13.5} className="chem-text">CH₃</text>
            <text x={39} y={-28} fontSize={15} className="chem-text">
              <tspan fill={ink.oxygen}>O</tspan>
              <tspan fill={ink.hydrogen}>H</tspan>
            </text>
            <text x={133} y={17} fill={ink.oxygen} fontSize={16} className="chem-text">Cl</text>
            <text x={10} y={32} fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>
              6-Chloro-2-methylhexan-2-ol
            </text>
          </g>
        ) : (
          <text x={392} y={102} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q1-opt-')) {
    return (
      <svg viewBox="0 0 240 94" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={94} />
        {visualKey === 'q1-opt-a' && (
          <g transform="translate(38, 60)">
            <polyline points="0,10 22,-4 44,10 66,-4 88,10 110,-4 128,7" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={22} y1={-4} x2={13} y2={-24} stroke={ink.nucleophile} strokeWidth={2} />
            <line x1={22} y1={-4} x2={34} y2={-23} stroke={ink.oxygen} strokeWidth={2} />
            <text x={36} y={-24} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={131} y={15} fill={ink.oxygen} fontSize={14} className="chem-text">Cl</text>
          </g>
        )}
        {visualKey === 'q1-opt-b' && (
          <g transform="translate(34, 60)">
            <polyline points="0,10 22,-4 44,10 66,-4 88,10 110,-4 132,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={22} y1={-4} y2={-26} color={ink.oxygen} gap={4} />
            <text x={16} y={-30} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
            <line x1={110} y1={-4} x2={132} y2={10} stroke={ink.nucleophile} strokeWidth={2} />
          </g>
        )}
        {visualKey === 'q1-opt-c' && (
          <g transform="translate(34, 60)">
            <polyline points="0,10 22,-4 44,10 66,-4 88,10 110,-4 132,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={22} y1={-4} x2={13} y2={-24} stroke={ink.nucleophile} strokeWidth={2} />
            <line x1={22} y1={-4} x2={34} y2={-23} stroke={ink.oxygen} strokeWidth={2} />
            <text x={36} y={-24} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q1-opt-d' && (
          <g transform="translate(42, 60)">
            <polyline points="0,10 22,-4 44,10 66,-4 88,10 110,-4" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={90} y1={13} x2={112} y2={-1} stroke={ink.electrons} strokeWidth={1.8} />
            <VDoubleBond x={22} y1={-4} y2={-26} color={ink.oxygen} gap={4} />
            <text x={16} y={-30} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q2: HS–CH2–CH(MgBr)–(CH2)2–C(=S)–(CH2)4–Br ==================== */
  if (visualKey === 'q2-prompt' || visualKey === 'q2-sol') {
    const isSol = visualKey === 'q2-sol';
    return (
      <svg viewBox="0 0 650 172" className="block w-full max-w-[650px] h-auto mx-auto select-none">
        <McqSurfaceBg width={650} height={172} />
        <g transform="translate(30, 88)">
          <text x={0} y={14} fontSize={16} className="chem-text">
            <tspan fill={ink.hydrogen}>H</tspan>
            <tspan fill={ink.oxygen}>S</tspan>
          </text>
          <polyline
            points="24,6 44,-6 64,6 84,-6 104,6 124,-6 144,6 164,-6 184,6 204,-6 222,6"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* MgBr hanging straight down from C2 (x=64,y=6) */}
          <line x1={64} y1={6} x2={64} y2={30} stroke={ink.nucleophile} strokeWidth={2.2} />
          <text x={45} y={46} fill={ink.nucleophile} fontSize={14.5} className="chem-text">MgBr</text>
          {/* =S straight up at C5 (x=124,y=-6) */}
          <VDoubleBond x={124} y1={-6} y2={-32} color={ink.electrons} />
          <text x={118} y={-37} fill={ink.electrons} fontSize={16} className="chem-text">S</text>
          {/* Br at right */}
          <text x={225} y={15} fill={ink.oxygen} fontSize={15.5} className="chem-text">Br</text>
          {isSol && (
            <path
              d="M 54 14 Q 32 34 10 18"
              fill="none"
              stroke={ink.hydrogen}
              strokeWidth={1.8}
              strokeDasharray="4,3"
            />
          )}
        </g>
        <McqArrow
          x1={296}
          x2={358}
          y={88}
          top={isSol ? 'Acid–Base' : undefined}
          bottom={isSol ? 'Fastest' : undefined}
          colored={colored || isSol}
          topRole="hydrogen"
          bottomRole="nitrogen"
          fontSize={12}
        />
        {isSol ? (
          <g transform="translate(370, 88)">
            <text x={0} y={14} fill={ink.oxygen} fontSize={15} className="chem-text">⁻S</text>
            <polyline
              points="20,6 38,-6 56,6 74,-6 92,6 110,-6 128,6 146,-6 164,6 182,-6 196,6"
              fill="none"
              stroke={ink.carbon}
              strokeWidth={2.1}
            />
            <line x1={56} y1={6} x2={56} y2={24} stroke={ink.hydrogen} strokeWidth={2} />
            <text x={51} y={38} fill={ink.hydrogen} fontSize={13.5} className="chem-text">H</text>
            <VDoubleBond x={110} y1={-6} y2={-28} color={ink.electrons} gap={4} />
            <text x={105} y={-32} fill={ink.electrons} fontSize={15} className="chem-text">S</text>
            <text x={198} y={15} fill={ink.oxygen} fontSize={14.5} className="chem-text">Br</text>
            <text x={-10} y={58} fill={ink.hydrogen} fontSize={11.5} fontWeight={700}>
              Rate: Acid–Base (—SH) ≫ C=S Addn &gt; C—Br Sₙ2
            </text>
          </g>
        ) : (
          <text x={386} y={96} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q2-opt-')) {
    const labelMap: Record<string, { badge: string; detail: string; role: keyof ReturnType<typeof getMcqInk> }> = {
      'q2-opt-a': { badge: '—SH  +  C—MgBr', detail: 'Acid–Base H⁺ transfer (fastest)', role: 'hydrogen' },
      'q2-opt-b': { badge: 'C—MgBr → C=S', detail: 'Nucleophilic addition to thioketone', role: 'electrons' },
      'q2-opt-c': { badge: 'C—MgBr → C—Br', detail: 'Intramolecular Sₙ2 displacement', role: 'oxygen' },
      'q2-opt-d': { badge: 'C—MgBr → E2', detail: 'β-Elimination of HBr', role: 'muted' },
    };
    const item = labelMap[visualKey];
    return (
      <svg viewBox="0 0 240 76" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={76} />
        <text x={120} y={36} textAnchor="middle" fill={ink[item.role]} fontSize={15} fontWeight={700} className="chem-text">
          {item.badge}
        </text>
        <text x={120} y={56} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={600}>
          {item.detail}
        </text>
      </svg>
    );
  }

  /* ==================== Q3: CH3-CHO + Cl-(CH2)4-CO-CH3 / Mg, THF ==================== */
  if (visualKey === 'q3-prompt' || visualKey === 'q3-sol') {
    const isSol = visualKey === 'q3-sol';
    return (
      <svg viewBox="0 0 600 166" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={166} />
        <text x={58} y={102} fill={ink.carbon} fontSize={18} className="chem-text">CH₃—CHO</text>
        {/* Exact reagent structure drawn above arrow matching slide 44 Q3 */}
        <g transform="translate(184, 68)">
          <text x={0} y={12} fill={ink.oxygen} fontSize={14} className="chem-text">Cl</text>
          <polyline
            points="18,6 34,-6 50,6 66,-6 82,6 98,-6 114,6"
            fill="none"
            stroke={ink.carbon}
            strokeWidth={2}
          />
          <VDoubleBond x={98} y1={-6} y2={-26} color={ink.oxygen} gap={4} />
          <text x={93} y={-30} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
        </g>
        <McqArrow
          x1={174}
          x2={322}
          y={96}
          bottom="Mg, THF (then H₂O)"
          colored={colored || isSol}
          bottomRole="nucleophile"
          fontSize={13}
        />
        {isSol ? (
          <g transform="translate(382, 92)">
            {/* 5-membered ring: 1-methylcyclopentan-1-ol */}
            <polygon
              points="0,-24 24,-7 15,20 -15,20 -24,-7"
              fill="none"
              stroke={ink.carbon}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <line x1={0} y1={-24} x2={-16} y2={-42} stroke={ink.carbon} strokeWidth={2.2} />
            <line x1={0} y1={-24} x2={16} y2={-42} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={-38} y={-44} fill={ink.carbon} fontSize={14} className="chem-text">CH₃</text>
            <text x={19} y={-42} fontSize={15} className="chem-text">
              <tspan fill={ink.oxygen}>O</tspan>
              <tspan fill={ink.hydrogen}>H</tspan>
            </text>
            <text x={54} y={-4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>
              5-membered ring
            </text>
            <text x={54} y={14} fill={ink.muted} fontSize={11.5} fontWeight={600}>
              Intramolecular attack
            </text>
            <text x={54} y={30} fill={ink.muted} fontSize={11.5} fontWeight={600}>
              beats CH₃CHO
            </text>
          </g>
        ) : (
          <text x={364} y={104} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q3-opt-')) {
    return (
      <svg viewBox="0 0 240 94" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={94} />
        {visualKey === 'q3-opt-a' && (
          <g transform="translate(120, 62)">
            <polygon points="0,-20 20,-6 12,17 -12,17 -20,-6" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-20} x2={-12} y2={-36} stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-20} x2={12} y2={-36} stroke={ink.oxygen} strokeWidth={2} />
            <text x={15} y={-35} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q3-opt-b' && (
          <g transform="translate(26, 58)">
            <polyline points="0,8 20,-4 40,8 60,-4 80,8 100,-4 120,8 140,-4 160,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={20} y1={-4} y2={-24} color={ink.oxygen} gap={3.8} />
            <text x={15} y={-28} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <line x1={140} y1={-4} x2={140} y2={-24} stroke={ink.oxygen} strokeWidth={2} />
            <text x={133} y={-28} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q3-opt-c' && (
          <g transform="translate(52, 60)">
            <polyline points="0,8 22,-4 44,8 66,-4 88,8 110,-4" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={22} y1={-4} y2={-24} color={ink.oxygen} gap={3.8} />
            <text x={17} y={-28} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
          </g>
        )}
        {visualKey === 'q3-opt-d' && (
          <g transform="translate(30, 60)">
            <polyline points="0,8 20,-4 40,8 60,-4 80,8 100,-4 120,8 140,-4 160,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={20} y1={-4} x2={20} y2={-24} stroke={ink.oxygen} strokeWidth={2} />
            <text x={13} y={-28} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={140} y1={-4} x2={140} y2={-24} stroke={ink.oxygen} strokeWidth={2} />
            <text x={133} y={-28} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q10: CH3-CHO across 5 reagents ==================== */
  if (visualKey === 'q10-prompt' || visualKey === 'q10-sol') {
    const isSol = visualKey === 'q10-sol';
    const rows = [
      { y: 34, label: 'CH₃MgBr, then H₂O', prod: 'CH₃—CH(OH)—CH₃ (2°)', isPrim: false },
      { y: 68, label: 'LAH, then H₂O', prod: 'CH₃—CH₂—OH (1° ✓)', isPrim: true },
      { y: 102, label: 'SBH / EtOH', prod: 'CH₃—CH₂—OH (1° ✓)', isPrim: true },
      { y: 136, label: '(1) DIBAL-H, (2) H₂O', prod: 'CH₃—CH₂—OH (1° ✓)', isPrim: true },
      { y: 170, label: '(1) B₂H₆, (2) H₂O', prod: 'CH₃—CH₂—OH (1° ✓)', isPrim: true },
    ];
    return (
      <svg viewBox="0 0 600 198" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={198} />
        <text x={44} y={107} fill={ink.carbon} fontSize={18} className="chem-text">CH₃—CHO</text>
        <line x1={144} y1={102} x2={176} y2={102} stroke={ink.arrow} strokeWidth={2} />
        <line x1={176} y1={34} x2={176} y2={170} stroke={ink.arrow} strokeWidth={2} />
        {rows.map((r) => (
          <g key={r.y}>
            <McqArrow
              x1={176}
              x2={358}
              y={r.y}
              top={r.label}
              colored={colored || isSol}
              topRole={r.isPrim ? 'nucleophile' : 'electrons'}
              fontSize={12.5}
            />
            <text
              x={372}
              y={r.y + 5}
              fill={isSol ? (r.isPrim ? ink.nitrogen : ink.oxygen) : ink.muted}
              fontSize={14}
              fontWeight={isSol ? 700 : 500}
              className="chem-text"
            >
              {isSol ? r.prod : '?'}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== Q11: Acetone across 5 reagents ==================== */
  if (visualKey === 'q11-prompt' || visualKey === 'q11-sol') {
    const isSol = visualKey === 'q11-sol';
    return (
      <svg viewBox="0 0 600 162" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={162} />
        {/* Acetone exact inverted-V */}
        <g transform="translate(88, 92)">
          <polyline points="-26,18 0,0 26,18" fill="none" stroke={ink.carbon} strokeWidth={2.3} />
          <VDoubleBond x={0} y1={0} y2={-28} color={ink.oxygen} />
          <text x={-7} y={-33} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <line x1={134} y1={90} x2={166} y2={90} stroke={ink.arrow} strokeWidth={2} />
        <line x1={166} y1={52} x2={166} y2={126} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={166} x2={342} y={52} top="(I) CH₃MgBr, then H₂O" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        <McqArrow x1={166} x2={342} y={126} top="(II) LAH / SBH / DIBAL / B₂H₆" colored={colored || isSol} topRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <>
            <g transform="translate(412, 54)">
              <polyline points="-22,14 0,0 22,14" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              <line x1={0} y1={0} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={2.1} />
              <line x1={0} y1={0} x2={0} y2={20} stroke={ink.nucleophile} strokeWidth={2.1} />
              <text x={-8} y={-26} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={42} y={4} fill={ink.nucleophile} fontSize={12.5} fontWeight={700}>3° Alcohol</text>
            </g>
            <g transform="translate(412, 128)">
              <polyline points="-22,14 0,0 22,14" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              <line x1={0} y1={0} x2={0} y2={-22} stroke={ink.oxygen} strokeWidth={2.1} />
              <text x={-8} y={-26} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={42} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>2° Alcohol</text>
            </g>
          </>
        ) : (
          <>
            <text x={368} y={58} fill={ink.muted} fontSize={20} className="chem-text">?</text>
            <text x={368} y={132} fill={ink.muted} fontSize={20} className="chem-text">?</text>
          </>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q11-opt-')) {
    return (
      <svg viewBox="0 0 240 88" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={88} />
        {visualKey === 'q11-opt-a' && (
          <>
            <g transform="translate(62, 54)">
              <polyline points="-18,12 0,0 18,12" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-8} y={-24} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
            <text x={116} y={54} fill={ink.muted} fontSize={14}>|</text>
            <g transform="translate(174, 54)">
              <polyline points="-18,12 0,0 18,12" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-8} y={-24} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
          </>
        )}
        {visualKey === 'q11-opt-b' && (
          <>
            <g transform="translate(62, 54)">
              <polyline points="-18,12 0,0 18,12" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={-8} y={-24} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
            <text x={116} y={54} fill={ink.muted} fontSize={14}>|</text>
            <g transform="translate(148, 54)">
              <polyline points="0,10 18,-2 36,10 52,0" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <text x={54} y={4} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
          </>
        )}
        {visualKey === 'q11-opt-c' && (
          <>
            <g transform="translate(62, 54)">
              <polyline points="-18,12 0,0 18,12" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <line x1={0} y1={0} x2={0} y2={18} stroke={ink.nucleophile} strokeWidth={2} />
              <text x={-8} y={-24} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
            <text x={116} y={54} fill={ink.muted} fontSize={14}>|</text>
            <polyline points="154,60 174,46 194,60" fill="none" stroke={ink.carbon} strokeWidth={2} />
          </>
        )}
        {visualKey === 'q11-opt-d' && (
          <>
            <g transform="translate(40, 54)">
              <polyline points="0,12 18,0 36,12 54,0" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <line x1={18} y1={0} x2={18} y2={-20} stroke={ink.oxygen} strokeWidth={2} />
              <text x={10} y={-24} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </g>
            <text x={116} y={54} fill={ink.muted} fontSize={14}>|</text>
            <text x={176} y={54} textAnchor="middle" fill={ink.muted} fontSize={13} fontWeight={700}>No Rxn (B₂H₆)</text>
          </>
        )}
      </svg>
    );
  }

  /* ==================== Q15–Q19: 5-Reagent Branch Diagrams ==================== */
  if (
    visualKey === 'q15-prompt' || visualKey === 'q15-sol' ||
    visualKey === 'q16-prompt' || visualKey === 'q16-sol' ||
    visualKey === 'q17-prompt' || visualKey === 'q17-sol' ||
    visualKey === 'q18-prompt' || visualKey === 'q18-sol' ||
    visualKey === 'q19-prompt' || visualKey === 'q19-sol'
  ) {
    const isSol = visualKey.endsWith('-sol');
    const base = visualKey.split('-')[0];
    const specMap: Record<string, { sub: string; rows: Array<{ r: string; p: string; warn?: boolean }> }> = {
      q15: {
        sub: 'CH₃—COCl',
        rows: [
          { r: 'CH₃MgBr, H₂O', p: 't-BuOH (3°)' },
          { r: 'LAH, H₂O', p: 'CH₃CH₂OH' },
          { r: 'SBH / EtOH', p: 'CH₃CH₂OH ✓' },
          { r: 'DIBAL-H (−78 °C)', p: 'CH₃—CHO' },
          { r: 'B₂H₆, H₂O', p: 'No Reaction!', warn: true },
        ],
      },
      q16: {
        sub: 'CH₃COOCH₃',
        rows: [
          { r: 'CH₃MgBr, H₂O', p: 't-BuOH + MeOH' },
          { r: 'LAH, H₂O', p: 'EtOH + MeOH' },
          { r: 'SBH / EtOH', p: 'No Reaction!', warn: true },
          { r: 'DIBAL-H (−78 °C)', p: 'CH₃CHO + MeOH' },
          { r: 'B₂H₆, H₂O', p: 'EtOH + MeOH' },
        ],
      },
      q17: {
        sub: '(CH₃CO)₂O',
        rows: [
          { r: 'CH₃MgBr, H₂O', p: 't-BuOH + CH₃COOH' },
          { r: 'LAH, H₂O', p: '2 CH₃CH₂OH' },
          { r: 'SBH / EtOH', p: 'No Reaction', warn: true },
          { r: 'DIBAL-H (−78 °C)', p: 'CH₃CHO + CH₃COOH' },
          { r: 'B₂H₆, H₂O', p: '2 CH₃CH₂OH' },
        ],
      },
      q18: {
        sub: 'Cl—CO—Cl',
        rows: [
          { r: 'CH₃MgBr (xs), H₂O', p: 't-BuOH (3 eq)' },
          { r: 'LAH, H₂O', p: 'CH₃OH' },
          { r: 'SBH / EtOH', p: 'CH₃OH' },
          { r: 'DIBAL-H (1 eq)', p: 'H—CO—Cl' },
          { r: 'B₂H₆, H₂O', p: 'No Reaction!', warn: true },
        ],
      },
      q19: {
        sub: 'CH₃—C≡N',
        rows: [
          { r: 'CH₃MgBr, H₂O', p: 'CH₃—CO—CH₃' },
          { r: 'LAH, H₂O', p: 'CH₃—CH₂—NH₂' },
          { r: 'SBH / EtOH', p: 'No Reaction!', warn: true },
          { r: 'DIBAL-H (−78 °C)', p: 'CH₃—CHO' },
          { r: 'B₂H₆, H₂O', p: 'CH₃—CH₂—NH₂' },
        ],
      },
    };
    const spec = specMap[base];
    const ys = [32, 66, 100, 134, 168];
    return (
      <svg viewBox="0 0 600 198" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={198} />
        <text x={32} y={105} fill={ink.carbon} fontSize={17.5} className="chem-text">{spec.sub}</text>
        <line x1={146} y1={100} x2={176} y2={100} stroke={ink.arrow} strokeWidth={2} />
        <line x1={176} y1={32} x2={176} y2={168} stroke={ink.arrow} strokeWidth={2} />
        {spec.rows.map((row, idx) => (
          <g key={row.r}>
            <McqArrow
              x1={176}
              x2={352}
              y={ys[idx]}
              top={row.r}
              colored={colored || isSol}
              topRole={row.warn ? 'oxygen' : 'nucleophile'}
              fontSize={12.5}
            />
            <text
              x={366}
              y={ys[idx] + 5}
              fill={isSol ? (row.warn ? ink.oxygen : ink.nitrogen) : ink.muted}
              fontSize={14}
              fontWeight={isSol ? 700 : 500}
              className="chem-text"
            >
              {isSol ? row.p : '?'}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== Q23–Q24: CO2 and SO3 + CH3MgBr ==================== */
  if (visualKey === 'q23-prompt' || visualKey === 'q23-sol') {
    const isSol = visualKey === 'q23-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={72} y={56} fill={ink.carbon} fontSize={18} className="chem-text">Q23:  O=C=O</text>
        <McqArrow x1={206} x2={346} y={50} top="(1) CH₃MgBr" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <text x={368} y={56} fill={isSol ? ink.nitrogen : ink.muted} fontSize={17} className="chem-text">
          {isSol ? 'CH₃—COOH (1 eq only)' : '?'}
        </text>
        <text x={72} y={122} fill={ink.carbon} fontSize={18} className="chem-text">Q24:  SO₃</text>
        <McqArrow x1={206} x2={346} y={116} top="(1) CH₃MgBr" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <text x={368} y={122} fill={isSol ? ink.nitrogen : ink.muted} fontSize={17} className="chem-text">
          {isSol ? 'CH₃—SO₃H' : '?'}
        </text>
      </svg>
    );
  }

  if (visualKey.startsWith('q23-opt-')) {
    const map: Record<string, [string, string]> = {
      'q23-opt-a': ['CH₃—COOH', 'CH₃—SO₃H'],
      'q23-opt-b': ['(CH₃)₃C—OH', 'CH₃—SO₃H'],
      'q23-opt-c': ['CH₃—COOH', 'CH₃—SO₂H'],
      'q23-opt-d': ['CH₃—CO—CH₃', 'CH₃—SH'],
    };
    const [left, right] = map[visualKey];
    return (
      <svg viewBox="0 0 240 72" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={72} />
        <text x={62} y={42} textAnchor="middle" fill={ink.carbon} fontSize={14} className="chem-text">{left}</text>
        <text x={122} y={42} textAnchor="middle" fill={ink.muted} fontSize={14}>|</text>
        <text x={182} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={14} className="chem-text">{right}</text>
      </svg>
    );
  }

  /* ==================== Q27: Ph-X -> (1) Mg/THF, (2) CO2 then H2O ==================== */
  if (visualKey === 'q27-prompt' || visualKey === 'q27-sol') {
    const isSol = visualKey === 'q27-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <g transform="translate(116, 98)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-6} y={-55} fill={ink.oxygen} fontSize={17} className="chem-text">X</text>
        </g>
        <McqArrow
          x1={180}
          x2={366}
          y={94}
          top="(1) Mg / THF"
          bottom="(2) CO₂, then H₂O"
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="hydrogen"
          fontSize={13}
        />
        {isSol ? (
          <g transform="translate(454, 98)">
            <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
            <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.carbon} strokeWidth={2.2} />
            <text x={-22} y={-55} fontSize={16} className="chem-text">
              <tspan fill={ink.carbon}>C</tspan>
              <tspan fill={ink.oxygen}>OO</tspan>
              <tspan fill={ink.hydrogen}>H</tspan>
            </text>
          </g>
        ) : (
          <text x={410} y={102} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q27-opt-')) {
    const map: Record<string, string> = {
      'q27-opt-a': 'COOH',
      'q27-opt-b': 'CHO',
      'q27-opt-c': 'COPh',
      'q27-opt-d': 'OH',
    };
    return (
      <svg viewBox="0 0 240 94" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={94} />
        <g transform="translate(120, 62)">
          <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={-20} x2={0} y2={-36} stroke={ink.carbon} strokeWidth={2} />
          <text x={0} y={-40} textAnchor="middle" fill={ink.oxygen} fontSize={13.5} className="chem-text">
            {map[visualKey]}
          </text>
        </g>
      </svg>
    );
  }

  /* ==================== Q32: PhCOCl with CH3MgBr vs (CH3)2Cd ==================== */
  if (visualKey === 'q32-prompt' || visualKey === 'q32-sol') {
    const isSol = visualKey === 'q32-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Exact slide 49 Q32 orientation: benzene ring + upper-right C(=O)-Cl */}
        <g transform="translate(76, 102)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <polyline points="22.5,-13 44,-26 64,-14" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={44} y1={-26} y2={-50} color={ink.oxygen} />
          <text x={37} y={-55} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <text x={66} y={-6} fill={ink.oxygen} fontSize={16} className="chem-text">Cl</text>
        </g>
        <line x1={164} y1={94} x2={192} y2={94} stroke={ink.arrow} strokeWidth={2} />
        <line x1={192} y1={52} x2={192} y2={132} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={192} x2={346} y={52} top="(1) CH₃MgBr (xs)" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <McqArrow x1={192} x2={346} y={132} top="½ (CH₃)₂Cd" bottom="then H₂O" colored={colored || isSol} topRole="nitrogen" bottomRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <>
            <g transform="translate(416, 52)">
              <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
              <line x1={17.3} y1={-10} x2={38} y2={-10} stroke={ink.carbon} strokeWidth={2} />
              <line x1={38} y1={-10} x2={48} y2={-26} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={38} y1={-10} x2={52} y2={4} stroke={ink.nucleophile} strokeWidth={2} />
              <line x1={38} y1={-10} x2={60} y2={-10} stroke={ink.oxygen} strokeWidth={2} />
              <text x={63} y={-5} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={96} y={-5} fill={ink.nucleophile} fontSize={11.5} fontWeight={700}>3° OH</text>
            </g>
            <g transform="translate(416, 134)">
              <HexRing cx={0} cy={0} r={20} aromatic color={ink.carbon} strokeWidth={1.9} />
              <polyline points="17.3,-10 36,-20 54,-10" fill="none" stroke={ink.carbon} strokeWidth={2} />
              <VDoubleBond x={36} y1={-20} y2={-38} color={ink.oxygen} gap={3.6} />
              <text x={31} y={-41} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
              <text x={68} y={-4} fill={ink.nitrogen} fontSize={11.5} fontWeight={700}>Stops at Ketone</text>
            </g>
          </>
        ) : (
          <>
            <text x={372} y={58} fill={ink.muted} fontSize={20} className="chem-text">?</text>
            <text x={372} y={138} fill={ink.muted} fontSize={20} className="chem-text">?</text>
          </>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q32-opt-')) {
    const map: Record<string, [string, string]> = {
      'q32-opt-a': ['Ph—C(OH)Me₂', 'Ph—CO—CH₃'],
      'q32-opt-b': ['Ph—CO—CH₃', 'Ph—C(OH)Me₂'],
      'q32-opt-c': ['Ph—C(OH)Me₂', 'Ph—C(OH)Me₂'],
      'q32-opt-d': ['Ph—CH₂OH', 'Ph—CHO'],
    };
    const [a, b] = map[visualKey];
    return (
      <svg viewBox="0 0 240 72" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={72} />
        <text x={64} y={42} textAnchor="middle" fill={ink.carbon} fontSize={13} className="chem-text">{a}</text>
        <text x={122} y={42} textAnchor="middle" fill={ink.muted} fontSize={13}>|</text>
        <text x={182} y={42} textAnchor="middle" fill={ink.oxygen} fontSize={13} className="chem-text">{b}</text>
      </svg>
    );
  }

  /* ==================== Q33: R-CONH2 + LiAlH4 or B2H6 ==================== */
  if (visualKey === 'q33-prompt' || visualKey === 'q33-sol') {
    const isSol = visualKey === 'q33-sol';
    return (
      <svg viewBox="0 0 600 144" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={144} />
        <g transform="translate(66, 92)">
          <text x={0} y={6} fill={ink.carbon} fontSize={18} className="chem-text">R—C—</text>
          <text x={68} y={6} fill={ink.nitrogen} fontSize={18} className="chem-text">NH₂</text>
          <VDoubleBond x={38} y1={-12} y2={-36} color={ink.oxygen} />
          <text x={31} y={-41} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={202} x2={344} y={88} top="LiAlH₄  or  B₂H₆" bottom={isSol ? 'B₂H₆ preferred' : undefined} colored={colored || isSol} topRole="nucleophile" bottomRole="nitrogen" fontSize={13} />
        <text x={372} y={94} fill={isSol ? ink.nitrogen : ink.muted} fontSize={18} className="chem-text">
          {isSol ? 'R—CH₂—NH₂  (via R—CH=NH)' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q34–Q35: D-Glucose vs D-Fructose ==================== */
  if (visualKey === 'q34-prompt' || visualKey === 'q34-sol') {
    const isSol = visualKey === 'q34-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={44} y={54} fill={ink.carbon} fontSize={17} className="chem-text">Q34:  D-Glucose (C1 —CHO)</text>
        <McqArrow x1={256} x2={364} y={48} top="SBH or H₂/Ni" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        <text x={378} y={54} fill={isSol ? ink.nitrogen : ink.muted} fontSize={15} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'D-Sorbitol (1 product)' : '?'}
        </text>
        <text x={44} y={118} fill={ink.carbon} fontSize={17} className="chem-text">Q35:  D-Fructose (C2 &gt;C=O)</text>
        <McqArrow x1={256} x2={364} y={112} top="SBH or H₂/Ni" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        <text x={378} y={118} fill={isSol ? ink.oxygen : ink.muted} fontSize={14.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'D-Sorbitol + D-Mannitol (2)' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q36–Q38: Isotopic Quenching ==================== */
  if (visualKey === 'q36-prompt' || visualKey === 'q36-sol') {
    const isSol = visualKey === 'q36-sol';
    const showCol = colored || isSol;
    const solInk = getMcqInk(showCol);
    return (
      <svg viewBox="0 0 600 198" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={198} />
        {/* (i) CH3-Br */}
        <text x={32} y={42} fill={solInk.muted} fontSize={13.5} fontWeight={700}>(i)</text>
        <text x={72} y={42} fill={solInk.carbon} fontSize={15.5} fontWeight={700} className="chem-text">CH₃</text>
        <line x1={108} y1={37} x2={132} y2={37} stroke={solInk.oxygen} strokeWidth={2.2} strokeLinecap="round" />
        <text x={137} y={42} fill={solInk.oxygen} fontSize={15} fontWeight={700} className="chem-text">Br</text>
        <McqArrow x1={194} x2={358} y={37} top="(1) Mg / Et₂O" bottom="(2) EtOH" colored={showCol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        {isSol ? (
          <g>
            <text x={392} y={42} fill={solInk.carbon} fontSize={15.5} fontWeight={700} className="chem-text">CH₃</text>
            <line x1={428} y1={37} x2={448} y2={37} stroke={solInk.hydrogen} strokeWidth={2.4} strokeLinecap="round" />
            <text x={454} y={42} fill={solInk.hydrogen} fontSize={15.5} fontWeight={800} className="chem-text">H</text>
          </g>
        ) : (
          <text x={396} y={43} fill={solInk.muted} fontSize={18} fontWeight={700}>?</text>
        )}

        {/* (ii) Benzyl bromide (skeletal phenyl + CH2-Br) */}
        <text x={32} y={104} fill={solInk.muted} fontSize={13.5} fontWeight={700}>(ii)</text>
        <HexRing cx={92} cy={100} r={19} aromatic color={solInk.carbon} strokeWidth={2} />
        <polyline points="110,92 128,84" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={128} y1={84} x2={148} y2={95} stroke={solInk.oxygen} strokeWidth={2.2} strokeLinecap="round" />
        <text x={152} y={101} fill={solInk.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">Br</text>
        <McqArrow x1={194} x2={358} y={98} top="(1) Mg / Et₂O" bottom="(2) EtOD" colored={showCol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        {isSol ? (
          <g>
            <HexRing cx={412} cy={100} r={19} aromatic color={solInk.carbon} strokeWidth={2} />
            <polyline points="430,92 448,84" fill="none" stroke={solInk.carbon} strokeWidth={2.2} strokeLinecap="round" />
            <line x1={448} y1={84} x2={468} y2={95} stroke={solInk.hydrogen} strokeWidth={2.4} strokeLinecap="round" />
            <text x={473} y={101} fill={solInk.hydrogen} fontSize={15} fontWeight={800} className="chem-text">D</text>
          </g>
        ) : (
          <text x={396} y={104} fill={solInk.muted} fontSize={18} fontWeight={700}>?</text>
        )}

        {/* (iii) Bromocyclopentane */}
        <text x={32} y={166} fill={solInk.muted} fontSize={13.5} fontWeight={700}>(iii)</text>
        <g transform="translate(106, 162)">
          <polygon points="0,-17 17,-5 10,15 -10,15 -17,-5" fill="none" stroke={solInk.carbon} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={17} y1={-5} x2={32} y2={-13} stroke={solInk.oxygen} strokeWidth={2.2} strokeLinecap="round" />
          <text x={36} y={-8} fill={solInk.oxygen} fontSize={14.5} fontWeight={700} className="chem-text">Br</text>
        </g>
        <McqArrow x1={194} x2={358} y={160} top="(1) Mg / Et₂O" bottom="(2) D₂O" colored={showCol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
        {isSol ? (
          <g transform="translate(414, 162)">
            <polygon points="0,-17 17,-5 10,15 -10,15 -17,-5" fill="none" stroke={solInk.carbon} strokeWidth={2.1} strokeLinejoin="round" />
            <line x1={17} y1={-5} x2={32} y2={-13} stroke={solInk.hydrogen} strokeWidth={2.4} strokeLinecap="round" />
            <text x={36} y={-8} fill={solInk.hydrogen} fontSize={15} fontWeight={800} className="chem-text">D</text>
          </g>
        ) : (
          <text x={396} y={166} fill={solInk.muted} fontSize={18} fontWeight={700}>?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q36-opt-')) {
    const isA = visualKey === 'q36-opt-a';
    const isB = visualKey === 'q36-opt-b';
    const isC = visualKey === 'q36-opt-c';
    const isD = visualKey === 'q36-opt-d';
    const hi = colored ? ink.hydrogen : ink.carbon;
    const ox = colored ? ink.oxygen : ink.carbon;
    return (
      <svg viewBox="0 0 320 74" className="block w-full max-w-[320px] h-auto mx-auto select-none">
        <McqSurfaceBg width={320} height={74} />
        {/* Column (i) */}
        <text x={38} y={18} textAnchor="middle" fill={ink.muted} fontSize={10} fontWeight={700}>(i)</text>
        {isA && (
          <text x={38} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={700} className="chem-text">
            CH₃<tspan fill={hi}>—H</tspan>
          </text>
        )}
        {isB && (
          <text x={38} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13} fontWeight={700} className="chem-text">
            CH₃<tspan fill={ox}>OEt</tspan>
          </text>
        )}
        {isC && (
          <text x={38} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={700} className="chem-text">
            CH₄
          </text>
        )}
        {isD && (
          <text x={38} y={44} textAnchor="middle" fill={ink.carbon} fontSize={13.5} fontWeight={700} className="chem-text">
            CH₃—CH₃
          </text>
        )}

        <line x1={82} y1={14} x2={82} y2={60} stroke="var(--mcq-divider, #E2E8F0)" strokeWidth={1.2} />

        {/* Column (ii): Skeletal phenyl ring */}
        <text x={144} y={18} textAnchor="middle" fill={ink.muted} fontSize={10} fontWeight={700}>(ii)</text>
        {isA && (
          <g>
            <HexRing cx={124} cy={44} r={14} aromatic color={ink.carbon} strokeWidth={1.8} />
            <polyline points="137,38 150,32" fill="none" stroke={ink.carbon} strokeWidth={1.9} strokeLinecap="round" />
            <line x1={150} y1={32} x2={164} y2={40} stroke={hi} strokeWidth={2.2} strokeLinecap="round" />
            <text x={167} y={45} fill={hi} fontSize={13} fontWeight={800} className="chem-text">D</text>
          </g>
        )}
        {isB && (
          <g>
            <HexRing cx={120} cy={44} r={14} aromatic color={ink.carbon} strokeWidth={1.8} />
            <polyline points="133,38 145,32" fill="none" stroke={ink.carbon} strokeWidth={1.9} strokeLinecap="round" />
            <line x1={145} y1={32} x2={157} y2={40} stroke={ox} strokeWidth={2} strokeLinecap="round" />
            <text x={159} y={45} fill={ox} fontSize={11.5} fontWeight={700} className="chem-text">OEt</text>
          </g>
        )}
        {isC && (
          <g>
            <HexRing cx={130} cy={44} r={14} aromatic color={ink.carbon} strokeWidth={1.8} />
            <line x1={143} y1={38} x2={159} y2={31} stroke={ink.carbon} strokeWidth={2} strokeLinecap="round" />
            <text x={162} y={35} fill={ink.carbon} fontSize={11.5} fontWeight={700} className="chem-text">CH₃</text>
          </g>
        )}
        {isD && (
          <g>
            <HexRing cx={112} cy={44} r={12} aromatic color={ink.carbon} strokeWidth={1.7} />
            <polyline points="123,39 135,34 147,44 159,39" fill="none" stroke={ink.carbon} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            <HexRing cx={170} cy={44} r={12} aromatic color={ink.carbon} strokeWidth={1.7} />
          </g>
        )}

        <line x1={204} y1={14} x2={204} y2={60} stroke="var(--mcq-divider, #E2E8F0)" strokeWidth={1.2} />

        {/* Column (iii): Skeletal cyclopentane ring */}
        <text x={262} y={18} textAnchor="middle" fill={ink.muted} fontSize={10} fontWeight={700}>(iii)</text>
        {isA && (
          <g transform="translate(254, 46)">
            <polygon points="0,-13 13,-4 8,12 -8,12 -13,-4" fill="none" stroke={ink.carbon} strokeWidth={1.9} strokeLinejoin="round" />
            <line x1={13} y1={-4} x2={24} y2={-10} stroke={hi} strokeWidth={2.2} strokeLinecap="round" />
            <text x={27} y={-6} fill={hi} fontSize={13} fontWeight={800} className="chem-text">D</text>
          </g>
        )}
        {isB && (
          <g transform="translate(250, 46)">
            <polygon points="0,-13 13,-4 8,12 -8,12 -13,-4" fill="none" stroke={ink.carbon} strokeWidth={1.9} strokeLinejoin="round" />
            <line x1={13} y1={-4} x2={24} y2={-10} stroke={ox} strokeWidth={2} strokeLinecap="round" />
            <text x={26} y={-6} fill={ox} fontSize={12} fontWeight={700} className="chem-text">OH</text>
          </g>
        )}
        {isC && (
          <g transform="translate(262, 46)">
            <polygon points="0,-13 13,-4 8,12 -8,12 -13,-4" fill="none" stroke={ink.carbon} strokeWidth={1.9} strokeLinejoin="round" />
          </g>
        )}
        {isD && (
          <g transform="translate(262, 46)">
            <polygon points="-24,-11 -13,-3 -17,10 -31,10 -35,-3" fill="none" stroke={ink.carbon} strokeWidth={1.7} strokeLinejoin="round" />
            <line x1={-13} y1={-3} x2={13} y2={-3} stroke={ink.carbon} strokeWidth={1.8} />
            <polygon points="24,-11 35,-3 31,10 17,10 13,-3" fill="none" stroke={ink.carbon} strokeWidth={1.7} strokeLinejoin="round" />
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q39 & Q40: C5H10O and C6H12O Total Products ==================== */
  if (visualKey === 'q39-prompt' || visualKey === 'q39-sol') {
    const isSol = visualKey === 'q39-sol';
    return (
      <svg viewBox="0 0 600 154" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={154} />
        <text x={96} y={62} textAnchor="middle" fill={ink.carbon} fontSize={20} fontWeight={700} className="chem-text">C₅H₁₀O</text>
        <text x={96} y={84} textAnchor="middle" fill={ink.muted} fontSize={12.5}>[Acyclic carbonyls]</text>
        <McqArrow x1={174} x2={326} y={66} top="CH₃MgBr" bottom="then H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={13} />
        <text x={352} y={72} fill={isSol ? ink.nitrogen : ink.muted} fontSize={16.5} fontWeight={700} className="chem-text">
          {isSol ? 'Total = 13 products' : 'Total products obtained = ?'}
        </text>
        {isSol && (
          <>
            <text x={300} y={112} textAnchor="middle" fill={ink.electrons} fontSize={12} fontWeight={700}>
              4 Aldehydes: Pentanal (2) + 3-Me-butanal (2) + 2-Me-butanal (4) + t-BuCHO (2) = 10
            </text>
            <text x={300} y={134} textAnchor="middle" fill={ink.oxygen} fontSize={12} fontWeight={700}>
              3 Ketones: Pentan-2-one (1) + Pentan-3-one (1) + 3-Me-butan-2-one (1) = 3 → Total 13
            </text>
          </>
        )}
      </svg>
    );
  }

  if (visualKey === 'q40-prompt' || visualKey === 'q40-sol') {
    const isSol = visualKey === 'q40-sol';
    return (
      <svg viewBox="0 0 600 154" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={154} />
        <text x={96} y={62} textAnchor="middle" fill={ink.carbon} fontSize={20} fontWeight={700} className="chem-text">C₆H₁₂O</text>
        <text x={96} y={84} textAnchor="middle" fill={ink.muted} fontSize={12.5}>[Acyclic carbonyls]</text>
        <McqArrow x1={174} x2={326} y={66} top="CH₃MgBr" bottom="then H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={13} />
        <text x={352} y={72} fill={isSol ? ink.nitrogen : ink.muted} fontSize={16.5} fontWeight={700} className="chem-text">
          {isSol ? 'Total = 31 products' : 'Total products obtained = ?'}
        </text>
        {isSol && (
          <>
            <text x={300} y={112} textAnchor="middle" fill={ink.electrons} fontSize={11.5} fontWeight={700}>
              8 Aldehydes: 5 achiral-chain (5×2=10) + 3 chiral-chain (3×4=12) = 22
            </text>
            <text x={300} y={134} textAnchor="middle" fill={ink.oxygen} fontSize={11.5} fontWeight={700}>
              6 Ketones: 3 achiral 3° (3×1=3) + 3 chiral 3° (3×2=6) = 9 → 22 + 9 = 31
            </text>
          </>
        )}
      </svg>
    );
  }

  return null;
}
