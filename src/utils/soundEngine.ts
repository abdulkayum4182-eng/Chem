/**
 * Lightweight Web Audio Tactile Sound & Mobile Haptics Engine (adopted from Cubedex)
 * - Zero external audio files
 * - Subtle, low-volume study-friendly micro-feedback (toggleable in Settings)
 */

import { safeGetItem, safeSetItem, STUDY_STORAGE_KEYS } from './storageEngine';

export interface SoundPreferences {
  masterEnabled: boolean;
  volume: number; // 0..1
  haptics: boolean;
}

const DEFAULT_SOUND_PREFS: SoundPreferences = {
  masterEnabled: true,
  volume: 0.45,
  haptics: true,
};

let currentPrefs: SoundPreferences = (() => {
  try {
    const raw = safeGetItem(STUDY_STORAGE_KEYS.SOUND_PREFS);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SoundPreferences>;
      return {
        masterEnabled:
          typeof parsed.masterEnabled === 'boolean'
            ? parsed.masterEnabled
            : DEFAULT_SOUND_PREFS.masterEnabled,
        volume:
          typeof parsed.volume === 'number'
            ? Math.max(0, Math.min(1, parsed.volume))
            : DEFAULT_SOUND_PREFS.volume,
        haptics:
          typeof parsed.haptics === 'boolean'
            ? parsed.haptics
            : DEFAULT_SOUND_PREFS.haptics,
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_SOUND_PREFS };
})();

let audioCtx: AudioContext | null = null;

export function getSoundPreferences(): SoundPreferences {
  return currentPrefs;
}

export function setSoundPreferences(next: SoundPreferences): void {
  currentPrefs = {
    masterEnabled: Boolean(next.masterEnabled),
    volume: Math.max(0, Math.min(1, next.volume)),
    haptics: Boolean(next.haptics),
  };
  safeSetItem(STUDY_STORAGE_KEYS.SOUND_PREFS, JSON.stringify(currentPrefs));
}

function triggerHaptic(ms = 8): void {
  if (!currentPrefs.masterEnabled || !currentPrefs.haptics) return;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    // ignore unsupported environments
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (typeof document !== 'undefined' && document.hidden) return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainScale = 0.08
): void {
  if (!currentPrefs.masterEnabled || currentPrefs.volume <= 0.01) return;
  const ctx = getCtx();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      now + durationSec
    );

    const peak = gainScale * currentPrefs.volume;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // ignore Web Audio restrictions before gesture
  }
}

export function playSoftClick(): void {
  triggerHaptic(6);
  playTone(540, 380, 0.045, 'triangle', 0.055);
}

export function playPinSound(): void {
  triggerHaptic(10);
  playTone(620, 880, 0.08, 'sine', 0.07);
}

export function playCorrectSound(): void {
  triggerHaptic(12);
  playTone(523.25, 659.25, 0.11, 'sine', 0.08);
  setTimeout(() => playTone(659.25, 783.99, 0.14, 'sine', 0.07), 70);
}

export function playWrongSound(): void {
  triggerHaptic(18);
  playTone(260, 195, 0.14, 'triangle', 0.075);
}
