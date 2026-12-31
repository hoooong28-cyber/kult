import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('news card names use the title and visible action while retaining the deck', () => {
  const source = readFileSync(new URL('../components/NewsCards.tsx', import.meta.url), 'utf8');
  const card = source.match(/<li key=\{article.id\}>([\s\S]+?)<\/li>/)?.[1];
  assert.ok(card);
  assert.match(card, /<Link\s+href=\{`\/news\/\$\{article\.id\}`\}[^>]*aria-label=\{`\$\{article\.title\} Read the story`\}/);
  assert.match(card, /<p[^>]*>\{article\.deck\}<\/p>/);
  assert.match(card, />Read the story <span aria-hidden="true">/);
});
