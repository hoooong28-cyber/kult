'use client';

import { useEffect } from 'react';

const legacySections = new Set([
  '#cover-story', '#editor-story', '#portfolios', '#map-explore',
  '#gazette-discoveries', '#gazette-places', '#contribute',
]);

// A URL fragment is never sent to the server. Preserve older shared Gazette links in the browser.
export default function LegacyGazetteLink() {
  useEffect(() => {
    function preserveLegacyLink() {
      const { pathname, hash, search } = window.location;
      if (pathname === '/' && legacySections.has(hash)) {
        window.location.replace(`/places${search}${hash}`);
      }
    }
    preserveLegacyLink();
    window.addEventListener('hashchange', preserveLegacyLink);
    return () => window.removeEventListener('hashchange', preserveLegacyLink);
  }, []);

  return null;
}
