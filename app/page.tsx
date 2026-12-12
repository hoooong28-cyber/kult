import Link from 'next/link';
import LegacyGazetteLink from '@/components/LegacyGazetteLink';
import styles from './display.module.css';

const story = '/news/bigbang-dooly';
const assets = story + '/';
export default function HomePage() {
  return <div className={styles.display}>
    <LegacyGazetteLink />
    <header><Link href="/" aria-label="KULT home"><b>⌜ KULT</b></Link><nav><Link href="/news">Latest</Link><Link href="/places">Seoul guide</Link><Link href="/places#map-explore">Map</Link><Link href="/archive">Saved</Link></nav></header>
    <div className={styles.line}><span>ON DISPLAY / 01</span><time dateTime="2026-12-11">11 DEC 2026 / SEOUL</time></div>
    <section className={styles.cover}><div><h1><Link href={story} style={{ textDecoration: 'none' }}>A dinosaur<br/>takes the heart.</Link></h1><small>BIGBANG × DOOLY</small><p>The anniversary collection, looked at closely.</p><Link href={story}>Read the feature</Link><em>Korean culture, up close.</em></div>
    <figure><Link href={story}><img src={assets+'banner.webp'} alt="Front and back of the white Dooly anniversary tee" width="1200" height="1440"/></Link><figcaption>01 / THE TEE　 <a href="https://www.musinsa.com/products/7992565">MUSINSA</a><br/><a href="https://www.musinsa.com/products/7992565">View product · Korea</a></figcaption></figure>
    <figure><Link href={story}><img src={assets+'time-cosmos-raglan.webp'} alt="Time Cosmos red raglan" width="1100" height="1100"/></Link><figcaption>02 / TIME COSMOS　 <a href="https://www.luck-d.com/products/75078">LUCK-D</a></figcaption></figure></section>
    <section className={styles.guide}><div><small>STREET LEVEL</small><h2>Seoul, by neighborhood.</h2><Link href="/places">Open the Seoul guide</Link></div><div><Link href="/story/seongsu-work-and-coffee">01　 Seongsu Work and Coffee　 →</Link><Link href="/story/seoul-forest-coffee-pause">02　 Seoul Forest Coffee Pause　 →</Link></div></section>
  </div>;
}
