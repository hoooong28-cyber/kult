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
  korean: { title: string; paragraphs: string[] };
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
  "id": "hbo-harry-potter-korea",
  "category": "Screen & City",
  "publishedAt": "2026-12-21",
  "title": "HBO’s Harry Potter Premieres December 25",
  "deck": "Harry Potter collaborations in Korea, from Musinsa Standard to Osulloc, plus exhibitions and pop-ups in Seoul, Jeju and Busan.",
  "paragraphs": [
    "If there’s a commotion in a Hogwarts corridor this time, it might be Peeves. Left out of the films, the mischievous poltergeist appears on HBO’s cast list, played by Peter Serafinowicz. With eight episodes devoted to the first book, there’s time for a detour on the way to class.",
    "In Korea, the first two episodes arrive together on Coupang Play on December 25 at 5 p.m. KST. The exhibition, forest experience and collections below have their own dates and are separate from the series.",
    "The exhibition opened December 17 at The Seouliteum, on G (B2) of Galleria Foret, about two minutes from Seoul Forest Station Exit 4. It runs through June 20, 2027, daily 10 a.m.–7 p.m. (last admission 6 p.m.). Pick up reserved tickets at the venue and allow for a wait: entry is capped by the hour. NOL lists a ₩35,000 Premium Random Keyring option; that is not a general starting price.",
    "On Jeju, the Forbidden Forest experience opened December 17 at Lunafall in Seogwipo. It’s an outdoor night walk inspired by the films, not another branch of the Seoul exhibition. In Busan, the Mahou Dokoro pop-up runs through January 7, 2027 at Fandom Space, B1 of Lotte Department Store’s Busan Main Branch. Same-day queue registration may close early.",
    "The Ravenclaw hoodie is a deep Wisdom Blue with the house crest tucked beside the zipper. Slytherin green appears on a badge you can move from jacket to jacket. The December 17 drop listed the zip-up at ₩79,900 and the badge at ₩12,900; see the Korean product pages for current availability.",
    "Open Osulloc’s Hogwarts Castle Collection and a map unfolds. Nine compartments hold six tea blends (36 bags), including Harry’s fig-and-chocolate black tea, alongside matcha and hojicha biscuits and a Sorting Hat keyring. The separate 30-bag Hogwarts Tea Variation is for anyone who wants just the tea. Neither is the pink Birthday Tea Box on Kakao Gift, which takes its cue from Hagrid’s cake."
  ],
  "sectionHeadings": {
    "en": {
      "1": "Coupang Play: Two episodes on Christmas Day",
      "2": "Seongsu: The Hogwarts exhibition next to Seoul Forest",
      "3": "Jeju and Busan: A night walk and a pop-up",
      "4": "Musinsa Standard × Harry Potter: Ravenclaw and Slytherin",
      "5": "Osulloc × Harry Potter: A map that opens into tea"
    },
    "ko": {
      "1": "쿠팡플레이: 크리스마스에 1·2화 동시 공개",
      "2": "성수: 서울숲 옆 호그와트 특별전",
      "3": "제주와 부산: 밤에 걷는 숲과 마호도코로 팝업",
      "4": "무신사 스탠다드 × 해리포터: 래번클로 집업과 슬리데린 배지",
      "5": "오설록 × 해리포터: 지도를 펼치면 나오는 차"
    }
  },
  "korean": {
    "title": "HBO 해리포터 드라마, 12월 25일 공개",
    "paragraphs": [
      "호그와트 복도에서 누군가 소란을 피운다면, 이번엔 피브스일지도 모른다. 영화에는 나오지 않았던 장난꾸러기 폴터가이스트를 피터 세러피너위치가 연기한다. 첫 소설 한 권을 여덟 편으로 풀어낸다니, 교실로 가는 길에도 제법 오래 머물 수 있겠다.",
      "한국에서는 12월 25일 오후 5시 쿠팡플레이에서 1·2화가 동시에 공개된다. 아래 전시와 체험, 상품은 드라마와 별개로 각자의 일정에 맞춰 운영된다.",
      "12월 17일 문을 연 특별전은 서울숲역 4번 출구에서 걸어서 약 2분, 갤러리아포레 G층(지하 2층) 더서울라이티움에서 2027년 6월 20일까지 열린다. 매일 오전 10시~오후 7시, 입장 마감은 오후 6시다. 티켓은 현장에서 수령하며, 시간당 입장 인원이 제한돼 예매해도 기다릴 수 있다. NOL의 35,000원은 ‘프리미엄 랜덤 키링’ 옵션 가격이다.",
      "제주 서귀포 루나폴의 ‘금지된 숲 체험’은 12월 17일 시작됐다. 성수 전시와 달리 영화에서 영감을 받은 숲길을 밤에 걷는 야외 체험이다. 부산 마호도코로 팝업은 롯데백화점 부산본점 지하 1층 팬덤스페이스에서 2027년 1월 7일까지 열린다. 현장 대기 등록은 일찍 마감될 수 있다.",
      "래번클로의 짙은 파란색 후드 집업은 지퍼 옆 왼쪽 가슴에 기숙사 문장을 작게 달았다. 슬리데린 배지라면 아침마다 다른 옷에 옮겨 달 수 있다. 12월 17일 발매 기준 집업 79,900원, 배지 12,900원으로 표시됐고, 현재 재고는 상품 페이지에서 확인할 수 있다.",
      "호그와트 성 어드벤처 컬렉션은 상자를 열면 지도가 펼쳐지고 아홉 칸이 드러난다. 해리의 무화과·초콜릿 홍차를 비롯한 차 6종(36입), 말차·호지차 비스킷, 소팅햇 키링이 들어 있다. 차만 원한다면 별도 구성인 호그와트 티 베리에이션 30이 있다. 둘 다 해그리드의 케이크를 닮은 카카오 선물하기 분홍색 버스데이 티 박스와는 다른 상품이다."
    ]
  },
  "productNote": "The Korean stream, venue tickets and product listings are separate. Confirm stock, ticket conditions and delivery directly before buying; international checkout and arrival by Christmas are not verified.",
  "links": [
    {
      "label": "Watch the official Korean trailer",
      "href": "https://www.youtube.com/watch?v=9lu3luUnlIg"
    },
    {
      "label": "Seongsu exhibition · NOL tickets",
      "href": "https://nol.yanolja.com/ticket/products/26017764"
    },
    {
      "label": "Jeju Forbidden Forest · Fever",
      "href": "https://feverup.com/m/771082/en"
    },
    {
      "label": "Busan Mahou Dokoro · event details",
      "href": "https://www.popcondplay.com/ip/news/view/731"
    },
    {
      "label": "Ravenclaw zip-up · MUSINSA official gallery",
      "href": "https://www.musinsa.com/products/7668136"
    },
    {
      "label": "Slytherin badge · MUSINSA official gallery",
      "href": "https://www.musinsa.com/products/7740232"
    },
    {
      "label": "Hogwarts Castle Collection · Osulloc official gallery",
      "href": "https://www.osulloc.com/kr/ko/shop/item/teashop/22292"
    },
    {
      "label": "Hogwarts Tea Variation 30 · Osulloc",
      "href": "https://www.osulloc.com/kr/ko/shop/item/teashop/22303"
    }
  ],
  "sources": [
    {
      "label": "HBO · global premiere and episode count",
      "href": "https://press.wbd.com/us/media-release/hbo-original-series-harry-potter-and-philosophers-stone-debut-around-world-christmas"
    },
    {
      "label": "HBO · trailer and cast",
      "href": "https://press.wbd.com/us/media-release/hbo-unveils-official-trailer-harry-potter-and-philosophers-stone"
    },
    {
      "label": "The Seouliteum · exhibition and hours",
      "href": "https://www.seouliteum.com/136"
    },
    {
      "label": "Amorepacific · official Osulloc campaign",
      "href": "https://www.apgroup.com/int/ko/news/2026-12-01-2.html"
    },
    {
      "label": "Coupang Play · Korean trailer and local release",
      "href": "https://www.youtube.com/watch?v=9lu3luUnlIg"
    }
  ]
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
}
];

export const publishedNews = [...news].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
export const getNews = (id: string) => publishedNews.find(article => article.id === id);
