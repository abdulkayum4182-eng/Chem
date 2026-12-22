import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Home,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { playSoftClick } from '../utils/soundEngine';
import type { ThemeColorMode } from '../utils/storageEngine';

export type AppViewMode = 'home' | 'path' | 'mistakes' | 'notes';

export interface HeaderSearchConfig {
  id: string;
  testId?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
}

export interface GooddexHeaderBarProps {
  activeView: AppViewMode;
  mistakeCount: number;
  annotationsCount: number;
  colorMode: ThemeColorMode;
  search?: HeaderSearchConfig;
  viewTitle?: string;
  onToggleColorMode: () => void;
  onNavigateMenu: (view: 'home' | 'mistakes' | 'notes') => void;
  onOpenSettings: () => void;
}

/**
 * Compressed single-row header:
 * [Menu (left of Search, opposite Settings)] — [Search or View Label] — [Settings]
 * Note: Menu deliberately omits single-chapter "Path" per user navigation rule.
 */
export const GooddexHeaderBar: React.FC<GooddexHeaderBarProps> = ({
  activeView,
  mistakeCount,
  annotationsCount,
  colorMode,
  search,
  viewTitle,
  onToggleColorMode,
  onNavigateMenu,
  onOpenSettings,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        menuWrapperRef.current &&
        !menuWrapperRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleSelectMenu = (target: 'home' | 'mistakes' | 'notes') => {
    playSoftClick();
    setMenuOpen(false);
    onNavigateMenu(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1140px] items-center gap-2.5 px-3.5 py-2.5 sm:gap-3.5 sm:px-8 sm:py-3">
        {/* Left Corner (Opposite Settings, Left of Search): Menu Button + Dropdown */}
        <div ref={menuWrapperRef} className="relative shrink-0">
          <button
            type="button"
            data-testid="gooddex-menu-btn"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Open gooddex menu"
            onClick={() => {
              playSoftClick();
              setMenuOpen((prev) => !prev);
            }}
            className="theme-circle-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full sm:h-11 sm:w-auto sm:gap-2 sm:px-3.5"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
            <span className="hidden text-xs font-extrabold tracking-tight text-[var(--text-primary)] sm:inline">
              gooddex
            </span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              data-testid="gooddex-menu-drawer"
              aria-label="gooddex navigation menu"
              className="theme-modal animate-modal-spring absolute top-13 left-0 z-50 w-64 rounded-[22px] p-2.5"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-2.5 pt-1 pb-2">
                <span className="font-display text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                  gooddex
                </span>
                <button
                  type="button"
                  data-testid="menu-theme-toggle"
                  onClick={() => {
                    playSoftClick();
                    onToggleColorMode();
                  }}
                  aria-label={
                    colorMode === 'dark'
                      ? 'Switch to Warm Paper Light mode'
                      : 'Switch to Midnight Plum Dark mode'
                  }
                  className="theme-btn inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold"
                >
                  {colorMode === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                      <span>Dark</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-1.5 space-y-1">
                <button
                  type="button"
                  role="menuitem"
                  data-testid="menu-nav-home"
                  onClick={() => handleSelectMenu('home')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                    activeView === 'home'
                      ? 'bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Home className="h-4 w-4" />
                    <span>Home</span>
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  data-testid="menu-nav-mistakes"
                  onClick={() => handleSelectMenu('mistakes')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                    activeView === 'mistakes'
                      ? 'bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <RotateCcw className="h-4 w-4" />
                    <span>Review</span>
                  </span>
                  {mistakeCount > 0 && (
                    <span className="rounded-full bg-[var(--accent-crimson)] px-2 py-0.5 font-mono text-[10px] font-extrabold text-white tabular-nums">
                      {mistakeCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  role="menuitem"
                  data-testid="menu-nav-notes"
                  onClick={() => handleSelectMenu('notes')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                    activeView === 'notes'
                      ? 'bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-[var(--accent-teal)]" />
                    <span>Reaction Notes</span>
                  </span>
                  {annotationsCount > 0 && (
                    <span className="font-mono text-[11px] font-bold text-[var(--accent-teal)] tabular-nums">
                      {annotationsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Center Slot: Search Pill (on Home / Path) OR View Title + Home Back Pill */}
        {search ? (
          <div className="relative min-w-0 flex-1">
            <label htmlFor={search.id} className="sr-only">
              {search.ariaLabel}
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              id={search.id}
              data-testid={search.testId}
              type="text"
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              placeholder={search.placeholder}
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-well)] py-2.5 pr-9 pl-10.5 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-[var(--accent-crimson)] sm:py-3"
            />
            {search.value && (
              <button
                type="button"
                onClick={() => search.onChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              data-testid="header-back-home-btn"
              onClick={() => handleSelectMenu('home')}
              className="theme-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </button>
            {viewTitle && (
              <span className="truncate font-display text-sm font-extrabold text-[var(--text-primary)] sm:text-base">
                {viewTitle}
              </span>
            )}
          </div>
        )}

        {/* Right Corner (Opposite Menu): Settings Circular Button */}
        <button
          type="button"
          data-testid="home-settings-btn"
          onClick={() => {
            playSoftClick();
            onOpenSettings();
          }}
          aria-label="Open study settings"
          className="theme-circle-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
        >
          <Settings className="h-4.5 w-4.5" />
        </button>
      </div>
    </header>
  );
};
