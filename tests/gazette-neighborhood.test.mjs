import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { matchesGazetteNeighborhood as matches } from '../lib/gazetteNeighborhood.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('Seongsu chip includes Scarf but does not treat Seongdong-gu or Seoul Forest as Seongsu', () => {
  const discovery = read('../data/discoveries.json');
  const pins = discovery.filter(cafe => Number.isFinite(cafe.lat) && Number.isFinite(cafe.lng));
  assert.equal(pins.filter(cafe => matches(cafe.neighborhood, 'all')).length, 15);
  assert.deepEqual(pins.filter(cafe => matches(cafe.neighborhood, 'Seongsu')).map(cafe => cafe.name_local), ['스카프']);
  assert.equal(matches('성동구 · 서울숲', 'Seongsu'), false);
  assert.equal(matches('성동구', 'Seongsu'), false);
  assert.equal(matches('성동구 · 서울숲', 'Seoul Forest'), true);
});
