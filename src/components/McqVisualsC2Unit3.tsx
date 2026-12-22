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
 * Chapter 2 · Unit 3 Prompt, Option & Fallback SVGs: Nitrogen Derivatives & Enamines
 * (Q119–Q143 = 25 problems).
 * Strict pre-submit discipline: clean monochrome/neutral ink via getMcqInk(colored),
 * zero spoilers, accurate heterocycles (pyrrole, furan, thiophene, pyrazole, phthalazine,
 * isoquinoline, indole), cyclohexadienes, cyclobutenes, and Fisher sugar skeletons.
 */

export function renderVisualC2Unit3(
  key: string,
  colored: boolean
): React.ReactElement | null {
  if (!key.startsWith('c2-u3-')) return null;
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

  // Small helper for a 5-membered heterocycle (pyrrole / furan / thiophene / pyrazole)
  const renderFiveHetero = (
    cx: number,
    cy: number,
    r: number,
    hetero: 'NH' | 'O' | 'S' | 'NPh' | 'PYRAZOLE',
    methyls: readonly ('2' | '3' | '4' | '5')[],
    strokeCol: string,
    hetCol: string
  ) => {
    // Bottom-vertex heteroatom (rotation 180 deg so vertex 0 at bottom = (cx, cy+r))
    // Angles from center: bottom (90°), bottom-right (18°), top-right (-54°), top-left (-126°), bottom-left (162°)
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const v = [90, 18, -54, -126, 162].map((deg) => ({
      x: cx + r * Math.cos(rad(deg)),
      y: cy + r * Math.sin(rad(deg)),
    }));
    // v[0]=bottom (heteroatom), v[1]=right-lower(C2), v[2]=top-right(C3), v[3]=top-left(C4), v[4]=left-lower(C5)
    return (
      <g>
        {/* Outer bonds leaving gap around bottom vertex v[0] */}
        <line x1={v[1].x} y1={v[1].y} x2={v[2].x} y2={v[2].y} stroke={strokeCol} strokeWidth={2} />
        <line x1={v[2].x} y1={v[2].y} x2={v[3].x} y2={v[3].y} stroke={strokeCol} strokeWidth={2} />
        <line x1={v[3].x} y1={v[3].y} x2={v[4].x} y2={v[4].y} stroke={strokeCol} strokeWidth={2} />
        {/* Connections into heteroatom */}
        <line
          x1={v[0].x + 7}
          y1={v[0].y - 5}
          x2={v[1].x}
          y2={v[1].y}
          stroke={strokeCol}
          strokeWidth={2}
        />
        <line
          x1={v[0].x - 7}
          y1={v[0].y - 5}
          x2={v[4].x}
          y2={v[4].y}
          stroke={strokeCol}
          strokeWidth={2}
        />
        {/* Aromatic inner double bonds */}
        {hetero === 'PYRAZOLE' ? (
          <>
            {/* Inner N at v[1] = N=, double bonds at v[1]-v[2] and v[3]-v[4] */}
            <line
              x1={v[1].x - 4}
              y1={v[1].y - 3}
              x2={v[2].x - 4}
              y2={v[2].y + 2}
              stroke={strokeCol}
              strokeWidth={1.7}
            />
            <line
              x1={v[3].x + 4}
              y1={v[3].y + 2}
              x2={v[4].x + 4}
              y2={v[4].y - 3}
              stroke={strokeCol}
              strokeWidth={1.7}
            />
            <text x={v[0].x} y={v[0].y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={hetCol} className="chem-text">NH</text>
            <circle cx={v[1].x} cy={v[1].y} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={v[1].x + 1} y={v[1].y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={hetCol} className="chem-text">N</text>
          </>
        ) : (
          <>
            {/* Standard pyrrole/furan/thiophene C2=C3 & C4=C5 */}
            <line
              x1={v[1].x - 4}
              y1={v[1].y - 2}
              x2={v[2].x - 3}
              y2={v[2].y + 3}
              stroke={strokeCol}
              strokeWidth={1.7}
            />
            <line
              x1={v[3].x + 3}
              y1={v[3].y + 3}
              x2={v[4].x + 4}
              y2={v[4].y - 2}
              stroke={strokeCol}
              strokeWidth={1.7}
            />
            <text x={v[0].x} y={v[0].y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={hetCol} className="chem-text">
              {hetero === 'NH' ? 'NH' : hetero === 'NPh' ? 'N' : hetero}
            </text>
            {hetero === 'NPh' && (
              <>
                <line x1={v[0].x} y1={v[0].y + 8} x2={v[0].x} y2={v[0].y + 18} stroke={hetCol} strokeWidth={1.8} />
                <text x={v[0].x} y={v[0].y + 29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={strokeCol} className="chem-text">Ph</text>
              </>
            )}
          </>
        )}
        {/* Methyl sticks */}
        {methyls.includes('2') && (
          <line x1={v[1].x} y1={v[1].y} x2={v[1].x + 15} y2={v[1].y + 8} stroke={strokeCol} strokeWidth={2} />
        )}
        {methyls.includes('3') && (
          <line x1={v[2].x} y1={v[2].y} x2={v[2].x + 12} y2={v[2].y - 12} stroke={strokeCol} strokeWidth={2} />
        )}
        {methyls.includes('4') && (
          <line x1={v[3].x} y1={v[3].y} x2={v[3].x - 12} y2={v[3].y - 12} stroke={strokeCol} strokeWidth={2} />
        )}
        {methyls.includes('5') && (
          <line x1={v[4].x} y1={v[4].y} x2={v[4].x - 15} y2={v[4].y + 8} stroke={strokeCol} strokeWidth={2} />
        )}
      </g>
    );
  };

  // Q119: CH3-CHO + NH2-Z (1..7)
  if (key === 'c2-u3-q119-prompt') {
    return wrap(
      460,
      128,
      <>
        <g transform="translate(80, 66)">
          <text x={0} y={0} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
          <text x={0} y={20} textAnchor="middle" fontSize={11.5} fill={ink.muted} className="chem-text">Acetaldehyde</text>
        </g>
        <McqArrow
          x1={142}
          x2={292}
          y={64}
          top="NH₂—Z (Reagents 1–7)"
          bottom="pH = 4.5–6.0"
          colored={colored}
          topRole="nitrogen"
        />
        <text x={374} y={62} textAnchor="middle" fontSize={15.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">Products ①–⑦</text>
        <text x={374} y={82} textAnchor="middle" fontSize={10.5} fill={ink.muted} className="chem-text">(2,4-DNP &amp; Semicarbazone)</text>
      </>
    );
  }

  // Q120: 3,6-di(prop-1-en-2-yl)cyclohexa-1,4-diene -> (1) O3/H2O2, Δ -> (2) 1-7
  if (key === 'c2-u3-q120-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(104, 72)">
          {/* Flat-top/bottom 1,4-cyclohexadiene */}
          <polygon
            points="-30,0 -15,-24 15,-24 30,0 15,24 -15,24"
            fill="none"
            stroke={c}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Top & bottom C=C double bonds */}
          <line x1={-12} y1={-19} x2={12} y2={-19} stroke={c} strokeWidth={2} />
          <line x1={-12} y1={19} x2={12} y2={19} stroke={c} strokeWidth={2} />
          {/* Left -C(Me)=CH2 substituent */}
          <line x1={-30} y1={0} x2={-48} y2={0} stroke={c} strokeWidth={2} />
          <VDoubleBond x={-48} y1={0} y2={-22} color={c} gap={3.6} />
          <line x1={-48} y1={0} x2={-48} y2={20} stroke={c} strokeWidth={2} />
          <text x={-48} y={-26} textAnchor="middle" fontSize={10.5} fill={ink.muted} className="chem-text">CH₂</text>
          {/* Right -C(Me)=CH2 substituent */}
          <line x1={30} y1={0} x2={48} y2={0} stroke={c} strokeWidth={2} />
          <VDoubleBond x={48} y1={0} y2={-22} color={c} gap={3.6} />
          <line x1={48} y1={0} x2={48} y2={20} stroke={c} strokeWidth={2} />
          <text x={48} y={-26} textAnchor="middle" fontSize={10.5} fill={ink.muted} className="chem-text">CH₂</text>
        </g>
        <McqArrow
          x1={184}
          x2={334}
          y={72}
          top="(1) O₃ / H₂O₂, Δ"
          bottom="(2) Reagents 1–7"
          colored={colored}
          topRole="oxygen"
          bottomRole="nitrogen"
        />
        <text x={396} y={76} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted} className="chem-text">?  +  ? CO₂</text>
      </>
    );
  }

  // Q121: Butan-2-one + NH2-OH / H+ -> Oxime isomers
  if (key === 'c2-u3-q121-prompt') {
    return wrap(
      460,
      130,
      <>
        <g transform="translate(88, 76)">
          <polyline points="-28,12 0,-6 28,12 52,-6" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-6} y2={-30} color={ink.oxygen} gap={4} />
          <text x={0} y={-35} textAnchor="middle" fontSize={15} fill={ink.oxygen} className="chem-text">O</text>
        </g>
        <McqArrow
          x1={174}
          x2={316}
          y={70}
          top="NH₂—OH"
          bottom="H⁺ (pH 5)"
          colored={colored}
          topRole="nitrogen"
        />
        <text x={386} y={74} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.muted} className="chem-text">Isomers ?</text>
      </>
    );
  }

  // Q122: 1,2-dimethylcyclobutene -> O3/Zn,H2O -> P -> (NH4)2CO3, Δ -> ?
  if (key === 'c2-u3-q122-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(66, 70)">
          <SqRing cx={0} cy={0} side={36} color={c} />
          {/* Right vertical C=C double bond + 2 methyls */}
          <line x1={13} y1={-14} x2={13} y2={14} stroke={c} strokeWidth={2} />
          <line x1={18} y1={-18} x2={34} y2={-28} stroke={c} strokeWidth={2} />
          <line x1={18} y1={18} x2={34} y2={28} stroke={c} strokeWidth={2} />
        </g>
        <McqArrow x1={116} x2={220} y={70} top="O₃ / Zn, H₂O" colored={colored} topRole="oxygen" fontSize={12} />
        <circle cx={246} cy={70} r={14} fill="none" stroke={ink.nitrogen} strokeWidth={1.8} />
        <text x={246} y={75} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.nitrogen} className="chem-text">P</text>
        <McqArrow x1={270} x2={376} y={70} top="(NH₄)₂CO₃" bottom="Δ" colored={colored} topRole="nitrogen" fontSize={12} />
        <text x={414} y={75} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q122-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q122-opt-a' && renderFiveHetero(90, 46, 23, 'NH', ['2', '5'], c, ink.nitrogen)}
        {key === 'c2-u3-q122-opt-b' && renderFiveHetero(90, 46, 23, 'NH', ['2', '4'], c, ink.nitrogen)}
        {key === 'c2-u3-q122-opt-c' && (
          <g transform="translate(90, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={0} cy={22} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={0} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
            <line x1={19} y1={11} x2={32} y2={18} stroke={c} strokeWidth={1.9} />
            <line x1={-19} y1={11} x2={-32} y2={18} stroke={c} strokeWidth={1.9} />
          </g>
        )}
        {key === 'c2-u3-q122-opt-d' && renderFiveHetero(90, 46, 23, 'NH', ['2'], c, ink.nitrogen)}
      </>
    );
  }

  // Q123: P -> Conc. H2SO4 or P2O5, Δ -> ?
  if (key === 'c2-u3-q123-prompt') {
    return wrap(
      460,
      118,
      <>
        <circle cx={96} cy={58} r={16} fill="none" stroke={c} strokeWidth={2} />
        <text x={96} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">P</text>
        <text x={96} y={92} textAnchor="middle" fontSize={11} fill={ink.muted} className="chem-text">Hexane-2,5-dione (Q122)</text>
        <McqArrow x1={164} x2={336} y={58} top="Conc. H₂SO₄ or P₂O₅" bottom="Δ" colored={colored} topRole="oxygen" />
        <text x={392} y={64} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q123-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q123-opt-a' && (
          <g transform="translate(90, 50)">
            <HexRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-22} y2={-36} color={ink.oxygen} gap={3.2} />
            <text x={0} y={-39} textAnchor="middle" fontSize={11} fill={ink.oxygen} className="chem-text">O</text>
            <line x1={-15} y1={-7} x2={-15} y2={7} stroke={c} strokeWidth={1.7} />
          </g>
        )}
        {key === 'c2-u3-q123-opt-b' && renderFiveHetero(90, 46, 23, 'O', ['2', '5'], c, ink.oxygen)}
        {key === 'c2-u3-q123-opt-c' && (
          <g transform="translate(90, 50)">
            <PentRing cx={0} cy={0} r={21} color={c} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-21} y2={-36} color={ink.oxygen} gap={3.2} />
            <text x={0} y={-39} textAnchor="middle" fontSize={11} fill={ink.oxygen} className="chem-text">O</text>
            <line x1={18} y1={-3} x2={30} y2={-7} stroke={c} strokeWidth={1.9} />
          </g>
        )}
        {key === 'c2-u3-q123-opt-d' && (
          <g transform="translate(90, 48)">
            <HexRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
            <circle cx={0} cy={-22} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={0} y={-18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.oxygen} className="chem-text">O</text>
            <circle cx={0} cy={22} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={0} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.oxygen} className="chem-text">O</text>
          </g>
        )}
      </>
    );
  }

  // Q124: P -> H2S, Δ -> ?
  if (key === 'c2-u3-q124-prompt') {
    return wrap(
      460,
      118,
      <>
        <circle cx={96} cy={58} r={16} fill="none" stroke={c} strokeWidth={2} />
        <text x={96} y={64} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">P</text>
        <text x={96} y={92} textAnchor="middle" fontSize={11} fill={ink.muted} className="chem-text">Hexane-2,5-dione (Q122)</text>
        <McqArrow x1={170} x2={330} y={58} top="H₂S" bottom="Δ" colored={colored} topRole="electrons" />
        <text x={390} y={64} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q124-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q124-opt-a' && (
          <g transform="translate(90, 48)">
            <PentRing cx={0} cy={0} r={22} color={c} strokeWidth={1.9} />
            <text x={-16} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.electrons} className="chem-text">S</text>
            <text x={16} y={14} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.electrons} className="chem-text">S</text>
          </g>
        )}
        {key === 'c2-u3-q124-opt-b' && (
          <g transform="translate(90, 46)">
            <PentRing cx={0} cy={0} r={22} rotationDeg={180} color={c} strokeWidth={1.9} />
            <circle cx={0} cy={22} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={0} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink.electrons} className="chem-text">S</text>
            <line x1={21} y1={7} x2={34} y2={13} stroke={c} strokeWidth={1.9} />
            <line x1={-21} y1={7} x2={-34} y2={13} stroke={c} strokeWidth={1.9} />
          </g>
        )}
        {key === 'c2-u3-q124-opt-c' && renderFiveHetero(90, 46, 23, 'S', ['2', '5'], c, ink.electrons)}
        {key === 'c2-u3-q124-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={c} className="chem-text">Me—C(=S)—(CH₂)₂—C(=S)Me</text>
        )}
      </>
    );
  }

  // Q125: 1H-Indene -> (1) O3/Zn, (2) NH3 -> Isoquinoline
  if (key === 'c2-u3-q125-prompt') {
    return wrap(
      460,
      138,
      <>
        <g transform="translate(88, 70)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          {/* Fused cyclopentene ring on right sharing (+22.5, -13) and (+22.5, +13) */}
          <polyline points="22.5,-13 46,-20 56,0 46,20 22.5,13" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          {/* Double bond in cyclopentene */}
          <line x1={42} y1={16} x2={51} y2={-1} stroke={c} strokeWidth={2} />
        </g>
        <McqArrow x1={182} x2={336} y={70} top="(1) O₃ / Zn" bottom="(2) NH₃" colored={colored} topRole="oxygen" bottomRole="nitrogen" />
        <text x={396} y={76} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q125-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q125-opt-a' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={57} cy={-11} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={57} y={-7} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q125-opt-b' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <polyline points="19,-11 42,-17 50,0 42,17 19,11" fill="none" stroke={c} strokeWidth={1.9} />
            <line x1={39} y1={-12} x2={45} y2={0} stroke={c} strokeWidth={1.6} />
            <circle cx={42} cy={17} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={42} y={21} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH</text>
          </g>
        )}
        {key === 'c2-u3-q125-opt-c' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={38.1} cy={22} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={38.1} y={26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q125-opt-d' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <polyline points="19,-11 42,-17 50,0 42,17 19,11" fill="none" stroke={c} strokeWidth={1.9} />
            <circle cx={50} cy={0} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={50} y={4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH</text>
          </g>
        )}
      </>
    );
  }

  // Q126: 2,3,5,6-Tetramethylcyclohexa-1,4-diene -> (1) O3/Zn, (2) NH2-NH2 -> 3,5-dimethylpyrazole
  if (key === 'c2-u3-q126-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(96, 74)">
          <HexRing cx={0} cy={0} r={26} color={c} />
          {/* Two vertical C=C double bonds */}
          <line x1={-17.5} y1={-11} x2={-17.5} y2={11} stroke={c} strokeWidth={2} />
          <line x1={17.5} y1={-11} x2={17.5} y2={11} stroke={c} strokeWidth={2} />
          {/* 4 methyl sticks at C2,C3,C5,C6 */}
          <line x1={-22.5} y1={-13} x2={-38} y2={-22} stroke={c} strokeWidth={2} />
          <line x1={-22.5} y1={13} x2={-38} y2={22} stroke={c} strokeWidth={2} />
          <line x1={22.5} y1={-13} x2={38} y2={-22} stroke={c} strokeWidth={2} />
          <line x1={22.5} y1={13} x2={38} y2={22} stroke={c} strokeWidth={2} />
        </g>
        <McqArrow x1={172} x2={336} y={74} top="(1) O₃ / Zn" bottom="(2) NH₂—NH₂" colored={colored} topRole="oxygen" bottomRole="nitrogen" />
        <text x={396} y={80} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q126-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q126-opt-a' && (
          <g transform="translate(90, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={-19} cy={11} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <circle cx={0} cy={22} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={-19} y={15} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
            <text x={0} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q126-opt-b' && renderFiveHetero(90, 46, 23, 'NH', ['2', '5'], c, ink.nitrogen)}
        {key === 'c2-u3-q126-opt-c' && renderFiveHetero(90, 46, 23, 'PYRAZOLE', ['2', '5'], c, ink.nitrogen)}
        {key === 'c2-u3-q126-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">Acyclic bis-hydrazone</text>
        )}
      </>
    );
  }

  // Q127: Phthalaldehyde + NH2-NH2 -> Phthalazine
  if (key === 'c2-u3-q127-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(88, 74)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <line x1={22.5} y1={-13} x2={40} y2={-22} stroke={c} strokeWidth={2} />
          <line x1={22.5} y1={13} x2={40} y2={22} stroke={c} strokeWidth={2} />
          <text x={44} y={-18} fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">CHO</text>
          <text x={44} y={28} fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={188} x2={334} y={74} top="NH₂—NH₂" bottom="−2 H₂O" colored={colored} topRole="nitrogen" />
        <text x={392} y={80} textAnchor="middle" fontSize={18} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q127-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q127-opt-a' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={57} cy={-11} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <circle cx={57} cy={11} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={57} y={-7} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
            <text x={57} y={15} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q127-opt-b' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <polyline points="19,-11 40,-15 48,0 40,15 19,11" fill="none" stroke={c} strokeWidth={1.9} />
            <circle cx={48} cy={0} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={48} y={4} textAnchor="middle" fontSize={10} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH₂</text>
          </g>
        )}
        {key === 'c2-u3-q127-opt-c' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <polyline points="19,-11 42,-16 50,0 42,16 19,11" fill="none" stroke={c} strokeWidth={1.9} />
            <circle cx={42} cy={16} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <circle cx={50} cy={0} r={6} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={42} y={20} textAnchor="middle" fontSize={10} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH</text>
            <text x={50} y={4} textAnchor="middle" fontSize={10} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q127-opt-d' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={57} cy={-11} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={57} y={-7} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
      </>
    );
  }

  // Q128 & Q129: P + Q -> 1-phenyl-1H-pyrrole
  if (key === 'c2-u3-q128-prompt' || key === 'c2-u3-q129-prompt') {
    const showAmineTrap = key === 'c2-u3-q129-prompt';
    return wrap(
      460,
      138,
      <>
        <circle cx={68} cy={68} r={15} fill="none" stroke={c} strokeWidth={1.9} />
        <text x={68} y={73} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">P</text>
        <text x={98} y={73} textAnchor="middle" fontSize={16} fontWeight={700} fill={ink.muted}>+</text>
        <circle cx={128} cy={68} r={15} fill="none" stroke={c} strokeWidth={1.9} />
        <text x={128} y={73} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">Q</text>
        <McqArrow
          x1={164}
          x2={278}
          y={68}
          top={showAmineTrap ? 'Compare NH₃ vs PhNH₂' : 'Paal–Knorr'}
          bottom="−2 H₂O"
          colored={colored}
          topRole="nitrogen"
          fontSize={12}
        />
        <g transform="translate(332, 68)">
          <HexRing cx={0} cy={0} r={24} aromatic color={c} />
          <line x1={24} y1={0} x2={42} y2={0} stroke={c} strokeWidth={2} />
          <text x={49} y={5} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          {/* Pyrrole fused sideways on right */}
          <polyline points="56,-5 76,-19 94,-9 94,9 76,19 56,5" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
          <line x1={74} y1={-14} x2={89} y2={-6} stroke={c} strokeWidth={1.7} />
          <line x1={74} y1={14} x2={89} y2={6} stroke={c} strokeWidth={1.7} />
        </g>
      </>
    );
  }

  // Q130: Carbonyl + NH3 -> 2,4-dimethyl-1H-pyrrole
  if (key === 'c2-u3-q130-prompt') {
    return wrap(
      460,
      138,
      <>
        <text x={86} y={72} textAnchor="middle" fontSize={15.5} fontWeight={700} fill={c} className="chem-text">Dicarbonyl ?</text>
        <McqArrow x1={154} x2={290} y={70} top="NH₃" bottom="−2 H₂O" colored={colored} topRole="nitrogen" />
        {renderFiveHetero(368, 70, 28, 'NH', ['2', '4'], c, ink.nitrogen)}
      </>
    );
  }
  if (key.startsWith('c2-u3-q130-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q130-opt-a' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">CH₃CO—(CH₂)₂—COCH₃</text>
        )}
        {key === 'c2-u3-q130-opt-b' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={c} className="chem-text">OHC—CH(Me)—CH₂—COMe</text>
        )}
        {key === 'c2-u3-q130-opt-c' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={c} className="chem-text">OHC—CH₂—CH(Me)—COMe</text>
        )}
        {key === 'c2-u3-q130-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={c} className="chem-text">OHC—CH(Me)—CH(Me)—CHO</text>
        )}
      </>
    );
  }

  // Q131: Butan-2-one + Me2NH -> Enamine
  if (key === 'c2-u3-q131-prompt') {
    return wrap(
      460,
      132,
      <>
        <g transform="translate(88, 78)">
          <polyline points="-28,12 0,-6 28,12 52,-6" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-6} y2={-30} color={ink.oxygen} gap={4} />
          <text x={0} y={-35} textAnchor="middle" fontSize={15} fill={ink.oxygen} className="chem-text">O</text>
        </g>
        <McqArrow x1={174} x2={326} y={70} top="Me₂NH" bottom="pH 4.5–6.0" colored={colored} topRole="nitrogen" />
        <text x={392} y={76} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">Enamine ?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q131-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q131-opt-a' && (
          <g transform="translate(80, 62)">
            <polyline points="-34,12 -10,-4 18,12 44,-4" fill="none" stroke={c} strokeWidth={2} />
            <line x1={-9} y1={1} x2={16} y2={16} stroke={c} strokeWidth={1.9} />
            <line x1={-10} y1={-4} x2={-10} y2={-24} stroke={ink.nitrogen} strokeWidth={2} />
            <text x={-10} y={-28} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">NMe₂</text>
          </g>
        )}
        {key === 'c2-u3-q131-opt-b' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={ink.nitrogen} className="chem-text">Me—C(=N⁺Me₂)Et OH⁻</text>
        )}
        {key === 'c2-u3-q131-opt-c' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">Me—C(OH)(NMe₂)—Et</text>
        )}
        {key === 'c2-u3-q131-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">CH₃CH=CHCH₃ + NHMe₂</text>
        )}
      </>
    );
  }

  // Q132: CH3-CHO + Me-NH-NH2 -> CH2=CH-N(Me)-NH2
  if (key === 'c2-u3-q132-prompt') {
    return wrap(
      460,
      124,
      <>
        <text x={82} y={66} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={148} x2={316} y={62} top="Me—NH—NH₂" bottom="(+I at Me—NH—)" colored={colored} topRole="nitrogen" />
        <text x={388} y={67} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q133: Cyclohexanone + pyrrolidine -> P -> (1) CH3-I, (2) H2O/H+ -> Q
  if (key === 'c2-u3-q133-prompt') {
    return wrap(
      460,
      146,
      <>
        <g transform="translate(56, 82)">
          <HexRing cx={0} cy={0} r={22} color={c} />
          <VDoubleBond x={0} y1={-22} y2={-42} color={ink.oxygen} gap={3.6} />
          <text x={0} y={-46} textAnchor="middle" fontSize={14} fill={ink.oxygen} className="chem-text">O</text>
        </g>
        <McqArrow x1={96} x2={198} y={80} top="Pyrrolidine" bottom="pH 5" colored={colored} topRole="nitrogen" fontSize={11.5} />
        <circle cx={220} cy={80} r={13} fill="none" stroke={ink.nitrogen} strokeWidth={1.8} />
        <text x={220} y={85} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.nitrogen} className="chem-text">P</text>
        <McqArrow x1={244} x2={374} y={80} top="(1) CH₃—I" bottom="(2) H₂O / H⁺" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={11.5} />
        <circle cx={402} cy={80} r={13} fill="none" stroke={ink.oxygen} strokeWidth={1.8} />
        <text x={402} y={85} textAnchor="middle" fontSize={14} fontWeight={700} fill={ink.oxygen} className="chem-text">Q</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q133-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q133-opt-a' && (
          <g transform="translate(90, 54)">
            <HexRing cx={0} cy={0} r={21} color={c} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-21} y2={-37} color={ink.oxygen} gap={3.2} />
            <text x={0} y={-40} textAnchor="middle" fontSize={11} fill={ink.oxygen} className="chem-text">O</text>
            <line x1={18} y1={-10} x2={34} y2={-18} stroke={ink.nucleophile} strokeWidth={2} />
          </g>
        )}
        {key === 'c2-u3-q133-opt-b' && (
          <g transform="translate(90, 52)">
            <PentRing cx={0} cy={0} r={21} color={c} strokeWidth={1.9} />
            <line x1={0} y1={-21} x2={0} y2={-36} stroke={c} strokeWidth={1.9} />
            <text x={0} y={-39} textAnchor="middle" fontSize={11} fill={ink.oxygen} className="chem-text">CHO</text>
          </g>
        )}
        {key === 'c2-u3-q133-opt-c' && (
          <g transform="translate(90, 54)">
            <HexRing cx={0} cy={0} r={21} color={c} strokeWidth={1.9} />
            <VDoubleBond x={0} y1={-21} y2={-37} color={ink.oxygen} gap={3.2} />
            <text x={0} y={-40} textAnchor="middle" fontSize={11} fill={ink.oxygen} className="chem-text">O</text>
            <line x1={18} y1={10} x2={34} y2={18} stroke={ink.nucleophile} strokeWidth={2} />
          </g>
        )}
        {key === 'c2-u3-q133-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ink.nitrogen} className="chem-text">N-Methylimine</text>
        )}
      </>
    );
  }

  // Q134: Butan-2-one + NH4Cl / KCN -> α-aminonitrile
  if (key === 'c2-u3-q134-prompt') {
    return wrap(
      460,
      130,
      <>
        <g transform="translate(88, 76)">
          <polyline points="-28,12 0,-6 28,12 52,-6" fill="none" stroke={c} strokeWidth={2.1} strokeLinejoin="round" />
          <VDoubleBond x={0} y1={-6} y2={-30} color={ink.oxygen} gap={4} />
          <text x={0} y={-35} textAnchor="middle" fontSize={15} fill={ink.oxygen} className="chem-text">O</text>
        </g>
        <McqArrow x1={174} x2={326} y={70} top="NH₄Cl / KCN" bottom="(Strecker step 1)" colored={colored} topRole="nitrogen" />
        <text x={392} y={76} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q134-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q134-opt-a' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">Me—C(OH)(CN)—Et</text>
        )}
        {key === 'c2-u3-q134-opt-b' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={ink.nitrogen} className="chem-text">Me—C(NH₂)(CN)—Et</text>
        )}
        {key === 'c2-u3-q134-opt-c' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">Me—C(Cl)(CONH₂)—Et</text>
        )}
        {key === 'c2-u3-q134-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={12} fontWeight={600} fill={c} className="chem-text">Me—C(NH₂)(COOH)—Et</text>
        )}
      </>
    );
  }

  // Q135: Pyruvic acid + (1) NH3 (2 eq), (2) H2/Ni -> Alanine
  if (key === 'c2-u3-q135-prompt') {
    return wrap(
      460,
      132,
      <>
        <g transform="translate(86, 76)">
          <polyline points="-28,12 0,-4 28,12" fill="none" stroke={c} strokeWidth={2.1} />
          <VDoubleBond x={0} y1={-4} y2={-28} color={ink.oxygen} gap={4} />
          <text x={0} y={-33} textAnchor="middle" fontSize={15} fill={ink.oxygen} className="chem-text">O</text>
          <text x={54} y={16} textAnchor="middle" fontSize={14} fontWeight={600} fill={ink.oxygen} className="chem-text">COOH</text>
        </g>
        <McqArrow x1={182} x2={336} y={70} top="(1) NH₃ (2 eq.)" bottom="(2) H₂ / Ni" colored={colored} topRole="nitrogen" bottomRole="hydrogen" />
        <text x={396} y={75} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q136: α-Ketoglutaric acid + (1) NH3, (2) H2/Ni -> Glutamic acid
  if (key === 'c2-u3-q136-prompt') {
    return wrap(
      460,
      136,
      <>
        <g transform="translate(84, 72)">
          <text x={-54} y={-10} fontSize={13.5} fontWeight={600} fill={ink.oxygen} className="chem-text">HO</text>
          <polyline points="-32,-12 -18,-2 -18,-2 4,-14 26,-2 48,-14 68,-2" fill="none" stroke={c} strokeWidth={2} />
          <VDoubleBond x={-18} y1={-2} y2={20} color={ink.oxygen} gap={3.4} />
          <text x={-18} y={33} textAnchor="middle" fontSize={13} fill={ink.oxygen} className="chem-text">O</text>
          <VDoubleBond x={48} y1={-14} y2={-36} color={ink.oxygen} gap={3.4} />
          <text x={48} y={-40} textAnchor="middle" fontSize={13} fill={ink.oxygen} className="chem-text">O</text>
          <text x={72} y={4} fontSize={13} fontWeight={600} fill={ink.oxygen} className="chem-text">COOH</text>
        </g>
        <McqArrow x1={212} x2={346} y={70} top="(1) NH₃" bottom="(2) H₂ / Ni" colored={colored} topRole="nitrogen" bottomRole="hydrogen" />
        <text x={402} y={75} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q136-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q136-opt-a' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={ink.nitrogen} className="chem-text">HOOC—(CH₂)₂—CH(NH₂)COOH</text>
        )}
        {key === 'c2-u3-q136-opt-b' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={c} className="chem-text">HOOC—CH₂—CH(NH₂)COOH</text>
        )}
        {key === 'c2-u3-q136-opt-c' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={c} className="chem-text">H₂NOC—(CH₂)₂—CH(NH₂)COOH</text>
        )}
        {key === 'c2-u3-q136-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={c} className="chem-text">HOOC—(CH₂)₃—NH₂</text>
        )}
      </>
    );
  }

  // Q137: 2-(2-Aminophenyl)acetaldehyde + H+ -> 1H-Indole
  if (key === 'c2-u3-q137-prompt') {
    return wrap(
      460,
      148,
      <>
        <g transform="translate(88, 74)">
          <HexRing cx={0} cy={0} r={26} aromatic color={c} />
          <polyline points="22.5,-13 42,-22 58,-12" fill="none" stroke={c} strokeWidth={2} />
          <text x={62} y={-8} fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">CHO</text>
          <line x1={22.5} y1={13} x2={42} y2={24} stroke={ink.nitrogen} strokeWidth={2} />
          <text x={46} y={29} fontSize={15} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH₂</text>
        </g>
        <McqArrow x1={206} x2={326} y={74} top="H⁺" bottom="−H₂O" colored={colored} topRole="hydrogen" />
        <text x={392} y={80} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }
  if (key.startsWith('c2-u3-q137-opt-')) {
    return wrap(
      180,
      96,
      <>
        {key === 'c2-u3-q137-opt-a' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <polyline points="19,-11 42,-17 50,0 42,17 19,11" fill="none" stroke={c} strokeWidth={1.9} />
            <line x1={39} y1={-12} x2={45} y2={0} stroke={c} strokeWidth={1.6} />
            <circle cx={42} cy={17} r={7} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={42} y={21} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ink.nitrogen} className="chem-text">NH</text>
          </g>
        )}
        {key === 'c2-u3-q137-opt-b' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={38.1} cy={22} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={38.1} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q137-opt-c' && (
          <g transform="translate(68, 48)">
            <HexRing cx={0} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <HexRing cx={38.1} cy={0} r={22} aromatic color={c} strokeWidth={1.9} />
            <circle cx={57} cy={-11} r={6.5} fill="var(--mcq-plate-fill, #FBF8F3)" />
            <text x={57} y={-7} textAnchor="middle" fontSize={11} fontWeight={700} fill={ink.nitrogen} className="chem-text">N</text>
          </g>
        )}
        {key === 'c2-u3-q137-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={c} className="chem-text">Cyclic Carbinolamine</text>
        )}
      </>
    );
  }

  // Q138: CH3-CHO + NH4Cl/KCN -> P -> H3O+ -> Q
  if (key === 'c2-u3-q138-prompt') {
    return wrap(
      460,
      124,
      <>
        <text x={66} y={66} textAnchor="middle" fontSize={15.5} fontWeight={700} fill={c} className="chem-text">CH₃—CHO</text>
        <McqArrow x1={122} x2={224} y={62} top="NH₄Cl / KCN" colored={colored} topRole="nitrogen" fontSize={11.5} />
        <circle cx={248} cy={62} r={14} fill="none" stroke={ink.nitrogen} strokeWidth={1.8} />
        <text x={248} y={67} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.nitrogen} className="chem-text">P</text>
        <McqArrow x1={272} x2={370} y={62} top="H₃O⁺" colored={colored} topRole="hydrogen" fontSize={12} />
        <circle cx={398} cy={62} r={14} fill="none" stroke={ink.oxygen} strokeWidth={1.8} />
        <text x={398} y={67} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">Q</text>
      </>
    );
  }

  // Q139: Glycolaldehyde + 1 eq PhNHNH2
  if (key === 'c2-u3-q139-prompt') {
    return wrap(
      460,
      126,
      <>
        <g transform="translate(86, 46)">
          <text x={0} y={0} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">CHO</text>
          <line x1={0} y1={8} x2={0} y2={26} stroke={c} strokeWidth={2} />
          <text x={0} y={42} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">CH₂OH</text>
        </g>
        <McqArrow x1={154} x2={322} y={62} top="PhNHNH₂" bottom="(1 eq.)" colored={colored} topRole="nitrogen" />
        <text x={390} y={67} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Q140: Glycolaldehyde + 3 eq PhNHNH2 -> Osazone
  if (key === 'c2-u3-q140-prompt') {
    return wrap(
      460,
      126,
      <>
        <g transform="translate(86, 46)">
          <text x={0} y={0} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink.oxygen} className="chem-text">CHO</text>
          <line x1={0} y1={8} x2={0} y2={26} stroke={c} strokeWidth={2} />
          <text x={0} y={42} textAnchor="middle" fontSize={15} fontWeight={700} fill={c} className="chem-text">CH₂OH</text>
        </g>
        <McqArrow x1={154} x2={322} y={62} top="PhNHNH₂" bottom="(3 eq.)" colored={colored} topRole="nitrogen" />
        <text x={390} y={67} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">Osazone ?</text>
      </>
    );
  }

  // Q141 / Q142 / Q143: D-Glucose, D-Fructose, D-Mannose + 3 eq PhNHNH2
  if (
    key === 'c2-u3-q141-prompt' ||
    key === 'c2-u3-q142-prompt' ||
    key === 'c2-u3-q143-prompt'
  ) {
    const sugarName =
      key === 'c2-u3-q141-prompt'
        ? 'D-Glucose'
        : key === 'c2-u3-q142-prompt'
          ? 'D-Fructose'
          : 'D-Mannose';
    const sugarSub =
      key === 'c2-u3-q141-prompt'
        ? 'Aldohexose (C2-OH right)'
        : key === 'c2-u3-q142-prompt'
          ? '2-Ketohexose (same C3–C6)'
          : 'C2 Epimer (C2-OH left)';
    return wrap(
      460,
      126,
      <>
        <text x={96} y={60} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="chem-text">{sugarName}</text>
        <text x={96} y={80} textAnchor="middle" fontSize={11} fill={ink.muted} className="chem-text">{sugarSub}</text>
        <McqArrow x1={174} x2={326} y={62} top="PhNHNH₂" bottom="(3 eq.)" colored={colored} topRole="nitrogen" />
        <text x={392} y={67} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink.muted} className="chem-text">?</text>
      </>
    );
  }

  // Fallback compact summary card for -sol audit via <McqVisual />
  if (key.endsWith('-sol')) {
    const solSummaries: Record<string, [string, string, string]> = {
      'c2-u3-q119-sol': ['CH₃—CHO', 'NH₂—Z (1–7, pH 5)', 'CH₃CH=N—NHCONH₂ (⑦)'],
      'c2-u3-q120-sol': ['Tetramethyl-triene', '(1) O₃/H₂O₂, Δ (2) 1–7', '2 Me₂CO + 6 CO₂'],
      'c2-u3-q121-sol': ['Butan-2-one', 'NH₂—OH / H⁺', '2 Oximes (syn & anti)'],
      'c2-u3-q122-sol': ['1,2-Me₂-cyclobutene', 'O₃/Zn → (NH₄)₂CO₃, Δ', '2,5-Me₂-pyrrole'],
      'c2-u3-q123-sol': ['Hexane-2,5-dione', 'Conc. H₂SO₄ or P₂O₅', '2,5-Me₂-furan'],
      'c2-u3-q124-sol': ['Hexane-2,5-dione', 'H₂S / Δ', '2,5-Me₂-thiophene'],
      'c2-u3-q125-sol': ['1H-Indene', '(1) O₃/Zn (2) NH₃', 'Isoquinoline (6,6-ring)'],
      'c2-u3-q126-sol': ['Me₄-1,4-cyclohexadiene', '(1) O₃/Zn (2) N₂H₄', '3,5-Me₂-pyrazole'],
      'c2-u3-q127-sol': ['Phthalaldehyde', 'NH₂—NH₂', 'Phthalazine'],
      'c2-u3-q128-sol': ['PhNH₂ + Succinaldehyde', 'Paal–Knorr (−2 H₂O)', '1-Phenyl-1H-pyrrole'],
      'c2-u3-q129-sol': ['Butane-1,4-dial', 'PhNH₂ vs NH₃', 'N-Ph requires PhNH₂'],
      'c2-u3-q130-sol': ['2-Me-4-oxopentanal', 'NH₃ (−2 H₂O)', '2,4-Me₂-1H-pyrrole'],
      'c2-u3-q131-sol': ['Butan-2-one', 'Me₂NH (pH 5)', 'Me—C(NMe₂)=CH—Me'],
      'c2-u3-q132-sol': ['CH₃—CHO', 'Me—NH—NH₂ (+I)', 'CH₂=CH—N(Me)NH₂'],
      'c2-u3-q133-sol': ['Cyclohexanone', 'Pyrrolidine→MeI→H₃O⁺', '2-Me-cyclohexanone'],
      'c2-u3-q134-sol': ['Butan-2-one', 'NH₄Cl / KCN', '2-NH₂-2-Me-butanenitrile'],
      'c2-u3-q135-sol': ['Pyruvic acid', '2 eq NH₃ → H₂/Ni', 'Alanine'],
      'c2-u3-q136-sol': ['α-Ketoglutaric acid', 'NH₃ → H₂/Ni', 'Glutamic acid'],
      'c2-u3-q137-sol': ['o-H₂N-Ph-CH₂CHO', 'H⁺ (−H₂O)', '1H-Indole'],
      'c2-u3-q138-sol': ['CH₃—CHO', 'NH₄Cl/KCN → H₃O⁺', 'Alanine'],
      'c2-u3-q139-sol': ['HOCH₂—CHO', 'PhNHNH₂ (1 eq.)', 'HOCH₂—CH=N—NHPh'],
      'c2-u3-q140-sol': ['HOCH₂—CHO', 'PhNHNH₂ (3 eq.)', 'Glyoxal Osazone'],
      'c2-u3-q141-sol': ['D-Glucose', 'PhNHNH₂ (3 eq.)', 'D-Glucosazone'],
      'c2-u3-q142-sol': ['D-Fructose', 'PhNHNH₂ (3 eq.)', 'Same D-Glucosazone'],
      'c2-u3-q143-sol': ['D-Mannose', 'PhNHNH₂ (3 eq.)', 'Same D-Glucosazone'],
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

  // Silence unused HDoubleBond if unneeded directly
  void HDoubleBond;

  return null;
}
