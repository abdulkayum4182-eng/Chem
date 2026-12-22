/**
 * Sharded Visual Registry for Need-Based 5-Archetype Chemistry Visuals
 * (35 Concept Lessons with per-beat specs, 35 Guided Worked Examples, 356 MCQ Solutions)
 * plus backwards-compatible legacy MechanismSceneSpec lookup during transition.
 */

import {
  validateChemVisualSpec,
  validateMechanismScene,
  type SceneValidationIssue,
} from './mechanismLayout';
import type {
  ChemVisualSpec,
  LessonBeatsVisualSpec,
  MechanismSceneSpec,
  WorkedExampleVisualSpec,
  WorkedExampleVisualStageSpec,
} from './mechanismTypes';

// Need-based 5-archetype registries
const lessonBeatVisualRegistry = new Map<string, LessonBeatsVisualSpec>();
const workedExampleStageRegistry = new Map<string, WorkedExampleVisualStageSpec>();
const mcqVisualRegistry = new Map<string, ChemVisualSpec>();

// Legacy MechanismSceneSpec registries (kept intact until Wave 1 Turn 2 migrates Pilot 1.1)
const lessonRegistry = new Map<string, MechanismSceneSpec>();
const workedExampleRegistry = new Map<string, WorkedExampleVisualSpec>();
const mcqSolutionRegistry = new Map<string, MechanismSceneSpec>();

/* ---------- Need-Based 5-Archetype Registration ---------- */

export function registerLessonBeatVisuals(
  entries: Record<string, LessonBeatsVisualSpec>
): void {
  for (const [key, spec] of Object.entries(entries)) {
    lessonBeatVisualRegistry.set(key, spec);
  }
}

export function registerVisualWorkedExamples(
  entries: Record<string, WorkedExampleVisualStageSpec>
): void {
  for (const [key, spec] of Object.entries(entries)) {
    workedExampleStageRegistry.set(key, spec);
  }
}

export function registerMcqVisuals(entries: Record<string, ChemVisualSpec>): void {
  for (const [key, spec] of Object.entries(entries)) {
    mcqVisualRegistry.set(key, spec);
  }
}

export function getLessonBeatVisuals(topicKey: string): LessonBeatsVisualSpec | null {
  return lessonBeatVisualRegistry.get(topicKey) ?? null;
}

export function getVisualWorkedExample(
  exampleIdOrTopicKey: string
): WorkedExampleVisualStageSpec | null {
  return workedExampleStageRegistry.get(exampleIdOrTopicKey) ?? null;
}

export function getMcqVisual(questionIdOrVisualKey: string): ChemVisualSpec | null {
  return mcqVisualRegistry.get(questionIdOrVisualKey) ?? null;
}

/* ---------- Legacy Registration (Backwards Compatible) ---------- */

export function registerLessonMechanisms(
  entries: Record<string, MechanismSceneSpec>
): void {
  for (const [key, spec] of Object.entries(entries)) {
    lessonRegistry.set(key, spec);
  }
}

export function registerWorkedExampleMechanisms(
  entries: Record<string, WorkedExampleVisualSpec>
): void {
  for (const [key, spec] of Object.entries(entries)) {
    workedExampleRegistry.set(key, spec);
  }
}

export function registerMcqSolutionMechanisms(
  entries: Record<string, MechanismSceneSpec>
): void {
  for (const [key, spec] of Object.entries(entries)) {
    mcqSolutionRegistry.set(key, spec);
  }
}

export function getLessonMechanism(topicKey: string): MechanismSceneSpec | null {
  return lessonRegistry.get(topicKey) ?? null;
}

export function getWorkedExampleMechanism(
  exampleIdOrTopicKey: string
): WorkedExampleVisualSpec | null {
  return workedExampleRegistry.get(exampleIdOrTopicKey) ?? null;
}

export function getMcqSolutionMechanism(
  questionIdOrVisualKey: string
): MechanismSceneSpec | null {
  return mcqSolutionRegistry.get(questionIdOrVisualKey) ?? null;
}

export function getMechanismRegistryCounts(): {
  lessons: number;
  workedExamples: number;
  mcqSolutions: number;
  total: number;
} {
  const lessons = new Set([
    ...lessonRegistry.keys(),
    ...lessonBeatVisualRegistry.keys(),
  ]).size;
  const workedExamples = new Set([
    ...workedExampleRegistry.keys(),
    ...workedExampleStageRegistry.keys(),
  ]).size;
  const mcqSolutions = new Set([
    ...mcqSolutionRegistry.keys(),
    ...mcqVisualRegistry.keys(),
  ]).size;
  return {
    lessons,
    workedExamples,
    mcqSolutions,
    total: lessons + workedExamples + mcqSolutions,
  };
}

export interface MechanismAuditReport {
  checkedCount: number;
  errors: SceneValidationIssue[];
  warnings: SceneValidationIssue[];
}

export function auditRegisteredMechanisms(): MechanismAuditReport {
  const errors: SceneValidationIssue[] = [];
  const warnings: SceneValidationIssue[] = [];
  let checkedCount = 0;

  const inspectLegacyMap = (map: Map<string, MechanismSceneSpec>) => {
    for (const scene of map.values()) {
      checkedCount++;
      const issues = validateMechanismScene(scene);
      for (const issue of issues) {
        if (issue.severity === 'error') errors.push(issue);
        else warnings.push(issue);
      }
    }
  };

  const inspectVisual = (visual: ChemVisualSpec) => {
    checkedCount++;
    const issues = validateChemVisualSpec(visual);
    for (const issue of issues) {
      if (issue.severity === 'error') errors.push(issue);
      else warnings.push(issue);
    }
  };

  inspectLegacyMap(lessonRegistry);
  inspectLegacyMap(workedExampleRegistry);
  inspectLegacyMap(mcqSolutionRegistry);

  for (const lesson of lessonBeatVisualRegistry.values()) {
    for (const beat of lesson.beats) inspectVisual(beat);
  }
  for (const we of workedExampleStageRegistry.values()) {
    inspectVisual(we.lockedVisual);
    inspectVisual(we.unlockedVisual);
  }
  for (const mcq of mcqVisualRegistry.values()) {
    inspectVisual(mcq);
  }

  return { checkedCount, errors, warnings };
}

/** Test-only helper to clear registries in isolated unit tests */
export function _clearMechanismRegistriesForTest(): void {
  lessonBeatVisualRegistry.clear();
  workedExampleStageRegistry.clear();
  mcqVisualRegistry.clear();
  lessonRegistry.clear();
  workedExampleRegistry.clear();
  mcqSolutionRegistry.clear();
}
