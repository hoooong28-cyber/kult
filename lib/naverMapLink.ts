import type { CuratedCafe } from './types';

type MapPlace = Pick<CuratedCafe, 'id' | 'name_local' | 'address' | 'naver_place_id'>;

export function getSelectedNaverMapLink(places: readonly MapPlace[], selectedId?: string | null) {
  const place = places.find(({ id }) => id === selectedId);
  if (!place) return null;

  const exactId = place.naver_place_id?.trim();
  const href = exactId && /^\d+$/.test(exactId)
    ? `https://map.naver.com/p/entry/place/${exactId}`
    : `https://map.naver.com/v5/search/${encodeURIComponent(`${place.name_local} ${place.address}`.trim())}`;
  return { href, placeId: place.id };
}
