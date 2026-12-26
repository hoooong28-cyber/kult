import test from 'node:test';
import assert from 'node:assert/strict';
import { shareNews } from '../lib/news-share.ts';

const title = 'When Bamboo Became Porcelain in Seoul';
const url = 'https://kult-eight-bice.vercel.app/news/bamboo-porcelain-seoul';

test('native share uses canonical public article URL', async () => {
  let sent;
  assert.equal(await shareNews({ share: async data => { sent = data; } }, title, url), 'shared');
  assert.deepEqual(sent, { title, url });
});
test('unsupported or failing native share copies the public URL', async () => {
  for (const target of [{}, { canShare: () => false, share: async () => assert.fail('unsupported') }, { share: async () => { throw new Error('unavailable'); } }]) {
    let copied;
    const result = await shareNews({ ...target, clipboard: { writeText: async text => { copied = text; } } }, title, url);
    assert.equal(result, 'copied');
    assert.equal(copied, url);
  }
});
test('cancelling native share does not copy', async () => {
  let copied = false;
  const result = await shareNews({ share: async () => { throw new DOMException('Cancelled', 'AbortError'); }, clipboard: { writeText: async () => { copied = true; } } }, title, url);
  assert.equal(result, 'cancelled');
  assert.equal(copied, false);
});
test('denied or missing clipboard exposes manual copy', async () => {
  assert.equal(await shareNews({}, title, url), 'manual');
  assert.equal(await shareNews({ clipboard: { writeText: async () => { throw new Error('denied'); } } }, title, url), 'manual');
});
