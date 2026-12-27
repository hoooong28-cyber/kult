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
  author?: string;
  publishedAt: string;
  title: string;
  deck: string;
  paragraphs: string[];
  korean: { title: string; paragraphs: string[]; figures?: NewsFigure[] };
  sectionHeadings?: { en: Record<number, string>; ko: Record<number, string> };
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
      caption: "GGS003 01 with black lenses. Both this pair and the brown-lens 01(BR) have fixed lenses and cannot be adjusted.",
      credit: { label: "Gentle Monster · Press kit", href: "https://www.dropbox.com/scl/fo/d6lm90wwyms40h92z5eez/AOGXfwB6esJsKLwHLACpp7s?dl=0&e=1&rlkey=gm31t1yw4txleg4x652rmsgar&st=7ta1iet1" },
    },
  ],
  paragraphs: [
    "Gentle Monster launched its first AI eyewear collection in South Korea and the United States on December 10, pairing Samsung hardware with Google’s Gemini. The collaboration changes how a question begins. Wearers can ask about something in front of them without first taking a photo and sending it to an assistant.",
    "Ask about an unfamiliar ingredient on a menu and the 12-megapixel camera supplies the written context while four microphones pick up the question. Gemini delivers its answer through open-ear speakers in the arms. The lenses have no display, leaving the wearer’s view clear. Gentle Monster fitted the system into two optical shapes and four sunglass shapes, offering sixteen combinations of frames and lenses.",
    "Ray-Ban Meta had already put a camera and speakers into sunglasses. What is worth trying here is how readily a scene in front of you can become part of a conversation with Google’s assistant. Visual conversations with Gemini require a compatible paired phone. Samsung requires age verification for adults 18 and over and a Google account in an official sales market for activation. Google lists more than seventy languages for live translation, which requires the Google Translate app. Check your phone model, operating system and intended features on the product page before buying.",
    "On November 16, The Korea Herald found all sixteen configurations marked sold out for preorder on the Korean store.",
    "In Korea, the two GGS003 options cost the same, but the black lenses ship months ahead of the brown ones. The Korean store listed these dispatch windows on December 15, 2026. They apply to the options shown and do not guarantee arrival dates.",
    "GGS003 01 · Black lenses · ₩680,000 · Batch 4 ships February 22–March 1",
    "GGS003 01(BR) · Brown lenses · ₩680,000 · Batch 5 ships May 10–17",
    "GGS002 01 · Clear lenses · ₩650,000 · Batch 7 ships May 10–17",
    "Can you fit prescription lenses? Check the model first. The Korean store lists both GGS003 01(BR) and GGS003 01 as ineligible for lens replacement or fitting. The online light-adaptive option for GGS002 01 is non-prescription. Availability of that option does not establish whether prescription lenses can be fitted.",
    "Cube, a certified optician, rules out lens replacement for flat-bar frames and currently fits single-vision lenses only at its practice. For eligible models, Gentle Monster recommends a Gentle Monster and ZEISS-certified optician after purchase. Damage caused by work at an uncertified shop is excluded from warranty coverage. Before ordering, send the exact model code to a certified optician and confirm your prescription, lead time and price.",
    "In Seoul, visitors can book a guided fitting at HAUS NOWHERE SEOUL or HAUS NOWHERE DOSAN. A demo booking reserves a fitting only. Check the official Gentle Monster store separately for availability of the model you want to buy."
  ],
  korean: {
    title: "젠틀몬스터와 구글이 만났다",
    paragraphs: [
      "젠틀몬스터가 삼성의 하드웨어와 구글 제미나이를 담은 첫 AI 아이웨어 컬렉션을 12월 10일 한국과 미국에서 정식 출시했다. 세 회사가 안경으로 옮겨온 건 대화의 방식이다. 눈앞에 있는 것을 먼저 사진으로 찍어 보내는 과정 없이, 보고 있는 장면에 대해 바로 물을 수 있다.",
      "메뉴판에서 낯선 재료의 뜻을 물으면, 안경테의 1,200만 화소 카메라가 글을 담고 마이크 네 개가 질문을 받아 제미나이에 전달한다. 답은 안경다리의 개방형 스피커로 들려온다. 렌즈에는 화면이 없어 시야를 가리는 자막도 없다. 젠틀몬스터는 이 기술을 옵티컬 두 형태와 선글라스 네 형태에 담았고 색과 렌즈 조합까지 16종을 선보였다.",
      "카메라와 스피커를 단 선글라스는 레이밴 메타에도 있었다. 이번 제품에서 체험해볼 차이는 평소 구글에 말로 묻던 질문에 지금 보고 있는 장면을 곧바로 건넬 수 있다는 데 있다. 다만 안경만 사면 준비가 끝나는 건 아니다. 시각 정보를 활용한 제미나이 대화에는 호환 휴대전화와의 연결이 필요하다. 삼성은 활성화에 만 18세 이상 인증과 공식 판매 시장의 구글 계정을 요구한다. 구글이 안내한 실시간 번역은 70개 이상 언어를 지원하고 구글 번역 앱 설치가 필요하다. 구매 전에는 제품 페이지에서 내 기종과 운영체제, 쓰려는 기능의 지원 여부를 함께 확인할 만하다.",
      "11월 16일 코리아헤럴드가 확인한 한국 공식몰에서는 16종 모두 사전예약 품절로 표시됐다.",
      "한국 공식몰에서 GGS003은 렌즈 색에 따라 같은 가격에도 출고가 두 달 넘게 차이 난다. 12월 15일 확인한 아래 일정은 해당 옵션의 순차 출고 기간이다. 실제 도착일은 달라질 수 있다.",
      "GGS003 01 · 블랙 렌즈 · 680,000원 · 4차 2월 22일~3월 1일 출고",
      "GGS003 01(BR) · 브라운 렌즈 · 680,000원 · 5차 5월 10~17일 출고",
      "GGS002 01 · 클리어 렌즈 · 650,000원 · 7차 5월 10~17일 출고",
      "도수렌즈를 넣을 수 있을까? 모델마다 다르다. 한국 공식몰은 GGS003 01(BR)과 GGS003 01 모두 렌즈 교체와 피팅이 불가능하다고 안내한다. GGS002 01의 온라인 변색 옵션은 무도수이며, 이 옵션만으로 도수렌즈 교체 가능 여부를 판단할 수 없다.",
      "인증 안경원 큐브는 플랫바 타입의 렌즈 교체가 불가능하고, 현재 해당 안경원에서는 단초점만 제작하며 누진렌즈는 지원하지 않는다고 안내한다. 교체 가능한 모델은 구매 후 젠틀몬스터·자이스 인증 안경원에서 작업하는 것을 권장한다. 비인증점 작업으로 생긴 손상은 보증에서 제외된다. 주문 전에 모델 코드를 인증 안경원에 보내 내 도수로 가능한지, 제작 기간과 비용은 얼마인지 확인하자.",
      "국내에서는 하우스 노웨어 서울과 도산에서 예약 후 안경을 체험할 수 있다. 체험 예약은 구매 예약이 아니며, 모델별 재고는 젠틀몬스터 공식몰에서 별도로 확인해야 한다."
    ]
  },
  productNote: "Before you buy in Korea · Checked December 15, 2026. Confirm the shipping window for your exact option and ask a certified optician about your model before ordering prescription lenses.",
  links: [
    {
      label: "Korea · GGS002 01",
      href: "https://www.gentlemonster.com/kr/en/item/S11005581/ggs00201"
    },
    {
      label: "Official prescription guide",
      href: "https://www.gentlemonster.com/kr/en/intelligent-eyewear/prescription"
    },
    {
      label: "Certified optician directory",
      href: "https://foundeye.com/intelligent-prescription/"
    },
    {
      label: "Korea · GGS003 01(BR)",
      href: "https://www.gentlemonster.com/kr/ko/item/S11005593/ggs00301-br"
    },
    {
      label: "Korea · GGS003 01",
      href: "https://www.gentlemonster.com/kr/ko/item/S11005590/ggs00301"
    },
    {
      label: "Cube fitting guide",
      href: "https://www.icube2012.com/guide/intelligent-eyewear"
    },
    {
      label: "Book a Seoul demo",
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
},
{
  "id": "illit-oimu-lucky-bok",
  "category": "Design",
  "publishedAt": "2026-12-21",
  "title": "ILLIT × OIMU Turns a Norigae into a Bag Charm",
  "deck": "A 26.5 cm ornament carries the theme of Lucky Girl Syndrome into Korean craft.",
  "paragraphs": [
    "Three centimeters wide and 26.5 centimeters long: ILLIT and Seoul design studio OIMU made their norigae keyring unusually long for a bag charm. The proportions keep a trace of the ornament traditionally hung from hanbok; the clasp changes where you wear it.",
    "OIMU looks for new uses for familiar materials. It previously made a six-ring planner pouch from nobang, a lightweight fabric used as hanbok lining. For Lucky 福 Syndrome, the group’s song about luck takes another physical form: a sheep appears in the New Year illustration of the five members, and nobang returns as bookmarks and coasters. In the Bok Candle, the yellow strokes form the character 福 (good fortune).",
    "The group and studio connected through the Today’s Tradition collaboration program. The Korean Craft & Design Foundation showed the collection at Seoul’s Craft Trend Fair at COEX from December 17 to 20. That showcase has ended; the official shops handle sales and delivery separately."
  ],
  "sectionHeadings": {
    "en": {
      "1": "From Lucky Girl Syndrome to 福",
      "2": "How the two met"
    },
    "ko": {
      "1": "‘Lucky Girl Syndrome’에서 ‘복’으로",
      "2": "두 팀이 만난 곳"
    }
  },
  "korean": {
    "title": "아일릿 × 오이뮤, 노리개를 가방에 달다",
    "paragraphs": [
      "가로 3cm, 길이 26.5cm. 아일릿과 서울 디자인 스튜디오 오이뮤가 만든 노리개 키링은 폭보다 길이가 눈에 띈다. 한복에 달던 장식의 길쭉한 비례를 남기고, 고리를 달아 매일 드는 가방으로 옮겼다.",
      "오이뮤는 오래된 소재에 새 쓰임을 찾아준다. 한복 안감에 쓰이는 가벼운 천 노방을 6공 다이어리에 끼워 영수증을 모으는 주머니로 만든 적이 있다. 이번 ‘Lucky 福 Syndrome’에서는 아일릿의 노래 속 행운이 가방에 달고 다니는 복이 됐다. 새해를 맞는 다섯 멤버의 그림엔 양이 나왔고, 노방은 책갈피와 코스터가 됐다. 복 캔들의 노란 획은 정면에서 보면 ‘福’으로 읽힌다.",
      "아일릿과 오이뮤는 ‘오늘전통협업’으로 만났다. 한국공예·디자인문화진흥원은 12월 17일부터 20일까지 코엑스 공예트렌드페어에서 협업을 소개했다. 전시는 끝났고, 판매와 배송은 공식 샵에서 별도로 확인해야 한다."
    ]
  },
  "productNote": "Weverse announced a December 15 launch. The U.S. shop listed the norigae keyring at $26 before tax, with shipping scheduled to begin January 13, 2027. Japan’s official shop listed early-February dispatch and domestic delivery only. Check your region for stock and restrictions.",
  "links": [
    {
      "label": "Norigae keyring · Weverse official gallery",
      "href": "https://shop.weverse.io/en/shop/USD/artists/120/sales/76375"
    },
    {
      "label": "Bok candle · Weverse official gallery",
      "href": "https://shop.weverse.io/en/shop/KRW/artists/120/sales/76380"
    },
    {
      "label": "Japan · official collection and dispatch information",
      "href": "https://illit-official.jp/news/abdc17825798"
    }
  ],
  "sources": [
    {
      "label": "Weverse Global · launch and region notes",
      "href": "https://shop.weverse.io/ko/shop/KRW/artists/120/notices/15361"
    },
    {
      "label": "Weverse U.S. · launch and ship date",
      "href": "https://shop.weverse.io/en/shop/USD/artists/120/notices/15352"
    },
    {
      "label": "KCDF · collaboration announcement",
      "href": "https://www.kcdf.or.kr/brd/board/324/L/menu/293?bbIdx=9280&brdCodeValue=&brdType=R&thisPage=1"
    },
    {
      "label": "Craft Trend Fair · KCDF pavilion",
      "href": "https://www.crafttrendfair.co.kr/programs/kcdf/"
    }
  ]
},
{
  "id": "nike-tekken-king",
  "category": "Sneakers",
  "publishedAt": "2026-12-21",
  "title": "Nike × Tekken 3: King’s Air Max 1 Low Poly",
  "deck": "The Korean drop puts an early 3D fighting-game look on a ₩199,000 Air Max 1, alongside Tekken 3 and Tekken 8 apparel.",
  "paragraphs": [
    "The jaguar-masked wrestler King looks different across generations of Tekken. For the Air Max 1 Low Poly, Nike chose the blockier look of Tekken 3, the 1997 game, rather than smoothing those edges away. It’s worth looking at the shoe from below: the outsole carries a paw-print detail.",
    "The same collection follows another version of King into Tekken 8. The Korean SNKRS lineup lists two tees at ₩65,000 each and a jacket at ₩185,000. The Air Max 1 Low Poly ‘King’, product code IW1290-001, was listed at ₩199,000. It is not the separate Atmos-exclusive King PE.",
    "A December 12 Tekken 8 tournament at TUNE in Seongsu preceded the December 18 general release. The bracket was billed for 32 players, a way to bring the collaboration back to the game that gave King his moves."
  ],
  "sectionHeadings": {
    "en": {
      "1": "Tekken 3 on foot, Tekken 8 on a tee",
      "2": "From a fighting-game bracket to the Korean drop"
    },
    "ko": {
      "1": "철권 3는 신발로, 철권 8은 티셔츠로",
      "2": "성수의 철권 대회에서 한국 발매까지"
    }
  },
  "korean": {
    "title": "나이키 × 철권 3: 킹의 에어맥스 1 로우 폴리",
    "paragraphs": [
      "재규어 가면을 쓴 프로레슬러 킹의 모습은 철권 시리즈마다 조금씩 달라졌다. 나이키가 에어맥스 1 로우 폴리에 가져온 건 1997년 〈철권 3〉 특유의 각진 그래픽이다. 옆모습만 보고 지나치기엔 아깝다. 밑창에는 발바닥 모양이 들어갔다.",
      "컬렉션은 〈철권 8〉의 킹까지 이어진다. 한국 SNKRS에는 티셔츠 두 종이 각 65,000원, 재킷이 185,000원으로 올라왔다. 에어맥스 1 로우 폴리 ‘킹’의 품번은 IW1290-001, 표시가는 199,000원이다. 아트모스 한정 ‘킹 PE’와는 다른 신발이다.",
      "12월 18일 일반 발매에 앞서 12월 12일 서울 성수 튠에서 〈철권 8〉 대회가 열렸다. 32강 규모로 안내된 대회는 킹을 신발에서만 보는 대신, 그 동작이 나온 게임으로 돌아갈 기회였다."
    ]
  },
  "productNote": "Korean retail prices are from Nike SNKRS at launch and do not confirm stock. Release formats varied by territory; use your regional SNKRS page to check current options.",
  "links": [
    {
      "label": "Air Max 1 Low Poly ‘King’ · SNKRS Korea official gallery",
      "href": "https://www.nike.com/kr/launch/t/nike-tekken-air-max-1-low-poly-king-kr"
    },
    {
      "label": "King apparel · SNKRS Korea official gallery",
      "href": "https://www.nike.com/kr/launch/t/nike-tekken-king-collection"
    }
  ],
  "sources": [
    {
      "label": "Nike Korea · release details",
      "href": "https://www.nike.com/kr/launch/t/nike-tekken-king-collection-launch-details-kr"
    },
    {
      "label": "Nike · international release details",
      "href": "https://www.nike.com/launch/t/nike-tekken-king-collection-launch-details"
    },
    {
      "label": "TUNE · Tekken 8 event",
      "href": "https://tune.kr/tekken8"
    }
  ]
},
{
  "id": "bamboo-porcelain-seoul",
  "category": "Design",
  "publishedAt": "2026-12-22",
  "title": "When Bamboo Became Porcelain in Seoul",
  "deck": "Five objects in the National Museum of Korea’s free bamboo exhibition reveal how Joseon ceramicists turned a plant into pattern, texture and everyday design. See them through January 31.",
  "author": "KULT",
  "paragraphs": [
    "An old jar fragment found in Gwancheol-dong, a neighborhood in central Seoul, carries a tiny grove of blue bamboo and plum blossoms. The artist adapted the stems to the widening shoulder of the vessel. Centuries later, the fragment is part of a sixteen-object exhibition at the National Museum of Korea in Yongsan, on view until January 31, 2027.",
    "Bamboo stays green in winter. In Joseon culture, it also stood for integrity and steadfastness. That made it a meaningful subject for a ceramicist, but the museum’s selection is just as interesting as a study in how one motif changes with the object it inhabits.",
    "A seventeenth-century flattened porcelain flask trades the blue of earlier ceramics for iron-brown brushwork. Compare the isolated leaves on its round face with the dense pattern of the earlier jar. The vessel has become a surface for a painting rather than merely the carrier of a repeated motif.",
    "A brush holder decorated in blue gives bamboo a different scale. Its vertical form suits the stems, and the decoration leaves room for the white surface. A second brush holder, modeled as a segment of bamboo rather than simply decorated with it, makes the plant part of the object itself.",
    "The second holder's raised decoration is quiet enough that the shape does much of the work. Look for the ring around its middle: it marks a joint in the imagined stalk and divides the surface visually.",
    "The idea moves from the desk to the table with this blue-and-white bottle. A small branch-like opening rises from its stepped body. The most compelling part of the exhibition is this progression from a plant painted on porcelain to a plant that determines the silhouette of porcelain.",
    "Find the show in the permanent galleries, on the third floor in the Buncheong and White Porcelain Gallery. Unlike ticketed special exhibitions, this one is free and does not require a separate reservation. It is an easy stop if you are already planning to visit the museum in Yongsan. Start with the jar fragment, then look for the vessels where the bamboo is no longer only a picture."
  ],
  "korean": {
    "title": "대나무가 조선백자의 형태가 되기까지",
    "paragraphs": [
      "서울 관철동에서 발견된 항아리 조각에는 푸른 대나무와 매화가 촘촘하게 그려져 있다. 국립중앙박물관은 이 조각을 포함한 16점의 도자를 2027년 1월 31일까지 선보인다.",
      "사철 푸른 대나무는 조선에서 지조와 절개를 상징했다. 이번 전시에서는 하나의 소재가 도자기마다 어떻게 달라지는지 살펴볼 수 있다.",
      "17세기 철화 편병은 청화 대신 갈색 철화 안료로 대나무를 그렸다. 항아리 조각의 빼곡한 문양과 대비되는 잎의 구성이 흥미롭다.",
      "청화 필통은 세로로 뻗은 가지를 백자 표면에 담았다. 다른 필통에서는 대나무 마디 자체가 물건의 형태가 된다.",
      "가운데 마디가 도드라진 필통은 그림이 아닌 입체적인 형태를 통해 대나무를 표현한다.",
      "대나무 모양의 병까지 보면 문양이었던 대나무가 물건의 실루엣을 만드는 과정을 확인할 수 있다.",
      "국립중앙박물관 상설전시관 3층 분청사기·백자실에서 별도 예약 없이 무료로 관람할 수 있다."
    ]
  },
  "sectionHeadings": {
    "en": {
      "2": "From blue to iron brown",
      "3": "From painted stem to sculpted joint",
      "5": "When the plant shapes the vessel",
      "6": "Visit in Seoul"
    },
    "ko": {
      "2": "청화와 철화",
      "3": "그림에서 형태로",
      "5": "병의 형태가 된 대나무",
      "6": "관람 안내"
    }
  },
  "productNote": "National Museum of Korea (국립중앙박물관), 137 Seobinggo-ro, Yongsan-gu, Seoul. Free, no separate reservation; through January 31, 2027. Museum opening: 9:30–17:30 Mon/Tue/Thu/Fri/Sun, 9:30–21:00 Wed/Sat; last admission 30 minutes before closing. Closed January 1. Checked December 22, 2026.",
  "links": [
    {
      "label": "Official exhibition and object list (Korean)",
      "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3588283&listType=list&menuId=specialGallery&schM=view"
    },
    {
      "label": "Visitor hours and directions (English)",
      "href": "https://www.museum.go.kr/ENG/contents/E0101010000.do"
    }
  ],
  "sources": [
    {
      "label": "National Museum of Korea · Bamboo exhibition and 16-object checklist",
      "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3588283&listType=list&menuId=specialGallery&schM=view"
    },
    {
      "label": "National Museum of Korea · Visitor information",
      "href": "https://www.museum.go.kr/ENG/contents/E0101010000.do"
    }
  ],
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/bamboo-porcelain-seoul/16759.webp",
      "width": 950,
      "height": 633,
      "alt": "Blue and white porcelain jar fragment with overlapping bamboo and plum branches",
      "caption": "Jar fragment, late 15th to early 16th century (Sinsu 3225).",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=16759&schM=view"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 2,
      "src": "/news/bamboo-porcelain-seoul/136026.webp",
      "width": 633,
      "height": 950,
      "alt": "Flattened white porcelain flask painted with brown bamboo leaves",
      "caption": "Iron-painted bamboo flask, 17th century (Dongwon 211).",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=136026&schM=view"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/bamboo-porcelain-seoul/193213.webp",
      "width": 633,
      "height": 950,
      "alt": "Cylindrical white porcelain brush holder with blue bamboo and plum painting",
      "caption": "Brush holder painted with bamboo and plum (Dongwon 194).",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=193213&schM=view"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 4,
      "src": "/news/bamboo-porcelain-seoul/106398.webp",
      "width": 713,
      "height": 950,
      "alt": "White porcelain brush holder modeled with bamboo joints and raised decoration",
      "caption": "Brush holder shaped as bamboo (Dongwon 192).",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=106398&schM=view"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 5,
      "src": "/news/bamboo-porcelain-seoul/160641.webp",
      "width": 633,
      "height": 950,
      "alt": "Blue and white bamboo-shaped porcelain bottle with raised blue leaves and a narrow spout",
      "caption": "Bamboo-shaped porcelain bottle (Bongwan 10807).",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=160641&schM=view"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    }
  ]
},
{
  "id": "yi-insang-seoul",
  "category": "Culture",
  "author": "KULT",
  "publishedAt": "2026-12-23",
  "title": "Yi Insang: Three Landscapes, One Winter in Seoul",
  "deck": "A snow-covered pine painting is on view through December 28 at the National Museum of Korea. Two more works take its place in a rotating exhibition through March 14.",
  "paragraphs": [
    "Snow in Yi Insang’s painting is not a white brushstroke. It is the paper left visible against thin washes of ink. Two pine trees rise above angular rocks, one straight and one bending across the other. At Seoul’s National Museum of Korea, this eighteenth-century hanging scroll is on view only until December 28, 2026, before the next landscape takes its place.",
    "Yi Insang (1710–1760) was both a calligrapher and a painter. His approach belongs to muninhwa, Korea’s literati painting tradition, in which the character of a subject matters more than an exact likeness. Look at the almost dry lines of the branches: the marks are sparse, yet the weight of each tree remains legible.",
    "On December 29, Trees and Rocks (1738) replaces Pine Trees in Snow. Here the branches are set against rock formations rather than falling snow. The museum identifies the tree and stone as recurring symbols of endurance in Yi’s work. The shift from pale expanses to dark clustered marks makes the same subjects feel entirely different.",
    "From January 29, the featured painting is Guryongyeon (1752). Yi had visited Mount Geumgang in 1737; fifteen years later he painted the waterfall from recollection. The distant water is described with remarkably little ink. Instead of filling in the landscape, he leaves the vertical movement to the visitor’s eye.",
    "That is the point of seeing the three works as a sequence rather than expecting them to hang together. A pine, a rock, and a waterfall are all familiar objects. In Yi’s hands, each becomes a different exercise in how little a painting needs to say.",
    "The exhibition Rediscovering Yi Insang runs through March 14, 2027, in part of Calligraphy and Painting Gallery 1 (Room 202-1) on the second floor of the permanent museum. The three featured landscapes rotate: Pine Trees in Snow through December 28; Trees and Rocks, December 29–January 28; Guryongyeon, January 29–March 14. The museum is closed January 1. Check its calendar before traveling."
  ],
  "korean": {
    "title": "이인상, 서울에서 만나는 겨울의 세 풍경",
    "paragraphs": [
      "이인상이 그린 눈은 흰 물감이 아니다. 옅게 먹을 입힌 종이 위에 칠하지 않은 자리가 눈이 된다. 바위 위로 곧게 선 소나무와 크게 휘어진 소나무 한 그루가 교차한다. 국립중앙박물관에서 이 작품을 만날 수 있는 기간은 2026년 12월 28일까지다.",
      "이인상(1710–1760)은 글씨와 그림을 모두 남긴 문인화가다. 문인화는 대상을 닮게 그리는 것보다 그 본질을 드러내는 데 중점을 둔다. 잔가지의 마른 듯한 필선은 소나무의 무게를 간결하게 전달한다.",
      "12월 29일에는 1738년에 그린 <수석도>로 작품이 바뀐다. 눈 대신 나무 옆 바위의 형태와 짙은 먹의 흔적이 눈에 들어온다. 박물관은 나무와 바위를 변함없는 정신을 나타내는 소재로 설명한다.",
      "1월 29일부터는 1752년작 <구룡연>을 만날 수 있다. 이인상은 1737년 금강산을 다녀온 기억을 15년이 지나 그림에 담았다. 폭포의 형태를 상세히 재현하기보다 옅은 먹과 여백에 그 움직임을 맡겼다.",
      "세 작품은 동시에 걸리지 않는다. 소나무, 바위, 폭포라는 친숙한 소재를 각기 다른 필선과 여백으로 풀어냈다는 점에서 교체 일정에 맞춰 보는 재미가 있다.",
      "전시는 2027년 3월 14일까지 국립중앙박물관 상설전시관 2층 서화1실(202-1호) 일부에서 진행된다. <설송도>는 12월 28일까지, <수석도>는 12월 29일부터 1월 28일까지, <구룡연>은 1월 29일부터 3월 14일까지 전시된다. 1월 1일은 휴관이다."
    ]
  },
  "sectionHeadings": {
    "en": {
      "1": "A painter who wrote with ink",
      "2": "December 29: trees and rocks",
      "3": "January 29: a waterfall remembered",
      "5": "Plan your visit"
    },
    "ko": {
      "1": "붓으로 글을 쓰듯",
      "2": "12월 29일, 나무와 바위",
      "3": "1월 29일, 기억으로 그린 폭포",
      "5": "관람 안내"
    }
  },
  "productNote": "National Museum of Korea (국립중앙박물관), 137 Seobinggo-ro, Yongsan-gu, Seoul. Permanent galleries are free; paid special exhibitions are separate. Take Line 4 or the Gyeongui–Jungang Line to Ichon Station. Exit 2 is about 150 m from the museum toward Yongsan Family Park; the underground Museum Nadeulgil is also available. Museum hours: 09:30–17:30 Mon/Tue/Thu/Fri/Sun, 09:30–21:00 Wed/Sat, last entry 30 minutes before closing. Check the official holiday calendar. Details checked December 23, 2026.",
  "links": [
    {
      "label": "Exhibition details (English)",
      "href": "https://www.museum.go.kr/ENG/contents/E0202020000.do?exhiSpThemId=3888807&listType=list&menuId=current&schM=view"
    },
    {
      "label": "Rotating works and dates (Korean)",
      "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3888807&listType=list&menuId=current&schM=view"
    },
    {
      "label": "Museum opening hours",
      "href": "https://www.museum.go.kr/ENG/contents/E0101010000.do"
    },
    {
      "label": "Subway directions",
      "href": "https://www.museum.go.kr/ENG/contents/E0105010000.do"
    }
  ],
  "sources": [
    {
      "label": "National Museum of Korea · Exhibition announcement and rotation dates",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0701040000.do?arcId=24125&catCustomType=post&schM=view"
    },
    {
      "label": "National Museum of Korea · Works and gallery checklist",
      "href": "https://vcm.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3888807&listType=list&menuId=current&schM=view"
    },
    {
      "label": "National Museum of Korea · Exhibition overview (English)",
      "href": "https://www.museum.go.kr/ENG/contents/E0202020000.do?exhiSpThemId=3888807&listType=list&menuId=current&schM=view"
    }
  ],
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/yi-insang-seoul/1423.webp",
      "width": 476,
      "height": 1200,
      "alt": "Mounted ink scroll depicting two snow-covered pine trees and angular rocks",
      "caption": "Pine Trees in Snow (Seolsongdo), eighteenth century, ink on paper (Deoksu 5539). On view through December 28.",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1423&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 1,
      "src": "/news/yi-insang-seoul/5929.webp",
      "width": 960,
      "height": 1200,
      "alt": "Museum collection photograph of Yi Insang in a white robe and dark cap",
      "caption": "Portrait of Yi Insang, unidentified artist, eighteenth century (Dongwon 2719). Museum archival photograph.",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5929&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 2,
      "src": "/news/yi-insang-seoul/4420.webp",
      "width": 617,
      "height": 1200,
      "alt": "Ink painting of a pine and dark clustered rocks on a light paper ground",
      "caption": "Trees and Rocks (Suseokdo), 1738 (Deoksu 2424). Featured December 29–January 28.",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4420&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/yi-insang-seoul/1084.webp",
      "width": 593,
      "height": 1200,
      "alt": "Pale ink landscape depicting a waterfall between rocky cliffs",
      "caption": "Guryongyeon, 1752 (Deoksu 1936). Featured January 29–March 14.",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1084&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 · attribution",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    }
  ]
},
{
  "id": "seoul-on-ice-hechi",
  "category": "Places",
  "author": "KULT",
  "publishedAt": "2026-12-24",
  "title": "Seoul on Ice: A ₩1,000 Christmas with Hechi",
  "deck": "A pink character shop, a rotating strawberry market and skating until 1 a.m. on Christmas Eve make Seoul Plaza a winter stop even without skates.",
  "paragraphs": [
    "The most unexpected colour at Seoul Plaza this Christmas is pink. In official photographs of this season’s rink, a giant pink Hechi stands inside a shop beside the ice, surrounded by plush goods and accessories. Seoul’s familiar public skating ground is trying something closer to a seasonal retail experience: a space where visitors can take home a small piece of the city.",
    "The city calls the new rink identity SEOUL ON ICE. Its mascot appears throughout the pink-and-turquoise site, and a first-time Hechi shop brings together roughly 60 items across Hechi and the Soul Friends. The collection is not limited to one commemorative object: the shelves show bags, plush products and boxed figures.",
    "Hechi is a modern interpretation of the mythical guardian figure associated with Seoul. Here it gives an outdoor leisure venue a recognizable character without making skating a prerequisite. The shop, café and market can all be visited without a skating ticket.",
    "At the Strawberry Ice Market, the fruit is an attraction in its own right. Seoul’s December 16 guide specifies Wanju’s Seolhyang strawberries, jam and gelato through December 25; Gongju’s Vita Berry strawberries, cupcakes and fondue follow December 26–January 2. At 11 a.m. to 9 p.m., the market offers a reason to come back even when the skating session is sold out.",
    "Next door, Seoul Moonlight Yuja Latte and Snow White Chocolate sit alongside Korean winter staples such as steamed buns and fish cake with broth-soaked rice cakes. A city-specific drink, a regional ingredient and a character souvenir give three different ways of experiencing the same plaza.",
    "Tonight, December 24, the rink is scheduled to stay open until 1 a.m. on Christmas morning. Snow bubbles are planned for December 24 and 25; the December 31 countdown will link Seoul Plaza with Bosingak, Gwanghwamun and DDP. Check the operator’s notices before visiting because outdoor conditions can affect opening.",
    "Skating costs ₩1,000 for one hour, including skates, a helmet and knee pads. The season runs until February 9, 2027. Seoul’s city guide lists 300 advance and 300 walk-up places per session; the latter are not a guarantee of availability. From City Hall Station, use Exit 5. For a winter evening in the city centre, a pair of skates is only one way to join in."
  ],
  "korean": {
    "title": "서울 온 아이스, 천 원으로 만나는 해치의 크리스마스",
    "paragraphs": [
      "올해 크리스마스 서울광장에서 가장 눈에 띄는 색은 분홍색이다. 서울시가 공개한 사진 속에는 빙판 옆 매장에 커다란 해치가 서 있고, 그 주변을 봉제 인형과 소품들이 채운다. 도심의 익숙한 스케이트장이 이번에는 서울의 일부를 집으로 가져갈 수 있는 겨울 상점처럼 변했다.",
      "서울시는 올해 스케이트장에 ‘SEOUL ON ICE’라는 이름을 붙였다. 분홍색과 청록색으로 꾸민 공간 곳곳에 해치가 등장한다. 처음 마련된 굿즈숍에는 해치와 소울프렌즈 상품 약 60종이 들어섰다. 사진 속에는 가방, 인형, 박스에 담긴 피규어가 나란히 보인다.",
      "해치는 서울을 상징하는 수호 동물을 현대적으로 재해석한 캐릭터다. 이번에는 도심의 여가 공간을 하나의 브랜드처럼 연결하는 역할을 한다. 스케이트 이용권을 사지 않아도 굿즈숍, 카페, 딸기 마켓을 둘러볼 수 있다.",
      "딸기 아이스마켓에서는 산지 자체가 콘텐츠가 된다. 서울시의 12월 16일 안내에 따르면 25일까지 완주 설향 딸기와 잼, 젤라토를, 26일부터 1월 2일까지는 공주 비타베리와 딸기 컵케이크, 퐁듀를 만날 수 있다. 운영 시간은 오전 11시부터 오후 9시까지다.",
      "옆 매점과 카페에서는 호빵, 어묵과 물떡에 더해 서울 달빛 유자라떼와 스노우 화이트 초코를 선보인다. 한정 음료, 지역 식재료, 캐릭터 소품이 각기 다른 방식으로 광장의 겨울을 기억하게 한다.",
      "오늘 12월 24일 스케이트장은 성탄절 오전 1시까지 운영 예정이다. 24일과 25일에는 스노우 버블이, 31일에는 보신각·광화문·DDP와 연결한 카운트다운이 예정돼 있다. 야외 시설이므로 방문 전 공식 운영 공지를 확인하자.",
      "스케이트 이용료는 1시간 1,000원으로 신발과 헬멧, 무릎 보호대 대여를 포함한다. 2027년 2월 9일까지 운영한다. 서울시는 회차당 온라인 300명, 현장 300명분을 안내했지만 현장 잔여분은 달라진다. 시청역 5번 출구로 향하면 된다. 도심에서 겨울 저녁을 즐기는 데 스케이트는 필수 조건이 아니다."
    ],
    "figures": [
      {
        "afterParagraph": 0,
        "src": "/news/seoul-on-ice-hechi/04.webp",
        "width": 1200,
        "height": 900,
        "alt": "서울광장 해치와 소울프렌즈 분홍색 매장 내부",
        "caption": "커다란 해치 조형물을 중심으로 캐릭터 상품이 진열되어 있다.",
        "credit": {
          "label": "Seoul Metropolitan Government · 2026",
          "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img04.jpg"
        },
        "license": {
          "label": "KOGL Type 1 · City News",
          "href": "https://english.seoul.go.kr/copyright-policy/"
        }
      },
      {
        "afterParagraph": 1,
        "src": "/news/seoul-on-ice-hechi/06.webp",
        "width": 1200,
        "height": 900,
        "alt": "해치와 소울프렌즈 봉제 상품, 가방과 피규어 진열대",
        "caption": "캐릭터를 담은 생활 소품과 피규어를 함께 만날 수 있다.",
        "credit": {
          "label": "Seoul Metropolitan Government · 2026",
          "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img06.jpg"
        },
        "license": {
          "label": "KOGL Type 1 · City News",
          "href": "https://english.seoul.go.kr/copyright-policy/"
        }
      },
      {
        "afterParagraph": 3,
        "src": "/news/seoul-on-ice-hechi/09.webp",
        "width": 1200,
        "height": 900,
        "alt": "서울 로컬 마켓의 딸기를 든 해치 디스플레이",
        "caption": "딸기 아이스마켓의 해치 캐릭터 장식.",
        "credit": {
          "label": "Seoul Metropolitan Government · 2026",
          "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img09.jpg"
        },
        "license": {
          "label": "KOGL Type 1 · City News",
          "href": "https://english.seoul.go.kr/copyright-policy/"
        }
      },
      {
        "afterParagraph": 4,
        "src": "/news/seoul-on-ice-hechi/01.webp",
        "width": 1200,
        "height": 900,
        "alt": "크리스마스 장식이 있는 분홍색과 파란색 매점 입구",
        "caption": "스케이트장 옆 삼공분식 역시 분홍색과 파란색을 활용했다.",
        "credit": {
          "label": "Seoul Metropolitan Government · 2026",
          "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img01.jpg"
        },
        "license": {
          "label": "KOGL Type 1 · City News",
          "href": "https://english.seoul.go.kr/copyright-policy/"
        }
      }
    ]
  },
  "sectionHeadings": {
    "en": {
      "1": "Hechi gets its own shop",
      "3": "The strawberry season moves from region to region",
      "5": "Christmas Eve until 1 a.m."
    },
    "ko": {
      "1": "해치가 자신의 상점을 갖다",
      "3": "산지에 따라 바뀌는 겨울 딸기",
      "5": "성탄절 새벽 1시까지"
    }
  },
  "productNote": "Seoul Plaza, outside Seoul City Hall · Dec 18, 2026–Feb 9, 2027. General skating sessions ₩1,000; shopping and food stalls do not require a skating ticket. Weather, opening hours and stock may change. Checked December 24, 2026.",
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/seoul-on-ice-hechi/04.webp",
      "width": 1200,
      "height": 900,
      "alt": "Inside the pink Hechi and Soul Friends shop at Seoul Plaza",
      "caption": "A full-size Hechi figure anchors the pink shop, surrounded by shelves of character goods.",
      "credit": {
        "label": "Seoul Metropolitan Government · 2026",
        "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img04.jpg"
      },
      "license": {
        "label": "KOGL Type 1 · City News",
        "href": "https://english.seoul.go.kr/copyright-policy/"
      }
    },
    {
      "afterParagraph": 1,
      "src": "/news/seoul-on-ice-hechi/06.webp",
      "width": 1200,
      "height": 900,
      "alt": "Shelves of Hechi and Soul Friends plush goods, bags and boxed figures",
      "caption": "The shop pairs everyday accessories with the city mascot, instead of a single souvenir design.",
      "credit": {
        "label": "Seoul Metropolitan Government · 2026",
        "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img06.jpg"
      },
      "license": {
        "label": "KOGL Type 1 · City News",
        "href": "https://english.seoul.go.kr/copyright-policy/"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/seoul-on-ice-hechi/09.webp",
      "width": 1200,
      "height": 900,
      "alt": "Hechi holding a strawberry in a display at Seoul Local Market",
      "caption": "A strawberry display carries the same mascot into the seasonal market.",
      "credit": {
        "label": "Seoul Metropolitan Government · 2026",
        "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img09.jpg"
      },
      "license": {
        "label": "KOGL Type 1 · City News",
        "href": "https://english.seoul.go.kr/copyright-policy/"
      }
    },
    {
      "afterParagraph": 4,
      "src": "/news/seoul-on-ice-hechi/01.webp",
      "width": 1200,
      "height": 900,
      "alt": "Pink and blue snack bar at Seoul Plaza, with a Christmas garland at the entrance",
      "caption": "Samgong Bunsik, the rink-side snack bar, uses the pink and blue palette seen across the plaza.",
      "credit": {
        "label": "Seoul Metropolitan Government · 2026",
        "href": "https://english.seoul.go.kr/wp-content/uploads/2026/12/seoul-ice-rink-img01.jpg"
      },
      "license": {
        "label": "KOGL Type 1 · City News",
        "href": "https://english.seoul.go.kr/copyright-policy/"
      }
    }
  ],
  "links": [
    {
      "label": "Official rink schedule and ticket information",
      "href": "https://seoulskate.kr/"
    },
    {
      "label": "Seoul Winter Festival programme",
      "href": "https://english.seoul.go.kr/2026-seoul-winter-festival/"
    }
  ],
  "sources": [
    {
      "label": "Seoul Metropolitan Government · Christmas programme and official photos",
      "href": "https://english.seoul.go.kr/seoul-plaza-ice-skating-rink-opens-december-18-bringing-a-white-christmas-and-new-years-celebrations-to-the-ice/"
    },
    {
      "label": "Seoul city guide · schedule, strawberries and admission",
      "href": "https://mediahub.seoul.go.kr/archives/2020384"
    },
    {
      "label": "Seoul Metropolitan Government · rink redesign and city branding",
      "href": "https://english.seoul.go.kr/skate-past-midnight-at-seoul-plaza-ice-skating-rink-to-open-on-december-18/"
    },
    {
      "label": "Seoul Metropolitan Government · City News image reuse policy",
      "href": "https://english.seoul.go.kr/copyright-policy/"
    }
  ]
},
{
  "id": "korea-year-of-the-sheep-2027",
  "category": "Culture",
  "author": "KULT",
  "publishedAt": "2026-12-25",
  "title": "Korea’s Year of the Sheep: From Bronze Guardians to Plush Merch",
  "deck": "Ganadi and MUZIK TIGER are getting ready for 2027. A Seoul exhibition offers a different way to look at the animal behind their new designs.",
  "coverLabel": "2027 · THE YEAR OF THE SHEEP",
  "paragraphs": [
    "In Korea, a tiger is dressing as a sheep for the New Year, and the white dog Ganadi will follow with a sheep-shaped pouch. Neither is a surprise once you know the calendar: Korea is getting ready for Jeongmi (정미년), the Year of the Sheep in the traditional sexagenary cycle. But look at a little bronze guardian from Unified Silla and the warm, woolly mascot becomes something entirely different.",
    "The sheep is the eighth animal of the twelve-branch zodiac. Animal signs once marked directions and hours as well as years. In the Gyeongju National Museum’s collection, a bronze sheep figure with folded arms stands on a small base. A group of nine clay figures, which also includes the sheep, wears everyday-looking robes. These figures belong to a much older visual language of guardians, not cute pets.",
    "A set of stone reliefs from Gyeongju, probably used at the base of a pagoda, includes the sheep alongside several other zodiac animals. Their worn surfaces show how the idea of a guardian could be carried from a small object to architectural decoration. The museum notes that the historical category yang (羊) included goat-like animals as well as sheep; Korea’s old images do not always resemble the rounded woolly animal of a modern keyring.",
    "The contrast is the subject of the National Folk Museum of Korea’s winter exhibition, open in Seoul through March 1, 2027. Its 104 objects explore imagined animals, sheep in everyday life, and material cultures around the world. The museum lists a sheep guardian painting, a work featuring the immortal Huang Chuping by Kim Hong-do, a winter jacket lined with wool and wool carpets. Our photographs here come from separate national museum collections to illustrate the historical motif; they are not photographs of that exhibition’s installation.",
    "The same seasonal symbol now makes a rather different sort of design brief. MUZIK TIGER has turned its tiger Ddung-rang (뚱랑이) into a sheep for a knitting-themed shop in Hongdae, open until January 24. At the KT&G Sangsangmadang Design Square, red yarn and knitting are the theme of the space and new-year goods. Ganadi’s separate Kakao release is scheduled for December 29 at 10 a.m. KST, with a ₩13,000 drawstring pouch, ₩18,800 decorative object and ₩16,300 book cover. These are two independent brands, not a collaboration. Product availability and overseas delivery have not been confirmed.",
    "Why use a sheep costume on a tiger or a dog instead of inventing a completely new animal? One interpretation is that a familiar face gives the seasonal theme an immediate identity while the texture, costume and useful objects make it new. The old bronze guardian and today’s character pouch are separated by centuries, but both make an intangible hope for the New Year into something visible."
  ],
  "korean": {
    "title": "2027 양의 해, 청동 수호신에서 캐릭터 굿즈까지",
    "paragraphs": [
      "한국에서는 호랑이가 새해를 맞아 양으로 변신했다. 하얀 강아지 가나디도 양 모양 복조리 파우치를 선보일 예정이다. 2027년 정미년을 앞두고 생긴 변화다. 그런데 통일신라 시대의 작은 청동 양상을 들여다보면, 우리가 떠올리는 몽글몽글한 양의 모습과는 사뭇 다르다.",
      "양은 십이지에서 여덟 번째 동물이다. 십이지는 해뿐만 아니라 시간과 방향을 나타내는 데에도 쓰였다. 국립경주박물관의 청동 양상은 작은 받침에 서서 팔짱을 끼고 있다. 양을 포함한 아홉 점의 소조 십이지상도 평복을 입은 사람의 모습이다. 귀여운 동물보다 수호신의 시각 언어에 가깝다.",
      "경주의 십이지신상 둘레돌은 석탑 기단부에 쓰인 것으로 추정된다. 풍화된 석재에는 양을 비롯한 여러 동물상이 남아 있다. 작은 조각에서 건축의 장식까지 십이지의 상징을 옮겨 왔던 셈이다. 박물관의 설명에 따르면 옛 한자 양(羊)은 면양뿐 아니라 산양처럼 염소를 닮은 동물도 포괄했다. 오래된 그림과 조각의 양이 오늘날 키링의 복슬복슬한 양과 다른 이유를 보여준다.",
      "서울 국립민속박물관에서는 2027년 3월 1일까지 특별전 《함께해, 양! -멀고도 가까운 양 이야기-》가 열린다. 104점의 자료로 상상 속의 양, 생활에 들어온 양, 세계의 양 문화를 살핀다. 십이지신도, 김홍도가 그린 신선 황초평, 양털을 댄 겨울 저고리와 양모 카펫 등이 전시 자료에 언급된다. 본문 사진은 역사적 모티브를 설명하기 위한 별도 국립박물관 소장품 사진으로, 해당 전시장 설치 모습은 아니다.",
      "현대의 캐릭터 산업에서는 이 상징을 또 다른 방식으로 풀어낸다. 무직타이거는 뚱랑이를 양으로 변신시켜 홍대 KT&G 상상마당 디자인스퀘어에서 1월 24일까지 뜨개공방 팝업을 연다. 빨간 실과 뜨개질이 공간과 신년 굿즈를 연결한다. 가나디는 별도로 12월 29일 오전 10시 카카오에서 복조리 파우치(13,000원), 데코 오브제(18,800원), 북커버(16,300원)를 출시할 예정이다. 두 브랜드의 협업은 아니며 재고와 해외 배송은 확인되지 않았다.",
      "호랑이나 강아지를 새 캐릭터로 바꾸기보다 익숙한 얼굴에 양의 모습을 입힌 점이 흥미롭다. 익숙한 IP가 명확한 정체성을 유지하면서 계절의 상징을 새로 보여줄 수 있기 때문이다. 수백 년 전 양의 수호신과 오늘날 양 모양 파우치 사이에는 큰 차이가 있지만, 새해에 바라는 마음을 눈에 보이는 물건에 담는다는 공통점도 있다."
    ],
    "figures": [
      {
        "afterParagraph": 0,
        "src": "/news/korea-year-of-the-sheep-2027/bronze.webp",
        "width": 669,
        "height": 515,
        "alt": "뿔과 팔짱을 낀 사람 몸이 결합된 청동 십이지 양상",
        "caption": "통일신라 청동십이지상 양(경주 7534). 뿔이 있는 양의 머리와 사람의 몸이 결합했다.",
        "credit": {
          "label": "국립경주박물관",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=11&dvs_code=&mng_no=315&mode=V"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=11&dvs_code=&mng_no=315&mode=V"
        }
      },
      {
        "afterParagraph": 1,
        "src": "/news/korea-year-of-the-sheep-2027/clay.webp",
        "width": 669,
        "height": 516,
        "alt": "긴 옷을 입은 초록빛의 소조 십이지상 아홉 점",
        "caption": "화곡리 출토 소조십이지상(경주 4489). 양상을 포함한 아홉 점이 남아 있다.",
        "credit": {
          "label": "국립경주박물관",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=17&dvs_code=&mng_no=242&mode=V"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=17&dvs_code=&mng_no=242&mode=V"
        }
      },
      {
        "afterParagraph": 2,
        "src": "/news/korea-year-of-the-sheep-2027/stone.webp",
        "width": 669,
        "height": 515,
        "alt": "야외에 세워진 십이지신상 둘레돌 다섯 점",
        "caption": "양을 포함한 십이지신상 둘레돌 다섯 점(경주 236). 석탑 기단부에 쓰인 것으로 추정된다.",
        "credit": {
          "label": "국립경주박물관",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0402.html?dvs_code=c020113&mng_no=321&mode=V"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0402.html?dvs_code=c020113&mng_no=321&mode=V"
        }
      },
      {
        "afterParagraph": 3,
        "src": "/news/korea-year-of-the-sheep-2027/painting.webp",
        "width": 610,
        "height": 1400,
        "alt": "뿔 달린 짐승과 함께 걷는 신선을 그린 조선시대 비단 그림",
        "caption": "김홍도의 신선도(덕수 1009) 중 한 폭. 뿔 달린 동물이 인물 곁을 따른다.",
        "credit": {
          "label": "국립중앙박물관",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5802&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5802&schM=view&searchId=search"
        }
      }
    ]
  },
  "sectionHeadings": {
    "en": {
      "1": "Before the fluffy mascot",
      "3": "A winter exhibition in Seoul",
      "4": "From the calendar to the character shop"
    },
    "ko": {
      "1": "복슬복슬한 마스코트 이전에",
      "3": "서울에서 만나는 양의 이야기",
      "4": "달력 속 상징이 굿즈로"
    }
  },
  "productNote": "National Folk Museum of Korea, Special Exhibition Gallery 2 · Dec 8, 2026–Mar 1, 2027. Museum admission is free; check the official visitor information for seasonal hours and holiday closures. MUZIK TIGER’s separate Hongdae pop-up runs Dec 22–Jan 24, free entry, 11 a.m.–9 p.m. Ganadi’s online release is scheduled for Dec 29, 10 a.m. KST. Checked Dec 25, 2026.",
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/korea-year-of-the-sheep-2027/bronze.webp",
      "width": 669,
      "height": 515,
      "alt": "Bronze zodiac sheep with curved horns and folded arms",
      "caption": "Unified Silla bronze zodiac sheep, Gyeongju 7534. The horns are unmistakable, but this guardian has a human body.",
      "credit": {
        "label": "Gyeongju National Museum",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=11&dvs_code=&mng_no=315&mode=V"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=11&dvs_code=&mng_no=315&mode=V"
      }
    },
    {
      "afterParagraph": 1,
      "src": "/news/korea-year-of-the-sheep-2027/clay.webp",
      "width": 669,
      "height": 516,
      "alt": "Nine greenish clay zodiac figures wearing long robes",
      "caption": "Clay zodiac figures, Gyeongju 4489, from Hwagok-ri. Nine survive, including the sheep.",
      "credit": {
        "label": "Gyeongju National Museum",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=17&dvs_code=&mng_no=242&mode=V"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=17&dvs_code=&mng_no=242&mode=V"
      }
    },
    {
      "afterParagraph": 2,
      "src": "/news/korea-year-of-the-sheep-2027/stone.webp",
      "width": 669,
      "height": 515,
      "alt": "Five weathered stone zodiac reliefs set upright outdoors",
      "caption": "Five surviving zodiac reliefs, including the sheep, Gyeongju 236; likely part of a stone pagoda base.",
      "credit": {
        "label": "Gyeongju National Museum",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0402.html?dvs_code=c020113&mng_no=321&mode=V"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0402.html?dvs_code=c020113&mng_no=321&mode=V"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/korea-year-of-the-sheep-2027/painting.webp",
      "width": 610,
      "height": 1400,
      "alt": "Joseon silk painting of an immortal walking with a horned goat-like animal",
      "caption": "A panel of Kim Hong-do’s Immortals, Deoksu 1009. The horned animal stands beside the traveler.",
      "credit": {
        "label": "National Museum of Korea",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5802&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5802&schM=view&searchId=search"
      }
    }
  ],
  "links": [
    {
      "label": "National Folk Museum · visitor information",
      "href": "https://nfm.go.kr/home/subIndex/1239.do"
    },
    {
      "label": "MUZIK TIGER · Hongdae pop-up programme",
      "href": "https://sangsangmadang.com/display/detail/3228"
    },
    {
      "label": "Ganadi · Kakao New Year goods preview",
      "href": "https://e.kakao.com/goods/20?t_obj=ongoing_goods_detail"
    }
  ],
  "sources": [
    {
      "label": "National Folk Museum · exhibition and object list",
      "href": "https://www.nfm.go.kr/user/planexhibition/home/20/selectPlanExhibitionNView.do?planExhibitionIdx=1643"
    },
    {
      "label": "Gyeongju National Museum · historical sheep exhibition, 2015",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0601000000.do?arcId=10552&catCustomType=united&catId=128&cp=27&schM=view"
    },
    {
      "label": "Gyeongju National Museum · bronze, clay and stone collections (KOGL Type 1)",
      "href": "https://gyeongju.museum.go.kr/kor/html/sub04/0406.html?GotoPage=11&dvs_code=&mng_no=315&mode=V"
    },
    {
      "label": "National Museum of Korea · Immortals collection (KOGL Type 1)",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=5802&schM=view&searchId=search"
    },
    {
      "label": "KT&G Sangsangmadang · current MUZIK TIGER exhibition",
      "href": "https://sangsangmadang.com/display/detail/3228"
    },
    {
      "label": "Kakao Emoticon Shop · Ganadi New Year release",
      "href": "https://e.kakao.com/goods/20?t_obj=ongoing_goods_detail"
    }
  ]
},
{
  "id": "seoul-new-year-bell-2027",
  "category": "Culture",
  "author": "KULT",
  "publishedAt": "2026-12-26",
  "title": "Seoul’s New Year Bell: 33 Rings",
  "deck": "Why Bosingak rings 33 times on December 31, where to see the original 1468 bell, and what to know about Seoul’s 2027 countdown.",
  "paragraphs": [
    "The bell that once sounded across old Seoul is not the bell you will hear on New Year’s Eve. The fifteenth-century bronze original now rests in the gardens of the National Museum of Korea in Yongsan. A different bell hangs at Bosingak in Jongno, where Seoul will welcome 2027 with 33 strikes at midnight.",
    "The old bell was cast in 1468 for Wongaksa, a temple on the site of today’s Tapgol Park. By 1619 it had been moved to Bosingak. In an era before everyone carried a clock, it marked the rhythm of the walled capital: 33 strokes at dawn signalled the opening of the gates and 28 at night announced their closing.",
    "Look closely at the bronze: raised horizontal bands frame the field of inscriptions, and two dragon heads form a loop at the crown. It measures 318 centimetres high and 228 centimetres across the mouth, according to the museum catalogue. The details make it easier to understand the scale of what was once a city-wide time signal.",
    "After centuries of use, the old bell developed cracks. It was retired and is now displayed outdoors at the National Museum of Korea. The city had a new bell cast with public contributions; it arrived at Bosingak in August 1985 and first sounded the following day, on Liberation Day. Seeing the original and hearing its successor are two distinct experiences.",
    "Seoul’s December 31 event is scheduled from 11:15 pm until 12:25 am on January 1 around Bosingak (54 Jong-ro). The city lists performances, a countdown, the ceremonial 33 strikes and a media-art show. The number carries an old morning ritual into the first minutes of a new year, rather than merely counting to midnight.",
    "The practical detail is transport. The city plans to bypass Jonggak Station from 11 pm until the event ends, subject to crowd conditions. It directs departing visitors towards Anguk, Jongno 3-ga, Euljiro 1-ga or Gwanghwamun stations; selected Seoul subway lines are scheduled to run until 2 am. Check the official transport updates and your specific last train before leaving.",
    "If you are visiting Seoul for New Year, the historic bell at the museum is worth seeing on another day. The contrast between a silent bronze object and a living ritual is the point: the city has changed its instrument, but kept the number that once opened its gates."
  ],
  "korean": {
    "title": "보신각, 서울의 새해를 여는 33번의 종소리",
    "paragraphs": [
      "서울의 옛 도성에 울려 퍼졌던 종과 올해 제야의 종 행사에서 울릴 종은 서로 다르다. 15세기에 만들어진 보신각의 옛 종은 용산 국립중앙박물관 야외에 자리하고 있다. 종로 보신각에는 새 종이 걸려 있고, 서울은 이 종을 33번 울리며 2027년을 맞는다.",
      "옛 보신각 종은 1468년, 지금의 탑골공원 자리에 있던 원각사를 위해 만들어졌다. 1619년 보신각으로 옮겨진 뒤에는 도성의 시간을 알렸다. 누구나 시계를 갖고 다니지 않던 시대, 새벽 33번의 종소리는 성문을 열고 저녁 28번은 성문을 닫는 신호였다.",
      "종을 가까이 보면 몸체를 둘러싼 굵은 띠와 그 사이에 새겨진 글씨, 꼭대기의 두 용머리가 눈에 들어온다. 박물관 기록에 따르면 높이는 318cm, 입지름은 228cm다. 도성 전체에 시간을 알렸던 종의 크기가 실감나는 디테일이다.",
      "오랜 세월이 흐르면서 옛 종에 균열이 발생해 더 이상 울릴 수 없게 됐다. 지금은 국립중앙박물관 야외 전시에서 만날 수 있다. 국민 성금으로 새롭게 주조한 종은 1985년 8월 보신각에 걸렸고, 이튿날 광복절에 첫 타종을 했다. 옛 종을 보는 것과 그 후속 종의 소리를 듣는 것은 서로 다른 경험이다.",
      "올해 제야의 종 타종행사는 12월 31일 오후 11시 15분부터 1월 1일 오전 0시 25분까지 보신각 일대(종로 54)에서 열릴 예정이다. 공연과 카운트다운, 33회 타종, 미디어아트가 이어진다. 과거 새벽 도성의 문을 열던 숫자가 새해의 시작을 알리는 숫자로 남았다.",
      "방문 전에는 교통을 확인하자. 서울시는 혼잡 상황에 따라 오후 11시부터 행사 종료까지 종각역 무정차 통과 및 출입구 통제를 안내하고 있다. 귀가할 때는 안국역, 종로3가역, 을지로입구역, 광화문역을 이용하도록 권고한다. 일부 지하철 노선은 새벽 2시까지 연장 운행 예정이지만 방문 전 실시간 교통 정보와 역별 막차를 확인해야 한다.",
      "연말 서울을 방문한다면 다른 날 국립중앙박물관의 옛 종까지 함께 만나보는 것을 추천한다. 더 이상 울리지 않는 오래된 종과 여전히 이어지는 새해 의식. 도시의 종은 달라졌지만, 성문을 열던 숫자는 남았다."
    ],
    "figures": [
      {
        "afterParagraph": 0,
        "src": "/news/seoul-new-year-bell-2027/old-bell.webp",
        "width": 751,
        "height": 1000,
        "alt": "단청 지붕 아래에 놓인 옛 보신각 동종",
        "caption": "1468년에 주조된 옛 보신각 종. 국립중앙박물관 소장품이며 현재 제야의 종 행사에 쓰이는 종이 아니다.",
        "credit": {
          "label": "국립중앙박물관 · 신수18240",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형 (출처표시)",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      },
      {
        "afterParagraph": 2,
        "src": "/news/seoul-new-year-bell-2027/inscription.webp",
        "width": 1000,
        "height": 751,
        "alt": "옛 보신각 종의 글씨와 굵은 띠를 가까이 담은 사진",
        "caption": "옛 보신각 종 몸체의 글씨와 띠. 동일 유물의 별도 디테일 사진.",
        "credit": {
          "label": "국립중앙박물관 · 신수18240",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형 (출처표시)",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      },
      {
        "afterParagraph": 3,
        "src": "/news/seoul-new-year-bell-2027/museum-pavilion.webp",
        "width": 1000,
        "height": 750,
        "alt": "용산 국립중앙박물관 야외에 있는 옛 보신각 종의 전시 누각",
        "caption": "용산 국립중앙박물관의 옛 종 야외 전시 누각. 12월 31일 행사는 이곳이 아닌 종로 보신각 일대에서 열린다.",
        "credit": {
          "label": "국립중앙박물관 · 신수18240",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형 (출처표시)",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      }
    ]
  },
  "sectionHeadings": {
    "en": {
      "1": "01 / The city’s clock",
      "3": "02 / Two different bells",
      "4": "03 / December 31 in Jongno"
    },
    "ko": {
      "1": "01 / 도성의 시계",
      "3": "02 / 두 개의 보신각 종",
      "4": "03 / 12월 31일, 종로"
    }
  },
  "productNote": "New Year’s Eve · Bosingak, 54 Jong-ro, Jongno-gu, Seoul · Dec 31, 2026 23:15–Jan 1, 2027 00:25 KST. Transport plan subject to change. The museum’s historic bell is a separate attraction.",
  "coverLabel": "SEOUL / NEW YEAR",
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/seoul-new-year-bell-2027/old-bell.webp",
      "width": 751,
      "height": 1000,
      "alt": "The historic bronze Bosingak bell beneath a painted pavilion roof",
      "caption": "The original bell, cast in 1468, is preserved at the National Museum of Korea. It is not the bell used at the midnight ceremony.",
      "credit": {
        "label": "National Museum of Korea · Sinsu 18240",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 (Attribution)",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 2,
      "src": "/news/seoul-new-year-bell-2027/inscription.webp",
      "width": 1000,
      "height": 751,
      "alt": "Close-up of incised inscriptions and raised bands on the old bronze bell",
      "caption": "A close view of the bronze inscriptions and raised horizontal bands. The frame is a separate museum catalogue photograph of the same historic object.",
      "credit": {
        "label": "National Museum of Korea · Sinsu 18240",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 (Attribution)",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/seoul-new-year-bell-2027/museum-pavilion.webp",
      "width": 1000,
      "height": 750,
      "alt": "Outdoor pavilion housing the historic bell at the National Museum of Korea in Yongsan",
      "caption": "The museum’s outdoor pavilion in Yongsan, where the retired bell is displayed. The December 31 ceremony takes place at Bosingak in Jongno, not here.",
      "credit": {
        "label": "National Museum of Korea · Sinsu 18240",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1 (Attribution)",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    }
  ],
  "links": [
    {
      "label": "New Year’s Eve · official event and transport",
      "href": "https://www.seoul.go.kr/story/bell/mobile.html"
    },
    {
      "label": "Seoul Winter Festival · English guide",
      "href": "https://english.seoul.go.kr/2026-seoul-winter-festival/"
    },
    {
      "label": "Bosingak Pavilion · Visit Seoul",
      "href": "https://english.visitseoul.net/PalaceArea/Bosingak-Pavilion-Bell-Ringing-Ceremony/ENP001904"
    },
    {
      "label": "Original bell · National Museum outdoor exhibit",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0201110000.do?outdoorId=870&schM=view"
    }
  ],
  "sources": [
    {
      "label": "National Museum of Korea · collection record and photographs (KOGL Type 1)",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4325&schM=view&searchId=search"
    },
    {
      "label": "National Museum of Korea · outdoor exhibit",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0201110000.do?outdoorId=870&schM=view"
    },
    {
      "label": "Seoul Culture Portal · Bosingak history and replacement bell",
      "href": "https://culture.seoul.go.kr/culture/main/contents.do?menuNo=200147"
    },
    {
      "label": "Seoul Metropolitan Government · 2026 bell-ringing programme and transport",
      "href": "https://www.seoul.go.kr/story/bell/mobile.html"
    },
    {
      "label": "Seoul Winter Festival · English programme",
      "href": "https://english.seoul.go.kr/2026-seoul-winter-festival/"
    },
    {
      "label": "Visit Seoul · Bosingak Pavilion address",
      "href": "https://english.visitseoul.net/PalaceArea/Bosingak-Pavilion-Bell-Ringing-Ceremony/ENP001904"
    }
  ]
},
{
  "id": "seoul-room-of-quiet-contemplation",
  "category": "Culture",
  "author": "KULT",
  "publishedAt": "2026-12-27",
  "title": "Seoul’s Room of Quiet Contemplation After Dark",
  "deck": "See two pensive bodhisattvas at the National Museum of Korea on a free Wednesday or Saturday evening visit. Start with the crowns.",
  "paragraphs": [
    "The National Museum of Korea gives two bronze figures a room of their own. Both sit with the right leg resting across the left knee, fingertips just brushing a cheek. In the dim light of Seoul’s Room of Quiet Contemplation, the quickest way to tell them apart is to look up at their crowns.",
    "The two gilt bronzes date to the late sixth and early seventh centuries, during Korea’s Three Kingdoms period. On one, a little sun sits in the curve of a crescent moon. Below it, long ribbons cross the body and trail down past the knee.",
    "The surprise is how little metal it took to hold all that detail. The museum puts the thickness of this hollow casting at just two to four millimetres.",
    "On the other figure, three low curves trace the top of the head. The shoulders are bare. Follow the long, smooth line of the arm down to the lap and the bronze suddenly bunches up like cloth.",
    "Look where the fabric drops over the seat. One fold curls back on itself, then another hangs straight down. Move your eyes between the two statues and the busiest part of the sculpture has shifted from the crown to the knees.",
    "On Wednesday, December 30, the museum stays open until 9 p.m., with last admission at 8:30 p.m. The permanent galleries are free. From the main hall, head up to the second floor and follow the signs for 사유의 방 near the donated collections.",
    "The museum at 137 Seobinggo-ro, Yongsan-gu, Seoul opens at 9:30 a.m. Regular closing time is 5:30 p.m., or 9 p.m. on Wednesdays and Saturdays. Last admission is 30 minutes before closing. The museum is closed on January 1, 2027."
  ],
  "korean": {
    "title": "국립중앙박물관 사유의 방, 수요일 밤에 보는 두 반가사유상",
    "paragraphs": [
      "국립중앙박물관은 반가사유상 두 점을 위해 전시실 하나를 내줬다. 오른쪽 다리를 왼쪽 무릎에 걸치고 손끝을 뺨에 살짝 댄 자세까지 똑같다. 어둑한 사유의 방에서 두 불상을 구별하려면 머리 위의 관부터 보면 된다.",
      "두 금동 반가사유상은 삼국시대인 6세기 후반과 7세기 전반에 만들어졌다. 한쪽은 초승달 안에 작은 해를 얹은 관을 썼다. 가슴 앞에서 엇갈린 옷자락이 무릎 아래까지 길게 흘러내린다.",
      "이 많은 장식을 떠낸 청동의 두께가 의외다. 국립중앙박물관에 따르면 속을 비워 주조한 이 반가사유상의 두께는 2~4㎜에 불과하다.",
      "다른 한 점은 관 위로 낮은 봉우리 세 개가 솟아 있다. 어깨는 훤히 드러나 있다. 매끈한 팔을 따라 무릎까지 내려오면 그제야 청동이 천처럼 구겨진다.",
      "의자 아래로 늘어진 옷자락을 보면 한 겹은 안으로 말리고 그 옆의 한 겹은 곧게 떨어진다. 두 점을 번갈아 보면 가장 눈이 바쁜 곳이 머리 위에서 무릎 아래로 옮겨 간다.",
      "12월 30일 수요일은 밤 9시까지 문을 연다. 입장 마감은 저녁 8시 30분. 상설전시관은 무료다. 으뜸홀에서 2층으로 올라가 기증관 쪽 사유의 방 표지를 따라가면 된다.",
      "서울 용산구 서빙고로 137. 오전 9시 30분에 문을 열고 수·토요일은 밤 9시, 나머지 요일은 오후 5시 30분에 닫는다. 입장은 폐관 30분 전까지다. 2027년 1월 1일은 휴관한다."
    ],
    "figures": [
      {
        "afterParagraph": 0,
        "src": "/news/seoul-room-of-quiet-contemplation/4358-1.webp",
        "width": 900,
        "height": 1199,
        "alt": "높은 관을 쓰고 옷자락이 교차하는 금동 반가사유상",
        "caption": "치켜든 손 아래로 옷자락이 엇갈린다.",
        "credit": {
          "label": "국립중앙박물관 · 본관2789",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4358&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      },
      {
        "afterParagraph": 1,
        "src": "/news/seoul-room-of-quiet-contemplation/4358-3.webp",
        "width": 900,
        "height": 1199,
        "alt": "고개 숙인 반가사유상의 일월식보관",
        "caption": "해와 초승달을 함께 새긴 일월식보관.",
        "credit": {
          "label": "국립중앙박물관 · 본관2789",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4358&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      },
      {
        "afterParagraph": 3,
        "src": "/news/seoul-room-of-quiet-contemplation/1256-1.webp",
        "width": 900,
        "height": 1199,
        "alt": "봉우리 셋이 솟은 관을 쓰고 오른발을 왼쪽 무릎에 얹은 보살",
        "caption": "낮은 관과 목걸이를 두른 두 번째 반가사유상.",
        "credit": {
          "label": "국립중앙박물관 · 덕수3312",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      },
      {
        "afterParagraph": 4,
        "src": "/news/seoul-room-of-quiet-contemplation/1256-4.webp",
        "width": 900,
        "height": 1199,
        "alt": "의자 가장자리 아래로 겹겹이 늘어진 청동 옷주름",
        "caption": "아래로 내린 다리 옆으로 옷주름이 겹친다.",
        "credit": {
          "label": "국립중앙박물관 · 덕수3312",
          "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view&searchId=search"
        },
        "license": {
          "label": "공공누리 제1유형",
          "href": "https://www.kogl.or.kr/info/licenseType1.do"
        }
      }
    ]
  },
  "sectionHeadings": {
    "en": {
      "1": "01 / A sun inside a crescent",
      "3": "02 / Bronze that folds like cloth",
      "5": "03 / Evening hours in Yongsan"
    },
    "ko": {
      "1": "01 / 초승달에 얹은 해",
      "3": "02 / 천처럼 접힌 청동",
      "5": "03 / 용산에서 야간 관람하기"
    }
  },
  "productNote": "Permanent collection · 2F · Free admission · Visitor information checked December 27, 2026.",
  "coverLabel": "SEOUL / MUSEUM",
  "figures": [
    {
      "afterParagraph": 0,
      "src": "/news/seoul-room-of-quiet-contemplation/4358-1.webp",
      "width": 900,
      "height": 1199,
      "alt": "Seated bronze bodhisattva with a high crown and crossed drapery",
      "caption": "Ribbons cross below the raised hand.",
      "credit": {
        "label": "National Museum of Korea · 본관2789",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4358&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 1,
      "src": "/news/seoul-room-of-quiet-contemplation/4358-3.webp",
      "width": 900,
      "height": 1199,
      "alt": "Close view of the elaborate crown above the bowed head",
      "caption": "A sun and crescent give this crown its name, ilwolsik bogwan.",
      "credit": {
        "label": "National Museum of Korea · 본관2789",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4358&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 3,
      "src": "/news/seoul-room-of-quiet-contemplation/1256-1.webp",
      "width": 900,
      "height": 1199,
      "alt": "Gilt figure wearing a three-peaked crown, right ankle on left knee",
      "caption": "The second figure wears a low crown and a necklace.",
      "credit": {
        "label": "National Museum of Korea · 덕수3312",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    },
    {
      "afterParagraph": 4,
      "src": "/news/seoul-room-of-quiet-contemplation/1256-4.webp",
      "width": 900,
      "height": 1199,
      "alt": "Folds of a bronze skirt spilling over the edge of the seat",
      "caption": "The skirt folds over the seat beside the hanging leg.",
      "credit": {
        "label": "National Museum of Korea · 덕수3312",
        "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view&searchId=search"
      },
      "license": {
        "label": "KOGL Type 1",
        "href": "https://www.kogl.or.kr/info/licenseType1.do"
      }
    }
  ],
  "links": [
    {
      "label": "National Museum of Korea · Room of Quiet Contemplation",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0201070100.do?showHallId=631120&showroomCode=DM0075"
    },
    {
      "label": "Museum hours, admission and closures",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0101000000.do"
    }
  ],
  "sources": [
    {
      "label": "National Museum of Korea · 본관2789",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=4358&schM=view&searchId=search"
    },
    {
      "label": "National Museum of Korea · 덕수3312",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0502000000.do?relicId=1256&schM=view&searchId=search"
    },
    {
      "label": "National Museum of Korea · Room of Quiet Contemplation",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0201070100.do?showHallId=631120&showroomCode=DM0075"
    },
    {
      "label": "Museum hours, admission and closures",
      "href": "https://www.museum.go.kr/MUSEUM/contents/M0101000000.do"
    }
  ]
}
];

export const publishedNews = [...news].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
export const getNews = (id: string) => publishedNews.find(article => article.id === id);
