# KULT 현재 기준

2026-12-09 KST 기준. 이 기록은 서울 카페·공간 큐레이션 서비스 기준이다. 오래된 작업 기록이나 README의 기능 설명을 현재 운영 상태로 간주하지 않는다.

## 어느 버전을 봐야 하나

| 구분 | 링크 / 기준 | 확인한 범위 |
| --- | --- | --- |
| 운영 | [KULT](https://kult-eight-bice.vercel.app/) | 967145c. #13 쿠코와 #14 테스트 정리만 반영; 아래 다른 초안은 운영 미반영. |
| 공개 모바일 검토 | [연남동 · 친구와](https://kult-git-review-mobile-hong-7332.vercel.app/picks/yeonnam?purpose=friends), `review/mobile` | 마지막 확인에서 비로그인 브라우저로 열렸다. 최신 초안의 변경이 반영된 링크는 아니다. |
| 통합 개발 | `integration/kult-current` | 제품 개발 기준. 내부 보호 프리뷰와 공개 검토 링크를 구분한다. 새 작업은 어느 기준 커밋을 썼는지 먼저 기록한다. |
| 최신 검토 초안 | [#5 추천·상세](https://github.com/hoooong28-cyber/kult/pull/5) → [#6 저장·공유·지도](https://github.com/hoooong28-cyber/kult/pull/6) → [#7 이미지 실패 대응](https://github.com/hoooong28-cyber/kult/pull/7) → [#9 마이 아카이브 안내](https://github.com/hoooong28-cyber/kult/pull/9) → [#10 추천 링크 공유](https://github.com/hoooong28-cyber/kult/pull/10) → [#11 쿠코 지도 핀](https://github.com/hoooong28-cyber/kult/pull/11) → [#12 쿠코 직링크·영업시간](https://github.com/hoooong28-cyber/kult/pull/12) | 순서대로 쌓인 초안. #7 로컬 빌드와 자동 테스트 99개 통과(기존 1개 건너뜀), 모바일 크기 브라우저에서 이미지 실패 확인. Vercel 빌드 통과는 운영 반영이나 운영에서의 동작 확인이 아니다. |

- **[#9 마이 아카이브](https://github.com/hoooong28-cyber/kult/pull/9) (`c67033a`) 검토 결과:** 계정 저장과 브라우저 저장 안내를 구분하고, 장소 정보 요청 지연·실패가 저장 0건으로 보이지 않도록 했다. 390px 로컬 화면에서 지연→503→재시도 후 기존 저장이 다시 나타나며 저장 데이터를 쓰지 않는 것을 확인했다. 로컬 빌드 및 자동 테스트 99개 통과(기존 1개 건너뜀). 실제 계정 재로그인 후 저장 유지와 타 계정 비노출은 확인 전이며 운영에는 반영되지 않았다.

- **[#10 추천 링크 공유](https://github.com/hoooong28-cyber/kult/pull/10) (`22cf5d9`):** 로컬 390px에서 공유·복사 모두 운영과 검토 주소를 구분하고 동네·목적을 유지함을 확인했다. 실제 공개 검토판의 연남동·친구 링크는 로그인 없이 열리지만 이전 문구를 표시한다. 현재 운영은 그 경로에서 404로, 새 추천 경로 운영 반영과 수신자 확인이 남았다.

- **[#11 쿠코 지도 핀](https://github.com/hoooong28-cyber/kult/pull/11) (`abc2a68`):** 상세 지도 핀을 매장 등록 주소의 건물 좌표로 수정했다. 로컬 390px에서 모의 지도 호출, 기존 실사진·메뉴·이름/주소 검색과 하우스키루의 장소 ID 링크를 확인했다. 로컬 빌드·자동 테스트 100개 통과(기존 1개 건너뜀). 실제 네이버 앱·운영에서의 동작 확인은 남았다.

- **[#12 쿠코 직링크·영업시간](https://github.com/hoooong28-cyber/kult/pull/12) (`a7d5412`):** [네이버 상세](https://naver.me/FxFtDdfC)와 [토스플레이스](https://place.tossplace.com/seoul/seongsu-station/%EC%BF%A0%EC%BD%94/)에서 장소와 매일 11:00–21:00을 확인했다. 추천·상세에서 정확한 지점으로 연결하며 실사진·메뉴 3개, 주소·저장 ID는 유지했다. 로컬 생산 빌드와 자동 테스트 100개 통과(1 skip). 390px/1366px에서 홈→목적→동네→추천→상세→모의 계정 저장·새로고침·아카이브→연남동 공유를 확인했다. [Vercel 해당 커밋 빌드](https://vercel.com/hong-7332/kult/4L4iyKf9LVtZgxZpzuRd4aVq9QCJ) 통과. 보호 프리뷰는 비로그인 접근이 제한된다. 계정 실저장·교차계정·실제 앱 연결·운영 반영은 미확인.

- **[최신 main 기준 부분 후보 #13](https://github.com/hoooong28-cyber/kult/pull/13) (`264c7ba`):** #11/#12에서 검증한 쿠코 건물 핀·지도 직링크·영업시간만 `f420d63`에 옮겼다. 390px에서 main과 후보의 이전 형식 모의 저장 목록이 패널·아카이브 모두에 표시되고 새로고침 후 내용이 그대로였다. 프로필 전에는 호출 0회, 모의 프로필 후에는 요청·미리보기 1회로 동일했다. 양쪽 빌드 및 후보 자동 테스트 17개 통과. 390/1366px에서 상세 시간·직링크와 기존 주소를 확인했다. 기존 운영과 공개 검토판은 그대로. 연남동 추천 경로는 이 부분 후보에 포함되지 않는다.

### 다음 주 출시 전 검증 순서

1. 최신 `main`에서 격리된 후보를 준비해 검증된 변경만 하나씩 통합 검토한다. 운영·공개 검토판을 바꾸지 않고, 기존 `/api/import/naver`의 `icn1` 및 `Server-Timing`뿐 아니라 가져오기 버튼의 브라우저 프로필 조건, 기존 v1 목록 읽기와 아카이브 표시를 보존한다. #12 스택을 그대로 승격하지 않는다. 다음 후보에서 추천·공유 경로를 통합한다면 390px 모의 v1 목록 표시·새로고침 검증도 다시 돌린다.
2. 승인된 분리 테스트 계정이 있을 때만 재로그인 후 저장 유지와 교차 계정 비노출을 확인한다. 없으면 모의 테스트와 분리해서 출시 미검증으로 남긴다.
3. 수신자 검증에서 연남동·친구 목적, 의도한 최신 문구, 하우스키루 주소와 정확한 지도 링크를 확인한다. 12/8 비로그인 검토판은 HTTP 200·이전 문구, 운영 동일 경로는 404였다. 별도 네이버 전체 목록 가져오기 장애는 이 스택에서 수정하지 않았다.

## 유지할 결정과 완료 기준

- **이미지:** KULT 일러스트는 브랜드 자산이다. 홈과 동네 큐레이션에 활용하고, 장소 상세의 실제 사진·메뉴와 구분한다. 사진이 없다는 이유만으로 장소를 숨기지 않는다.
- **계정 저장:** 로컬 모의 테스트와 실제 호스팅 검증을 구분한다. 승인된 테스트 계정으로 재로그인 후 저장 유지와 다른 계정 비노출까지 확인해야 완료다.
- **추천 링크 공유:** 운영에서는 승인된 운영 주소, 보호 프리뷰에서는 승인된 공개 검토 주소를 만든다. 수신자가 로그인 없이 같은 동네·목적과 의도한 버전을 보는지 출시 전에 확인한다.
- **외부 지도:** 모바일 크기 브라우저 테스트와 실제 스마트폰의 네이버 지도 앱 연결을 구분한다.
- **네이버 공유 목록:** 일일 개선과 별도 이슈. 병렬 페이지 처리나 모의 테스트 통과만으로 복구 완료가 아니다. 실제 다중 페이지 공유 링크에서 86개가 중복·누락 없이 미리보기에 표시되고 저장 후 새로고침에도 유지되는지 확인해야 한다. 아직 확인되지 않았다.

## 빌드할 때 같이 갱신

1. 시작 전에 기준 브랜치·커밋, 변경 이유, 성공 조건을 PR에 적는다.
2. PR에는 로컬 테스트, Vercel 빌드, 실제 화면 확인을 구분해 남긴다. 확인한 주소·환경·결과와 확인하지 못한 항목을 함께 적는다.
3. 검토 단계 결과는 **검토**에만 반영한다. 승인된 운영 배포 후 해당 주소에서 직접 확인한 동작만 **운영**에 반영한다. 확인 날짜와 PR 또는 커밋을 남기고, 지난 내용은 Git 이력으로 찾는다.
4. 승인 없이 운영 배포·보호 설정·실제 데이터·비용을 변경하지 않는다. 이 문서에 비밀값이나 개인 저장 목록을 넣지 않는다.

## 12/9 17:16 KST 운영 공유판

- [KULT 운영 공개 주소](https://kult-eight-bice.vercel.app/)에 `2b8b588cf4ed6ecfae3504d9845565a281b83260`를 반영했다. #13 쿠코 장소 ID·영업시간·핀과 #14 테스트 장소·샘플 글·운영진 테스트 진입 정리만 포함한다. 운영 공개 주소에서 로그인 없이 홈·둘러보기·쿠코 상세 200, 테스트 장소 직접 URL 404, 카탈로그 18곳·테스트 0곳, 쿠코 지도 ID 확인. 사용자에게 공유 링크 전달 완료.
- #15 실제 회원 인증은 보호 검토 후보로 남긴다. 네이버 자동 가져오기는 이전 운영 테스트에서 502였으며 이번 출시로 해결됐다고 보지 않는다. 기존 저장과 Vercel 보호 설정은 변경하지 않았다. 새 추천·공유 흐름은 이번 운영 배포에 포함하지 않았다.

## 12/9 운영 Gazette 발견 목록

- 운영 main `be439eb6142178e7261421cffbeadba35a92199c`에서 홈 Seoul City Gazette & Cartography 안에 [New Seoul Finds](https://kult-eight-bice.vercel.app/#gazette-discoveries) 15곳을 별도 방문 미확인 디렉터리로 표시한다. 기존 큐레이션 카드, 지도 핀 수, 데이터·저장 로직은 변경하지 않았다. 390/1366px 로컬 검증에서 15개 고유 링크·앵커 스크롤·상세·기존 3핀 확인, 빌드와 테스트 17개 통과. 운영 카탈로그 15개 고유 발견 장소와 해당 홈 번들을 확인했다.

## 12/9 운영 지도 및 저장 페이지 개인정보

- 운영 main `967145cca3545943eed1445f6ab2d59afce30b74`은 [Gazette 지도](https://kult-eight-bice.vercel.app/#map-explore)에 주소 확인된 발견 장소 15곳을 추가한다. 운영 브라우저에서 총 18개와 스카프 핀 상세 링크 확인. 방문 미확인 상태 유지. [핀 출처](https://github.com/hoooong28-cyber/kult/blob/main/docs/DISCOVERY_PIN_SOURCES.md).
- 직전 `367a240c68d586be9c460d50adf714f23d5dbd48`에서 브라우저 프로필의 이름·아바타·소개·수식어를 운영 저장 화면에서 렌더링하지 않는다. 합성 프로필 유무와 기존 저장의 새로고침 유지 검증, 운영 번들 및 게스트 화면 확인. 저장 바이트를 이동·삭제하지 않았고 실제 회원 인증·네이버 자동 가져오기는 범위 밖이다.

### 2026-12-09: Gazette visitor safeguards, draft only

- [Draft #16](https://github.com/hoooong28-cyber/kult/pull/16), `451f7171933aaad24f0638292a193809ef5d458b`, based on public `967145c`. Production bundles still showed a legacy password field and a false sync claim. This is not evidence of credential leakage. The draft replaces those with explicitly browser-only saving without credentials; existing saves and profiles remain byte-for-byte intact. This is not member authentication and does not unblock NAVER transport.
- Seongsu chip now matches Scarf’s neighborhood without matching all of Seongdong-gu or conflating Seoul Forest; its visit status is unchanged. Build, 18 tests, and isolated 390px/1366px Chromium passed. Map SDK mocked: 18 → Seongsu 3 → Scarf detail → 18. No production or review alias change. Public signup flow remains pending release. Treat review navigation lag as a separate measured performance task.

### 2026-12-09: live Gazette neighborhood list and review navigation

- Production main `f075554119a27b8457a73cae8646069356964cc0` replaces the separate discovery banner/box with regular homepage Gazette cards grouped by bilingual area IDs. 18 cards include all 15 discoveries, labeled not visited with source (no implied curator), and 18 map pins. Live anonymous Chrome verified no old copy, Seongsu has three incl. Scarf, map 18; 390/1366 local and 18 tests passed. No profile, NAVER transport, discovery records, or site settings changed. Draft #16 credential removal still separate; it overlaps the area change and must be reconciled rather than merged wholesale.
- Mobile review branch `9c0615889fa37c87c3c96aad2afd3a4adf9201c1` adds fifteen static results variants and uses them from the area selectors; legacy query share URLs keep their original content. Build and 12 targeted tests, no-JS parity/404 and five runs per arm at 390px. Under a simulated 500ms RSC request delay the Friends → Yeonnam median was 806ms baseline vs 62ms candidate; no simulated delay 70ms vs 63ms. Removing prefetch made the warm path worse and was discarded; final kept normal prefetch. This is not a production Gazette change or a real-network guarantee.

### 2026-12-09 follow-up: compact Gazette and dependable review selection

- Production main `295b1e5ffc5d1d359c6ad95747054e8034c29873` changes All Quarters from eighteen fully expanded cards to a compact two-column index of sixteen areas with counts; selected area or search shows the corresponding cards. Local 320/390/1366: zero cards before selection, Seongsu three, Scarf search one, expanded map eighteen. Existing catalog, verified/visit state and NAVER integration untouched.
- Review `e1a0e78892ec0b01da7683dba2f1c0a93be859b0`: purpose and neighborhood controls on the entry screen now open regular HTML documents without needing client hydration/router responses. Purpose state is rendered on the server; prebuilt results and older shared query URLs are retained. Local 390/1366 with RSC blocked and without JS, plus Back and duplicate-purpose validation, passed. Controlled six-second router-response hold on previous review head `9c06158` left the visitor on the old screen without feedback during the first 1.2s; new build showed results in that same window. This demonstrates the removed failure mode, not verified root cause on the user's own Windows session. No detail-card image or NAVER changes published in this pass.

### 2026-12-09 follow-up: prebuilt purpose entry screens

- Mobile review only, `60c8b8ed692ffec40ce834d9454c6c209d6a222c`. In cloud Chrome the prior public Date link and Date → Yeonnam both completed. Hosted headers showed the exact `/?purpose=date` and Friends selectors were uncached origin responses, while the results were prerendered. The actual delay on the user’s Windows browser was not captured.
- Valid single-purpose queries now internally map to one of three prerendered neighborhood selectors without changing existing shared URLs. Unknown and duplicate values still show the default purpose step. Build, 12 tests, and isolated 390px/1366px browser parity, legacy URLs, Date → Yeonnam three cards and back navigation verified. No change to production, catalog, or accounts.
