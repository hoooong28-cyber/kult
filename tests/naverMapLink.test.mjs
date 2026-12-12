import assert from 'node:assert/strict';
import test from 'node:test';
import { getSelectedNaverMapLink } from '../lib/naverMapLink.ts';

const first = { id: 'first', name_local: '쿠코', address: '서울 성동구 A길 1' };
const second = { id: 'second', name_local: '로우키 성수점', address: '서울 성동구 연무장3길 6' };

test('fallback link and analytics ID both follow the selected location, not the first result', () => {
  assert.deepEqual(getSelectedNaverMapLink([first, second], second.id), {
    href: 'https://map.naver.com/v5/search/' + encodeURIComponent(second.name_local + ' ' + second.address),
    placeId: second.id,
  });
  assert.equal(getSelectedNaverMapLink([first, second], first.id)?.placeId, first.id);
});

test('fallback opens the exact Naver venue when the selected place has a numeric place ID', () => {
  assert.deepEqual(getSelectedNaverMapLink([first, {...second, naver_place_id: '1393890643'}], second.id), {
    href: 'https://map.naver.com/p/entry/place/1393890643',
    placeId: second.id,
  });
});

test('no venue-specific link without a visible selection', () => {
  assert.equal(getSelectedNaverMapLink([first, second], null), null);
  assert.equal(getSelectedNaverMapLink([first], second.id), null);
  assert.equal(getSelectedNaverMapLink([], second.id), null);
});
