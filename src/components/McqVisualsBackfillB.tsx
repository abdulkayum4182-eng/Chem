import React from 'react';
import {
  getMcqInk,
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
} from './McqSvgPrimitives';

export function renderVisualBackfillB(
  visualKey: string,
  colored: boolean
): React.ReactNode | null {
  const ink = getMcqInk(colored);

  /* ==================== Q42–Q44: Retro-Grignard Ethane / Propane / n-Butane ==================== */
  if (visualKey === 'q42-prompt' || visualKey === 'q42-sol') {
    const isSol = visualKey === 'q42-sol';
    return (
      <svg viewBox="0 0 600 166" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={166} />
        {[
          { y: 36, q: 'Q42:  R—X', prod: 'Ethane', sol: '1  (CH₃CH₂X)' },
          { y: 86, q: 'Q43:  R—X', prod: 'Propane', sol: '2  (1-X + 2-X)' },
          { y: 136, q: 'Q44:  R—X', prod: 'n-Butane', sol: '3  (1-X [1] + 2-X* [2])' },
        ].map((row) => (
          <g key={row.q}>
            <text x={44} y={row.y + 5} fill={ink.carbon} fontSize={16} className="chem-text">{row.q}</text>
            <McqArrow x1={152} x2={278} y={row.y} top="(1) Mg" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12} />
            <text x={294} y={row.y + 5} fill={ink.carbon} fontSize={16} className="chem-text">{row.prod}</text>
            {isSol && (
              <text x={392} y={row.y + 5} fill={ink.nitrogen} fontSize={13.5} fontWeight={700}>
                → {row.sol}
              </text>
            )}
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== Q45–Q46: Retro-Grignard Isopentane & 3-Methylpentane ==================== */
  if (visualKey === 'q45-prompt' || visualKey === 'q45-sol') {
    const isSol = visualKey === 'q45-sol';
    return (
      <svg viewBox="0 0 600 158" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={158} />
        <text x={38} y={54} fill={ink.carbon} fontSize={16} className="chem-text">Q45: R—X</text>
        <McqArrow x1={134} x2={244} y={48} top="(1) Mg" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={11.5} />
        <text x={258} y={54} fill={ink.carbon} fontSize={16} className="chem-text">Isopentane</text>
        {isSol && (
          <text x={378} y={54} fill={ink.nitrogen} fontSize={13} fontWeight={700}>
            2 + 1 + 2 + 1 = 6 isomers
          </text>
        )}

        <text x={38} y={118} fill={ink.carbon} fontSize={16} className="chem-text">Q46: R—X</text>
        <McqArrow x1={134} x2={244} y={112} top="(1) Mg" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={11.5} />
        <text x={258} y={118} fill={ink.carbon} fontSize={15.5} className="chem-text">3-Methylpentane</text>
        {isSol && (
          <text x={402} y={118} fill={ink.electrons} fontSize={13} fontWeight={700}>
            1 + 1 + 4 + 2 = 8 isomers
          </text>
        )}
      </svg>
    );
  }

  /* ==================== Q47: Retro-Grignard Methylcyclohexane ==================== */
  if (visualKey === 'q47-prompt' || visualKey === 'q47-sol') {
    const isSol = visualKey === 'q47-sol';
    return (
      <svg viewBox="0 0 600 162" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={162} />
        <text x={54} y={64} fill={ink.carbon} fontSize={17} className="chem-text">R—X</text>
        <McqArrow x1={116} x2={252} y={58} top="(1) Mg" bottom="(2) H₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="hydrogen" fontSize={12.5} />
        <g transform="translate(310, 66)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-44} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={42} y={4} fill={ink.carbon} fontSize={15.5} className="chem-text">Methylcyclohexane</text>
        </g>
        {isSol && (
          <text x={300} y={134} textAnchor="middle" fill={ink.nitrogen} fontSize={13} fontWeight={700}>
            —CH₂X (1) + C1—X (1) + C2—X (4) + C3—X (4) + C4—X cis/trans (2) = 12 total R—X
          </text>
        )}
      </svg>
    );
  }

  /* ==================== Q48–Q49: N-D-Piperidine & CH3-CH2-C≡C-D ==================== */
  if (visualKey === 'q48-prompt' || visualKey === 'q48-sol') {
    const isSol = visualKey === 'q48-sol';
    return (
      <svg viewBox={isSol ? '0 0 640 218' : '0 0 600 186'} className="block w-full max-w-[640px] h-auto mx-auto select-none">
        <McqSurfaceBg width={isSol ? 640 : 600} height={isSol ? 218 : 186} />
        {/* Q48 exact slide 50 orientation: pointy-top piperidine with N at bottom and —D straight down */}
        <text x={32} y={54} fill={ink.carbon} fontSize={16} className="chem-text">Q48: R—X</text>
        <McqArrow x1={124} x2={234} y={48} top="(1) Mg" bottom="(2) D₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="electrons" fontSize={11.5} />
        <g transform="translate(290, 48)">
          <polyline points="0,-24 21,-12 21,12 9,19" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <polyline points="0,-24 -21,-12 -21,12 -9,19" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-6} y={28} fill={ink.nitrogen} fontSize={15.5} className="chem-text">N</text>
          <line x1={0} y1={31} x2={0} y2={48} stroke={ink.electrons} strokeWidth={2} />
          <text x={-5} y={62} fill={ink.electrons} fontSize={15} className="chem-text">D</text>
        </g>
        {isSol && (
          <g transform="translate(342, 34)">
            <text x={0} y={14} fill={ink.nitrogen} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
              N(1) + C2(4) + C3(4) + C4(2) = 11
            </text>
            <text x={0} y={34} fill={ink.muted} fontSize={11.5} fontWeight={600} style={{ fontFamily: 'var(--font-ui)' }}>
              (static pyramidal N; rapid N-inv. = 5/6)
            </text>
          </g>
        )}

        {/* Q49 exact slide 50: CH3-CH2-C≡C-D */}
        <text x={32} y={150} fill={ink.carbon} fontSize={16} className="chem-text">Q49: R—X</text>
        <McqArrow x1={124} x2={234} y={144} top="(1) Mg" bottom="(2) D₂O" colored={colored || isSol} topRole="nucleophile" bottomRole="electrons" fontSize={11.5} />
        <text x={252} y={150} fontSize={16} className="chem-text">
          <tspan fill={ink.carbon}>CH₃—CH₂—C≡C—</tspan>
          <tspan fill={ink.electrons}>D</tspan>
        </text>
        {isSol && (
          <g transform="translate(252, 178)">
            <text x={0} y={10} fill={ink.electrons} fontSize={12} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
              C1—X (1) + C3—X (2 R/S) + C4—X (1) = 4 isomers
            </text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q50: Nitrobenzene 5-step to Benzophenone ==================== */
  if (visualKey === 'q50-prompt' || visualKey === 'q50-sol') {
    const isSol = visualKey === 'q50-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Exact slide 50 Q50 orientation: pointy-top benzene with NO2 straight up */}
        <g transform="translate(88, 106)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.nitrogen} strokeWidth={2.2} />
          <text x={-16} y={-55} fill={ink.nitrogen} fontSize={16.5} className="chem-text">NO₂</text>
        </g>
        <McqArrow
          x1={154}
          x2={372}
          y={94}
          top2="(1) Sn/HCl   (2) HNO₂"
          top="(3) CuCN/KCN"
          bottom="(4) PhMgBr"
          bottom2="(5) H₃O⁺"
          colored={colored || isSol}
          topRole="nitrogen"
          bottomRole="nucleophile"
          fontSize={12.5}
        />
        {isSol ? (
          <g transform="translate(462, 96)">
            <text x={-48} y={-14} fill={ink.carbon} fontSize={16} className="chem-text">Ph</text>
            <text x={-48} y={24} fill={ink.carbon} fontSize={16} className="chem-text">Ph</text>
            <line x1={-24} y1={-14} x2={-4} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={-24} y1={18} x2={-4} y2={4} stroke={ink.nucleophile} strokeWidth={2.1} />
            <text x={0} y={8} fill={ink.carbon} fontSize={17} className="chem-text">C</text>
            <HDoubleBond x1={18} x2={42} y={2} color={ink.oxygen} />
            <text x={46} y={8} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
            <text x={-38} y={48} fill={ink.nitrogen} fontSize={12} fontWeight={700}>Benzophenone</text>
          </g>
        ) : (
          <text x={422} y={102} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q50-opt-')) {
    const map: Record<string, string> = {
      'q50-opt-a': 'Ph—CO—Ph',
      'q50-opt-b': 'Ph₃C—OH',
      'q50-opt-c': 'Ph—COOH',
      'q50-opt-d': 'Ph—Ph',
    };
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={40} textAnchor="middle" fill={ink.carbon} fontSize={16} className="chem-text">
          {map[visualKey]}
        </text>
      </svg>
    );
  }

  /* ==================== Q51, Q52, Q55: CS2, S, SO2 ==================== */
  if (visualKey === 'q51-prompt' || visualKey === 'q51-sol') {
    const isSol = visualKey === 'q51-sol';
    return (
      <svg viewBox="0 0 600 166" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={166} />
        {[
          { y: 36, q: 'Q51:  CH₃MgCl + CS₂', p: 'CH₃—CS₂H (dithioacetic acid)' },
          { y: 86, q: 'Q52:  CH₃MgCl + S', p: 'CH₃—SH (methanethiol)' },
          { y: 136, q: 'Q55:  CH₃MgCl + SO₂', p: 'CH₃—SO₂H (methanesulfinic acid)' },
        ].map((row) => (
          <g key={row.q}>
            <text x={36} y={row.y + 5} fill={ink.carbon} fontSize={15.5} className="chem-text">{row.q}</text>
            <McqArrow x1={232} x2={326} y={row.y} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={11.5} />
            <text x={342} y={row.y + 5} fill={isSol ? ink.nitrogen : ink.muted} fontSize={14} fontWeight={isSol ? 700 : 500} className="chem-text">
              {isSol ? row.p : '?'}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  /* ==================== Q56: CH3MgCl + H2N-Cl (2:1) ==================== */
  if (visualKey === 'q56-prompt' || visualKey === 'q56-sol') {
    const isSol = visualKey === 'q56-sol';
    return (
      <svg viewBox="0 0 600 144" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={144} />
        <text x={48} y={76} fontSize={17.5} className="chem-text">
          <tspan fill={ink.nucleophile}>CH₃MgCl</tspan>
          <tspan fill={ink.carbon}>  +  </tspan>
          <tspan fill={ink.nitrogen}>H₂N</tspan>
          <tspan fill={ink.carbon}>—</tspan>
          <tspan fill={ink.oxygen}>Cl</tspan>
        </text>
        <text x={92} y={102} fill={ink.muted} fontSize={14} fontWeight={700}>2   :   1</text>
        <McqArrow x1={244} x2={346} y={72} top={isSol ? '1) AB  2) Sₙ2@N' : undefined} colored={colored || isSol} topRole="nitrogen" fontSize={12} />
        <text x={366} y={78} fill={isSol ? ink.nitrogen : ink.muted} fontSize={17.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₄↑  +  CH₃NH₂' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q57: CH3MgCl + NC-CN ==================== */
  if (visualKey === 'q57-prompt' || visualKey === 'q57-sol') {
    const isSol = visualKey === 'q57-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={44} y={84} fontSize={17.5} className="chem-text">
          <tspan fill={ink.nucleophile}>CH₃MgCl</tspan>
          <tspan fill={ink.carbon}> + </tspan>
          <tspan fill={ink.nitrogen}>NC—CN</tspan>
        </text>
        <line x1={222} y1={78} x2={244} y2={78} stroke={ink.arrow} strokeWidth={2} />
        <line x1={244} y1={46} x2={244} y2={112} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={244} x2={364} y={46} top="1 : 1" colored={colored || isSol} topRole="nucleophile" fontSize={12.5} />
        <McqArrow x1={244} x2={364} y={112} top="2 : 1, then H₂O" colored={colored || isSol} topRole="hydrogen" fontSize={12.5} />
        <text x={382} y={52} fill={isSol ? ink.nitrogen : ink.muted} fontSize={16.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₃—CN  (−CN⁻)' : '?'}
        </text>
        <text x={382} y={118} fill={isSol ? ink.oxygen : ink.muted} fontSize={16.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₃—CO—CH₃' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q58–Q59: NH2-OEt & PhO-NH2 ==================== */
  if (visualKey === 'q58-prompt' || visualKey === 'q58-sol') {
    const isSol = visualKey === 'q58-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={36} y={54} fill={ink.carbon} fontSize={16} className="chem-text">Q58: CH₃MgCl + NH₂—OEt</text>
        <McqArrow x1={244} x2={342} y={48} top="2 : 1, H₂O" colored={colored || isSol} topRole="nucleophile" fontSize={12} />
        <text x={356} y={54} fill={isSol ? ink.nitrogen : ink.muted} fontSize={14.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₄ + CH₃NH₂ + EtOH' : '?'}
        </text>
        <text x={36} y={116} fill={ink.carbon} fontSize={16} className="chem-text">Q59: CH₃MgCl + PhO—NH₂</text>
        <McqArrow x1={244} x2={342} y={110} top="2 : 1, H₂O" colored={colored || isSol} topRole="nucleophile" fontSize={12} />
        <text x={356} y={116} fill={isSol ? ink.nitrogen : ink.muted} fontSize={14.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'CH₄ + CH₃NH₂ + PhOH' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q60–Q61: Cyclopropanone + CH3MgCl (1:1 & 2:1) ==================== */
  if (visualKey === 'q60-prompt' || visualKey === 'q60-sol') {
    const isSol = visualKey === 'q60-sol';
    return (
      <svg viewBox="0 0 600 170" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={170} />
        {/* Exact slide 51 orientation: triangle vertical edge on left, apex pointing RIGHT to =O */}
        <text x={34} y={90} fill={ink.nucleophile} fontSize={17} className="chem-text">CH₃MgCl +</text>
        <g transform="translate(148, 84)">
          <polygon points="0,-24 0,24 38,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={38} x2={60} y={0} color={ink.oxygen} />
          <text x={64} y={6} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <line x1={232} y1={84} x2={256} y2={84} stroke={ink.arrow} strokeWidth={2} />
        <line x1={256} y1={48} x2={256} y2={122} stroke={ink.arrow} strokeWidth={2} />
        <McqArrow x1={256} x2={376} y={48} top="Q60: 1 : 1, H₂O" colored={colored || isSol} topRole="nucleophile" fontSize={12} />
        <McqArrow x1={256} x2={376} y={122} top="Q61: 2 : 1, H₂O" colored={colored || isSol} topRole="nitrogen" fontSize={12} />
        {isSol ? (
          <>
            <g transform="translate(410, 56)">
              <polyline points="0,8 20,-6 40,8 60,-6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              <VDoubleBond x={40} y1={8} y2={28} color={ink.oxygen} gap={3.8} />
              <text x={34} y={42} fill={ink.oxygen} fontSize={14} className="chem-text">O</text>
              <text x={72} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>Butan-2-one</text>
            </g>
            <g transform="translate(410, 126)">
              <polyline points="0,8 20,-6 40,8 60,-6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
              <line x1={40} y1={8} x2={40} y2={-16} stroke={ink.oxygen} strokeWidth={2.1} />
              <line x1={40} y1={8} x2={40} y2={28} stroke={ink.nucleophile} strokeWidth={2.1} />
              <text x={32} y={-20} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
              <text x={72} y={4} fill={ink.nucleophile} fontSize={12.5} fontWeight={700}>2-Me-butan-2-ol</text>
            </g>
          </>
        ) : (
          <>
            <text x={404} y={54} fill={ink.muted} fontSize={20} className="chem-text">?</text>
            <text x={404} y={128} fill={ink.muted} fontSize={20} className="chem-text">?</text>
          </>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q60-opt-')) {
    const map: Record<string, [string, string]> = {
      'q60-opt-a': ['Butan-2-one', '2-Me-butan-2-ol'],
      'q60-opt-b': ['1-Me-cyclopropanol', '1-Me-cyclopropanol'],
      'q60-opt-c': ['Butanal', 'Pentan-2-ol'],
      'q60-opt-d': ['Acetone', 'tert-Butanol'],
    };
    const [a, b] = map[visualKey];
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={28} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">1:1 → {a}</text>
        <text x={120} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} className="chem-text">2:1 → {b}</text>
      </svg>
    );
  }

  /* ==================== Q62: Cyclopropanone 1:2 Annulation ==================== */
  if (visualKey === 'q62-prompt' || visualKey === 'q62-sol') {
    const isSol = visualKey === 'q62-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        <text x={38} y={88} fill={ink.nucleophile} fontSize={17} className="chem-text">CH₃MgCl +</text>
        <g transform="translate(154, 82)">
          <polygon points="0,-24 0,24 38,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <HDoubleBond x1={38} x2={60} y={0} color={ink.oxygen} />
          <text x={64} y={6} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <text x={108} y={128} fill={ink.muted} fontSize={14} fontWeight={700}>1   :   2</text>
        <McqArrow x1={254} x2={370} y={84} top={isSol ? '2× ring open' : undefined} bottom="then H₂O" colored={colored || isSol} topRole="electrons" bottomRole="hydrogen" fontSize={12.5} />
        {isSol ? (
          <g transform="translate(454, 92)">
            {/* Exact Slide 93 1:2 product: 4-hydroxy-4-methylcyclohexan-1-one */}
            <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
            <VDoubleBond x={0} y1={-28} y2={-52} color={ink.oxygen} />
            <text x={-7} y={-56} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
            <line x1={0} y1={28} x2={-18} y2={48} stroke={ink.nucleophile} strokeWidth={2.2} />
            <line x1={0} y1={28} x2={18} y2={48} stroke={ink.oxygen} strokeWidth={2.2} />
            <text x={22} y={54} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={-38} y={60} fill={ink.nucleophile} fontSize={13} className="chem-text">CH₃</text>
          </g>
        ) : (
          <text x={414} y={92} fill={ink.muted} fontSize={22} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q62-opt-')) {
    return (
      <svg viewBox="0 0 240 100" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={100} />
        {visualKey === 'q62-opt-a' && (
          <g transform="translate(120, 52)">
            <HexRing cx={0} cy={0} r={19} color={ink.carbon} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-19} y2={-34} color={ink.oxygen} gap={3.6} />
            <text x={-5} y={-37} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <line x1={0} y1={19} x2={-12} y2={33} stroke={ink.nucleophile} strokeWidth={1.9} />
            <line x1={0} y1={19} x2={12} y2={33} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={15} y={37} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q62-opt-b' && (
          <g transform="translate(40, 58)">
            <polyline points="0,8 22,-4 44,8 66,-4 88,8 110,-4 132,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={22} y1={-4} y2={-22} color={ink.oxygen} gap={3.6} />
            <text x={17} y={-26} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <VDoubleBond x={110} y1={-4} y2={-22} color={ink.oxygen} gap={3.6} />
            <text x={105} y={-26} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
          </g>
        )}
        {visualKey === 'q62-opt-c' && (
          <g transform="translate(120, 56)">
            <polygon points="0,-18 18,-5 11,16 -11,16 -18,-5" fill="none" stroke={ink.carbon} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-18} y2={-34} color={ink.oxygen} gap={3.6} />
            <text x={-5} y={-37} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <line x1={11} y1={16} x2={24} y2={26} stroke={ink.oxygen} strokeWidth={1.9} />
            <text x={27} y={30} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {visualKey === 'q62-opt-d' && (
          <g transform="translate(76, 56)">
            <polyline points="0,8 22,-4 44,8 66,-4" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={44} y1={8} x2={44} y2={-14} stroke={ink.oxygen} strokeWidth={2} />
            <line x1={44} y1={8} x2={44} y2={26} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={36} y={-18} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
      </svg>
    );
  }

  /* ==================== Q63, Q64, Q66: EtCl vs Vinyl Cl vs PhCl ==================== */
  if (visualKey === 'q63-prompt' || visualKey === 'q63-sol') {
    const isSol = visualKey === 'q63-sol';
    return (
      <svg viewBox="0 0 600 174" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={174} />
        {/* Q63 */}
        <text x={32} y={40} fill={ink.carbon} fontSize={15.5} className="chem-text">Q63: CH₃MgCl +</text>
        <polyline points="178,42 198,28 218,42" fill="none" stroke={ink.carbon} strokeWidth={2} />
        <text x={222} y={46} fill={ink.oxygen} fontSize={15} className="chem-text">Cl</text>
        <McqArrow x1={264} x2={344} y={36} colored={colored || isSol} />
        <text x={360} y={42} fill={isSol ? ink.nitrogen : ink.muted} fontSize={15} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'Propane (Sₙ2 ✓)' : '?'}
        </text>
        {/* Q64 */}
        <text x={32} y={96} fill={ink.carbon} fontSize={15.5} className="chem-text">Q64: CH₃MgCl +</text>
        <polyline points="178,98 198,84 218,98" fill="none" stroke={ink.carbon} strokeWidth={2} />
        <line x1={181} y1={102} x2={198} y2={90} stroke={ink.electrons} strokeWidth={1.9} />
        <text x={222} y={102} fill={ink.oxygen} fontSize={15} className="chem-text">Cl</text>
        <McqArrow x1={264} x2={344} y={92} colored={colored || isSol} />
        <text x={360} y={98} fill={isSol ? ink.oxygen : ink.muted} fontSize={15} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'No Reaction (sp² C—Cl)' : '?'}
        </text>
        {/* Q66 */}
        <text x={32} y={152} fill={ink.carbon} fontSize={15.5} className="chem-text">Q66: CH₃MgCl +  Ph—Cl</text>
        <McqArrow x1={264} x2={344} y={146} colored={colored || isSol} />
        <text x={360} y={152} fill={isSol ? ink.oxygen : ink.muted} fontSize={15} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'No Reaction (aryl sp²)' : '?'}
        </text>
      </svg>
    );
  }

  /* ==================== Q68–Q69: Oxirane & Oxetane ==================== */
  if (visualKey === 'q68-prompt' || visualKey === 'q68-sol') {
    const isSol = visualKey === 'q68-sol';
    return (
      <svg viewBox="0 0 600 174" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={174} />
        {/* Q68 exact slide 51 oxirane: top horizontal C-C, O at bottom vertex */}
        <text x={38} y={52} fill={ink.carbon} fontSize={16} className="chem-text">Q68: CH₃MgCl +</text>
        <g transform="translate(206, 44)">
          <polyline points="-18,-10 18,-10 5,12" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-18} y1={-10} x2={-5} y2={12} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-6} y={24} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={252} x2={348} y={48} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={11.5} />
        {isSol ? (
          <g transform="translate(376, 52)">
            <polyline points="0,8 22,-6 44,8 64,-4" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={8} x2={22} y2={-6} stroke={ink.nucleophile} strokeWidth={2.1} />
            <text x={67} y={1} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={98} y={1} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>Propan-1-ol</text>
          </g>
        ) : (
          <text x={378} y={54} fill={ink.muted} fontSize={20} className="chem-text">?</text>
        )}

        {/* Q69 exact slide 51 oxetane: square with O at bottom-right corner */}
        <text x={38} y={132} fill={ink.carbon} fontSize={16} className="chem-text">Q69: CH₃MgCl +</text>
        <g transform="translate(206, 126)">
          <polyline points="16,4 16,-16 -16,-16 -16,16 6,16" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={9} y={22} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={252} x2={348} y={128} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={11.5} />
        {isSol ? (
          <g transform="translate(376, 132)">
            <polyline points="0,8 20,-6 40,8 60,-6 80,6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={8} x2={20} y2={-6} stroke={ink.nucleophile} strokeWidth={2.1} />
            <text x={83} y={10} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={114} y={10} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>Butan-1-ol</text>
          </g>
        ) : (
          <text x={378} y={134} fill={ink.muted} fontSize={20} className="chem-text">?</text>
        )}
      </svg>
    );
  }

  if (visualKey.startsWith('q68-opt-')) {
    const map: Record<string, [string, string]> = {
      'q68-opt-a': ['Propan-1-ol', 'Butan-1-ol'],
      'q68-opt-b': ['Propan-1-ol', 'No Reaction'],
      'q68-opt-c': ['Ethanol', 'Propan-1-ol'],
      'q68-opt-d': ['Propan-2-ol', 'Butan-2-ol'],
    };
    const [a, b] = map[visualKey];
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={28} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">Oxirane → {a}</text>
        <text x={120} y={48} textAnchor="middle" fill={ink.nucleophile} fontSize={12.5} className="chem-text">Oxetane → {b}</text>
      </svg>
    );
  }

  /* ==================== Q71–Q72: Benzoxetene vs THF ==================== */
  if (visualKey === 'q71-prompt' || visualKey === 'q71-sol') {
    const isSol = visualKey === 'q71-sol';
    return (
      <svg viewBox="0 0 600 176" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={176} />
        {/* Q71 exact slide 52 orientation: benzene fused to 4-membered ring on right, O at bottom-right */}
        <text x={30} y={54} fill={ink.carbon} fontSize={16} className="chem-text">Q71: CH₃MgCl +</text>
        <g transform="translate(192, 50)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
          <polyline points="19,-11 44,-11 44,2" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={19} y1={11} x2={34} y2={11} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={37} y={17} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={264} x2={352} y={50} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={11.5} />
        {isSol ? (
          <g transform="translate(402, 50)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={2} />
            <polyline points="19,-11 36,-20 52,-11" fill="none" stroke={ink.nucleophile} strokeWidth={2.1} />
            <line x1={19} y1={11} x2={36} y2={18} stroke={ink.oxygen} strokeWidth={2.1} />
            <text x={38} y={24} fontSize={14.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={72} y={4} fill={ink.nitrogen} fontSize={12.5} fontWeight={700}>2-Ethylphenol</text>
          </g>
        ) : (
          <text x={382} y={56} fill={ink.muted} fontSize={20} className="chem-text">?</text>
        )}

        {/* Q72 exact slide 52 THF: pentagon with O at bottom */}
        <text x={30} y={136} fill={ink.carbon} fontSize={16} className="chem-text">Q72: CH₃MgCl +</text>
        <g transform="translate(202, 132)">
          <polyline points="-10,14 -18,-4 -10,-20 10,-20 18,-4 8,14" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-6} y={22} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={264} x2={352} y={132} bottom="then H₂O" colored={colored || isSol} bottomRole="hydrogen" fontSize={11.5} />
        <text x={378} y={138} fill={isSol ? ink.oxygen : ink.muted} fontSize={15.5} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? 'No Reaction (stable 5-ring)' : '?'}
        </text>
      </svg>
    );
  }

  if (visualKey.startsWith('q71-opt-')) {
    const map: Record<string, [string, string]> = {
      'q71-opt-a': ['2-Ethylphenol', 'No Reaction'],
      'q71-opt-b': ['2-Me-benzyl OH', 'Pentan-1-ol'],
      'q71-opt-c': ['No Reaction', 'Pentan-1-ol'],
      'q71-opt-d': ['2-Ethylphenol', 'Pentan-1-ol'],
    };
    const [a, b] = map[visualKey];
    return (
      <svg viewBox="0 0 240 66" className="block w-full max-w-[240px] h-auto mx-auto select-none">
        <McqSurfaceBg width={240} height={66} />
        <text x={120} y={28} textAnchor="middle" fill={ink.carbon} fontSize={12.5} className="chem-text">Q71 → {a}</text>
        <text x={120} y={48} textAnchor="middle" fill={ink.oxygen} fontSize={12.5} className="chem-text">Q72 → {b}</text>
      </svg>
    );
  }

  /* ==================== Q74–Q75: Transmetallation SnCl4 & TiCl3 ==================== */
  if (visualKey === 'q74-prompt' || visualKey === 'q74-sol') {
    const isSol = visualKey === 'q74-sol';
    return (
      <svg viewBox="0 0 600 156" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <text x={44} y={54} fill={ink.carbon} fontSize={16.5} className="chem-text">Q74:  CH₃MgCl (xs)  +  SnCl₄</text>
        <McqArrow x1={276} x2={364} y={48} top={isSol ? '4 eq' : undefined} colored={colored || isSol} topRole="nucleophile" fontSize={12} />
        <text x={382} y={54} fill={isSol ? ink.nitrogen : ink.muted} fontSize={17} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? '(CH₃)₄Sn  +  4 MgCl₂' : '?'}
        </text>
        <text x={44} y={118} fill={ink.carbon} fontSize={16.5} className="chem-text">Q75:  CH₃MgCl (xs)  +  TiCl₃</text>
        <McqArrow x1={276} x2={364} y={112} top={isSol ? '3 eq' : undefined} colored={colored || isSol} topRole="nucleophile" fontSize={12} />
        <text x={382} y={118} fill={isSol ? ink.nitrogen : ink.muted} fontSize={17} fontWeight={isSol ? 700 : 500} className="chem-text">
          {isSol ? '(CH₃)₃Ti  +  3 MgCl₂' : '?'}
        </text>
      </svg>
    );
  }

  return null;
}
