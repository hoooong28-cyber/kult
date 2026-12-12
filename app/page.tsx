import LegacyGazetteLink from '@/components/LegacyGazetteLink';
import styles from './display.module.css';

const story = '/news/bigbang-dooly';
const assets = story + '/';
export default function HomePage() {
  return <div className={styles.display}>
    <LegacyGazetteLink />
    <header><a href="/" aria-label="KULT home"><b>⌜ KULT</b></a><nav><a href="/news">Latest</a><a href="/places">Seoul guide</a><a href="/places#map-explore">Map</a><a href="/archive">Saved</a></nav></header>
    <div className={styles.line}><span>ON DISPLAY / 01</span><time dateTime="2026-12-11">11 DEC 2026 / SEOUL</time></div>
    <section className={styles.cover}><div><h1><a href={story} style={{ textDecoration: 'none' }}>A dinosaur<br/>takes the heart.</a></h1><small>BIGBANG × DOOLY</small><p>The anniversary collection, looked at closely.</p><a href={story}>Read the feature</a><em>Korean culture, up close.</em></div>
    <figure><a href={story}><img src={assets+'banner.webp'} alt="Front and back of the white Dooly anniversary tee" width="1200" height="1440"/></a><figcaption>01 / THE TEE　 <a href="https://www.musinsa.com/products/7992565">MUSINSA</a><br/><a href="https://www.musinsa.com/products/7992565">View product · Korea</a></figcaption></figure>
    </section>
    <section className={styles.guide}><div><small>STREET LEVEL</small><h2>Seoul, by neighborhood.</h2><a href="/places">Open the Seoul guide</a></div><div><a href="/story/seongsu-work-and-coffee">01　 Seongsu Work and Coffee　 →</a><a href="/story/seoul-forest-coffee-pause">02　 Seoul Forest Coffee Pause　 →</a></div></section>
  </div>;
}
