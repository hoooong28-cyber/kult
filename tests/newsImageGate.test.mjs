import sharp from 'sharp';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { loadPublishedNews, validateNewsImages } from '../scripts/check-news-images.mjs';

const articles = await loadPublishedNews();
const source = articles.find(a => a.id === 'gentle-monster-intelligent-eyewear');
const clone = () => structuredClone(source);
const errors = async a => (await validateNewsImages([a])).errors.join('\n');

test('existing published data passes; exactly two unchanged legacy articles reported', async () => {
  const result = await validateNewsImages(articles);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.exceptions.sort(), ['illit-oimu-lucky-bok', 'nike-tekken-king']);
});
test('new photo-less article cannot build', async () => {
  const a = { ...clone(), id: 'new-photo-less', figures: [] };
  assert.match(await errors(a), /at least 3/);
});
test('editing legacy photo-less article is no longer exempt', async () => {
  const a = structuredClone(articles.find(a => a.id === 'illit-oimu-lucky-bok'));
  a.title += ' revised';
  assert.match(await errors(a), /at least 3/);
});
test('two pictures and duplicates fail', async () => {
  const a = clone();
  a.figures = a.figures.slice(0, 2);
  assert.match(await errors(a), /at least 3/);
  a.figures.push({ ...a.figures[0] });
  assert.match(await errors(a), /duplicate photo content/);
});
test('missing files, SVG and bad credits or body placements fail', async () => {
  const a = clone();
  a.figures[0].src = '/news/gentle-monster-intelligent-eyewear/missing.webp';
  a.figures[1].src = '/news/gentle-monster-intelligent-eyewear/graphic.svg';
  a.figures[2].credit.href = 'javascript:alert(1)';
  a.figures[3].afterParagraph = 100;
  const result = await errors(a);
  assert.match(result,/missing or unreadable/);
  assert.match(result,/article-local raster/);
  assert.match(result,/HTTPS source credit/);
  assert.match(result,/placement outside/);
});

test('explicit Korean edition cannot silently omit photos', async () => {
  const a = clone();
  a.korean.figures = [];
  const result = await errors(a);
  assert.match(result, /\[ko\]: at least 3/);
  assert.doesNotMatch(result, /\[en\]/);
});
test('Korean figure file, source and placement are independently checked', async () => {
  const a = clone();
  a.korean.figures = structuredClone(a.figures);
  a.korean.figures[0].src = '/news/gentle-monster-intelligent-eyewear/missing.webp';
  a.korean.figures[1].credit.href = 'javascript:alert(1)';
  a.korean.figures[2].afterParagraph = 100;
  const result = await errors(a);
  assert.match(result, /\[ko\].*missing or unreadable/);
  assert.match(result, /\[ko\].*HTTPS source credit/);
  assert.match(result, /\[ko\].*placement outside/);
  assert.doesNotMatch(result, /\[en\]/);
});
test('same images across languages are allowed; duplicate within Korean is not', async () => {
  const a = clone();
  a.korean.figures = structuredClone(a.figures);
  assert.equal(await errors(a), '');
  a.korean.figures.push({...a.korean.figures[0]});
  assert.match(await errors(a), /\[ko\].*duplicate photo content/);
});


test('a valid-looking raster header with corrupt or truncated pixels fails each edition', async () => {
  const a = clone();
  const dir = await mkdtemp(join(tmpdir(), 'kult-photo-decode-'));
  try {
    const articleDir = join(dir, 'news', a.id);
    await mkdir(articleDir, { recursive: true });
    await cp(new URL('../public/news/' + a.id, import.meta.url), articleDir, { recursive: true });
    // This passes the old PNG signature check; there is no actual image data.
    await writeFile(join(articleDir, 'truncated.png'), Buffer.from([137,80,78,71,13,10,26,10]));
    a.figures[0].src = `/news/${a.id}/truncated.png`;
    a.korean.figures = structuredClone(a.figures);
    const result = (await validateNewsImages([a], dir)).errors.join('\n');
    assert.match(result, /\[en\].*photo cannot be fully decoded/);
    assert.match(result, /\[ko\].*photo cannot be fully decoded/);
    assert.doesNotMatch(result, /invalid raster header|missing or unreadable/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('each edition must declare the displayed dimensions, including EXIF rotation', async t => {
  const a = clone();
  const dir = await mkdtemp(join(tmpdir(), 'kult-photo-size-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const articleDir = join(dir, 'news', a.id);
  await mkdir(articleDir, { recursive: true });
  a.figures = a.figures.slice(0, 3);
  for (const [i, fig] of a.figures.entries()) {
    const name = i + '.jpg';
    await sharp({ create: { width: 40, height: 20, channels: 3, background: ['red', 'blue', 'green'][i] } })
      .withMetadata({ orientation: i === 0 ? 6 : 1 })
      .jpeg().toFile(join(articleDir, name));
    fig.src = `/news/${a.id}/${name}`;
    fig.width = i === 0 ? 20 : 40;
    fig.height = i === 0 ? 40 : 20;
  }
  a.korean.figures = structuredClone(a.figures);
  assert.deepEqual((await validateNewsImages([a], dir)).errors, []);

  // Raw dimensions ignore rotation. Even a proportional resize is inaccurate.
  Object.assign(a.figures[0], { width: 40, height: 20 });
  Object.assign(a.korean.figures[1], { width: 20, height: 10 });
  assert.deepEqual((await validateNewsImages([a], dir)).errors, [
    `${a.id} [en]: figure 1: declared 40x20, displayed 20x40`,
    `${a.id} [ko]: figure 2: declared 20x10, displayed 40x20`,
  ]);
});

test('a fully transparent photo fails both editions but partial transparency is valid', async t => {
  const a = structuredClone(articles.find(article => article.id === 'seoul-new-year-bell-2027'));
  const dir = await mkdtemp(join(tmpdir(), 'kult-photo-alpha-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const articleDir = join(dir, 'news', a.id);
  await cp(new URL('../public/news/' + a.id, import.meta.url), articleDir, { recursive: true });
  const { src, width, height } = a.figures[0];
  const target = join(dir, src.slice(1));
  const photo = sharp(fileURLToPath(new URL('../public' + src, import.meta.url)));
  const mask = Buffer.alloc(width * height);
  const render = () => photo.clone().joinChannel(mask, {
    raw: { width, height, channels: 1 },
  }).webp().toFile(target);

  await render();
  assert.deepEqual((await validateNewsImages([a], dir)).errors, [
    `${a.id} [en]: figure 1: fully transparent photo`,
    `${a.id} [ko]: figure 1: fully transparent photo`,
  ]);
  mask.fill(255, width * 10);
  await render();
  assert.deepEqual((await validateNewsImages([a], dir)).errors, []);
});
