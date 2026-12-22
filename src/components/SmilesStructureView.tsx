import React, { useEffect, useRef, useState } from 'react';
import SmilesDrawer from 'smiles-drawer';
import { ErrorBoundary } from './ErrorBoundary';

export interface SmilesStructureViewProps {
  smiles: string;
  formula?: string;
  width?: number;
  height?: number;
  label?: string;
}

const SmilesStructureInner: React.FC<SmilesStructureViewProps> = ({
  smiles,
  formula,
  width = 230,
  height = 132,
  label,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-theme') === 'dark'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !smiles.trim()) {
      setFailed(true);
      return;
    }

    setFailed(false);
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    try {
      const palette = isDark
        ? {
            C: '#EDE5F5',
            O: '#FB7185',
            N: '#2DD4BF',
            F: '#4ADE80',
            CL: '#2DD4BF',
            BR: '#FBBF24',
            I: '#C084FC',
            P: '#F59E0B',
            S: '#FACC15',
            B: '#F472B6',
            SI: '#94A3B8',
            H: '#B5A3C3',
            BACKGROUND: '#160F1D',
          }
        : {
            C: '#2B181E',
            O: '#C81E3A',
            N: '#0F766E',
            F: '#15803D',
            CL: '#0F766E',
            BR: '#B45309',
            I: '#7E22CE',
            P: '#D97706',
            S: '#CA8A04',
            B: '#BE123C',
            SI: '#475569',
            H: '#6F5860',
            BACKGROUND: '#FBF8F3',
          };

      const drawer = new SmilesDrawer.SvgDrawer({
        width,
        height,
        bondThickness: 1.85,
        bondLength: 16,
        shortBondLength: 0.82,
        bondSpacing: 3.4,
        fontSizeLarge: 9,
        fontSizeSmall: 6,
        padding: 14,
        compactDrawing: false,
        terminalCarbons: false,
        explicitHydrogens: false,
        themes: {
          studypath: palette,
        },
      });

      SmilesDrawer.parse(
        smiles,
        (tree: unknown) => {
          if (!svgRef.current) return;
          try {
            drawer.draw(tree, svgRef.current, 'studypath', false);
          } catch {
            setFailed(true);
          }
        },
        () => {
          setFailed(true);
        }
      );
    } catch {
      setFailed(true);
    }
  }, [smiles, width, height, isDark]);

  if (failed) {
    return (
      <div className="chem-svg-plate flex h-[110px] w-full flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] px-3 text-center">
        <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
          {formula || smiles}
        </span>
        {label && (
          <span className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">
            {label}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="smiles-structure-plate"
      className="chem-svg-plate relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--mcq-plate-fill)] px-2 py-1.5"
    >
      <svg
        ref={svgRef}
        data-testid="smiles-structure-svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label ? `2D chemical structure of ${label}` : '2D chemical structure'}
        className="max-h-[138px] w-full max-w-[260px]"
      />
    </div>
  );
};

export const SmilesStructureView: React.FC<SmilesStructureViewProps> = (
  props
) => (
  <ErrorBoundary
    compact
    fallbackTitle={props.formula || 'Structure preview unavailable'}
  >
    <SmilesStructureInner {...props} />
  </ErrorBoundary>
);
