import assert from 'node:assert/strict';
import test from 'node:test';
import { publicEditorialShareUrl } from '../lib/editorialShareUrl.ts';

test('editorial friend links keep the selected public neighborhood and purpose', () => {
  const origin = 'https://kult-git-review-mobile-hong-7332.vercel.app';
  for (const path of ['/picks/yeonnam?purpose=friends', '/picks?purpose=solo', '/picks/samgakji', '/collections/k-seoul-evenings']) {
    assert.equal(publicEditorialShareUrl(path), origin + path);
  }
});

test('no private paths, external hosts, arbitrary queries or unknown picks can be shared', () => {
  for (const path of ['/archive', '/account', '//other.example/picks/yeonnam', 'https://other.example/picks/yeonnam', '/picks', '/picks/hidden?purpose=date', '/picks/yeonnam?purpose=solo&purpose=date', '/picks/yeonnam?preview=token', '/picks/yeonnam#fragment', '/picks/yeonnam\n']) {
    assert.equal(publicEditorialShareUrl(path), null, path);
  }
});
