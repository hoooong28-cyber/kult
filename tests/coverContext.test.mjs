import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('cover credits and link lists also describe non-product features', () => {
  const home = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');
  assert.match(home, /href=\{image\.credit\.href\}>Image credit: \{image\.credit\.label\}/);
  assert.match(home, /<ul aria-label="Related links"[^>]*>\s*\{lead\.links\.map/);
});
