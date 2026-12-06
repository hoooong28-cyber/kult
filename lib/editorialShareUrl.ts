const PUBLIC_KULT_PRODUCTION = 'https://kult-eight-bice.vercel.app';
const PUBLIC_KULT_REVIEW = 'https://kult-git-review-mobile-hong-7332.vercel.app';
const PUBLIC_PICK = /^(?:\/picks\?purpose=(?:date|friends|solo)|\/picks\/(?:samgakji|seongsu-brunch-or-coffee|haebangchon-dessert|yeonnam)(?:\?purpose=(?:date|friends|solo))?|\/collections\/k-seoul-evenings)$/;

export function publicEditorialShareUrl(path: string, pageOrigin: string): string | null {
  if (!PUBLIC_PICK.test(path) || path !== path.trim()) return null;
  // Only the known production origin can emit a production URL. Never share a preview host.
  const publicOrigin = pageOrigin === PUBLIC_KULT_PRODUCTION ? PUBLIC_KULT_PRODUCTION : PUBLIC_KULT_REVIEW;
  return publicOrigin + path;
}
