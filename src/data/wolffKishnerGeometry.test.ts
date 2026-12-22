import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATOM_UNITS,
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  MECHANISM_SECTIONS,
  PALETTE,
  buildInvertedVCoords,
  buildOpenArrowheadPath,
  getAdjacentSectionId,
  getAtomUnitById,
  getSectionById,
  getUnitOpacity,
  toggleAtomUnit,
} from './wolffKishnerGeometry';

test('canvas dimensions match exact reference image aspect ratio', () => {
  assert.equal(CANVAS_WIDTH, 903);
  assert.equal(CANVAS_HEIGHT, 540);
});

test('all section bounds stay completely within the 903x540 canvas', () => {
  for (const section of MECHANISM_SECTIONS) {
    assert.ok(section.bounds.x >= 0, `${section.id} x >= 0`);
    assert.ok(section.bounds.y >= 0, `${section.id} y >= 0`);
    assert.ok(
      section.bounds.x + section.bounds.width <= CANVAS_WIDTH,
      `${section.id} right edge inside canvas`
    );
    assert.ok(
      section.bounds.y + section.bounds.height <= CANVAS_HEIGHT,
      `${section.id} bottom edge inside canvas`
    );
  }
});

test('buildOpenArrowheadPath generates symmetric right-pointing open V chevron', () => {
  const path = buildOpenArrowheadPath(100, 50, 0, 10, 45);
  assert.ok(path.startsWith('M '));
  assert.ok(path.includes(' L 100 50 L '));
  const coords = path
    .replace(/[ML]/g, '')
    .trim()
    .split(/\s+/)
    .map(Number);
  assert.equal(coords.length, 6);
  const [x1, y1, tx, ty, x2, y2] = coords;
  assert.equal(tx, 100);
  assert.equal(ty, 50);
  assert.ok(x1 < 100 && x2 < 100);
  assert.ok(Math.abs(x1 - x2) < 0.05);
  assert.ok(Math.abs((y1 + y2) / 2 - 50) < 0.05);
});

test('buildInvertedVCoords creates symmetric left and right R-bond positions', () => {
  const v = buildInvertedVCoords(148, 208, 27, 17, 8, 12);
  assert.deepEqual(v.vertex, { x: 148, y: 208 });
  assert.deepEqual(v.leftEnd, { x: 121, y: 225 });
  assert.deepEqual(v.rightEnd, { x: 175, y: 225 });
  assert.equal(v.vertex.x - v.leftLabel.x, v.rightLabel.x - v.vertex.x);
  assert.equal(v.leftLabel.y, v.rightLabel.y);
});

test('section lookup and cyclic keyboard navigation work cleanly', () => {
  assert.equal(getSectionById(null), null);
  assert.equal(getSectionById('step2')?.label, 'Step 2');
  assert.equal(getAdjacentSectionId(null, 1), 'reaction');
  assert.equal(getAdjacentSectionId('step3', 1), 'reaction');
  assert.equal(getAdjacentSectionId('reaction', -1), 'step3');
});

test('atom-mapping units have unique colors and deterministic highlight isolation', () => {
  const colors = new Set(ATOM_UNITS.map((u) => u.color));
  assert.equal(colors.size, ATOM_UNITS.length);
  assert.equal(getAtomUnitById('nitrogen')?.color, PALETTE.unitNitrogen);
  assert.equal(getAtomUnitById(null), null);

  assert.equal(toggleAtomUnit(null, 'oxygen'), 'oxygen');
  assert.equal(toggleAtomUnit('oxygen', 'oxygen'), null);
  assert.equal(toggleAtomUnit('oxygen', 'nitrogen'), 'nitrogen');

  assert.equal(getUnitOpacity('oxygen', null), 1);
  assert.equal(getUnitOpacity('oxygen', 'oxygen'), 1);
  assert.equal(getUnitOpacity('oxygen', 'nitrogen'), 0.18);
  assert.equal(getUnitOpacity(['carbon', 'nitrogen'], 'nitrogen'), 1);
  assert.equal(getUnitOpacity(['carbon', 'nitrogen'], 'oxygen'), 0.18);
});
