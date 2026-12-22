import React, { useState } from 'react';
import { Box, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ConceptVisualId } from '../data/courseGraph';
import {
  CLEMMENSEN_VS_WKR_ROWS,
  TRY_YOURSELF_DRILL,
} from '../data/page2ReductionData';
import {
  CHROMIUM_BASIC_STRENGTH_ORDER,
  OXIDIZING_AGENTS_1_TO_10,
  type OxidizerFilterId,
} from '../data/page3OxidationData';
import type {
  AcylSubstrateId,
  CarbonylSubstrateId,
  EquivalenceMode,
  NitrogenAcidSubstrateId,
} from '../data/reductionDeckData';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  getAdjacentSectionId,
  getSectionById,
  type SectionId,
} from '../data/wolffKishnerGeometry';
import { Inspect3DModal } from './Inspect3DModal';
import {
  MetallicHydridesSection,
  OrganometallicsSection,
} from './OrganometallicsAndHydrides';
import { Page2MetalAndDeoxySections } from './Page2MetalAndDeoxySections';
import { Page3OxidationSections } from './Page3OxidationSections';
import { ReactionDiagram } from './ReactionDiagram';
import {
  AcylDerivativesDiagram,
  AldehydeKetoneDiagram,
  NitrogenAcidDiagram,
} from './ReductionSectionDiagrams';
import { WorkedExamplesSection } from './WorkedExamplesSection';

export interface ConceptVisualStageProps {
  visualId: ConceptVisualId;
}

export const ConceptVisualStage: React.FC<ConceptVisualStageProps> = ({
  visualId,
}) => {
  const [carbonylSub, setCarbonylSub] =
    useState<CarbonylSubstrateId>('aldehyde');
  const [acylSub, setAcylSub] = useState<AcylSubstrateId>('acid-chloride');
  const [acylMode, setAcylMode] = useState<EquivalenceMode>('excess');
  const [nAcidSub, setNAcidSub] = useState<NitrogenAcidSubstrateId>('nitrile');
  const [oxFilter, setOxFilter] = useState<OxidizerFilterId>('all');
  const [revealedTryIds, setRevealedTryIds] = useState<Record<string, boolean>>(
    {}
  );
  const [wkSection, setWkSection] = useState<SectionId | null>(null);
  const [is3DOpen, setIs3DOpen] = useState(false);

  if (visualId === 'aldehyde-ketone') {
    return (
      <div className="space-y-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Choose carbonyl substrate"
        >
          {(
            [
              { id: 'aldehyde', label: 'Aldehyde (R—CHO)' },
              { id: 'ketone', label: 'Ketone (R₂C=O)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCarbonylSub(item.id)}
              aria-pressed={carbonylSub === item.id}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                carbonylSub === item.id
                  ? 'neu-btn-pressed text-[#0280C2]'
                  : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="neu-inset-well overflow-hidden rounded-[20px] p-3 sm:p-4">
          <AldehydeKetoneDiagram substrate={carbonylSub} />
        </div>
      </div>
    );
  }

  if (visualId === 'acyl-derivatives') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Choose acyl derivative"
          >
            {(
              [
                { id: 'acid-chloride', label: 'Acid Chloride (—COCl)' },
                { id: 'ester', label: 'Ester (—COOR′)' },
                { id: 'anhydride', label: 'Anhydride ((RCO)₂O)' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAcylSub(item.id)}
                aria-pressed={acylSub === item.id}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  acylSub === item.id
                    ? 'neu-btn-pressed text-[#0280C2]'
                    : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Choose reagent equivalents"
          >
            {(
              [
                { id: '1eq', label: '1 Equivalent' },
                { id: 'excess', label: 'Excess' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setAcylMode(m.id)}
                aria-pressed={acylMode === m.id}
                className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                  acylMode === m.id
                    ? 'neu-btn-pressed text-[#6D3FB5]'
                    : 'neu-btn text-[#475B75] hover:text-[#1E2D45]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div className="neu-inset-well overflow-hidden rounded-[20px] p-3 sm:p-4">
          <AcylDerivativesDiagram substrate={acylSub} mode={acylMode} />
        </div>
      </div>
    );
  }

  if (visualId === 'nitrogen-acid') {
    return (
      <div className="space-y-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Choose functional group"
        >
          {(
            [
              { id: 'nitrile', label: 'Nitrile (R—C≡N)' },
              { id: 'carboxylic-acid', label: 'Carboxylic Acid (—COOH)' },
              { id: 'amide', label: 'Amide (—CONH₂)' },
              { id: 'worked-example', label: 'Competing Keto-Nitrile' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setNAcidSub(item.id)}
              aria-pressed={nAcidSub === item.id}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                nAcidSub === item.id
                  ? 'neu-btn-pressed text-[#0280C2]'
                  : 'neu-btn text-[#3E516B] hover:text-[#1E2D45]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="neu-inset-well overflow-hidden rounded-[20px] p-3 sm:p-4">
          <NitrogenAcidDiagram substrate={nAcidSub} />
        </div>
      </div>
    );
  }

  if (visualId === 'organometallics') {
    return <OrganometallicsSection />;
  }

  if (visualId === 'metallic-hydrides') {
    return <MetallicHydridesSection />;
  }

  if (visualId === 'worked-examples') {
    return <WorkedExamplesSection />;
  }

  if (visualId === 'metal-reductions') {
    return <Page2MetalAndDeoxySections />;
  }

  if (visualId === 'clemmensen-wkr-table') {
    return (
      <div className="space-y-6">
        <div className="neu-inset-well overflow-x-auto rounded-[20px] p-4">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-[13px]">
            <thead>
              <tr className="border-b border-[#CBD6E6] text-[#53647D]">
                <th className="py-2.5 pr-4 font-bold">Criterion</th>
                <th className="py-2.5 pr-4 font-bold text-[#C63646]">
                  Clemmensen (Acidic)
                </th>
                <th className="py-2.5 font-bold text-[#0280C2]">
                  Wolff–Kishner (Basic)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6E0EC] text-[#1E2D45]">
              {CLEMMENSEN_VS_WKR_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-2.5 pr-4 font-semibold text-[#3E516B] whitespace-nowrap">
                    {row.criterion}
                  </td>
                  <td className="py-2.5 pr-4 leading-relaxed">
                    {row.clemmensen}
                  </td>
                  <td className="py-2.5 leading-relaxed">{row.wolffKishner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Inline 4-item Try Yourself Quick Warmup */}
        <div>
          <p className="text-xs font-bold text-[#1E2D45]">
            Quick Self-Check (Tap any reaction to reveal product)
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TRY_YOURSELF_DRILL.map((item) => {
              const isOpen = Boolean(revealedTryIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setRevealedTryIds((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  aria-expanded={isOpen}
                  className="neu-btn cursor-pointer rounded-2xl p-3.5 text-left focus-visible:outline-2 focus-visible:outline-[#0280C2]"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#53647D]">
                    <span>{item.namedReaction}</span>
                    <span className="text-[#0280C2]">
                      {isOpen ? 'Hide' : 'Reveal'}
                    </span>
                  </div>
                  <p className="chem-text mt-1 text-sm font-semibold text-[#1E2D45]">
                    {item.substrate}{' '}
                    <span className="text-[#6D3FB5]">+ {item.reagent}</span>
                  </p>
                  {isOpen && (
                    <div className="mt-2 border-t border-[#D2DCE9] pt-2">
                      <p className="chem-text text-sm font-bold text-[#0C8262]">
                        → {item.product}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5E78]">
                        {item.explanation}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (visualId === 'wolff-kishner-3d') {
    const selectedInfo = getSectionById(wkSection);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#475B75]">
            Click any stage of the mechanism below to inspect electron movement, or launch the 3D geometry lab.
          </p>
          <button
            type="button"
            onClick={() => {
              setWkSection(null);
              setIs3DOpen(true);
            }}
            data-testid="lesson-open-3d-btn"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0280C2] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1E2D45] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2]"
          >
            <Box className="h-4 w-4" />
            <span>Open 3D Molecular Lab</span>
          </button>
        </div>

        <div className="neu-inset-well overflow-hidden rounded-[20px] p-3 sm:p-4">
          <div
            className="w-full overflow-hidden rounded-2xl"
            style={{ aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}` }}
          >
            <ReactionDiagram
              activeSection={wkSection}
              activeUnit={null}
              onSelectSection={setWkSection}
              onOpen3D={() => {
                setWkSection(null);
                setIs3DOpen(true);
              }}
            />
          </div>
        </div>

        {selectedInfo && !is3DOpen && (
          <div className="neu-inset-well rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0280C2]">
                {selectedInfo.title}
              </h4>
              <button
                type="button"
                onClick={() => setWkSection(null)}
                aria-label="Close step note"
                className="neu-btn cursor-pointer rounded-lg p-1 text-[#53647D]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3E516B]">
              {selectedInfo.summary}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setWkSection((prev) => getAdjacentSectionId(prev, -1))
                }
                className="neu-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#243B63]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev Step
              </button>
              <button
                type="button"
                onClick={() =>
                  setWkSection((prev) => getAdjacentSectionId(prev, 1))
                }
                className="neu-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#0280C2]"
              >
                Next Step
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        <Inspect3DModal isOpen={is3DOpen} onClose={() => setIs3DOpen(false)} />
      </div>
    );
  }

  if (visualId === 'oxidation-patterns') {
    return <Page3OxidationSections />;
  }

  // oxidizing-agents-1-10
  const filteredAgents =
    oxFilter === 'all'
      ? OXIDIZING_AGENTS_1_TO_10
      : OXIDIZING_AGENTS_1_TO_10.filter((a) => a.category === oxFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter oxidizing agents"
        >
          {(
            [
              { id: 'all', label: 'All 10 Agents' },
              { id: 'strong', label: 'Strong (1–3)' },
              { id: 'mild-cr', label: 'Mild Cr(VI) (4–7)' },
              { id: 'special-cu', label: 'NBS / Kornblum / Cu (8–10)' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setOxFilter(f.id)}
              aria-pressed={oxFilter === f.id}
              className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0280C2] ${
                oxFilter === f.id
                  ? 'neu-btn-pressed text-[#0280C2]'
                  : 'neu-btn text-[#475B75] hover:text-[#1E2D45]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-[#475B75]">
          Cr(VI) Basicity: <strong className="text-[#1E2D45]">{CHROMIUM_BASIC_STRENGTH_ORDER}</strong>
        </span>
      </div>

      <div className="neu-inset-well overflow-x-auto rounded-[20px] p-4">
        <table className="w-full min-w-[600px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#CBD6E6] text-[#53647D]">
              <th className="py-2 pr-3 font-bold">#</th>
              <th className="py-2 pr-3 font-bold">Reagent</th>
              <th className="py-2 pr-3 font-bold">1° Alcohol</th>
              <th className="py-2 pr-3 font-bold">2° Alcohol</th>
              <th className="py-2 font-bold">3° Alcohol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D6E0EC] text-[#1E2D45]">
            {filteredAgents.map((agent) => (
              <tr key={agent.index}>
                <td className="py-2.5 pr-3 font-bold text-[#53647D] tabular-nums">
                  {agent.index}
                </td>
                <td className="py-2.5 pr-3">
                  <div className="font-bold text-[#1E2D45]">{agent.name}</div>
                  <div className="chem-text text-[12px] text-[#0280C2]">
                    {agent.formula}
                  </div>
                </td>
                <td
                  className="py-2.5 pr-3 font-semibold"
                  style={{
                    color: agent.tier === 'strong' ? '#C63646' : '#0C8262',
                  }}
                >
                  {agent.primaryAlcohol}
                </td>
                <td className="py-2.5 pr-3 text-[#3E516B]">
                  {agent.secondaryAlcohol}
                </td>
                <td className="py-2.5 text-[#3E516B]">{agent.tertiaryAlcohol}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
