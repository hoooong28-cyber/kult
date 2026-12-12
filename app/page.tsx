import LegacyGazetteLink from '@/components/LegacyGazetteLink';
import styles from './display.module.css';

const story = '/news/bigbang-dooly';
const assets = story + '/';
const backCheck = `(() => {
  if (!new URLSearchParams(location.search).has('backcheck')) return;
  function start() {
    if (document.getElementById('backcheck-panel')) return;
    const panel = document.createElement('output');
    panel.id = 'backcheck-panel';
    panel.style.cssText = 'position:fixed;bottom:4px;left:4px;background:#111;color:white;font:12px/1.5 monospace;padding:4px;pointer-events:none;z-index:2147483647';
    document.body.append(panel);
    let mode = '열림', taps = 0, clicks = 0, scrolls = 0, target = '–', tick = 0;
    function show() {
      panel.textContent = mode + ' · ' + tick + '초 | 터치 ' + taps + ' · 클릭 ' + clicks + ' · 스크롤 ' + scrolls + ' · ' + target;
    }
    window.addEventListener('pageshow', event => {
      mode = event.persisted ? '메모리 복원' : performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ? '뒤로가기 재로드' : '새 문서';
      taps = clicks = scrolls = tick = 0; target = '–'; show();
    });
    window.addEventListener('pointerdown', event => {
      taps++; target = event.target.closest?.('a') ? '링크' : event.target.tagName; show();
    }, true);
    window.addEventListener('click', () => { clicks++; show(); }, true);
    window.addEventListener('scroll', () => { scrolls++; show(); }, {passive:true});
    setInterval(() => { tick++; show(); }, 1000);
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true}); else start();
})();`;

export default function HomePage() {
  return <div className={styles.display}>
    <LegacyGazetteLink />
    <script dangerouslySetInnerHTML={{ __html: backCheck }} />
    <header><a href="/" aria-label="KULT home"><b>⌜ KULT</b></a><nav><a href="/news">Latest</a><a href="/places">Seoul guide</a><a href="/places#map-explore">Map</a><a href="/archive">Saved</a></nav></header>
    <div className={styles.line}><span>ON DISPLAY / 01</span><time dateTime="2026-12-11">11 DEC 2026 / SEOUL</time></div>
    <section className={styles.cover}><div><h1><a href={story} style={{ textDecoration: 'none' }}>A dinosaur<br/>takes the heart.</a></h1><small>BIGBANG × DOOLY</small><p>The anniversary collection, looked at closely.</p><a href={story}>Read the feature</a><em>Korean culture, up close.</em></div>
    <figure><a href={story}>
      <picture>
        <source media="(max-width: 680px)" sizes="calc(94vw - 38px)"
          srcSet={`${assets}banner-680.webp 680w, ${assets}banner.webp 1200w`} />
        <img src={assets+'banner.webp'} alt="Front and back of the white Dooly anniversary tee" width="1200" height="1440"/>
      </picture>
    </a><figcaption>01 / THE TEE　 <a href="https://www.musinsa.com/products/7992565">MUSINSA</a><br/><a href="https://www.musinsa.com/products/7992565">View product · Korea</a></figcaption></figure>
    </section>
    <section className={styles.guide}><div><small>STREET LEVEL</small><h2>Seoul, by neighborhood.</h2><a href="/places">Open the Seoul guide</a></div><div><a href="/story/seongsu-work-and-coffee">01　 Seongsu Work and Coffee　 →</a><a href="/story/seoul-forest-coffee-pause">02　 Seoul Forest Coffee Pause　 →</a></div></section>
  </div>;
}
