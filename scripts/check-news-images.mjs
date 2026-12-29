import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import ts from 'typescript';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const digest = value => createHash('sha256').update(value).digest('hex');
// Preserve only the exact two already-live, image-less records while editors
// find cleared photographs. Changing either record requires the new standard.
// Never add new exceptions; remove an entry when its article is remediated.
const legacy = new Map([
  ['illit-oimu-lucky-bok', '1311650327834b939ce8a03efbcfda797ebe7238d960baa44aff419f4a7b6194'],
  ['nike-tekken-king', '043be7b7da3126e80ba682ecd60fcf6c24263d9df4bc5dc5099ad42bbea842b3'],
]);

const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const isHttps = value => {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
};
function matchesRasterHeader(src, b) {
  if (/\.webp$/i.test(src)) return b.length >= 12 && b.toString('ascii',0,4) === 'RIFF' && b.toString('ascii',8,12) === 'WEBP';
  if (/\.jpe?g$/i.test(src)) return b.length >= 4 && b[0] === 0xff && b[1] === 0xd8 && b.at(-2) === 0xff && b.at(-1) === 0xd9;
  if (/\.png$/i.test(src)) return b.length >= 8 && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  return false;
}

export async function validateNewsImages(articles, publicDir = join(root, 'public')) {
  const errors = [], exceptions = [];
  // Decode each unique file once across both editions. Header checks alone
  // accept truncated files that can show blank images in the browser.
  const decodeResults = new Map();
  for (const article of articles) {
    const { id, figures = [], paragraphs = [] } = article;
    if (legacy.get(id) === digest(JSON.stringify(article))) {
      exceptions.push(id);
      continue;
    }
    // Match the actual two reading modes. Shared assets may appear once in
    // each language, but each rendered edition must independently pass.
    const editions = [
      ['en', figures, paragraphs],
      ['ko', article.korean?.figures ?? figures, article.korean?.paragraphs ?? []],
    ];
    for (const [locale, editionFigures, editionParagraphs] of editions) {
      const hashes = new Set(), paths = new Set();
      if (editionFigures.length < 3) errors.push(`${id} [${locale}]: at least 3 distinct body photos required`);
      for (const [index, fig] of editionFigures.entries()) {
        const prefix = `${id} [${locale}]: figure ${index + 1}`;
        // Only article-local raster assets; cover-only references and SVG graphics don't count.
        const slugOk = /^[a-z0-9-]+$/.test(id);
        const srcOk = slugOk && typeof fig.src === 'string' &&
          fig.src.startsWith(`/news/${id}/`) &&
          /^[a-zA-Z0-9_-]+\.(?:webp|jpe?g|png)$/i.test(fig.src.slice(`/news/${id}/`.length));
        if (!srcOk) { errors.push(`${prefix}: expected an article-local raster photo`); continue; }
        if (paths.has(fig.src)) errors.push(`${prefix}: duplicate photo path`);
        paths.add(fig.src);
        if (!Number.isInteger(fig.afterParagraph) || fig.afterParagraph < 0 || fig.afterParagraph >= editionParagraphs.length)
          errors.push(`${prefix}: placement outside the ${locale} body`);
        if (!Number.isInteger(fig.width) || !Number.isInteger(fig.height) || fig.width <= 0 || fig.height <= 0)
          errors.push(`${prefix}: invalid photo dimensions`);
        if (!nonempty(fig.alt) || !nonempty(fig.caption) || !nonempty(fig.credit?.label) || !isHttps(fig.credit?.href))
          errors.push(`${prefix}: missing alt, caption or HTTPS source credit`);
        try {
          const bytes = await readFile(join(publicDir, fig.src.slice(1)));
          if (!matchesRasterHeader(fig.src, bytes)) errors.push(`${prefix}: invalid raster header`);
          const hash = digest(bytes);
          if (!decodeResults.has(hash)) {
            try {
              // stats requires a complete pixel decode, not just metadata/header parsing.
              const image = sharp(bytes, { failOn: 'warning' });
              const { channels } = await image.stats();
              const { autoOrient, hasAlpha } = await image.metadata();
              // Browsers apply EXIF orientation before displaying the photo.
              decodeResults.set(hash, {
                ...autoOrient,
                transparent: hasAlpha && channels.at(-1).max === 0,
              });
            } catch {
              decodeResults.set(hash, false);
            }
          }
          const size = decodeResults.get(hash);
          if (!size) errors.push(`${prefix}: photo cannot be fully decoded`);
          else if (size.width !== fig.width || size.height !== fig.height)
            errors.push(`${prefix}: declared ${fig.width}x${fig.height}, displayed ${size.width}x${size.height}`);
          if (size?.transparent) errors.push(`${prefix}: fully transparent photo`);
          if (hashes.has(hash)) errors.push(`${prefix}: duplicate photo content`);
          hashes.add(hash);
        } catch { errors.push(`${prefix}: local photo missing or unreadable`); }
      }
    }
  }
  return { errors, exceptions };
}

// The existing TypeScript dataset is self-contained. Use the installed compiler
// instead of requiring an experimental Node flag in production builds.
export async function loadPublishedNews(path = join(root, 'lib/news.ts')) {
  const source = await readFile(path, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  });
  return (await import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'))).publishedNews;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, exceptions } = await validateNewsImages(await loadPublishedNews());
  for (const id of exceptions) console.warn(`Existing photo-less article awaiting remediation: ${id}`);
  if (errors.length) {
    console.error('KULT editorial photo gate failed:\n' + errors.join('\n'));
    process.exitCode = 1;
  } else console.log('KULT editorial photo gate passed.');
}
