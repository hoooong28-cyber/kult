import Link from 'next/link';
import NewsCards from '@/components/NewsCards';

export const metadata = {
  title: 'KULT News | Latest from Korea',
  description: 'KULT’s latest stories on Korean products, design and culture.',
};

export default function NewsIndex() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
      <nav aria-label="KULT" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link href="/" className="min-h-11 inline-flex items-center underline">KULT home</Link>
        <Link href="/places#map-explore" className="min-h-11 inline-flex items-center underline">Seoul map</Link>
        <Link href="/archive" className="min-h-11 inline-flex items-center underline">My archive</Link>
      </nav>
      <NewsCards />
    </div>
  );
}
