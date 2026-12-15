// Use the production site, not VERCEL_URL, which may point to a preview deployment.
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://kult-eight-bice.vercel.app').origin;

export function absoluteSiteUrl(path: `/${string}`) {
  return new URL(path, siteUrl).href;
}
