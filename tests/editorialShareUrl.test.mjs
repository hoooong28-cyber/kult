import assert from 'node:assert/strict';
import test from 'node:test';
import { publicEditorialShareUrl } from '../lib/editorialShareUrl.ts';

const production = 'https://kult-eight-bice.vercel.app';
const publicReview = 'https://kult-git-review-mobile-hong-7332.vercel.app';

test('production friend links keep the live origin, neighborhood and selected purpose', () => {
  for (const path of ['/picks/yeonnam?purpose=friends', '/picks?purpose=solo', '/picks/samgakji', '/collections/k-seoul-evenings']) {
    assert.equal(publicEditorialShareUrl(path, production), production + path);
  }
});

test('preview links use the approved public review origin, not the sender origin', () => {
  const path = '/picks/yeonnam?purpose=friends';
  for (const sender of [publicReview, 'https://kult-git-integration-kult-current-hong-7332.vercel.app', 'http://localhost:3000', 'https://other.example', production + '.other.example']) {
    assert.equal(publicEditorialShareUrl(path, sender), publicReview + path);
  }
});

test('no private paths, external hosts, arbitrary queries or unknown picks can be shared', () => {
  for (const path of ['/archive', '/account', '//other.example/picks/yeonnam', 'https://other.example/picks/yeonnam', '/picks', '/picks/hidden?purpose=date', '/picks/yeonnam?purpose=solo&purpose=date', '/picks/yeonnam?preview=token', '/picks/yeonnam#fragment', '/picks/yeonnam\n']) {
    for (const sender of [production, publicReview]) assert.equal(publicEditorialShareUrl(path, sender), null, path);
  }
});
