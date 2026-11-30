'use client';

import { MapLink } from './Interaction';
import { useEffect, useMemo, useState } from 'react';
import { ImportedList, uniqueImportedPlaces } from '@/lib/naverImport';
import { NAVER_IMPORT_FAILURE, NAVER_IMPORT_TIMEOUT, readNaverImportResponse } from '@/lib/naverImportResponse';

import { getCurrentUser, subscribeUser } from '@/lib/userStore';
import { getLocalNaverLists, importedListEvent, saveLocalNaverList } from '@/lib/localNaverLists';
import AuthModal from './AuthModal';

export default function NaverImportPanel({
  onCountChange,
}: {
  onCountChange: (count: number) => void;
}) {
  const [url, setUrl] = useState('');
  const [lists, setLists] = useState<ImportedList[]>([]);
  const [preview, setPreview] = useState<ImportedList | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const refresh = () => {
      try { setLists(getLocalNaverLists()); setReady(true); }
      catch {
        setLists([]);
        setReady(false);
        setError('저장된 목록을 읽지 못했어요. 기존 데이터는 덮어쓰지 않았어요.');
      }
    };
    refresh();
    const unsubscribe = subscribeUser(profile => { setMessage(''); if (!profile) setPreview(null); refresh(); });
    window.addEventListener(importedListEvent, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      unsubscribe();
      window.removeEventListener(importedListEvent, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);


  const places = useMemo(() => uniqueImportedPlaces(lists), [lists]);
  useEffect(() => { onCountChange(places.length); }, [places.length, onCountChange]);
  const visible = places.filter(p => `${p.name} ${p.address} ${p.category}`.toLowerCase().includes(query.toLowerCase()));

  async function loadList(link: string) {
    const ownerAtRequest = getCurrentUser()?.id;
    setBusy(true); setError(''); setMessage(''); setPreview(null);
    try {
      const response = await fetch('/api/import/naver', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: link }), signal: AbortSignal.timeout(30000),
      });
      const list = await readNaverImportResponse(response);
      if (ownerAtRequest && ownerAtRequest !== getCurrentUser()?.id) return;
      setPreview(list);
    } catch (e) {
      const message = e instanceof Error && e.name === 'TimeoutError' ? NAVER_IMPORT_TIMEOUT
        : e instanceof Error && !(e instanceof TypeError) ? e.message : NAVER_IMPORT_FAILURE;
      setError(message);
    }
    finally { setBusy(false); }
  }

  function savePreview() {
    if (!preview || !ready) return;
    if (!getCurrentUser()) { setAuthOpen(true); return; }
    try {
      setLists(saveLocalNaverList(preview)); setPreview(null);
      setMessage(`‘${preview.name}’ ${preview.places.length}개 장소를 저장했습니다. 내 아카이브 서재에 즉시 반영되었습니다.`);
    } catch { setError('브라우저 저장 공간이 부족하거나 차단되어 저장하지 못했습니다.'); }
  }

  return (
    <section id="naver-import" aria-labelledby="naver-import-title" className="scroll-mt-24 rounded-3xl border border-stone-700 bg-stone-900 p-5 sm:p-8 space-y-5">
      <div>
        <p className="text-xs text-amber-300 tracking-widest mb-2">MY PLACES</p>
        <h2 id="naver-import-title" className="font-serif text-2xl font-bold">네이버 지도에서 내 장소 가져오기</h2>
        <p className="text-sm text-stone-300 mt-2">네이버 지도 → 저장 → 리스트 → 공유에서 복사한 링크를 넣어주세요.</p>
        <p className="text-xs text-stone-400 mt-2">일부 공개 또는 전체 공개 목록을 먼저 미리볼 수 있어요. 저장은 이 브라우저 프로필에 남고 다른 기기와 동기화되지 않아요.</p>
      </div>
      <form onSubmit={e => { e.preventDefault(); void loadList(url); }} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="naver-list-url" className="block text-xs mb-2 text-stone-300">저장 목록 공유 링크</label>
          <input id="naver-list-url" type="text" inputMode="url" required maxLength={2048} value={url} onChange={e => {setUrl(e.target.value); setPreview(null);}} placeholder="https://naver.me/…" disabled={busy} className="w-full rounded-xl border border-stone-600 bg-stone-950 px-4 py-3 text-sm" />
        </div>
        <button disabled={busy || !ready} className="self-end w-full sm:w-auto px-5 py-3 rounded-xl bg-amber-300 text-stone-950 font-bold text-sm disabled:opacity-50">{busy ? '목록 불러오는 중…' : '목록 불러오기'}</button>
      </form>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      {message && <p role="status" className="text-sm text-emerald-300">{message}</p>}
      {preview && <div className="rounded-2xl border border-amber-300/40 bg-stone-950 p-4 space-y-4">
        <h3 className="font-bold">{preview.name} · {preview.places.length}개 장소</h3>
        <p className="text-xs text-stone-400">{preview.places.filter(p => !p.available).length}개는 폐업했거나 정보가 없습니다. 해당 표시를 유지한 채 가져옵니다.</p>
        {lists.some(l => l.shareId === preview.shareId) && <p className="text-xs text-amber-200">이 목록은 이미 저장되어 있습니다. 저장하면 기존 목록을 현재 내용으로 갱신합니다.</p>}
        <ul className="max-h-64 overflow-auto divide-y divide-stone-800">
          {preview.places.map(p => <li key={p.id} className="py-2"><span className="text-sm font-semibold">{p.name}</span><span className="ml-2 text-xs text-stone-400">{p.category}{!p.available && ' · 정보 확인 필요'}</span><p className="text-xs text-stone-400 mt-1">{p.address || '주소 정보 없음'}</p></li>)}
        </ul>
        {preview.places.length === 0 && <p className="text-sm text-stone-400">저장된 장소가 없는 목록입니다.</p>}
        <div className="flex gap-3">
          <button onClick={savePreview} className="rounded-xl bg-amber-300 px-4 py-2 text-sm font-bold text-stone-950">내 장소에 저장</button>
          <button onClick={() => setPreview(null)} className="rounded-xl border border-stone-600 px-4 py-2 text-sm">취소</button>
        </div>
      </div>}
      {lists.length > 0 && <div className="space-y-4 border-t border-stone-700 pt-5">
        <h3 className="font-bold">가져온 내 장소 · {places.length}곳</h3>
        <div className="space-y-2">{lists.map(list => <div key={list.shareId} className="flex flex-wrap items-center gap-3 text-xs text-stone-400">
          <a href={list.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-amber-200 underline">{list.name} · {list.places.length}곳</a>
          <span>{new Date(list.importedAt).toLocaleDateString('ko-KR')} 가져옴</span>
          <button disabled={busy} onClick={() => void loadList(list.sourceUrl)} className="border border-stone-600 rounded-lg px-3 py-1 disabled:opacity-50">최신 목록 다시 불러오기</button>
        </div>)}</div>
        <label className="block text-sm">내 장소 검색<input value={query} onChange={e => setQuery(e.target.value)} placeholder="장소명, 지역, 분류" className="block w-full mt-2 rounded-xl border border-stone-600 bg-stone-950 px-4 py-3" /></label>
        <div className="grid sm:grid-cols-2 gap-3 max-h-[560px] overflow-auto">
          {visible.map(place => <article key={place.id} className="rounded-xl border border-stone-700 bg-stone-950 p-4 space-y-2">
            <p className="text-xs text-amber-200">{place.category || '분류 미확인'}</p>
            <h4 className="font-bold">{place.name}</h4>
            {!place.available && <p className="text-xs text-orange-300">폐업 또는 정보 없음 · 확인 필요</p>}
            <p className="text-xs text-stone-400">{place.address || '주소 정보 없음'}</p>
            {place.memo && <p className="text-sm text-stone-300 whitespace-pre-wrap">{place.memo}</p>}
            <MapLink href={place.url} placeId={place.id} className="inline-block text-xs text-amber-200 underline">네이버 지도에서 보기 ↗</MapLink>
          </article>)}
        </div>
        {visible.length === 0 && <p className="text-sm text-stone-400">검색 결과가 없습니다.</p>}
      </div>}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} onActivated={() => { setAuthOpen(false); savePreview(); }} />
    </section>
  );
}
