import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRIGNARD_RECAP_ROWS,
  HYDRIDE_AGENTS,
  ORGANOMETALLIC_EN_SCALE,
  ORGANOMETALLIC_PREPS,
  SCHLENK_EQUILIBRIUM_TEXT,
  getNextPage,
  getPrevPage,
  parsePageParam,
} from './reductionDeckData';

test('Grignard recap accurately separates Formaldehyde (1° Alcohol) from other aldehydes (2° Alcohol)', () => {
  const formaldehyde = GRIGNARD_RECAP_ROWS.find((r) => r.substrate === 'Formaldehyde');
  const aldehydes = GRIGNARD_RECAP_ROWS.find((r) => r.substrate === 'Other Aldehydes');
  assert.ok(formaldehyde);
  assert.ok(aldehydes);
  assert.equal(formaldehyde.product, '1° Alcohol');
  assert.equal(aldehydes.product, '2° Alcohol');
});

test('Organometallic data uses corrected Gilman spelling and complete Schlenk equilibrium', () => {
  const gilmanPrep = ORGANOMETALLIC_PREPS.find((p) => p.products.includes('R₂CuLi'));
  assert.ok(gilmanPrep);
  assert.equal(gilmanPrep.label, 'Gilman reagent');
  assert.ok(!gilmanPrep.label.includes('Gillmann'));

  const cuEntry = ORGANOMETALLIC_EN_SCALE.find((e) => e.symbol === 'Cu');
  assert.ok(cuEntry && cuEntry.reagent.includes('Gilman'));
  assert.ok(SCHLENK_EQUILIBRIUM_TEXT.includes('R₂Mg'));
});

test('Hydride matrix includes all 4 agents (LAH, NaBH4, B2H6, DIBAL-H) with consistent NaBH4 scope', () => {
  assert.equal(HYDRIDE_AGENTS.length, 4);
  const ids = HYDRIDE_AGENTS.map((a) => a.id);
  assert.deepEqual(ids, ['lah', 'sbh', 'b2h6', 'dibal']);

  const sbh = HYDRIDE_AGENTS.find((a) => a.id === 'sbh');
  assert.ok(sbh);
  assert.equal(sbh.reduces['acid-halide'], '1° Alcohol');
  assert.equal(sbh.reduces['aldehyde-ketone'], '1° / 2° Alcohol');
  assert.ok(sbh.reduces['amide-nitrile'].includes('Imines'));
});

test('Page query parser and page navigation helpers route cleanly between Pages 1, 2, and 3', () => {
  assert.equal(parsePageParam(''), 1);
  assert.equal(parsePageParam('?page=1'), 1);
  assert.equal(parsePageParam('?page=2'), 2);
  assert.equal(parsePageParam('?page=wolff-kishner'), 2);
  assert.equal(parsePageParam('?inspect3d=1'), 2);
  assert.equal(parsePageParam('?page=3'), 3);
  assert.equal(parsePageParam('?page=oxidation'), 3);
  assert.equal(getNextPage(1), 2);
  assert.equal(getNextPage(2), 3);
  assert.equal(getPrevPage(3), 2);
  assert.equal(getPrevPage(2), 1);
});
