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
  headings?: Record<number, string>;
  korean: { title: string; paragraphs: string[] };
  productNote: string;
  coverLabel?: string;
  figures?: NewsFigure[];
  links: { label: string; href: string; note?: string }[];
  sources: { label: string; href: string }[];
};

// Public articles only. Keep working drafts out of the frontend bundle and sitemap.
const news: NewsArticle[] = [{
  id: 'gentle-monster-intelligent-eyewear',
  category: 'Design',
  publishedAt: '2026-12-12',
  title: "Gentle Monster Meets Google",
  deck: "Samsung built the hardware. Gemini answers in your ear. In Korea, even the lens color can change when your glasses ship.",
  figures: [
    {
      afterParagraph: 0,
      src: "/news/gentle-monster-intelligent-eyewear/collection.webp",
      width: 1400,
      height: 1050,
      alt: "Optical frames and sunglasses on display at the New York preview",
      caption: "Optical frames and sunglasses on display at the New York preview. Six silhouettes yield 16 frame and lens combinations.",
      credit: { label: "Gentle Monster · Press kit", href: "https://www.dropbox.com/scl/fo/d6lm90wwyms40h92z5eez/AOGXfwB6esJsKLwHLACpp7s?dl=0&e=1&rlkey=gm31t1yw4txleg4x652rmsgar&st=7ta1iet1" },
      related: { label: "Explore the collection in Korea", href: "https://www.gentlemonster.com/kr/en/category/collections/intelligent-eyewear" },
    },
    {
      afterParagraph: 1,
      src: "/news/gentle-monster-intelligent-eyewear/ggs004-detail.webp",
      width: 1080,
      height: 1350,
      alt: "GGS004 01 up close",
      caption: "GGS004 01 up close. The camera sits at the outer corner of the frame.",
      credit: { label: "Gentle Monster · Press kit", href: "https://www.dropbox.com/scl/fo/d6lm90wwyms40h92z5eez/AOGXfwB6esJsKLwHLACpp7s?dl=0&e=1&rlkey=gm31t1yw4txleg4x652rmsgar&st=7ta1iet1" },
    },
    {
      afterParagraph: 2,
      src: "/news/gentle-monster-intelligent-eyewear/new-york.webp",
      width: 1400,
      height: 1050,
      alt: "Suspended faces at 23 Wall Street, where Gentle Monster unveiled the full collection in November",
      caption: "Suspended faces at 23 Wall Street, where Gentle Monster unveiled the full collection in November.",
      credit: { label: "Gentle Monster · Press kit", href: "https://www.dropbox.com/scl/fo/d6lm90wwyms40h92z5eez/AOGXfwB6esJsKLwHLACpp7s?dl=0&e=1&rlkey=gm31t1yw4txleg4x652rmsgar&st=7ta1iet1" },
    },
    {
      afterParagraph: 4,
      src: "/news/gentle-monster-intelligent-eyewear/ggs003.webp",
      width: 1080,
      height: 1350,
      alt: "GGS003 01 with black lenses",
      caption: "GGS003 01 pairs a black frame with black lenses. The 01(BR) keeps the frame and changes the tint.",
      credit: { label: "Gentle Monster · Press kit", href: "https://www.dropbox.com/scl/fo/d6lm90wwyms40h92z5eez/AOGXfwB6esJsKLwHLACpp7s?dl=0&e=1&rlkey=gm31t1yw4txleg4x652rmsgar&st=7ta1iet1" },
    },
  ],
  headings: {
    3: "How long would you wait for a pair?",
    5: "What if you wear prescription glasses?",
  },
  paragraphs: [
    "Gentle Monster launched its first AI eyewear collection in South Korea and the United States on December 10, pairing Samsung hardware with Google’s Gemini. The collaboration changes how a question begins. Wearers can ask about something in front of them without first taking a photo and sending it to an assistant.",
    "Ask about an unfamiliar ingredient on a menu and the 12-megapixel camera supplies the written context while four microphones pick up the question. Gemini delivers its answer through open-ear speakers in the arms. The lenses have no display, leaving the wearer’s view clear. Gentle Monster fitted the system into two optical shapes and four sunglass shapes, offering sixteen combinations of frames and lenses.",
    "Ray-Ban Meta had already put a camera and speakers into sunglasses. What is worth trying here is how readily a scene in front of you can become part of a conversation with Google’s assistant. Visual conversations with Gemini require a compatible paired phone. Samsung requires age verification for adults 18 and over and a Google account in an official sales market for activation. Google lists more than seventy languages for live translation, which requires the Google Translate app. Check your phone model, operating system and intended features on the product page before buying.",
    "Four days after preorders opened, every one of the 16 options on Gentle Monster’s Korean site was marked sold out, The Korea Herald reported on November 16.",
    "A month later, the wait depends on something as small as the tint of a lens. Take the GGS003. The same black frame costs ₩680,000 either way, but choose brown lenses over black and the shipping window moves from late February or early March to May.",
    "If you wear prescription glasses every day, the choice gets simpler. Gentle Monster says neither version of the GGS003 can take replacement lenses or be adjusted to fit. That rules out both if you need your prescription in the frame.",
    "For other frames, it’s worth taking the model code to a certified optician before you order. Even a lens that darkens in sunlight can be sold without a prescription, as it is on the GGS002.",
    "In Seoul, you can try a pair at HAUS NOWHERE SEOUL or HAUS NOWHERE DOSAN. Ask Gemini about something across the room and listen to the answer while people talk around you. Then leave the glasses on for a few minutes. How they sit on your nose and behind your ears may tell you just as much about whether you’ll reach for them tomorrow."
  ],
  korean: {
    title: "젠틀몬스터와 구글이 만났다",
    paragraphs: [
      "젠틀몬스터가 삼성의 하드웨어와 구글 제미나이를 담은 첫 AI 아이웨어 컬렉션을 12월 10일 한국과 미국에서 정식 출시했다. 세 회사가 안경으로 옮겨온 건 대화의 방식이다. 눈앞에 있는 것을 먼저 사진으로 찍어 보내는 과정 없이, 보고 있는 장면에 대해 바로 물을 수 있다.",
      "메뉴판에서 낯선 재료의 뜻을 물으면, 안경테의 1,200만 화소 카메라가 글을 담고 마이크 네 개가 질문을 받아 제미나이에 전달한다. 답은 안경다리의 개방형 스피커로 들려온다. 렌즈에는 화면이 없어 시야를 가리는 자막도 없다. 젠틀몬스터는 이 기술을 옵티컬 두 형태와 선글라스 네 형태에 담았고 색과 렌즈 조합까지 16종을 선보였다.",
      "카메라와 스피커를 단 선글라스는 레이밴 메타에도 있었다. 이번 제품에서 체험해볼 차이는 평소 구글에 말로 묻던 질문에 지금 보고 있는 장면을 곧바로 건넬 수 있다는 데 있다. 다만 안경만 사면 준비가 끝나는 건 아니다. 시각 정보를 활용한 제미나이 대화에는 호환 휴대전화와의 연결이 필요하다. 삼성은 활성화에 만 18세 이상 인증과 공식 판매 시장의 구글 계정을 요구한다. 구글이 안내한 실시간 번역은 70개 이상 언어를 지원하고 구글 번역 앱 설치가 필요하다. 구매 전에는 제품 페이지에서 내 기종과 운영체제, 쓰려는 기능의 지원 여부를 함께 확인할 만하다.",
      "사전예약을 시작한 지 나흘 만인 11월 16일, 한국 공식몰에는 16가지 조합이 모두 예약 품절로 표시됐다고 코리아헤럴드가 전했다.",
      "한 달 뒤, 같은 안경을 두고도 렌즈 색에 따라 기다리는 시간이 두 달 넘게 벌어졌다. GGS003은 검은 테에 어떤 렌즈를 고르든 68만 원이다. 검은 렌즈는 2월 말에서 3월 초에 출고되지만 갈색 렌즈를 고르면 5월까지 기다려야 한다.",
      "매일 도수 안경을 쓴다면 색을 고르기 전에 확인할 게 있다. 두 모델 모두 렌즈 교체와 피팅이 불가능하다. 다른 모델도 주문 전에 인증 안경원에 제품 코드를 보내 내 도수로 맞출 수 있는지 물어보는 편이 좋다. GGS002의 온라인 변색 옵션도 무도수다.",
      "서울에서는 하우스 노웨어 서울과 도산에서 예약 후 안경을 써볼 수 있다. 주변에 사람들이 이야기하는 동안 제미나이의 답이 얼마나 또렷하게 들리는지 들어보자. 대화가 끝난 뒤에도 잠시 안경을 쓰고 있으면 내일 아침 이 안경을 다시 집어 들지, 콧등과 귀 뒤의 감각이 먼저 알려줄지도 모른다."
    ]
  },
  productNote: "Korean store · December 15, 2026. These windows indicate dispatch for the options listed. Delivery dates vary.",
  links: [
    {
      label: "Korea · GGS003 01",
      note: "Black lenses · ₩680,000 · Batch 4 ships February 22–March 1. No lens replacement or frame adjustment.",
      href: "https://www.gentlemonster.com/kr/ko/item/S11005590/ggs00301"
    },
    {
      label: "Korea · GGS003 01(BR)",
      note: "Brown lenses · ₩680,000 · Batch 5 ships May 10–17. No lens replacement or frame adjustment.",
      href: "https://www.gentlemonster.com/kr/ko/item/S11005593/ggs00301-br"
    },
    {
      label: "Korea · GGS002 01",
      note: "Clear lenses · ₩650,000 · Batch 7 ships May 10–17. The optional photochromic lenses online are non-prescription.",
      href: "https://www.gentlemonster.com/kr/en/item/S11005581/ggs00201"
    },
    {
      label: "Official prescription guide",
      note: "For eligible frames, Gentle Monster recommends lens replacement after purchase by a Gentle Monster and ZEISS-certified optician. Damage caused by work at an uncertified shop is excluded from warranty coverage.",
      href: "https://www.gentlemonster.com/kr/en/intelligent-eyewear/prescription"
    },
    {
      label: "Certified optician directory",
      note: "Before ordering, confirm your prescription, price and turnaround time with the optician using the exact model code.",
      href: "https://foundeye.com/intelligent-prescription/"
    },
    {
      label: "Cube fitting guide",
      note: "Cube currently offers single-vision lenses only and excludes flat-bar frames from lens replacement.",
      href: "https://www.icube2012.com/guide/intelligent-eyewear"
    },
    {
      label: "Book a Seoul demo",
      note: "A guided demo does not reserve a pair. Check stock separately.",
      href: "https://www.gentlemonster.com/kr/en/intelligent-eyewear/book-a-demo"
    },
    {
      label: "Shop Korea",
      href: "https://www.gentlemonster.com/kr/en/category/collections/intelligent-eyewear"
    },
    {
      label: "Shop US",
      href: "https://www.gentlemonster.com/us/en/category/collections/intelligent-eyewear"
    }
  ],
  sources: [
    { label: "Gentle Monster · New York preview and collection", href: "https://en.prnasia.com/releases/global/gentle-monster-unveils-full-intelligent-eyewear-collection-with-immersive-new-york-public-preview-556800.shtml" },
    {
      label: "Gentle Monster",
      href: "https://www.gentlemonster.com/kr/en/intelligent-eyewear/overview"
    },
    {
      label: "Samsung",
      href: "https://api.samsungmobilepress.com/press-releases/samsung-intelligent-eyewear-december-release-smarter-way-see-world/"
    },
    {
      label: "Google",
      href: "https://blog.google/intl/ko-kr/products/android-play-hardware/google-intelligent-eyewear-on-shelf-kr/"
    },
    {
      label: "The Korea Herald · 2026-11-16",
      href: "https://www.koreaherald.com/article/10938540"
    }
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
