'use client';

import { useState } from 'react';
import { shareNews, type NewsShareResult } from '@/lib/news-share';

export default function NewsShareButton({ title, url }: { title: string; url: string }) {
  const [result, setResult] = useState<NewsShareResult | null>(null);
  const [busy, setBusy] = useState(false);

  async function share() {
    setBusy(true);
    setResult(null);
    try {
      setResult(await shareNews(navigator, title, url));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-2 text-sm">
      <button type="button" onClick={share} disabled={busy}
        className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 disabled:opacity-60">
        Share article <span aria-hidden="true" className="ml-1">↗</span>
      </button>
      <p role="status" className="text-stone-700">
        {result === 'shared' && 'Share completed.'}
        {result === 'copied' && 'Article link copied.'}
        {result === 'manual' && 'Could not copy automatically. Copy this public link:'}
      </p>
      {result === 'manual' && (
        <a href={url} className="block break-all underline underline-offset-4">{url}</a>
      )}
    </div>
  );
}
