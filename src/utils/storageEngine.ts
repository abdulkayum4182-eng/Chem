/**
 * Self-Healing Client-Side Persistence & Backup Engine (adopted from Cubedex)
 * - Automatic in-memory fallback Map if localStorage is blocked or full
 * - Prototype-pollution guard (__proto__, constructor, prototype)
 * - 1-click JSON Export & Validated Import for 100% client-side portability
 * - Granular removal controls (Remove Saved Explanations independently of progress)
 */

export type ThemeColorMode = 'light' | 'dark';

export const STUDY_STORAGE_KEYS = {
  COLOR_MODE: 'studypath_color_mode_v1',
  SOUND_PREFS: 'studypath_sound_prefs_v1',
  ANNOTATIONS: 'studypath_annotations_v1',
  EXPLAIN_CACHE: 'studypath_explain_cache_v1',
  PATH_SEED: 'studypath_path_seed_v1',
  LEARNING_PROGRESS: 'organic_chem_course_progress_v2',
} as const;

const memoryFallback = new Map<string, string>();
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function safeGetItem(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const val = window.localStorage.getItem(key);
      if (val !== null) return val;
    }
  } catch {
    // Sandboxed iframe or private mode fallback
  }
  return memoryFallback.get(key) ?? null;
}

export function safeSetItem(key: string, value: string): boolean {
  memoryFallback.set(key, value);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
      return true;
    }
  } catch {
    // QuotaExceededError or SecurityError
  }
  return false;
}

export function safeRemoveItem(key: string): void {
  memoryFallback.delete(key);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted environment errors
  }
}

export function sanitizeRecord<T>(raw: unknown): Record<string, T> {
  const out: Record<string, T> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    out[k] = v as T;
  }
  return out;
}

export function loadColorMode(): ThemeColorMode {
  const saved = safeGetItem(STUDY_STORAGE_KEYS.COLOR_MODE);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
}

export function saveColorMode(mode: ThemeColorMode): void {
  safeSetItem(STUDY_STORAGE_KEYS.COLOR_MODE, mode);
  if (typeof document !== 'undefined') {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeMeta) themeMeta.setAttribute('content', '#100b14');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeMeta) themeMeta.setAttribute('content', '#f5efe6');
    }
  }
}

export function loadPathLayoutSeed(): number {
  const raw = safeGetItem(STUDY_STORAGE_KEYS.PATH_SEED);
  const parsed = raw ? Number(raw) : 1;
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 1;
}

export function savePathLayoutSeed(seed: number): void {
  safeSetItem(STUDY_STORAGE_KEYS.PATH_SEED, String(Math.max(0, Math.floor(seed))));
}

export interface StudyBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  colorMode: ThemeColorMode;
  pathSeed: number;
  learningProgress: unknown;
  annotations: unknown;
  explainCache: unknown;
}

export function createStudyBackupJson(): string {
  const parseOrNull = (key: string): unknown => {
    const raw = safeGetItem(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };
  const payload: StudyBackupPayload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    colorMode: loadColorMode(),
    pathSeed: loadPathLayoutSeed(),
    learningProgress: parseOrNull(STUDY_STORAGE_KEYS.LEARNING_PROGRESS),
    annotations: parseOrNull(STUDY_STORAGE_KEYS.ANNOTATIONS),
    explainCache: parseOrNull(STUDY_STORAGE_KEYS.EXPLAIN_CACHE),
  };
  return JSON.stringify(payload, null, 2);
}

export function importStudyBackupJson(rawText: string): boolean {
  try {
    const parsed = JSON.parse(rawText) as Partial<StudyBackupPayload>;
    if (!parsed || typeof parsed !== 'object' || parsed.schemaVersion !== 1) {
      return false;
    }
    if (parsed.colorMode === 'dark' || parsed.colorMode === 'light') {
      saveColorMode(parsed.colorMode);
    }
    if (typeof parsed.pathSeed === 'number' && Number.isFinite(parsed.pathSeed)) {
      savePathLayoutSeed(parsed.pathSeed);
    }
    if (parsed.learningProgress && typeof parsed.learningProgress === 'object') {
      safeSetItem(
        STUDY_STORAGE_KEYS.LEARNING_PROGRESS,
        JSON.stringify(parsed.learningProgress)
      );
    }
    if (parsed.annotations && typeof parsed.annotations === 'object') {
      safeSetItem(
        STUDY_STORAGE_KEYS.ANNOTATIONS,
        JSON.stringify(parsed.annotations)
      );
    }
    if (parsed.explainCache && typeof parsed.explainCache === 'object') {
      safeSetItem(
        STUDY_STORAGE_KEYS.EXPLAIN_CACHE,
        JSON.stringify(sanitizeRecord(parsed.explainCache))
      );
    }
    return true;
  } catch {
    return false;
  }
}
