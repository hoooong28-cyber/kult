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
  title: 'Dooly takes the heart in BIGBANG’s anniversary tee',
  deck: 'A yellow crown, a dinosaur where the heart should be, and a red raglan with a time machine. A closer look at BIGBANG × DOOLY.',
  paragraphs: [
    'On the back of a white T-shirt, there’s a tiny yellow crown over the I in “I LOVE V.I.P.” Where the heart would be, there’s Dooly. He’s the little green dinosaur from the Korean comic A Little Dinosaur Dooly, and V.I.P is the name of BIGBANG’s fandom. The same graphic sits much smaller on the chest. It’s the simplest piece in the group’s 20th-anniversary collaboration to read from across a room.',
    'The red-sleeved Time Cosmos raglan tells a different story. The three characters are no longer separate mascots: Dooly, Douner and Ddochi ride together on a contraption shaped like a violin. That’s Time Cosmos, the vehicle that brings the alien Douner into Dooly’s world in the original comic. It’s a good reason to look twice at the shirt: what reads as a cartoon instrument is actually a time machine.',
    'The sticker pack brings both ideas together. Crown-topped V.I.P graphics sit above three foil-look, trading-card-style designs titled Time Cosmos, Back to You and Flower Road. The center card puts the lettering on a sail, and the last sends the trio into a field of yellow flowers. If the white tee is the logo at a glance, the sticker pack is where I’d look for the jokes that take a little longer to notice.',
  ],
  korean: {
    title: '빅뱅의 20주년 티셔츠에서 하트 자리를 차지한 둘리',
    paragraphs: [
      '흰 티셔츠 등판에 큼직하게 박힌 ‘I LOVE V.I.P’. I 위에는 노란 왕관이 있고, 하트가 있어야 할 자리에는 둘리가 서 있다. V.I.P는 빅뱅의 팬덤 이름. 가슴에는 같은 그림을 작게 넣었다. 멀리서도 빅뱅과 〈아기공룡 둘리〉의 협업이라는 걸 알아보기 쉬운, 이번 20주년 컬렉션의 첫인상이다.',
      '빨간 소매의 ‘타임 코스모스’ 래글런으로 넘어가면 그림에 이야기가 생긴다. 둘리와 도우너, 또치가 바이올린처럼 생긴 물건 위에 함께 올라타 있다. 악기처럼 보이지만 원작에서 외계인 도우너를 둘리의 세계로 데려온 탈것이다. 티셔츠를 한 번 더 들여다봐야 보이는 농담이다.',
      '스티커 팩은 두 아이디어를 한데 모았다. 위에는 왕관을 얹은 V.I.P 그래픽, 아래에는 ‘타임 코스모스’, ‘백 투 유’, ‘꽃길’이라는 제목의 반짝이는 카드 모양 스티커가 놓인다. 가운데 카드의 V.I.P는 돛 위로 옮겨갔고, 마지막 카드의 세 친구는 노란 꽃밭을 지난다. 한눈에 읽히는 건 흰 티셔츠지만, 오래 들여다보고 싶은 건 이 스티커 팩이다.',
    ],
  },
  figures: [
    {
      afterParagraph: 0,
      src: '/news/bigbang-dooly/musinsa-dooly-tee.jpg',
      width: 1200,
      height: 1440,
      alt: 'Front and back of the white T-shirt, with the same crowned Dooly and V.I.P motif in two sizes.',
      caption: 'A small chest print, a large back print. The Dooly edition is one of three character tees.',
      credit: { label: 'MUSINSA', href: 'https://www.musinsa.com/products/7992565' },
    },
    {
      afterParagraph: 1,
      src: '/news/bigbang-dooly/time-cosmos-raglan.webp',
      width: 1100,
      height: 1100,
      alt: 'Front and back of the red-sleeved Time Cosmos raglan, with three characters riding a violin-shaped vehicle on the front.',
      caption: 'Time Cosmos gets the front of the raglan; the back is left plain.',
      credit: { label: 'Product gallery via LUCK-D', href: 'https://www.luck-d.com/products/75078' },
    },
    {
      afterParagraph: 2,
      src: '/news/bigbang-dooly/sticker-pack.webp',
      width: 1100,
      height: 1100,
      alt: 'Product image of the sticker pack, showing character logos above three trading-card-style designs.',
      caption: 'The sticker pack puts the character logos and the illustrated card designs side by side.',
      credit: { label: 'Product gallery via LUCK-D', href: 'https://www.luck-d.com/products/75081' },
    },
  ],
  productNote: 'Preorders opened on MUSINSA Drop on December 11, 2026 at 11 a.m. KST. Prices below were checked at launch on MUSINSA Korea. Current stock and country-specific delivery are not verified.',
  links: [
    { label: 'Dooly T-shirt · ₩59,000', href: 'https://www.musinsa.com/products/7992565' },
    { label: 'Sticker pack · ₩28,000', href: 'https://www.musinsa.com/products/7992581' },
  ],
  sources: [
    { label: 'MUSINSA’s launch announcement', href: 'https://x.com/musinsaofficial/status/2130595492145058175' },
    { label: 'MUSINSA’s product lineup', href: 'https://x.com/musinsaofficial/status/2131208420967755808' },
    { label: 'Dooly Museum’s Time Cosmos exhibit', href: 'https://www.doolymuseum.or.kr/html/sub06/sub06_0602.php?bbsCode=b_gallery10_exh&idx=65&page=1&vType=view' },
    { label: 'Dooly Museum’s character guide', href: 'https://doolymuseum.or.kr/html/sub01/sub01_0104.php' },
  ],
}];

export const publishedNews = [...news].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
export const getNews = (id: string) => publishedNews.find(article => article.id === id);
