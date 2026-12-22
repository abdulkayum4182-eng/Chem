import React from 'react';
import {
  HDoubleBond,
  HexRing,
  McqArrow,
  McqSurfaceBg,
  PentRing,
  SqRing,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Chapter 2 · Unit 4 (Part 1) Prompt & Option SVGs:
 * Self Aldol, Intramolecular & Cross-Aldol, Haloform & β-Diketone Cleavage (Q144–Q212 = 69 problems + 32 option SVGs).
 * Pre-submit safety: every stroke/fill uses `getMcqInk(colored)` with zero semantic leak hexes,
 * zero spoiler words, and exact `aromatic={true|false}` ring separation.
 */
export function renderVisualC2Unit4(
  key: string,
  colored: boolean
): React.ReactElement | null {
  if (!key.startsWith('c2-u4-')) return null;
  const ink = getMcqInk(colored);
  const c = ink.carbon;
  const o = ink.oxygen;
  const m = ink.muted;
  const n = ink.nucleophile;
  const h = ink.hydrogen;
  const ng = ink.nitrogen;

  const wrap = (w: number, hPx: number, body: React.ReactNode) => (
    <svg
      viewBox={`0 0 ${w} ${hPx}`}
      className="block w-full h-auto mx-auto select-none"
      style={{ maxWidth: w }}
    >
      <McqSurfaceBg width={w} height={hPx} />
      {body}
    </svg>
  );

  const optWrap = (w: number, hPx: number, body: React.ReactNode) => (
    <svg
      viewBox={`0 0 ${w} ${hPx}`}
      className="block w-full h-auto mx-auto select-none"
      style={{ maxWidth: Math.min(w, 188) }}
    >
      {body}
    </svg>
  );

  // Regular polygon vertices starting at startAngleDeg
  const polyPts = (cx: number, cy: number, r: number, sides: number, startDeg = -90) =>
    Array.from({ length: sides }, (_, i) => {
      const a = ((startDeg + (i * 360) / sides) * Math.PI) / 180;
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    });

  // Clean Indane / Indanone / Indene bicycle: left pointy-top benzene + right 5-ring fused along edge (2oc–4oc)
  const renderIndaneFrame = (
    cx: number,
    cy: number,
    r: number,
    strokeCol: string,
    extra?: React.ReactNode
  ) => {
    const dx = r * 0.866;
    const dy = r * 0.5;
    // Shared bond: (cx+dx, cy-dy) to (cx+dx, cy+dy), bond length = r
    // 5-ring apex coordinates for nearly regular pentagon sharing vertical edge of length r:
    const topX = cx + dx + r * 0.92;
    const topY = cy - r * 0.72;
    const tipX = cx + dx + r * 1.48;
    const tipY = cy;
    const botX = cx + dx + r * 0.92;
    const botY = cy + r * 0.72;
    return (
      <g>
        <HexRing cx={cx} cy={cy} r={r} aromatic color={strokeCol} strokeWidth={2} />
        <polyline
          points={`${cx + dx},${cy - dy} ${topX},${topY} ${tipX},${tipY} ${botX},${botY} ${cx + dx},${cy + dy}`}
          fill="none"
          stroke={strokeCol}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {extra}
      </g>
    );
  };

  // Standard prompt pattern: text/formula + arrow + ?
  const formulaPrompt = (
    leftText: string,
    leftSub: string,
    arrowTop: string,
    arrowBot?: string,
    rightText = 'Major Product ?'
  ) => {
    const isLong = leftText.length > 20;
    const vbW = isLong ? 520 : 480;
    const lx = isLong ? 140 : 120;
    const ax1 = isLong ? 268 : 238;
    const ax2 = isLong ? 372 : 342;
    const rx = isLong ? 444 : 410;
    return wrap(
      vbW,
      126,
      <>
        <g transform={`translate(${lx}, 62)`}>
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fontSize={isLong ? 13.5 : 15}
            fontWeight={700}
            fill={c}
            className="chem-text"
          >
            {leftText}
          </text>
          <text x={0} y={20} textAnchor="middle" fontSize={11.5} fill={m} className="chem-text">
            {leftSub}
          </text>
        </g>
        <McqArrow x1={ax1} x2={ax2} y={58} top={arrowTop} bottom={arrowBot} colored={colored} fontSize={12.5} />
        <text x={rx} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">
          {rightText}
        </text>
      </>
    );
  };

  // ── Q144–Q149: Linear Self-Aldols ─────────────────────────────────────────
  if (key === 'c2-u4-q144-prompt') {
    return wrap(
      480,
      128,
      <>
        <text x={66} y={70} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(132, 72)">
          <polyline points="-26,10 0,-4 26,10" fill="none" stroke={c} strokeWidth={2.1} />
          <VDoubleBond x={0} y1={-6} y2={-28} color={o} gap={4} />
          <text x={0} y={-32} textAnchor="middle" fontSize={14} fontWeight={700} fill={o} className="chem-text">O</text>
          <text x={-32} y={24} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CH₃</text>
          <text x={32} y={24} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={206} x2={334} y={66} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={412} y={72} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q145-prompt') return formulaPrompt('2 CH₃CH₂—CHO', 'Propanal', 'Ba(OH)₂', 'Δ');
  if (key === 'c2-u4-q146-prompt') {
    return wrap(
      490,
      140,
      <>
        <text x={44} y={76} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(92, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <polyline points="21,-12 42,-24 64,-12" fill="none" stroke={c} strokeWidth={2} />
          <text x={70} y={-6} fontSize={14} fontWeight={700} fill={o} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={226} x2={346} y={72} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={418} y={78} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q147-prompt') {
    return wrap(
      490,
      140,
      <>
        <text x={44} y={76} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(92, 76)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <polyline points="21,-12 44,-24 66,-12" fill="none" stroke={c} strokeWidth={2} />
          <VDoubleBond x={44} y1={-25} y2={-44} color={o} gap={3.8} />
          <text x={44} y={-48} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <text x={70} y={-7} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={224} x2={344} y={72} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={416} y={78} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={m} className="chem-text">Dypnone ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q148-prompt') {
    return wrap(
      480,
      128,
      <>
        <g transform="translate(116, 72)">
          <polyline points="-38,8 -14,-8 12,8 36,-8 60,8" fill="none" stroke={c} strokeWidth={2.1} />
          <VDoubleBond x={-14} y1={-9} y2={-30} color={o} gap={3.8} />
          <text x={-14} y={-34} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <text x={12} y={32} textAnchor="middle" fontSize={11.5} fill={m} className="chem-text">α-CH₃ vs α-CH₂</text>
        </g>
        <McqArrow x1={212} x2={338} y={66} top="Ba(OH)₂" bottom="Δ (Self-Aldol)" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={412} y={72} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Major Enone ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q149-prompt') return formulaPrompt('2 CH₃CH₂CH₂—CHO', 'Butanal', 'Ba(OH)₂', 'Δ');

  // ── Q150: Cyclohexanone Self-Aldol (Prompt + Options) ─────────────────────
  if (key === 'c2-u4-q150-prompt') {
    return wrap(
      460,
      146,
      <>
        <text x={72} y={80} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(132, 82)">
          <HexRing cx={0} cy={0} r={26} aromatic={false} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-48} color={o} gap={4} />
          <text x={0} y={-52} textAnchor="middle" fontSize={14} fontWeight={700} fill={o} className="chem-text">O</text>
        </g>
        <McqArrow x1={198} x2={326} y={76} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={398} y={82} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q150-optA' || key === 'c2-u4-q150-optB' || key === 'c2-u4-q150-optC') {
    return optWrap(
      188,
      116,
      <g transform="translate(94, 66)">
        <HexRing cx={-34} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
        <HexRing cx={34} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
        {/* C1=O at 12 o'clock on left ring */}
        <VDoubleBond x={-34} y1={-20} y2={-38} color={o} gap={3.4} />
        <text x={-34} y={-41} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
        {key === 'c2-u4-q150-optA' && (
          <HDoubleBond x1={-16.5} x2={16.5} y={-10} color={n} gap={3.6} />
        )}
        {key === 'c2-u4-q150-optB' && (
          <>
            <line x1={-16.5} y1={10} x2={16.5} y2={10} stroke={c} strokeWidth={1.9} />
            <line x1={-21} y1={-11} x2={-21} y2={8} stroke={n} strokeWidth={1.9} />
          </>
        )}
        {key === 'c2-u4-q150-optC' && (
          <>
            <line x1={-16.5} y1={-10} x2={16.5} y2={-10} stroke={c} strokeWidth={1.9} />
            <VDoubleBond x={34} y1={-20} y2={-38} color={o} gap={3.4} />
            <text x={34} y={-41} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          </>
        )}
      </g>
    );
  }

  // ── Q151: 2-Indanone Self-Aldol (Prompt + Options) ────────────────────────
  if (key === 'c2-u4-q151-prompt') {
    return wrap(
      470,
      140,
      <>
        <text x={54} y={76} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(100, 74)">
          {renderIndaneFrame(0, 0, 24, c, (
            <>
              <HDoubleBond x1={35.5} x2={52} y={0} color={o} gap={3.8} />
              <text x={56} y={4} fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
            </>
          ))}
        </g>
        <McqArrow x1={212} x2={336} y={72} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={406} y={78} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Dimer ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q151-optA' || key === 'c2-u4-q151-optB') {
    return optWrap(
      188,
      104,
      <g transform="translate(42, 54)">
        <g transform="scale(0.74)">
          {renderIndaneFrame(0, 0, 22, c, (
            key === 'c2-u4-q151-optA' ? (
              <>
                <HDoubleBond x1={32.5} x2={48} y={0} color={o} gap={3.5} />
                <text x={51} y={4} fontSize={14} fontWeight={700} fill={o} className="chem-text">O</text>
                <line x1={39} y1={-16} x2={52} y2={-30} stroke={n} strokeWidth={2.2} />
                <line x1={43} y1={-13} x2={56} y2={-27} stroke={n} strokeWidth={2.2} />
              </>
            ) : (
              <>
                <line x1={39} y1={-16} x2={46} y2={-34} stroke={o} strokeWidth={2} />
                <text x={46} y={-38} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">O</text>
                <HDoubleBond x1={32.5} x2={56} y={0} color={n} gap={3.5} />
              </>
            )
          ))}
        </g>
        <g transform="translate(96, 0) scale(0.74)">
          {renderIndaneFrame(0, 0, 22, c)}
        </g>
        <text x={66} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">
          {key === 'c2-u4-q151-optA' ? 'C1=C2′ dimer' : 'C2=C1′ isomer'}
        </text>
      </g>
    );
  }

  // ── Q152: 1-Indanone Self-Aldol (Prompt + Options) ────────────────────────
  if (key === 'c2-u4-q152-prompt') {
    return wrap(
      470,
      144,
      <>
        <text x={54} y={78} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(100, 78)">
          {renderIndaneFrame(0, 0, 24, c, (
            <>
              <VDoubleBond x={42.9} y1={-17.3} y2={-38} color={o} gap={3.8} />
              <text x={42.9} y={-41} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
            </>
          ))}
        </g>
        <McqArrow x1={212} x2={336} y={74} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={406} y={80} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Dimer ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q152-optA' || key === 'c2-u4-q152-optB') {
    return optWrap(
      188,
      104,
      <g transform="translate(42, 54)">
        <g transform="scale(0.74)">
          {renderIndaneFrame(0, 0, 22, c, (
            <>
              <VDoubleBond x={39.2} y1={-16} y2={-34} color={o} gap={3.4} />
              <text x={39.2} y={-37} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">O</text>
            </>
          ))}
        </g>
        <g transform="translate(96, 0) scale(0.74)">
          {renderIndaneFrame(0, 0, 22, c)}
        </g>
        {key === 'c2-u4-q152-optA' ? (
          <HDoubleBond x1={62} x2={82} y={0} color={n} gap={3.2} />
        ) : (
          <HDoubleBond x1={58} x2={80} y={14} color={n} gap={3.2} />
        )}
        <text x={66} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">
          {key === 'c2-u4-q152-optA' ? 'C2=C1′ linkage' : 'C3=C1′ linkage'}
        </text>
      </g>
    );
  }

  // ── Q153: 2-Methylcyclopentanone Self-Aldol (Prompt + Options) ────────────
  if (key === 'c2-u4-q153-prompt') {
    return wrap(
      460,
      146,
      <>
        <text x={72} y={80} fontSize={16} fontWeight={700} fill={c} className="chem-text">2</text>
        <g transform="translate(132, 82)">
          <PentRing cx={0} cy={0} r={25} color={c} />
          <VDoubleBond x={0} y1={-25} y2={-46} color={o} gap={4} />
          <text x={0} y={-50} textAnchor="middle" fontSize={14} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* C2 methyl at upper-right vertex (+23.8, -7.7) */}
          <line x1={23.8} y1={-7.7} x2={42} y2={-16} stroke={c} strokeWidth={2.1} />
          <text x={46} y={-12} fontSize={12} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={212} x2={336} y={76} top="Ba(OH)₂" bottom="Δ" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={406} y={82} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={m} className="chem-text">Major ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q153-optA' || key === 'c2-u4-q153-optB') {
    return optWrap(
      188,
      112,
      <g transform="translate(94, 62)">
        <PentRing cx={-32} cy={0} r={20} color={c} strokeWidth={1.9} />
        <PentRing cx={32} cy={0} r={20} color={c} strokeWidth={1.9} />
        <VDoubleBond x={-32} y1={-20} y2={-38} color={o} gap={3.4} />
        <text x={-32} y={-41} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
        {key === 'c2-u4-q153-optA' ? (
          <>
            {/* Methyl at opposite C2 (-32-19, -6) and bond from C5 (-13,-6) to C1'(+13,-6) */}
            <line x1={-51} y1={-6} x2={-64} y2={-14} stroke={c} strokeWidth={1.9} />
            <HDoubleBond x1={-13} x2={13} y={-6} color={n} gap={3.4} />
            <line x1={48} y1={-12} x2={60} y2={-20} stroke={c} strokeWidth={1.9} />
            <text x={0} y={40} textAnchor="middle" fontSize={10} fill={m} className="chem-text">C5=C1′ (dehydrated)</text>
          </>
        ) : (
          <>
            <line x1={-13} y1={-6} x2={13} y2={-6} stroke={c} strokeWidth={2} />
            <line x1={-13} y1={-6} x2={-2} y2={-22} stroke={c} strokeWidth={1.8} />
            <text x={0} y={-25} textAnchor="middle" fontSize={10.5} fill={o} className="chem-text">OH / Me (locked)</text>
            <text x={0} y={40} textAnchor="middle" fontSize={10} fill={m} className="chem-text">via C2 (no dehydration)</text>
          </>
        )}
      </g>
    );
  }

  // ── Q154–Q159: Crotonaldehyde & Retro-Aldol Prompts ───────────────────────
  if (key === 'c2-u4-q154-prompt') return formulaPrompt('2 CH₃—CH=CH—CHO', 'Crotonaldehyde', 'Ba(OH)₂', 'Δ');
  if (key === 'c2-u4-q155-prompt') {
    return wrap(
      480,
      126,
      <>
        <text x={80} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Precursor ?</text>
        <McqArrow x1={146} x2={252} y={58} top="dil. NaOH" colored={colored} topRole="nucleophile" />
        <g transform="translate(368, 60)">
          <text x={0} y={0} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">CH₃—CO—CH₂—C(OH)(CH₃)₂</text>
          <text x={0} y={20} textAnchor="middle" fontSize={11} fill={m} className="chem-text">Diacetone alcohol (Retro-Aldol)</text>
        </g>
      </>
    );
  }
  if (key === 'c2-u4-q156-prompt') {
    return wrap(
      480,
      126,
      <>
        <text x={78} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Pairs ?</text>
        <McqArrow x1={132} x2={232} y={58} top="dil. NaOH" colored={colored} topRole="nucleophile" />
        <g transform="translate(358, 60)">
          <text x={0} y={0} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">Ph—CO—CH₂—C(OH)(CH₃)₂</text>
          <text x={0} y={20} textAnchor="middle" fontSize={11} fill={m} className="chem-text">3-OH-3-Me-1-phenylbutan-1-one</text>
        </g>
      </>
    );
  }
  if (key === 'c2-u4-q157-prompt') {
    return wrap(
      480,
      146,
      <>
        <text x={96} y={78} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Diketone ?</text>
        <McqArrow x1={168} x2={288} y={72} top="dil. NaOH" bottom="(Intra-Aldol)" colored={colored} topRole="nucleophile" />
        <g transform="translate(376, 80)">
          <HexRing cx={0} cy={0} r={25} aromatic={false} color={c} />
          <VDoubleBond x={0} y1={-25} y2={-46} color={o} gap={3.8} />
          <text x={0} y={-50} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* C3 = lower-right vertex (+21.65, +12.5) with Me + OH */}
          <line x1={21.6} y1={12.5} x2={38} y2={4} stroke={o} strokeWidth={2} />
          <text x={42} y={7} fontSize={12} fontWeight={700} fill={o} className="chem-text">OH</text>
          <line x1={21.6} y1={12.5} x2={38} y2={24} stroke={c} strokeWidth={2} />
          <text x={42} y={28} fontSize={11.5} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
      </>
    );
  }
  if (key === 'c2-u4-q158-prompt') {
    return wrap(
      470,
      122,
      <>
        <text x={86} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Aldehyde ?</text>
        <McqArrow x1={154} x2={274} y={58} top="NaOH, Δ" bottom="(Retro-Aldol)" colored={colored} topRole="nucleophile" />
        <text x={372} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">CH₃—CH=CH—CHO</text>
      </>
    );
  }
  if (key === 'c2-u4-q159-prompt') {
    return wrap(
      490,
      126,
      <>
        <text x={80} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Aldehyde ?</text>
        <McqArrow x1={144} x2={244} y={58} top="dil. NaOH" colored={colored} topRole="nucleophile" />
        <g transform="translate(366, 60)">
          <text x={0} y={0} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">PhCH₂—CH(OH)—CH(Ph)—CHO</text>
          <text x={0} y={20} textAnchor="middle" fontSize={11} fill={m} className="chem-text">Retro-aldol disconnection</text>
        </g>
      </>
    );
  }

  // ── Q160–Q166: Intramolecular Cyclizations (Prompts + Option SVGs) ────────
  if (key === 'c2-u4-q160-prompt') {
    return wrap(
      490,
      126,
      <>
        <text x={112} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">CH₃—CO—CH₂CH₂—CHO</text>
        <McqArrow x1={214} x2={310} y={58} top="NaOH" colored={colored} />
        <text x={332} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">P</text>
        <McqArrow x1={352} x2={426} y={58} top="H₂SO₄, Δ" colored={colored} topRole="hydrogen" />
        <text x={456} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Enone ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q160-optA' || key === 'c2-u4-q160-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q160-optA' ? (
        <g transform="translate(88, 60)">
          <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={o} gap={3.4} />
          <text x={0} y={-43} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* C2=C3 inner double bond */}
          <line x1={18} y1={-5} x2={11} y2={14} stroke={n} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5-ring enone</text>
        </g>
      ) : (
        <g transform="translate(88, 60)">
          <SqRing cx={0} cy={0} side={32} color={c} strokeWidth={1.9} />
          <VDoubleBond x={-16} y1={-16} y2={-32} color={o} gap={3.2} />
          <text x={-16} y={-35} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={16} y1={-16} x2={28} y2={-24} stroke={c} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Strained 4-ring</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q161-prompt') {
    return formulaPrompt('CH₃—CO—(CH₂)₃—CO—CH₃', 'Heptane-2,6-dione', 'NaOH', 'Δ');
  }
  if (key === 'c2-u4-q161-optA' || key === 'c2-u4-q161-optB') {
    return optWrap(
      176,
      108,
      key === 'c2-u4-q161-optA' ? (
        <g transform="translate(88, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={o} gap={3.4} />
          <text x={0} y={-43} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* C2=C3 inner pi bond + C3 methyl */}
          <line x1={15.5} y1={-9} x2={15.5} y2={9} stroke={n} strokeWidth={1.9} />
          <line x1={19} y1={11} x2={34} y2={19} stroke={c} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">3-Me-cyclohexenone</text>
        </g>
      ) : (
        <g transform="translate(88, 60)">
          <SqRing cx={-10} cy={2} side={30} color={c} strokeWidth={1.9} />
          <line x1={5} y1={-13} x2={22} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={28} y={-20} fontSize={11.5} fontWeight={700} fill={o} className="chem-text">COMe</text>
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Strained 4-ring</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q162-prompt') {
    return formulaPrompt('CH₃—CO—(CH₂)₄—CO—CH₃', 'Octane-2,7-dione', 'NaOH', 'Δ');
  }
  if (key === 'c2-u4-q162-optA' || key === 'c2-u4-q162-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q162-optA' ? (
        <g transform="translate(82, 58)">
          <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
          <line x1={0} y1={-22} x2={14} y2={-34} stroke={o} strokeWidth={1.9} />
          <text x={28} y={-32} fontSize={11.5} fontWeight={700} fill={o} className="chem-text">COCH₃</text>
          {/* C1=C2 inner pi bond */}
          <line x1={2} y1={-17} x2={17} y2={-6} stroke={n} strokeWidth={1.9} />
          <line x1={21} y1={-7} x2={34} y2={-13} stroke={c} strokeWidth={1.9} />
          <text x={6} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5-ring (C3→C7)</text>
        </g>
      ) : (
        <g transform="translate(88, 58)">
          {(() => {
            const p = polyPts(0, 0, 22, 7, -90);
            const str = p.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
            return (
              <>
                <polygon points={str} fill="none" stroke={c} strokeWidth={1.9} />
                <VDoubleBond x={p[0].x} y1={p[0].y} y2={p[0].y - 17} color={o} gap={3.2} />
                <text x={p[0].x} y={p[0].y - 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={o} className="chem-text">O</text>
                <line x1={p[1].x - 3} y1={p[1].y + 2} x2={p[2].x - 4} y2={p[2].y - 1} stroke={n} strokeWidth={1.8} />
                <line x1={p[2].x} y1={p[2].y} x2={p[2].x + 14} y2={p[2].y + 4} stroke={c} strokeWidth={1.8} />
                <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">7-ring (C1→C7)</text>
              </>
            );
          })()}
        </g>
      )
    );
  }

  if (key === 'c2-u4-q163-prompt') {
    return wrap(
      480,
      138,
      <>
        <g transform="translate(96, 70)">
          <PentRing cx={0} cy={0} r={24} color={c} />
          <line x1={18} y1={-5} x2={12} y2={13} stroke={c} strokeWidth={2} />
          <line x1={23} y1={-7.5} x2={40} y2={-15} stroke={c} strokeWidth={2.1} />
          <text x={44} y={-12} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={186} x2={346} y={68} top="(1) O₃ / Zn, H₂O" bottom="(2) NaOH, Δ" colored={colored} topRole="oxygen" bottomRole="nucleophile" />
        <text x={416} y={74} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q163-optA' || key === 'c2-u4-q163-optB') {
    return optWrap(
      176,
      108,
      key === 'c2-u4-q163-optA' ? (
        <g transform="translate(88, 60)">
          <HexRing cx={0} cy={0} r={22} aromatic={false} color={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={o} gap={3.4} />
          <text x={0} y={-43} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={15.5} y1={-9} x2={15.5} y2={9} stroke={n} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Cyclohex-2-en-1-one</text>
        </g>
      ) : (
        <g transform="translate(88, 60)">
          <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={o} gap={3.4} />
          <text x={0} y={-43} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={21} y1={-7} x2={34} y2={-13} stroke={c} strokeWidth={1.9} />
          <line x1={17} y1={-3} x2={11} y2={14} stroke={n} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5-ring methyl enone</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q164-prompt') {
    return wrap(
      480,
      142,
      <>
        <g transform="translate(84, 72)">
          <HexRing cx={0} cy={0} r={23} aromatic color={c} />
          <HexRing cx={39.8} cy={0} r={23} aromatic={false} color={c} />
          {/* C3=C4 alkene inside right dihydro ring */}
          <line x1={56} y1={-9} x2={56} y2={9} stroke={c} strokeWidth={2} />
        </g>
        <McqArrow x1={176} x2={344} y={70} top="(1) O₃ / Zn, H₂O" bottom="(2) NaOH, Δ" colored={colored} topRole="oxygen" bottomRole="nucleophile" />
        <text x={416} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q164-optA') {
    return optWrap(
      176,
      104,
      <g transform="translate(62, 54)">
        {renderIndaneFrame(0, 0, 21, c, (
          <>
            <line x1={27} y1={13} x2={39} y2={3} stroke={n} strokeWidth={1.9} />
            <line x1={49} y1={0} x2={68} y2={0} stroke={c} strokeWidth={1.9} />
            <text x={72} y={4} fontSize={12} fontWeight={700} fill={o} className="chem-text">CHO</text>
          </>
        ))}
        <text x={28} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">1H-Indene-2-CHO</text>
      </g>
    );
  }

  if (key === 'c2-u4-q165-prompt') {
    return wrap(
      490,
      146,
      <>
        <g transform="translate(86, 80)">
          <HexRing cx={0} cy={0} r={24} aromatic={false} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-44} color={o} gap={3.8} />
          <text x={0} y={-48} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* 3-oxobutyl chain at C2 (+20.8, -12) */}
          <polyline points="20.8,-12 42,-22 64,-12 86,-22 108,-12" fill="none" stroke={c} strokeWidth={2} />
          <VDoubleBond x={86} y1={-24} y2={-42} color={o} gap={3.4} />
          <text x={86} y={-45} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={o} className="chem-text">O</text>
        </g>
        <McqArrow x1={232} x2={352} y={76} top="NaOH" bottom="Δ (Robinson)" colored={colored} topRole="nucleophile" />
        <text x={420} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q165-optA' || key === 'c2-u4-q165-optB') {
    return optWrap(
      176,
      108,
      key === 'c2-u4-q165-optA' ? (
        <g transform="translate(68, 56)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
          <HexRing cx={34.6} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
          <line x1={39} y1={-15} x2={52} y2={-8} stroke={c} strokeWidth={1.8} />
          <text x={54} y={-10} fontSize={11} fontWeight={700} fill={o} className="chem-text">=O</text>
          <line x1={22} y1={9} x2={34} y2={16} stroke={n} strokeWidth={1.9} />
          <text x={18} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">6,6-Octalone</text>
        </g>
      ) : (
        <g transform="translate(66, 56)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
          <SqRing cx={35} cy={-8} side={28} color={c} strokeWidth={1.9} />
          <text x={56} y={-8} fontSize={10.5} fontWeight={700} fill={o} className="chem-text">COMe</text>
          <text x={18} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Strained 6,4-ring</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q166-prompt') {
    return wrap(
      490,
      146,
      <>
        <g transform="translate(86, 80)">
          <PentRing cx={0} cy={0} r={23} color={c} />
          <VDoubleBond x={0} y1={-23} y2={-43} color={o} gap={3.8} />
          <text x={0} y={-47} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <polyline points="21.8,-7 42,-18 64,-7 86,-18 108,-7" fill="none" stroke={c} strokeWidth={2} />
          <VDoubleBond x={86} y1={-20} y2={-38} color={o} gap={3.4} />
          <text x={86} y={-41} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={o} className="chem-text">O</text>
        </g>
        <McqArrow x1={232} x2={352} y={76} top="NaOH" bottom="Δ (5,5-fusion)" colored={colored} topRole="nucleophile" />
        <text x={420} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Major ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q166-optA' || key === 'c2-u4-q166-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q166-optA' ? (
        <g transform="translate(66, 56)">
          <PentRing cx={0} cy={0} r={19} rotationDeg={90} color={c} strokeWidth={1.9} />
          <PentRing cx={31} cy={0} r={19} rotationDeg={-90} color={c} strokeWidth={1.9} />
          {/* Double bond at bridgehead C=C(COCH3) */}
          <line x1={12} y1={-11} x2={12} y2={11} stroke={n} strokeWidth={2} />
          <line x1={31} y1={-19} x2={46} y2={-28} stroke={o} strokeWidth={1.9} />
          <text x={54} y={-24} fontSize={11} fontWeight={700} fill={o} className="chem-text">COMe</text>
          <text x={18} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5,5-Fused enone</text>
        </g>
      ) : (
        <g transform="translate(64, 54)">
          <PentRing cx={0} cy={0} r={19} color={c} strokeWidth={1.9} />
          <line x1={16} y1={-8} x2={34} y2={-20} stroke={c} strokeWidth={1.9} />
          <text x={38} y={-16} fontSize={11} fontWeight={700} fill={o} className="chem-text">OH</text>
          <line x1={-16} y1={-8} x2={-30} y2={-18} stroke={o} strokeWidth={1.9} />
          <text x={-42} y={-15} textAnchor="end" fontSize={11} fontWeight={700} fill={o} className="chem-text">O</text>
          <text x={24} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">C2-enolate route</text>
        </g>
      )
    );
  }

  // ── Q167–Q181: Cross-Aldol, Stoichiometry, Three-Way & Cycle Puzzles ─────
  if (key === 'c2-u4-q167-prompt') return formulaPrompt('CH₃—CHO  +  HCHO', 'Molar ratio  1 : 1', 'NaOH', 'Δ');
  if (key === 'c2-u4-q168-prompt') return formulaPrompt('CH₃—CHO  +  2 HCHO', 'Molar ratio  1 : 2', 'NaOH', 'Δ');
  if (key === 'c2-u4-q169-prompt') return formulaPrompt('CH₃—CHO  +  3 HCHO', 'Molar ratio  1 : 3', 'NaOH', 'Δ');
  if (key === 'c2-u4-q170-prompt') return formulaPrompt('2 Ph—CHO  +  CH₃—CO—CH₃', 'Claisen–Schmidt (2 : 1)', 'NaOH', 'Δ');
  if (key === 'c2-u4-q171-prompt') return formulaPrompt('Ph—CHO  +  CH₃CH₂—CHO', 'Cross-Aldol', 'NaOH', 'Δ');
  if (key === 'c2-u4-q172-prompt') return formulaPrompt('Ph—CO—CH₃  +  HCHO', '1 : 1 Cross-Aldol', 'NaOH', 'Δ');
  if (key === 'c2-u4-q173-prompt') return formulaPrompt('Ph—CO—CH₃  +  CH₃—CHO', 'Ketone vs Aldehyde', 'NaOH', 'Δ');
  if (key === 'c2-u4-q174-prompt') return formulaPrompt('CH₃—NO₂  +  HCHO', 'Henry condensation (1 : 1)', 'NaOH', 'Δ');
  if (key === 'c2-u4-q175-prompt') return formulaPrompt('CH₃—NO₂  +  3 HCHO', 'Triple Henry (1 : 3)', 'NaOH', 'Δ');
  if (key === 'c2-u4-q176-prompt') return formulaPrompt('CH₃—C≡N  +  HCHO', 'Nitrile α-condensation', 'NaOH', 'Δ');

  if (key === 'c2-u4-q177-prompt') {
    return wrap(
      510,
      144,
      <>
        <text x={52} y={54} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Alkene P</text>
        <McqArrow x1={94} x2={208} y={48} top="(1) O₃" bottom="(2) Zn, H₂O" colored={colored} topRole="oxygen" />
        <text x={246} y={54} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c} className="chem-text">Q + R</text>
        <McqArrow x1={284} x2={382} y={48} top="NaOH, Δ" colored={colored} />
        <text x={446} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={n} className="chem-text">Mesityl oxide</text>
        <text x={255} y={108} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={c} className="chem-text">
          Q  +  Ba(OH)₂  →  Ph—CO—CH₂—C(OH)(Me)Ph
        </text>
      </>
    );
  }

  if (key === 'c2-u4-q178-prompt') {
    return wrap(
      470,
      138,
      <>
        <g transform="translate(106, 76)">
          {/* Cyclopropanol ring: vertices (-22, 16), (+22, 16), (0, -20) */}
          <polygon points="0,-20 22,16 -22,16" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <line x1={0} y1={-20} x2={0} y2={-40} stroke={o} strokeWidth={2} />
          <text x={0} y={-44} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">OH</text>
          <line x1={22} y1={16} x2={44} y2={24} stroke={c} strokeWidth={2} />
          <text x={50} y={28} fontSize={13} fontWeight={700} fill={o} className="chem-text">COCH₃</text>
        </g>
        <McqArrow x1={208} x2={334} y={70} top="NaOH" bottom="Δ (Ring-open)" colored={colored} topRole="nucleophile" />
        <text x={406} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Enone ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q178-optA' || key === 'c2-u4-q178-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q178-optA' ? (
        <g transform="translate(88, 60)">
          <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-22} y2={-40} color={o} gap={3.4} />
          <text x={0} y={-43} textAnchor="middle" fontSize={12} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={17} y1={-3} x2={11} y2={14} stroke={n} strokeWidth={1.9} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Cyclopent-2-en-1-one</text>
        </g>
      ) : (
        <g transform="translate(88, 60)">
          <SqRing cx={0} cy={0} side={32} color={c} strokeWidth={1.9} />
          <VDoubleBond x={-16} y1={-16} y2={-32} color={o} gap={3.2} />
          <text x={-16} y={-35} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={16} y1={-16} x2={30} y2={-24} stroke={c} strokeWidth={1.9} />
          <line x1={11} y1={-11} x2={11} y2={11} stroke={n} strokeWidth={1.8} />
          <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">4-ring isomer</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q179-prompt') return formulaPrompt('(CH₃)₂CH—CHO  +  HCHO', 'Only 1 α-H present', 'NaOH', 'Δ');
  if (key === 'c2-u4-q180-prompt') return formulaPrompt('CH₃CHO + HCHO + PhCHO', 'Three-way equimolar pot', 'NaOH', 'Δ');
  if (key === 'c2-u4-q181-prompt') return formulaPrompt('CH₃CHO + HCHO + Acetone', 'Aldehyde vs Ketone vs HCHO', 'NaOH', 'Δ');

  // ── Q182: 3-Hydroxycycloheptanone -> Acetylcyclopentene ───────────────────
  if (key === 'c2-u4-q182-prompt') {
    const p = polyPts(0, 0, 25, 7, -90);
    const poly = p.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
    return wrap(
      480,
      146,
      <>
        <g transform="translate(108, 78)">
          <polygon points={poly} fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={p[0].x} y1={p[0].y} y2={p[0].y - 20} color={o} gap={3.8} />
          <text x={p[0].x} y={p[0].y - 23} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* OH at p[2] (C3) */}
          <line x1={p[2].x} y1={p[2].y} x2={p[2].x + 18} y2={p[2].y + 8} stroke={o} strokeWidth={2} />
          <text x={p[2].x + 22} y={p[2].y + 12} fontSize={12.5} fontWeight={700} fill={o} className="chem-text">OH</text>
        </g>
        <McqArrow x1={194} x2={342} y={76} top="NaOH, Δ" bottom="(Retro → Re-close)" colored={colored} topRole="nucleophile" />
        <text x={414} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Product ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q182-optA' || key === 'c2-u4-q182-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q182-optA' ? (
        <g transform="translate(82, 58)">
          <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
          <line x1={0} y1={-22} x2={16} y2={-34} stroke={o} strokeWidth={1.9} />
          <text x={32} y={-32} fontSize={11.5} fontWeight={700} fill={o} className="chem-text">COCH₃</text>
          <line x1={2} y1={-17} x2={17} y2={-6} stroke={n} strokeWidth={1.9} />
          <text x={6} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5-ring methyl ketone</text>
        </g>
      ) : (
        <g transform="translate(88, 58)">
          {(() => {
            const p = polyPts(0, 0, 22, 7, -90);
            const poly = p.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
            return (
              <>
                <polygon points={poly} fill="none" stroke={c} strokeWidth={1.9} />
                <VDoubleBond x={p[0].x} y1={p[0].y} y2={p[0].y - 17} color={o} gap={3.2} />
                <text x={p[0].x} y={p[0].y - 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={o} className="chem-text">O</text>
                <line x1={p[1].x - 3} y1={p[1].y + 2} x2={p[2].x - 4} y2={p[2].y - 1} stroke={n} strokeWidth={1.8} />
                <text x={0} y={36} textAnchor="middle" fontSize={10} fill={m} className="chem-text">Direct 7-ring</text>
              </>
            );
          })()}
        </g>
      )
    );
  }

  // ── Q183: Cyclodecane-1,6-dione -> 5,7-Fused Bicyclic Enone ───────────────
  if (key === 'c2-u4-q183-prompt') {
    const p = polyPts(0, 0, 30, 10, -90);
    const poly = p.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
    return wrap(
      480,
      154,
      <>
        <g transform="translate(108, 78)">
          <polygon points={poly} fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={p[0].x} y1={p[0].y} y2={p[0].y - 20} color={o} gap={3.8} />
          <text x={p[0].x} y={p[0].y - 23} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">O</text>
          <VDoubleBond x={p[5].x} y1={p[5].y} y2={p[5].y + 20} color={o} gap={3.8} />
          <text x={p[5].x} y={p[5].y + 33} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">O</text>
        </g>
        <McqArrow x1={188} x2={336} y={76} top="NaOH, Δ" bottom="(Transannular)" colored={colored} topRole="nucleophile" />
        <text x={412} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Bicyclic ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q183-optA' || key === 'c2-u4-q183-optB') {
    return optWrap(
      176,
      106,
      key === 'c2-u4-q183-optA' ? (
        <g transform="translate(76, 56)">
          {/* 5-ring on left + 7-ring on right sharing vertical edge (-4,-12)..(-4,+12) */}
          <PentRing cx={-16} cy={0} r={19} rotationDeg={90} color={c} strokeWidth={1.9} />
          {(() => {
            const hp = polyPts(18, 0, 23, 7, -90);
            const str = hp.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
            return <polygon points={str} fill="none" stroke={c} strokeWidth={1.9} />;
          })()}
          <line x1={3} y1={-12} x2={3} y2={12} stroke={n} strokeWidth={2.1} />
          <text x={32} y={-24} fontSize={11} fontWeight={700} fill={o} className="chem-text">=O</text>
          <text x={12} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">5,7-Fused enone</text>
        </g>
      ) : (
        <g transform="translate(68, 56)">
          <HexRing cx={0} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
          <HexRing cx={34.6} cy={0} r={20} aromatic={false} color={c} strokeWidth={1.9} />
          <line x1={17.3} y1={-10} x2={17.3} y2={10} stroke={n} strokeWidth={2} />
          <text x={0} y={-26} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={o} className="chem-text">=O</text>
          <text x={18} y={38} textAnchor="middle" fontSize={10} fill={m} className="chem-text">6,6-Fused decalone</text>
        </g>
      )
    );
  }

  // ── Q184–Q212: Haloform, β-Diketones, Esters/Acids, Alcohols & Stoich ────
  if (key === 'c2-u4-q184-prompt') return formulaPrompt('CH₃—CO—CH₃', 'Acetone', 'Br₂ / NaOH', undefined, 'Products ?');
  if (key === 'c2-u4-q185-prompt') return formulaPrompt('CH₃—CO—CH₂CH₃', 'Butan-2-one', 'NaOI', 'I₂ / NaOH', 'Products ?');
  if (key === 'c2-u4-q186-prompt') return formulaPrompt('CH₃—CHO', 'Acetaldehyde', 'NaOI', 'I₂ / NaOH', 'Products ?');
  if (key === 'c2-u4-q187-prompt') return formulaPrompt('CH₃CH₂—CHO', 'Propanal', 'NaOI', 'I₂ / NaOH', 'Observation ?');
  if (key === 'c2-u4-q188-prompt') {
    return wrap(
      490,
      140,
      <>
        <g transform="translate(88, 76)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <polyline points="21,-12 44,-24 66,-12" fill="none" stroke={c} strokeWidth={2} />
          <VDoubleBond x={44} y1={-25} y2={-44} color={o} gap={3.8} />
          <text x={44} y={-48} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <text x={70} y={-7} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={216} x2={342} y={72} top="NaOI" bottom="I₂ / NaOH" colored={colored} topRole="nucleophile" />
        <text x={418} y={78} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Products ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q189-prompt') return formulaPrompt('CH₃—CO—CH₂Cl', 'Chloroacetone', 'NaOCl', 'Cl₂ / NaOH', 'Salt + Haloform ?');
  if (key === 'c2-u4-q190-prompt') return formulaPrompt('CH₃—CO—CCl₃', '1,1,1-Trichloroacetone', 'CaOCl₂ / H₂O', 'Bleaching powder', 'Salt + Haloform ?');
  if (key === 'c2-u4-q191-prompt') return formulaPrompt('CH₃—CO—CH₂—CO—CH₃', 'Pentane-2,4-dione (1 mol)', 'Excess I₂ / NaOH', undefined, 'Moles CHI₃ ?');
  if (key === 'c2-u4-q192-prompt') return formulaPrompt('Et—CO—CH₂*—CO—Et', 'Heptane-3,5-dione (0 MeCO)', 'Excess I₂ / NaOH', undefined, 'Outcome ?');

  // Q193: Cyclohexane-1,3-dione (Prompt + Opts)
  if (key === 'c2-u4-q193-prompt') {
    return wrap(
      470,
      148,
      <>
        <g transform="translate(110, 78)">
          <HexRing cx={0} cy={0} r={25} aromatic={false} color={c} />
          {/* C1=O top, C3=O lower-right (21.65, +12.5) */}
          <VDoubleBond x={0} y1={-25} y2={-46} color={o} gap={3.8} />
          <text x={0} y={-50} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={21.6} y1={12.5} x2={38} y2={20} stroke={o} strokeWidth={2.2} />
          <line x1={19.5} y1={16} x2={36} y2={23.5} stroke={o} strokeWidth={2.2} />
          <text x={42} y={26} fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
        </g>
        <McqArrow x1={198} x2={336} y={76} top="Excess I₂" bottom="NaOH" colored={colored} topRole="nucleophile" />
        <text x={406} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Products ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q193-optA' || key === 'c2-u4-q193-optB') {
    return optWrap(
      176,
      90,
      key === 'c2-u4-q193-optA' ? (
        <g transform="translate(88, 44)">
          <text x={0} y={-4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">NaOOC—(CH₂)₃—COONa</text>
          <text x={0} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={h} className="chem-text">+ CHI₃↓ (C2 exits)</text>
        </g>
      ) : (
        <g transform="translate(88, 44)">
          <HexRing cx={0} cy={-4} r={16} aromatic={false} color={c} strokeWidth={1.8} />
          <text x={0} y={28} textAnchor="middle" fontSize={10.5} fill={m} className="chem-text">Intact ring (no reaction)</text>
        </g>
      )
    );
  }

  // Q194: Dimedone (Prompt + Opts)
  if (key === 'c2-u4-q194-prompt') {
    return wrap(
      470,
      152,
      <>
        <g transform="translate(110, 78)">
          <HexRing cx={0} cy={0} r={25} aromatic={false} color={c} />
          <VDoubleBond x={0} y1={-25} y2={-46} color={o} gap={3.8} />
          <text x={0} y={-50} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          <line x1={21.6} y1={12.5} x2={38} y2={20} stroke={o} strokeWidth={2.2} />
          <line x1={19.5} y1={16} x2={36} y2={23.5} stroke={o} strokeWidth={2.2} />
          <text x={42} y={26} fontSize={13.5} fontWeight={700} fill={o} className="chem-text">O</text>
          {/* C5 gem-dimethyl at lower-left (-21.6, +12.5) */}
          <line x1={-21.6} y1={12.5} x2={-40} y2={6} stroke={c} strokeWidth={2} />
          <line x1={-21.6} y1={12.5} x2={-38} y2={26} stroke={c} strokeWidth={2} />
          <text x={-52} y={24} fontSize={11} fill={m} className="chem-text">Me₂</text>
        </g>
        <McqArrow x1={198} x2={336} y={76} top="Excess I₂" bottom="NaOH" colored={colored} topRole="nucleophile" />
        <text x={406} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Products ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q194-optA' || key === 'c2-u4-q194-optB') {
    return optWrap(
      180,
      90,
      key === 'c2-u4-q194-optA' ? (
        <g transform="translate(90, 44)">
          <text x={0} y={-4} textAnchor="middle" fontSize={11} fontWeight={700} fill={c} className="chem-text">NaO₂CCH₂C(Me)₂CH₂CO₂Na</text>
          <text x={0} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={h} className="chem-text">+ CHI₃↓ (C2 exits)</text>
        </g>
      ) : (
        <g transform="translate(90, 44)">
          <HexRing cx={0} cy={-4} r={16} aromatic={false} color={c} strokeWidth={1.8} />
          <text x={0} y={28} textAnchor="middle" fontSize={10.5} fill={m} className="chem-text">No reaction (quaternary C5)</text>
        </g>
      )
    );
  }

  if (key === 'c2-u4-q195-prompt') return formulaPrompt('CH₃—CO—C(CH₃)₂—CO—CH₃', 'C3 has zero α-H', 'Excess I₂ / NaOH', undefined, 'Products ?');
  if (key === 'c2-u4-q196-prompt') return formulaPrompt('Ph—CO—CH₂—COOEt', 'β-Keto ester', 'NaOCl', 'Cl₂ / NaOH', 'Haloform ?');
  if (key === 'c2-u4-q197-prompt') return formulaPrompt('CH₃—CO—OEt', 'Ethyl acetate', 'NaOCl', 'Cl₂ / NaOH', 'Haloform ?');
  if (key === 'c2-u4-q198-prompt') return formulaPrompt('CH₃—CO—Cl', 'Acetyl chloride', 'aq. NaOCl', 'OH⁻ / H₂O', 'Observation ?');
  if (key === 'c2-u4-q199-prompt') return formulaPrompt('CH₃—COOH', 'Acetic acid', 'NaOCl', 'Excess NaOH', 'Haloform ?');
  if (key === 'c2-u4-q200-prompt') return formulaPrompt('(CH₃—CO)₃CH', 'Triacetylmethane (1 mol)', 'Excess NaOCl', undefined, 'Moles CHCl₃ ?');
  if (key === 'c2-u4-q201-prompt') return formulaPrompt('aq. NaCl  +  CH₃CH₂OH', 'Ethanolic brine', 'Electrolysis', 'e⁻ (Anode + Cathode)', 'Products ?');
  if (key === 'c2-u4-q202-prompt') return formulaPrompt('CH₃CH₂—CO—CH₂CH₃', 'Pentan-3-one', 'NaOCl', undefined, 'Haloform ?');
  if (key === 'c2-u4-q203-prompt') return formulaPrompt('CH₃—CO—COOH', 'Pyruvic acid', 'Excess NaOCl', undefined, 'Salt + CHCl₃ ?');
  if (key === 'c2-u4-q204-prompt') return formulaPrompt('CH₃—CH(OH)—CH₃', 'Propan-2-ol', 'NaOI', 'I₂ / NaOH', 'Products ?');
  if (key === 'c2-u4-q205-prompt') return formulaPrompt('CH₃—CH₂—OH', 'Ethanol (1° alcohol)', 'NaOI', 'I₂ / NaOH', 'Products ?');
  if (key === 'c2-u4-q206-prompt') return formulaPrompt('CH₃—CH(OH)—CH₂CH₃', 'Butan-2-ol', 'NaOI', 'I₂ / NaOH', 'Products ?');
  if (key === 'c2-u4-q207-prompt') {
    return wrap(
      490,
      138,
      <>
        <g transform="translate(88, 76)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <polyline points="21,-12 44,-24 66,-12" fill="none" stroke={c} strokeWidth={2} />
          <line x1={44} y1={-24} x2={44} y2={-42} stroke={o} strokeWidth={2} />
          <text x={44} y={-46} textAnchor="middle" fontSize={13} fontWeight={700} fill={o} className="chem-text">OH</text>
          <text x={70} y={-7} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CH₃</text>
        </g>
        <McqArrow x1={216} x2={342} y={72} top="NaOI" bottom="I₂ / NaOH" colored={colored} topRole="nucleophile" />
        <text x={418} y={78} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Products ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q208-prompt') return formulaPrompt('CH₃—CH(OH)—CH₂—CH(OH)—CH₃', 'Pentane-2,4-diol (1 mol)', 'Excess NaOI', undefined, 'Products ?');
  if (key === 'c2-u4-q209-prompt') return formulaPrompt('(CH₃)₃C—CH(OH)—CH₃', 'Pinacolyl alcohol', 'NaOI', 'I₂ / NaOH', 'Products ?');

  if (key === 'c2-u4-q210-prompt') {
    return wrap(
      560,
      152,
      <>
        <text x={280} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">
          CaC₂ (12.8 g) → C₂H₂ → C₆H₆ → PhCOCH₃ → PhCO₂Na → PhCONH₂
        </text>
        <McqArrow x1={236} x2={324} y={74} top="(6)→(10)" bottom="70% & 80%" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={280} y={118} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ng} className="chem-text">
          PhNH₂ → PhN₂⁺ (70%) → PhCN → PhCOCH₃ → PhCO₂Na (80%) → P (x g ?)
        </text>
      </>
    );
  }
  if (key === 'c2-u4-q211-prompt') {
    return wrap(
      490,
      138,
      <>
        <g transform="translate(116, 62)">
          <text x={0} y={0} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c} className="chem-text">1 mol CH₃COCH₃ + n mol Br₂</text>
          <text x={0} y={22} textAnchor="middle" fontSize={12} fill={m} className="chem-text">Cases: (i) 3 mol, (ii) 2 mol, (iii) 1 mol</text>
        </g>
        <McqArrow x1={236} x2={340} y={60} top="Excess" bottom="NaOH" colored={colored} topRole="nucleophile" />
        <text x={414} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={m} className="chem-text">Moles CHBr₃ ?</text>
      </>
    );
  }
  if (key === 'c2-u4-q212-prompt') return formulaPrompt('CH₃—CH(OH)—COOH', 'Lactic acid', 'NaOI', 'I₂ / NaOH', 'Products ?');

  if (key.startsWith('c2-u4-q') && key.endsWith('-sol')) {
    const solSummaries: Record<string, [string, string, string]> = {
      'c2-u4-q144-sol': ['2 CH₃COCH₃', 'Ba(OH)₂, Δ', 'Me₂C=CHCOMe'],
      'c2-u4-q145-sol': ['2 CH₃CH₂CHO', 'NaOH, Δ', 'EtCH=C(Me)CHO'],
      'c2-u4-q146-sol': ['2 PhCH₂CHO', 'NaOH, Δ', 'PhCH₂CH=C(Ph)CHO'],
      'c2-u4-q147-sol': ['2 PhCOCH₃', 'NaOH, Δ', 'PhCOCH=C(Me)Ph'],
      'c2-u4-q148-sol': ['2 MeCOEt', 'K₂CO₃, Δ', 'EtCOCH=C(Me)Et'],
      'c2-u4-q149-sol': ['2 PrCHO', 'NaOH, Δ', 'PrCH=C(Et)CHO'],
      'c2-u4-q150-sol': ['2 Cyclohexanone', 'NaOH, Δ', 'C2=C1′ Enone'],
      'c2-u4-q151-sol': ['2 2-Indanone', 'NaOH, Δ', 'C1=C2′ Enone'],
      'c2-u4-q152-sol': ['2 1-Indanone', 'NaOH, Δ', 'C2=C1′ Enone'],
      'c2-u4-q153-sol': ['2 2-Me-cyclopentanone', 'NaOH, Δ', 'C5=C1′ (C5 wins)'],
      'c2-u4-q154-sol': ['2 MeCH=CHCHO', 'NaOH, Δ', 'Me(CH=CH)₃CHO'],
      'c2-u4-q155-sol': ['Diacetone alcohol', 'Retro-Aldol', '2 Me₂C=O'],
      'c2-u4-q156-sol': ['β-OH Ph-Ketone', 'Retro-Aldol', 'PhCOMe + Me₂CO'],
      'c2-u4-q157-sol': ['3-OH-3-Me-c-hexanone', 'Retro-Aldol', 'Heptane-2,6-dione'],
      'c2-u4-q158-sol': ['Crotonaldehyde', 'H₂O, Retro-Aldol', '2 CH₃CHO'],
      'c2-u4-q159-sol': ['Ph₂-β-OH-butanal', 'Retro-Aldol', '2 PhCH₂CHO'],
      'c2-u4-q160-sol': ['4-Oxopentanal', 'NaOH → H₂SO₄, Δ', 'Cyclopent-2-en-1-one'],
      'c2-u4-q161-sol': ['Heptane-2,6-dione', 'NaOH, Δ (6-ring)', '3-Me-cyclohex-2-enone'],
      'c2-u4-q162-sol': ['Octane-2,7-dione', 'NaOH, Δ (5 vs 7)', '2-Me-cyclopentenyl COMe'],
      'c2-u4-q163-sol': ['1-Me-cyclopentene', 'O₃/Zn → NaOH, Δ', 'Cyclohex-2-en-1-one'],
      'c2-u4-q164-sol': ['1,2-Dihydronaphthalene', 'O₃/Zn → NaOH, Δ', '1H-Indene-2-CHO'],
      'c2-u4-q165-sol': ['2-(3-Oxobutyl)c-hexanone', 'NaOH, Δ (6,6-ring)', 'Fused Octalone Enone'],
      'c2-u4-q166-sol': ['2-(3-Oxobutyl)c-pentanone', 'NaOH, Δ (5,5-ring)', '5,5-Enone (exo-COMe)'],
      'c2-u4-q167-sol': ['CH₃CHO + HCHO (1:1)', 'NaOH, Δ', 'CH₂=CH—CHO'],
      'c2-u4-q168-sol': ['CH₃CHO + 2 HCHO', 'NaOH, Δ', 'CH₂=C(CH₂OH)CHO'],
      'c2-u4-q169-sol': ['CH₃CHO + 3 HCHO', 'NaOH (0 α-H)', '(HOCH₂)₃C—CHO'],
      'c2-u4-q170-sol': ['2 PhCHO + Acetone', 'NaOH, Δ', 'PhCH=CHCOCH=CHPh'],
      'c2-u4-q171-sol': ['PhCHO + EtCHO', 'NaOH, Δ', 'PhCH=C(Me)CHO'],
      'c2-u4-q172-sol': ['PhCOCH₃ + HCHO', 'NaOH, Δ', 'PhCO—CH=CH₂'],
      'c2-u4-q173-sol': ['PhCOCH₃ + CH₃CHO', 'NaOH, Δ', 'PhCO—CH=CH—Me'],
      'c2-u4-q174-sol': ['CH₃NO₂ + HCHO (1:1)', 'NaOH, Δ', 'CH₂=CH—NO₂'],
      'c2-u4-q175-sol': ['CH₃NO₂ + 3 HCHO', 'NaOH (0 α-H)', '(HOCH₂)₃C—NO₂'],
      'c2-u4-q176-sol': ['CH₃CN + HCHO', 'NaOH, Δ', 'CH₂=CH—CN'],
      'c2-u4-q177-sol': ['Ozonolysis → Aldol', 'Reverse O₃', 'Ph(Me)C=C(Me)₂ (P)'],
      'c2-u4-q178-sol': ['2-Ac-cyclopropanol', 'NaOH, Δ (Open→5)', 'Cyclopent-2-en-1-one'],
      'c2-u4-q179-sol': ['Me₂CHCHO + HCHO', 'NaOH, Δ (0 α-H)', 'HOCH₂CMe₂CHO'],
      'c2-u4-q180-sol': ['CH₃CHO+HCHO+PhCHO', 'NaOH, Δ', 'CH₂=CH—CHO'],
      'c2-u4-q181-sol': ['CH₃CHO+HCHO+Me₂CO', 'NaOH, Δ', 'CH₂=CH—CHO'],
      'c2-u4-q182-sol': ['3-OH-c-heptanone', 'Retro → 5-ring', '1-Ac-cyclopentene'],
      'c2-u4-q183-sol': ['Cyclodecane-1,6-dione', 'NaOH, Δ', '5,7-Fused Enone'],
      'c2-u4-q184-sol': ['CH₃COCH₃', 'Br₂ / NaOH', 'MeCOONa + CHBr₃'],
      'c2-u4-q185-sol': ['CH₃CH₂COCH₃', 'I₂ / NaOH', 'EtCOONa + CHI₃↓'],
      'c2-u4-q186-sol': ['CH₃CHO', 'I₂ / NaOH', 'HCOONa + CHI₃↓'],
      'c2-u4-q187-sol': ['CH₃CH₂CHO', 'I₂ / NaOH', 'No CHI₃ (Neg.)'],
      'c2-u4-q188-sol': ['PhCOCH₃', 'I₂ / NaOH', 'PhCOONa + CHI₃↓'],
      'c2-u4-q189-sol': ['MeCO—CH₂Cl', 'NaOCl (−I wins)', 'MeCOONa + CHCl₃'],
      'c2-u4-q190-sol': ['MeCO—CCl₃', 'CaOCl₂ / H₂O', '(AcO)₂Ca + CHCl₃'],
      'c2-u4-q191-sol': ['Pentane-2,4-dione', 'I₂ / NaOH', '2 MeCOONa + CHI₃↓'],
      'c2-u4-q192-sol': ['Heptane-3,5-dione', 'I₂ / NaOH', '2 EtCOONa + *CHI₃↓'],
      'c2-u4-q193-sol': ['Cyclohexane-1,3-dione', 'I₂ / NaOH', 'Glutarate + CHI₃↓'],
      'c2-u4-q194-sol': ['Dimedone', 'I₂ / NaOH', 'Me₂-Glutarate + CHI₃↓'],
      'c2-u4-q195-sol': ['3,3-Me₂-2,4-dione', 'I₂ / NaOH', 'Me₂-Malonate + 2 CHI₃'],
      'c2-u4-q196-sol': ['PhCOCH₂COOEt', 'NaOCl', 'No CHCl₃ (Ester fails)'],
      'c2-u4-q197-sol': ['CH₃COOEt', 'NaOCl', 'MeCOONa (No CHCl₃)'],
      'c2-u4-q198-sol': ['CH₃COCl', 'NaOCl (aq)', 'MeCOONa (No CHCl₃)'],
      'c2-u4-q199-sol': ['CH₃COOH', 'NaOCl', 'MeCOONa (No CHCl₃)'],
      'c2-u4-q200-sol': ['(CH₃CO)₃CH', 'NaOCl', '3 MeCOONa + 1 CHCl₃'],
      'c2-u4-q201-sol': ['EtOH + aq NaCl', 'Electrolysis', 'HCOONa + CHCl₃'],
      'c2-u4-q202-sol': ['Et—CO—Et', 'NaOCl', 'No CHCl₃ (Neg.)'],
      'c2-u4-q203-sol': ['CH₃COCOOH', 'NaOCl', '(COONa)₂ + CHCl₃'],
      'c2-u4-q204-sol': ['MeCH(OH)Me', 'I₂ / NaOH', 'MeCOONa + CHI₃↓'],
      'c2-u4-q205-sol': ['CH₃CH₂OH', 'I₂ / NaOH', 'HCOONa + CHI₃↓'],
      'c2-u4-q206-sol': ['EtCH(OH)Me', 'I₂ / NaOH', 'EtCOONa + CHI₃↓'],
      'c2-u4-q207-sol': ['PhCH(OH)Me', 'I₂ / NaOH', 'PhCOONa + CHI₃↓'],
      'c2-u4-q208-sol': ['Pentane-2,4-diol', 'Excess NaOI', '2 MeCOONa + 1 CHI₃↓'],
      'c2-u4-q209-sol': ['t-BuCH(OH)Me', 'I₂ / NaOH', 't-BuCOONa + CHI₃↓'],
      'c2-u4-q210-sol': ['12.8 g CaC₂ (11 steps)', '70% × 80% chain', '2.912 g Benzene (P)'],
      'c2-u4-q211-sol': ['1 Me₂CO + 3/2/1 Br₂', 'Excess NaOH', '1, 2/3, 1/3 mol CHBr₃'],
      'c2-u4-q212-sol': ['MeCH(OH)COOH', 'I₂ / NaOH', '(COONa)₂ + CHI₃↓'],
    };
    const row = solSummaries[key];
    if (row) {
      return wrap(
        520,
        96,
        <>
          <text x={94} y={53} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">{row[0]}</text>
          <McqArrow x1={182} x2={314} y={48} top={row[1]} colored={colored} fontSize={11.5} />
          <text x={414} y={53} textAnchor="middle" fontSize={12} fontWeight={700} fill={ng} className="chem-text">{row[2]}</text>
        </>
      );
    }
  }

  return null;
}
