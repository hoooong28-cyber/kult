export type NewsShareResult = 'shared' | 'copied' | 'cancelled' | 'manual';

type ShareTarget = {
  share?: (data: ShareData) => Promise<void>;
  canShare?: (data: ShareData) => boolean;
  clipboard?: Pick<Clipboard, 'writeText'>;
};

/** Always use the supplied canonical URL; never capture preview or query state. */
export async function shareNews(target: ShareTarget, title: string, url: string): Promise<NewsShareResult> {
  const data = { title, url };
  if (typeof target.share === 'function') {
    try {
      if (!target.canShare || target.canShare(data)) {
        await target.share(data);
        return 'shared';
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return 'cancelled';
      // In-app browsers may expose native share but refuse to open it.
    }
  }
  try {
    if (target.clipboard) {
      await target.clipboard.writeText(url);
      return 'copied';
    }
  } catch {
    // Clipboard access may also be denied. Show the canonical URL for manual copy.
  }
  return 'manual';
}
