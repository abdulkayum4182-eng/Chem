import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  PentRing,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';

/**
 * Chapter 2 · Unit 2 Prompt & Fallback SVGs: Nucleophilic Addition Foundations
 * (Rate Orders (a)–(g) + Q69–Q118 = 57 problems).
 * Strict pre-submit discipline: clean monochrome/neutral ink when colored = false,
 * zero spoilers, accurate hexagons, phthalic anhydrides, Haworth/Fischer sugars, and skeletal frameworks.
 */

export function renderVisualC2Unit2(
  key: string,
  colored: boolean
): React.ReactElement | null {
  if (!key.startsWith('c2-u2-')) return null;
  const ink = getMcqInk(colored);
  const c = ink.carbon;

  const wrap = (w: number, h: number, body: React.ReactNode) => (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="block w-full h-auto mx-auto select-none"
      style={{ maxWidth: w }}
    >
      <McqSurfaceBg width={w} height={h} />
      {body}
    </svg>
  );

  // Rate (a): R-CHO (P) vs R2C=O (Q)
  if (key === 'c2-u2-r1-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(132, 74)">
          <line x1={-36} y1={14} x2={-8} y2={0} stroke={c} strokeWidth={2} />
          <line x1={-8} y1={0} x2={20} y2={14} stroke={c} strokeWidth={2} />
          <VDoubleBond x={-8} y1={0} y2={-26} color={c} />
          <text x={-8} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
          <text x={-40} y={18} textAnchor="end" fontSize={13.5} fill={c} className="chem-text">R</text>
          <text x={24} y={18} fontSize={13.5} fill={c} className="chem-text">H</text>
          <circle cx={-8} cy={40} r={11} fill="none" stroke={c} strokeWidth={1.6} />
          <text x={-8} y={44.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">P</text>
        </g>
        <text x={228} y={78} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">vs</text>
        <g transform="translate(324, 74)">
          <line x1={-36} y1={14} x2={-8} y2={0} stroke={c} strokeWidth={2} />
          <line x1={-8} y1={0} x2={20} y2={14} stroke={c} strokeWidth={2} />
          <VDoubleBond x={-8} y1={0} y2={-26} color={c} />
          <text x={-8} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
          <text x={-40} y={18} textAnchor="end" fontSize={13.5} fill={c} className="chem-text">R</text>
          <text x={24} y={18} fontSize={13.5} fill={c} className="chem-text">R</text>
          <circle cx={-8} cy={40} r={11} fill="none" stroke={c} strokeWidth={1.6} />
          <text x={-8} y={44.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">Q</text>
        </g>
      </>
    );
  }

  // Rate (b): 6 carbonyl / acyl derivatives P..U
  if (key === 'c2-u2-r2-prompt') {
    const items = [
      { label: 'P', top: 'R₂C=O', sub: 'Ketone', x: 46 },
      { label: 'Q', top: 'R—COOR', sub: 'Ester', x: 118 },
      { label: 'R', top: 'R—CHO', sub: 'Aldehyde', x: 192 },
      { label: 'S', top: 'R—CONH₂', sub: 'Amide', x: 268 },
      { label: 'T', top: '(RCO)₂O', sub: 'Anhydride', x: 344 },
      { label: 'U', top: 'R—COCl', sub: 'Acyl Cl', x: 416 },
    ];
    return wrap(
      460,
      138,
      <>
        <text x={230} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.muted} className="chem-text">
          Compare nucleophilic addition rate (P through U)
        </text>
        {items.map((it) => (
          <g key={it.label} transform={`translate(${it.x}, 72)`}>
            <text x={0} y={0} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">{it.top}</text>
            <text x={0} y={18} textAnchor="middle" fontSize={10.5} fill={ink.muted} className="chem-text">{it.sub}</text>
            <circle cx={0} cy={38} r={11} fill="none" stroke={c} strokeWidth={1.6} />
            <text x={0} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">{it.label}</text>
          </g>
        ))}
      </>
    );
  }

  // Rate (c): PhCHO (P), p-MeO-PhCHO (Q), p-NO2-PhCHO (R), p-Me-PhCHO (S)
  if (key === 'c2-u2-r3-prompt') {
    const rings = [
      { id: 'P', para: '', x: 64 },
      { id: 'Q', para: 'OMe', x: 174 },
      { id: 'R', para: 'NO₂', x: 284 },
      { id: 'S', para: 'CH₃', x: 394 },
    ];
    return wrap(
      460,
      166,
      <>
        {rings.map((rg) => (
          <g key={rg.id} transform={`translate(${rg.x}, 82)`}>
            <HexRing cx={0} cy={0} r={24} color={c} />
            <circle cx={0} cy={0} r={13} fill="none" stroke={c} strokeWidth={1.5} />
            <line x1={0} y1={-24} x2={0} y2={-40} stroke={c} strokeWidth={1.9} />
            <text x={0} y={-44} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CHO</text>
            {rg.para && (
              <>
                <line x1={0} y1={24} x2={0} y2={38} stroke={c} strokeWidth={1.9} />
                <text x={0} y={51} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">{rg.para}</text>
              </>
            )}
            <circle cx={0} cy={67} r={10.5} fill="none" stroke={c} strokeWidth={1.5} />
            <text x={0} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">{rg.id}</text>
          </g>
        ))}
      </>
    );
  }

  // Rate (d): PhCHO (P), p-Me-PhCHO (Q), PhCOCH3 (R), p-NO2-PhCOCH3 (S)
  if (key === 'c2-u2-r4-prompt') {
    const items = [
      { id: 'P', ket: false, para: '', x: 64 },
      { id: 'Q', ket: false, para: 'CH₃', x: 174 },
      { id: 'R', ket: true, para: '', x: 284 },
      { id: 'S', ket: true, para: 'NO₂', x: 394 },
    ];
    return wrap(
      460,
      166,
      <>
        {items.map((it) => (
          <g key={it.id} transform={`translate(${it.x}, 82)`}>
            <HexRing cx={0} cy={0} r={24} color={c} />
            <circle cx={0} cy={0} r={13} fill="none" stroke={c} strokeWidth={1.5} />
            {it.ket ? (
              <>
                <line x1={0} y1={-24} x2={0} y2={-40} stroke={c} strokeWidth={1.9} />
                <line x1={-2} y1={-40} x2={-11} y2={-52} stroke={c} strokeWidth={1.6} />
                <line x1={2} y1={-39} x2={-7} y2={-51} stroke={c} strokeWidth={1.6} />
                <text x={-14} y={-54} textAnchor="middle" fontSize={12} fill={c} className="chem-text">O</text>
                <line x1={0} y1={-40} x2={16} y2={-49} stroke={c} strokeWidth={1.9} />
                <text x={20} y={-46} fontSize={11.5} fill={c} className="chem-text">CH₃</text>
              </>
            ) : (
              <>
                <line x1={0} y1={-24} x2={0} y2={-40} stroke={c} strokeWidth={1.9} />
                <text x={0} y={-44} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CHO</text>
              </>
            )}
            {it.para && (
              <>
                <line x1={0} y1={24} x2={0} y2={38} stroke={c} strokeWidth={1.9} />
                <text x={0} y={51} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">{it.para}</text>
              </>
            )}
            <circle cx={0} cy={67} r={10.5} fill="none" stroke={c} strokeWidth={1.5} />
            <text x={0} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">{it.id}</text>
          </g>
        ))}
      </>
    );
  }

  // Rate (e): 5-nitrophthalic anhydride (P, Q) vs 5-methylphthalic anhydride (R, S)
  if (key === 'c2-u2-r5-prompt') {
    const drawAnhydride = (gx: number, sub: string, topLbl: string, botLbl: string) => (
      <g transform={`translate(${gx}, 82)`}>
        <HexRing cx={0} cy={0} r={26} color={c} />
        <circle cx={0} cy={0} r={14} fill="none" stroke={c} strokeWidth={1.5} />
        {/* fused anhydride 5-ring on right (top vertex (22.5,-13), bot (22.5,13)) */}
        <line x1={22.5} y1={-13} x2={46} y2={-22} stroke={c} strokeWidth={2} />
        <line x1={22.5} y1={13} x2={46} y2={22} stroke={c} strokeWidth={2} />
        <line x1={46} y1={-22} x2={60} y2={-6} stroke={c} strokeWidth={2} />
        <line x1={46} y1={22} x2={60} y2={6} stroke={c} strokeWidth={2} />
        <text x={63} y={4} textAnchor="middle" fontSize={13} fontWeight={700} fill={c} className="chem-text">O</text>
        {/* Top carbonyl */}
        <VDoubleBond x={46} y1={-22} y2={-44} color={c} />
        <text x={46} y={-48} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">O</text>
        <circle cx={68} cy={-30} r={10} fill="none" stroke={c} strokeWidth={1.5} />
        <text x={68} y={-26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">{topLbl}</text>
        {/* Bottom carbonyl */}
        <VDoubleBond x={46} y1={22} y2={44} color={c} />
        <text x={46} y={56} textAnchor="middle" fontSize={12.5} fill={c} className="chem-text">O</text>
        <circle cx={68} cy={30} r={10} fill="none" stroke={c} strokeWidth={1.5} />
        <text x={68} y={34} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">{botLbl}</text>
        {/* Substituent on C5 (bot-left vertex -22.5, 13 -> para to top C=O!) */}
        <line x1={-22.5} y1={13} x2={-40} y2={22} stroke={c} strokeWidth={2} />
        <text x={-43} y={27} textAnchor="end" fontSize={12.5} fontWeight={600} fill={c} className="chem-text">{sub}</text>
      </g>
    );
    return wrap(
      460,
      166,
      <>
        {drawAnhydride(112, 'O₂N', 'P', 'Q')}
        {drawAnhydride(322, 'H₃C', 'R', 'S')}
      </>
    );
  }

  // Rate (f): Ethanal, Propanal, Propanone, Butanone
  if (key === 'c2-u2-r6-prompt') {
    const specs = [
      { name: 'Ethanal', f: 'CH₃—CHO', x: 64 },
      { name: 'Propanal', f: 'CH₃CH₂—CHO', x: 174 },
      { name: 'Propanone', f: 'CH₃COCH₃', x: 286 },
      { name: 'Butanone', f: 'CH₃COEt', x: 396 },
    ];
    return wrap(
      460,
      128,
      <>
        <text x={230} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.muted} className="chem-text">
          Rank aliphatic nucleophilic addition rates
        </text>
        {specs.map((s) => (
          <g key={s.name} transform={`translate(${s.x}, 72)`}>
            <text x={0} y={0} textAnchor="middle" fontSize={13} fontWeight={700} fill={c} className="chem-text">{s.name}</text>
            <text x={0} y={22} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">{s.f}</text>
          </g>
        ))}
      </>
    );
  }

  // Rate (g): Benzaldehyde (P), p-Tolualdehyde (Q), p-Nitrobenzaldehyde (R), Acetophenone (S)
  if (key === 'c2-u2-r7-prompt') {
    const cards = [
      { id: 'P', name: 'Benzaldehyde', sub: 'Ph—CHO', x: 64 },
      { id: 'Q', name: 'p-Tolualdehyde', sub: 'p-Me-PhCHO', x: 174 },
      { id: 'R', name: 'p-NO₂-PhCHO', sub: 'p-O₂N-PhCHO', x: 284 },
      { id: 'S', name: 'Acetophenone', sub: 'Ph—COCH₃', x: 394 },
    ];
    return wrap(
      460,
      134,
      <>
        <text x={230} y={28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.muted} className="chem-text">
          Rank aromatic carbonyl nucleophilic addition rates
        </text>
        {cards.map((k) => (
          <g key={k.id} transform={`translate(${k.x}, 66)`}>
            <text x={0} y={0} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">{k.name}</text>
            <text x={0} y={18} textAnchor="middle" fontSize={11} fill={ink.muted} className="chem-text">{k.sub}</text>
            <circle cx={0} cy={38} r={10.5} fill="none" stroke={c} strokeWidth={1.5} />
            <text x={0} y={42} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c} className="chem-text">{k.id}</text>
          </g>
        ))}
      </>
    );
  }

  // Q69: CH3-CHO + aq. NaHSO3 -> ?
  if (key === 'c2-u2-q69-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={188} x2={312} y={60} top="aq. NaHSO₃" colored={colored} />
        <text x={386} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (white solid)</text>
      </>
    );
  }

  // Q70: Butanone + (1) aq. NaHSO3 (2) OH-/H2O -> ?
  if (key === 'c2-u2-q70-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(106, 76)">
          <line x1={-34} y1={14} x2={-12} y2={0} stroke={c} strokeWidth={2} />
          <line x1={-12} y1={0} x2={12} y2={14} stroke={c} strokeWidth={2} />
          <line x1={12} y1={14} x2={34} y2={0} stroke={c} strokeWidth={2} />
          <VDoubleBond x={-12} y1={0} y2={-26} color={c} />
          <text x={-12} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={174} x2={322} y={76} top="(1) aq. NaHSO₃" bottom="(2) ⁻OH / H₂O" colored={colored} />
        <text x={388} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q71: Cyclohexanone + aq. NaHSO3 -> ?
  if (key === 'c2-u2-q71-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(114, 86)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-46} color={c} />
          <text x={0} y={-50} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={182} x2={316} y={82} top="aq. NaHSO₃" colored={colored} />
        <text x={384} y={88} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (adduct / NR)</text>
      </>
    );
  }

  // Q72: HCHO (Q) + Pentan-3-one (P) + aq. NaHSO3 -> filter -> P + Crystals R
  if (key === 'c2-u2-q72-prompt') {
    return wrap(
      460,
      146,
      <>
        <rect x={24} y={32} width={166} height={82} rx={10} fill="none" stroke={c} strokeWidth={1.6} />
        <text x={68} y={72} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">HCHO (Q)</text>
        <g transform="translate(148, 70)">
          <line x1={-26} y1={-8} x2={-13} y2={6} stroke={c} strokeWidth={1.9} />
          <line x1={-13} y1={6} x2={0} y2={-8} stroke={c} strokeWidth={1.9} />
          <line x1={0} y1={-8} x2={13} y2={6} stroke={c} strokeWidth={1.9} />
          <line x1={13} y1={6} x2={26} y2={-8} stroke={c} strokeWidth={1.9} />
          <VDoubleBond x={0} y1={-8} y2={16} color={c} />
          <text x={0} y={29} textAnchor="middle" fontSize={13} fill={c} className="chem-text">O</text>
          <text x={24} y={-14} fontSize={12} fontWeight={700} fill={c} className="chem-text">(P)</text>
        </g>
        <McqArrow x1={202} x2={316} y={74} top="aq. NaHSO₃" bottom="filter" colored={colored} />
        <text x={386} y={64} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">Filtrate = ?</text>
        <text x={386} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">Crystals R = ?</text>
      </>
    );
  }

  // Q73: Open-chain D-Glucose + aq. NaHSO3
  if (key === 'c2-u2-q73-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={58} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">D-Glucose</text>
        <text x={112} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">(open-chain —CHO)</text>
        <McqArrow x1={194} x2={318} y={60} top="aq. NaHSO₃" colored={colored} />
        <text x={390} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? at C1</text>
      </>
    );
  }

  // Q74: Haworth α-D-Glucopyranose + aq. NaHSO3 -> ?
  if (key === 'c2-u2-q74-prompt') {
    return wrap(
      460,
      158,
      <>
        <g transform="translate(118, 84)">
          {/* Haworth 6-ring hexagon: ring O top-right */}
          <polygon
            points="-36,0 -18,-26 18,-26 36,0 18,26 -18,26"
            fill="none"
            stroke={c}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <rect x={10} y={-35} width={16} height={16} fill="var(--mcq-plate-fill, #FBF8F3)" />
          <text x={18} y={-22} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">O</text>
          {/* C5 CH2OH up */}
          <line x1={-18} y1={-26} x2={-18} y2={-46} stroke={c} strokeWidth={1.8} />
          <text x={-18} y={-50} textAnchor="middle" fontSize={12} fill={c} className="chem-text">CH₂OH</text>
          {/* C4 OH down */}
          <line x1={-36} y1={0} x2={-36} y2={20} stroke={c} strokeWidth={1.8} />
          <text x={-36} y={32} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">HO</text>
          {/* C3 OH up */}
          <line x1={-18} y1={26} x2={-18} y2={6} stroke={c} strokeWidth={1.8} />
          <text x={-12} y={4} textAnchor="start" fontSize={11} fill={c} className="chem-text">OH</text>
          {/* C2 OH down */}
          <line x1={18} y1={26} x2={18} y2={44} stroke={c} strokeWidth={1.8} />
          <text x={18} y={56} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">OH</text>
          {/* C1 OH down */}
          <line x1={36} y1={0} x2={36} y2={20} stroke={c} strokeWidth={1.8} />
          <text x={40} y={31} fontSize={11.5} fill={c} className="chem-text">OH</text>
        </g>
        <McqArrow x1={194} x2={318} y={84} top="aq. NaHSO₃" colored={colored} />
        <text x={386} y={90} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q75: Acetone + (1) aq. NaHSO3, (2) HCN/NaCN -> ?
  if (key === 'c2-u2-q75-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(104, 76)">
          <line x1={-28} y1={14} x2={0} y2={0} stroke={c} strokeWidth={2} />
          <line x1={0} y1={0} x2={28} y2={14} stroke={c} strokeWidth={2} />
          <VDoubleBond x={0} y1={0} y2={-26} color={c} />
          <text x={0} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={164} x2={326} y={76} top="aq. NaHSO₃" bottom="then HCN / NaCN" colored={colored} />
        <text x={392} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q76: CH3CHO + HCN/NaCN -> ?
  if (key === 'c2-u2-q76-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={188} x2={318} y={60} top="HCN / NaCN" bottom="(trace base)" colored={colored} />
        <text x={386} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (±)</text>
      </>
    );
  }

  // Q77: Butanone + (1) HCN/NaCN, (2) H3O+ -> ?
  if (key === 'c2-u2-q77-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(106, 76)">
          <line x1={-34} y1={14} x2={-12} y2={0} stroke={c} strokeWidth={2} />
          <line x1={-12} y1={0} x2={12} y2={14} stroke={c} strokeWidth={2} />
          <line x1={12} y1={14} x2={34} y2={0} stroke={c} strokeWidth={2} />
          <VDoubleBond x={-12} y1={0} y2={-26} color={c} />
          <text x={-12} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={174} x2={326} y={76} top="(1) HCN / NaCN" bottom="(2) H₃O⁺" colored={colored} />
        <text x={390} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q78: Cyclohexanone + (1) HCN/NaCN, (2) LiAlH4, (3) NaNO2/HCl -> ?
  if (key === 'c2-u2-q78-prompt') {
    return wrap(
      460,
      152,
      <>
        <g transform="translate(104, 88)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-46} color={c} />
          <text x={0} y={-50} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow
          x1={164}
          x2={336}
          y={82}
          top2="(1) HCN / NaCN"
          top="(2) LiAlH₄"
          bottom="(3) NaNO₂ / HCl"
          colored={colored}
        />
        <text x={396} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q79: P + (1) HCN/NaCN, (2) H3O+ -> Lactic acid
  if (key === 'c2-u2-q79-prompt') {
    return wrap(
      460,
      118,
      <>
        <circle cx={96} cy={59} r={18} fill="none" stroke={c} strokeWidth={1.8} />
        <text x={96} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">P</text>
        <McqArrow x1={144} x2={298} y={60} top="(1) HCN / NaCN" bottom="(2) H₃O⁺" colored={colored} />
        <text x={378} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">Lactic acid</text>
      </>
    );
  }

  // Q80: D-Glucose + HCN/NaCN -> ?
  if (key === 'c2-u2-q80-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={110} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">D-Glucose</text>
        <McqArrow x1={186} x2={316} y={60} top="HCN / NaCN" colored={colored} />
        <text x={388} y={66} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? (isomers)</text>
      </>
    );
  }

  // Q81: D-Fructose + HCN/NaCN -> ?
  if (key === 'c2-u2-q81-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={110} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">D-Fructose</text>
        <McqArrow x1={186} x2={316} y={60} top="HCN / NaCN" colored={colored} />
        <text x={388} y={66} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={ink.muted} className="chem-text">? (at C2)</text>
      </>
    );
  }

  // Q82: D-Ribose -> HCN/NaCN -> P -> DIBAL-H / H2O -> Q + R
  if (key === 'c2-u2-q82-prompt') {
    return wrap(
      460,
      128,
      <>
        <text x={66} y={68} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">D-Ribose</text>
        <McqArrow x1={116} x2={220} y={64} top="HCN / NaCN" colored={colored} fontSize={12} />
        <circle cx={242} cy={64} r={14} fill="none" stroke={c} strokeWidth={1.7} />
        <text x={242} y={69} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">P</text>
        <McqArrow x1={264} x2={370} y={64} top="DIBAL-H" bottom="then H₂O" colored={colored} fontSize={12} />
        <text x={414} y={69} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">Q + R</text>
      </>
    );
  }

  // Q83: Propanal + (1) HCN/NaCN, (2) H3O+, (3) Δ -> ?
  if (key === 'c2-u2-q83-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(96, 76)">
          <line x1={-36} y1={-4} x2={-14} y2={10} stroke={c} strokeWidth={2} />
          <line x1={-14} y1={10} x2={12} y2={-4} stroke={c} strokeWidth={2} />
          <VDoubleBond x={12} y1={-4} y2={22} color={c} />
          <text x={12} y={35} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={12} y1={-4} x2={34} y2={8} stroke={c} strokeWidth={2} />
          <text x={38} y={12} fontSize={13.5} fill={c} className="chem-text">H</text>
        </g>
        <McqArrow
          x1={164}
          x2={334}
          y={76}
          top2="(1) HCN / NaCN"
          top="(2) H₃O⁺"
          bottom="(3) Δ (heat)"
          colored={colored}
        />
        <text x={396} y={82} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (cyclic)</text>
      </>
    );
  }

  // Q84: CH3-CHO + CH3OH (excess) / H+ -> ?
  if (key === 'c2-u2-q84-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={108} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={182} x2={322} y={60} top="CH₃OH / H⁺" bottom="(excess)" colored={colored} />
        <text x={392} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q85: Acetone + CH3OH (excess) / H+ -> ?
  if (key === 'c2-u2-q85-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(104, 76)">
          <line x1={-28} y1={14} x2={0} y2={0} stroke={c} strokeWidth={2} />
          <line x1={0} y1={0} x2={28} y2={14} stroke={c} strokeWidth={2} />
          <VDoubleBond x={0} y1={0} y2={-26} color={c} />
          <text x={0} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={170} x2={322} y={76} top="CH₃OH / H⁺" bottom="(excess)" colored={colored} />
        <text x={392} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q86: Rate of Q84 vs Q85
  if (key === 'c2-u2-q86-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={116} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">84: CH₃—CHO</text>
        <text x={116} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃OH / H⁺</text>
        <text x={230} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">vs</text>
        <text x={344} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">85: (CH₃)₂C=O</text>
        <text x={344} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃OH / H⁺</text>
      </>
    );
  }

  // Q87: HCHO + CH3OH (excess) / H+ -> ?
  if (key === 'c2-u2-q87-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={108} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">HCHO</text>
        <McqArrow x1={182} x2={322} y={60} top="CH₃OH / H⁺" bottom="(excess)" colored={colored} />
        <text x={392} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q88: (CH3)3C-CHO + CH3OH (excess) / H+ -> ?
  if (key === 'c2-u2-q88-prompt') {
    return wrap(
      460,
      132,
      <>
        <g transform="translate(104, 68)">
          <line x1={-32} y1={0} x2={0} y2={0} stroke={c} strokeWidth={2} />
          <line x1={-32} y1={0} x2={-48} y2={-20} stroke={c} strokeWidth={2} />
          <line x1={-32} y1={0} x2={-48} y2={20} stroke={c} strokeWidth={2} />
          <line x1={-32} y1={0} x2={-32} y2={26} stroke={c} strokeWidth={2} />
          <text x={4} y={5} fontSize={15} fontWeight={700} fill={c} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={174} x2={322} y={68} top="CH₃OH / H⁺" bottom="(excess)" colored={colored} />
        <text x={392} y={74} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q89: Rate of Q87 vs Q88
  if (key === 'c2-u2-q89-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">87: HCHO</text>
        <text x={112} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃OH / H⁺</text>
        <text x={230} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">vs</text>
        <text x={348} y={56} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">88: (CH₃)₃C—CHO</text>
        <text x={348} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃OH / H⁺</text>
      </>
    );
  }

  // Q90: CH3-CHO + Isopropanol / H+ -> ?
  if (key === 'c2-u2-q90-prompt') {
    return wrap(
      460,
      128,
      <>
        <text x={102} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={174} x2={328} y={70} top="(CH₃)₂CH—OH" bottom="H⁺ (dry)" colored={colored} />
        <text x={392} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q91: CH3-CHO + Ethylene glycol / H+ -> ?
  if (key === 'c2-u2-q91-prompt') {
    return wrap(
      460,
      128,
      <>
        <text x={102} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={174} x2={328} y={70} top="HO(CH₂)₂OH" bottom="H⁺ (dry)" colored={colored} />
        <text x={392} y={76} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (cyclic)</text>
      </>
    );
  }

  // Q92: Rate of Q90 vs Q91
  if (key === 'c2-u2-q92-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={116} y={56} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">90: (CH₃)₂CH—OH</text>
        <text x={116} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃CHO / H⁺</text>
        <text x={230} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">vs</text>
        <text x={346} y={56} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c} className="chem-text">91: HOCH₂CH₂OH</text>
        <text x={346} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">+ CH₃CHO / H⁺</text>
      </>
    );
  }

  // Q93: Acetone + HS-CH2-CH2-SH / dry HCl -> ?
  if (key === 'c2-u2-q93-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(102, 76)">
          <line x1={-28} y1={14} x2={0} y2={0} stroke={c} strokeWidth={2} />
          <line x1={0} y1={0} x2={28} y2={14} stroke={c} strokeWidth={2} />
          <VDoubleBond x={0} y1={0} y2={-26} color={c} />
          <text x={0} y={-30} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={164} x2={328} y={76} top="HS—(CH₂)₂—SH" bottom="dry HCl" colored={colored} />
        <text x={392} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q94: Cyclohexanone + (CH2SH)2 / dry HCl -> P -> H2/Raney Ni -> Q
  if (key === 'c2-u2-q94-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(78, 86)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={124} x2={244} y={82} top="(CH₂SH)₂" bottom="dry HCl" colored={colored} fontSize={12} />
        <circle cx={264} cy={82} r={14} fill="none" stroke={c} strokeWidth={1.7} />
        <text x={264} y={87} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">P</text>
        <McqArrow x1={288} x2={394} y={82} top="H₂ / Raney Ni" colored={colored} fontSize={12} />
        <circle cx={416} cy={82} r={14} fill="none" stroke={c} strokeWidth={1.7} />
        <text x={416} y={87} textAnchor="middle" fontSize={14} fontWeight={700} fill={c} className="chem-text">Q</text>
      </>
    );
  }

  // Q95: Catechol + CH3-CHO / dry HCl -> ?
  if (key === 'c2-u2-q95-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(96, 72)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <circle cx={0} cy={0} r={14} fill="none" stroke={c} strokeWidth={1.5} />
          <line x1={22.5} y1={-13} x2={44} y2={-22} stroke={c} strokeWidth={2} />
          <text x={47} y={-18} fontSize={13} fill={c} className="chem-text">OH</text>
          <line x1={22.5} y1={13} x2={44} y2={22} stroke={c} strokeWidth={2} />
          <text x={47} y={26} fontSize={13} fill={c} className="chem-text">OH</text>
        </g>
        <McqArrow x1={188} x2={326} y={72} top="CH₃—CHO" bottom="dry HCl" colored={colored} />
        <text x={392} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q96: Pentaerythritol C(CH2OH)4 + 2 CH3-CHO / cat. H+ -> ?
  if (key === 'c2-u2-q96-prompt') {
    return wrap(
      460,
      148,
      <>
        <g transform="translate(98, 74)">
          <line x1={-26} y1={0} x2={26} y2={0} stroke={c} strokeWidth={2} />
          <line x1={0} y1={-26} x2={0} y2={26} stroke={c} strokeWidth={2} />
          <line x1={0} y1={-26} x2={22} y2={-26} stroke={c} strokeWidth={2} />
          <text x={26} y={-22} fontSize={11.5} fill={c} className="chem-text">OH</text>
          <line x1={26} y1={0} x2={26} y2={22} stroke={c} strokeWidth={2} />
          <text x={24} y={34} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">OH</text>
          <line x1={0} y1={26} x2={-22} y2={26} stroke={c} strokeWidth={2} />
          <text x={-26} y={30} textAnchor="end" fontSize={11.5} fill={c} className="chem-text">HO</text>
          <line x1={-26} y1={0} x2={-26} y2={-22} stroke={c} strokeWidth={2} />
          <text x={-26} y={-27} textAnchor="middle" fontSize={11.5} fill={c} className="chem-text">HO</text>
        </g>
        <McqArrow x1={182} x2={322} y={74} top="2 CH₃—CHO" bottom="Catalytic H⁺" colored={colored} />
        <text x={392} y={80} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (spiro)</text>
      </>
    );
  }

  // Q97: Neopentyl glycol + CH3CHO / cat. H+ -> ?
  if (key === 'c2-u2-q97-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(106, 76)">
          <line x1={-36} y1={6} x2={-18} y2={-10} stroke={c} strokeWidth={2} />
          <line x1={-18} y1={-10} x2={0} y2={6} stroke={c} strokeWidth={2} />
          <line x1={0} y1={6} x2={18} y2={-10} stroke={c} strokeWidth={2} />
          <line x1={18} y1={-10} x2={36} y2={6} stroke={c} strokeWidth={2} />
          <line x1={0} y1={6} x2={-10} y2={26} stroke={c} strokeWidth={1.8} />
          <line x1={0} y1={6} x2={10} y2={26} stroke={c} strokeWidth={1.8} />
          <text x={-40} y={10} textAnchor="end" fontSize={12.5} fill={c} className="chem-text">HO</text>
          <text x={40} y={10} fontSize={12.5} fill={c} className="chem-text">OH</text>
        </g>
        <McqArrow x1={184} x2={326} y={74} top="CH₃—CHO" bottom="Catalytic H⁺" colored={colored} />
        <text x={392} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q98: Ph-CH(OH)-C(Me)2-CH2OH + CH3CHO / cat. H+ -> ?
  if (key === 'c2-u2-q98-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(76, 80)">
          <HexRing cx={0} cy={0} r={22} color={c} />
          <circle cx={0} cy={0} r={12} fill="none" stroke={c} strokeWidth={1.4} />
          <line x1={19} y1={-11} x2={38} y2={-22} stroke={c} strokeWidth={1.9} />
          <line x1={38} y1={-22} x2={38} y2={-42} stroke={c} strokeWidth={1.8} />
          <text x={38} y={-46} textAnchor="middle" fontSize={12} fill={c} className="chem-text">OH</text>
          <line x1={38} y1={-22} x2={58} y2={-11} stroke={c} strokeWidth={1.9} />
          <line x1={58} y1={-11} x2={50} y2={10} stroke={c} strokeWidth={1.7} />
          <line x1={58} y1={-11} x2={68} y2={10} stroke={c} strokeWidth={1.7} />
          <line x1={58} y1={-11} x2={78} y2={-22} stroke={c} strokeWidth={1.9} />
          <text x={81} y={-18} fontSize={11.5} fill={c} className="chem-text">CH₂OH</text>
        </g>
        <McqArrow x1={214} x2={336} y={76} top="CH₃—CHO" bottom="Catalytic H⁺" colored={colored} />
        <text x={396} y={82} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q99: Glycerol + CH3CHO / cat. H+ -> 5-ring + 6-ring (stereoisomers?)
  if (key === 'c2-u2-q99-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(88, 72)">
          <line x1={0} y1={-28} x2={0} y2={28} stroke={c} strokeWidth={2} />
          <line x1={0} y1={-28} x2={22} y2={-28} stroke={c} strokeWidth={1.8} />
          <line x1={0} y1={0} x2={22} y2={0} stroke={c} strokeWidth={1.8} />
          <line x1={0} y1={28} x2={22} y2={28} stroke={c} strokeWidth={1.8} />
          <text x={26} y={-24} fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={26} y={4} fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={26} y={32} fontSize={12.5} fill={c} className="chem-text">OH</text>
          <text x={12} y={52} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">(Glycerol)</text>
        </g>
        <McqArrow x1={174} x2={314} y={72} top="CH₃—CHO" bottom="Catalytic H⁺" colored={colored} />
        <text x={386} y={64} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ink.muted} className="chem-text">5-ring + 6-ring</text>
        <text x={386} y={86} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.muted} className="chem-text">Stereoisomers?</text>
      </>
    );
  }

  // Q100: 3-Oxocyclohexanecarbaldehyde + (1)(CH2OH)2/H+ (2)CH3MgBr (3)H3O+
  if (key === 'c2-u2-q100-prompt') {
    return wrap(
      460,
      152,
      <>
        <g transform="translate(92, 86)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          <VDoubleBond x={0} y1={-26} y2={-46} color={c} />
          <text x={0} y={-50} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
          <line x1={22.5} y1={13} x2={42} y2={24} stroke={c} strokeWidth={2} />
          <text x={45} y={29} fontSize={13} fontWeight={700} fill={c} className="chem-text">CHO</text>
        </g>
        <McqArrow
          x1={184}
          x2={336}
          y={82}
          top2="(1) (CH₂OH)₂ / H⁺"
          top="(2) CH₃MgBr"
          bottom="(3) H₃O⁺"
          colored={colored}
        />
        <text x={396} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q101..Q104: D-Glucose / D-Fructose / D-Galactose / D-Ribose + H+
  if (
    key === 'c2-u2-q101-prompt' ||
    key === 'c2-u2-q102-prompt' ||
    key === 'c2-u2-q103-prompt' ||
    key === 'c2-u2-q104-prompt'
  ) {
    const map: Record<string, [string, string]> = {
      'c2-u2-q101-prompt': ['D-Glucose', '(open-chain aldohexose)'],
      'c2-u2-q102-prompt': ['D-Fructose', '(open-chain 2-ketohexose)'],
      'c2-u2-q103-prompt': ['D-Galactose', '(C4 epimer of glucose)'],
      'c2-u2-q104-prompt': ['D-Ribose', '(open-chain aldopentose)'],
    };
    const [sugar, sub] = map[key];
    return wrap(
      460,
      118,
      <>
        <text x={112} y={56} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">{sugar}</text>
        <text x={112} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">{sub}</text>
        <McqArrow x1={194} x2={316} y={60} top="H⁺ (intramol.)" colored={colored} />
        <text x={388} y={64} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">? (Haworth ring)</text>
      </>
    );
  }

  // Q105: 3-Oxocyclohexanecarbaldehyde -> ? -> Cyclohexanecarbaldehyde
  if (key === 'c2-u2-q105-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(86, 86)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={21} y1={12} x2={38} y2={22} stroke={c} strokeWidth={2} />
          <text x={41} y={27} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={174} x2={292} y={82} top="Reagents ?" colored={colored} />
        <g transform="translate(364, 86)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <line x1={21} y1={12} x2={38} y2={22} stroke={c} strokeWidth={2} />
          <text x={41} y={27} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CHO</text>
        </g>
      </>
    );
  }

  // Q106: 4-Oxocyclohexyl-COOR -> ? -> 4-(C(OH)Me2)-cyclohexanone
  if (key === 'c2-u2-q106-prompt') {
    return wrap(
      460,
      154,
      <>
        <g transform="translate(96, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <text x={0} y={56} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">COOR</text>
        </g>
        <McqArrow x1={156} x2={296} y={80} top="Reagents ?" colored={colored} />
        <g transform="translate(364, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <line x1={0} y1={42} x2={-16} y2={52} stroke={c} strokeWidth={1.8} />
          <line x1={0} y1={42} x2={16} y2={52} stroke={c} strokeWidth={1.8} />
          <text x={0} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">OH</text>
        </g>
      </>
    );
  }

  // Q107: 4-Oxocyclohexanecarbaldehyde -> ? -> 4-(C(OH)Me2)-cyclohexanone
  if (key === 'c2-u2-q107-prompt') {
    return wrap(
      460,
      154,
      <>
        <g transform="translate(96, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <text x={0} y={56} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={156} x2={296} y={80} top="5-Step Sequence ?" colored={colored} />
        <g transform="translate(364, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <line x1={0} y1={42} x2={-16} y2={52} stroke={c} strokeWidth={1.8} />
          <line x1={0} y1={42} x2={16} y2={52} stroke={c} strokeWidth={1.8} />
          <text x={0} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">OH</text>
        </g>
      </>
    );
  }

  // Q108: Ethyl 4-oxocyclohexanecarboxylate -> ? -> 4-(hydroxymethyl)cyclohexan-1-one
  if (key === 'c2-u2-q108-prompt') {
    return wrap(
      460,
      154,
      <>
        <g transform="translate(96, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <text x={0} y={56} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c} className="chem-text">COOR</text>
        </g>
        <McqArrow x1={156} x2={296} y={80} top="Reagents ?" colored={colored} />
        <g transform="translate(364, 80)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={13.5} fill={c} className="chem-text">O</text>
          <line x1={0} y1={24} x2={0} y2={42} stroke={c} strokeWidth={2} />
          <line x1={0} y1={42} x2={16} y2={52} stroke={c} strokeWidth={2} />
          <text x={20} y={58} fontSize={12.5} fontWeight={700} fill={c} className="chem-text">OH</text>
        </g>
      </>
    );
  }

  // Q109: HCHO + H2O/H+ -> ?
  if (key === 'c2-u2-q109-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">HCHO</text>
        <McqArrow x1={182} x2={316} y={60} top="H₂O / H⁺" colored={colored} />
        <text x={388} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q110: CH3CHO + H2O/H+ -> ?
  if (key === 'c2-u2-q110-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={112} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={182} x2={316} y={60} top="H₂O / H⁺" colored={colored} />
        <text x={388} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q111: Cyclopropanone + H2O/H+ -> ?
  if (key === 'c2-u2-q111-prompt') {
    return wrap(
      460,
      142,
      <>
        <g transform="translate(108, 84)">
          <polygon points="0,-18 -20,16 20,16" fill="none" stroke={c} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-18} y2={-40} color={c} />
          <text x={0} y={-44} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow x1={174} x2={316} y={80} top="H₂O / H⁺" colored={colored} />
        <text x={388} y={86} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">? (Keq large)</text>
      </>
    );
  }

  // Q112: Cl3C-CHO (Chloral) + H2O/H+ -> ?
  if (key === 'c2-u2-q112-prompt') {
    return wrap(
      460,
      118,
      <>
        <text x={108} y={56} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">Cl₃C—CHO</text>
        <text x={108} y={76} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">(Chloral)</text>
        <McqArrow x1={186} x2={316} y={60} top="H₂O / H⁺" colored={colored} />
        <text x={388} y={64} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q113: Indane-1,2,3-trione (P, Q, R) + H2O/H+ -> Ninhydrin
  if (key === 'c2-u2-q113-prompt') {
    return wrap(
      460,
      158,
      <>
        <g transform="translate(86, 80)">
          <HexRing cx={0} cy={0} r={25} color={c} />
          <circle cx={0} cy={0} r={13} fill="none" stroke={c} strokeWidth={1.5} />
          {/* fused 5-ring on right vertices (21.65,-12.5) and (21.65,12.5) */}
          <line x1={21.65} y1={-12.5} x2={46} y2={-22} stroke={c} strokeWidth={2} />
          <line x1={21.65} y1={12.5} x2={46} y2={22} stroke={c} strokeWidth={2} />
          <line x1={46} y1={-22} x2={62} y2={0} stroke={c} strokeWidth={2} />
          <line x1={46} y1={22} x2={62} y2={0} stroke={c} strokeWidth={2} />
          {/* P at top C=O */}
          <VDoubleBond x={46} y1={-22} y2={-42} color={c} />
          <text x={46} y={-46} textAnchor="middle" fontSize={13} fill={c} className="chem-text">O</text>
          <text x={28} y={-28} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">P</text>
          {/* Q at C2=O */}
          <line x1={62} y1={-2.5} x2={82} y2={-2.5} stroke={c} strokeWidth={1.8} />
          <line x1={62} y1={2.5} x2={82} y2={2.5} stroke={c} strokeWidth={1.8} />
          <text x={90} y={5} fontSize={13} fill={c} className="chem-text">O</text>
          <text x={72} y={-10} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">Q</text>
          {/* R at bot C=O */}
          <VDoubleBond x={46} y1={22} y2={42} color={c} />
          <text x={46} y={55} textAnchor="middle" fontSize={13} fill={c} className="chem-text">O</text>
          <text x={28} y={34} textAnchor="middle" fontSize={12} fontWeight={700} fill={c} className="chem-text">R</text>
        </g>
        <McqArrow x1={212} x2={326} y={80} top="H₂O / H⁺" colored={colored} />
        <text x={392} y={86} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.muted} className="chem-text">Ninhydrin (?)</text>
      </>
    );
  }

  // Q114: CH3-CHO -> (1)(CH2SH)2/HCl, (2) NaNH2/BuLi, (3) CH3I, (4) HgCl2/H2O -> ?
  if (key === 'c2-u2-q114-prompt') {
    return wrap(
      460,
      142,
      <>
        <text x={82} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow
          x1={146}
          x2={342}
          y={74}
          top2="(1) (CH₂SH)₂ / dry HCl"
          top="(2) NaNH₂ or BuLi"
          bottom="(3) CH₃—I"
          bottom2="(4) HgCl₂ / H₂O"
          colored={colored}
        />
        <text x={402} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q115: HCHO -> (1,2,3) then (2,3,4) -> ?
  if (key === 'c2-u2-q115-prompt') {
    return wrap(
      460,
      142,
      <>
        <text x={78} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">HCHO</text>
        <McqArrow
          x1={134}
          x2={348}
          y={74}
          top2="(1) (CH₂SH)₂ / dry HCl"
          top="(2) BuLi, (3) CH₃I"
          bottom="Repeat (2) BuLi, (3) CH₃I"
          bottom2="(4) HgCl₂ / H₂O"
          colored={colored}
        />
        <text x={404} y={80} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q116: Cyclohexanone + (1) (CH2SH)2/dry HCl, (2) H2/Raney Ni -> ?
  if (key === 'c2-u2-q116-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(96, 86)">
          <HexRing cx={0} cy={0} r={24} color={c} />
          <VDoubleBond x={0} y1={-24} y2={-42} color={c} />
          <text x={0} y={-46} textAnchor="middle" fontSize={14} fill={c} className="chem-text">O</text>
        </g>
        <McqArrow
          x1={154}
          x2={336}
          y={82}
          top="(1) (CH₂SH)₂ / dry HCl"
          bottom="(2) H₂ / Raney Ni"
          colored={colored}
        />
        <text x={396} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q117: Acetophenone + (1)(CH2SH)2/dry HCl, (2) H2/Raney Ni -> ?
  if (key === 'c2-u2-q117-prompt') {
    return wrap(
      460,
      128,
      <>
        <text x={88} y={66} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c} className="chem-text">Acetophenone</text>
        <text x={88} y={84} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">(Ph—CO—CH₃)</text>
        <McqArrow
          x1={164}
          x2={338}
          y={66}
          top="(1) (CH₂SH)₂ / dry HCl"
          bottom="(2) H₂ / Raney Ni"
          colored={colored}
        />
        <text x={396} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q118: Benzophenone + (1)(CH2SH)2/dry HCl, (2) H2/Raney Ni -> ?
  if (key === 'c2-u2-q118-prompt') {
    return wrap(
      460,
      128,
      <>
        <text x={88} y={66} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c} className="chem-text">Benzophenone</text>
        <text x={88} y={84} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">(Ph—CO—Ph)</text>
        <McqArrow
          x1={164}
          x2={338}
          y={66}
          top="(1) (CH₂SH)₂ / dry HCl"
          bottom="(2) H₂ / Raney Ni"
          colored={colored}
        />
        <text x={396} y={72} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Fallback compact summary card for -sol audit via <McqVisual />
  if (key.endsWith('-sol')) {
    const solSummaries: Record<string, [string, string, string]> = {
      'c2-u2-r1-sol': ['R—CHO (P) vs R₂CO (Q)', 'δ⁺ & sterics', 'P > Q'],
      'c2-u2-r2-sol': ['Acyl / C=O series P–U', '−I vs +R', 'U > R > P > T > Q > S'],
      'c2-u2-r3-sol': ['p-Substituted PhCHO', '−R > H > +H > +R', 'R > P > S > Q'],
      'c2-u2-r4-sol': ['ArCHO vs ArCOMe', 'Sterics + δ⁺', 'P > Q > S > R'],
      'c2-u2-r5-sol': ['5-NO₂ / 5-Me Anhydrides', 'Para (±R) vs Meta (±I)', 'P > Q > S > R'],
      'c2-u2-r6-sol': ['Aliphatic series', 'Chain +I & bulk', 'MeCHO > EtCHO > Me₂CO > MeCOEt'],
      'c2-u2-r7-sol': ['Aromatic carbonyls', 'Aldehydes > Ketone', 'R > P > Q > S'],
      'c2-u2-q69-sol': ['CH₃—CHO', 'aq. NaHSO₃', 'CH₃—CH(OH)(SO₃Na)'],
      'c2-u2-q70-sol': ['Butanone', 'NaHSO₃ → ⁻OH/H₂O', 'Butanone regenerated'],
      'c2-u2-q71-sol': ['Cyclohexanone', 'aq. NaHSO₃', '1-OH-1-SO₃Na salt'],
      'c2-u2-q72-sol': ['HCHO (Q) + Et₂CO (P)', 'aq. NaHSO₃ / filter', 'P filtrate; HOCH₂SO₃Na (R)'],
      'c2-u2-q73-sol': ['Open D-Glucose', 'aq. NaHSO₃', 'C1 —CH(OH)(SO₃Na)'],
      'c2-u2-q74-sol': ['Haworth Glucopyranose', 'aq. NaHSO₃', 'No Reaction directly'],
      'c2-u2-q75-sol': ['Acetone', 'NaHSO₃ → HCN/NaCN', 'Me₂C(OH)CN'],
      'c2-u2-q76-sol': ['CH₃—CHO', 'HCN / NaCN', '(±) CH₃—CH(OH)—CN'],
      'c2-u2-q77-sol': ['Butanone', 'HCN → H₃O⁺', '2-OH-2-Me-butanoic acid'],
      'c2-u2-q78-sol': ['Cyclohexanone', 'HCN → LAH → HNO₂', 'Cycloheptanone (7-ring)'],
      'c2-u2-q79-sol': ['P = CH₃—CHO', 'HCN → H₃O⁺', 'Lactic acid'],
      'c2-u2-q80-sol': ['D-Glucose', 'HCN / NaCN', '2 C2-epimer cyanohydrins'],
      'c2-u2-q81-sol': ['D-Fructose', 'HCN / NaCN', '2 C2-epimer cyanohydrins'],
      'c2-u2-q82-sol': ['D-Ribose → P', 'HCN → DIBAL-H/H₂O', 'D-Allose + D-Altrose (Q+R)'],
      'c2-u2-q83-sol': ['Propanal', 'HCN → H₃O⁺ → Δ', '3,6-Et₂-lactide (3 isomers)'],
      'c2-u2-q84-sol': ['CH₃CHO', 'excess CH₃OH / H⁺', 'CH₃—CH(OMe)₂'],
      'c2-u2-q85-sol': ['Acetone', 'excess CH₃OH / H⁺', 'Me₂C(OMe)₂'],
      'c2-u2-q86-sol': ['84 (CH₃CHO) vs 85 (Me₂CO)', 'Sterics + δ⁺', '84 > 85'],
      'c2-u2-q87-sol': ['HCHO', 'excess CH₃OH / H⁺', 'CH₂(OMe)₂'],
      'c2-u2-q88-sol': ['(CH₃)₃C—CHO', 'excess CH₃OH / H⁺', '(CH₃)₃C—CH(OMe)₂'],
      'c2-u2-q89-sol': ['87 (HCHO) vs 88 (tBuCHO)', 'Sterics + +I', '87 > 88'],
      'c2-u2-q90-sol': ['CH₃CHO', '2 iPrOH / H⁺', 'CH₃—CH(OiPr)₂'],
      'c2-u2-q91-sol': ['CH₃CHO', '(CH₂OH)₂ / H⁺', '2-Me-1,3-dioxolane (5-ring)'],
      'c2-u2-q92-sol': ['90 (iPrOH) vs 91 (glycol)', 'Intramol. entropy', '91 > 90'],
      'c2-u2-q93-sol': ['Acetone', '(CH₂SH)₂ / dry HCl', '2,2-Me₂-1,3-dithiolane'],
      'c2-u2-q94-sol': ['Cyclohexanone', '(CH₂SH)₂ → H₂/Ni', 'Thioketal (P) → C₆H₁₂ (Q)'],
      'c2-u2-q95-sol': ['Catechol', 'CH₃CHO / dry HCl', '2-Me-benzodioxole (5-ring)'],
      'c2-u2-q96-sol': ['Pentaerythritol', '2 CH₃CHO / H⁺', 'Spiro[5.5] bis-dioxane'],
      'c2-u2-q97-sol': ['Neopentyl glycol', 'CH₃CHO / H⁺', '2,5,5-Me₃-1,3-dioxane'],
      'c2-u2-q98-sol': ['1-Ph-2,2-Me₂-1,3-diol', 'CH₃CHO / H⁺', '2,5,5-Me₃-4-Ph-dioxane'],
      'c2-u2-q99-sol': ['Glycerol', 'CH₃CHO / H⁺', '5-ring (4) + 6-ring (2 GI) = 6'],
      'c2-u2-q100-sol': ['3-Oxo-CHO', 'Glycol → MeMgBr → H₃O⁺', '3-OH-3-Me-CHO'],
      'c2-u2-q101-sol': ['D-Glucose', 'H⁺ (intramol.)', 'D-Glucopyranose (6-ring)'],
      'c2-u2-q102-sol': ['D-Fructose', 'H⁺ (intramol.)', 'D-Fructofuranose (5-ring)'],
      'c2-u2-q103-sol': ['D-Galactose', 'H⁺ (intramol.)', 'D-Galactopyranose (C4-OH up)'],
      'c2-u2-q104-sol': ['D-Ribose', 'H⁺ (intramol.)', 'D-Ribofuranose (5-ring)'],
      'c2-u2-q105-sol': ['3-Oxo-CHO', 'Glycol → WKR → H₃O⁺', 'Cyclohexanecarbaldehyde'],
      'c2-u2-q106-sol': ['4-Oxo-COOR', 'Glycol → MeMgBr → H₃O⁺', '4-(C(OH)Me₂)-cyclohexanone'],
      'c2-u2-q107-sol': ['4-Oxo-CHO', 'Tollens→ROH→Mask→RMgX', '4-(C(OH)Me₂)-cyclohexanone'],
      'c2-u2-q108-sol': ['4-Oxo-COOR', 'Glycol → LAH → H₃O⁺', '4-(CH₂OH)-cyclohexanone'],
      'c2-u2-q109-sol': ['HCHO', 'H₂O / H⁺', 'CH₂(OH)₂ (>99%)'],
      'c2-u2-q110-sol': ['CH₃CHO', 'H₂O / H⁺', 'CH₃CH(OH)₂ (~58%)'],
      'c2-u2-q111-sol': ['Cyclopropanone', 'H₂O / H⁺', 'Cyclopropane-1,1-diol'],
      'c2-u2-q112-sol': ['Cl₃C—CHO', 'H₂O / H⁺', 'Chloral hydrate (−I + 2 H-bonds)'],
      'c2-u2-q113-sol': ['Indane-1,2,3-trione', 'H₂O / H⁺', 'Ninhydrin (hydrate at Q = C2)'],
      'c2-u2-q114-sol': ['CH₃CHO', 'Thioacetal → BuLi/MeI → HgCl₂', 'Acetone (umpolung)'],
      'c2-u2-q115-sol': ['HCHO', 'Thioacetal → 2×(BuLi/MeI) → HgCl₂', 'Acetone'],
      'c2-u2-q116-sol': ['Cyclohexanone', '(CH₂SH)₂ → H₂/Raney Ni', 'Cyclohexane'],
      'c2-u2-q117-sol': ['Acetophenone', '(CH₂SH)₂ → H₂/Raney Ni', 'Ethylbenzene'],
      'c2-u2-q118-sol': ['Benzophenone', '(CH₂SH)₂ → H₂/Raney Ni', 'Diphenylmethane'],
    };
    const row = solSummaries[key];
    if (row) {
      return wrap(
        460,
        96,
        <>
          <text x={82} y={53} textAnchor="middle" fontSize={12} fontWeight={600} fill={ink.carbon} className="chem-text">{row[0]}</text>
          <McqArrow x1={154} x2={278} y={48} top={row[1]} colored={colored} fontSize={11.5} />
          <text x={368} y={53} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink.nitrogen} className="chem-text">{row[2]}</text>
        </>
      );
    }
  }

  // Silence unused PentRing import if unneeded directly
  void PentRing;

  return null;
}
