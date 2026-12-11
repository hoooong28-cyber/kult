export type NewsFigure = {
  afterParagraph: number;
  src: `/news/${string}`;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: { label: string; href: string };
  license?: { label: string; href: string };
  related?: { label: string; href: string };
};

export type NewsArticle = {
  id: string;
  category: string;
  publishedAt: string;
  title: string;
  deck: string;
  paragraphs: string[];
  korean: { title: string; paragraphs: string[] };
  productNote: string;
  figures?: NewsFigure[];
  links: { label: string; href: string }[];
  sources: { label: string; href: string }[];
};

// Public articles only. Keep working drafts out of the frontend bundle and sitemap.
const news: NewsArticle[] = [{
  id: 'bigbang-dooly',
  category: 'Goods',
  publishedAt: '2026-12-11',
  title: 'BIGBANG turns 20 with Dooly',
  deck: 'The K-pop group marks its anniversary with a little green dinosaur, his friends and a collection on MUSINSA Drop.',
  paragraphs: [
    'BIGBANG marked its 20th anniversary with I LOVE V.I.P, a collaboration with the Korean comic A Little Dinosaur Dooly. Preorders opened December 11 at 11 a.m. Korea time on MUSINSA Drop. The T-shirt comes in three character versions: Dooly, Douner and Ddochi.',
    'One name in the lineup, Time Cosmos, comes straight from the comic. It is the device that breaks down and lands Douner, an alien, in a yard in Seoul’s Ssangmun-dong. That is how he ends up living with Dooly.',
    'MUSINSA Korea listed the Dooly T-shirt at ₩59,000 and the sticker pack at ₩28,000 on December 11. The links below go to the Korean listings. Local stock and country-specific checkout or delivery have not been verified.',
  ],
  korean: {
    title: '빅뱅의 스무 번째 생일에 둘리가 왔다',
    paragraphs: [
      '빅뱅이 데뷔 20주년을 맞아 〈아기공룡 둘리〉와 손잡았다. ‘I LOVE V.I.P’ 컬렉션은 12월 11일 오전 11시, 무신사 드롭에서 예약 판매를 시작했다. 반소매 티셔츠는 둘리, 도우너, 또치 버전으로 나왔다.',
      '컬렉션 이름에 등장하는 ‘타임 코스모스’는 원작에서 외계인 도우너가 타고 다니는 장치다. 고장이 나 도우너가 서울 쌍문동의 한집 마당에 떨어지면서 둘리와 한집살이가 시작된다.',
      '12월 11일 국내 무신사 기준 둘리 티셔츠는 59,000원, 스티커 팩은 28,000원이다. 아래 링크는 국내 상품 페이지로, 남은 재고와 국가별 구매·배송 가능 여부는 확인되지 않았다.',
    ],
  },
  figures: [
    {
      afterParagraph: 0,
      src: '/news/bigbang-dooly/tee-guide.svg',
      width: 900,
      height: 540,
      alt: 'The three T-shirt variants: Dooly the dinosaur, Douner the alien and Ddochi the ostrich.',
      caption: 'Which character is on which tee? An original KULT guide, not a product photograph.',
      credit: { label: 'MUSINSA’s official lineup', href: 'https://x.com/musinsaofficial/status/2131208420967755808' },
      related: { label: 'See the official Dooly tee photos', href: 'https://www.musinsa.com/products/7992565' },
    },
    {
      afterParagraph: 1,
      src: '/news/bigbang-dooly/ssangmun.webp',
      width: 1120,
      height: 630,
      alt: 'A blue and white Ssangmun Station name sign on Seoul Subway Line 4.',
      caption: 'Ssangmun, the real Seoul neighborhood where the comic places Dooly and Douner. Station sign photographed in 2018.',
      credit: { label: 'LERK / Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Seoul-metro-413-Ssangmun-station-sign-20181126-110338.jpg' },
      license: { label: 'CC BY-SA 4.0 · resized, no crop', href: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      related: { label: 'See the museum’s Time Cosmos exhibit guide', href: 'https://www.doolymuseum.or.kr/html/sub06/sub06_0602.php?bbsCode=b_gallery10_exh&idx=65&page=1&vType=view' },
    },
  ],
  productNote: 'Prices checked December 11, 2026 (KST) on MUSINSA Korea.',
  links: [
    { label: 'Dooly T-shirt · ₩59,000', href: 'https://www.musinsa.com/products/7992565' },
    { label: 'Sticker pack · ₩28,000', href: 'https://www.musinsa.com/products/7992581' },
  ],
  sources: [
    { label: 'MUSINSA’s launch announcement', href: 'https://x.com/musinsaofficial/status/2130595492145058175' },
    { label: 'Dooly Museum’s character guide', href: 'https://doolymuseum.or.kr/html/sub01/sub01_0104.php' },
  ],
}];

export const publishedNews = [...news].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
export const getNews = (id: string) => publishedNews.find(article => article.id === id);
