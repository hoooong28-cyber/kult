import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(page, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});

test('cover link announces the current headline and preserves its visible action and destination', () => {
  const article = { id: 'test-story', title: 'A new cover', publishedAt: '2026-12-30', links: [] };
  const modules = {
    'next/link': { default: 'a' },
    '@/components/LegacyGazetteLink': { default: () => null },
    '@/lib/news': { publishedNews: [article] },
    '@/lib/stories': { stories: [] },
    './magazine.module.css': { default: {} },
  };
  const exports = {};
  new Function('require', 'exports', outputText)(id => modules[id] ?? require(id), exports);
  const html = renderToStaticMarkup(exports.default());
  const link = html.match(/<a\b[^>]*>Read the story [^]*?<\/a>/)?.[0];
  assert.ok(link);
  assert.ok(link.includes(`href="/news/${article.id}"`));
  assert.ok(link.includes(`aria-label="Read the story: ${article.title}"`));
});
