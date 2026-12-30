import Link from 'next/link';
import LegacyGazetteLink from '@/components/LegacyGazetteLink';
import { publishedNews } from '@/lib/news';
import { stories } from '@/lib/stories';
import styles from './magazine.module.css';

const nav = [
  { label: 'Latest', href: '/news' },
  { label: 'Places', href: '/places' },
  { label: 'Map', href: '/places#map-explore' },
  { label: 'Saved', href: '/archive' },
];

export default function HomePage() {
  // Keep the latest illustrated story on the cover; new columns without cleared images still enter Latest.
  const lead = publishedNews.find(article => article.figures?.length) ?? publishedNews[0];
  const later = publishedNews.filter(article => article.id !== lead?.id);
  const image = lead?.figures?.[0];

  return (
    <div className={styles.paper}>
      <LegacyGazetteLink />
      <div className={styles.issue}>
        <a href="/" className={`${styles.wordmark} ${styles.mobileWordmark}`} aria-label="KULT home">KUL<span>T</span></a>
        <nav aria-label="KULT" className={styles.nav}>
          {nav.map(({ label, href }) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <section className={styles.cover} aria-labelledby="cover-headline">
          <div className={styles.copy}>
            <a href="/" className={`${styles.wordmark} ${styles.desktopWordmark}`} aria-label="KULT home">KUL<span>T</span></a>
            <div className={styles.issueLine}>
              <span>Cover story</span>
              {lead && <time dateTime={lead.publishedAt}>{lead.publishedAt.replaceAll('-', '.')}</time>}
            </div>
            {lead ? <>
              <h1 id="cover-headline"><Link href={`/news/${lead.id}`}>{lead.title}</Link></h1>
              <p className={styles.deck}>{lead.deck}</p>
              <Link className={styles.read} href={`/news/${lead.id}`} aria-label={`Read the story: ${lead.title}`}>Read the story <span aria-hidden="true">↗</span></Link>
            </> : <>
              <h1 id="cover-headline">New from Korea</h1>
              <p className={styles.deck}>New releases from Korea and places worth knowing in Seoul.</p>
            </>}
          </div>

          {lead && <div className={styles.plate}>
            {image ? <figure>
              <Link href={`/news/${lead.id}`} className={styles.image} aria-label={`Read: ${lead.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" decoding="async" />
              </Link>
              <figcaption className={styles.credit}>
                <a href={image.credit.href}>Product image: {image.credit.label}</a>
                <span>{lead.category}</span>
              </figcaption>
            </figure> : lead.coverLabel && <Link href={`/news/${lead.id}`} className={styles.typeCover} aria-label={`Read: ${lead.title}`}>
              <span>Gentle Monster</span>
              <strong>{lead.coverLabel}</strong>
            </Link>}
            <ul aria-label="Product links" className={styles.productLinks}>
              {lead.links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </div>}
        </section>

        {later.length > 0 && <section className={styles.index} aria-labelledby="latest">
          <h2 id="latest">Latest from Korea</h2>
          {later.slice(0, 4).map(article => <Link key={article.id} className={styles.row} href={`/news/${article.id}`}>
            <span>{article.category}</span><strong>{article.title}</strong><span aria-hidden="true">↗</span>
          </Link>)}
          <Link href="/news" className={styles.read}>All news <span aria-hidden="true">↗</span></Link>
        </section>}
        <section className={styles.index} aria-labelledby="places-heading">
          <h2 id="places-heading">Out in Seoul</h2>
          <Link className={styles.row} href="/places">
            <span>Places</span><strong>Explore Seoul by neighborhood</strong><span aria-hidden="true">↗</span>
          </Link>
          {stories.map(story => <Link key={story.id} className={styles.row} href={`/story/${story.id}`}>
            <span>Stories</span><strong lang="ko">{story.title}</strong><span aria-hidden="true">↗</span>
          </Link>)}
        </section>
      </div>
    </div>
  );
}
