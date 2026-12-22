import React from 'react';
import {
  HexRing,
  McqArrow,
  McqSurfaceBg,
  VDoubleBond,
  getMcqInk,
} from './McqSvgPrimitives';
import { renderVisualPartA } from './McqVisualsPartA';
import { renderVisualBackfillA } from './McqVisualsBackfillA';
import { renderVisualBackfillB } from './McqVisualsBackfillB';
import { renderVisualBackfillC } from './McqVisualsBackfillC';
import { renderVisualPage2A } from './McqVisualsPage2A';
import { renderVisualPage2B } from './McqVisualsPage2B';
import { renderVisualPage3A } from './McqVisualsPage3A';
import { renderVisualPage3B } from './McqVisualsPage3B';
import { renderVisualUnit5To6 } from './McqVisualsUnit5To6';
import { renderVisualUnit7 } from './McqVisualsUnit7';
import { renderVisualUnit8 } from './McqVisualsUnit8';
import { renderVisualUnit9Part1 } from './McqVisualsUnit9Part1';
import { renderVisualUnit9Part2 } from './McqVisualsUnit9Part2';
import { renderVisualPyqPart1 } from './McqVisualsPyqPart1';
import { renderVisualPyqPart2 } from './McqVisualsPyqPart2';
import { renderVisualPyqPart3 } from './McqVisualsPyqPart3';
import { renderVisualPyqPart4 } from './McqVisualsPyqPart4';
import { renderVisualPyqPart5 } from './McqVisualsPyqPart5';
import { renderVisualPyqPart6 } from './McqVisualsPyqPart6';
import { renderVisualC2Unit1 } from './McqVisualsC2Unit1';
import { renderVisualC2Unit1Part2 } from './McqVisualsC2Unit1Part2';
import { renderVisualC2Unit2 } from './McqVisualsC2Unit2';
import { renderVisualC2Unit3 } from './McqVisualsC2Unit3';
import { renderVisualC2Unit4 } from './McqVisualsC2Unit4';

function renderVisualPartB(
  key: string,
  colored: boolean
): React.ReactElement | null {
  const ink = getMcqInk(colored);

  /* ==================== Q53–Q54: CH3MgCl + O2 (1:1 vs 2:1) ==================== */
  if (key === 'q53-prompt') {
    return (
      <svg viewBox="0 0 500 132" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={132} />
        <g transform="translate(46, 44)">
          <text x={0} y={6} fill={ink.nucleophile} fontSize={17} className="chem-text">CH₃MgCl + O₂</text>
          <text x={22} y={24} fill={ink.muted} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1 : 1</text>
          <McqArrow x1={146} x2={262} y={2} top="then H₂O" colored={colored} topRole="hydrogen" fontSize={12.5} />
          <text x={294} y={7} fill={ink.muted} fontSize={17} fontWeight={700} className="chem-text">Product 1 ?</text>
        </g>
        <g transform="translate(46, 98)">
          <text x={0} y={6} fill={ink.nucleophile} fontSize={17} className="chem-text">CH₃MgCl + O₂</text>
          <text x={22} y={24} fill={ink.muted} fontSize={12.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>2 : 1</text>
          <McqArrow x1={146} x2={262} y={2} top="then H₂O" colored={colored} topRole="hydrogen" fontSize={12.5} />
          <text x={294} y={7} fill={ink.muted} fontSize={17} fontWeight={700} className="chem-text">Product 2 ?</text>
        </g>
      </svg>
    );
  }
  if (key === 'q53-sol') {
    return (
      <svg viewBox="0 0 640 134" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={134} />
        <g transform="translate(36, 42)" fontSize={15} className="chem-text">
          <text x={0} y={4}><tspan fill={ink.nucleophile}>CH₃MgCl</tspan><tspan fill={ink.muted}> + </tspan><tspan fill={ink.oxygen}>O=O</tspan><tspan fill={ink.muted}> (1:1)</tspan></text>
          <McqArrow x1={194} x2={284} y={0} top="H₂O" colored={true} topRole="hydrogen" fontSize={12} />
          <text x={300} y={4}><tspan fill={ink.nucleophile}>CH₃</tspan><tspan fill={ink.oxygen}>—O—O</tspan><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.nitrogen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (Hydroperoxide ✓)</tspan></text>
        </g>
        <g transform="translate(36, 96)" fontSize={15} className="chem-text">
          <text x={0} y={4}><tspan fill={ink.nucleophile}>2 CH₃MgCl</tspan><tspan fill={ink.muted}> + </tspan><tspan fill={ink.oxygen}>O₂</tspan><tspan fill={ink.muted}> (2:1)</tspan></text>
          <McqArrow x1={194} x2={284} y={0} top="O–O cleave" bottom="H₂O" colored={true} topRole="electrons" bottomRole="hydrogen" fontSize={11.5} />
          <text x={300} y={4}><tspan fill={ink.nucleophile}>2 CH₃</tspan><tspan fill={ink.oxygen}>—O</tspan><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.nitrogen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (2 mol Methanol ✓)</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q65: tert-Butyl Chloride + CH3MgCl (E2) ==================== */
  if (key === 'q65-prompt') {
    return (
      <svg viewBox="0 0 460 128" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={128} />
        <text x={58} y={70} fill={ink.nucleophile} fontSize={17.5} className="chem-text">CH₃MgCl</text>
        <text x={148} y={70} fill={ink.muted} fontSize={18} fontWeight={700}>+</text>
        {/* Exact slide orientation: t-Bu—Cl */}
        <g transform="translate(204, 64)">
          <line x1={0} y1={0} x2={-24} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-16} y2={-24} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-16} y2={24} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={28} y2={0} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={32} y={6} fill={ink.oxygen} fontSize={17.5} className="chem-text">Cl</text>
        </g>
        <McqArrow x1={274} x2={376} y={64} colored={colored} />
        <text x={410} y={70} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q65-opt-')) {
    return (
      <svg viewBox="0 0 180 96" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {key === 'q65-opt-a' && (
          <g transform="translate(56, 48)">
            <line x1={0} y1={0} x2={-16} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={-16} y2={22} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={-3} x2={28} y2={-3} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={3} x2={28} y2={3} stroke={ink.carbon} strokeWidth={2.1} />
            <text x={40} y={5} fill={ink.hydrogen} fontSize={14} className="chem-text">+ CH₄↑</text>
          </g>
        )}
        {key === 'q65-opt-b' && (
          <g transform="translate(90, 48)">
            <line x1={0} y1={0} x2={-24} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={0} y2={-24} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={0} y2={24} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={24} y2={0} stroke={ink.nucleophile} strokeWidth={2.1} />
          </g>
        )}
        {key === 'q65-opt-c' && (
          <g transform="translate(80, 48)">
            <line x1={0} y1={0} x2={-24} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={-14} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={-14} y2={22} stroke={ink.carbon} strokeWidth={2.1} />
            <line x1={0} y1={0} x2={22} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
            <text x={26} y={5} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          </g>
        )}
        {key === 'q65-opt-d' && (
          <text x={90} y={52} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>No Reaction</text>
        )}
      </svg>
    );
  }
  if (key === 'q65-sol') {
    return (
      <svg viewBox="0 0 620 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={620} height={132} />
        <text x={42} y={70} fill={ink.nucleophile} fontSize={16.5} className="chem-text">CH₃ᵟ⁻</text>
        <text x={106} y={70} fill={ink.muted} fontSize={16}>+</text>
        <g transform="translate(174, 66)">
          <line x1={0} y1={0} x2={-24} y2={0} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={-16} y2={-24} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-44} y={-24} fill={ink.hydrogen} fontSize={13} className="chem-text">H—</text>
          <line x1={0} y1={0} x2={-16} y2={24} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={0} x2={26} y2={0} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={30} y={5} fill={ink.oxygen} fontSize={16} className="chem-text">Cl</text>
          <text x={0} y={40} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>3° halide (Sₙ2 blocked)</text>
        </g>
        <McqArrow x1={246} x2={376} y={66} top="E2 Elimination" bottom="−MgCl₂" colored={true} topRole="electrons" bottomRole="oxygen" fontSize={12.5} />
        <g transform="translate(432, 66)">
          <line x1={0} y1={0} x2={-16} y2={-22} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={0} x2={-16} y2={22} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={-3} x2={30} y2={-3} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={0} y1={3} x2={30} y2={3} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={44} y={5} fontSize={16} className="chem-text"><tspan fill={ink.muted}>+ </tspan><tspan fill={ink.nucleophile}>CH₃</tspan><tspan fill={ink.hydrogen}>H↑</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q67: 3-Bromobenzyl Chloride + CH3MgCl ==================== */
  if (key === 'q67-prompt') {
    return (
      <svg viewBox="0 0 490 156" className="block w-full max-w-[490px] h-auto mx-auto select-none">
        <McqSurfaceBg width={490} height={156} />
        <text x={44} y={80} fill={ink.nucleophile} fontSize={17.5} className="chem-text">CH₃MgCl</text>
        <text x={134} y={80} fill={ink.muted} fontSize={18} fontWeight={700}>+</text>
        {/* Exact orientation: pointy-top benzene with —CH2Cl upper-right and —Br bottom */}
        <g transform="translate(204, 72)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <polyline points="22.5,-13 46,-26 68,-14" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <text x={71} y={-8} fill={ink.oxygen} fontSize={17} className="chem-text">Cl</text>
          <line x1={0} y1={26} x2={0} y2={48} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-9} y={64} fill={ink.oxygen} fontSize={17} className="chem-text">Br</text>
        </g>
        <McqArrow x1={314} x2={412} y={74} colored={colored} />
        <text x={446} y={80} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q67-opt-')) {
    return (
      <svg viewBox="0 0 180 120" className="block w-full max-w-[168px] h-auto mx-auto select-none">
        {key === 'q67-opt-d' ? (
          <text x={90} y={64} textAnchor="middle" fill={ink.muted} fontSize={14} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>No Reaction</text>
        ) : (
          <g transform="translate(74, 54)">
            <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={1.9} />
            {key === 'q67-opt-a' && (
              <>
                <polyline points="19,-11 40,-23 62,-11" fill="none" stroke={ink.carbon} strokeWidth={2} />
                <line x1={40} y1={-23} x2={62} y2={-11} stroke={ink.nucleophile} strokeWidth={2} />
                <line x1={0} y1={22} x2={0} y2={40} stroke={ink.carbon} strokeWidth={2} />
                <text x={-8} y={54} fill={ink.oxygen} fontSize={14} className="chem-text">Br</text>
              </>
            )}
            {key === 'q67-opt-b' && (
              <>
                <polyline points="19,-11 40,-23 58,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
                <text x={61} y={-8} fill={ink.oxygen} fontSize={13.5} className="chem-text">Cl</text>
                <line x1={0} y1={22} x2={0} y2={40} stroke={ink.nucleophile} strokeWidth={2} />
                <text x={-12} y={54} fill={ink.nucleophile} fontSize={13.5} className="chem-text">CH₃</text>
              </>
            )}
            {key === 'q67-opt-c' && (
              <>
                <polyline points="19,-11 40,-23 62,-11" fill="none" stroke={ink.nucleophile} strokeWidth={2} />
                <line x1={0} y1={22} x2={0} y2={40} stroke={ink.nucleophile} strokeWidth={2} />
                <text x={-12} y={54} fill={ink.nucleophile} fontSize={13.5} className="chem-text">CH₃</text>
              </>
            )}
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q67-sol') {
    return (
      <svg viewBox="0 0 600 150" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={150} />
        <g transform="translate(106, 70)">
          <HexRing cx={0} cy={0} r={25} aromatic color={ink.carbon} />
          <polyline points="22,-12.5 44,-25 66,-12.5" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <text x={69} y={-7} fill={ink.oxygen} fontSize={16} className="chem-text">Cl</text>
          <text x={68} y={-32} fill={ink.nitrogen} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Benzylic sp³ (Sₙ2 ✓)</text>
          <line x1={0} y1={25} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-8} y={60} fill={ink.oxygen} fontSize={16} className="chem-text">Br</text>
          <text x={38} y={58} fill={ink.muted} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Aryl sp² (inert)</text>
        </g>
        <McqArrow x1={242} x2={376} y={70} top="CH₃MgCl (Sₙ2)" bottom="−MgCl₂" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={12.5} />
        <g transform="translate(454, 70)">
          <HexRing cx={0} cy={0} r={25} aromatic color={ink.carbon} />
          <line x1={22} y1={-12.5} x2={44} y2={-25} stroke={ink.carbon} strokeWidth={2.2} />
          <line x1={44} y1={-25} x2={68} y2={-11} stroke={ink.nucleophile} strokeWidth={2.4} />
          <text x={72} y={-6} fill={ink.nucleophile} fontSize={14} className="chem-text">CH₃</text>
          <line x1={0} y1={25} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-8} y={60} fill={ink.oxygen} fontSize={16} className="chem-text">Br</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q82: 1-Bromo-4-chlorobenzene -> Ph-D ==================== */
  if (key === 'q82-prompt' || key === 'q82-sol') {
    const isSol = key === 'q82-sol';
    return (
      <svg viewBox="0 0 560 166" className="block w-full max-w-[560px] h-auto mx-auto select-none">
        <McqSurfaceBg width={560} height={166} />
        <g transform="translate(102, 84)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <line x1={0} y1={-26} x2={0} y2={-48} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-9} y={-52} fill={ink.oxygen} fontSize={17} className="chem-text">Br</text>
          <line x1={0} y1={26} x2={0} y2={48} stroke={ink.carbon} strokeWidth={2.1} />
          <text x={-8} y={64} fill={ink.muted} fontSize={17} className="chem-text">Cl</text>
          {isSol && <text x={32} y={-52} fill={ink.nitrogen} fontSize={10.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Weaker bond (reacts 1st)</text>}
        </g>
        <McqArrow
          x1={174}
          x2={376}
          y={84}
          top2={isSol ? '(1) 1 eq Mg/Et₂O, (2) D₂O' : 'Reagent sequence ??'}
          top={isSol ? '(3) Mg/Et₂O, (4) H₂O' : undefined}
          colored={colored || isSol}
          topRole="nucleophile"
          fontSize={12.5}
        />
        <g transform="translate(454, 84)">
          <HexRing cx={0} cy={0} r={26} aromatic color={ink.carbon} />
          <line x1={0} y1={-26} x2={0} y2={-48} stroke={ink.hydrogen} strokeWidth={2.2} />
          <text x={-6} y={-52} fill={ink.hydrogen} fontSize={17} className="chem-text">D</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q84: Di-tert-butyl Ketone + i-PrMgCl ==================== */
  if (key === 'q84-prompt') {
    return (
      <svg viewBox="0 0 540 150" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={150} />
        <g transform="translate(100, 92)">
          {/* Di-tert-butyl ketone exact orientation */}
          <polyline points="-28,12 0,-4 28,12" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <VDoubleBond x={0} y1={-6} y2={-34} color={ink.oxygen} />
          <text x={-7} y={-38} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          {/* Left t-Bu */}
          <line x1={-28} y1={12} x2={-44} y2={-2} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-28} y1={12} x2={-44} y2={28} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={-28} y1={12} x2={-28} y2={34} stroke={ink.carbon} strokeWidth={2.1} />
          {/* Right t-Bu */}
          <line x1={28} y1={12} x2={44} y2={-2} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={28} y1={12} x2={44} y2={28} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={28} y1={12} x2={28} y2={34} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
        <McqArrow x1={174} x2={364} y={84} top="(1) (CH₃)₂CH—MgCl" bottom="(2) NH₄Cl" colored={colored} topRole="nucleophile" bottomRole="hydrogen" fontSize={13} />
        <text x={452} y={90} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Alcohol + Alkene</text>
      </svg>
    );
  }
  if (key.startsWith('q84-opt-')) {
    return (
      <svg viewBox="0 0 210 96" className="block w-full max-w-[196px] h-auto mx-auto select-none">
        {key === 'q84-opt-a' && (
          <g transform="translate(62, 54)">
            <polyline points="-22,10 0,-4 22,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-4} x2={0} y2={-24} stroke={ink.oxygen} strokeWidth={2} />
            <text x={-8} y={-28} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={-22} y1={10} x2={-34} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={-22} y1={10} x2={-34} y2={24} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={-22} y1={10} x2={-22} y2={26} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={22} y1={10} x2={34} y2={0} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={22} y1={10} x2={34} y2={24} stroke={ink.carbon} strokeWidth={1.9} />
            <line x1={22} y1={10} x2={22} y2={26} stroke={ink.carbon} strokeWidth={1.9} />
            <text x={54} y={6} fill={ink.muted} fontSize={15} fontWeight={700}>+</text>
            {/* Propene */}
            <polyline points="74,8 96,-6 118,8" fill="none" stroke={ink.nucleophile} strokeWidth={2} />
            <line x1={96} y1={0} x2={116} y2={13} stroke={ink.nucleophile} strokeWidth={1.9} />
          </g>
        )}
        {key === 'q84-opt-b' && (
          <g transform="translate(64, 54)">
            <polyline points="-22,10 0,-4 22,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-4} x2={-12} y2={-22} stroke={ink.oxygen} strokeWidth={2} />
            <text x={-26} y={-24} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <line x1={0} y1={-4} x2={14} y2={-22} stroke={ink.nucleophile} strokeWidth={2} />
            <text x={15} y={-24} fill={ink.nucleophile} fontSize={11.5} className="chem-text">i-Pr</text>
            <text x={54} y={6} fill={ink.muted} fontSize={13} className="chem-text">+ C₃H₈</text>
          </g>
        )}
        {key === 'q84-opt-c' && (
          <g transform="translate(62, 54)">
            <polyline points="-22,10 0,-4 22,10" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={0} y1={-4} x2={0} y2={-24} stroke={ink.oxygen} strokeWidth={2} />
            <text x={-8} y={-28} fontSize={13} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={44} y={6} fill={ink.muted} fontSize={14} className="chem-text">+ CH₂=CH₂</text>
          </g>
        )}
        {key === 'q84-opt-d' && (
          <text x={105} y={52} textAnchor="middle" fill={ink.carbon} fontSize={13.5} className="chem-text">t-BuOH + (CH₃)₂C=CH₂</text>
        )}
      </svg>
    );
  }
  if (key === 'q84-sol') {
    return (
      <svg viewBox="0 0 640 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={144} />
        <g transform="translate(76, 86)">
          <polyline points="-24,10 0,-4 24,10" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={0} y1={-6} y2={-30} color={ink.oxygen} gap={3.6} />
          <text x={-6} y={-34} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={-44} y={24} fill={ink.carbon} fontSize={12.5} className="chem-text">t-Bu</text>
          <text x={20} y={24} fill={ink.carbon} fontSize={12.5} className="chem-text">t-Bu</text>
        </g>
        <McqArrow x1={146} x2={316} y={76} top="β-H⁻ transfer (6-ring TS)" bottom="from i-PrMgCl, NH₄Cl" colored={true} topRole="electrons" bottomRole="nucleophile" fontSize={12} />
        <g transform="translate(394, 86)">
          <polyline points="-24,10 0,-4 24,10" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={0} y1={-4} x2={-12} y2={-26} stroke={ink.oxygen} strokeWidth={2} />
          <text x={-26} y={-30} fontSize={14} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={-4} x2={12} y2={-26} stroke={ink.electrons} strokeWidth={2} />
          <text x={14} y={-28} fill={ink.electrons} fontSize={14} className="chem-text">H</text>
          <text x={-44} y={24} fill={ink.carbon} fontSize={12.5} className="chem-text">t-Bu</text>
          <text x={20} y={24} fill={ink.carbon} fontSize={12.5} className="chem-text">t-Bu</text>
        </g>
        <text x={474} y={84} fill={ink.muted} fontSize={18} fontWeight={700}>+</text>
        <g transform="translate(506, 84)">
          <polyline points="0,8 28,-8 56,8" fill="none" stroke={ink.nucleophile} strokeWidth={2.3} />
          <line x1={28} y1={-2} x2={54} y2={13} stroke={ink.nucleophile} strokeWidth={2.1} />
          <text x={28} y={32} textAnchor="middle" fill={ink.nucleophile} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Propene</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q102: Retrosynthesis of 2-Phenylbutan-2-ol ==================== */
  if (key === 'q102-prompt') {
    return (
      <svg viewBox="0 0 500 138" className="block w-full max-w-[500px] h-auto mx-auto select-none">
        <McqSurfaceBg width={500} height={138} />
        <text x={128} y={72} textAnchor="middle" fill={ink.carbon} fontSize={15.5} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>
          Carbonyl + RMgX
        </text>
        <McqArrow x1={222} x2={330} y={66} bottom="then H₂O" colored={colored} bottomRole="hydrogen" />
        {/* Exact target orientation: OH straight UP, Ph straight DOWN, Me down-left, Et down-right + up-right */}
        <g transform="translate(402, 74)">
          <line x1={0} y1={0} x2={-26} y2={14} stroke={ink.carbon} strokeWidth={2.2} />
          <polyline points="0,0 26,14 52,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={0} y1={0} x2={0} y2={-26} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-9} y={-30} fontSize={16.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={0} x2={0} y2={26} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-10} y={44} fill={ink.carbon} fontSize={16.5} className="chem-text">Ph</text>
        </g>
      </svg>
    );
  }
  if (key.startsWith('q102-opt-')) {
    return (
      <svg viewBox="0 0 210 88" className="block w-full max-w-[196px] h-auto mx-auto select-none">
        {key === 'q102-opt-a' && (
          <g transform="translate(22, 56)">
            <polyline points="0,8 22,-6 44,8 66,-6" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={22} y1={-8} y2={-28} color={ink.oxygen} gap={3.4} />
            <text x={17} y={-31} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={82} y={2} fill={ink.nucleophile} fontSize={14} className="chem-text">+ PhMgBr</text>
          </g>
        )}
        {key === 'q102-opt-b' && (
          <g transform="translate(22, 56)">
            <text x={0} y={4} fill={ink.carbon} fontSize={14} className="chem-text">Ph</text>
            <polyline points="20,-2 38,-12 56,-2" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={38} y1={-14} y2={-32} color={ink.oxygen} gap={3.4} />
            <text x={33} y={-35} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={72} y={2} fill={ink.nucleophile} fontSize={14} className="chem-text">+ EtMgBr</text>
          </g>
        )}
        {key === 'q102-opt-c' && (
          <g transform="translate(18, 56)">
            <text x={0} y={4} fill={ink.carbon} fontSize={14} className="chem-text">Ph</text>
            <polyline points="20,-2 38,-12 56,-2 72,-12" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={38} y1={-14} y2={-32} color={ink.oxygen} gap={3.4} />
            <text x={33} y={-35} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={84} y={2} fill={ink.nucleophile} fontSize={14} className="chem-text">+ MeMgBr</text>
          </g>
        )}
        {key === 'q102-opt-d' && (
          <g transform="translate(18, 56)">
            <text x={0} y={4} fill={ink.carbon} fontSize={14} className="chem-text">Ph—CHO</text>
            <text x={76} y={4} fill={ink.nucleophile} fontSize={13.5} className="chem-text">+ s-BuMgBr</text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q102-sol') {
    return (
      <svg viewBox="0 0 640 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={144} />
        <g transform="translate(116, 78)">
          <line x1={0} y1={0} x2={-28} y2={16} stroke={ink.nitrogen} strokeWidth={2.5} />
          <polyline points="0,0 28,16 56,0" fill="none" stroke={ink.electrons} strokeWidth={2.5} />
          <line x1={0} y1={0} x2={0} y2={-28} stroke={ink.oxygen} strokeWidth={2.3} />
          <text x={-10} y={-32} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={0} x2={0} y2={28} stroke={ink.nucleophile} strokeWidth={2.5} />
          <text x={-10} y={46} fill={ink.nucleophile} fontSize={16} className="chem-text">Ph</text>
          <text x={-52} y={24} fill={ink.nitrogen} fontSize={12} fontWeight={700}>Me</text>
          <text x={58} y={6} fill={ink.electrons} fontSize={12} fontWeight={700}>Et</text>
        </g>
        <g transform="translate(260, 42)" fontSize={13.5} style={{ fontFamily: 'var(--font-ui)' }} fontWeight={600}>
          <text x={0} y={0} fill={ink.nucleophile}>① Break C–Ph → Butan-2-one + PhMgBr ✓ (A)</text>
          <text x={0} y={32} fill={ink.electrons}>② Break C–Et → Acetophenone + EtMgBr ✓ (B)</text>
          <text x={0} y={64} fill={ink.nitrogen}>③ Break C–Me → Propiophenone + MeMgBr ✓ (C)</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q88–Q90: LAH on N-Substrates ==================== */
  if (key === 'q88-prompt') {
    return (
      <svg viewBox="0 0 470 116" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={116} />
        <text x={102} y={62} textAnchor="middle" fill={ink.nitrogen} fontSize={16} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>R—NO₂ / N₃ / NC / CN</text>
        <McqArrow x1={210} x2={336} y={56} top="(1) LiAlH₄" bottom="(2) H₂O" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={404} y={62} textAnchor="middle" fill={ink.carbon} fontSize={15} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>1° Amine ?</text>
      </svg>
    );
  }
  if (key === 'q88-sol') {
    return (
      <svg viewBox="0 0 640 144" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={144} />
        <g transform="translate(44, 42)" fontSize={15} className="chem-text">
          <text x={0} y={0}><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.nitrogen}>NO₂</tspan><tspan fill={ink.arrow}> → </tspan><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.nitrogen}>NH₂</tspan><tspan fill={ink.nitrogen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (1° ✓)</tspan></text>
          <text x={320} y={0}><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.nitrogen}>N₃</tspan><tspan fill={ink.arrow}> → </tspan><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.nitrogen}>NH₂ + N₂↑</tspan><tspan fill={ink.nitrogen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (1° ✓)</tspan></text>
          <text x={0} y={56}><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.nitrogen}>C≡N</tspan><tspan fill={ink.arrow}> → </tspan><tspan fill={ink.carbon}>R—CH₂—</tspan><tspan fill={ink.nitrogen}>NH₂</tspan><tspan fill={ink.nitrogen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (1° ✓)</tspan></text>
          <text x={320} y={56}><tspan fill={ink.carbon}>R—</tspan><tspan fill={ink.oxygen}>N≡C</tspan><tspan fill={ink.arrow}> → </tspan><tspan fill={ink.oxygen}>R—NH—CH₃</tspan><tspan fill={ink.oxygen} fontSize={12} style={{ fontFamily: 'var(--font-ui)' }}>  (2° ✕)</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q91: N,N-Dimethylpropanamide + LAH / B2H6 ==================== */
  if (key === 'q91-prompt') {
    return (
      <svg viewBox="0 0 470 132" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={132} />
        <g transform="translate(64, 62)">
          {/* Exact slide orientation: up-right, down-right (with =O down), up-right to N with 2 methyl sticks */}
          <polyline points="0,10 26,-8 52,10 78,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <VDoubleBond x={52} y1={12} y2={38} color={ink.oxygen} />
          <text x={45} y={54} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          <text x={80} y={0} fill={ink.nitrogen} fontSize={18} className="chem-text">N</text>
          <line x1={98} y1={-10} x2={116} y2={-22} stroke={ink.carbon} strokeWidth={2.1} />
          <line x1={98} y1={-4} x2={116} y2={8} stroke={ink.carbon} strokeWidth={2.1} />
        </g>
        <McqArrow x1={212} x2={346} y={64} top="LiAlH₄" bottom="or B₂H₆" colored={colored} topRole="nucleophile" bottomRole="nitrogen" />
        <text x={386} y={70} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q91-opt-')) {
    return (
      <svg viewBox="0 0 185 96" className="block w-full max-w-[174px] h-auto mx-auto select-none">
        {key === 'q91-opt-a' && (
          <g transform="translate(26, 52)">
            <polyline points="0,10 24,-6 48,10 72,-6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
            <text x={75} y={0} fill={ink.nitrogen} fontSize={16} className="chem-text">N</text>
            <line x1={91} y1={-8} x2={110} y2={-20} stroke={ink.carbon} strokeWidth={2} />
            <line x1={91} y1={-2} x2={110} y2={10} stroke={ink.carbon} strokeWidth={2} />
          </g>
        )}
        {key === 'q91-opt-b' && (
          <g transform="translate(18, 52)">
            <polyline points="0,10 22,-6 44,10 62,-4" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <text x={65} y={0} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={96} y={2} fill={ink.nitrogen} fontSize={13} className="chem-text">+ HNMe₂</text>
          </g>
        )}
        {key === 'q91-opt-c' && (
          <g transform="translate(18, 56)">
            <polyline points="0,8 22,-6 44,8" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <VDoubleBond x={44} y1={6} y2={-16} color={ink.oxygen} gap={3.4} />
            <text x={39} y={-20} fill={ink.oxygen} fontSize={13} className="chem-text">O</text>
            <text x={68} y={2} fill={ink.nitrogen} fontSize={13} className="chem-text">+ HNMe₂</text>
          </g>
        )}
        {key === 'q91-opt-d' && (
          <g transform="translate(26, 50)">
            <polyline points="0,10 24,-6 48,10 72,-6" fill="none" stroke={ink.carbon} strokeWidth={2} />
            <line x1={48} y1={10} x2={48} y2={28} stroke={ink.oxygen} strokeWidth={2} />
            <text x={40} y={42} fontSize={12.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            <text x={75} y={0} fill={ink.nitrogen} fontSize={15} className="chem-text">NMe₂</text>
          </g>
        )}
      </svg>
    );
  }
  if (key === 'q91-sol') {
    return (
      <svg viewBox="0 0 640 132" className="block w-full h-auto select-none">
        <McqSurfaceBg width={640} height={132} />
        <g transform="translate(34, 62)">
          <polyline points="0,10 22,-6 44,10 66,-6" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <VDoubleBond x={44} y1={12} y2={34} color={ink.oxygen} gap={3.6} />
          <text x={38} y={48} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
          <text x={68} y={0} fill={ink.nitrogen} fontSize={16} className="chem-text">NMe₂</text>
        </g>
        <McqArrow x1={164} x2={266} y={62} top="H⊖ (LAH/B₂H₆)" bottom="−OAlH₃⁻" colored={true} topRole="nucleophile" bottomRole="oxygen" fontSize={11.5} />
        <g transform="translate(284, 62)">
          <polyline points="0,10 24,-6 48,10" fill="none" stroke={ink.carbon} strokeWidth={2.1} />
          <g stroke={ink.nitrogen} strokeWidth={2}>
            <line x1={46} y1={8} x2={68} y2={-6} />
            <line x1={50} y1={12} x2={72} y2={-2} />
          </g>
          <text x={74} y={0} fontSize={15.5} className="chem-text"><tspan fill={ink.nitrogen}>N⁺</tspan><tspan fill={ink.carbon}>Me₂</tspan></text>
          <text x={54} y={34} textAnchor="middle" fill={ink.muted} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>Iminium ion</text>
        </g>
        <McqArrow x1={418} x2={494} y={62} top="2nd H⊖" colored={true} topRole="nucleophile" fontSize={11.5} />
        <g transform="translate(514, 62)">
          <polyline points="0,10 22,-6 44,10 66,-6" fill="none" stroke={ink.carbon} strokeWidth={2.2} />
          <text x={68} y={0} fill={ink.nitrogen} fontSize={16} className="chem-text">NMe₂</text>
          <text x={44} y={34} textAnchor="middle" fill={ink.nitrogen} fontSize={11} fontWeight={700} style={{ fontFamily: 'var(--font-ui)' }}>3° Amine</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q96: 4-(Methylimino)cyclohexan-1-one + NaBH4 ==================== */
  if (key === 'q96-prompt') {
    return (
      <svg viewBox="0 0 460 178" className="block w-full max-w-[460px] h-auto mx-auto select-none">
        <McqSurfaceBg width={460} height={178} />
        <g transform="translate(116, 90)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          {/* Top =N-CH3 */}
          <VDoubleBond x={0} y1={-28} y2={-52} color={ink.nitrogen} />
          <text x={-7} y={-56} fontSize={17} className="chem-text"><tspan fill={ink.nitrogen}>N</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
          {/* Bottom =O */}
          <VDoubleBond x={0} y1={28} y2={52} color={ink.oxygen} />
          <text x={-7} y={68} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
        </g>
        <McqArrow x1={198} x2={342} y={90} top="NaBH₄ (SBH)" bottom="EtOH" colored={colored} topRole="nucleophile" bottomRole="hydrogen" />
        <text x={380} y={96} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q96-opt-')) {
    return (
      <svg viewBox="0 0 180 138" className="block w-full max-w-[164px] h-auto mx-auto select-none">
        <g transform="translate(82, 70)">
          <HexRing cx={0} cy={0} r={22} color={ink.carbon} strokeWidth={1.9} />
          {/* Top */}
          {key === 'q96-opt-b' ? (
            <>
              <VDoubleBond x={0} y1={-22} y2={-40} color={ink.nitrogen} gap={3.4} />
              <text x={-6} y={-44} fontSize={13} className="chem-text"><tspan fill={ink.nitrogen}>N</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
            </>
          ) : key === 'q96-opt-d' ? (
            <>
              <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={-10} y={-44} fill={ink.nitrogen} fontSize={13} className="chem-text">NH₂</text>
            </>
          ) : (
            <>
              <line x1={0} y1={-22} x2={0} y2={-40} stroke={ink.nitrogen} strokeWidth={1.9} />
              <text x={-10} y={-44} fontSize={13} className="chem-text"><tspan fill={ink.nitrogen}>NH</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
            </>
          )}
          {/* Bottom */}
          {key === 'q96-opt-c' ? (
            <>
              <VDoubleBond x={0} y1={22} y2={40} color={ink.oxygen} gap={3.4} />
              <text x={-6} y={54} fill={ink.oxygen} fontSize={13.5} className="chem-text">O</text>
            </>
          ) : (
            <>
              <line x1={0} y1={22} x2={0} y2={40} stroke={ink.oxygen} strokeWidth={1.9} />
              <text x={-8} y={54} fontSize={13.5} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q96-sol') {
    return (
      <svg viewBox="0 0 600 162" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={162} />
        <g transform="translate(116, 82)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <VDoubleBond x={0} y1={-24} y2={-46} color={ink.nitrogen} gap={3.6} />
          <text x={-6} y={-50} fontSize={15} className="chem-text"><tspan fill={ink.nitrogen}>N</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
          <VDoubleBond x={0} y1={24} y2={46} color={ink.oxygen} gap={3.6} />
          <text x={-6} y={60} fill={ink.oxygen} fontSize={15} className="chem-text">O</text>
        </g>
        <McqArrow x1={194} x2={364} y={82} top="NaBH₄ / EtOH" bottom="Reduces C=N and C=O" colored={true} topRole="nucleophile" bottomRole="nitrogen" fontSize={12.5} />
        <g transform="translate(454, 82)">
          <HexRing cx={0} cy={0} r={24} color={ink.carbon} />
          <line x1={0} y1={-24} x2={0} y2={-46} stroke={ink.nitrogen} strokeWidth={2.1} />
          <text x={-10} y={-50} fontSize={15} className="chem-text"><tspan fill={ink.nitrogen}>N</tspan><tspan fill={ink.hydrogen}>H</tspan><tspan fill={ink.carbon}>—CH₃</tspan></text>
          <line x1={0} y1={24} x2={0} y2={46} stroke={ink.oxygen} strokeWidth={2.1} />
          <text x={-8} y={62} fontSize={15} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
      </svg>
    );
  }

  /* ==================== Q97: Cyclobutane COCl + COMe Selectivity ==================== */
  if (key === 'q97-prompt' || key === 'q97-sol') {
    const isSol = key === 'q97-sol';
    return (
      <svg viewBox="0 0 540 176" className="block w-full max-w-[540px] h-auto mx-auto select-none">
        <McqSurfaceBg width={540} height={176} />
        {/* Reactant diamond cyclobutane */}
        <g transform="translate(120, 86)">
          <polygon points="0,-28 28,0 0,28 -28,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-18} y={-54} fill={ink.oxygen} fontSize={16.5} className="chem-text">COCl</text>
          <line x1={0} y1={28} x2={0} y2={48} stroke={ink.carbon} strokeWidth={2.2} />
          <g stroke={ink.oxygen} strokeWidth={2}>
            <line x1={-1} y1={46} x2={-20} y2={58} />
            <line x1={2} y1={50} x2={-17} y2={62} />
          </g>
          <text x={-34} y={68} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={0} y1={48} x2={22} y2={62} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
        <McqArrow
          x1={186}
          x2={340}
          y={86}
          top={isSol ? 'NaBH₄ / MeOH' : '??'}
          bottom={isSol ? '—COCl >> Ketone' : undefined}
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="nitrogen"
        />
        {/* Product diamond cyclobutane */}
        <g transform="translate(414, 86)">
          <polygon points="0,-28 28,0 0,28 -28,0" fill="none" stroke={ink.carbon} strokeWidth={2.2} strokeLinejoin="round" />
          <line x1={0} y1={-28} x2={0} y2={-50} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-26} y={-54} fontSize={16.5} className="chem-text"><tspan fill={ink.carbon}>CH₂</tspan><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={0} y1={28} x2={0} y2={48} stroke={ink.carbon} strokeWidth={2.2} />
          <g stroke={ink.oxygen} strokeWidth={2}>
            <line x1={-1} y1={46} x2={-20} y2={58} />
            <line x1={2} y1={50} x2={-17} y2={62} />
          </g>
          <text x={-34} y={68} fill={ink.oxygen} fontSize={16} className="chem-text">O</text>
          <line x1={0} y1={48} x2={22} y2={62} stroke={ink.carbon} strokeWidth={2.2} />
        </g>
      </svg>
    );
  }

  /* ==================== Q98: 3-Formylbenzonitrile + DIBAL-H ==================== */
  if (key === 'q98-prompt') {
    return (
      <svg viewBox="0 0 470 164" className="block w-full max-w-[470px] h-auto mx-auto select-none">
        <McqSurfaceBg width={470} height={164} />
        <g transform="translate(114, 78)">
          <HexRing cx={0} cy={0} r={28} aromatic color={ink.carbon} />
          {/* Exact slide orientation: CN upper-right, CHO straight down */}
          <line x1={24} y1={-14} x2={46} y2={-26} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={50} y={-24} fill={ink.nitrogen} fontSize={17} className="chem-text">CN</text>
          <line x1={0} y1={28} x2={0} y2={50} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={-16} y={68} fill={ink.oxygen} fontSize={17} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={206} x2={352} y={78} top="(1) DIBAL-H" bottom="(2) H₂O" colored={colored} topRole="nitrogen" bottomRole="hydrogen" />
        <text x={392} y={84} fill={ink.muted} fontSize={22} fontWeight={700} className="chem-text">?</text>
      </svg>
    );
  }
  if (key.startsWith('q98-opt-')) {
    return (
      <svg viewBox="0 0 185 124" className="block w-full max-w-[172px] h-auto mx-auto select-none">
        <g transform="translate(76, 56)">
          <HexRing cx={0} cy={0} r={22} aromatic color={ink.carbon} strokeWidth={1.9} />
          <line x1={19} y1={-11} x2={38} y2={-22} stroke={ink.carbon} strokeWidth={1.9} />
          <line x1={0} y1={22} x2={0} y2={40} stroke={ink.carbon} strokeWidth={1.9} />
          {key === 'q98-opt-a' && (
            <>
              <text x={41} y={-20} fill={ink.oxygen} fontSize={13.5} className="chem-text">CHO</text>
              <text x={-14} y={54} fill={ink.oxygen} fontSize={13.5} className="chem-text">CHO</text>
            </>
          )}
          {key === 'q98-opt-b' && (
            <>
              <text x={41} y={-20} fill={ink.nitrogen} fontSize={13.5} className="chem-text">CN</text>
              <text x={-22} y={54} fontSize={13} className="chem-text"><tspan fill={ink.carbon}>CH₂</tspan><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q98-opt-c' && (
            <>
              <text x={41} y={-20} fill={ink.nitrogen} fontSize={12.5} className="chem-text">CH₂NH₂</text>
              <text x={-22} y={54} fontSize={13} className="chem-text"><tspan fill={ink.carbon}>CH₂</tspan><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
            </>
          )}
          {key === 'q98-opt-d' && (
            <>
              <text x={41} y={-20} fill={ink.oxygen} fontSize={13} className="chem-text">COOH</text>
              <text x={-14} y={54} fill={ink.oxygen} fontSize={13.5} className="chem-text">CHO</text>
            </>
          )}
        </g>
      </svg>
    );
  }
  if (key === 'q98-sol') {
    return (
      <svg viewBox="0 0 600 156" className="block w-full h-auto select-none">
        <McqSurfaceBg width={600} height={156} />
        <g transform="translate(106, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={21} y1={-12} x2={40} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <text x={44} y={-20} fill={ink.nitrogen} fontSize={15.5} className="chem-text">CN</text>
          <line x1={0} y1={24} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2} />
          <text x={-15} y={60} fill={ink.oxygen} fontSize={15.5} className="chem-text">CHO</text>
        </g>
        <McqArrow x1={194} x2={364} y={74} top="(1) DIBAL-H, −78 °C" bottom="(2) H₂O (—CN → —CHO)" colored={true} topRole="nitrogen" bottomRole="hydrogen" fontSize={12} />
        <g transform="translate(454, 74)">
          <HexRing cx={0} cy={0} r={24} aromatic color={ink.carbon} />
          <line x1={21} y1={-12} x2={40} y2={-22} stroke={ink.carbon} strokeWidth={2} />
          <text x={44} y={-20} fontSize={15.5} className="chem-text"><tspan fill={ink.carbon}>C</tspan><tspan fill={ink.nucleophile}>H</tspan><tspan fill={ink.oxygen}>O</tspan></text>
          <line x1={0} y1={24} x2={0} y2={44} stroke={ink.carbon} strokeWidth={2} />
          <text x={-15} y={60} fill={ink.oxygen} fontSize={15.5} className="chem-text">CHO</text>
        </g>
      </svg>
    );
  }

  /* ==================== Q100: Bicyclic Keto–Alkene–Acid Selectivity ==================== */
  if (key === 'q100-prompt' || key === 'q100-sol') {
    const isSol = key === 'q100-sol';
    return (
      <svg viewBox="0 0 600 166" className="block w-full max-w-[600px] h-auto mx-auto select-none">
        <McqSurfaceBg width={600} height={166} />
        {/* Reactant bicyclic skeleton matching slide orientation */}
        <g transform="translate(76, 98)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          <HexRing cx={48.5} cy={0} r={28} color={ink.carbon} />
          {/* Ketone =O straight UP on left ring top vertex */}
          <VDoubleBond x={0} y1={-28} y2={-54} color={ink.oxygen} />
          <text x={-7} y={-58} fill={ink.oxygen} fontSize={17} className="chem-text">O</text>
          {/* Alkene C=C on lower-left edge of right ring */}
          <line x1={30} y1={11} x2={49} y2={22} stroke={ink.electrons} strokeWidth={2.1} />
          {/* —COOH upper-right on right ring */}
          <line x1={72.7} y1={-14} x2={92} y2={-28} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={95} y={-26} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
        <McqArrow
          x1={232}
          x2={336}
          y={94}
          top={isSol ? 'SBH (NaBH₄)' : '??'}
          bottom={isSol ? 'Ketone only' : undefined}
          colored={colored || isSol}
          topRole="nucleophile"
          bottomRole="nitrogen"
        />
        {/* Product bicyclic skeleton */}
        <g transform="translate(394, 98)">
          <HexRing cx={0} cy={0} r={28} color={ink.carbon} />
          <HexRing cx={48.5} cy={0} r={28} color={ink.carbon} />
          <line x1={0} y1={-28} x2={0} y2={-52} stroke={ink.oxygen} strokeWidth={2.2} />
          <text x={-8} y={-56} fontSize={17} className="chem-text"><tspan fill={ink.oxygen}>O</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
          <line x1={30} y1={11} x2={49} y2={22} stroke={ink.electrons} strokeWidth={2.1} />
          <line x1={72.7} y1={-14} x2={92} y2={-28} stroke={ink.carbon} strokeWidth={2.2} />
          <text x={95} y={-26} fontSize={16} className="chem-text"><tspan fill={ink.oxygen}>COO</tspan><tspan fill={ink.hydrogen}>H</tspan></text>
        </g>
      </svg>
    );
  }

  return null;
}

export const McqVisual: React.FC<{
  visualKey: string;
  colored: boolean;
}> = ({ visualKey, colored }) => {
  const partA = renderVisualPartA(visualKey, colored);
  if (partA) return partA;
  const partB = renderVisualPartB(visualKey, colored);
  if (partB) return partB;
  const backfillA = renderVisualBackfillA(visualKey, colored);
  if (backfillA) return backfillA;
  const backfillB = renderVisualBackfillB(visualKey, colored);
  if (backfillB) return backfillB;
  const backfillC = renderVisualBackfillC(visualKey, colored);
  if (backfillC) return backfillC;
  const page2A = renderVisualPage2A(visualKey, colored);
  if (page2A) return page2A;
  const page2B = renderVisualPage2B(visualKey, colored);
  if (page2B) return page2B;
  const page3A = renderVisualPage3A(visualKey, colored);
  if (page3A) return page3A;
  const page3B = renderVisualPage3B(visualKey, colored);
  if (page3B) return page3B;
  const unit5To6 = renderVisualUnit5To6(visualKey, colored);
  if (unit5To6) return unit5To6;
  const unit7 = renderVisualUnit7(visualKey, colored);
  if (unit7) return unit7;
  const unit8 = renderVisualUnit8(visualKey, colored);
  if (unit8) return unit8;
  const unit9Part1 = renderVisualUnit9Part1(visualKey, colored);
  if (unit9Part1) return unit9Part1;
  const unit9Part2 = renderVisualUnit9Part2(visualKey, colored);
  if (unit9Part2) return unit9Part2;
  const pyqPart1 = renderVisualPyqPart1(visualKey, colored);
  if (pyqPart1) return pyqPart1;
  const pyqPart2 = renderVisualPyqPart2(visualKey, colored);
  if (pyqPart2) return pyqPart2;
  const pyqPart3 = renderVisualPyqPart3(visualKey, colored);
  if (pyqPart3) return pyqPart3;
  const pyqPart4 = renderVisualPyqPart4(visualKey, colored);
  if (pyqPart4) return pyqPart4;
  const pyqPart5 = renderVisualPyqPart5(visualKey, colored);
  if (pyqPart5) return pyqPart5;
  const pyqPart6 = renderVisualPyqPart6(visualKey, colored);
  if (pyqPart6) return pyqPart6;
  const c2u1 = renderVisualC2Unit1(visualKey, colored);
  if (c2u1) return c2u1;
  const c2u1p2 = renderVisualC2Unit1Part2(visualKey, colored);
  if (c2u1p2) return c2u1p2;
  const c2u2 = renderVisualC2Unit2(visualKey, colored);
  if (c2u2) return c2u2;
  const c2u3 = renderVisualC2Unit3(visualKey, colored);
  if (c2u3) return c2u3;
  const c2u4 = renderVisualC2Unit4(visualKey, colored);
  if (c2u4) return c2u4;
  return null;
};
