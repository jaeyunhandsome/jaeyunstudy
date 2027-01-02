/* JaeyunStudy — 오프라인 PWA 서비스워커 (jaeyunstudy)
 * - 설치(install) 시 앱 셸(index.html · manifest.webmanifest · 아이콘)을 CACHE_NAME 캐시에 프리캐시
 * - 네트워크 우선(network-first): 온라인이면 항상 최신 배포를 받아 배포 업데이트가 바로 반영되고,
 *   오프라인이면 캐시에서 즉시 연다(내비게이션 요청은 캐시된 index.html로 폴백).
 * - firebaseapp.com · firestore.googleapis.com · googleapis.com · gstatic.com · cdnjs · YouTube(oEmbed·썸네일) 같은
 *   외부 API 요청은 절대 캐시하지 않고 그대로 통과시킨다(respondWith/캐시 저장 없음).
 * - Gemini generateContent · streamGenerateContent?alt=sse(4단계 AI 스트리밍) 같은 POST 요청도 절대 캐시하지 않는다.
 * - 6단계 배포에서 CACHE_NAME을 jaeyunstudy-v4로 올려 이전 앱 셸 캐시(jaeyunstudy-v3)를 활성화 시 정리한다.
 * - JaeyunStudy 이름 변경 · OpenRouter 무료 모델 배포에서 CACHE_NAME을 jaeyunstudy-v5로 올려 이전 앱 셸 캐시(jaeyunstudy-v4)를 활성화 시 정리한다.
 * - ⏱ 오른쪽 스터디 패널(뽀모도로 · 백색소음 커스텀 · 내 오디오 · 플리) 배포에서 CACHE_NAME을 jaeyunstudy-v6로 올려 이전 앱 셸 캐시(jaeyunstudy-v5)를 활성화 시 정리한다.
 * - 📚 토익 · 일반화학 · 일반생물학 스타터 노트 + ⚡ 스키밍 · 🔊 발음(TTS) + 🎯 빠른 진단 테스트 배포에서 CACHE_NAME을 jaeyunstudy-v7로 올려 이전 앱 셸 캐시(jaeyunstudy-v6)를 활성화 시 정리한다.
 * - ◨ 오른쪽 ⏱ 스터디 패널 접기·열기 토글(헤더 ◨ · PC 상단 우측 ☰ 재열기 + 실행 중 mm:ss · 슬라이드 그리드 전환) 배포에서 CACHE_NAME을 jaeyunstudy-v8로 올려 이전 앱 셸 캐시(jaeyunstudy-v7)를 활성화 시 정리한다.
 * - 왼쪽 사이드바 접기/펴기 설정 온/오프 토글 배포에서 CACHE_NAME을 jaeyunstudy-v10으로 올려 이전 앱 셸 캐시(jaeyunstudy-v9)를 활성화 시 정리한다.
 * - 아이콘 플랫화(밝은 연보라 글줄을 본체 보라로 통일) 배포에서 CACHE_NAME을 jaeyunstudy-v9로 올려 이전 앱 셸 캐시(jaeyunstudy-v8)를 활성화 시 정리한다.
 * - 모바일 반응형 보강 배포에서 CACHE_NAME을 jaeyunstudy-v11로 올려 이전 앱 셸 캐시(jaeyunstudy-v10)를 활성화 시 정리한다.
 * - 모바일 사이드바 서랍 배포에서 CACHE_NAME을 jaeyunstudy-v13로 올려 이전 앱 셸 캐시(jaeyunstudy-v12)를 활성화 시 정리한다.
 * - 모바일 서랍 높이 버그(backdrop-filter containing block) 수정 배포에서 CACHE_NAME을 jaeyunstudy-v15로 올려 이전 앱 셸 캐시(jaeyunstudy-v13)를 활성화 시 정리한다.
 * - 아이콘 주소 버전(?v=2) 추가로 설치된 앱이 새 플랫 아이콘을 다시 받게 함, 캐시 v17
 * - 스터디 패널 닫기 버그(모바일 헤더 z70이 패널 z69·닫기 버튼을 덮고 하단 버튼이 패널 아래 깔림) 수정 배포에서 CACHE_NAME을 jaeyunstudy-v16으로 올려 이전 앱 셸 캐시(jaeyunstudy-v15)를 활성화 시 정리한다.
 * - 리뷰 버그 수정(퀴즈 정답 미리보기·키 동기화 기본 OFF·테마 활성 표시·접근성 라벨·오타) 배포에서 CACHE_NAME을 jaeyunstudy-v19로 올려 이전 앱 셸 캐시(jaeyunstudy-v18)를 활성화 시 정리한다.
 * - 리뷰 2차 마감(meta description·스터디 패널 빈 버튼·검색 아이콘 배치·유니코드 기호 SVG 교체) 배포에서 CACHE_NAME을 jaeyunstudy-v20으로 올려 이전 앱 셸 캐시(jaeyunstudy-v19)를 활성화 시 정리한다.
 * - 리뷰 3차 마감(빈 h2 정리·패널 버튼 aria-expanded 동기화·설정 드롭다운 라벨 보강) 배포에서 CACHE_NAME을 jaeyunstudy-v21로 올려 이전 앱 셸 캐시(jaeyunstudy-v20)를 활성화 시 정리한다.
 * - 리뷰 최종 마감(사이드바 닫힘 시 좌측 햄버거 버튼을 우측 버튼과 같은 top:12px로 정렬) 배포에서 CACHE_NAME을 jaeyunstudy-v22로 올려 이전 앱 셸 캐시(jaeyunstudy-v21)를 활성화 시 정리한다.
 * - 리뷰 최종 다듬기(텍스트 입력창 aria-label 보강·헤딩 계층 정리) 배포에서 CACHE_NAME을 jaeyunstudy-v23으로 올려 이전 앱 셸 캐시(jaeyunstudy-v22)를 활성화 시 정리한다.
 * - 마지막 수정(숨겨진 h1 표시·좌우 버튼 너비 통일·스위치 라벨 연결) 배포에서 CACHE_NAME을 jaeyunstudy-v24로 올려 이전 앱 셸 캐시(jaeyunstudy-v23)를 활성화 시 정리한다.
 * - 스크린샷 UI 개편(검정·회색 카드·하단 아이콘 탭바, ui.css/ui.js) 배포에서 CACHE_NAME을 jaeyunstudy-v25로 올려 이전 앱 셸 캐시(jaeyunstudy-v24)를 활성화 시 정리한다.
 * - AI 인사말·칩 표시와 입력창 하단 고정, 시험 답안지 카드 모바일 넘침 수정 배포에서 CACHE_NAME을 jaeyunstudy-v26으로 올려 이전 앱 셸 캐시(jaeyunstudy-v25)를 활성화 시 정리한다.
 * - AI 입력창이 API 키 안내 카드를 가리지 않게 여백 조정 배포에서 CACHE_NAME을 jaeyunstudy-v27로 올려 이전 앱 셸 캐시(jaeyunstudy-v26)를 활성화 시 정리한다.
 * - 아이콘을 공주대 로고(icon-knu-*.png)로 교체 배포에서 CACHE_NAME을 jaeyunstudy-v29로 올려 이전 앱 셸 캐시(jaeyunstudy-v28)를 활성화 시 정리한다.
 * - 실제 업로드된 아이콘 파일명(favicon.png·apple-touch.png·icon-192.png·icon-512.png, ?v=30)으로 참조 교체 배포에서 CACHE_NAME을 jaeyunstudy-v30으로 올려 이전 앱 셸 캐시(jaeyunstudy-v29)를 활성화 시 정리한다.
 * - 리뷰 수정(학습 패널 레이어·라이트 테마 대비·별/배지 가독성·상세 격자보기 숨김·모바일 터치/폰트) 배포에서 CACHE_NAME을 jaeyunstudy-v31로 올려 이전 앱 셸 캐시(jaeyunstudy-v30)를 활성화 시 정리한다.
 * - 리뷰 마지막 다듬기(PC 학습 패널 우측 레일 2열 그리드·359px 이하 보조 폰트 11px) 배포에서 CACHE_NAME을 jaeyunstudy-v32로 올려 이전 앱 셸 캐시(jaeyunstudy-v31)를 활성화 시 정리한다.
 * - 리뷰 수정(스터디 패널 100dvh 내부 스크롤·PC 패널 폭 축소와 본문 우측 여백·359px 보조 폰트 인라인 값 11px) 배포에서 CACHE_NAME을 jaeyunstudy-v33으로 올려 이전 앱 셸 캐시(jaeyunstudy-v32)를 활성화 시 정리한다.
 * - 아이콘 통일(메뉴 3줄·compose·clipboard-check·반짝이/톱니·도크 stroke 1.75·입력창 +/↑ SVG) 배포에서 CACHE_NAME을 jaeyunstudy-v39로 올려 이전 앱 셸 캐시(jaeyunstudy-v38)를 활성화 시 정리한다.
 * - 전송 화살표 복구(렌더 textContent가 SVG를 지우던 문제, 밝은 ↑) 배포에서 CACHE_NAME을 jaeyunstudy-v41으로 올려 이전 앱 셸 캐시(jaeyunstudy-v39)를 활성화 시 정리한다.
 * - PC 버그(초기 활성 탭·설정 이중 스크롤·패널 여백/플리·라이트 다중 활성)와 공통 마감(중복 닫기 제거·라인 아이콘·모바일 미세 여백) 배포에서 CACHE_NAME을 jaeyunstudy-v42로 올려 이전 앱 셸 캐시(jaeyunstudy-v41)를 활성화 시 정리한다.
 * - PC 설정 단일 스크롤(배경 잠금)·넓은 화면 패널 빈 공간 수정 배포에서 CACHE_NAME을 jaeyunstudy-v43으로 올려 이전 앱 셸 캐시(jaeyunstudy-v42)를 활성화 시 정리한다.
 * - 백색소음 채널별 합성 개선(빗방울·크랙클·카페 웅성거림·파도 주기·브라운 공진 제거)과 뽀모도로 PC 전체 화면 탭 전환 배포에서 CACHE_NAME을 jaeyunstudy-v44로 올려 이전 앱 셸 캐시(jaeyunstudy-v43)를 활성화 시 정리한다.
  * - 백색소음 자연스러움 개선(긴 스테레오 루프·공간 울림·제목에 맞는 질감) 배포에서 CACHE_NAME을 jaeyunstudy-v45로 올려 이전 앱 셸 캐시(jaeyunstudy-v44)를 활성화 시 정리한다.
  * - 플리 유튜브 연관검색어 4개 선택지(suggestqueries JSONP, API 키 없음) 배포에서 CACHE_NAME을 jaeyunstudy-v48으로 올려 이전 앱 셸 캐시(jaeyunstudy-v45)를 활성화 시 정리한다.
 * - 뽀모도로 스크롤 끝 여백 확대(마지막 카드 하단이 탭바에 잘리지 않게) 배포에서 CACHE_NAME을 jaeyunstudy-v49로 올려 이전 앱 셸 캐시(jaeyunstudy-v48)를 활성화 시 정리한다.
 * - 뽀모도로 카드 칸 정렬(열 너비·행 높이·간격·내부 여백 통일) 배포에서 CACHE_NAME을 jaeyunstudy-v50으로 올려 이전 앱 셸 캐시(jaeyunstudy-v49)를 활성화 시 정리한다.
 * - 뽀모도로 휠 스크롤 복구(행 높이 min-content, 카드 정렬 유지) 배포에서 CACHE_NAME을 jaeyunstudy-v51로 올려 이전 앱 셸 캐시(jaeyunstudy-v50)를 활성화 시 정리한다.
 * - 뽀모도로 일반 문서 흐름 전환(fixed 패널 폐지, body 스크롤) 배포에서 CACHE_NAME을 jaeyunstudy-v52로 올려 이전 앱 셸 캐시(jaeyunstudy-v51)를 활성화 시 정리한다.
 * - 백색소음 사용자 지정 채널(파일·URL 추가, 채널 삭제)과 토익 외 문서 정리 배포에서 CACHE_NAME을 jaeyunstudy-v53로 올려 이전 앱 셸 캐시(jaeyunstudy-v52)를 활성화 시 정리한다.
 * - 남은 이모지 7개(문서·시험·설정)를 모노크롬 선 아이콘으로 교체 배포에서 CACHE_NAME을 jaeyunstudy-v54로 올려 이전 앱 셸 캐시(jaeyunstudy-v53)를 활성화 시 정리한다.
 * - 탭바 크기·위치 고정과 스크롤바 거터 예약 배포에서 CACHE_NAME을 jaeyunstudy-v55로 올려 이전 앱 셸 캐시(jaeyunstudy-v54)를 활성화 시 정리한다.
 * - 뽀모도로 카드 높이 압축 배포에서 CACHE_NAME을 jaeyunstudy-v58으로 올려 이전 앱 셸 캐시(jaeyunstudy-v57)를 활성화 시 정리한다.
 * - 집중 기록 카드 겹침(요일 라벨·잔디 문구) 수정 배포에서 CACHE_NAME을 jaeyunstudy-v59로 올려 이전 앱 셸 캐시(jaeyunstudy-v58)를 활성화 시 정리한다.
 * - 외부 리뷰 지적 수정과 뽀모도로 화면 높이 균형 배포에서 CACHE_NAME을 jaeyunstudy-v60으로 올려 이전 앱 셸 캐시(jaeyunstudy-v59)를 활성화 시 정리한다.
 * - 뽀모도로 하단 빈 공간·집중기록 겹침 근본 수정 배포에서 CACHE_NAME을 jaeyunstudy-v61으로 올려 이전 앱 셸 캐시(jaeyunstudy-v60)를 활성화 시 정리한다.
 */
var CACHE_NAME = 'jaeyunstudy-v73';

var APP_SHELL = [
  './',
  './index.html',
  './plus.js?v=5',
  './plus.css?v=4',
  './ui.js?v=73',
  './ui.css?v=73',
  './manifest.webmanifest?v=73',
  './favicon.png?v=73',
  './apple-touch.png?v=73',
  './icon-192.png?v=73',
  './icon-512.png?v=73'
];

/* 절대 캐시하지 않는 외부 API 호스트 */
var EXTERNAL_API_HOSTS = [
  'firebaseapp.com',
  'firestore.googleapis.com',
  'googleapis.com',
  'gstatic.com',
  'accounts.google.com',
  'google.com',
  'ytimg.com',
  'youtube.com',
  'youtu.be',
  'cdnjs.cloudflare.com'
];

function isExternalApiHost(host) {
  host = String(host || '').toLowerCase();
  for (var i = 0; i < EXTERNAL_API_HOSTS.length; i++) {
    var h = EXTERNAL_API_HOSTS[i];
    if (host === h || host.slice(-(h.length + 1)) === '.' + h) return true;
  }
  return false;
}

/* 서비스워커(사이트 루트의 sw.js) 기준 상대 경로 → 절대 URL */
function scopeUrl(rel) {
  var base = self.location.href.replace(/sw\.js(\?.*)?$/, '');
  return new URL(rel, base).href;
}

/* 같은 출처 GET 응답만 캐시에 저장한다(외부 응답은 부르는 곳에서 이미 걸러짐) */
function putInCache(cacheKey, res) {
  try {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        return cache.put(cacheKey, copy);
      }).then(null, function () {});
    }
  } catch (e) {}
}

/* 네트워크 우선: 성공하면 최신 응답을 캐시에 갱신하고 그대로 반환, 실패(오프라인)하면 캐시 → fallbackKeys 순서로 폴백 */
function networkFirst(req, cacheKey, fallbackKeys, fetchInit) {
  return fetch(req, fetchInit).then(function (res) {
    putInCache(cacheKey, res);
    return res;
  }, function () {
    var keys = [cacheKey].concat(fallbackKeys || []);
    function tryKey(i) {
      if (i >= keys.length) return Promise.reject(new Error('offline'));
      return caches.match(keys[i]).then(function (hit) {
        return hit || tryKey(i + 1);
      });
    }
    return tryKey(0);
  });
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(APP_SHELL.map(function (u) { return cache.add(u).catch(function () {}); }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  /* POST(Gemini generateContent · streamGenerateContent?alt=sse 등)를 포함한 GET 외 요청은 캐시하지 않고 그대로 통과 */
  if (!req || req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* 외부 API(Firebase·Gemini·gstatic·cdnjs·YouTube)는 절대 캐시하지 않고 통과 */
  if (url.origin !== self.location.origin) return;
  if (isExternalApiHost(url.hostname)) return;

  if (req.mode === 'navigate') {
    /* HTML 문서: 네트워크 우선(no-cache 재검증으로 배포 직후 바로 새 버전), 오프라인이면 캐시된 index.html */
    event.respondWith(networkFirst(req, scopeUrl('./index.html'), [scopeUrl('./')], { cache: 'no-cache' }));
    return;
  }
  /* 같은 출처의 앱 셸(매니페스트·아이콘·파비콘)도 네트워크 우선 + 오프라인 캐시 폴백.
     캐시 키는 URL 문자열로 통일(Vary: Accept-Encoding 차이 때문에 Request 객체 매칭이 빗나가지 않게) */
  event.respondWith(networkFirst(req, url.href, [], undefined));
});

/* 복습 알림 클릭 → 오늘 복습으로 이동 */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = scopeUrl('./?tab=cards&mode=today');
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.registration.scope) === 0 && 'focus' in list[i]) {
          if ('navigate' in list[i]) list[i].navigate(target);
          return list[i].focus();
        }
      }
      return clients.openWindow(target);
    })
  );
});
