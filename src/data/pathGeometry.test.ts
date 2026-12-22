import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBoundedIsoLayout } from './pathGeometry';

const SAMPLE_TITLES = [
  'Reimer–Tiemann Formylation',
  'Abnormal Ring Expansion',
  "Kolbe's Reaction & Aspirin",
  'Selective Hydride Reductions & Chemoselectivity',
  'Active Hydrogen & Acid-Base Traps',
  'Grignard Foundations',
];

test('every pedestal, rail vertex, and floating text plaque stays strictly inside viewport bounds across mobile and desktop widths', () => {
  for (const width of [340, 390, 480, 560, 680]) {
    for (let seed = 0; seed < 8; seed++) {
      const res = buildBoundedIsoLayout(`unit-${seed}`, SAMPLE_TITLES, width, seed);
      assert.equal(res.nodes.length, SAMPLE_TITLES.length);

      for (const node of res.nodes) {
        const tileHalf = width < 460 ? 48 : 64;
        assert.ok(
          node.x - tileHalf >= 0 && node.x + tileHalf <= res.stageWidth,
          `Pedestal x=${node.x} clipped stageWidth=${res.stageWidth}`
        );

        const plaqueLeft =
          node.x + node.plaqueShiftX - node.estimatedPlaqueWidth / 2;
        const plaqueRight =
          node.x + node.plaqueShiftX + node.estimatedPlaqueWidth / 2;
        assert.ok(
          plaqueLeft >= 8 && plaqueRight <= res.stageWidth - 8,
          `Plaque [${plaqueLeft}, ${plaqueRight}] clipped stageWidth=${res.stageWidth}`
        );
      }

      for (const pt of res.trackPoints) {
        assert.ok(
          pt.x >= 12 && pt.x <= res.stageWidth - 12,
          `Track point x=${pt.x} clipped stageWidth=${res.stageWidth}`
        );
      }
    }
  }
});

test('different units and session seeds produce unpredictable non-identical zig-zag layouts', () => {
  const u1 = buildBoundedIsoLayout('unit-1', SAMPLE_TITLES, 560, 1);
  const u2 = buildBoundedIsoLayout('unit-2', SAMPLE_TITLES, 560, 1);
  const u1Reshuffled = buildBoundedIsoLayout('unit-1', SAMPLE_TITLES, 560, 2);

  const xs1 = u1.nodes.map((n) => n.x).join(',');
  const xs2 = u2.nodes.map((n) => n.x).join(',');
  const xs1b = u1Reshuffled.nodes.map((n) => n.x).join(',');

  assert.notEqual(xs1, xs2, 'Different units should not share identical X positions');
  assert.notEqual(xs1, xs1b, 'Different session seeds should shuffle zig-zag positions');

  // Verify consecutive nodes genuinely zig-zag rather than stacking vertically
  for (let i = 1; i < u1.nodes.length; i++) {
    assert.ok(
      Math.abs(u1.nodes[i].x - u1.nodes[i - 1].x) >= 40,
      `Nodes ${i - 1} and ${i} stacked too close horizontally`
    );
  }
});
