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
  coverLabel?: string;
  figures?: NewsFigure[];
  links: { label: string; href: string }[];
  sources: { label: string; href: string }[];
};

// Public articles only. Keep working drafts out of the frontend bundle and sitemap.
const news: NewsArticle[] = [{
  id: 'gentle-monster-intelligent-eyewear',
  category: 'Design',
  publishedAt: '2026-12-12',
  title: 'Inside Gentle Monster’s yellow oval frames',
  deck: 'The yellow frames are easy to spot. Trying them on and taking them home are two different things.',
  coverLabel: 'GGS006 Y12',
  paragraphs: [
    'Look at the official product photos of the GGS006 Y12 and the eye goes straight to the yellow ovals around the brown mirrored lenses. Now follow the rim toward the hinge. The camera sits on the left side of the frame. The arms hold the speakers. To understand what these sunglasses do, it helps to look away from the lenses.',
    'Gentle Monster designed the silhouette. Samsung fitted a camera, microphones and open-ear speakers into it. Google’s Gemini connects those parts in a way that makes sense on a Seoul street. Faced with a Korean menu, you can ask about the writing in front of you and hear the answer through the arms while you keep looking at the menu. The detail worth trying in person is the sound.',
    'In Seoul, Gentle Monster lists two staff-guided Full Experience locations. HAUS NOWHERE SEOUL is at 433 Ttukseom-ro in Seongdong-gu. HAUS NOWHERE DOSAN is across the river at 50 Apgujeong-ro 46-gil in Gangnam-gu. Choose a location on the English booking page. The appointment sets aside time with a guide. Anyone hoping to leave with the yellow pair should check its availability separately.',
    'The collection launched in Korea and the US on December 10, 2026. For this exact yellow model, the Korean listing is ₩700,000 and the US listing is $489. The Korean store labels the offer a second shipment. For a visitor with a flight to catch, the useful distinction is between a listed price, a pair available for pickup and a delivery date confirmed for an order.',
    'Before buying for use abroad, check the account you will activate it with. Samsung requires age verification for users 18 and over and a Google account associated with an official sales market. Depending on the phone, a Samsung account in a supported market is also required. Check the model and operating system on the product page. It lists specific Galaxy, Pixel and iPhone combinations, and features can vary by device and country.',
  ],
  korean: {
    title: '노란 안경테를 써보는 일과 가져가는 일',
    paragraphs: [
      'GGS006 Y12의 제품 사진에서 먼저 눈에 들어오는 건 갈색 미러 렌즈를 감싼 노란 타원이다. 안경다리 쪽으로 시선을 옮기면 이 협업의 역할 분담이 읽힌다. 젠틀몬스터가 정한 실루엣 안에 삼성이 카메라와 개방형 스피커를 넣었고, 구글 제미나이가 눈앞의 글에 대한 답을 소리로 들려준다.',
      '성수의 하우스 노웨어 서울과 압구정의 하우스 노웨어 도산에서는 안내를 받으며 착용해 볼 수 있다. 예약으로 확보하는 건 체험 시간이다. 한국 공식가 70만 원인 노란 모델의 매장 재고와 수령일은 별도로 확인해야 한다. 해외에서 쓸 계획이라면 결제 전에 만 18세 이상 인증, 판매 국가에 연결된 계정, 휴대폰 호환 조건도 살펴보자.',
    ],
  },
  productNote: 'Prices checked December 12, 2026. Use the listing for your market to see the official Y12 photos and current order terms. For a visit, use the separate Seoul demo calendar.',
  links: [
    { label: 'Korea · Y12 photos and purchase · ₩700,000', href: 'https://www.gentlemonster.com/kr/en/item/S11005617/ggs006y12' },
    { label: 'US · Y12 photos and purchase · $489', href: 'https://www.gentlemonster.com/us/en/item/S11005617/ggs006y12' },
    { label: 'Seoul · Book a guided demo', href: 'https://www.gentlemonster.com/kr/en/intelligent-eyewear/book-a-demo' },
  ],
  sources: [
    { label: 'Google Korea · Launch and audio translation', href: 'https://blog.google/intl/ko-kr/products/android-play-hardware/google-intelligent-eyewear-on-shelf-kr/' },
    { label: 'Google · The collections and Gemini', href: 'https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/' },
    { label: 'Samsung Mobile Press · Hardware, age and activation requirements', href: 'https://api.samsungmobilepress.com/press-releases/samsung-intelligent-eyewear-december-release-smarter-way-see-world/' },
    { label: 'Samsung Newsroom Korea · Official collection photos', href: 'https://news.samsung.com/kr/삼성전자-구글·젠틀몬스터·워비파커와-협업한-인' },
  ],
}, {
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
