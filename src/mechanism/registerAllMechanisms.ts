/**
 * Central bootstrap that registers all modular 2D Mechanism slices.
 * Imported once at application startup (`src/main.tsx`) and in automated audit tests.
 */

import { registerUnit1PilotMechanisms } from './data/unit1PilotMechanisms';
import { registerUnit1And2LessonsA } from './data/unit1And2LessonsA';
import { registerUnit2And3LessonsA } from './data/unit2And3LessonsA';
import { registerUnit3And4LessonsB } from './data/unit3And4LessonsB';
import { registerUnit5To7Lessons } from './data/unit5To7Lessons';
import { registerUnit8And9Lessons } from './data/unit8And9Lessons';
import { registerUnit1McqVisuals } from './data/unit1McqVisuals';
import { registerUnit2McqVisuals } from './data/unit2McqVisuals';
import { registerUnit3McqVisuals } from './data/unit3McqVisuals';
import { registerUnit4McqVisuals } from './data/unit4McqVisuals';
import { registerUnit5McqVisuals } from './data/unit5McqVisuals';
import { registerUnit6To8McqVisuals } from './data/unit6To8McqVisuals';
import { registerUnit9CheckpointsMcqVisuals } from './data/unit9CheckpointsMcqVisuals';
import { registerUnit9PyqPart1McqVisuals } from './data/unit9PyqPart1McqVisuals';
import { registerUnit9PyqPart2McqVisuals } from './data/unit9PyqPart2McqVisuals';
import { registerUnit9PyqPart3McqVisuals } from './data/unit9PyqPart3McqVisuals';
import { registerUnit9PyqPart4McqVisuals } from './data/unit9PyqPart4McqVisuals';
import { registerC2Unit1Mechanisms } from './data/c2Unit1Mechanisms';
import { registerC2Unit1Part2Mechanisms } from './data/c2Unit1Part2Mechanisms';
import { registerC2Unit2Mechanisms } from './data/c2Unit2Mechanisms';
import { registerC2Unit2Part2Mechanisms } from './data/c2Unit2Part2Mechanisms';
import { registerC2Unit3Mechanisms } from './data/c2Unit3Mechanisms';
import { registerC2Unit4Mechanisms } from './data/c2Unit4Mechanisms';

let initialized = false;

export function ensureAllMechanismsRegistered(): void {
  if (initialized) return;
  initialized = true;
  registerUnit1PilotMechanisms();
  registerUnit1And2LessonsA();
  registerUnit2And3LessonsA();
  registerUnit3And4LessonsB();
  registerUnit5To7Lessons();
  registerUnit8And9Lessons();
  registerUnit1McqVisuals();
  registerUnit2McqVisuals();
  registerUnit3McqVisuals();
  registerUnit4McqVisuals();
  registerUnit5McqVisuals();
  registerUnit6To8McqVisuals();
  registerUnit9CheckpointsMcqVisuals();
  registerUnit9PyqPart1McqVisuals();
  registerUnit9PyqPart2McqVisuals();
  registerUnit9PyqPart3McqVisuals();
  registerUnit9PyqPart4McqVisuals();
  registerC2Unit1Mechanisms();
  registerC2Unit1Part2Mechanisms();
  registerC2Unit2Mechanisms();
  registerC2Unit2Part2Mechanisms();
  registerC2Unit3Mechanisms();
  registerC2Unit4Mechanisms();
}

// Auto-register on module import
ensureAllMechanismsRegistered();
