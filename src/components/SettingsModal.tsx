import React, { useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Download,
  Moon,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getSoundPreferences,
  playPinSound,
  playSoftClick,
  setSoundPreferences,
  type SoundPreferences,
} from '../utils/soundEngine';
import {
  createStudyBackupJson,
  importStudyBackupJson,
  type ThemeColorMode,
} from '../utils/storageEngine';

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  colorMode: ThemeColorMode;
  savedExplanationCount: number;
  savedAnnotationsCount: number;
  mistakeCount: number;
  onChangeColorMode: (mode: ThemeColorMode) => void;
  onRemoveSavedExplanations: () => void;
  onClearHighlightsAndPins: () => void;
  onReloadFromBackup: () => void;
  onResetProgress: () => void;
  onOpenMistakeReview: () => void;
  onOpenReferenceNotes: (openPins?: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  colorMode,
  savedExplanationCount,
  savedAnnotationsCount,
  mistakeCount,
  onChangeColorMode,
  onRemoveSavedExplanations,
  onClearHighlightsAndPins,
  onReloadFromBackup,
  onResetProgress,
  onOpenMistakeReview,
  onOpenReferenceNotes,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [soundPrefs, setSoundPrefs] = useState<SoundPreferences>(() =>
    getSoundPreferences()
  );
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const updateSound = (patch: Partial<SoundPreferences>) => {
    const next = { ...soundPrefs, ...patch };
    setSoundPrefs(next);
    setSoundPreferences(next);
    if (next.masterEnabled) playSoftClick();
  };

  const handleExportBackup = () => {
    const json = createStudyBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gooddex-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    playPinSound();
    setSettingsNotice('Backup exported cleanly to gooddex-backup.json.');
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const ok = importStudyBackupJson(text);
      if (ok) {
        onReloadFromBackup();
        playPinSound();
        setSettingsNotice('Backup imported and restored cleanly.');
      } else {
        setSettingsNotice('Could not import file — invalid gooddex backup JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Study Settings"
      onClick={onClose}
    >
      <div
        data-testid="home-settings-modal"
        className="theme-modal animate-modal-spring overscroll-contain max-h-[88dvh] w-full max-w-[480px] overflow-y-auto rounded-[28px] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wide text-[var(--accent-crimson)] uppercase">
              gooddex · Local Storage
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold text-[var(--text-primary)]">
              Study Workspace &amp; Storage
            </h2>
          </div>
          <button
            type="button"
            data-testid="home-settings-close-btn"
            onClick={onClose}
            aria-label="Close settings"
            className="theme-circle-btn cursor-pointer rounded-full p-2"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 1. Theme Toggle: Warm Paper Light vs. Midnight Plum Dark */}
        <div className="mt-4">
          <p className="text-xs font-bold text-[var(--text-primary)]">Theme</p>
          <div className="theme-pill-well mt-2 grid grid-cols-2 gap-1.5 rounded-2xl p-1">
            <button
              type="button"
              data-testid="settings-theme-light"
              aria-pressed={colorMode === 'light'}
              onClick={() => {
                playSoftClick();
                onChangeColorMode('light');
              }}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
                colorMode === 'light'
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
              <span>Warm Paper</span>
            </button>
            <button
              type="button"
              data-testid="settings-theme-dark"
              aria-pressed={colorMode === 'dark'}
              onClick={() => {
                playSoftClick();
                onChangeColorMode('dark');
              }}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
                colorMode === 'dark'
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
              <span>Midnight Plum</span>
            </button>
          </div>
        </div>

        {/* 2. Tactile Sound & Haptics */}
        <div className="theme-viewport-well mt-4 rounded-2xl p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {soundPrefs.masterEnabled ? (
                <Volume2 className="h-4 w-4 text-[var(--accent-teal)]" />
              ) : (
                <VolumeX className="h-4 w-4 text-[var(--text-muted)]" />
              )}
              <span className="text-xs font-bold text-[var(--text-primary)]">
                Tactile Sounds &amp; Haptics
              </span>
            </div>
            <button
              type="button"
              data-testid="settings-sound-toggle"
              aria-pressed={soundPrefs.masterEnabled}
              onClick={() =>
                updateSound({ masterEnabled: !soundPrefs.masterEnabled })
              }
              className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold ${
                soundPrefs.masterEnabled
                  ? 'bg-[var(--accent-teal)] text-white'
                  : 'theme-btn text-[var(--text-muted)]'
              }`}
            >
              {soundPrefs.masterEnabled ? 'On' : 'Muted'}
            </button>
          </div>

          {soundPrefs.masterEnabled && (
            <div className="mt-2.5 flex items-center gap-3">
              <label
                htmlFor="settings-volume-slider"
                className="font-mono text-[11px] font-semibold text-[var(--text-muted)]"
              >
                Volume
              </label>
              <input
                id="settings-volume-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(soundPrefs.volume * 100)}
                onChange={(e) =>
                  updateSound({ volume: Number(e.target.value) / 100 })
                }
                className="flex-1 accent-[var(--accent-teal)]"
              />
              <span className="w-9 text-right font-mono text-[11px] font-bold text-[var(--text-primary)] tabular-nums">
                {Math.round(soundPrefs.volume * 100)}%
              </span>
            </div>
          )}
        </div>

        {/* 3. Legacy Saved Explanations + Highlights Cleanup (shown only if present) */}
        {(savedExplanationCount > 0 || savedAnnotationsCount > 0) && (
          <div className="theme-viewport-well mt-4 space-y-2.5 rounded-2xl p-3.5">
            {savedExplanationCount > 0 && (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                    <span>Saved Explanations (Browser Cache)</span>
                  </p>
                  <p
                    data-testid="settings-saved-explanations-count"
                    className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums"
                  >
                    {savedExplanationCount} cached{' '}
                    {savedExplanationCount === 1 ? 'explanation' : 'explanations'} on this device
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="settings-remove-explanations-btn"
                  onClick={() => {
                    onRemoveSavedExplanations();
                    playSoftClick();
                    setSettingsNotice(
                      'All saved browser explanations removed. Your study progress is untouched.'
                    );
                  }}
                  className="shrink-0 cursor-pointer rounded-xl border border-[var(--accent-crimson)]/35 bg-[var(--accent-crimson-soft)] px-3 py-1.5 text-[11px] font-bold text-[var(--accent-crimson)] transition-all hover:brightness-95"
                >
                  Remove Saved Explanations
                </button>
              </div>
            )}

            {savedAnnotationsCount > 0 && (
              <div
                className={`flex items-center justify-between gap-2 ${
                  savedExplanationCount > 0
                    ? 'border-t border-[var(--border-subtle)] pt-2.5'
                    : ''
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">
                    Highlights &amp; Inline Pins
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {savedAnnotationsCount} saved in your browser
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="settings-clear-pins-btn"
                  onClick={() => {
                    onClearHighlightsAndPins();
                    playSoftClick();
                    setSettingsNotice('Highlights and inline pins cleared.');
                  }}
                  className="theme-btn shrink-0 cursor-pointer rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] transition-all"
                >
                  Clear Highlights &amp; Pins
                </button>
              </div>
            )}
          </div>
        )}

        {/* 4. JSON Backup Export / Import */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            data-testid="settings-export-json-btn"
            onClick={handleExportBackup}
            className="theme-btn flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <Download className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            <span>Export Backup</span>
          </button>
          <button
            type="button"
            data-testid="settings-import-json-btn"
            onClick={() => fileInputRef.current?.click()}
            className="theme-btn flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <Upload className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
            <span>Import Backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFileChange}
            className="hidden"
          />
        </div>

        {settingsNotice && (
          <p
            data-testid="settings-notice"
            className="mt-3 rounded-xl border border-[var(--accent-teal)]/30 bg-[var(--accent-teal-soft)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            {settingsNotice}
          </p>
        )}

        {/* Quick Links */}
        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenReferenceNotes(true);
            }}
            className="theme-btn flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-2.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[var(--accent-teal)]" />
              Open Reaction Notes &amp; Bookmarks
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenMistakeReview();
            }}
            className="theme-btn flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-2.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent-crimson)]" />
              Review Mistakes ({mistakeCount})
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
          </button>
        </div>

        {/* Two-step Reset Progress Control */}
        <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
          {!confirmReset ? (
            <button
              type="button"
              data-testid="settings-reset-trigger-btn"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--accent-crimson)] hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset study progress</span>
            </button>
          ) : (
            <div className="rounded-2xl border border-[var(--accent-crimson)]/35 bg-[var(--accent-crimson-soft)] p-3.5">
              <p className="text-xs font-semibold text-[var(--accent-crimson)]">
                Clear all XP, streak, completed lessons, and review history?
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  data-testid="settings-reset-confirm-btn"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="cursor-pointer rounded-xl bg-[var(--accent-crimson)] px-3.5 py-1.5 text-xs font-bold text-white"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="theme-btn cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
