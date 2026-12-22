import React from 'react';
import { PALETTE } from '../data/wolffKishnerGeometry';

const INLINE_COLOR_KEY = [
  { formula: 'R—C—R', label: 'Carbon backbone', color: PALETTE.unitCarbon },
  { formula: '=O → HO', label: 'Carbonyl oxygen', color: PALETTE.unitOxygen },
  {
    formula: 'N—N → N₂↑',
    label: 'Hydrazine nitrogens',
    color: PALETTE.unitNitrogen,
  },
  { formula: 'H / H₂', label: 'Transferred protons', color: PALETTE.unitHydrogen },
  { formula: 'NaOH / B⊖, Δ', label: 'Base & heat', color: PALETTE.unitBase },
  { formula: 'e⁻', label: 'Electron flow', color: PALETTE.unitElectrons },
] as const;

export const DiagramHeader: React.FC = () => (
  <header className="mb-5 px-1">
    <p className="text-xs font-medium text-[#53647D]">
      Organic Chemistry <span aria-hidden="true">·</span> Carbonyl Reduction
    </p>
    <h1 className="mt-1 text-[clamp(1.75rem,2.4vw,2rem)] leading-tight font-bold tracking-[-0.02em] text-[#1E2D45] [text-wrap:balance]">
      Wolff–Kishner Reduction
    </h1>
    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4C5E78] sm:text-[15px]">
      Base-promoted deoxygenation of ketones and aldehydes to alkanes via
      hydrazone formation and{' '}
      <span
        className="chem-text text-[15px]"
        style={{ color: PALETTE.unitNitrogen }}
      >
        N₂
      </span>{' '}
      extrusion.
    </p>
  </header>
);

export const DiagramFooterNotes: React.FC = () => (
  <footer className="mt-5 px-1">
    {/* Quiet unboxed inline atom-tracking key */}
    <div
      aria-label="Atom tracking color reference"
      className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[12.5px] text-[#53647D] sm:text-[13px]"
    >
      <span className="font-semibold text-[#1E2D45]">Atom Tracking:</span>
      {INLINE_COLOR_KEY.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && (
            <span aria-hidden="true" className="text-[#94A4BA]">
              ·
            </span>
          )}
          <span className="inline-flex items-baseline gap-1 whitespace-nowrap">
            <span
              className="chem-text text-[14px] leading-none"
              style={{ color: item.color }}
            >
              {item.formula}
            </span>
            <span>({item.label})</span>
          </span>
        </React.Fragment>
      ))}
    </div>

    {/* Concise 3-column takeaway notes */}
    <div className="mt-4 grid grid-cols-1 gap-5 border-t border-[#CBD5E3]/75 pt-4 sm:grid-cols-3">
      <div>
        <h2 className="text-[13px] font-semibold text-[#1E2D45] sm:text-sm">
          Driving Force
        </h2>
        <p className="mt-1 text-[13px] leading-[1.55] text-[#4A5C75]">
          Irreversible loss of{' '}
          <span
            className="chem-text text-[14px]"
            style={{ color: PALETTE.unitNitrogen }}
          >
            N₂↑
          </span>{' '}
          gas in Step 3 pulls the equilibrium strongly toward the alkane
          product.
        </p>
      </div>

      <div>
        <h2 className="text-[13px] font-semibold text-[#1E2D45] sm:text-sm">
          Conditions
        </h2>
        <p className="mt-1 text-[13px] leading-[1.55] text-[#4A5C75]">
          Hydrazine (
          <span
            className="chem-text text-[14px]"
            style={{ color: PALETTE.unitNitrogen }}
          >
            NH₂—NH₂
          </span>
          ) followed by strong base (
          <span
            className="chem-text text-[14px]"
            style={{ color: PALETTE.unitBase }}
          >
            NaOH / KOH
          </span>
          ) and heat (
          <span
            className="chem-text text-[14px]"
            style={{ color: PALETTE.unitBase }}
          >
            Δ
          </span>
          , typically 180–200 °C).
        </p>
      </div>

      <div>
        <h2 className="text-[13px] font-semibold text-[#1E2D45] sm:text-sm">
          Substrate Scope
        </h2>
        <p className="mt-1 text-[13px] leading-[1.55] text-[#4A5C75]">
          Ideal for acid-sensitive, base-stable molecules—complementary to the
          strongly acidic Clemmensen reduction.
        </p>
      </div>
    </div>
  </footer>
);
