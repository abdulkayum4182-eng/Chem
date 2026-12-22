import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STAGES_3D,
  angleBetweenDeg,
  computeWolffKishnerKinematics,
  lengthVec3,
  subVec3,
} from './wolffKishner3DKinematics';

test('ketone reactant at xi=0 has exact trigonal planar 120° geometry and C=O double bond', () => {
  const frame = computeWolffKishnerKinematics(0);
  assert.equal(frame.stageIndex, 0);
  assert.ok(
    Math.abs(frame.r1CR2AngleDeg - 120) < 0.2,
    `Expected ~120° R1-C-R2 angle, got ${frame.r1CR2AngleDeg}`
  );

  const coBond = frame.bonds.find((b) => b.id === 'C-O');
  assert.ok(coBond, 'C=O bond should exist at xi=0');
  assert.equal(coBond.order, 2);

  const nnBond = frame.bonds.find((b) => b.id === 'N1-N2');
  assert.ok(nnBond);
  assert.equal(nnBond.order, 1);
});

test('carbinolamine intermediate at xi=19 has exact tetrahedral ~109.5° geometry', () => {
  const frame = computeWolffKishnerKinematics(19);
  assert.ok(
    Math.abs(frame.r1CR2AngleDeg - 109.5) < 0.3,
    `Expected ~109.5° tetrahedral angle, got ${frame.r1CR2AngleDeg}`
  );
  const vO = subVec3(frame.atoms.O.position, frame.atoms.C.position);
  const vN1 = subVec3(frame.atoms.N1.position, frame.atoms.C.position);
  const oCN1 = angleBetweenDeg(vO, vN1);
  assert.ok(
    Math.abs(oCN1 - 109.5) < 0.3,
    `Expected ~109.5° O-C-N1 angle, got ${oCN1}`
  );
});

test('hydrazone at xi=38 restores 120° sp² planarity and forms C=N double bond', () => {
  const frame = computeWolffKishnerKinematics(38);
  assert.equal(frame.stageIndex, 1);
  assert.ok(Math.abs(frame.r1CR2AngleDeg - 120) < 0.3);
  const cnBond = frame.bonds.find((b) => b.id === 'C-N1');
  assert.ok(cnBond);
  assert.equal(cnBond.order, 2);
});

test('alkyldiimide at xi=64 has N=N double bond, C—N single bond, and tetrahedral carbon', () => {
  const frame = computeWolffKishnerKinematics(64);
  assert.equal(frame.stageIndex, 2);
  assert.ok(Math.abs(frame.r1CR2AngleDeg - 109.5) < 0.3);
  const nnBond = frame.bonds.find((b) => b.id === 'N1-N2');
  const cnBond = frame.bonds.find((b) => b.id === 'C-N1');
  assert.equal(nnBond?.order, 2);
  assert.equal(cnBond?.order, 1);
});

test('N2 extrusion at xi=82 forms triple-bonded N≡N gas and carbanion orbital lobe', () => {
  const frame = computeWolffKishnerKinematics(82);
  assert.equal(frame.stageIndex, 3);
  const nnBond = frame.bonds.find((b) => b.id === 'N1-N2');
  assert.equal(nnBond?.order, 3);

  const carbanionLobe = frame.lobes.find((l) => l.id === 'lobe-C-carbanion');
  assert.ok(carbanionLobe && carbanionLobe.opacity > 0.5);
});

test('final alkane product at xi=100 has 109.5° tetrahedral CH2 geometry and departed N2 gas', () => {
  const frame = computeWolffKishnerKinematics(100);
  assert.equal(frame.stageIndex, 4);
  assert.ok(Math.abs(frame.r1CR2AngleDeg - 109.5) < 0.2);

  const vH1 = subVec3(frame.atoms.H_c1.position, frame.atoms.C.position);
  const vH2 = subVec3(frame.atoms.H_c2.position, frame.atoms.C.position);
  const hCH = angleBetweenDeg(vH1, vH2);
  assert.ok(Math.abs(hCH - 109.5) < 0.2, `Expected ~109.5° H-C-H angle, got ${hCH}`);

  const cnDist = lengthVec3(subVec3(frame.atoms.N1.position, frame.atoms.C.position));
  assert.ok(cnDist > 2.5, `Expected N2 gas departed (>2.5 units), got ${cnDist}`);
  assert.equal(frame.atoms.O.opacity, 0);
});

test('kinematics produces finite coordinates across full 0..100 sweep and all stage targets', () => {
  assert.equal(STAGES_3D.length, 5);
  for (let xi = 0; xi <= 100; xi += 5) {
    const frame = computeWolffKishnerKinematics(xi);
    for (const pose of Object.values(frame.atoms)) {
      for (const coord of pose.position) {
        assert.ok(Number.isFinite(coord), `Non-finite coord at xi=${xi} for ${pose.id}`);
      }
      assert.ok(pose.opacity >= 0 && pose.opacity <= 1);
    }
  }
});
