import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gazetteArea, groupGazettePlaces } from '../lib/gazetteAreas.mjs';

const load = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('all 15 discoveries appear exactly once in distinct neighborhoods, without changing eligibility', () => {
  const rows = load('../data/discoveries.json');
  const groups = groupGazettePlaces(rows);
  assert.equal(groups.length, 15);
  assert.equal(new Set(groups.flatMap(group => group.cafes.map(cafe => cafe.id))).size, 15);
  assert.ok(rows.every(cafe => cafe.content_status === 'discovered'));
  assert.equal(gazetteArea('성동구 · 성수').id, gazetteArea('Seongsu').id);
  assert.notEqual(gazetteArea('서울숲').id, gazetteArea('Seongsu').id);
  assert.notEqual(gazetteArea('강남구').id, gazetteArea('강남구 · 압구정').id);
});
