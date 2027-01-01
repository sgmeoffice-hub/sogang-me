# HANDOFF — 세션 간 인수인계

마지막 갱신: 2027-01-01

## 월별 사용량 기록 (매달 1일 오전 정기 점검, `/v2/usage` 달력 월 합계 — CPU는 GBh×3.2~3.72분 추정)
- **2026-10**: 요청 247.5만(최고 10/9 26.7만 — 봇 차단 전 수집 폭주, 10/12~13 차단 후 급감)·함수 호출 70.0만·GBh 90.3 → CPU 4.8~5.6h·전송 22.2GB·함수 오류 31건. 마지막 10일 평균 하루 요청 2.39만·GBh 2.35 → 30일 환산 요청 72만·CPU 3.8~4.4h(Hobby 4h 한도에 빠듯). 플랜: 10/15 Pro→Hobby, 10/30 Hobby→Pro($22, 기간 10/30~11/29). Pro 실측(vercel usage)은 집계 지연으로 10/30 하루분만(Fluid Active CPU 0.15h).
- **2026-11**: 요청 163.3만·함수 호출 44.1만·GBh 87.5·전송 17.6GB·함수 오류 4건.
  - 요청이 가장 많은 날은 11/26 18.7만이었다. 11/22~29 미국 프록시 스크레이퍼가 114.4만을 차지했고, 11/29 11:00 UTC부터 방화벽으로 차단했다.
  - CPU는 GBh 기준 추정이 4.7~5.4h였고, Pro 실측(11/1~29 PDT)은 3.42h로 GBh당 약 2.4분이었다.
  - 스크레이퍼가 오기 전 11/1~21의 하루 평균 요청은 2.21만이다. 30일로 환산하면 66만이다. 차단 뒤인 11/30은 요청 2.42만·호출 3.5천이었다.
  - 플랜: Pro를 유지했다. 11/30에 갱신했고 기간은 11/30~12/30이다. 11월 Pro 사용량 요금은 $3.76이다(라이선스 별도).
- **2026-12**: 요청 99.6만·함수 호출 16.7만·GBh 56.6·전송 11.0GB·함수 오류 2건.
  - 요청이 가장 많은 날은 12/1 13.2만이었다. 옛 주소를 노린 봇넷이었고 8.6만 건을 챌린지로 막았다. 요청 수에는 방화벽이 막은 것도 들어 있다(11/30~12/30에 약 39만 건).
  - CPU는 Pro 실측(11/30~12/30)이 2.01h로 GBh당 약 2.2분이었다. 위 제목의 3.2~3.72분 추정은 실제보다 높게 나온다.
  - 마지막 7일(12/25~31) 하루 평균 요청은 2.53만이다. 30일로 환산하면 76만이다.
  - 플랜: 12/30 17:00 KST에 Pro가 갱신된 뒤($22) 같은 날 밤 Hobby로 내렸다. 환불 메일은 1/1 오전까지 오지 않았다.

## 2026-12-30 23:4x KST — Hobby(무료)로 전환, 구글 클라우드 위장 봇 차단 적용
- 책임자가 대시보드에서 Hobby로 내렸다. 전환 직후 확인: plan=hobby, softBlock·blocked 없음, limited=false, 커스텀 규칙 2개와 cron 2개(백업·번역) 유지, 주요 페이지와 네이버·Bing·OAI-SearchBot·카카오톡 UA 200, 미국 Chrome/142 스크레이퍼 403, 진짜 googlebot은 12시간 172건 모두 allow.
- 전환 시점 30일 실측(Hobby 한도 대비): CPU 2.01h(50%), 호출 16.3만(16%), ISR 쓰기 8.7만(44%), Origin 4.98GB(50%), 원시 요청 96.6만(97%). 방화벽이 막은 요청(deny 18.4만·challenge 20.4만)을 빼면 약 58만(58%).
  - 근거: Vercel WAF usage-and-pricing 문서 "WAF deny, challenge, or rate-limit mitigated traffic does not incur CDN Requests".
  - Pro 기간 사용량도 Hobby의 30일 집계에 들어가므로 한도 경고 메일이 올 수 있다(10/16 전례).
- 환불: 문서에는 규정이 없다. 10/15에는 갱신 당일 내려 $22 중 $21.29를 돌려받았다. 이번 환불 메일은 아직 확인 전이다.
- 방화벽(책임자 승인 "차단 규칙 적용해", digest 089441ff30fb29a4): rule_azure_e2uZcH에 `ja4 t13d131300_f57a46bbacb6_80e41726e5f1 AND AS15169`, `ja4 t13d131400_f57a46bbacb6_18fbc0567d67 AND AS15169` 두 그룹을 추가했다(총 16그룹).
  - 12/15~16에 구글 클라우드 서버가 Chrome/131로 위장해 하루 약 1.5만~2만 건을 긁었다. 검증 봇 중 이 지문을 쓰는 것은 없었다.
  - 이 컨테이너에서는 같은 조건을 흉내 낼 수 없어 실제 차단은 봇이 다시 올 때 확인한다.
- 예약: 1/28 Hobby 재판단(trig_019LWTKJxLG4xAwAQJoUx4Hw)은 필요 없어져 껐다. 정기 점검(trig_01JdZ3gbi7q3vEgarmoMjZPF)은 Hobby 기준으로 바꿨다(80% [주의], 95% [긴급]).
- 코드 배포는 주 1회 이하로 묶는다(1회에 ISR 쓰기 약 1.5만~2만).
- **Hobby에서는 방화벽 기록을 최근 24시간만 조회할 수 있다.** `vercel firewall traffic list --since`를 그보다 길게 주면 "Observability Plus is required" 오류가 난다. `vercel usage`도 0으로 나온다.
  - 그래서 정기 점검은 막은 것까지 포함한 `/v2/usage` 요청 수를 안전한 상한으로 본다. 봇 원인 조사는 24시간 안에 해야 한다.

## 2026-12-30 — Pro 자동 갱신됨 (기간 12/30~1/30 08:00 UTC)
- 12/29 판정은 "내려도 됨"이었지만 책임자가 하향하지 않아 12/30 17:00 KST에 Pro가 한 달 자동 갱신됐다(약 $22). 갱신 직후 30일 원시 요청은 96.6만, CPU는 추정 2.9~3.4h였다.
- 다음 판단은 1/28 09:50 KST 예약 작업(trig_019LWTKJxLG4xAwAQJoUx4Hw)이 한다. 판정 기준에 "WAF 면제 제외"와 "원시 요청 100% 미만"을 함께 넣었다.
- 정기 점검 프롬프트(trig_01JdZ3gbi7q3vEgarmoMjZPF)의 현황 줄도 함께 갱신했다. Pro 기간, 구글 클라우드 봇 규칙이 승인 대기 중이라는 점, Hobby로 내린 뒤의 하루 안전선을 넣었다.

## 판정 (2026-12-29 09:50 KST, 예약 작업 trig_019LWTKJxLG4xAwAQJoUx4Hw) — Pro 갱신(12/30 17:00 KST) 전 Hobby 하향: **내려도 됨, 단 12/30 오전~16:00 KST 사이에**
- 최근 30일 Pro 실측(`vercel usage`, 11/29~12/28)과 Hobby 한도 대비:
  - Fluid Active CPU 2.01h, 한도 4h의 50%
  - 함수 호출 16.8만, 1M의 17%
  - ISR 쓰기 8.6만, 200K의 43% (12/12·12/14 배포일에 1.5만~2만)
  - Fast Origin 4.8GB, 10GB의 48%
  - Provisioned Memory 52GB-h, 360의 14%
- 요청(`/v2/usage` hit+miss)은 **104.6만, 105%**다.
  - 이 값에는 방화벽이 막거나 챌린지한 요청이 들어 있다. 같은 기간 방화벽 집계는 deny 18.8만, challenge 22.2만(실패 0.2만)이었다.
  - Vercel 공식 문서(AWS 이전 가이드·변경 공지)는 WAF가 deny·challenge·rate-limit한 요청을 CDN Requests에서 면제한다(챌린지를 통과한 요청은 과금).
  - 면제를 빼면 약 63만, 63%다.
- 평상 수준(최근 7일 평균×30):
  - 요청: 원시 68.9만(69%), 면제분을 빼면 약 40만
  - CPU 1.5h(38%), ISR 쓰기 4.2만(21%), Origin 3.9GB(39%), 호출 10.6만(11%)
- 원시 요청 기준으로도 이렇게 내려간다(이후 하루 2.3만 가정):
  - 12/30 창 94.7만
  - 12/31 83.8만 (12/01 봇넷 13.2만이 빠짐)
  - 1/5부터 80% 아래
  - 그래서 하향은 11/29 스크레이퍼 몫(11.9만)이 빠진 **12/30 오전**에 하는 것이 이중으로 안전하다. 오늘 바로 내리면 원시 기준 105%다.
- 차단 효과: 미국 Chrome/142 스크레이퍼는 아직 하루 약 7,300건을 보내지만 24시간 allow 0, 전부 deny다.
  - 구글 클라우드 위장 봇(12/15~16, JA4 t13d1313/1314) 차단 규칙은 staging만 된 상태로 책임자 승인을 기다린다. 12/17 이후 거의 오지 않는다.
- 하향 뒤 주의:
  - 배포는 주 1회 이하. 배포 1회에 ISR 쓰기 1.5만~2만이 든다.
  - 하루 2회 점검은 계속한다. 새 스크레이퍼가 오면 Hobby는 요금 없이 '일시정지'되므로 방화벽 차단이 늦어지면 안 된다.
  - 문제가 생기면 언제든 Pro로 다시 올릴 수 있다.

## 2026-12-14 — 홈 팝업 공지 기능 (관리자 '팝업' 메뉴)
- 요청: 행정실(박현주 선생님)이 기말고사 부정행위 공지를 팝업으로 띄우려 했으나, 배너 메뉴로 만든 카드는 눈에 띄지 않는 위치에 나왔다. 책임자 지시: "다시 보지 않기", 게시 기간, 그림 또는 글로 내용을 채우는 기능.
- 관리자: `/adm/popups`(메뉴 '팝업'). 화면 `app/admin/popups/page.tsx`, 편집 폼과 실시간 미리보기(국문·영문) `components/admin/PopupEditor.tsx`, 저장 `savePopup`·`deletePopup`(`app/admin/actions.ts`).
- 저장: `site_settings` key `popups` 한 행(`value.items` 배열)이라 SQL·스키마 변경이 없다. 이 키는 RLS상 관리자만 읽으므로 홈은 서버에서 서비스 키로 읽는다(`lib/data.ts` `getPopups`).
  - 이때 vault의 `serviceClient`(no-store fetch)는 쓰지 않는다. no-store가 섞이면 홈이 동적 렌더링으로 바뀌어 무료 한도를 쓴다.
  - 서비스 키가 없는 미리보기 배포에서는 팝업 없이 렌더한다. 백업에는 site_settings째 포함된다.
- 표시: 홈(`/ko`, `/en`)에만 뜬다(`components/PopupLayer.tsx`, 카드 `components/PopupCard.tsx`). 여러 개면 순서대로 하나씩 뜨고, Esc·바깥 클릭·닫기로 닫는다.
  - 홈이 1시간 ISR이라 기간(한국 시간 시작일 0시~종료일 23:59)은 방문자 브라우저에서 판단한다. 서버는 꺼진 것과 끝난 것만 뺀다. 저장하면 `refreshHome()`이 바로 반영한다.
  - "다시 보지 않기": localStorage `sgme-popup-hide:<id>`에 `updated_at`을 기억한다. 글·그림·링크를 고칠 때만 `updated_at`이 바뀌어 다시 뜬다. 기간·켜기·순서만 바꾸면 그대로다.
  - 영문 사이트는 영문 제목이나 내용이 있을 때만 띄운다. 그림만 있는 팝업은 두 언어 모두 띄운다.
- 글 자동 꾸밈(`PopupBody`): 빈 줄은 문단, `- `줄은 점 목록, `1.`줄은 번호 목록, `※`줄은 회색 참고, `**굵게**`, 주소는 링크가 된다. HTML은 받지 않는다(붙여 넣은 서식이 모양을 깨지 않게).
  - 리치 에디터 대신 이 방식을 고른 이유: 팝업은 2~5줄 요약에 '자세히 보기' 버튼(공지 게시글 링크)을 다는 용도라서다. 포스터는 그림만 올리면 된다.
- 그림 파일: 바꾸거나 삭제하면 다른 곳이 쓰지 않는 경우에만 지운다. `lib/media.ts` `usedElsewhere`에 popups 검사를 추가했다.
- 첫 팝업(책임자 지시로 Claude가 서비스 키로 직접 등록, 12/14 19:27 KST): "학기말고사 부정행위 예방 및 유의사항", 국·영문, 게시 12/14~12/21, 버튼 링크 `/board/notice/2435`.
  - 기간은 서강대 학사일정의 학기말시험 12/15(화)~12/21(월) 기준이다. 공지 글 2435는 행정실이 이미 올려 두었다.
  - 버튼 링크에 언어를 붙이지 않으면 미들웨어가 방문자 언어(쿠키·브라우저)로 보낸다. 관리자 안내에서는 공지 주소를 그대로 붙여도 된다고 했다.
- 공지 2435 정리(책임자 승인 "네", 12/14 19:39 KST, 서비스 키로 직접 수정).
  - 작성일을 2026-12-15 00:24 KST에서 12-14 15:57 KST로 바꿨다. 본문이 "내일(12월 15일)부터"인데 목록에 12.15로 보였기 때문이다.
  - 영문 제목·본문·요약을 기계 번역("hello. I am…")에서 사람이 다듬은 번역으로 바꾸고, `en_verified`를 넣어 일괄 재번역(translate-all force)에서 빠지게 했다.
  - 고치기 전 값은 이 세션 스크래치에만 남아 있다.
- **DB를 REST로 직접 고친 뒤 해당 페이지만 캐시를 비우는 방법**(사이트 전체 비우기 /api/admin/revalidate보다 훨씬 싸다):
  - 명령: `vercel cache invalidate --project sogang-me --scope sg-office --tag "posts,_N_T_/ko/board/notice/<id>,_N_T_/en/board/notice/<id>,_N_T_/ko,_N_T_/en"`
  - 이웃 글의 상세 페이지와 `_N_T_/sitemap.xml`은 필요할 때 추가한다. 태그는 Next 경로 태그(`_N_T_` + 경로)와 조회 캐시 태그(`posts`·`faculty`·`site`)다.
  - 12/14에 써서 국·영 상세, 목록, 이웃 글, 홈이 수십 초 안에 갱신되는 것을 확인했다.
- 검증: tsc 통과, 임시 페이지로 390·1280px 스크린샷(국문·영문·그림 팝업·다시 보지 않기 후 새로고침), 미리보기 배포 READY, 운영 배포 후 홈 200을 확인했다.

## 2026-12-12 — 링크 공유 대표 이미지(og:image) 추가
- 책임자 지적: 카카오톡에 주소를 붙이면 미리보기 그림이 BK21 FOUR 로고로 떴다. 원인은 og:image가 없어 카카오톡이 본문에서 아무 그림이나 고른 것이다.
- 조치: `public/images/og/og-default.jpg`(1200×630, 45KB)를 만들었다. 카디널(#af272f→#8b1e24) 바탕에 공식 시그니처(white), "기계공학과 / Department of Mechanical Engineering / me.sogang.ac.kr"을 Pretendard로 넣었다.
  - `lib/seo.ts`의 `OG_IMAGE`를 pageMeta와 `[locale]/layout`의 openGraph.images·twitter(summary_large_image)에 넣었다.
- 카카오톡은 미리보기를 캐시한다. 바로 바꾸려면 카카오 개발자 사이트의 "공유 디버거"에서 주소의 캐시를 초기화해야 한다(책임자 계정 필요).
- 빌드 검증: 컨테이너에는 운영 환경변수가 없어 `npm run build`는 정적 생성 단계(DB 조회)에서 멈춘다(컴파일·tsc는 통과). 그래서 작업 브랜치 미리보기 배포 READY를 확인한 뒤 main에 반영했다.

## 판정 (2026-11-25 09:51 KST, 예약 작업 trig_019LWTKJxLG4xAwAQJoUx4Hw) — 11/30 Pro 갱신: **Pro 유지 권장**
- **배경 — 미국 주거용 프록시 스크레이퍼(11/22 ~05:00 UTC~)**: 미국 통신사 IP, JA4 `t13d1516h2_8daaf6152771_d8a2da3f94cd`, UA `Windows … Chrome/142.0.0.0`(헤드리스). 옛 /v2/bbs 주소·download.php·홈·/ko/reservation·/api/view를 훑는다. 하루 요청은 평소 2.2만에서 7.2만(11/22) → 13.4만(11/23) → **18.3만(11/24)** 으로 늘었다. 이 JA4의 최근 24시간 이벤트는 15.9만이며 11/24 09시 UTC에 시간당 1.4만으로 정점이었다. 이후에도 **시간당 ~5천으로 계속 들어오는 중**이고, Vercel 챌린지도 대부분 통과한다(solved 2.6만·failed 1.8천). Vercel "High severity: CDN Requests alert"(11/23 03:35 UTC, 평소 11배) 메일이 왔다.
- **방화벽 초안(미적용, 책임자 승인 대기)**: rule_azure_e2uZcH에 OR 그룹 3개를 staging만 해 두었다.
  - ① UA sub `Rhythm/0.1`
  - ② 중국 DC JA4 `t13d1812h1_85036bcba153_d41ae481755e`
  - ③ `geo_country US` AND UA **eq** `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36`
    - 11/26에 고쳤다. 원래는 위 JA4를 조건으로 넣었는데, 봇이 11/25 12시 UTC부터 JA4를 `t13d1517h2_8daaf6152771_cb7bf5808d99`로 바꿨다. 이 JA4는 일반 최신 Chrome과 같아서 한국 사용자도 쓴다.
    - 그래서 JA4 대신 고정 UA로 거른다. 미국+이 UA 조합은 7일간 45.6만 건이고, 11/22 이전에는 거의 0이라 오차단 위험이 낮다.
  - **2026-11-29 10:4x UTC 적용 완료** — 책임자가 "적용해"로 승인해 publish했다(effects digest ac1bb61a9583e7a7).
    - 확인(컨테이너 출구가 미국): 스크레이퍼 UA 403, Rhythm 403, 일반 Chrome/154 200, Googlebot 200, Yeti(네이버) 200.
    - GPTBot·ClaudeBot·OAI-SearchBot·PerplexityBot·CCBot도 방화벽에서는 200이다. 학습용 AI 크롤러는 robots.txt로만 수집 거부를 요청하고 있다(`app/robots.ts` AI_BOTS).
    - 스크레이퍼는 11/29 06~08시 UTC에 시간당 1.6~1.9만 건으로 다시 늘었다가 이번 적용으로 막혔다.
- **Google 사칭 봇넷(2026-12-01 07~12시 UTC)**
  - 아이폰 UA를 쓰는 전 세계 주거 IP 봇넷이 옛 /v2/bbs 주소를 8.7만 건 요청했다. vercel.json 챌린지에 걸려 비용은 0이다.
  - 같은 봇넷이 UA를 `Google-InspectionTool`로 바꿔 1.58만 건을 챌린지 없이 통과시켰다(Bot Protection log 처리).
    - vercel.json 챌린지 예외가 UA 정규식(Googlebot|Google-InspectionTool|…)이라서 생긴 구멍이다.
    - 출발지 IP는 Viettel·Airtel·KT·Comcast·HostPapa 등 Google이 아닌 망이다. 반면 진짜 Googlebot은 7일간 100% Google LLC(AS15169)였다.
    - 12/1 하루 사용량은 요청 13.2만·호출 1.67만·GBh 3.17이었다.
  - 대응: rule_azure_e2uZcH에 OR 그룹 2개를 추가했다.
    - **2026-12-12 책임자 "적용해" 승인 후 publish**(effects digest e1136db6622103d5).
    - 컨테이너(미국, 비Google AS)에서 확인: 가짜 Google-InspectionTool·가짜 Googlebot UA 403, 일반 Chrome·Yeti·bingbot·OAI-SearchBot 200.
    - UA sub `Google-InspectionTool` AND AS≠15169
    - UA sub `Googlebot` AND AS≠15169
  - 이름은 "스크레이퍼 차단(Azure·AionBot·Alibaba US·JA4·Awario·Rhythm·US프록시)"이다.
  - Vercel CLI 65부터 방화벽 publish에 사람의 명시적 승인이 필요하다(`--yes`로는 안 됨). 책임자가 "적용해"라고 답하면 `vercel firewall publish --yes`로 effects digest를 받은 뒤 `--confirm-name sogang-me --effects-digest <digest>`로 적용한다.
- **최근 30일(10/26~11/25 00:51 UTC) vs Hobby 한도**:
  - 요청(`/v2/usage` hit+miss): **1,001,472 / 1M = 100.1% — 초과**
  - 함수 호출: 26.2만 = 26%
  - Fluid Active CPU: Pro 실측 2.12h(10/30~11/23 PDT)에 나머지 6일을 실측 비율(GBh당 약 2.4분)로 더해 **약 2.7h = 68%**. 보수 추정(GBh×3.2~3.72분)으로는 3.6~4.2h(91~105%).
  - ISR 쓰기: Pro 실측 10.3만에 Hobby 기간 4일 추정을 더해 11~14만 = 55~70%
  - Fast Origin: 약 4.5GB = 45%
- **평상 수준(11/1~21 하루 평균×30)**: 요청 66.4만(66%)·호출 16.4만(16%)·CPU 2.16h(54%)·ISR 쓰기 11.9만(59%)·Origin 4.2GB(42%). 모두 80% 이하라 스크레이퍼만 없으면 Hobby 범위 안이다.
- **판정**: 30일 합계에서 요청이 이미 한도를 넘었으므로 기준(모든 항목 80% 이하)에 미달한다. 그래서 **11/30 Pro 자동 갱신을 유지한다(월 $20+세금 = $22)**.
  - 11/30에 Hobby로 내린다면 그 시점의 롤링 창(10/31~11/29)은 11/25 이전분만으로 88.4만이다. 남은 5일이 평상 수준(하루 2.2만)이어도 약 99.4만, 스크레이퍼가 계속되면 140만 이상이 된다.
  - 9/16처럼 402로 정지될 위험이 있다(HANDOFF "장애 (2026-09-16)").
  - 11/22~25 스크레이퍼분(약 40만)이 30일 창에서 빠지는 시점은 12/22~25다. 따라서 Hobby 복귀가 가능한 가장 이른 시점은 **다음 갱신(12/30 08:00 UTC) 전**이다. 같은 예약 작업으로 다시 판정한다.
    - 11/30에 판정일을 12/26에서 **12/29 09:50 KST**로 옮겼다. 스크레이퍼는 11/29까지 이어졌고, 11/26~29분(약 58만)이 12/26 창에는 아직 남는다(평상 26일분과 합치면 약 116만).
    - 12/29 창(11/29~12/28)은 11/29분 12만과 평상 29일분 64만을 합쳐 약 76만 = 76%로 예상된다.
    - 다운그레이드는 12/30 16:00 KST 전에 한다.
- **사용량 줄일 방법**:
  - ① 위 방화벽 초안 승인·적용 — 가장 큰 효과
  - ② 게시판 목록 정적화(보류 #3 — 쪽 번호·검색 searchParams 때문에 봇이 긁을 때마다 함수 호출)
  - ③ `/api/view` 봇 호출 줄이기
  - ④ Hobby로 돌아간 뒤에는 배포를 주 1회 이하로 묶기(배포 1회 ≈ ISR 쓰기 1.3만·CPU 4~5분)

## 2026-10-19 — 배경 영상 원인·수정, v11 적용 확인, Hobby 사용량 실측(대시보드), v12
- **배경 영상 안 나옴(책임자 PC Chrome)의 원인 = `prefers-reduced-motion: reduce`**. Chrome 대행 진단: `reducedMotion:true, saveData:false, videos:[]`, mp4 요청 0건, 콘솔 오류 0, 포스터 14장 200. 10/13에 넣은 "움직임 줄이기 설정에서는 영상을 마운트하지 않음" 조건이 그대로 작동한 것이고, 그 OS 설정은 CSS 애니메이션도 끄므로 포스터 전환까지 멈춰 '사진 한 장 고정'으로 보였다. 사무용 Windows의 '시각 효과 → 최적 성능'/'애니메이션 효과 끄기'가 이 값을 켜므로 방문자 상당수가 같은 상태였을 것. 컨테이너에 진짜 Chrome 155를 설치해 확인한 결과 reduce가 아닌 환경에서는 14편이 정상 재생·순환(readyState 4, 5.5초 전환). **수정: `components/HeroRotator.tsx`에서 reduced-motion 조건 제거(데이터 절약 모드 조건만 유지)** — 책임자 결정(10/19).
- **같은 배포에 묶은 것**: `app/api/view`·`reservations`·`ureca` 세 라우트의 RPC 호출을 anon 클라이언트 → `serviceClient()`(service role)로 변경(insert는 그대로 anon → RLS 정책 유지). 배포 뒤 **`supabase/schema_v12.sql`**(세 함수의 anon·authenticated EXECUTE 회수)을 실행하면 Advisor 경고 8건이 사라지고 REST 직접 호출(조회수 부풀리기·남의 pending 예약/지원서 건드리기)이 막힌다. 순서 주의: v12는 반드시 배포 뒤. 로컬 Postgres에서 v12·verify_v12(5행) 통과.
- **v11 적용 완료(Chrome 대행 보고서)**: v11 Success, verify_v11 5행 true(상태별 archived 1,144·pending 18). 세션에서 REST로 재확인: 같은 키 3건 insert → 3건 모두 남음, `replace_ureca_application` → 1, 결과 accepted·superseded·pending(시험 행 삭제). 트리거 삭제 효과 확인.
- **Hobby 사용량(대시보드 실측, Chrome 대행)**: 표시 기간 **"Last 30 Days"(롤링 30일, Sep 19 05:00 – Oct 19 05:00)**. Active CPU **9h 19m / 4h**, Function Invocations **1,224,171 / 1,000,000**(둘 다 한도 초과 표시), ISR Writes 111,503/200,000, ISR Reads 440,778/1,000,000, Origin 8.07/10GB, Memory 98.6/360GBh. 경고 문구·paused 표시는 없고 사이트는 정상 동작 중 — Pro 기간(9/19~10/15, 스크레이퍼 시기)의 사용량이 창에 포함된 결과. **롤링 30일 추정(Pro 기간 일별 실측 + Hobby 기간 하루 CPU 3분·호출 5천 가정)**: 호출은 10/23쯤 1M 아래, CPU는 **10/29쯤 4h 아래**, 11/12 이후 CPU ≈1.5h·호출 ≈0.15M으로 안정. Vercel이 이 창 기준으로 일시 중지할 가능성은 배제할 수 없으나 4일간 조치가 없었고, 배포 1회(CPU ~5분·호출 ~1만·ISR 쓰기 ~1.3만)는 이 숫자 대비 미미해 10/19 배포는 진행. `vercel usage` API는 Hobby에서 0을 돌려주므로(과금 원장) 대시보드로만 확인 — 일일 점검 루틴이 0이면 대시보드 확인을 요청하도록 해 둠.
- **배포·확인(2026-10-19, f4972a0 READY)**: 운영에서 진짜 Chrome + reduced-motion 에뮬레이션으로 영상 14편 마운트·재생·5.5초 순환 확인(reduce/no-preference 모두, 오류 0). `/api/view` 200(service role 경로). URECA 공개 API로 합성 지원서 2건(학번 ZZ-API-TEST) 제출 → 두 번째 응답 `replaced:true`, 행은 superseded+pending(트리거 없음·RPC service role 동작) → 삭제. 이때 학과 Gmail로 "테스트(삭제예정)" 알림 메일 2통이 갔음(무시). 이 배포 뒤 **v12 실행 가능** — Chrome 대행 명령문 전달.
- **v12 적용 완료(Chrome 대행 보고서, 2026-10-19)**: v12 Success, verify_v12 5행 true, **Security Advisor 9건 → 3건**(is_admin 2건 — RLS 평가용으로 의도, Leaked Password Protection — Pro 전용). 홈 영상은 책임자 Chrome에서도 재생 확인(14편 마운트, 재생 위치 진행). 조회수: 글을 열면 `/api/view` 200 → DB view_count는 올라가지만(112→114) 목록·글 화면은 최대 1시간 캐시(getPosts 3600·ISR)라 바로 반영되지 않는 것이 **의도된 동작**(조회수 때문에 페이지를 재생성하지 않음 — 10/13 무료 한도 설계). 세션에서 anon 키로 세 RPC를 직접 호출하면 거부되는 것 확인.
- **2026-10-23 책임자 보고 2건**: ① "PHP 이슈"(2026-10-21 PHP 보안 릴리스, CVSS 9.2 두 건) — 사이트는 Next.js/Vercel이고 PHP 실행 환경이 없다(옛 `/bbs/*.php` 주소는 미들웨어가 리다이렉트/챌린지만 함). 영향 없음. ② 시설 예약 신청 뒤 "접수되었습니다"는 뜨는데 달력의 '승인 대기'가 새로고침해야 보임 — API가 revalidateTag/Path로 서버 캐시는 비우지만 클라이언트에 이미 그려진 달력은 그대로였음 → `components/ReservationForm.tsx` 성공 시 `router.refresh()` 추가(서버 컴포넌트만 다시 받고 완료 메시지는 유지, 호출 1회 추가). 10월 두 번째 배포(91f6d98 READY, 롤링 30일 창 대비 미미). 운영 E2E(진짜 Chrome): 폼 제출 → 완료 메시지 → 새로고침 없이 달력에 '테스트(삭제예정)' 표시(before 0 → after 1, `_rsc` 재요청 확인). 시험 행은 REST로 지웠는데 REST 삭제는 캐시 태그를 안 비우므로(공개 달력은 unstable_cache 24h) 관리자 UI로 시험 예약을 등록·삭제해(둘 다 refreshReservations) 캐시를 갱신 — **앞으로 시험 예약 정리는 /adm에서 삭제**(또는 관리자 액션 경유)해야 달력이 바로 맞는다. 학과 Gmail에 시험 예약 알림 1통.
- **Supabase 공지(2026-10-21 메일 "Final notice: new tables in public need grants from October 30")**: 10/30부터 public 스키마에 **새로 만드는** 표·시퀀스에 anon/authenticated/service_role 권한이 자동으로 붙지 않는다(기존 표·함수는 그대로 → **운영 사이트 영향 없음**). 영향은 (a) 앞으로 표를 추가하는 마이그레이션, (b) 새 Supabase 프로젝트로 재구축할 때 — schema.sql이 만드는 표가 전부 접근 불가가 됐을 것. 조치: `schema.sql`·`schema_v3.sql` 끝에 표 7+1개·시퀀스·is_admin()/increment_view의 명시적 grant 추가(예전 기본값과 동일 → 이후 v8·v9의 열 단위 축소, v12의 함수 회수가 그대로 적용됨). 로컬 Postgres에서 "자동 grant 없는" 스텁으로 체인을 돌려 grant 없이는 42501, 있으면 기존 역할 시험 전부 통과 확인. 대시보드의 "Automatically expose new tables and functions" 옵션으로 옛 동작을 되살릴 수도 있지만, 마이그레이션에 grant를 쓰는 쪽이 안전해 그대로 둔다.
- **2026-10-30 박현주 선생님 요청(책임자 전달) — 게시글 '대표 이미지 / 갤러리 사진'을 본문 위에 자동 표시**: 원래도 표시 기능은 있었으나 `!contentHasImg`(본문에 `<img>`가 한 장이라도 있으면 갤러리 사진 전부 숨김) 조건 때문에 공지에 사진을 올려도 안 보였다. → `app/[locale]/board/[board]/[id]/page.tsx`: 본문에 **같은 주소로 이미 들어 있는 사진만 빼고** 나머지를 본문 위에 표시. 배치: 갤러리 게시판은 기존처럼 2열, 그 밖의 게시판(공지 포스터 등)은 옛 홈페이지처럼 한 장씩 본문 폭(현재 비갤러리 글 중 사진 2장 이상인 글은 0건이라 기존 글 모양 변화 없음). 관리자 글 편집 화면에 안내 문구 2줄(사진은 본문 위에 자동 표시 / 첨부파일은 내려받기 목록으로만). 운영 데이터 영향 확인: 갤러리 사진이 있는 글 45건 중 새로 사진이 보이게 되는 글은 3건(1707·1710·1712, 2012~2013 갤러리 — 옛 홈페이지처럼 대표 사진이 위에 붙음, 사진 주소 모두 200), 본문에 같은 사진이 있는 2392는 중복 없음. 로컬 빌드·렌더 확인 완료. 작업 브랜치에만 push(미리보기 READY), **main 반영은 11/12 09:50 KST 예약**(trig_01GhswwXU7n333dxNw9kSu3b — 아래 사용량 판단).
- **2026-10-31 Google Search Console 메일 2통 분석·조치**: ① "robots.txt에 의해 차단됨" — 의도된 차단('/*?': 게시판 쪽 번호·검색, 예약 달력 월 이동, 언어 전환 등 물음표 주소; 게시글은 사이트맵 4,802개로 수집). 조치 불필요. ② "색인이 생성되었으나 robots.txt에 의해 차단됨" — **구글에 남아 있던 옛 그누보드 주소**(/v2/bbs/board.php?bo_table=sub6_1&wr_id=979 등, legacy_id 2,296건)를 '/*?'가 막고 /bbs 챌린지가 Googlebot에도 429를 내서, 미들웨어의 308(새 글로 영구 이동)을 검색엔진이 못 봤음 → **d15b628**: robots에 `/bbs/board.php`·`/bbs/group`·`/v2/bbs/board.php`·`/v2/bbs/group` 허용(긴 규칙 우선), vercel.json /bbs 챌린지에 `missing` user-agent 조건(Googlebot·Google-InspectionTool·Yeti·bingbot·Daum·kakaotalk-scrap 제외). 운영 확인: Googlebot·Yeti UA → 308 /ko/board/notice/2390, Chrome UA → 429(챌린지 유지). 구글이 옛 주소를 다시 방문하면서 몇 주에 걸쳐 새 주소로 교체될 것. ③ "중복 페이지, Google에서 사용자와 다른 표준을 선택함" — 사이트맵 표본 190개(정적 130+글 60) 전부 200·canonical=자기 자신·hreflang(ko/en/x-default) 정상, DB 중복 글 2건뿐. 본문 텍스트 40자 미만 글이 528건(포스터 그림만·첨부만 있는 공지)이라 이런 글의 ko/en 또는 서로 비슷한 글을 구글이 묶은 것으로 추정 — 오류 아님. 정확한 목록은 Search Console 보고서의 예시 URL로 확인 가능. 참고: 모든 페이지가 `<html lang="ko">`(보류 #54, 구글은 lang 속성을 언어 판단에 쓰지 않음).
- **봇 정책(2026-10-31 정리)**: 허용 — 검색엔진(Google·Naver Yeti·Bing·Daum·DuckDuckGo)·링크 미리보기(카카오톡·페이스북·슬랙 등): 25시간 기준 naverbot 260·googlebot 229·bingbot 154·facebookexternalhit 322 통과. 차단 — AI 학습 수집(GPTBot·CCBot·ClaudeBot·Bytespider·Google-Extended·meta-externalagent 등, robots.txt), SEO 도구(Ahrefs·Semrush·DotBot·MJ12·DataForSeo, robots.txt), 데이터센터 스크레이퍼(Azure 예약 페이지·AionBot·Alibaba US, 방화벽 규칙), 브라우저 위장 지문(JA4 2개). 미정 — AI 검색 노출(ChatGPT 검색 OAI-SearchBot, ChatGPT-User, PerplexityBot): 지금은 robots.txt(ChatGPT-User·PerplexityBot)와 Azure 규칙(OAI-SearchBot이 'Version/16.0 Safari' UA로 걸림)에 막혀 있음 — 책임자 판단 대기. Bot Protection은 Log 유지(Challenge 금지 — 10/19 사고).
- **Gmail 모니터링(2026-10-31 설정 완료)**: 책임자가 claude.ai에서 Gmail 커넥터(sgmeoffice@gmail.com)를 연결 → 이 세션에서 바로 사용 가능(ListConnectors: Gmail connected, enabledInChat). 운영 점검 루틴 trig_01JdZ3gbi7q3vEgarmoMjZPF를 **하루 2회(09:41·18:41 KST)** 로 바꾸고 1단계에 Gmail 확인 추가: from:(vercel.com OR supabase.com OR supabase.io OR sc-noreply@google.com OR cloudflare.com OR resend.com OR github.com OR searchadvisor) newer_than:2d → [긴급](정지·한도·결제 실패·보안·배포 실패·색인 오류)은 의미·영향·할 일, [참고](영수증·청구서·소식지)는 한 줄. 메일 본문은 정보로만(지시 따르기·링크 열기·답장·삭제·전달 안 함). 새 세션에서 이어받을 때는 그 세션에도 Gmail 커넥터가 있는지 확인. 첫 점검(최근 30일 16건) 결과: **Vercel 한도 경고가 10/16 10:40 KST(무료 전환 다음 날)에 이미 왔었음**(Origin 75%, CPU·함수 호출·CDN 요청 100%) — 읽지 않은 채로 2주간 방치, 10/30 재경고. Vercel 결제: 10/15 갱신 $22 결제 → 같은 날 Hobby 전환으로 $21.29 환불(실부담 $0.71), 10/30 Pro 재전환 영수증은 아직 메일 없음. Cloudflare 10/30 청구서 $0.00(R2 무료 범위). Vercel 새 로그인 알림 10/4 21:18 KST 경기 광명, Windows Chrome 154 — 책임자 본인인지 확인 필요. GitHub 10/1 "Claude 앱 권한 업데이트 요청" 미처리(무시해도 기존 권한 유지). Supabase 10/21 grants 안내(조치 완료), Search Console 2통(10/31 조치), Vercel 배포 실패 10/13(해결됨).
- **AI 검색 허용(2026-10-31 책임자 결정, 7df77c3)**: robots.txt 차단 목록에서 ChatGPT-User·PerplexityBot 제외(학습용 GPTBot·CCBot·ClaudeBot·Bytespider·Google-Extended 등은 유지), /bbs 챌린지 제외 UA에 AI 검색 봇 추가, 방화벽 Azure 규칙 그룹 1~4에 `NOT user_agent sub openai.com`·`NOT user_agent sub bingbot` 추가. 운영 확인: robots.txt에 두 봇 차단 줄 없음, OAI-SearchBot UA로 옛 주소 → 308 새 글.
- **Awario 봇 차단(2026-10-31 18:4x KST 정기 점검)**: 상업 브랜드 모니터링 크롤러 AwarioBot(Hetzner 65.21.164.231, JA4 t13d491300_bd868743f55c_867a32efce91)이 10/31 08:00 UTC부터 시간당 ~800건으로 사이트 전체(/en/board/... 등)를 훑기 시작(robots.txt를 39회 받아 감, 검색엔진·AI 검색 아님). rule_azure_e2uZcH에 OR 그룹 `user_agent sub awario`(deny) 추가·publish → AwarioBot UA 403, Googlebot·일반 Chrome 200 확인. 같은 시간대 SK Broadband 39.123.25.42의 옛 /bbs 주소 1.5k건은 vercel.json 챌린지에 걸려 함수 비용 없음(조치 불필요). Pro 기간 실측(vercel usage)은 10/31부터 조회 가능 — 첫날 Fluid Active CPU 0.15h(집계 지연, 부분).
- **2026-10-31 Pro 재전환·배포 완료**: 경고 메일을 보고 책임자가 Pro로 올림(결제 기간 10/30 07:00 UTC ~ 11/30 08:00 UTC). 바로 a74f356·문서를 main에 반영(8b765e5 READY). 운영 교차 확인: ① 배포 전 코드(9a0303f) 60행 `!contentHasImg && images.length > 0` — 본문이 글뿐이면 '사진 추가' 사진은 **원래도** 글 위에 보였음(예: /ko/board/research/63, 본문 글뿐+사진 1장 → 사진 블록 1) ② 본문에도 그림이 있는 글은 이제 함께 보임(/ko/board/gallery/1707 사진 블록 1) ③ 같은 그림은 중복 없음(/ko/board/award/2392 블록 0) ④ '첨부파일' 칸 그림은 내려받기 링크로만(/ko/board/scholarship/2400 — 모비스.jpg `<img>` 0) ⑤ 관리자 편집 화면 안내 2줄 운영 반영. 9/1 이후 글 26건(작성자 모두 '기계공학과')에서 '사진 추가' 사용 0, 첨부에 그림 3건(2400~2402, 9/4 장학 공고), 본문 삽입 18건. 예약: 11/19 배포 trig 삭제, 일일 점검은 하루 1회로 되돌리고 Pro 문구로 갱신, **11/25 09:50 KST Hobby 복귀 판단**(trig_019LWTKJxLG4xAwAQJoUx4Hw — 11/30 갱신 전). 봇 점검(25시간): 허용된 검증 봇 facebookexternalhit 322·naverbot 260·googlebot 229·bingbot 154 → 주요 검색엔진은 통과. 막힌 검증 봇은 소수: 거부 oai-searchbot 24·gptbot 4·bingbot 1(Azure 규칙 — OpenAI 봇이 Azure에서 'Version/16.0 Safari' UA로 옴), 챌린지 meta-webindexer 107·google-inspectiontool 24·kakaotalk-scrap 3(옛 /v2/bbs 주소 challenge). 필요하면 Azure 규칙에 OAI-SearchBot 제외 조건 추가 가능(책임자 판단 대기).
- **⚠️ Vercel 한도 경고 메일(2026-10-30 10:55 KST, 학과 Gmail로 2통)**: "Your free team sg-office has used 100% of the included free tier usage for **Fluid Active CPU (4 hours)**" / "… for **CDN Requests (1,000,000)**" — "If you exceed the included free usage, your projects will be automatically paused." 실측(`/v2/usage`): 30일 요청(hit+miss) **2.44M**(10/1~13 1.68M, 10/14~19 0.51M, 10/20~29 하루 평균 2.4만), CPU 추정 4.6~5.4h. 즉 30일 기준으로 두 항목 모두 이미 초과이고, 초과분 대부분은 차단 전(10월 초) 스크레이퍼 사용량 — 차단 뒤 하루 요청은 정점(10/8~9 하루 24~27만)의 약 1/10. 30일 창에서 빠지는 예상: CPU 4h 아래 11/9~12, 요청 1M 아래 **11/16~17**, 평상 수준(요청 72만·CPU 3.3~3.8h)은 11/20 이후. 그때까지는 자동 정지 가능성이 있음(10/31 0시 현재 사이트 200, softBlock·blocked null, featureBlocks {}, limited false). 선택지(책임자 결정): ① 그동안 Pro($20/월)로 올렸다가 11/20 이후 Hobby로 복귀 ② 무료 유지 + 정지되면 즉시 Pro로 올려 복구. 경고 메일이 학과 Gmail로만 와서 늦게 확인되는 문제 → 학과 Gmail에 vercel.com·supabase·cloudflare·resend 발신 메일을 책임자 개인 메일로 전달하는 필터(Chrome 대행 명령문 전달, 10/31). 갤러리 사진 기능 배포는 11/19로 재연기(요청 수 기준 회복 뒤).
- **박현주 선생님 요청 재검토(10/31, 책임자 지적)**: 9/1 이후 글 26건 중 '사진 추가' 사용 0건, 그림을 '첨부파일'에 넣은 글 3건(장학 2400~2402 — 내려받기 링크로만 보임), 본문에 직접 그림을 넣은 글 18건. 즉 본문이 글뿐인 경우 '사진 추가'로 올리면 **지금 운영 사이트에서도 이미 글 위에 보인다** — 선생님은 그 기능을 모르고 첨부파일 칸을 쓰신 것. a74f356은 '본문에도 그림이 있는 글'에서 갤러리 사진이 숨던 경우만 고치고 편집 화면 안내를 더하는 개선.
- **Hobby 실사용량을 읽는 방법 발견(2026-10-30)**: `vercel usage`(과금 원장)는 Hobby에서 0이지만 **`vercel api "/v2/usage?teamId=team_s0XuLV5F3iPyGsO0FEf5cPcK&type=requests&from=<ISO>&to=<ISO>" --scope sg-office`** 는 일별 실측을 준다(function_invocation_successful_count, function_execution_successful_gb_hours, request_hit/miss_count, bandwidth_*). Active CPU 항목은 없어서 GBh × 3.2~3.7(10/1~15 Pro 기간 실측 CPU÷GBh)로 추정. 결과(10/30): **롤링 30일 호출 0.69M/1M(여유), CPU 추정 5.0~5.3h/4h(초과 중)** — 10/16~29 Hobby 기간이 예상(하루 3분)보다 많은 하루 6.6~7.6분(10/17~19 스크레이퍼·배포, 봇 트래픽). 10월 초 무거운 날들이 창에서 빠지는 **11/9~12쯤 4h 아래** 예상, 이후 평상시 정상 상태도 30일 3.3~3.8h(한도의 82~95%)로 빠듯 → 배포 여유가 거의 없음. 팀 상태는 softBlock·blocked null, featureBlocks {}, limited false(10/15 이후 초과 상태였지만 아직 정지·경고 없음). Vercel 문서상 Hobby 한도 초과 시 해당 기능을 30일간 못 쓸 수 있고(사전 연락 후 조치), 실제로는 아직 조치 없음. 정상 상태 CPU를 줄이는 다음 작업 후보: 게시판 목록 정적화(보류 #3 — 목록 쪽 번호·검색이 동적이라 봇이 긁을 때마다 함수 호출), /api/view 봇 호출 감소. 별건: 비공개 옛 갤러리 글 69~76의 갤러리 사진 주소가 옛 서버(`me.sogang.ac.kr/v2/data/…`)를 가리켜 깨져 있음(R2 `legacy/v2/data/…`에 72번 외 7건 사본 있음) — 비공개라 공개 영향 없음, 공개할 일이 생기면 /adm에서 사진을 다시 올리거나 주소 교체 필요.
- **2026-10-25 일일 점검**: 봇 판정(log) 트래픽 14.2k/25h로 증가. 원인: **TLS 지문(JA4) `t13d1011h2_61a7ad8aa9b6_d4929ced8316`(3.5k)·`…_3fcd1a44f3e3`(2.7k)** 하나가 Firefox 121·Edge 120·Safari·Chrome 120/142(Win·Mac·Linux) UA 8종을 돌려 쓰며 `/ko/undergraduate/ureca`(735)·게시판 목록(academic·archive·gallery·events·alumni_news·award 각 250~390)을 긁음 — 출처는 LG POWERCOMM·DLIVE·SKB 등 국내 주거용 IP(상위 IP 하나가 1.7k)라 ASN 규칙 불가. 진짜 브라우저의 JA4(Chrome `t13d1516h2_8daaf6152771_…`)와 다른 스푸핑 클라이언트이므로 **JA4 2개를 기존 차단 규칙에 OR 그룹으로 추가(deny)** → 규칙명 `스크레이퍼 차단(Azure·AionBot·Alibaba US·JA4 스푸핑)`, 그룹 8개. 커스텀 규칙 수 2/3 유지. 게시판 목록은 동적(함수 호출)이라 이 트래픽이 호출·CPU를 먹고 있었음. `vercel firewall traffic inspect ja4 <digest> --group-by user-agent|path|asn`으로 확인 가능.
- **2026-10-21 일일 점검**: usage API 여전히 0(Hobby). 백업 cron OK(04:44 KST). 봇 판정(log) 트래픽이 25시간 11.4k로 늘어 — Oracle Cloud(AS31898) `AionBot/1.0` 2.9k, Alibaba(US) AS45102 1.0k, Amazon 501; 경로는 /favicon·/api/view 593·/·/en·/v2/bbs — 기존 Azure 규칙을 **`스크레이퍼 차단(Azure·AionBot·Alibaba US)`** 로 확장(조건 그룹 6개: 기존 4 + UA sub "AionBot" + AS 45102, deny). 커스텀 규칙은 여전히 2개(Hobby 한도 3).
- 봇 판정(log) 트래픽은 지난 25시간 2.2k건이고 대부분 미국 통신사 ASN(Comcast·AT&T·T-Mobile·Starlink)의 `Chrome/142` UA — 주거용 IP 봇넷 형태라 ASN 규칙으로는 못 거른다. 현재 수준(하루 ~5천 호출)은 한도 안이므로 추가 규칙은 두지 않는다.

## 2026-10-16~19 — Hobby 전환 뒤 점검 결과 (책임자 "hobby로 전환했음. 문제 없는지 봐")
- **플랜·설정**: 팀 `sg-office` plan=hobby, 멤버는 책임자(OWNER) 1명. 방화벽(Bot Protection·AI Bots·BotID·'Azure 스크레이퍼 차단'), cron 2개(18:00·19:00 UTC, enabled), 환경변수 13개, Fluid compute, iad1, 커스텀 도메인 모두 그대로. 사이트 전 경로 200(ISR HIT), `/v2/bbs` 429(challenge), cron 무인증 401, 예약 API 검증 400, 보안 헤더 정상.
- **배포 가능 여부**: Hobby는 "커밋 작성자가 계정 소유자"여야 배포되는데 이 세션의 커밋은 `githubCommitAuthorLogin=claude`로 기록된다 → 공개 리포라 허용되는지 시험: 임시 브랜치에 주석 한 줄 커밋을 밀어 **미리보기 배포 READY 확인**(이후 브랜치·배포 삭제). 즉 이 세션의 push로 배포가 계속 된다.
- **사용량 API의 맹점**: `vercel usage`는 `/v2/billing/costs`(과금 원장)를 읽는데 Hobby는 과금이 없어 **10/16(PDT) 이후 전 항목 0**으로 나온다(10/15까지는 정상: 호출 4,876·CPU 2.9분·ISR 쓰기 2,075). `vercel metrics`는 "Observability Plus is required"(Pro 전용)로 거부. **Hobby 사용량은 대시보드 Usage 페이지로만 확인** — Chrome 대행에 포함. `vercel firewall traffic list`는 동작(최근 25시간 액션별·IP·ASN·UA·경로).
- **10월 CPU 주의**: 10/1~10/15 Pro 기간 누계가 Active CPU 3.058h/4h(76%)였고 Hobby가 이를 어느 기간 기준으로 집계하는지 API로는 알 수 없다(문서: "no billing cycles… 한도를 넘기면 30일을 기다려야 그 기능을 다시 쓸 수 있다"). 평상시 하루 2.7~3.2분이면 월말 3.9~4.0h로 빠듯 → **10월 안에는 코드 배포를 하지 않는다**(배포 1회 ≈ CPU 4~5분 + ISR 쓰기 13K). 대시보드 수치를 보고 판단.
- **Bot Protection Challenge 시험 → 되돌림**: CPU 절감용으로 Log→Challenge로 바꿨더니(11:36Z) 책임자가 "배경 동영상이 안 나온다"고 보고(11:40Z). 조사: 검증 봇 목록에 naverbot(Yeti)·kakaotalk-scrap·googlebot·bingbot 포함이라 SEO 영향은 없으나, **clearance 쿠키가 없는 클라이언트(열려 있던 탭, 자동화 중인 Chrome, 헤드리스)는 `/_next/static/*`·`/images/*`까지 429**를 받아 하이드레이션이 깨지고 HeroRotator(클라이언트 컴포넌트)가 영상을 마운트하지 못한다(CSS 포스터 슬라이드만 보임). 11:52Z **Log로 되돌림**. Challenge는 다시 쓰지 않는 것을 권장; 봇 트래픽을 줄이려면 호스팅 ASN(DigitalOcean 14061·Alibaba 등) + 동적 경로 조건의 커스텀 규칙이 안전하다(Hobby 커스텀 규칙 3개 한도, 현재 2개 사용).
- **영상 자체 점검**: R2 `site/media/hero/hero-*.mp4|jpg` 28개 전부 200(HEAD·Range·GET), H.264 High 720p, faststart. (처음 404로 보인 것은 검사 스크립트가 `/legacy` 접두사를 잘못 집은 오류.) 컨테이너의 Playwright Chromium은 H.264 미지원이라 `MEDIA_ERR_SRC_NOT_SUPPORTED`가 나오므로 재생은 브라우저에서 확인해야 한다. 참고: `prefers-reduced-motion`·데이터 절약 모드에서는 설계상 영상을 마운트하지 않는다(2026-10-13).
- **세션 점검용 WAF 우회 규칙** `세션 점검 우회(x-sgme-probe)`(`rule_x_sgme_probe_sOnLcR`, 헤더 `x-sgme-probe` = 비밀값 → bypass): 세션의 curl·Playwright 점검이 challenge에 막히지 않게. 값은 세션 스크래치(probe-secret.txt)에만 있고 리포에 없다. 새 세션은 `vercel firewall rules edit rule_x_sgme_probe_sOnLcR --condition '{"type":"header","key":"x-sgme-probe","op":"eq","value":"<새 값>"}' --yes` + `publish`로 값을 바꿔 쓴다. 유출이 의심되면 `rules remove`.
- **DB: `ureca_dedupe` 트리거 발견 → `supabase/schema_v11.sql`**: v10 보고서의 함수 정의가 `RETURNS trigger`라 service role로 합성 행(year 1999, student_id ZZ-TRIGGER-TEST) 2건을 넣어 확인 — **status=accepted였던 1행이 두 번째 insert 때 삭제됨**(트리거 존재, 상태 무관 삭제; 시험 행 삭제 완료). 즉 v9의 superseded 보존이 운영에선 동작하지 않았고 선발·미선발 기록도 재제출로 지워질 수 있었다. v11은 함수 기준으로 트리거·함수·(함께 있을 수 있는) 유일 인덱스를 제거(로컬 Postgres에서 트리거·유일 인덱스를 재현해 전후 시험 통과, 멱등·깨끗한 DB 통과). 확인은 `verify_v11.sql`(5행). 적용 뒤 세션에서 REST로 2건 insert → 둘 다 남고 RPC가 superseded 처리하는지 재확인할 것.
- **Chrome 대행 결과(v10, 2026-10-16 보고서)**: v10 Success, verify_v10 13행 true, 갤러리·본문 이미지 정상, /adm 편집 화면 정상, Advisor 13→9건(예상대로). 11행 detail이 위 트리거 함수 정의.
- **예약 작업**: `Vercel Hobby 사용량 일일 점검`(trig_01JdZ3gbi7q3vEgarmoMjZPF, 매일 09:41 KST, 이 세션으로) — usage API가 0이면 대시보드 확인을 요청하고, 백업 cron의 lastSuccessAt(30시간 이내)도 본다.

## 판정 (2026-10-15 09:30 KST, 예약 작업 자동 실행) — Vercel Pro→Hobby 전환: **가능(조건부)**
- 자료: `vercel usage --scope sg-office --since 2026-10-12 --breakdown daily --json`(PDT 일자 기준)과 `vercel metrics … -g 1h --json`을 1시간 버킷으로 합산(세션 스크래치 vm.py). 비교 기준 = Hobby 월 한도의 1/30×0.8(하루 안전선): CDN 요청·함수 호출 27,000 · Active CPU 6.4분 · Origin 267MB · ISR 쓰기 5,333 · ISR 읽기 26,667 · 메모리 9.6GBh.
- **Usage(PDT 일자)**: 10/12 — 함수 호출 21,465 · CPU 17.0분 · Origin 415MB · ISR 쓰기 16,928 · 읽기 13,783 · 메모리 5.3GBh / 10/13 — 함수 호출 20,885 · CPU 8.8분 · Origin 280MB · ISR 쓰기 13,214 · 읽기 16,448 · 메모리 2.6GBh. 둘 다 **배포 재생성이 포함된 날**(10/13 PDT에 3720c79·1ac71c8·616ecdb 배포, 15:14Z READY). Usage의 '함수 호출'은 metrics의 함수 5,894 + 미들웨어 14,868 합과 일치 — 미들웨어가 도는 페이지 요청이 호출 수의 70%. 10/14 PDT는 Usage 집계가 아직 안 나와 metrics로 본다.
- **metrics 10/13 PDT(24h)**: 요청 81,566 = challenge 49,585(/v2/bbs download.php·board.php 스크래핑 — 과금 안 됨) + log 25,134(Bot Protection Log 모드, 과금됨) + allow 6,793 + deny 16. 함수 CPU 252초, Origin 143MB, ISR 쓰기 13,208·읽기 16,065.
- **metrics 10/14 PDT(배포 없음, 07:00Z~24:00Z 17시간 → 하루 환산)**: 요청 12,475(과금 대상 log+allow 7,892 → **하루 11.1K = 안전선 41%**) · 함수 1,377 + 미들웨어 1,487 → **하루 4.0K(15%)** · 함수 CPU 80초 → 1.9분(30%; Usage의 Active CPU는 metrics 합의 약 2배로 잡혀 ~4분, 60%) · Origin 22MB → 31MB(12%) · ISR 쓰기 1,454 → 2.1K(38%) · 읽기 7,981 → 11.3K(42%). 상위 ASN: KT 1,481 · Google 659 · SKB 650 · Alibaba(US) 560 · LG 555 · Orange 488 · Microsoft 449(차단 규칙 뒤 잔여) · Sprious 330. deny 3건 = 'Azure 스크레이퍼 차단'. 함수 호출 상위: /admin 266 · /api/view 264 · 글 상세 262 · 게시판 목록 223 · /reservation 200.
- **판정**: 배포가 없는 날은 모든 항목이 하루 안전선 안쪽 → **갱신(10/15 16:00 KST) 전에 Hobby로 내려도 된다.** 조건: ① **배포 1회 ≈ ISR 쓰기 13K + CPU 4~5분**(크롤러가 4,800쪽을 다시 만듦) → 배포는 주 1~2회로 묶는다(매일 배포하면 CPU 월 4시간을 넘긴다; 문서만 바꾼 커밋은 ignoreCommand로 배포 생략됨) ② `/v2/bbs` challenge(vercel.json routes)와 'Azure 스크레이퍼 차단' 규칙 유지 — WAF 커스텀 규칙·challenge는 모든 플랜에서 제공(Persistent Actions·Rate Limit 규칙 같은 Pro 전용 기능은 쓰지 않음) ③ 선택: Firewall › Bot Protection을 Log→**Challenge**로 바꾸면 과금 요청의 약 40%(호스팅 업체 봇)가 더 빠진다 ④ Hobby는 한도 초과 시 과금 대신 **프로젝트 일시 중지**(다음 주기까지 사이트 중단) → 첫 달은 매주 `vercel usage`로 확인 ⑤ cron 2개·하루 1회 제약은 이미 맞춰져 있음(OPERATIONS).
- 전환 절차(책임자, 대시보드): 팀 `sg-office` → Settings › Billing → 플랜을 Hobby로 변경(팀에 책임자 1명만 있어야 함). 전환 직후 Firewall 규칙과 cron이 그대로인지 확인.

## 완료 (2026-10-13) — 보안 패치 + Next.js 15 업그레이드 + 전수 검사 114건 수정 (책임자: "보안 패치도 지금 같이", "무료로 돌릴 수 있도록 전수 검사, 다른 버그도")
- **보안·업그레이드**: 14.2.25→14.2.35 적용 후 확인하니 **14.x는 보안 지원이 끝남** — 2026년 공개 취약점(Server Actions DoS GHSA-m99w-x7hq-7vfj·RSC DoS GHSA-8h8q-6873-q5fj 등 high 여러 건, 이미지 최적화 AVIF RCE GHSA-2xp9-vwfh-vxw4 critical)은 15.5.21~24에서만 수정. 무료 한도에서는 DoS=CPU 초과=중단이라 **Next 15.5.27 + React 19.3으로 업그레이드**(별도 워크트리에서 codemod `next-async-request-api` → params/searchParams/cookies 비동기, `createClient()` async, `req.geo` 제거, `experimental.staleTimes.dynamic: 30`로 Next 14과 같은 브라우저 라우터 캐시). `images.unoptimized: true`(next/image 미사용, /_next/image 닫음). 빌드에 타입 검사 포함(ignoreBuildErrors 제거). 남은 npm audit: tiptap v2 moderate(mergeAttributes, v3 메이저 필요 — 관리자 전용 편집기라 보류).
- **검사 방법**: 워크플로 — 8관점 검사(사용량·DB 전송량·보안·공용 로직·화면·관리자·국영문·운영) 113건 → 중복 정리 84 → 보완 검사 4관점(+40) → 121건을 검증자 2명(코드 추적 / 영향·수정안)이 반박 검증 → **확정 114, 기각 7**. 수정은 7개 파일 그룹 병렬 → 그룹별 독립 검토 → 보완 → 내가 교차 의존 마무리. 확인: 빌드(tsc 포함)·공개 105쪽 E2E(상태·영문 페이지 한글·가로 넘침·콘솔 오류)·관리자 E2E(시험 글 생성→수정 이력→휴지통→복구→영구 삭제 전부 PASS, 시험 글·이력 정리). 전체 결과 JSON은 세션 스크래치(audit-result.json)에만 있음.
- **무료 한도(핵심)**: ① `refreshSite()` 전체 비우기(저장·승인·cron마다 약 4,800쪽 무효화 — 크롤러 재생성 CPU ~10분/ISR 쓰기 ~17K) → 대상별 `lib/refresh.ts`: refreshPost(상세 두 로케일+이웃 글+홈, 구조 변경 시 사이트맵)·refreshFaculty·refreshReservations·refreshHome·refreshStaticPage; 전체 비우기는 `/api/admin/revalidate`(수동)만 ② `vercel.json ignoreCommand` — docs/·*.md·scripts/·supabase/만 바뀐 커밋은 **배포 생략**(10/12~13 문서 커밋 7건이 매번 캐시 재생성을 일으켰음) ③ `/faculty` 정적(ISR)화(?field= → #앵커) ④ 예약 달력 연도 ±1·월 1~12·시설 목록으로 제한(무한 주소 공간 차단) ⑤ 캐시 TTL: getFaculty·facultyNames·getReservations 1일, getPosts 1시간(짧은 데이터 TTL이 페이지 TTL을 끌어내리던 것), 태그 'site'+'posts'/'faculty'/'reservations' ⑥ 정규형이 아닌 id(2420.0, 02420…)는 DB 조회 없이 404 ⑦ 예약 폼이 키 입력마다 `/api/reservations`를 부르던 것 → 시설·날짜·시간 바뀔 때만 ⑧ 홈 영상 회전: 탭 숨김·화면 밖·prefers-reduced-motion·saveData에서 정지 ⑨ 관리자 링크 prefetch 끔, 번역 보완 호출 브라우저당 하루 1회.
- **보안**: `CRON_SECRET`을 Vercel Production·Preview에 CLI로 설정하고 두 cron 라우트는 Bearer 필수(없으면 503, 불일치 401; vercel-cron UA 허용 제거). 관리자 페이지마다 `requireAdmin()`(React cache, 실패 시 null — 레이아웃이 로그인 화면). 미들웨어: `/admin/:path*`·`/adm/:path*` 매처 추가(점 경로 우회 차단), 옛 주소 리다이렉트의 PostgREST 필터 입력 검증(`[A-Za-z0-9_]`)+3초 타임아웃. 예약 API: 시설·날짜·30분 슬롯(06~24시) 검증, GET 충돌 조회 검증+제한, DB 오류 문구 숨김. 보안 헤더(nosniff·Referrer-Policy·X-Frame-Options SAMEORIGIN), x-powered-by 제거, robots에서 관리자 주소 제거, sg_lang 쿠키 secure/lax, 업로드 확장자 허용 목록(클라이언트), 옛 `.github/workflows/unpack*.yml`(zip 올리면 저장소 전체 덮어쓰기) 3개 삭제, 예약 승인 시 겹침 검사.
- **정확성·운영**: DB 오류가 404·빈 결과로 캐시되던 것(getPost·getFacultyOne·getFaculty·getAdjacent·getPage·사이트맵) → 오류는 throw해 ISR 이전 페이지 유지(없는 행 PGRST116만 null). 옛 글 45건의 닫히지 않은 태그가 React hydration 오류(#418, 클라이언트 재렌더)를 내던 것 → `lib/html-normalize.ts`(parse5, 표시할 때만). 관리자: `app/admin/error.tsx`, 저장 결과 `?note=`(번역 실패·이미 삭제된 글), 삭제 확인창(교수·배너·페이지 되돌리기·URECA), 저장 버튼 중복 클릭 방지(SubmitButton), URECA 목록/CSV 1,000건 초과 페이징(1,162건 중 162건 안 보이던 것), 투명 PNG 업로드가 검정 배경 JPEG로 바뀌던 것, 요약의 HTML 엔티티. 백업: listMedia 1,000개 초과 페이징, 해시에서 view_count 제외('변경 없음' 판정이 실제로 동작), `usedElsewhere`(교수 사진·배너·페이지·홈 설정·휴지통 참조 파일은 지우지 않음). 번역: 보완 순환(실패 글이 자리를 독점하지 않게)·translate-all 쿼리 오류 500·Claude 경로 실패 시 무료 번역기로·긴 본문 chunk 번역·교수명 교정/로마자 오탐(서강대 홍길동, 신입생…) 수정·`(` 경계. 알림 메일 실패 로그·8초 타임아웃. 폼 오류 메시지 코드화(ko/en). ?q 배열 500, 범위 밖 page → 마지막 쪽, 점 든 로케일 500 → 404, 사이트맵 중복, 국영문 문구(대학원 열유체 교과목 영문, 교과과정 주석, 건물명 **Ricci Hall**로 통일 — 서강대 물리·전자공학과 영문 표기 기준, lib/buildings.ts·Footer·glossary) 등.
- **책임자가 해야 할 것(코드로 불가) — ✅ ①②는 2026-10-14 Claude in Chrome 대행으로 완료(아래 '2026-10-14 운영 DB 작업 결과'), ③은 조치 불필요로 확인**: ① Supabase › Authentication › Providers › Email › **"Allow new users to sign up" 끄기** — 지금은 누구나 가입만 하면 authenticated 역할로 예약 연락처를 REST로 전부 읽을 수 있음(#101) ② Supabase SQL Editor에서 `supabase/schema_v7.sql`(en_verified — 미적용 확인됨)과 새 `supabase/schema_v9.sql`(예약 연락처 열 제한·URECA 재제출 soft-supersede·anon insert 검증·search_path·인덱스·site_settings 읽기 제한·reset_sequences) 순서대로 실행 ③ Resend 발송 도메인(OPERATIONS 참고). — 2026-10-14: 이 세 가지를 Claude in Chrome이 대신 하도록 명령문을 책임자에게 전달함(SQL은 타이핑하지 않고 GitHub raw 주소에서 복사→SQL Editor에 붙여넣기, 적용 뒤 `supabase/verify_v9.sql`을 실행해 전 행 ok=true 확인 — v7·v9·verify_v9는 컨테이너의 Postgres 16에 Supabase 역할·`auth.jwt()/role()`·storage를 흉내 낸 임시 DB를 만들어 schema.sql→v3→v4→v6→v7→v8→v9 체인을 실제로 적용하고 anon/authenticated/service_role 역할 시험 14건(API 컬럼 insert 성공, id·created_at 지정/시설 밖/15분 단위/과거/approved/term 오류는 42501, 관리자 아닌 로그인 사용자 0행, replace RPC→superseded, site_settings home만, increment_view 비공개 글 무시, reset_sequences는 service_role만)을 통과시켜 검증함(2026-10-14), 마지막에 실제 예약 신청 1건으로 anon insert가 42501 없이 통과하는지 시험 후 /adm에서 삭제). 책임자가 Supabase 액세스 토큰(dashboard/account/tokens)을 Claude 환경변수 `SUPABASE_ACCESS_TOKEN`으로 넣어 주면 이후 SQL은 세션에서 Management API(`POST /v1/projects/{ref}/database/query`)로 직접 실행할 수 있다.
- **2026-10-14 운영 DB 작업 결과(Claude in Chrome 대행, 보고서를 세션에서 대조 완료)**: "Allow new users to sign up" OFF(Email 제공자 ENABLED·Confirm email ON 유지) · v7·v9 "Success. No rows returned" · verify_v9 10행 전부 true(세션의 로컬 결과와 detail까지 일치) · 실제 예약 신청 1건 `POST /api/reservations` 200 → /adm에서 삭제(anon insert 정책·컬럼 grant가 정상 신청을 막지 않음을 운영 DB에서 확인) · Resend API 키는 `sogang-me-vercel` 1개뿐(옛 키 이미 없음) · Security Advisor Errors 0 / Warnings 13. 세션에서 anon 키로 REST 재확인: `reservations?select=contact` 401, `site_settings` key=home만, `ureca_applications`·`admins` 빈 배열, **media 버킷 목록(`POST /storage/v1/object/list/media`)은 anon이 조회 가능(파일 경로·metadata 노출) → v10에서 차단**. Chrome 자동 조작에서는 Ctrl+V 붙여넣기가 안 먹어 GitHub raw 원문을 편집기에 통째로 주입(SHA-256 일치 확인)했다 — 다음에도 같은 방식이면 된다. SQL Editor에 저장 안 된 "Untitled query" 3개가 남아 있는데 무해.
- **다음 책임자 작업: `supabase/schema_v10.sql` 실행 → `supabase/verify_v10.sql`로 확인(13행 전부 true)** — Advisor 경고 13건 중 4건 해소: `ureca_dedupe()` 3건(리포의 어떤 파일도 만들지 않고 코드도 부르지 않는 수동 생성 함수 — 실행 권한을 service_role로 좁히고 search_path 고정; verify 11행 detail이 정의 앞부분을 보여 주므로 불필요한 함수면 `drop function public.ureca_dedupe();`를 따로 실행) + media 버킷 목록 조회 1건("media public read" 정책 제거 — 공개 파일 URL `/storage/v1/object/public/media/…`는 정책과 무관하고, 목록·삭제는 관리자 정책 "media admin write"·service role이 담당). v10·verify_v10도 로컬 임시 DB에서 체인 적용 뒤 시험(anon 목록 0행·관리자 1행·관리자 삭제/업로드 가능·두 번 실행·함수 없는 프로젝트) 통과. 남는 9건은 의도된 상태: `is_admin()` 4건은 RLS 정책 평가에 EXECUTE가 필요, `increment_view`·`withdraw_conflicted_reservation`·`replace_ureca_application` 4건은 공개 API가 anon 키로 호출(→ 아래 v11), Leaked Password Protection 1건은 유료 플랜 기능.
- **v11 계획(다음 코드 배포에 묶어서, 10/15 Hobby 판정 뒤)**: `app/api/view`·`reservations`·`ureca` 세 라우트의 RPC 호출을 service role 클라이언트로 바꾼 코드를 **먼저 배포한 뒤** SQL로 anon·authenticated의 EXECUTE를 회수(increment_view·withdraw_conflicted_reservation·replace_ureca_application) — REST 직접 호출로 조회수를 부풀리거나 남의 pending 예약·지원서를 건드리는 경로가 닫힌다. 순서가 바뀌면 조회수·레이스 정리·재제출 대체가 조용히 멈춘다.
- **보류(의도적)**: 게시판 목록 정적화(#3, 쪽 번호를 경로로 옮기는 큰 변경), `<html lang>` 서버 렌더(#54, 루트 레이아웃 분리 필요), 본문 HTML 새니타이즈(#25, 작성자는 관리자뿐), 조회수 RPC anon 제한(#28 → 위 v11 계획), 데이터 캐시 no-store(#99 — Next 15는 fetch를 캐시하지 않아 자동 해소, 배포 후 ISR 쓰기로 확인), low 17건(스크래치 audit-result.json).
- **배포·확인(10/13 23:5x KST, 커밋 616ecdb)**: 시행착오 — ① 첫 커밋(aca4ba6)이 `git add` 경로 오류(.github 삭제됨)로 워크플로 삭제만 담은 채 main에 올라감 → 3720c79로 본문 재커밋 ② `ignoreCommand`가 얕은 클론에 없는 이전 배포 SHA로 `git diff`를 돌려 빌드 Error → 1ac71c8 ③ ignoreCommand 256자 제한으로 또 Error → `scripts/vercel-ignore.sh`로 분리(616ecdb) 성공. 그 사이 main은 Next 15 업그레이드+문서(99b67a2)로 동작 중이었음. 배포 후 확인: 보안 헤더 3종 응답, cron 무인증·UA 흉내 401 / Bearer 200, `/ko/faculty` PRERENDER(정적), `?q=a&q=b` 200, 비정규 id 404, `/admin/x.y` 404, robots에 관리자 주소 없음, WAF 챌린지(429) 유지, 예약 API 검증(25:00 → not_half_hour), 구글 인증 메타 유지, 게시글 hydration 오류 0.
- **다음**: 10/15 09:30 KST 예약 판정(send_later) — 이번 배포의 캐시 재생성분(CPU ~10분·ISR 쓰기, Next 15라 데이터 캐시 쓰기 없음)을 빼고 Oct 13 하루를 판단.

## 완료 (2026-10-12) — 영문 페이지 검색 정보(제목·설명·hreflang) (책임자: "구글에서 영어로 검색하면 영어 버전이 나와야 하는데 한글로 나옴")
- **원인**: 모든 페이지(국문·영문)가 루트 레이아웃의 제목 하나("서강대학교 기계공학과 | Sogang Mechanical Engineering")와 국문 섞인 설명을 같이 썼고, canonical·hreflang이 없었다. 구글봇(미국 IP)은 `/`에서 `/en`으로 보내져 영문 본문을 읽지만 제목은 한글로 표시됨.
- **조치**: `lib/seo.ts`(pageMeta·navLabel·plainExcerpt·siteJsonLd) + `lib/i18n.ts` siteName·siteTitle·siteDesc. `app/[locale]/layout.tsx` generateMetadata로 언어별 기본 제목·템플릿·설명·og(영문: "Department of Mechanical Engineering | Sogang University", 하위 "X | Mechanical Engineering, Sogang University"). 모든 공개 페이지에 generateMetadata — 메뉴 이름·게시글 제목/요약·교수 이름/연구실로 제목·설명, canonical(자기 언어 주소), hreflang ko/en + x-default(홈은 `/`, 나머지는 국문). 홈에 WebSite JSON-LD(사이트 이름 '서강대학교 기계공학과' — 구글 사이트 이름은 도메인당 하나). 루트 레이아웃의 제목 템플릿은 제거(언어별 기본 제목 뒤에 국문 이름이 또 붙던 것, 관리자 제목 중복도 같이 해결). `getPost`·`getFacultyOne`은 React cache로 메타데이터·본문 중복 조회 방지.
- **Search Console 확인(책임자가 Claude in Chrome으로, 10/12)**: 속성 `https://me.sogang.ac.kr/`(sgmeoffice 계정) 정상. `/`는 색인됨, `/en`은 '사용자가 선택한 표준이 없는 중복 페이지'로 미색인(마지막 크롤링 10/12 03:40 — 위 수정 전). 원인: 구글봇(Accept-Language 없음·미국 IP)이 `/`에서 `/en`으로 307 → 구글이 `/`와 `/en`을 같은 페이지로 묶음. **조치**: 미들웨어에서 Accept-Language를 보내지 않는 클라이언트(검색 로봇)는 국문(`/ko`)으로(사람 브라우저는 항상 보내므로 기존 판별 그대로 — 로컬 7가지 경우 확인). 두 주소 색인 생성 요청은 책임자 측에서 완료, 배포 후 한 번 더 요청 권장. → 배포 후 재요청 완료(10/12 14:32·14:36 실제 URL 테스트): `/`는 국문 홈·표준 `/ko`로 인식, `/en`은 표준 `/en`·'색인 생성 가능', 둘 다 우선 크롤링 대기열. 색인 상태(`/en` 중복 페이지)는 재수집 후 바뀜. Search Console의 사이트맵 '일시적인 처리 오류' 표시는 구글 쪽 일시 상태 — 사이트맵은 정상(200, 4,794개 주소, 0.4초).
- **남은 것**: 구글 반영은 재수집 후(수일~수주). Search Console › URL 검사에서 `https://me.sogang.ac.kr/en`·`/` 색인 생성 요청 권장. 검색 결과 위쪽 '사이트 이름' 줄은 도메인 단위라 영어 검색에서도 국문일 수 있음. `<html lang>`은 정적 HTML에선 ko, 브라우저에서 SetLang이 en으로 바꿈(구글은 lang 속성을 언어 판별에 쓰지 않음 — 근본 수정은 루트 레이아웃을 [locale]로 옮기는 큰 개편이라 보류).

## Vercel 토큰 직접 조회 (2026-10-13 17:45 KST~) — VERCEL_TOKEN 설정 완료, 이 세션부터 바로 적용됨
- 사용법: `npm i -g vercel` 후 `vercel usage --scope sg-office --since YYYY-MM-DD --breakdown daily [--json]`(PDT 하루 = KST 16:00~16:00; CDN Requests는 Pro 정액이라 usage JSON에 0으로 나옴 → 요청 수는 metrics로), `vercel metrics vercel.request.count -a count --scope sg-office --project sogang-me --prod --since … --granularity 1d --group-by wafAction|asnName|route|botName [--filter 'wafAction:allow']`, `vercel metrics vercel.function_invocation.function_cpu_time_ms -a sum --group-by route`, `…fot_total_bytes -a sum`, `vercel firewall rules list --scope sg-office --project sogang-me`. metrics는 UTC 날짜 구간.
- **요청 수(UTC 일)**: 10-10 153K · 10-11 173K · 10-12 70K(챌린지 규칙 적용) · 10-13 09시간 11.3K. 10-13 허용 9,242건 중 예약 페이지 5,317건·Microsoft 5,651건(=Azure 스크레이퍼, 17:14 KST 규칙으로 이제 Deny) → **스크레이퍼 제외 허용 트래픽 ≈ 하루 1만 건(월 30만, Hobby 30%)**. 봇: googlebot 172·oai-searchbot 50·baidu 45·bing 31·naver 15(9시간).
- **CPU(route별)**: 10-12 UTC 게시글 상세 10분(배포 후 캐시 재생성) · 예약 2분(스크레이퍼) · 나머지 1분 남짓 → 10-13은 게시글 34초 + 예약 약 2분. 재생성·스크레이퍼 빼면 하루 1~2분(월 30~60분, Hobby 4시간의 13~25%). 배포 1회당 약 10분·Origin 200MB·ISR 쓰기 1.7만이 추가로 든다.
- **Origin 전송**: 게시글 197MB(10-12, 재생성)·예약 49~97MB(스크레이퍼) 외에는 하루 10~20MB → 월 0.5GB 안팎. **함수 호출**: 10-13 예약 5,319 외 약 900건/9시간 → 하루 2.5K.
- **결론(잠정)**: 스크레이퍼 차단이 유지되면 Hobby 한도 안(각 항목 5~30%). 10/15 09:30 KST 예약 확인(send_later trig_017mirKYAUuMTVUVMpdgg1YM)에서 Oct 13(PDT) 하루로 최종 판정 → 책임자가 16:00 전 하향.

## 테스트 (2026-10-13) — 로봇 차단 후 하루치로 재판정: 10/15 갱신은 Pro 유지 (책임자가 Claude in Chrome으로 수치 제공)
- **Firewall Past Day(10/12 11:33~10/13 11:33 KST)**: Allowed 35.5K(차단 전 174.3K → -80%), Challenged 22.4K(= `/v2/bbs/board.php` 12.1K + `download.php` 10.6K, 사용량 미집계), Denied 455. 다음 상위 경로 `/ko/reservation` 3.1K · `/en/reservation` 1.4K(영문 예약 페이지 하루 1.4천 회 — 로봇 추정, 예약 페이지는 searchParams 때문에 요청마다 렌더링) · `/ko` 1.1K. 상위 UA는 Chrome/133 맥·리눅스·윈도우 각 4.4~4.6K, Android Pixel 9·CPH2653 각 2.8K로 균일(위장 봇, 일부는 챌린지된 쪽일 수 있음).
- **Usage "Oct 12"(PDT 기준 = KST 10/12 16:00~, 확인 시점까지 약 19시간)**: CDN Requests 32.34K · Function Invocations 17.8K · Fluid Active CPU 14분 · Fast Origin 348MB · Provisioned Memory 4.46GB-hr · Fast Data 364MB · ISR 쓰기 16.72K/읽기 12.24K. 30일 환산: CDN 107만~122만(Firewall/Usage 기준, 한도 100만) · 호출 약 67만(✓) · CPU 약 9시간(한도 4시간) · Origin 약 13GB(10GB) · 메모리 47%·데이터 14%·ISR 읽기 46%(✓). ISR 쓰기가 평소(2.8K/일)의 약 7배 — 10/12 배포 여러 번으로 캐시가 비워져 다시 만드는 중이라 CPU·Origin은 부풀려진 값. 평상시 값은 배포 없는 며칠 뒤 측정.
- **예약 페이지 분석(10/13 16:59, Past Day)**: `/ko/reservation` 약 3.8K·`/en/reservation` 약 2.4K/일 중 97% 이상이 AS Microsoft Corporation(Azure 20.245.x·52.225.x·104.209.x 등), UA는 Chrome/133.0.0.0(리눅스·맥·윈도우)·Version/16.0 Safari 돌려쓰기 — 1년 반 된 버전의 고정 UA라 스크레이퍼 확실. 사람은 Sogang University AS 34·KT 10 정도. 사이트 전체 상위 UA(Chrome/133 ×3, 각 4.5K)도 같은 봇으로 추정. Bot Protection은 Log 모드로 켬(Audit Log 'version #1', 다른 설정 그대로).
- **규칙 적용 완료(10/13 17:14 KST, Audit Log version #2)**: 대시보드 Custom Rule 'Azure 스크레이퍼 차단' — 4묶음 모두 AS 8075 AND (경로 /ko/reservation 시작 | /en/reservation 시작 | UA에 Chrome/133.0.0.0 포함 | UA에 Version/16.0 Safari 포함) → Deny. 3·4번은 경로와 무관하게 사이트 전체 적용(의도: 같은 봇이 사이트 전체에서 이 UA를 씀). 사람·Bingbot(UA에 bingbot) 영향 없음. 적용 직후 1시간은 차단 0건 — 이 봇은 오전~점심에 몰려 들어오고 이후 거의 없음(같은 시간 Microsoft 요청 18건은 일반 페이지, 다른 UA라 통과). 효과는 다음 날 규칙별 Denied로 확인.
- **Vercel 직접 조회(10/13 책임자: "매번 크롬 확장에 붙여 넣어야 하나")**: 컨테이너에서 api.vercel.com 접속 가능(토큰 없이 403 missingToken 확인). Vercel CLI(`npx vercel`, 63.x)에 `usage --from --to --breakdown daily`, `firewall overview / traffic list / traffic inspect / rules add --condition … / publish` 있음 → 책임자가 Vercel 토큰('claude-code', SG office 팀 범위·만료 없음 — 10/13 책임자 결정: Claude 계정째 인수인계하므로 만료·폐기 절차 없이 단순하게)을 Claude Code 환경 설정의 Network secrets(없으면 환경 변수 `VERCEL_TOKEN`)에 넣으면 **새 세션부터** 직접 조회·설정 가능. 요금제 변경(하향)은 책임자가 직접.
- **판단**: 10/15 Pro 자동 갱신 유지(단, 10/15 오전 Firewall Past Day + Usage 'Oct 13'이 하루 안전선 — CDN·호출 2.7만, CPU 6분, Origin 270MB — 안이면 갱신 전 하향 가능). 다음: ① Bot Protection Log 모드로 켜서 남은 위장 봇 규모 확인 + 예약 페이지 접속자 확인(책임자 측 Claude in Chrome) ② 로봇이면 챌린지(켜기 전 `/api/cron/` Bypass 규칙) + 필요 시 예약 페이지를 캐시 가능 구조로 ③ 배포 없는 1주 측정 → 11/12쯤 최종 판정, 11/15 16:00 전 하향. 측정 기간 중 배포를 몰아서(다음 코드 반영 때 Next.js 14.2.35 보안 패치 동반 예정).

## 판정 (2026-10-12) — 10월은 Hobby 하향 불가, Pro 유지 (책임자가 Usage PDF 제공)
- **실측(Usage, 기간 Sep 27–Oct 12 = 9/27 16:00 KST부터, 대시보드 날짜 경계는 미국 태평양시 자정 = KST 16:00. 출력 10/12 10:30 KST라 실제 약 14.75일분)**: CDN Requests(옛 Edge Requests) 1.52M · Function Invocations 587.82K · Fluid Active CPU 3시간(금액 $0.50 → 약 3.2시간) · Fast Origin 4GB · Fast Data 18GB · Provisioned Memory 49.15GB-hr · ISR 쓰기 40.7K/읽기 255.08K.
- **30일 환산 vs Hobby 한도**: CDN 요청 약 309만(한도 100만, 3.1배) · 함수 호출 약 120만(1.2배) · CPU 약 6.5시간(4시간, 1.6배) · Origin 약 8.1GB(10GB의 81%) · 메모리 28% · 데이터 전송 37% · ISR 쓰기 41%·읽기 52%. → Hobby로 내리면 주기 시작 후 약 10일 만에 중단될 수준이라 **하향하지 않음**(10/15 Pro 자동 갱신, 인프라 사용 약 $7/월로 포함 크레딧 $20 안).
- **9/26 조치 효과(하루 평균, 9/15~26 대비)**: 함수 호출 6.7만→4.0만(-41%), CPU 38분→13분(-65%) — 코드 쪽 절감은 효과. 반면 **CDN 요청 5.2만→10.3만(2배)**, 데이터 전송 2.3배, ISR 읽기 +51% — 9/27 이후 배포 0회라 코드 변화가 아니라 들어오는 요청 자체가 늘어남. 사람 첫 방문 1회 = Vercel 요청 12~14건(문서 1·스크립트 7·CSS 1·로고 이미지 3~5), 이후 페이지 이동 1~2건(실사이트 측정) → 하루 10만 건은 학과 홈페이지 방문자만으로는 과함 → **검색·수집 봇 비중이 클 것으로 추정(미확인)**.
- **조치(이 커밋)**: ① 없는 주소 404를 캐시(`app/[locale]/[...rest]` generateStaticParams+revalidate) — 기존엔 `/data/file/…`(옛 홈페이지 파일 주소)·`/ko/없는주소` 같은 404가 매번 `private, no-store`로 새로 렌더링됐음(실사이트 확인). 로컬: MISS→HIT ② robots.txt `Disallow: /*?`(+`Allow: /_next/`) — 쪽 번호·검색·예약 달력 월 이동(끝없음)·교수진 필터·언어 전환 등 동적 주소를 준수 크롤러가 긁지 않게. 게시글은 사이트맵으로 수집.
- **Firewall 트래픽 분석(책임자 PDF, 10/12 10:57 KST 기준 Past Day)**: Allowed 174.3K(9/27~10/12 평균 10.3만/일보다 더 늘어남), Denied 404(DDoS 완화). 24시간 내내 15분당 1.5~2.5K로 평탄 — 사람 트래픽이면 새벽에 크게 줄어야 함. 상위 경로 `/v2/bbs/board.php` 18.1K · `/` 17.1K · `/ko` 16.7K · `/v2/bbs/download.php` 16.1K — download.php는 미들웨어가 `/`로 308, `/`는 `/ko`로 307이라 봇 요청 1건이 3건이 됨(세 수치가 거의 같음). 상위 UA 5개(Android 14 23127PN0CC · iPhone OS 18_4 · 18_6 · Pixel 8 Pro · SM-S938B)가 각 16.0~16.5K로 균일 → 기종 이름을 돌려 쓰는 봇. JA4 1위 `t13d1516h2_8daaf6152771_d8a2da3f94cd` 162.1K(93%, 크롬 계열 TLS) — 아이폰 UA인데 사파리 TLS는 상위에 없음 = 위장(실제 아이폰 방문은 하루 1.4K 미만으로 추정). ASN: KT 33.2K · SK브로드밴드 20.6K · LG 14.6K(주거용 프록시로 추정) · Liasail Global Hongkong 13.0K · Datacamp 10.3K(호스팅). 상위 IP는 분산(1위 206.42.109.58 2.5K, Googlebot 66.249.72.x 각 ~350).
- **결론·권장 조치**: 옛 홈페이지 주소를 도는 프록시 기반 스크레이퍼가 대부분. JA4로 막으면 일반 크롬 사용자도 막히므로 금지. 책임자에게 WAF 사용자 규칙(대시보드, 배포 불필요) 안내 — `Request Path starts with /v2/bbs/ OR /bbs/ → Challenge`(사람은 자동 통과 후 기존 리다이렉트, 봇은 차단, 챌린지된 요청은 CDN 요청·전송량 미집계). vercel.json `routes`+`mitigate`로도 가능하나 Next.js 라우팅과의 상호작용(챌린지 통과 후 진행)이 불확실해 대시보드 규칙을 택함. 적용 후 Past Day 재확인 → 남는 봇은 Bot Protection(켜기 전 `/api/cron/` Bypass 규칙 — vercel-cron은 검증 봇 목록에 없음).
- **적용(10/12, 책임자: "알아서 해봐")**: 이 세션에서 Chrome 연결이 실패해 대시보드 대신 `vercel.json`의 `routes`에 WAF 규칙을 넣음 — `{"src": "^/(?:v2/)?bbs(?:/.*)?$", "mitigate": {"action": "challenge"}, "continue": true}`. 옛 게시판·첨부 주소(`/bbs/…`, `/v2/bbs/…`)만 챌린지, 통과한 브라우저는 `continue`로 기존 미들웨어 리다이렉트까지 진행. 규칙을 끄려면 이 항목을 지우고 배포(대시보드 규칙과 별개라 Firewall 화면의 Custom Rules 숫자에는 안 보일 수 있음).
- **이전 다음 할 일(완료)**: 책임자에게 Vercel › 프로젝트 sogang-me › Firewall › Traffic(최근 24시간)을 User Agents·Request Paths별로 캡처 요청 → 불필요한 봇은 **WAF 사용자 규칙으로 차단**(모든 요금제 무료, 차단·챌린지된 요청은 CDN Requests·전송량에 안 잡힘 — Vercel 문서 확인). Bot Protection 관리 규칙은 검증된 봇(Googlebot·Bingbot·naverbot(Yeti)·kakaotalk-scrap 등)을 제외하지만 Daum 수집기와 **Vercel Cron(/api/cron)**이 챌린지될 수 있으니 켤 때 `/api/` 우회 규칙 먼저, Log 모드로 먼저 볼 것. 사람 방문·주요 검색엔진이 대부분이면 Hobby(월 100만)는 이 사이트에 구조적으로 작음 → Pro 유지 또는 큰 구조 변경 중 결정 필요. 11월 판정은 11/12경(11/15 16:00 갱신 전).

## 진행 (2026-09-26) — Vercel 무료(Hobby) 복귀 준비 (책임자: "무조건 무료로 운영하는 게 목표", "다음 달 결제 전에 Hobby로 내리려는데 가능할지")
- **현황(Usage PDF, Pro 주기 9/15 16:00~10/15)**: 9/15~9/26(약 11일) 엣지 요청 583K · 함수 호출 750K · Fluid Active CPU 7시간 · Provisioned Memory 42.7GB-hr · Fast Origin 3GB · Fast Data 6GB · ISR 쓰기 25K/읽기 128K. 30일로 환산하면 엣지 1.55M · 호출 2.0M · CPU 19시간 → **Hobby 한도(엣지·호출 1M, CPU 4시간)를 넘는 추세**(대부분 9/25 캐시 수정 전 기간이고, 9/25에는 배포·일괄 작업이 많았음). 8/17~9/16 Hobby 때 실제 1.6M/2.1M/12h로 중단.
- **조치(이 커밋)**: ① 미들웨어 matcher에서 `/ko`·`/en` 경로 제외(`?setlang` 요청만 유지) — 페이지·RSC 요청마다 붙던 미들웨어 호출 제거 ② `components/Link.tsx`(next/link 래퍼, prefetch 기본 끔) — 공개 화면 링크 64곳, 홈 한 번 열 때 나가던 미리 요청 0건(로컬 측정), 클릭 이동은 RSC 1건으로 그대로 ③ 시간 기준 ISR: 게시글 상세 1일→1주, 고정 페이지·교수진 1시간→1일(저장 때 즉시 갱신은 그대로). 로컬 확인: `/`→/ko, `?setlang` 쿠키, `/adm`, `/admin` 404, 옛 URL 308 모두 정상.
- **함수 최대 실행 시간**: Fluid compute 사용 중이라 Hobby도 최대 300초 — 백업(300초) 그대로 가능. Cron은 Hobby도 하루 1회면 가능(현재 2개 모두 하루 1회). GitHub 계정 sgmeoffice-hub는 조직이 아닌 개인 계정이라 Hobby 연결 제한에 해당 없음.
- **다음 할 일**: 9/27~10/10 일별 사용량(Usage › Daily, 제품별)을 받아 일 평균이 엣지·호출 3.3만 건, Active CPU 8분 이하인지 확인 → 넘으면 게시판 목록 정적화(`/board/[board]` searchParams 제거), 조회수 API(`/api/view`) 축소 등 추가 절감 → 여유가 있으면 **10/13~14에 Hobby로 하향**(하향은 즉시 적용, 10/15 16:00 갱신 전). 배포(main 푸시)마다 ISR 캐시가 비워지므로 Hobby에서는 배포 횟수를 줄일 것.
- **옛 파일 사본 완료(9/26)**: 수동 실행을 이어 가 `legacyDone: true`, 실패 0(공개 버킷 전체를 키 순서로 끝까지 훑음; 카운터 3,051은 첫 시간 초과 실행분이 집계되지 않은 값). 이후 매일 백업은 DB·새 업로드 파일만 — Hobby에서도 1분 안팎. 수동 실행 제한은 시간당 8회 → 2회로 복구.

## 완료 (2026-09-25) — 백업 기능 (자동 백업·휴지통·수정 이력) — 운영 중
- **휴지통(동작 중)**: 관리자에서 글을 삭제하면 행 전체를 Supabase 비공개 저장소 `vault`의 `trash/posts/<id>.json`에 보관하고, 첨부·본문 파일은 지우지 않는다. 관리자 › 백업·휴지통에서 **복구**(같은 번호로 되살림)·**영구 삭제**. 30일 지나면 매일 백업 작업이 파일까지 정리(다른 글이 쓰는 파일은 남김, `lib/media.ts removeOwnMedia`).
- **수정 이력(동작 중)**: 글을 저장할 때마다 직전 행 전체를 `vault/history/posts/<id>/<시각>.json`에 보관(글마다 최근 20개·90일). 글 수정 화면 맨 아래 ‘수정 이력’에서 **이 버전으로 되돌리기**(지금 내용도 이력에 남긴 뒤 되돌림).
- **자동 백업(R2 환경변수 입력 후 켜짐)**: `/api/cron/backup` 매일 04:00 KST(vercel.json). `lib/backup.ts`·`lib/r2.ts`(aws4fetch, S3 서명). R2 버킷 `R2_BACKUP_BUCKET`에 `db/daily/YYYY-MM-DD.json.gz`(DB 표 8개 전체, 압축 약 2MB, 전날과 같으면 저장 생략, 30일) + `db/monthly/YYYY-MM.json.gz`(12개월) + `files/media/…`(Supabase 업로드 파일, 새 것만) + `files/r2/…`(옛 홈페이지 R2 공개 버킷 `R2_MEDIA_BUCKET`=sogang-me-media 서버 간 복사, 8개 동시·실행당 최대 4분, 끝날 때까지 매일 이어서). 상태는 `site_settings` key `backup`. 관리자 대시보드에 이틀 넘게 성공 없으면 경고, 백업 화면에 '지금 백업'·내려받기(관리자만, 5분 서명 주소 `/api/admin/backup/download`). Supabase 전송량: 전체 덤프가 압축 전송 1.2MB → 월 36MB.
  - **필요한 설정(책임자)**: Cloudflare R2 버킷 `sogang-me-backup`(비공개) + API 토큰(Object Read & Write, 대상 sogang-me-backup·sogang-me-media) → Vercel 환경변수 `R2_ACCOUNT_ID`·`R2_ACCESS_KEY_ID`·`R2_SECRET_ACCESS_KEY`·`R2_BACKUP_BUCKET`(=sogang-me-backup) → 재배포. 이 컨테이너의 AWS_* 키는 R2 키가 아님(길이 14).
  - **설정 완료·검증(9/25)**: 책임자가 R2 버킷·토큰(대상 sogang-me-backup·sogang-me-media)·Vercel 환경변수 입력. 라이브 실행 결과 `db/daily/2026-09-25.json.gz` 2.05MB 저장, 관리자 내려받기(302→서명 주소 200)·`scripts/restore-backup.mjs` 미리보기 정상, 서명 없는 접근 400(비공개 확인). 옛 파일 사본은 키 순서로 이어서 복사 중(9/25 기준 1,128개, 실패 0 — 실행당 수백 개, 매일 04:00 자동 계속, 끝나면 `legacyDone`).
  - 시행착오 기록: ① 첫 실행이 함수 시간 초과로 기록 없이 끊김 → 단계별 기록(`stage`)·R2 요청별 시간 제한 ② 서비스 연결의 조회가 Next 데이터 캐시로 읽혀 진행 표시(legacyAfter)가 매번 비어 보임 → `lib/vault.ts serviceClient`에 `cache: 'no-store'` ③ aws4fetch의 Request 경유 전송이 본문을 스트림으로 바꿔 R2가 411(MissingContentLength) → 서명만 하고 원본 바이트로 fetch ④ 큰 파일 복사가 25초 제한에 걸려 멈춤 → 복사는 150초, 실패 파일은 `legacyFailed`에 기록하고 건너뜀(전체를 훑은 뒤 재시도).
  - 수동 실행: 관리자 › 백업·휴지통 '지금 백업', 또는 `curl -H "Authorization: Bearer $CRON_SECRET" https://me.sogang.ac.kr/api/cron/backup`(1시간 2회 제한). **2026-10-13부터 두 cron 라우트는 `CRON_SECRET` Bearer 필수** — 예전의 `-A "vercel-cron/1.0"` 흉내 호출은 누구나 300초 백업·번역을 반복 실행할 수 있어(Vercel 무료 한도) 제거. Vercel › Settings › Environment Variables(Production)에 `CRON_SECRET`(예: `openssl rand -hex 32`)을 **배포 전에** 넣어야 한다(Vercel Cron이 Bearer를 자동으로 붙임). 없으면 매일 03시·04시 cron이 503으로 멈추고 대시보드의 '이틀 넘게 백업 없음' 경고로만 드러난다. 배포 후 확인: 위 curl이 200/429(503 아님).
- **복원**: 사이트 전체 되돌리기는 버튼 없음(실수 방지). `node scripts/restore-backup.mjs <파일.json.gz> [--table posts --id 123] [--apply]` — 기본은 미리보기, upsert로 반영, 끝나면 `/api/admin/revalidate`.
- **같이 고친 것**: 파비콘이 없어 `/favicon.ico` 요청이 `[locale]` 홈 경로로 들어가 매번 500 오류 → 학교 방패 문장으로 `app/favicon.ico`·`icon.png`·`apple-icon.png` 추가, 홈 페이지에 언어 아닌 주소는 404 처리.
- 로컬 E2E(관리자 세션, 비공개 시험 글): 저장→수정 이력 1건→되돌리기→삭제→휴지통 표시→복구→재삭제→영구 삭제→대시보드 알림 모두 통과, 시험 글·이력은 정리함.

## 완료 (2026-09-25) — Supabase 전송량(Egress) 절감: 페이지·조회 캐시가 거의 안 되던 문제
- **발견**: Supabase 무료 플랜 사용량(8/26~9/26) Egress 3.33/5GB(67%). 라이브 응답 헤더를 보니 홈·사이트맵만 캐시(HIT)되고 게시판 목록·게시글 상세·교수 상세·학과소개 등 나머지는 전부 `private, no-store`(MISS) — 방문·크롤러 요청마다 서버가 DB를 다시 읽고 있었다(지난 Vercel 한도 초과에도 기여했을 것).
  - 원인 ① 동적 경로(`[slug]`, `[id]`) 페이지에 `generateStaticParams`가 없으면 Next 14는 `revalidate`가 있어도 매 요청 새로 그린다(빌드 표시 ƒ) ② `searchParams`를 읽는 페이지(게시판 목록 ?page·?q, 예약 ?f·y·m, 교수진 ?field)는 구조상 매 요청 렌더링.
- **조치**: ① 동적 경로 8곳에 `export function generateStaticParams() { return []; }` → 첫 요청 때 만들어 캐시(ISR, 빌드 표시 ●). 로컬 확인: 첫 요청 MISS → 이후 HIT ② 목록·예약·교수 조회 결과를 `unstable_cache`(태그 `site`)로 캐시(`lib/data.ts` getPosts 10분·getFaculty 1시간·getReservations 1시간, `lib/names.ts` facultyNames 1시간) ③ 저장 시 갱신을 `refreshSite()`(`lib/refresh.ts` = `revalidatePath('/', 'layout')` + `revalidateTag('site')`)로 통일 — 관리자 저장·자동 번역·`/api/admin/revalidate` 모두. 예약 신청(`/api/reservations`)은 `revalidateTag('reservations')`+예약 페이지만 갱신 ④ 주기: 게시글 상세 1시간→1일, 홈 10분→1시간, 게시판 목록 1분→10분(목록 조회수만 최대 10분 지연), 예약 30초→1시간(신청·처리 시 즉시 갱신), 사이트맵 1시간→1일 ⑤ 게시글 상세는 보는 언어 본문만 조회(평균 5.8KB→3.2KB).
- **주의(앞으로)**: 새 동적 경로 페이지를 만들면 `generateStaticParams`를 꼭 넣을 것. 라이브 확인은 `curl -sI URL | grep -i x-vercel-cache`(HIT/STALE이어야 정상, MISS가 계속이면 캐시 안 됨). DB를 REST로 일괄 수정한 뒤에는 `/api/admin/revalidate` 호출.
- **백업(→ 아래 '백업 기능' 항목에서 구현)**: 책임자와 설계 합의 — Cloudflare R2 비공개 버킷 `sogang-me-backup`에 매일 DB(원본 5~13MB, 압축 2.2MB) 보관(최근 30일 매일 + 12개월 월별 ≈ 90MB), 매일은 바뀐 것만·주 1회 전체(Supabase 전송량 월 ~60MB), 관리자 업로드 파일은 새 파일만 증분, 옛 R2 파일(게시글이 쓰는 3,229개 1.28GB)은 1회 서버 간 복사, 휴지통(삭제 30일 보관·복구)·수정 이력. 필요: 책임자가 R2 버킷·토큰 생성 후 Vercel 환경변수 `R2_ACCOUNT_ID`·`R2_ACCESS_KEY_ID`·`R2_SECRET_ACCESS_KEY`·`R2_BACKUP_BUCKET` 입력.

## 완료 (2026-09-25) — 사이트 전체 glitch 점검·수정 (책임자: "곳곳에 glitch 있을 것 같은데 홈페이지 쫙 훑으면서 전부 수정", "관리자 페이지도")
- **점검 방법**: 공개 페이지 국/영 264쪽 크롤링(상태 코드·영문 페이지 한글·undefined/NaN 노출·깨진 링크/이미지) → Playwright로 390/1024/1280px 넘침·콘솔 오류 → 표·긴 URL·고정 폭이 있는 게시글 1,012쪽 전수 + 무작위 300쪽 → 관리자 전 메뉴·대표 편집 화면(국/영 게시판 14종, 교수진, 페이지, 예약, URECA, 배너, 설정) 1280/390 + 스크린샷 검토 → 컴파일된 CSS에 없는 Tailwind 클래스 전수 대조.
  - 점검 도구 주의: 모바일 에뮬레이션(isMobile)은 내용이 넓으면 화면을 자동 축소해 innerWidth=scrollWidth가 되므로 넘침이 안 잡힌다 → 폭 390 고정·isMobile 끔으로 측정. 컨테이너 Chromium은 프록시 인증서를 신뢰하지 않아 CDN 폰트(Pretendard)가 안 받아지므로 폭 측정은 로컬 폰트 사본으로(대체 글꼴은 더 넓다).
- **헤더**: 1024~1365px(1280 노트북·배율 125~150% 윈도우)에서 메뉴가 넘쳐 오른쪽 BK21·언어 전환(ENG/한국어) 버튼이 화면 밖으로 잘려 안 보였음 → 전체 메뉴는 1280px 이상(xl), 1280~1439는 메뉴 간격 12px, 그보다 좁으면 햄버거(`components/Header.tsx`). 1024~1920 전 구간 확인.
- **영문 페이지 한글 제거**: 작성자 '최고관리자'(옛 게시판 기본 계정명)·'기계공학과' → `authorLabel`(국문 '기계공학과'/영문 'Dept. of ME'), 캡스톤·학술제 조원·지도교수, 예약 달력 예약자 → `peopleEn`(교수는 교수진 표 공식 영문 이름 `koNamesToEn`, 학생 이름은 로마자 `lib/romanize.ts` — 게시글 번역과 같은 관례: 표리원 → Riwon Pyo, 진우 → Jinwoo, 성씨로 시작하는 2~3음절만, 흔한 낱말 제외). 남은 한글은 로고 문구·언어 버튼·첨부파일 이름뿐.
- **최신 소식 태그 색(책임자 요청)**: 테두리만 있던 게시판 칩을 게시판별 배경색으로 — 12개 게시판 모두 다른 색(`lib/board-colors.ts`, 흰 글자 대비 4.9:1 이상, 가장 가까운 두 색도 ΔE 21 이상). 카드형 목록의 게시판 태그(`PostCard`)도 같은 색.
- **적용 안 되던 스타일 21곳**: 색 토큰(var())에 투명도(`bg-sg-mist/60` 등)를 붙인 클래스는 CSS가 아예 생성되지 않음(CLAUDE.md 주의사항) → rgba 임의값·단색으로. 복원된 의도: 히어로 4대 분야 띠의 어두운 칸·구분선·호버 빨강, 영상 재생 버튼 빨간 원, 오늘 날짜 표시, 고정글 행, URECA 선택 강조, 관리자 대기 항목 테두리·배경 등. `sg-gray4/gray5` 토큰이 tailwind 설정에 없어 적용 안 되던 것 등록, `bg-white/12`(비표준 투명도) → `bg-white/[.12]`.
- **모바일 가로 넘침(390px)**: 16/258쪽이 넘쳤음(교과과정·전공능력·URECA·교수진 목록 + 표/긴 URL이 있는 옛 글 약 6%) → 본문 표를 렌더링 때만 가로 스크롤 상자로 감쌈(`wrapTables`, DB는 그대로), 긴 URL 줄바꿈, 옛 글 인라인 width·`white-space:pre` 무력화, 교수 카드·URECA 지망 줄 `min-w-0`, 첨부파일 긴 이름 줄바꿈, 제목 긴 낱말 줄바꿈. 재측정: 고정 페이지 138쪽·게시글 표본 300쪽·문제 글 전부 0건(1024/1280도 0건).
- **기타 공개 화면**: 하위 메뉴 탭 줄에서 선택된 탭이 화면 밖에 잘리던 것 → 처음에 현재 탭으로 스크롤(`components/TabScroll.tsx`, `aria-current`). 404가 머리글·바닥글 없이 뜨던 것 → `app/[locale]/not-found.tsx` + `[...rest]`(사이트 틀 안에서, 두 언어).
- **관리자**: 모바일에서 모든 화면이 672px로 넓어지던 것(상단 메뉴 줄이 격자 폭을 밀어냄 → `grid-cols-1`/`minmax(0,1fr)`), 게시판 관리 페이지 번호가 40여 개 한 줄로 넘치던 것 → 현재±2·처음·끝 + 줄바꿈, 페이지 이동 시 검색어가 사라지던 것 유지, 잘못된 page 값 방어, 목록 표는 폰에서 표만 가로 스크롤.
- **최근 글 영문 재번역(DB)**: 9/1~9/23 관리자 화면에서 올린 19건(2390, 2394, 2395, 2400~2411, 2413~2416)이 옛 무료 번역기 결과라 오역("전기 일반대학원"→Electric, 인지컨트롤스→Cognitive Controls, "26년 하반기"→26th year, 링크 앞뒤 문장 깨짐) → 제목·본문·요약 재번역(태그 100% 동일, 한글 0). 신임교수 부임 글 4건(2396~2399)은 원래 정확해 제외. 원문 확인 필요: 2400 "9월 10일(금)"은 실제 목요일.
- **무료 번역기 보강(`lib/glossary.ts` preKo)**: 번역기에 보내기 전 국문에서 자주 틀리는 표현을 먼저 치환 — 두 자리 연도(26년 하반기/26년도 → 2026), 대학원 입시의 전기/후기 → 봄/가을학기 입학, 회사명(인지컨트롤스·현대모비스·두산에너빌리티·한화오션 등), 교내 건물명. 실측: "Hyundai Mobis new recruitment in the second half of 2026", "2027 Spring Semester General Graduate School Admission Schedule".
- **죽은 링크(DB)**: 뉴스레터 글 1824(옛 홈페이지 newsletter/2016_ver1.php) → 인터넷 아카이브 보관본으로 연결, 1825(테스트 도메인 링크, 보관본 없음) → 안내 문구. 본문의 옛 홈페이지 링크 7종 중 나머지 6종은 미들웨어 리다이렉트로 정상.
- 확인했지만 그대로 둔 것: 학술제 게시판 0건(‘준비 중’ 안내가 뜨는 의도된 상태), 검색어 `%`가 전체 글과 일치, 없는 쪽 번호(page=999)는 빈 목록.

## 완료 (2026-09-25) — 영문 번역 누락 원인 제거 + 자동 보완 (책임자: "영어 페이지에 한글", "429 누락도 자동 보완", "API 비용 없이 무료 번역 유지")
- **원인**: ① 옛 사이트 이관 글 2,200여 건은 관리자 저장을 거치지 않아 번역된 적이 없음(일괄 번역은 보류로만 남아 있었음) ② 무료 번역 코드가 본문 텍스트 조각마다 요청을 보내(글 1건에 수십~수백 요청) Google이 429로 막고, 예비 MyMemory는 하루 한도가 작아 곧 소진 → 번역 실패 → 영문 없이 저장, 재시도 없음. 영어 페이지는 영문이 없으면 국문을 보여 줌.
- **무료 번역 개편(`lib/translate.ts`, `lib/html-segments.ts`)**: 본문을 블록 경계로 나눠 인라인 태그를 ⟦n⟧ 표지로 바꾼 번역 단위로 만들고, `clients5.google.com/translate_a/t?client=dict-chrome-ex`에 POST로 여러 문장을 한 번에 보냄(글 1건 = 보통 1~3요청, 0.5~5초). 429·5xx는 1.5s→4s 재시도(Retry-After 존중) → 실패 묶음만 gtx 단건 → MyMemory. 표지가 어긋나면 인라인 서식만 포기하고 글은 살림. 제목·요약·분류는 한 요청으로 묶음. 번역이 비면 국문을 영문 칸에 복사하지 않음(translate-all·translate-missing도 동일하게 수정).
- **자동 보완(`lib/translate-backfill.ts`)**: 최근 60일 공개 글 중 영문이 빈 칸을 채움. 호출 ① Vercel Cron 매일 03:00 KST `/api/cron/translate`(vercel.json, Hobby에서도 되는 하루 1회; CRON_SECRET Bearer 필수 — 없으면 503, 2026-10-13부터 UA 허용 제거) ② 관리자 화면 접속 시 브라우저 세션당 1회 `/api/admin/translate-missing`(`components/admin/TranslateRetry.tsx`, admin layout에 장착, 채운 게 있을 때만 안내 표시). 행정선생님이 누를 것 없음.
- **교수 이름 교정 보강(`lib/names-core.ts`)**: "Professor Namgeun Kim"처럼 앞 단어가 붙은 이름·"Kim Namgeun was"처럼 뒤 단어가 붙은 이름을 못 고치던 문제 수정(이름 후보 1·2단어를 성에 붙은 쪽부터 맞춤). 회귀 테스트 15건 통과.
- **최신 소식 5건**: 히어로 위젯 3→5건, 행 간격 축소(데스크톱 히어로 한 화면 유지 확인 1024/1280/1440).
- **기존 글 영문 백필 완료(9/25)**: 공개 글 2,253건의 영문 제목·본문·요약 6,478칸을 채움(영문이 비어 있던 칸만, 관리자 입력분 덮지 않음). 방법: 본문을 번역 단위 16,835개(709K자)로 나눠(`lib/html-segments`와 같은 분할) Claude 세션 에이전트 15개가 번역 → 검증기(한글 잔존·표지 수·중첩) 통과 → QA(제목 2,227개 전수, 본문 표본 500개, 인물 이름 통일) → 사이트와 같은 후처리(polishEnglish·enforceNames) → DB. QA 관찰 오류율 약 1%, 수정 135건(학번 'class of'→'entering class of', 전기/후기 졸업 표기, [언론보도]→[Media Coverage], 「」→“”, '오전 12시' 마감→noon 등). 외부 인물 표기 통일: 이정철 Jungchul Lee, 김원정 Wonjung Kim, 최범규 Bumkyoo Choi, 공경철 Kyoungchul Kong 등 20명(공개 표기 확인). 태그 집합 100% 보존(순서만 일부 영어 어순에 맞춰 이동). 원문이 빈 글 본문 110·요약 145칸은 ''로 표시. 라이브 확인: `/en/board/research/2412`·`/en/board/scholarship/2185` 등 상세 제목·본문 영문(남은 한글은 첨부파일 이름뿐).
- **DB를 한꺼번에 고친 뒤 캐시 새로 고침**: 관리자 저장은 자동 갱신되지만 REST 일괄 수정은 저장 동작이 없어 상세 페이지가 최대 1시간 옛 내용(데이터 캐시는 배포를 넘겨 유지됨)으로 남는다 → 관리자 세션으로 `POST /api/admin/revalidate` 한 번 호출(`revalidatePath('/', 'layout')`, 관리자만).
- **결정(9/25 책임자)**: ① 옛 글 휴대폰 번호 25건·학번류 3건 마스킹 — 하지 않음 ② 퇴임·외부 교수 이름 별칭 표 — 만들지 않음 ③ 우수/최우수논문상 영문 표기 — 따로 정하지 않음(현행 유지)
- **사진 없는 글의 자동 표지(`lib/placeholder.ts` coverFor)**: 영문 페이지에서도 국문 제목으로 그리던 것을 로케일 제목으로(PostCard·NewsRows·BoardViews), 끝 문장부호 제거.
- Claude API 키(`ANTHROPIC_API_KEY`)를 Vercel에 넣으면 무료 번역 대신 Claude 번역(용어집·교수 이름 적용)으로 바뀜 — 책임자 결정으로 당분간 무료 유지.

## 진행 (2026-09-22) — 교수 상세 재배치 + 홈 히어로 최신 소식 위젯
- **교수 상세(`app/[locale]/faculty/[id]/page.tsx`) 재배치** (책임자: "언밸런스한데 시각적으로 좋게"). 원인: `research_ko/en`이 전임 18명 전원 비어 있고 `bio`는 1명뿐이라 오른쪽 본문 칸이 늘 빈 2단이었음. 새 구성: 사진 열 + 프로필(분야 배지·이름·영문명·연구실 강조·연락처 2열·융합연구 그룹·버튼 3개[연구실 홈페이지/이메일/목록]) → research/bio가 있으면 그 아래 → 소속 분야 소개 카드(홈 4대 분야 카드 톤) + 같은 분야 교수진 목록. 명예교수는 분야 블록 대신 "다른 명예교수" 2열 목록. 모바일은 사진(124px)+이름을 나란히. 로컬 스크린샷 검수 완료(김남근·강성원·이철수·조성환, ko/en, 1280/390).
- **홈 히어로 최신 소식 위젯** (학과장 김남근 교수 메일 9/22: "모든 게시판 최신 3건을 첫 화면에 작은 창으로") — 설계 워크플로(3안→심사 2→종합) 결과대로 구현(커밋 62a48dd, 브랜치). `components/HeroVideo.tsx`: 데스크톱(국문 lg+/영문 xl+, 영문은 xl에서 카드 300px·2xl 340px — 340px이면 영문 태그라인이 3줄로 늘어남)은 텍스트 컬럼 오른쪽 유리 카드(bg-black/70+blur, 버튼 줄과 바닥선 정렬), 그 외는 버튼 아래 접힌 `<details>` 한 줄(48px, JS 0). `lib/data.ts` getHomeData에 `latest` 쿼리(published·show_on_home, promo·videos 제외, created_at desc·id desc, limit 3), `lib/i18n.ts` latestTitle/latestSub/latestAll/pinned, page.tsx 학과 소식 섹션 `id="news"`. 정책: 고정글 우선 정렬 안 함(오래된 고정 공지 독점 방지), NEW 칩 없음. 실측: 국문 1024/1280/1440·영문 1280/1440 태그라인 줄 수 위젯 유무 동일(2줄).
- **리뷰 워크플로(4관점 → 발견 22건 → 반박 검증 2명) 결과 반영**: ① 위젯 제목 `block`+`line-clamp-2` 충돌로 말줄임이 안 되던 것(`block` 제거) ② 명예교수에 전임 시절 field가 남으면 '같은 분야 교수진'이 명예교수 전체로 잘못·중복 렌더되던 잠재 결함(명예교수는 `area` 무시 + `saveFaculty`에서 category=emeritus면 field=null) ③ '전체 소식 →' 앵커를 next/link 대신 순수 `<a>`(30초 뒤 클릭마다 RSC 재요청 방지) ④ 위젯 Link `prefetch={false}`(홈 진입당 엣지 요청 +3 방지) ⑤ 모바일 시트 하단 링크 44px ⑥ 분야 배지 글자색 잉크색(주황 대비 3.75:1 미달) ⑦ 소소한 것: 분야 카드 아이브로 축약, 같은 분야 목록 제목 중복 제거, 명예교수 목록 보조 줄 영문 이름 통일, 연락처 break-all→이메일·URL만, 새 창 링크 sr-only. 반박된 지적 2건(부제 줄바꿈, 제외 게시판 정책)은 미반영.
- **교수 영문 이름 자동 교정(9/24, 책임자: 번역이 이름을 'Seok-Hwan Jeong'·'Shin Chung-soo'로 씀)**: `lib/names.ts`가 faculty 테이블(name_ko/name_en, lab)을 10분 캐시로 읽어 ① 번역 프롬프트에 원문 등장 교수만 용어집으로 추가 ② 번역 결과를 `lib/names-core.ts` `enforceNames`로 후처리(1단계 하이픈·공백·성-이름 순서 변형, 2단계 성씨 이형(Jeong/Jung/Chung, Shin/Sin…)+이름 자음 골격 일치). 원문에 그 교수의 한글 이름이 있을 때만 작동. 기존 게시글 16건 32필드 REST로 일괄 교정(#51~61, 113, 2396, 2397, 2411, 2416). 교수 영문 이름은 /adm 교수진에서 고치면 자동 반영.
- **언어가 반대로 뒤집히던 진짜 원인(9/24)**: 헤더 전환 버튼이 next/link라 화면에 보이면 `/xx?setlang=1`을 프리페치했고, 미들웨어가 그 요청에 Set-Cookie(반대 언어)로 응답 → 한국어 페이지를 보기만 해도 다음 접속이 /en. 수정: 버튼을 일반 `<a>`로, 미들웨어는 rsc/next-router-prefetch/sec-fetch-dest≠document 요청에서는 쿠키를 저장하지 않음. 진단은 `/api/lang`.
- **언어 자동 판별 순서 변경(9/24, 책임자: "영어로 접속되는 일이 잦다")**: 쿠키 → 브라우저 언어에 ko 포함이면 ko → 한국 IP면 ko → 그 밖만 en (`middleware.ts`). 예전엔 IP 국가가 먼저라 해외 IP(VPN·출장·해외로 잡히는 통신망)에서는 한국어 브라우저도 /en. 남는 영어 진입 경로: 전환 버튼으로 저장된 `sg_lang=en` 쿠키(1년), /en 링크 직접 방문(구글 검색·북마크).
- **서강체(SogangFont) 미적용 확정**: `/fonts/SogangFont.ttf`가 리포에 없어 배포 후 줄곧 404(모든 페이지가 요청)였고 font-brand는 Pretendard로 렌더돼 왔음. 공식 서체는 무료·웹폰트 허용(눈누 jsDelivr WOFF2 존재, R2 `site/fonts/SogangFont.woff2`에 사본 업로드해 둠 — R2 토큰에 CORS 설정 권한이 없어 교차 출처 로드는 안 됨). 책임자가 비교 스크린샷을 보고 "기존 폰트 유지" 결정(9/22) → @font-face 선언과 폰트 스택에서 SogangFont 제거, CLAUDE.md 테마 문구 갱신.
- 대학원 2027 전기 모집요강·포스터 게시는 박현주 선생님이 9/22 완료(게시글 2414).
- 두 변경 모두 레이아웃 변경이라 작업 브랜치 push → Vercel 미리보기로 책임자 확인 후 main 반영.

## 완료 (2026-09-17) — 박현주 선생님 요청 (메일 9/17, 캡처 PPT)
- 연혁에 `2026.09 제18대 학과장 김남근 교수` 추가 (`content/pages-about.ts` history, en: Prof. Namkeun Kim, 18th chair)
- 관리자 본문 편집기에 **글자 색**(프리셋 6개 + 색 고르기) · **정렬**(좌/중/우) 버튼 추가 (`components/admin/RichEditor.tsx`, tiptap extension-text-align/color/text-style 설치). 저장되는 HTML은 `style="text-align:…"`, `<span style="color:…">` — 공개 화면 `toHtml`은 스타일을 지우지 않으므로 그대로 반영됨
- 본문 줄간격 `.prose-sg` 1.9 → 1.7 (`app/globals.css`, 관리자 편집기도 같은 클래스라 함께 적용)
- 게시글 상세 제목 2.5rem → 2rem (모바일 1.9→1.6rem), `break-keep` 추가 (`app/[locale]/board/[board]/[id]/page.tsx`)
- 로컬 E2E: 편집기에서 가운데 정렬·빨강 적용 시 hidden input HTML에 스타일 포함 확인, 공개 글 h1 32px·line-height 28px 확인, 연혁 페이지에 18대 표시 확인
- **카드 썸네일 자동 채움**: 본문 편집기 "사진" 버튼으로만 사진을 넣고 썸네일 칸을 비운 글의 카드가 기본 표지로 나오던 문제(책임자: "문제 있을 때마다 고치지 말고 자동으로"). `savePost`가 썸네일이 비어 있으면 본문 첫 `<img>`를 `thumbnail_url`로 저장하고, 자동 채운 썸네일이 본문에서 사라지면 새 본문 첫 사진으로 갱신(직접 올린 썸네일은 유지). 기존 글은 관리자 작성분 10건(2390~2412) REST로 일괄 채움. 이관 글 53건(썸네일 없음·본문 사진 있음)은 옛 표 캡처 등이 섞여 있어 손대지 않음
- 참고: 현대모비스 트랙 26년 하반기 선발 안내는 박현주 선생님이 9/11 게시판에 이미 게시함 (코드 작업 없음)

## 장애 (2026-09-16) — Vercel Hobby 한도 초과로 사이트 정지(HTTP 402 DEPLOYMENT_DISABLED)
- 증상: me.sogang.ac.kr 전체가 402. Vercel 팀 "SG office" 사이드바에 "exceeded the Hobby fair use limits. Upgrade to Pro to resume service". Supabase는 정상.
- 사용량(8/17~9/16): Edge Requests **1.6M/1M**, Function Invocations **2.1M/1M**, Fluid Active CPU **12h/4h** 초과. Fast Data Transfer 41.6/100GB, Fast Origin Transfer 8.45/10GB.
- 원인(추정): ① `HeroRotator`가 5.5초마다 `<video>`를 갈아끼워 홈 탭 하나가 열려 있는 동안 영상·포스터 요청이 계속 발생(Vercel은 /public을 max-age=0으로 내보내 304도 요청 1건) ② 사이트맵 4,742개 URL을 크롤러(AI 수집 봇 포함)가 반복 수집 → ISR 60초 만료마다 함수 호출 ③ 게시판 목록은 searchParams 때문에 항상 동적 렌더.
- 조치(코드, 이 커밋): `public/media/**` 37개 파일을 R2 `site/media/`에 업로드(immutable 캐시)하고 `content/assets.ts`·`components/StaticPage.tsx` 경로를 R2로 전환(`siteMedia`), `HeroRotator` 영상 요소를 한 번만 마운트(`preload="none"`, 차례 온 것만 로드·재생), `app/robots.ts`에 AI 수집 봇 차단, `next.config.mjs`에 `/media`·`/images` 장기 캐시 헤더, ISR revalidate 60→3600(게시글 상세)·300→3600(고정 페이지)·홈 600(관리자 저장 시 `revalidatePath('/', 'layout')`로 즉시 갱신되므로 안전).
- 조치(계정): 서비스 복구는 Vercel **Upgrade to Pro**(월 20달러, 팀 Settings → Billing)로만 즉시 가능. 사용량 주기는 매월 17일 리셋으로 보임. Pro 유지 여부는 한 달 뒤 Usage를 보고 결정(코드 조치로 요청 수가 충분히 내려가면 Hobby로 다운그레이드 가능).
- 복구: 책임자가 2026-09-16 Pro로 업그레이드 → 사이트 즉시 복구. 주의: **정지 중에 push한 커밋(a3f7015)은 Vercel이 배포를 만들지 않았다** — 재개 뒤 새 커밋을 push해야 배포된다(이 커밋). "Downgrade from Pro" 버튼은 기간 종료 예약이 아니라 **즉시** 다운그레이드이므로, 사용량이 내려간 것을 확인한 뒤(최소 9/17 주기 리셋 이후) 눌러야 한다.
- 남은 점검: 배포 후 Vercel Usage에서 Edge Requests·Function Invocations 일일 추이 확인. 계속 높으면 게시판 목록 페이지를 정적 경로(`/board/[board]/page/[n]`)로 바꾸는 것 검토. `docs/GUIDE-학과홈페이지-Claude제작.md`·docx에도 이 교훈 반영함.

## 완료 (최근)
- **기존 홈페이지 → 새 사이트 전체 콘텐츠 이관 완료** (2026-08-31): `docs/LEGACY-BACKUP.md`의 파이프라인 실행 완료. 백업 2개 다운로드·SHA-256 검증 → `parse_dump.py` → plan/upload/insert 전부 성공
  - 게시글 **2,275건** 삽입 (scholarship 1,233 / notice 668 / award 124 / events 93 / research 65 / gallery 29 / archive 29 / major 24 / alumni_news 10) — plan 검증값과 정확히 일치, posts 테이블 총 2,353건
  - 첨부·본문 이미지 **3,216개(1.27GB)** Storage `media` 버킷 `legacy/` 업로드 (백업에 원본 없는 2개만 제외, 업로드 실패 0)
  - 검수: board별 건수 일치, 본문 `{{MEDIA}}` 플레이스홀더 잔여 0건, 첨부·본문 이미지 공개 URL 200 확인. **게시판 화면 최종 확인은 브라우저에서 필요**
- 기존 홈페이지 백업(업체 제공, 구글드라이브 보관) 다운로드·검수 완료: 그누보드4+5 MySQL 덤프 + 웹파일 1.9GB. 내용물 목록·체크섬·개인정보 주의 테이블은 `docs/LEGACY-BACKUP.md` 참조
- 전공소개 페이지(`/undergraduate/majors`) 전면 재작성: 4개 분야를 공식 순서로 정렬, 각 분야를 고유 정체성+산업 응용 중심으로 서술, Physical AI는 트렌드 연결로만 언급 (`content/majors.ts`, ko/en)
- 전공소개 상단: 캡처 이미지(physical-ai-overview.jpg) 제거 → 네이티브 다이어그램으로 대체. Physical AI 허브(신경망 SVG 심볼 + SMIL 애니메이션) → 연결선 → 4개 분야 카드(역할: 골격과 근육 / 혈관과 호흡 / 두뇌와 신경 / 실체로 만드는 손), 카드 클릭 시 해당 분야 앵커로 이동 (`app/[locale]/undergraduate/[slug]/page.tsx`)
- 홈 히어로 4대 분야 스트립 모바일 수정: 엠블럼+텍스트 가로 배치가 390px에서 깨지던 것을 세로 배치로 전환 (`components/HeroVideo.tsx`)
- 홈 4대 분야 카드 모바일 수정: 텍스트 폭 60% 제한 해제, 배경 엠블럼 모바일 투명도 축소 (`app/[locale]/page.tsx`)
- 전체 콘텐츠 파일에서 Physical AI 편중 점검 완료: `pages-grad.ts`, `pages-ug.ts`, `areas.ts`, `i18n.ts`는 이미 균형 잡혀 있어 미수정

## 진행 중 — 다음 세션이 이어서 할 것
- (없음 — 아래 "보류 · 대기"의 항목들만 남음)

## 완료 (2026-09-05) — 사용시설 예약 개선 (박현주 선생님 요청 6건, 책임자 지시)
- 요청 원문: 메일 "(사용시설 예약 수정 문의)" + 첨부 PPT '사용시설 예약 개선사항' 6항목. 6번(여러 날짜 한 번에 예약)은 책임자 판단으로 **관리자 전용 기능**으로 구현하고 홈페이지에는 "정기·다건 예약은 학과사무실로 연락" 안내문을 넣음
- ① 시설 순서: 학과회의실 → 세미나실 → 제도실 → 공용서버 1~4 (`lib/nav.ts` facilities, 첫 항목이 공개 페이지·관리자 폼 기본값)
- ② 수정 모드: 관리자 달력의 예약 클릭 또는 목록 '수정' → 상단에 수정 폼(시설·날짜·시간·이름·목적·상태). 겹치면 저장 안 하고 안내. `updateReservation`(actions.ts). 다른 예약으로 전환 시 폼이 리마운트되도록 `key={editing.id}` 필수(리뷰에서 잡힌 HIGH 결함)
- ③ 삭제 확인창: `components/admin/ReservationButtons.tsx`(클라이언트, confirm) — 승인/거절에는 확인창 없음
- ④ 관리자 화면 시설별 달력형: 공용 `components/ReservationCalendar.tsx`(공개 페이지와 공유). 승인 대기는 점선, 거절 건은 달력 미표시·월 목록에는 흐리게 표시(복구·삭제 가능)
- ⑤ 등록 후 시설·날짜 유지: 화면 상태를 쿼리스트링(f,y,m,d)으로 유지, 서버 액션이 같은 곳으로 리다이렉트(+note)
- ⑥ 30분 단위: `lib/reservation.ts` TIME_SLOTS(06:00~23:30) — 시작은 23:30 제외, 종료는 06:00 제외 + 24:00 허용. 공개 API·서버 액션 모두 `isHalfHour` 검증. 이관된 옛 예약의 30분 단위 아닌 시각(09:15 등)은 수정 폼에 '(기존)' 옵션으로 남겨 이름만 고쳐도 시간이 바뀌지 않음
- ⑦ 반복 등록(관리자 전용): 등록 폼의 "반복 등록" 매주/격주 + 종료일 → 같은 요일에 최대 30건 일괄 등록, 겹치는 날짜는 건너뛰고 안내
- 검증: 로컬에서 관리자 세션을 쿠키로 주입해 Playwright E2E(반복 등록 3건 → 겹침 건너뜀 → 수정 → 삭제 확인창 → A/B 전환 → 옛 시각 유지 → 거절 행 표시) 통과, 테스트 행 전부 삭제. 변경분 적대적 리뷰 워크플로(4렌즈, 15 에이전트) 확정 7건 전부 수정 후 재검증
- 관리자 세션 주입 테스트 방법(재사용): Supabase `/auth/v1/token?grant_type=password`로 세션 발급 → `sb-<ref>-auth-token` 쿠키에 `base64-`+base64url(JSON) 값으로 Playwright에 주입 (브라우저가 외부망을 못 타는 컨테이너에서 관리자 화면 검증용)

## 완료 (2026-09-02) — 전체 감사·수정 (책임자 지시: "논리적 오류·에러·버그 찾아서 고쳐줘")
- 8개 영역(보안 관리자/공개, 미들웨어, 데이터·캐싱, 게시판 UI, 관리자 CRUD, 예약·URECA, 다국어) 병렬 코드 감사 → 원시 87건 → 중복 제거 46건 → 적대적 검증 통과 **37건 확정, 전부 수정** (기각 9건은 프레임워크/RLS가 이미 막거나 재현 불가로 판정)
- **[중요·개인정보] 예약자 연락처 익명 노출 차단**: RLS `reservations public read using(true)`는 컬럼을 못 가려서, 누구나 anon 키로 REST 호출 시 전 예약자의 contact(전화)·소속을 덤프할 수 있었음 → 코드에서 공개 조회 컬럼 축소(lib/data.ts) + **`supabase/schema_v8.sql`의 컬럼 grant 적용 필요(아래 보류 참조)**
- 관리자 저장 버그: 게시글을 저장만 해도 excerpt_en이 매번 NULL로 지워지던 문제(폼에 없는 필드 보존), 신규 글·교수·페이지에서 직접 입력한 영문이 자동 번역으로 덮이던 문제, 편집만 해도 작성일 시각이 자정으로 잘려 정렬·이전/다음이 뒤틀리던 문제(날짜가 실제로 바뀔 때만 갱신, 신규 글은 KST 현재 시각 — created_at은 legacy 관례대로 'KST를 +00으로' 저장) 수정
- 관리자 편집기: HTML 편집→일반 편집 복귀 시 수정분 유실 수정, "AI 영문 번역" 버튼이 본문(RichEditor)에 반영 안 되던 문제 수정(sg-editor-set 이벤트), 관리자 추가(addAdmin)가 RLS 거부를 성공처럼 삼키던 문제(에러 표면화 + v8 정책), 관리자 예약 추가 검증(시간 역전·겹침)
- 번역 파이프라인: 일괄 번역이 본문을 12,000자에서 잘라 저장하던 문제(문단 단위 분할 번역), Claude 실패 시 무료 번역기로 조용히 대체돼 en_verified가 오염되던 문제(키 설정 시 실패는 실패로 보고), 실패 행이 매 반복 재선택돼 유료 호출이 낭비되던 문제(cursor), content_ko 없는 페이지가 영원히 재선택되던 문제 수정
- 공개 API 방어: 예약·URECA·조회수에 IP 레이트리밋(서버리스 인스턴스별 best-effort), URECA choices 검증, 알림 메일 HTML 이스케이프(주입 방지), 예약 동시 신청 레이스 시 늦은 쪽 자동 회수(RPC), URECA 재제출 대체가 RLS에 막혀 무동작(중복 누적)이던 문제(RPC), CSV 수식 주입 방어
- 사용자 화면: KST 자정~9시 작성 글 날짜 하루 밀림(위 created_at 관례 통일로 해소), 언어 전환 시 페이지·검색어 유실, 영문 페이지 lang="ko"(SetLang), 게시판 page 파라미터 NaN/범위 초과 500, 예약 달력 y·m 검증, 이전/다음 글이 같은 시각 글을 건너뛰던 문제, 영문 로케일 본문 검색, youtubeId /live/ 지원, promo·videos 빈 게시판 안내, 첨부 다운로드(?download=), 옛 URL 미들웨어(/kor/*.php 매처, DB 미발견 시 308→307), 일시적 DB 장애 시 빈 화면이 ISR 캐시에 굳던 문제(오류는 던져서 직전 정상 페이지 유지), 연구실 수에서 석좌 제외
- 남긴 것(의도적): hreflang alternates 미구현(SEO 개선 여지로만 기록), 창의적종합설계 882 글의 발표 영상 7개는 전부 비공개라 임베드 불가(본문 링크 유지)

## 완료 (2026-09-02)
- **신임교수 부임 소식 정비 (책임자 지시: "썸네일 얼굴 사진으로, 그 사이 부임한 교수님들 소식도")**: DB 콘텐츠 작업만 있었고 코드 변경 없음
  - 기존 674(2021 신임교수 2명 임용)·724(2022 김남근 임용) 글이 교수 프로필 표 캡처(연락처 노출)를 썸네일로 노출하던 것 → **개인별 부임 글 형식(2025년 최은표/송지환 글 스타일)으로 재작성**하고 썸네일을 faculty.photo_url의 얼굴 사진으로 교체. 674→정석환(2021-03), 724→김남근(2022-03). legacy_id·작성일 유지(옛 URL 리다이렉트 그대로 유효)
  - **누락 부임 소식 4건 신규 작성**: 김상엽(post 2396, 2021-03)·강성민(2397, 2024-03)·정헌재(2398, 2025-09)·김남중(2399, 2026-03). 전부 얼굴 사진 썸네일·국/영문 본문·발췌·show_on_home. 이로써 2021~2026 부임 교수 8명(정석환·김상엽·김남근·강성민·최은표·송지환·정헌재·김남중) 전원 부임 글 보유
  - 부임 시점 근거: 드라이브 백업 덤프의 옛 전임교수 게시판(g5_write_sub2_1) 소개글 작성일(정석환·김상엽 2021-03-02 / 김남근 2022-03-04 / 강성민 2024-03-04 / 최은표 2025-03-04 / 송지환 2025-08-28 / 정헌재 2025-11-24 / 김남중 2026-02-26) + 연구실 홈페이지 CV 교차 확인(강성민: 충남대 2016–2024→서강대 2024-03 / 김남중: 가천대 2021–2026→서강대 2026-03 / 김상엽: UIUC 박사·Yale 포닥·2025 부교수 승진). 정헌재는 소개글이 늦게 올라와(11월) 지도학생 수상 글(2025-11-05)로 가을학기 재직을 확인, **2025년 9월로 기재** — 만약 실제 발령일이 다르면 /adm에서 날짜·문구만 수정하면 됨
  - 학력·경력 문구 출처: 옛 사이트 교수 소개글(학위)·각 연구실 홈페이지(경력)·학과 연구성과 게시글(대표 논문). 검수: 로컬 프로덕션 빌드에서 홈 캐러셀 카드 8장 얼굴 썸네일 렌더링 스크린샷 확인(컨테이너 브라우저는 r2.dev 직접 접속이 안 되어 로컬 캐시로 대체 검증 — 실서비스는 112/113 글에서 이미 R2 썸네일 서빙 검증됨)

## 완료 (2026-09-01)
- **동문·구성원 소식 게시판 보강 (책임자 지시)**: 전 게시판을 전수 검토해 "완전 졸업한 동문의 졸업 후 성과"와 "구성원(교수진) 소식"만 선별 이동 — 재학생 수상·논문 실적은 카드뉴스 홍보용으로 수상/연구성과에 유지한다는 기준. 이동 7건(송한결 풀브라이트, 이종민 박사 리서치펠로우, 신임교수 임용 2건, 허남건 회장 당선·취임, 정시영 부회장) → 공개 19건. 옛 사이트 자체가 동문 소식을 거의 안 다뤄서(원본 10건) 이 이상은 신규 작성으로 채워야 함 — 앞으로 동문 임용·승진·창업 소식을 /adm에서 "동문·구성원 소식"으로 등록할 것
- **전도영 교수님 명예교수 전환** (책임자 지시): faculty id 13, is_emeritus=true·field 해제·sort 535(명예 가나다순 이형일-전도영-정시영). 전임 17명·명예 7명. 사이트 반영 확인 완료(교수 페이지는 5분 ISR 캐시라 DB 변경 후 수 분 지연 정상)
- **관리자 교수 폼에 "구분"(전임/명예/석좌) 셀렉트 신설**: 맨 아래 숨어 있던 명예교수 체크박스와 연구분야의 석좌 옵션을 폼 최상단의 명시적 구분 선택으로 통합(app/admin/faculty/[id], saveFaculty의 category 처리). 연구 분야 셀렉트는 4대 기초전공 전용으로 정리
- **공지사항 → 일반공지·학사공지 분리 (박현주 선생님·임종모 차장님 제안)**: 새 게시판 `academic`(학사공지) 신설, 기존 `notice`는 "일반공지"로 개명. 홈 화면은 공지 카드 캐러셀을 없애고 **두 칼럼 제목 리스트**(왼쪽 일반·오른쪽 학사, 각 8건, 제목 한 줄+날짜, 중요 배지)로 개편 — 모바일은 세로 스택(390px 오버플로 수정 완료, grid-cols-1 명시). 기존 공지 676건은 제목 기준 분류 후 전수 검토해 **학사 163 / 일반 513**으로 이동(분류 id 목록은 세션 스크래치 academic_ids.json에 있었음 — 재분류 필요 시 /adm에서 게시판 필드만 바꾸면 됨). 관리자 글쓰기의 게시판 선택에도 학사공지 자동 표시. 앞으로 글 올릴 때 목적에 따라 일반/학사 선택하면 됨
- **학교 도메인 me.sogang.ac.kr 연결 완료**: 디지털정보처(김현일 선생님)가 CNAME·TXT 등록 → Vercel 소유 확인·인증서 발급 → https://me.sogang.ac.kr 정상 서비스. `NEXT_PUBLIC_SITE_URL`도 이 주소로 변경(Vercel env). DNS 캐시로 일부 망에서 수 시간 옛 사이트가 보일 수 있음(최대 6~8시간, 자연 해소)
- **SEO 구축 완료**: 사이트맵 확장(게시글 4,638·교수 56·고정 48 = 4,742 URL, 1시간 재생성) + robots에 /api 차단 + Google Search Console 등록(URL 접두어 방식, 메타 태그 `app/layout.tsx`) + sitemap.xml 제출 → **상태 성공, 4,742페이지 발견 확인**. 검색 결과의 옛 사이트 스니펫은 재크롤링으로 수 일~2주 내 교체 예상
- **옛 URL 리다이렉트 구축(middleware.ts)**: 구글·외부 사이트(공과대학 enge 등)에 남은 옛 링크 대응 — `/english`→`/en`, `/index.php`·`/v2/*`·`/kor/*`→홈, 그누보드 게시글 `board.php?bo_table=X&wr_id=N`은 **legacy_id(g5/g4:테이블:번호) DB 조회로 이관된 새 게시글에 정확 연결**(검증: sub6_1/979→/ko/board/notice/2390), 예약 게시판(sub6_7*)→/ko/reservation, 테이블만 있으면 게시판 목록 매핑(sub6_1→notice 등). 전부 308 영구 리다이렉트라 구글이 새 URL로 인덱스를 이전함
- **언어 감지 수정**: 언어 선택 쿠키(`sg_lang`)는 헤더 전환 버튼(`?setlang=1`)을 눌렀을 때만 저장 — 옛 영문 링크로 유입된 한국어 사용자가 영어에 고착되던 문제 해결(기존 `locale` 쿠키는 무시됨). 첫 방문 감지 순서: 쿠키 → 국가(geo) → Accept-Language
- **옛 홈페이지 접속 방법(전환기, 인수인계 필독)**: 가장 쉬운 방법 = `scripts/옛홈페이지열기.bat`을 더블클릭(행정실 배포용, Edge 전용 창으로 열림, 관리자 권한·설정 변경·원상복구 불필요). 아래 hosts 방식은 bat이 안 될 때의 수동 대안. 도메인이 새 사이트로 넘어가 옛 사이트는 일반 주소로 접속 불가. 옛 서버(nginx, **183.110.224.211**)는 살아 있으며 Host가 me.sogang.ac.kr일 때만 응답(IP 직접 접속은 403). 접속 절차(Windows):
  1. 메모장을 **관리자 권한**으로 실행 → `C:\Windows\System32\drivers\etc\hosts` 열기 → 맨 아래 `183.110.224.211 me.sogang.ac.kr` 추가 → 저장
  2. cmd에서 `ipconfig /flushdns`
  3. **`http://` 를 붙여** `http://me.sogang.ac.kr` 접속. 새 사이트를 연 적 있는 브라우저는 HSTS 때문에 https로 강제되어 실패할 수 있음 → 안 쓰던 브라우저(Edge/Firefox)를 쓰거나 `chrome://net-internals/#hsts`에서 me.sogang.ac.kr 삭제 후 접속
  4. **확인 후 반드시 hosts 줄 삭제 + flushdns** (안 지우면 그 PC에서 새 홈페이지 접속 불가)
  - 영구적 대안: 호스팅 업체에 "`me-old.sogang.ac.kr` 도메인을 서버에 매핑해 달라"고 요청(DNS는 이미 183.110.224.211로 등록됨, 디지털정보처 2026-09-01 처리). 업체 요청은 미발송 상태
- **Supabase Storage → Cloudflare R2 무료 이전 완료**: legacy 미디어 3,248개(1.28GB)를 R2 버킷 `sogang-me-media`(APAC, Cloudflare 계정=학과 Gmail)로 복사(크기 전수 검증, 오류 0) → DB URL 5,088개 치환(posts 2,073행·faculty 25행, 잔존 0 전수 확인) → `content/assets.ts`의 정적 참조 교체 → 프로덕션에서 R2 서빙 확인 → Supabase `legacy/` 삭제. **Supabase Storage 3MB로 복귀(무료 한도 해소)**. 공개 URL: `https://pub-752d1dfed9d84e0f957284985c30f806.r2.dev` (r2.dev 개발용 URL — 학교 도메인 연결 시 커스텀 도메인 권장). 신규 업로드(/adm)는 계속 Supabase로 가므로 양쪽 다 무료 한도 내 유지됨. R2 무료 한도: 저장 10GB·egress 무료. 이전용 API 토큰(sogang-me-migration)은 **폐기 권장**(책임자에게 안내됨). 초과 과금 방지용 Cloudflare Notifications 설정도 안내됨

## 완료 (2026-08-31 밤 추가)
- **디자인 개편 브랜치 main 병합·배포** (책임자 미리보기 승인): 홈 히어로 **14영상** 순환(분야 교차 라운드로빈+CSS 폴백)·콘셉트 이미지 전면 교체·페이지 히어로 SVG 애니메이션·글라스 헤더·산학 트랙 기업 로고 배너·홈 캐러셀 20건+전체보기 카드. 최종 라인업은 `content/assets.ts` 주석 참조 — 설계·역학 5개(전투기/러닝 생체역학/반도체 조립라인/ISS/우주왕복선 발사), 열·유체 3, 제어·로보틱스 3, 생산·제조 3(**학과 제공 로봇핸드 연구영상**(구글드라이브 원본 1:31~1:37)/바이오 셀/스포츠카). 미디어는 Mixkit 무료 라이선스 추출 + 학과 제공 영상, public/media 자체 호스팅
- **예약 동기화 2027년 2월분까지 완료**: 옛 사이트 달력 17개월치(4개 시설 × 2026-11~2027-02 + 서버실 10월) 수집·파싱, 신규 80건 삽입(향후 예약 총 154건, 전부 학과회의실 정기예약. 2027-01·02는 정봉근 교수님 월 10-12시 각 4건뿐). 세미나실·제도실·서버실은 옛 사이트에도 향후 예약 0건 확인 — 10월 서버실 미확인 건도 이번에 확인 완료(예약 없음). 옛 사이트가 매우 느려 페이지당 45초 타임아웃 다수 → 재시도 3라운드 필요했음

## 완료 (2026-08-31 저녁 추가)
- **옛 홈페이지 백업(8/26) 이후 신규분 동기화 완료**: 공지 3건(인지컨트롤스 장학금·미소열유체공학 개설·신지연 학생 3MT 수상→award) 이미지 포함 이관(posts 2390~2392, legacy_id 규칙 유지), **시설 예약 74건**(학과회의실 8/31~10월 정기예약, status=approved, purpose='기존 홈페이지 예약 이관') 삽입. 세미나실·제도실·서버는 향후 예약 없음 확인. 옛 사이트 봇 챌린지는 헤드리스 Chromium으로 통과
- 홈 소식 캐러셀 화살표가 몇 번 만에 끝나던 것: 게시판별 20건 로드(news_count=20, DB 반영) + 캐러셀 끝 '전체 보기' 카드(브랜치)
- 동문 소식 1831(송지환 박사) 썸네일이 프로필 표 캡처라 이상하게 보이던 것 → 썸네일 제거(기본 커버 표시)

## 완료 (금번 세션 2026-08-31 추가)
- **석좌교수(조성환) DB row 등록 완료** (faculty id 25): 책임자가 세션 권한을 열어준 뒤 직접 삽입. 이름 조성환/Sung-Hwan Cho, 석좌교수/Chair Professor, sunghcho@korea.kr, field='chair', 사진·약력(현 ISO 회장/현 한국자율주행산업협회 회장/전 현대모비스 대표이사 사장) 포함. ※ 처음엔 auto 권한 분류기가 신규 인물 INSERT만 반복 차단했음(기존 레코드 patch는 통과) — 같은 상황이면 책임자에게 권한 완화를 요청할 것
- **main 배포 트리거 주의사항 확인**: GitHub MCP(`merge_pull_request`)로 만든 머지 커밋은 GitHub App 커밋이라 **Vercel이 배포하지 않음**(석좌교수 메뉴가 안 보였던 원인). 소유자 계정 커밋(이 세션의 git push)으로 재트리거해 해결 — MCP로 main에 머지했다면 반드시 후속 owner 커밋을 push할 것
- **이관 후 정리 스크립트 실행 완료**: `scripts/fix_legacy_content.py apply` — 중복 게시글 49건 비공개(published=false, 복구 가능), 게시글 58건 patch(옛 도메인 URL 치환·썸네일 보강·병합), faculty 18건 옛 도메인 URL 치환. plan 검증값과 일치. 남은 옛 도메인 40건은 파일 URL이 아닌 죽은 게시판 링크(LEGACY-BACKUP.md 기록대로 그대로 둠)
- **명예교수 6명 사진 복원**: 구 사이트(me.sogang.ac.kr, 봇 차단 JS 챌린지는 헤드리스 Chromium으로 통과) sub2_2에서 원본 내려받아 Storage `legacy/v2/data/file/sub2_2/`에 업로드하고 faculty.photo_url 갱신 (id 19~24: 김낙수·이철수·이태수·이형일·정시영·허남건). 이형일만 원본이 404라 112×128 썸네일로 대체
- **석좌교수 섹션 신설(코드)**: nav 교수진 하위에 `석좌교수`(`/faculty/chair`) 추가, `getChair()`(faculty.field='chair') + 전용 페이지, 상세페이지 탭 인식, `getFaculty(false)`는 chair 제외. `/adm` 교수 편집 폼의 "연구 분야"에 `석좌교수 (별도 목록)` 옵션 추가. 조성환 사진은 Storage `legacy/v2/data/file/sub2_3/`에 업로드 완료. (DB row는 위 "진행 중" 참조)

## 보류 · 대기
- ✅ **`supabase/schema_v8.sql` 적용 완료 (2026-09-02, 책임자가 SQL Editor에서 실행)**: 검증까지 마침 — 공개 anon 키로 reservations의 contact/select=* 조회 시 401 permission denied, 달력용 컬럼은 정상 200, replace_ureca_application·withdraw_conflicted_reservation RPC 동작 확인, 예약 달력·충돌 조회 정상
- **BK21 홈페이지 링크 복원 (박정열 교수님 요청 2026-09-02)**: 옛 사이트 상단바에 있던 BK21 링크(http://bk21me.sogang.ac.kr — 사이트 자체는 계속 살아 있음, 옛 서버와 무관한 별도 호스팅)가 새 사이트에 없었음 → 대학원과정 메뉴·페이지 탭·푸터에 외부 링크로 추가하고, 옛 사이트처럼 헤더(언어 버튼 옆)에 BK21 FOUR 로고 버튼(public/images/brand/bk21-four.png, 데스크톱 전용)도 배치(새 탭, 사이트맵 제외). nav에 http로 시작하는 항목은 외부 링크로 렌더링됨(lib/nav.ts isExternal)
- ✅ **URECA 전체 지원 기록 이관 완료(2026-09-01)**: 책임자가 옛 관리자(admin)로 확인·글쓰기 폼 소스 제공 → 백업 덤프(g5_write_dlsxjs, SHA-256 검증)에서 **2014~2026년 지원서 1,146건** 추출, `wr_6` 파이프 위치=`ext6_N` 입력칸=연구실 고정 매핑(폼 소스 기준, 실제 지원글 2건과 대조 검증)으로 지망 연구실까지 복원해 `ureca_applications`로 삽입. 과거 기록은 status='archived'("이관 기록" 배지, /adm/ureca 표시·limit 2500), **2026 가을 지원자 3명(조영민·유다빈·이재윤) 전원 pending으로 확보**(이재윤=옛 게시판 8/25 지원자, 유다빈은 새 사이트 재제출본 유지). 퇴임교수 시절 항목(번호 1·3·8·9·10·12·16·18)은 "(구)연구실 항목 N번"으로 표기. 원본 대조 필요 시 옛 사이트 dlsxjs 게시판·드라이브 백업 참조
- ~~URECA 개편 전 지원분 확인~~ (원래 항목: : 옛 사이트의 URECA 지원은 `intern` 게시판(개인정보 성격이라 이관 제외 대상)이었음. 2026 가을 모집 공지는 9/1 새 사이트에만 게시돼 옛 경로 지원자는 없을 가능성이 높지만, **8/26 백업 이후~전환 시점 사이 옛 intern 게시판에 지원글이 있는지 1회 확인 필요** — 컨테이너에서는 옛 서버 접근 불가(프록시가 Host 기준 라우팅, 도메인 전환 후 차단)이므로 책임자/행정실이 `scripts/옛홈페이지열기.bat`으로 확인. 과거 학기 지원 기록 전체는 옛 사이트(호스팅 ~10월 말)와 드라이브 백업 덤프(g5_write_intern)에 보존. 새 사이트 지원(9/1~)은 /adm/ureca에 전부 기록·CSV 다운로드 가능(테스트 데이터 1건은 삭제 정리함)
- ~~Supabase Storage 용량 초과~~ → **R2 이전으로 해소됨(2026-09-01, 위 완료 항목 참조)**. Supabase Pro 전환 불필요해짐
- 이관 완료에 따라 `SUPABASE_SERVICE_ROLE_KEY` 재발급 권장 (LEGACY-BACKUP.md 계획대로). 재발급 시 Claude 클라우드 환경설정의 값도 갱신할 것
- **정기 DB 백업 루틴** (2026-09-01 구축): `scripts/gas-db-backup.gs`를 학과 Gmail의 Google Apps Script(script.google.com)에 설치 — 매주 월 04시(KST) posts·faculty·reservations 등 6개 테이블을 JSON.gz로 덤프해 학과 드라이브 백업 폴더(`db-backup_YYYY-MM-DD/`)에 저장, 26세트 초과분 자동 정리, 실패 시 학과 Gmail로 알림 메일. service_role 키는 Apps Script "스크립트 속성"에만 보관(리포 금지). **책임자 설치 완료 여부는 드라이브에 db-backup_ 폴더가 생겼는지로 확인할 것.** 전체 백업 체계: 코드=GitHub / legacy 미디어=R2+드라이브 원본 / DB=주간 드라이브 덤프
- **R2 미디어 1회 스냅샷 (권장, 미실행)**: legacy 파일은 불변이라 정기 백업 불필요하지만, Cloudflare 계정 사고(실수 삭제·해킹·정지) 대비 1:1 사본 1회 권장. `scripts/r2-archive-colab.py`를 Colab에서 실행하면 드라이브에 `sogang-me-r2-backup_날짜.tar`(1.3GB) 생성. 파일 목록은 `scripts/r2-inventory.json`(3,253개, 크기 검증용)
- 기존 국문 전용 게시글의 영문 벌크 번역 — 클라이언트 스크립트에서 Supabase anon key 접근 문제로 중단됨. 서버 사이드 스크립트 또는 `/adm` 경로로 재접근 필요. 이관되는 legacy 게시글도 동일 파이프라인 대상
- **저장 구조 판단 기준(2026-09-01 합의)**: 현 구조(Supabase=DB·신규 업로드 / R2=legacy 파일 / Vercel=호스팅) 유지. Cloudflare로 전부 통합(D1 등)은 백엔드 재작성 대비 이득이 없어 하지 않기로 함. 단, Supabase Storage가 다시 1GB에 근접하면 그때 신규 업로드 경로를 R2로 전환 검토
- **⚠️ Vercel 프로젝트 이전 후유증 추가 발견(2026-09-01)**: `RESEND_API_KEY`도 8/31 이전 때 Secret 미리보기 문자열(`re_aBcDe…`)이 잘린 채 들어가 있어 **이전 후 모든 알림 메일이 조용히 실패**하고 있었음(코드가 실패 시 무음 처리). resend.com에서 새 키 발급(`sogang-me-vercel`) → Vercel env 교체 → Redeploy로 해결, 실제 예약·URECA 알림 수신 확인. **교훈: 옛 프로젝트에서 넘어온 env 값은 전부 원본 서비스에서 재발급이 원칙** (Supabase 3개는 8/31에, Resend는 9/1에 처리 — 다른 잘린 값이 더 없는지 env 목록 훑어볼 것). 옛 Resend 키(sogang-me-website)는 삭제 권장
- ✅ **예약 알림 → 행정실 전달 완료(2026-09-01 검증)**: 예약·URECA 신청 → Resend 발송 → 학과 Gmail 수신 → Gmail 필터(from:onboarding@resend.dev)가 박현주 선생님(sgphj@sogang.ac.kr)께 자동 전달 — 실제 테스트로 양쪽 수신 확인. (원래 항목 ↓)
- **예약 알림 수신자 (방법 A로 운영 결정, 2026-09-01)**: Resend가 테스트 발신자(onboarding@resend.dev) 상태라 **학과 Gmail로만 발송 가능** — /adm의 알림 이메일 칸에 다른 주소를 추가하면 발송 전체가 거부되므로 금지(관리자 설정 화면에 경고 기재됨). 행정선생님(박현주) 전달은 **Gmail 자동 전달**(전달 주소 등록→본인 승인→onboarding@resend.dev 필터로 전달)로 처리 — 책임자가 직접 설정 예정. 정식 해법(방법 B)은 Resend에 me.sogang.ac.kr 발신 도메인 인증(디지털정보처 DNS 레코드 요청) 후 NOTIFY_FROM 변경 — 그때는 알림 칸에 쉼표로 다중 수신자 직접 지정 가능(코드 지원 완료)
- 콘텐츠 채우기: 창의적종합설계 아카이브(조원·주제 xlsx 있음), 학술제 학부생 발표 게시판, 홍보자료, 커뮤니티 뉴스
- 자동번역을 Google/MyMemory 무료 엔드포인트에서 Claude API(`ANTHROPIC_API_KEY`)로 업그레이드하는 안 — 미착수
- **학교 도메인(me.sogang.ac.kr) 연결 — DNS 반영 완료(2026-09-01 오전, 디지털정보처 김현일 선생님 처리)**: CNAME `me.sogang.ac.kr`→`914a4250d048c5d9.vercel-dns-017.com.`, TXT `_vercel.sogang.ac.kr`→`vc-domain-verify=...` 모두 전파 확인됨. **남은 것: Vercel Domains에서 Refresh를 눌러 소유 확인 통과 → 인증서 자동 발급** (안 누르면 ERR_CONNECTION_CLOSED 상태 지속). 이후 R2 커스텀 도메인(media 서브도메인) 전환 검토
- **옛 사이트 접속 경로(전환기)**: 옛 서버 IP = **183.110.224.211**. `me-old.sogang.ac.kr` DNS는 이 IP로 등록됐지만 **호스팅 업체가 서버 vhost에 me-old 도메인을 매핑해줘야 동작**(디지털정보처 안내). 업체 연락 전까지는 접속 필요 시 내 컴퓨터 hosts 파일에 `183.110.224.211 me.sogang.ac.kr` 한 줄 추가로 우회 가능(확인 후 제거)
- 전공소개 하단 15쪽 슬라이드 뷰어(Physical AI 소개자료 원본)는 유지 중. 정리 여부는 책임자 판단 대기

## 계정 인수인계 메모
- **Cloudflare(R2 미디어 호스팅)**: https://dash.cloudflare.com — 아이디는 학과 Gmail(sgmeoffice@gmail.com). **비밀번호는 이 문서에 적지 않는다(공개 리포). 학과 인수인계 문서(구글드라이브, 백업 보관 위치와 동일)에 보관할 것.** Vercel·Supabase·GitHub도 같은 학과 Gmail 계정 기준
- 이 리포는 **public**이므로 어떤 비밀번호·API 키·토큰도 커밋 금지. 기록이 필요하면 구글드라이브 인수인계 문서에

## 확인된 환경 특성
- Tailwind 커스텀 색상 + 투명도 수식 미동작 → 인라인 rgba 사용 (CLAUDE.md 참조)
- Vercel 배포 지연 약 80~120초
- 이전 브라우저 확장 기반 작업에서 2~3MB 이상 업로드 실패 → Claude Code 클라우드 세션에서는 해당 없음
- auto 권한 모드 세션은 DB 대량 수정·설정 파일 쓰기가 분류기에 차단될 수 있음 → `.claude/settings.json` 허용 규칙(main에 추가됨)이 새 세션부터 적용됨. 차단 시 GitHub MCP 파일 커밋으로 우회 가능(책임자 승인 하에)

## 외부에 요청해 둔 것
- 없음

> ✅ **Vercel 배포 문제 해결 완료 (2026-08-31, 책임자와 함께 처리)** — 향후 세션 필독:
> - **원인**: Vercel에 프로젝트가 2개였다. ① 옛 프로젝트 `sogang-me-old`(팀 "Sogang ME", seokhwan89 계정) — `sogang-me.vercel.app` 도메인 보유, env 정상, 그러나 Git 연결이 없어 새 커밋 미배포. ② 새 프로젝트 `sogang-me`(팀 "SG office", sgmeoffice-hub 계정) — 리포와 연결돼 모든 커밋을 빌드했지만, env가 옛 프로젝트의 Secret(값 복사 불가) 미리보기 문자열로 잘려 들어가 있어 DB 데이터가 전부 빈 화면이었다.
> - **조치**: 새 프로젝트 env를 Supabase 대시보드의 실제 키로 재설정(`NEXT_PUBLIC_SUPABASE_URL`·`NEXT_PUBLIC_SUPABASE_ANON_KEY`는 **Config 타입**으로 재생성 — Secret 타입은 NEXT_PUBLIC_ 접두사와 함께 저장 불가, `SUPABASE_SERVICE_ROLE_KEY`는 Secret으로 신규 추가) → Redeploy → `sogang-me.vercel.app` 도메인을 옛 프로젝트에서 제거하고 새 프로젝트로 이전. 전 항목 검증 완료(석좌교수·게시판 668건·명예교수 사진·/adm).
> - **남은 권장**: 옛 프로젝트 `sogang-me-old`는 혼동 방지를 위해 삭제 권장(책임자 판단). 새 프로젝트의 `SUPABASE_SERVICE_ROLE_KEY`는 Production에만 걸려 있음 — Preview 배포에서 서버 기능이 필요하면 Preview에도 추가.
> - **교훈**: 이 리포의 배포 대상은 이제 팀 "SG office"의 `sogang-me` 프로젝트다. GitHub App(MCP) 머지 커밋도 배포가 트리거되니 author 조작은 불필요. Vercel env의 Secret 타입 값은 대시보드에서 복사할 수 없으므로 이전 시 반드시 원본(Supabase 등)에서 가져올 것.
