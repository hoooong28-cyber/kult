import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { getNews, publishedNews } from '@/lib/news';
import { absoluteSiteUrl, siteUrl } from '@/lib/site-url';

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedNews.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getNews((await params).id);
  if (!article) return {};
  const url = absoluteSiteUrl(`/news/${article.id}`);
  const image = article.figures?.[0];
  return {
    title: `${article.title} | KULT`,
    description: article.deck,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.deck,
      type: 'article',
      url,
      siteName: 'KULT',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(image ? { images: [{ url: absoluteSiteUrl(image.src), width: image.width, height: image.height, alt: image.alt }] } : {}),
    },
  };
}

export default async function NewsDetail({ params }: Props) {
  const article = getNews((await params).id);
  if (!article) notFound();

  const url = absoluteSiteUrl(`/news/${article.id}`);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title,
    description: article.deck,
    inLanguage: 'en',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    publisher: { '@type': 'Organization', name: 'KULT', url: siteUrl },
    ...(article.author ? { author: { '@type': 'Organization', name: article.author, url: siteUrl } } : {}),
    ...(article.figures?.length ? { image: article.figures.map(({ src }) => absoluteSiteUrl(src)) } : {}),
  };
  // Replace literal "<" so editorial text cannot terminate the JSON-LD script.
  const articleJson = JSON.stringify(articleSchema).replace(/</g, '\\u003c');

  const productNotes = (
    <section aria-labelledby="product-links" className="my-8 rounded-2xl border border-[#e6dfd3] p-5 sm:p-6">
          <h2 id="product-links" className="font-serif text-xl">Product notes</h2>
          <p className="mt-2 text-sm text-stone-700">{article.productNote}</p>
          <ul className="mt-3">{article.links.map(({ label, href }) => (
            <li key={href}><a href={href} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{label}</a></li>
          ))}</ul>
        </section>
  );

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-14">
      <nav aria-label="KULT" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">KULT home</Link>
        <Link href="/news" className="inline-flex min-h-11 items-center underline underline-offset-4">All news</Link>
      </nav>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJson }} />
        <header className="mb-8 border-b border-[#e6dfd3] pb-7">
          <p className="text-xs font-bold uppercase tracking-[.12em] text-stone-700">
            KULT · {article.category}
            {!article.updatedAt && <> · <time dateTime={article.publishedAt}>{article.publishedAt}</time></>}
          </p>
          {article.updatedAt && (
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-700">
              <span>Published <time dateTime={article.publishedAt}>{article.publishedAt}</time></span>
              <span>Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time></span>
            </p>
          )}
          <h1 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 text-lg leading-7 text-stone-700">{article.deck}</p>
        </header>
        {!article.figures?.length && !article.sectionHeadings && productNotes}
        <div className="space-y-5 text-base leading-7 sm:text-lg sm:leading-8">
          {article.paragraphs.map((p, index) => (
            <Fragment key={p}>
              {article.sectionHeadings?.en[index] && <h2 className="mt-8 font-serif text-xl leading-snug sm:text-2xl">{article.sectionHeadings.en[index]}</h2>}
              <p>{p}</p>
              {article.figures?.filter((figure) => figure.afterParagraph === index).map((figure) => (
                <figure key={figure.src} className="my-8 space-y-3">
                  {/* Same-origin, pre-sized artwork and photo; preserve the full frame. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height}
                    loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="block h-auto w-full rounded-lg" />
                  <figcaption className="space-y-1 text-sm leading-6 text-stone-700">
                    <p>{figure.caption}</p>
                    <p>Source: <a href={figure.credit.href} className="underline underline-offset-4">{figure.credit.label}</a>
                      {figure.license && <> · <a href={figure.license.href} className="underline underline-offset-4">{figure.license.label}</a></>}
                    </p>
                    {figure.related && <a href={figure.related.href} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{figure.related.label}</a>}
                  </figcaption>
                </figure>
              ))}
            </Fragment>
          ))}
        </div>
        {article.figures?.length || article.sectionHeadings ? productNotes : null}
        <details lang="ko" className="my-8 border-y border-[#e6dfd3] py-3">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">한국어로 읽기</summary>
          <h2 className="mt-4 text-xl font-semibold">{article.korean.title}</h2>
          <div className="my-4 space-y-4 leading-7">{article.korean.paragraphs.map((p, index) => (
            <Fragment key={p}>
              {article.sectionHeadings?.ko[index] && <h3 className="mt-7 font-semibold">{article.sectionHeadings.ko[index]}</h3>}
              <p>{p}</p>
              {article.korean.figures?.filter((figure) => figure.afterParagraph === index).map((figure) => (
                <figure key={figure.src} className="my-8 space-y-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height}
                    loading="lazy" decoding="async" className="block h-auto w-full rounded-lg" />
                  <figcaption className="space-y-1 text-sm leading-6 text-stone-700">
                    <p>{figure.caption}</p>
                    <p>출처: <a href={figure.credit.href} className="underline underline-offset-4">{figure.credit.label}</a>
                      {figure.license && <> · <a href={figure.license.href} className="underline underline-offset-4">{figure.license.label}</a></>}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </Fragment>
          ))}</div>
        </details>
        <section aria-labelledby="news-sources">
          <h2 id="news-sources" className="font-serif text-xl">Sources</h2>
          <ul>{article.sources.map(({ label, href }) => (
            <li key={href}><a className="inline-flex min-h-11 items-center text-sm underline underline-offset-4" href={href}>{label}</a></li>
          ))}</ul>
        </section>
      </article>
    </div>
  );
}
