import Link from 'next/link';
import { publishedNews } from '@/lib/news';

export default function NewsCards({ home = false }: { home?: boolean }) {
  const CardHeading = home ? 'h3' : 'h2';
  const articles = home ? publishedNews.slice(0, 3) : publishedNews;
  if (!articles.length) return null;

  return (
    <section id="latest-news" aria-labelledby="latest-news-title" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#1c1c1a] pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-stone-700">KULT News</p>
          {home ? <h2 id="latest-news-title" className="mt-2 font-serif text-2xl sm:text-3xl">Latest from Korea</h2>
            : <h1 id="latest-news-title" className="mt-2 font-serif text-3xl sm:text-5xl">Latest from Korea</h1>}
        </div>
        {home && <Link href="/news" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">All news →</Link>}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2">
        {articles.map(article => (
          <li key={article.id}>
            <Link href={`/news/${article.id}`} className="block h-full rounded-2xl border border-[#e6dfd3] p-5 transition-colors hover:border-[#bf703a] focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[.12em] text-stone-700">
                {article.category} · <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </p>
              <CardHeading className="mt-3 font-serif text-xl leading-snug sm:text-2xl">{article.title}</CardHeading>
              <p className="mt-3 text-sm leading-6 text-stone-700">{article.deck}</p>
              <p className="mt-4 text-sm font-semibold underline underline-offset-4">Read the story <span aria-hidden="true">→</span></p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
