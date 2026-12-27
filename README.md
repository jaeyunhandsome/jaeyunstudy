# 📚 JaeyunStudy

강의 원문·자료를 모아 과목별 노트로 정리하고, 플래시카드·퀴즈로 복습하며, 본인의 무료 Gemini API 키로 요약·카드·퀴즈 자동 생성, 범용 AI 채팅까지 할 수 있는 정적 웹앱입니다. 서버가 없어 모든 입력은 방문자의 브라우저 `localStorage`에 저장되고, Gemini API 키는 기본적으로 같은 Google 계정으로 로그인한 폰·PC 사이에서 함께 동기화됩니다(`⚙ 설정 → ☁ 동기화`의 **`Gemini API 키도 같이 동기화`** 스위치로 끌 수 있으며, **JSON 백업 파일에는 스위치 상태와 관계없이 절대 포함되지 않습니다**). **Firestore + Google 로그인 실시간 자동 동기화는 기본 Firebase 프로젝트(`jaeyunstudy-df3d9`) 설정이 내장돼 있어, 사이트를 열고 `Google 로그인` 한 번만 하면 바로 사용할 수 있습니다.** (원하면 `고급: 다른 Firebase 프로젝트로 바꾸기`에서 다른 프로젝트로 교체할 수 있습니다.)

- 주소: https://jaeyunhandsome.github.io/jaeyunstudy/
- 배포: GitHub Pages (`main` · `gh-pages` 브랜치, `.nojekyll` 포함)

## 화면 구성

- **PC(≥900px)**: 왼쪽 고정 사이드바(210px) — 상단 앱 제목·요약(`노트 N · 카드 N · 퀴즈 N`)과 닫기 버튼 `◧`, 세로 탭 5개 **노트 / 카드 / 퀴즈 / AI / 자료**, 하단 **⚙ 설정**. 사이드바를 접으면(`asn_sidebar_collapsed`에 유지) 본문 좌측 상단의 `☰` 버튼으로 다시 열 수 있습니다. 오른쪽 본문은 가운데 정렬 · 좌우 여백 32px · 최대 1320px로 모든 탭·노트 상세가 같은 폭으로 정렬됩니다.
- **모바일(<900px)**: 상단 고정 헤더 + 가로 5등분 탭바 5개(**노트 / 카드 / 퀴즈 / AI / 자료**) · 우측 상단 **⚙ 설정**

## 기능

- **노트**: 내장 노트 4개(일반화학1 몰·화학양론 / 원자 구조와 주기율, 일반생물학1 세포의 구조와 소기관, 의학개론 바이오의약 1학년 공부 로드맵)와 새 과목·노트 추가. 노트 상세는 요약 · 마인드맵 · 암기 체크 · 원문 메모 4개 서브탭으로 구성됩니다. 요약·핵심·공식에는 마크다운과 `$...$` LaTeX 수식이 렌더링되고, 표는 내부 가로 스크롤 래퍼(`.md-table-wrap`) 안에서만 스크롤됩니다.
- **📊 학습 현황(5단계 #5)**: 노트 탭 맨 위 접힘 스트립(`오늘 복습 · 연속 N일 · 가장 가까운 시험 D-N`)과 펼침 패널(오늘 통계 · 최근 7일 막대 그래프 · 과목별 진도 · 시험 D-day 관리) — 아래 5단계 섹션 참고. 노트 상세 헤더의 **`공유`** 버튼으로 공유 링크·Markdown·HTML 저장.
- **카드 CSV(5단계 #7)**: 카드 탭의 `Anki CSV 내보내기` · `CSV 가져오기` — 아래 5단계 섹션 참고.
- **🖨 PDF / 인쇄 내보내기**: 노트 상세 상단의 `🖨 PDF/인쇄` 버튼 → 포함할 항목(요약·핵심·공식 / 마인드맵 / 암기 체크 / 카드 / 퀴즈 / 원문 메모)을 고르고 `🖨 인쇄 / PDF 저장`을 누르면 `window.print()`가 열려 브라우저의 ‘PDF로 저장’으로 저장할 수 있습니다. `@media print`에서 화이트 배경·검정 글씨 시험지 레이아웃이 적용되고 사이드바·탭바·버튼·설정 시트는 자동으로 빠집니다.
- **✎ 노트 편집(내장 노트 포함)**: 노트 상세의 `✎ 편집`을 누르면 제목 · 과목 · 주차/태그 · 요약 · 핵심 포인트 · 공식·정의(이름/식/메모) · 마인드맵 트리(대주제/소주제/상세) · 암기 체크 · 원문 메모를 인라인으로 고칠 수 있습니다. 내장 노트는 원본 코드를 두고 오버라이드 맵(`asn_note_edits`, `asn_subject_edits`, `asn_raw_<id>`)에 저장해 새로고침 후에도 유지됩니다.
- **⚙ 설정(통합 시트)**: 4개 섹션으로 나뉩니다.
  1. **AI 설정**: 맨 위 **AI 제공사** 전환(`Gemini` 기본 · `OpenRouter`)과 아래 두 블록 — ① **Gemini**(기존 그대로: Gemini API 키 저장/보기/삭제(브라우저 `localStorage` `asn_gemini_key`), 모델 선택(`gemini-3.5-flash-lite` 기본 · `gemini-3.8-flash` · `gemini-3.6-flash` · `gemini-3.1-flash-lite` · 직접 입력, `asn_gemini_model`), `내 키로 모델 불러오기`, `연결 테스트`, **AI 답변 스타일(시스템 프롬프트, `asn_ai_system_prompt`)** + 기본값 복원. 예전에 저장된 종료 모델(`gemini-2.5-flash`·`gemini-2.0-flash`·`gemini-2.0-flash-lite`)은 자동으로 `gemini-3.5-flash-lite`로 바꿔 줍니다.
    - **키가 없나요? 1분 무료 발급 방법**: 키 입력 칸 바로 아래 접힌 `<details>`(`id="aiKeyGuide"`)에 3단계 안내 — ① Google AI Studio 열기(`https://aistudio.google.com/apikey`) ② Google 로그인 → `API 키 만들기` 클릭 ③ 생성된 `AIza...` 키를 복사해 위 칸에 붙여넣기 → `저장`.
    - **⚡ 429 할당량 자동 폴백**: Gemini API가 `HTTP 429` 또는 `RESOURCE_EXHAUSTED`를 돌려주면 현재 모델 외의 폴백 후보 `['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash']`에서 최대 2회 자동으로 다시 시도하고, 성공하면 토스트 **`할당량 제한으로 {모델}로 자동 전환해 응답했어요`** 로 알려 줍니다(연결 테스트·연결 성공 메시지에는 실제로 응답한 모델이 표시됨). 모두 429면 `무료 할당량을 초과했어요 (429). 대체 모델(…)까지 모두 할당량이 가득 차 자동 전환하지 못했어요. 1분 정도 뒤에 다시 시도해 주세요. …` 안내와 함께 초안·입력을 그대로 보존합니다. 400/401/403/404/5xx 같은 다른 오류는 폴백 없이 바로 안내합니다.

    - **🌐 OpenRouter 무료 모델 제공사 (선택)**: `AI 제공사`를 `OpenRouter`로 바꾸면 OpenRouter 키 하나로 무료 모델(`:free` · `openrouter/free`)을 쓸 수 있습니다. 키는 `localStorage.asn_openrouter_key`에만 저장(마스킹·보기/숨기기·`저장`·`키 삭제`·`연결 테스트`, 발급 링크 `https://openrouter.ai/keys`), 모델은 `asn_openrouter_model`(기본 `openrouter/free`). 모델 선택 칸은 **무료 (크레딧 0원 · :free)** 6종(`openrouter/free` · `google/gemma-4-31b-it:free` · `google/gemma-4-26b-a4b-it:free` · `nvidia/nemotron-3-ultra-550b-a55b:free` · `nvidia/nemotron-3.5-super-vl:free` · `z-ai/glm-5.3:free`)과 **유료 (OpenRouter 크레딧 차감)** 프리셋(`openrouter/auto` · `openai/gpt-6.3-astra` · `anthropic/claude-sonnet-5.6` · `google/gemini-4-neon` · `deepseek/deepseek-v4.1-flash` · `meta-llama/llama-4-maverick` · `upstage/solar-pro4` · `openai/gpt-4o-mini`)으로 나뉘고, `직접 입력`으로 모델 ID를 넣을 수 있으며, `내 키로 모델 불러오기`는 `GET https://openrouter.ai/api/v1/models`로 목록을 받아 무료(:free·0원 가격)/유료로 나눠 더합니다. 선택한 제공사는 `asn_ai_provider`(Gemini면 키를 지워 기본값 유지)에 저장되고, **AI 채팅 탭 헤더**의 간단한 제공사/모델 전환 칸으로도 바로 바꿀 수 있습니다. Gemini 키(`asn_gemini_key`)·모델(`asn_gemini_model`)은 전환해도 그대로 유지됩니다.
    - **OpenRouter 호출 방식**: `POST https://openrouter.ai/api/v1/chat/completions`(`Authorization: Bearer <키>`, `HTTP-Referer: https://jaeyunhandsome.github.io/jaeyunstudy/`, `X-Title: JaeyunStudy`, 대화·자료 정리는 `stream: true` OpenAI 호환 SSE, `AbortController` `■ 중지`). AI 채팅·✨ AI로 자동 정리·AI 추가 문제 생성·`jaeyun-actions` 직접 편집 모두 선택한 제공사로 라우팅됩니다(제공사가 Gemini면 기존 Gemini 경로·429 폴백 그대로). 이미지는 `image_url`(data URL)로 보내고, PDF는 pdf.js로 글자를 뽑아 텍스트로 넣으며(뽑지 못하면 안내), 오디오 원본은 OpenRouter 텍스트·비전 모델이 직접 듣지 못하므로 고지 후 생략합니다. 429(무료 모델 하루 50회 등)·402·401·404는 한국어 안내를 보여 줍니다.
  2. **학습 · 화면**: 앱 표시 이름/부제(`asn_app_title`, `asn_app_subtitle`), 기본 시작 탭(`asn_default_tab`), 실전 퀴즈 기본 시간(문항당 30/45/60/90초, `asn_quiz_sec_per_q`), 내장 샘플 노트 4개 한 번에 숨기기/다시 보이기(`asn_builtin_hidden`).
  3. **데이터 관리**: `JSON 백업 내보내기`(노트·카드·퀴즈·채팅·설정·휴지통 전부, **Gemini API 키는 절대 포함하지 않음**), `JSON 백업 불러오기`(요약 미리보기 → 덮어쓰기/병합, API 키는 유지), `학습 기록 초기화`(체크·카드 상태·오답만), `전체 데이터 초기화`(2단계 확인 + API 키 유지 옵션), **`휴지통`**(개수 배지 + `휴지통 열기` → 항목별 `복원` / `영구 삭제` / `휴지통 비우기`, 모두 인라인 확인), **`로컬 사진·PDF 캐시 비우기`**(IndexedDB `jaeyunstudy_media` 사용량 표시 + 2단계 확인 후 비우기, 채팅 오디오·녹음 캐시도 함께 비워짐).
  4. **☁ 동기화**: 아래 ‘☁ 실시간 동기화’ 참고. 맨 위에 동기화 상태(`로그인 필요` / `실시간 동기화 중` / `방금 동기화됨 (HH:MM)` / `오류`) + 이메일과 큼직한 `Google 로그인` 버튼, 그 바로 아래에 **`Gemini API 키도 같이 동기화`** 토글 스위치(`asn_sync_include_key`, 기본 켜짐 — 켜 두면 한 기기에서만 넣어도 폰·PC에 같이 적용되고, 로그아웃하면 이 기기에서 API 키가 자동으로 지워짐), 로그인 후에는 `로그아웃` · `지금 올리기(PC→클라우드)` · `지금 받기(클라우드→기기)`가 나옵니다. 같은 Google 계정 안내 문구가 한 줄 있고, `고급: 다른 Firebase 프로젝트로 바꾸기` `<details>` 안에 Firebase 설정 붙여넣기(`asn_fb_config`) / `설정 저장` / `설정 초기화`(기본 `jaeyunstudy-df3d9`로 복귀), Firestore 보안 규칙 코드 블록과 `규칙 복사` 버튼, 승인된 도메인 안내가 접혀 있습니다. 데이터가 약 900KB를 넘으면 400KB 청크 분할 안내(개수·최대 20청크 ≈ 8MB)가 표시됩니다.
- **AI 탭(범용 채팅)**: ChatGPT·Gemini처럼 바로 대화하는 멀티턴 채팅.
  - 대화 목록(`asn_chats`, `asn_chat_msgs_<id>`), `+ 새 대화`, 첫 질문 앞부분 자동 제목, 인라인 이름 변경/삭제.
  - 참고 노트 선택(선택사항): 고른 노트 내용을 `systemInstruction`에 넣어 내 자료 기반으로 답변, 안 고르면 일반 범용 AI.
  - `.pdf`(≤15MB base64 `inlineData`) · `.txt` / `.md` 파일 첨부.
  - **오디오 파일 첨부(강의 녹음)**: `📎 사진 · PDF · 오디오 · TXT · MD 첨부` 버튼으로 `.m4a · .mp3 · .wav · .ogg · .webm · .aac · .flac` 오디오(최대 15MB, 다른 첨부와 합쳐 15MB 안전 한도)를 올리면 Gemini `inlineData`로 오디오 내용을 직접 읽어 정리합니다. 첨부 전에는 `🎙 파일명 · 크기 · <audio controls> 재생 미리보기 · × 제거` 칩으로 보이고, **오디오만 올려 보내면 `이 오디오 내용을 정리해 설명해 줘.`라는 기본 질문으로 전송**합니다. 15MB를 넘으면 `15MB 이하로 줄이거나 나눠서 올려 주세요` 안내와 함께 클로바노트로 글을 뽑아 `.txt`로 붙여넣는 대안을 알려 줍니다.
  - **🎙 직접 마이크 녹음 (MediaRecorder)**: `🎙 녹음` 토글 버튼 → 마이크 권한 허용 → 녹음 중에는 **빨간 점 · 경과 타이머(`00:12`) · `■ 정지` 버튼 · `폰 화면을 끄면 녹음이 끊길 수 있어요. 긴 수업은 기본 녹음기/클로바노트 파일 업로드를 권장해요.`** 안내가 표시됩니다. `■ 정지`(또는 토글 다시 누르기)를 누르면 녹음이 오디오 칩으로 자동 첨부됩니다. 권한 거부 · 마이크 없음 · 다른 앱 사용 중 · 미지원 브라우저 · HTTPS 아님 · 녹음 오류 · 빈 녹음 · 15MB 초과 시 각각 명확한 안내를 보여 주고, 실패해도 기존 채팅·첨부 기능에는 영향이 없습니다. **녹음·오디오 원본 base64는 `localStorage`·Firestore 동기화·JSON 백업에 절대 저장하지 않고**, 채팅 메시지에는 메타데이터(`files` + `media` id·kind·name·mimeType·size)만, 원본은 IndexedDB 로컬 캐시(`jaeyunstudy_media`)에만 보관합니다.
  - **사진(이미지) 첨부**: `📎 사진 · PDF · 오디오 · TXT · MD 첨부` 버튼에서 여러 장을 한 번에 고르거나(`multiple`, 합쳐서 최대 5개), **PC에서는 스크린샷을 채팅 입력 영역에 `Ctrl+V`로 붙여넣기(paste)하거나 끌어다 놓기(drop)** 할 수 있습니다. 전송 전에는 썸네일 + 파일명/크기 + `×` 칩으로 보이고, 보내면 Gemini `inlineData`로 사진을 직접 읽어 풀이·설명합니다(사진만 올리고 텍스트 없이 보내면 `이 이미지를 분석해 설명해 줘.`로 전송). 긴 변 1600px·1.5MB가 넘는 사진은 `<canvas>`로 JPEG(품질 0.82, 긴 변 최대 1600px) 자동 축소하고, 작은 PNG 스크린샷은 원본 그대로 유지합니다.
  - **저장 용량 안전장치**: 채팅 기록(`asn_chat_msgs_<id>`)에는 사진·오디오 원본 base64를 저장하지 않고 `{ name, mimeType, size, isImage: true }` 메타데이터와 `media`(IndexedDB 레코드 id·kind(image/pdf/audio)·name·mimeType·size)만 남깁니다(전송 중인 첨부는 메모리에서 원본 base64 사용, Firestore 동기화는 400KB 청크 분할로 큰 데이터도 동기화).
  - **이전 사진·PDF·오디오 재참조 (IndexedDB 로컬 캐시)**: 채팅에서 보낸 사진·PDF·오디오 원본은 브라우저 `IndexedDB`(`jaeyunstudy_media` 데이터베이스, `blobs` 스토어)에만 보관되고 동기화·백업에는 포함되지 않습니다. 같은 세션에서 후속 질문을 보내면 **최근 2개 유저 메시지의 사진/PDF/오디오를 Gemini 요청에 자동으로 다시 포함**해 `"아까 그 3번 문제 다시 설명해 줘"` 같은 질문이 실제로 동작합니다(합계 15MB 안전 한도, 최신 첨부 우선). 말풍선에는 이전 사진이 작은 썸네일로, 오디오는 `<audio controls>` 플레이어로 계속 보이고 사진을 클릭하면 확대 모달이 열립니다. 새로고침 후에도 같은 브라우저에서는 IndexedDB에서 썸네일·오디오·재참조가 유지됩니다. 대화를 삭제하면 그 대화의 IndexedDB blob도 함께 지워집니다.
  - **마크다운 + LaTeX 수식 렌더링**: AI 답변에서 `$...$`, `$$...$$`, `\(...\)`, `\[...\]` 수식을 KaTeX로 렌더링하고 표(`| a | b |`), 코드 블록, 굵게/기울임/목록/인용을 다크 테마로 표시합니다. HTML은 먼저 이스케이프하고, KaTeX를 불러오지 못하거나 오프라인일 때는 원문 텍스트를 안전하게 그대로 보여 줍니다.
  - **⚡ AI 응답 스트리밍(4단계 #1)**: Gemini REST SSE(`:streamGenerateContent?alt=sse`)로 답변 토큰을 AI 말풍선에 실시간으로 흘려 보여 줍니다(`chatStreamBubble` · `● 응답 작성 중 · N자`). 생성 중에는 **`■ 중지`** 버튼(`AbortController`)이 나타나 멈출 수 있고, 이미 받은 부분 텍스트는 답변으로 저장됩니다(받은 글이 없으면 질문만 남고 입력은 복원하지 않음). 청크 도착 전 `429`/`503`(또는 `RESOURCE_EXHAUSTED`)이면 폴백 모델로 스트리밍 재시도, 스트림 엔드포인트가 실패하거나 SSE가 아닌 응답이면 기존 `generateContent`(429 폴백 포함)로 조용히 폴백합니다. 스트리밍 중에는 말풍선이 화면 아래로 28px 넘게 내려갈 때만 부드럽게 따라 내려가고, 사용자가 위로 스크롤하면(120px 이상 벗어남) 자동 스크롤을 멈췄다가 맨 아래로 돌아오면 재개합니다.
  - 안전한 렌더링(`esc()` + `pre-wrap` + 마크다운/수식 렌더러), 답변마다 `복사` · `노트로 저장`(제목/과목 인라인 선택 → `asn_notes`에 저장), `답변 생성 중…` 로딩, 실패 시 입력·첨부 복원, 키 미설정 시 `설정 → AI 설정 열기` 안내.
  - **🤖 자동 참고 + AI 직접 편집(6단계)**: `자동으로 노트·자료 참고하기`(기본 켜짐)가 질문과 관련된 노트·카드·퀴즈를 색인에서 찾아 참고하고 **`📚 참고됨: 노트 N개 · 카드 M개`** 칩으로 알려 줍니다. AI가 `jaeyun-actions` 블록으로 제안한 노트·카드·퀴즈 추가·수정·삭제는 **변경 미리보기 카드**의 `적용`/`취소`로 확정하며, 삭제는 30일 휴지통으로 갑니다 — 아래 6단계 섹션 참고.
- **과목 관리**: 과목 필터 줄의 `⚙ 과목 관리`에서 과목 이름 변경 · 삭제(노트는 ‘기타’로 이동) · 순서 이동(↑↓) · 추가. 내장 과목도 이름 변경/삭제 가능(`asn_subject_edits`, `asn_subject_order`).
- **카드**: 플래시카드 19장 뒤집기, 헷갈림/알고 있음 표시, 섞기. `+ 카드 추가`(과목/노트 선택, 질문/정답/해설), 현재 카드 `✎ 수정`/`삭제`(2단계 확인, 삭제 시 휴지통으로 이동). 내장 카드 수정은 `asn_card_edits`, 삭제는 `asn_card_del_<id>`.
  - **빈칸(cloze) 카드(4단계 #4)**: 카드 질문(q)에 `{{정답}}` 또는 `{{정답::힌트}}`를 쓰면 자동으로 빈칸 카드가 됩니다(기존 카드는 그대로 일반 카드). 앞면(`fc-q-cloze`)에서는 정답을 HTML에도 넣지 않고 힌트가 있으면 힌트, 없으면 `___` 빈칸 알약(`cloze-blank`)으로 보여 주고 `빈칸` 배지가 붙습니다. 카드를 뒤집으면 문장 안 정답이 보라색 인라인 강조(`cloze-answer`)로 드러나고 아래에 정답(`a`)·한 줄 해설(`ex`)이 이어집니다. 빈칸 정답·힌트·해설은 모두 `esc()`로 이스케이프해 XSS 안전합니다. 카드 편집기의 **`+ 빈칸 예시`** 버튼은 선택한 문구를 `{{...}}`로 감싸고, 선택이 없으면 예시 문장(빈 질문) 또는 `{{정답::힌트}}` 템플릿을 넣습니다. SM-2(`asn_srs_v1`) 4단계 평가는 빈칸 카드에도 그대로 적용됩니다.
  - **PC 키보드 단축키(4단계 #4, ≥900px에서만 키캡 힌트 표시)**: `input`·`textarea`·`select`·`[contenteditable]` 안에서 입력 중이거나 Ctrl/Meta/Alt·IME 조합 입력 중, 설정/확대 모달이 열려 있거나 카드 편집 폼이 열려 있을 때는 무시합니다. **카드 탭**: `Space` 카드 뒤집기(앞↔뒤), `←`/`→` 이전·다음 카드, `1`~`4` SM-2 평가(`1` 다시 · `2` 어려움 · `3` 보통 · `4` 쉬움, **뒤집은 뒤에만** 동작하며 뒤집기 전에는 무시). **퀴즈 탭(연습·오답 모드)**: `1`~`4` 보기 1~4 선택(객관식은 보기 인덱스, OX는 `1`=O · `2`=X, `3`/`4` 무시), 답한 뒤 `Enter`로 다음 문제(마지막 문제면 결과 보기). 목록·실전 타이머 모드에서는 퀴즈 단축키를 받지 않습니다. 키캡 힌트 줄(`cardKeyHints` · `quizKeyHints`)은 모바일에서 숨겨집니다.
  - **🔁 Anki식 SM-2 간격 반복 복습**: `카드` 탭 맨 위에 복습 범위 칩 **`전체 카드`** / **`오늘 복습 (N)`** 이 있어요(`오늘 복습` = `dueAt ≤ 지금`이거나 한 번도 평가하지 않은 신규 카드, 현재 과목·노트·상태 필터 범위 기준). 카드를 뒤집으면 질문/답 아래에 **4단계 SM-2 평가 버튼 `다시(1분)` / `어려움` / `보통` / `쉬움`** 이 나타나고 각 버튼 아래에 다음 복습 간격 미리보기(`1분`·`10분`·`1일`·`4일` …)가 붙습니다. 평가하면 `localStorage.asn_srs_v1`의 `cardId → { reps, interval, ease, dueAt, lastRatedAt }`(간격 단위는 일, 1분 = 1/1440일)에 다음 복습 일정을 저장하고 기존 학습 상태(`asn_card_<id>`, 다시→헷갈림·나머지→알고 있음)도 함께 갱신하며, `오늘 복습` 큐에서 빠진 카드는 다음 `dueAt`까지 기다립니다. `오늘 복습` 큐를 다 비우면 완료 카드 **`오늘 복습할 카드를 다 봤어요! 🎉`**(다음 복습 예정 시각 + `전체 카드 보기`)가 뜹니다. 기존 `헷갈림`·`알고 있음`·`섞기`·`기록 초기화`(`asn_srs_v1` 까지 함께 삭제)는 그대로이며, `asn_*` 키라서 Firestore 실시간 동기화·JSON 백업에도 자동으로 포함됩니다.
    - SM-2 계산(`srsNext`, 순수 함수): ease `EF' = EF + (0.1 − (5−q)(0.08 + (5−q)·0.02))`(최소 1.3), q는 다시 1 · 어려움 3 · 보통 4 · 쉬움 5. `다시` → reps 0, **1분** 뒤 · `어려움` → 새 카드 **10분**, 이후 `직전 간격 × 1.2`일(최소 1일) · `보통` → 새 카드 **1일**, 두 번째 **6일**, 이후 `round(직전 간격 × EF)`일 · `쉬움` → 새 카드 **4일**, 이후 `round(직전 간격 × EF × 1.3)`일.
- **퀴즈**: 15문항(객관식·OX) 연습, 오답만 다시 풀기, 실전 타이머(시험 시작을 눌러야 시작, 문항당 기본 시간 기준 권장 시간 표시), 제출 시 문항별 해설 리포트, **목록 보기**.
  - `+ 문제 추가`(과목/노트, 객관식/OX, 문제·보기·정답·해설), 각 문제 카드의 `✎ 수정`/`삭제`(2단계 확인, 삭제 시 휴지통으로 이동). 내장 문제 수정은 `asn_quiz_edits`, 삭제는 `asn_quiz_del_<id>`.
  - **PC 단축키**: 연습·오답 모드에서 `1`~`4` 보기 선택(OX는 `1`=O · `2`=X), 답한 뒤 `Enter` 다음 문제(위 카드 탭 단축키 설명 참고).
- **자료**:
  - 텍스트·`.txt`/`.md` 파일·유튜브 강의 링크를 저장하고 정리 프롬프트를 클립보드로 복사(키가 없어도 동작).
  - **✨ AI로 자동 정리**: Gemini API(`x-goog-api-key` 헤더, JSON 응답 모드)로 노트·요약·마인드맵·암기 체크·플래시카드·퀴즈를 만들어 노트 탭에 저장하고 상세 화면으로 이동합니다. **4단계부터 스트리밍(`:streamGenerateContent?alt=sse`)으로 동작**해 생성 중 진행 박스(`matStream`)에 상태(`응답 스트리밍 중… · N자`)·최근 ~480자 미리보기(`matStreamPreview`)·**`■ 중지`** 버튼(`matAiStopBtn`)이 보이고, 끝나면 받은 전체 텍스트를 그대로 JSON으로 해석해 저장합니다(중지하면 JSON이 끝나지 않았으므로 저장하지 않고 초안·입력은 그대로 보존). 스트림 실패·비-SSE 응답은 기존 `generateContent`(+429 자동 폴백)로 폴백하며, 긴 PDF 청크 분할 정리는 기존 `generateContent` 경로를 유지합니다. 카드 생성 프롬프트는 정의·용어·공식에 `{{정답}}`/`{{정답::힌트}}` 빈칸(cloze) 카드도 쓸 수 있도록 안내합니다.
  - **PDF 직접 첨부**: `.pdf`(최대 15MB)는 브라우저 메모리에서 base64로 읽어 Gemini `inlineData`로 그대로 보냅니다(스캔 PDF 포함).
  - **큰 PDF(15MB 초과) · 긴 PDF(15쪽 이상) 분할 정리**:
    - 15MB를 넘는 PDF를 골라도 막지 않고, `pdf.js`(cdnjs 3.11.174, 필요할 때만 동적 `<script>`로 지연 로드)로 페이지별 텍스트를 추출해 청크(최대 15쪽 또는 약 12,000자)로 나눕니다.
    - `자료` 탭의 **긴 PDF 분할 정리** 패널에서 쪽 범위를 골라 `선택 쪽만 정리`, 또는 `전체 분할 정리` — 청크별로 요약·핵심·공식·마인드맵·암기 체크·플래시카드·퀴즈를 뽑아 **1개 노트로 합병**합니다. 진행 상황은 `청크 1/3 정리 중… (1–11쪽)`처럼 표시되고, 중간에 실패하면 완료된 청크 결과를 보관해 두었다가 다음 시도에서 이어서 정리합니다.
    - 15MB 이하 일반 PDF는 기존처럼 `inlineData` 직독이 기본이고, 15쪽 이상이면 분할 정리를 권하는 안내(→ `텍스트를 추출해 분할 정리로 전환`)만 추가로 보여 줍니다.
    - 텍스트가 거의 없는 대용량 스캔 PDF는 `텍스트가 없는 스캔 PDF예요. 페이지 수를 줄이거나 사진으로 올려 주세요.`라고 안내합니다. pdf.js를 불러오지 못해도 기존 동작(15MB 이하 inlineData)은 그대로 유지됩니다.
  - **사진(이미지) 첨부**: `📷 사진 · 🎙 오디오 · .txt / .md / .pdf 불러오기`에서 강의 슬라이드·칠판·교재 사진을 여러 장 한 번에 골라(`multiple`) 최대 5장까지 누적 첨부할 수 있습니다. 썸네일 + 파일명/크기 + `×` 제거 칩으로 보이고, 긴 변 1600px·1.5MB가 넘는 사진은 `<canvas>`로 JPEG(품질 0.82, 긴 변 최대 1600px)로 자동 축소해 `inlineData`에 담습니다(작은 사진·PNG 스크린샷은 원본 유지, 합쳐서 15MB 이하). 텍스트가 비어 있어도 **사진만으로 `✨ AI로 자동 정리`** 를 실행할 수 있고, 선택한 사진들은 기존 텍스트·PDF와 함께 Gemini `contents[0].parts`로 전송됩니다. 임시 첨부 사진의 base64는 `localStorage`·동기화·세션 초안 어디에도 저장하지 않고 이름·형식·크기 메타데이터만 남깁니다.
  - **오디오 파일 첨부 · 🎙 직접 녹음 (강의 녹음)**: 같은 파일 버튼(`accept`에 `audio/*,.m4a,.mp3,.wav,.ogg,.webm,.aac,.flac` 추가)으로 강의 녹음 오디오(최대 15MB)를 고르거나, 옆의 `🎙 녹음` 토글 버튼으로 마이크(`getUserMedia({ audio: true })` + `MediaRecorder`, `audio/webm` 또는 브라우저 지원 MIME)로 바로 녹음할 수 있습니다. 녹음 중에는 **빨간 점 + 경과 타이머(`00:12`) + `■ 정지` 버튼 + 화면 꺼짐 주의 한 줄 안내**가 보이고, 정지하면 `🎙 파일명 · 크기 · <audio controls> 재생 미리보기 · × 제거` 칩으로 자동 첨부됩니다. **오디오만 올리고 `✨ AI로 자동 정리`** 를 누르면 핵심 요약·포인트·공식·플래시카드·퀴즈·마인드맵이 담긴 노트를 만들고(`inlineData: { mimeType, data }`로 Gemini에 직접 전송), 텍스트·사진·PDF와 함께 첨부해도 됩니다. 오디오 원본 base64는 `localStorage`·Firestore 동기화·JSON 백업·세션 초안에 저장하지 않으며(초안에는 이름·형식·크기만, 새로고침 후에는 `다시 선택 필요`로 표시), 15MB를 넘으면 친절한 용량 안내와 클로바노트/텍스트 분할 대안을 알려 줍니다. 권한 거부·마이크 없음·미지원·HTTPS 아님 등 오류도 각각 안내합니다.
  - 유튜브 링크는 프롬프트에 함께 넣어 참고 자료로만 쓰고, 실패해도 입력한 초안·PDF 첨부는 그대로 남습니다.
  - **▶ 유튜브 링크 미리보기**: `유튜브 강의 링크` 칸에 유효한 `youtube.com`/`youtu.be` 링크(`watch?v=` · `youtu.be/` · `/shorts/` · `/embed/` · `/live/`)를 넣으면 영상 ID(11자)를 뽑아 **깔끔한 썸네일 카드**(`https://i.ytimg.com/vi/{id}/hqdefault.jpg`, `referrerpolicy="no-referrer"`)를 보여 주고, `https://www.youtube.com/oembed?url=…&format=json`에서 받은 **영상 제목**을 덧붙입니다(실패하면 제목만 조용히 생략, 썸네일이 깨지면 카드 자동 숨김, 입력이 유효하지 않으면 아무 요청도 나가지 않음).
  - 그 아래 접힌 **`💡 유튜브 스크립트, 한 번에 붙여넣기 팁`** 에는 `유튜브는 브라우저 보안상 자막을 자동 수집할 수 없어요. 영상 설명란 '...더보기 → 스크립트 표시'에서 복사해 위 본문에 붙여넣으면 훨씬 정확하게 정리돼요!` 안내가 있습니다.
- **노트 상세의 AI 기능**:
  - **✨ AI 추가 문제 생성**: 노트의 요약·핵심 포인트·원문을 근거로 객관식/OX 4문항을 만들어 기존 퀴즈에 추가합니다.

## ☁ 실시간 동기화 (기본 연결 완료 — Google 로그인만 하면 바로 사용 가능)

Firebase 웹 설정이 `DEFAULT_FIREBASE_CONFIG`로 코드에 내장돼 있습니다(프로젝트 `jaeyunstudy-df3d9`, Firebase 웹 `firebaseConfig`는 공식 공개 클라이언트 식별자이며 실제 접근 제어는 Firestore 보안 규칙 `request.auth.uid == uid`가 담당합니다).

- 앱을 열면 기본 프로젝트로 자동 연결되어 상태가 **`로그인 필요`**로 표시되고 **`Google 로그인`** 버튼이 바로 보입니다.
- 같은 Google 계정으로 폰·PC에서 `Google 로그인`을 누르면 노트·카드·퀴즈·AI 대화가 실시간으로 동기화되고, **`Gemini API 키도 같이 동기화`** 스위치가 켜져 있으면(기본값) Gemini API 키도 같은 계정으로 함께 동기화됩니다. 이미 로그인 세션이 남아 있는 재방문자는 자동 로그인 + 실시간 동기화로 이어집니다. (팝업이 차단되면 자동으로 로그인 페이지 이동 방식으로 바뀝니다.)
- `localStorage.asn_fb_config`에 사용자 지정 설정이 있으면 그것을 우선 사용하고, 비어 있으면 내장 기본 설정을 씁니다. `설정 초기화`를 누르면 `asn_fb_config`를 지워 기본(`jaeyunstudy-df3d9`) 설정으로 복귀합니다.
- 오프라인이거나 SDK CDN을 불러오지 못해도 노트·카드·퀴즈·AI·자료·설정 기능은 그대로 동작합니다.

### 다른 Firebase 프로젝트로 바꾸려면 (`고급: 다른 Firebase 프로젝트로 바꾸기`)
1. [Firebase 콘솔](https://console.firebase.google.com/)에서 무료 프로젝트를 만들고 **웹 앱(`</>`)**을 추가합니다.
2. 콘솔 → 프로젝트 설정 → 내 앱의 `const firebaseConfig = { ... }` 코드를 통째로 복사해 `⚙ 설정 → ☁ 동기화 → 고급: 다른 Firebase 프로젝트로 바꾸기 → Firebase 설정 붙여넣기`에 붙여넣고 `설정 저장`을 누릅니다. (`apiKey · authDomain · projectId · appId` 자동 파싱 → `localStorage.asn_fb_config`)
3. 콘솔 → **Authentication** → `Sign-in method`에서 **Google**을 사용 설정합니다.
4. 콘솔 → Authentication → `Settings` → **승인된 도메인(Authorized domains)**에 `jaeyunhandsome.github.io`를 추가합니다.
5. 콘솔 → **Firestore Database** → `규칙`에 아래 보안 규칙을 붙여넣고 게시합니다(앱의 `규칙 복사` 버튼으로도 복사 가능).

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

6. 앱에서 `Google 로그인`을 누릅니다.

### 동작
- **저장 위치**: 본문이 작으면(400KB 이하) 기존처럼 단일 문서 **`users/{uid}/app/state`** — `{ schema: 2, updatedAt, deviceLabel, data }`. 본문이 커지면 **자동으로 schema 3 청크 분할**로 전환합니다: UTF-8 안전 **약 400KB(=409,600B) 단위 조각**을 `users/{uid}/sync_chunks/c_0, c_1, …`에 먼저 쓰고, 마지막에 매니페스트 문서 `users/{uid}/app/state`를 `{ schema: 3, updatedAt, deviceLabel, chunked: true, chunkCount, totalBytes, dataHash }`로 바꿉니다. 보안 규칙 `match /users/{uid}/{document=**}` 하위 경로라 기존 규칙 그대로 동작합니다.
- **읽기 자동 호환**: `schema: 2`(단일 `data`)는 기존대로 즉시 복원하고, `schema: 3`(`chunked: true`, `chunkCount`)은 `c_0..c_{n-1}`을 병렬 조회(`getDoc`)해 이어 붙인 뒤 `dataHash`로 검증하고 파싱해 복원합니다. 작은 데이터는 계속 schema 2로 쓰므로 구버전 클라이언트도 그대로 읽습니다.
- **꼬리 청크 정리**: 청크 수가 줄거나(예: 3 → 2) 다시 400KB 이하(schema 2)로 돌아가면 쓰지 않는 `c_n..` 문서를 `deleteDoc`으로 지웁니다. 청크를 먼저 쓰고 매니페스트를 마지막에 바꾸므로 전환 중에도 읽는 쪽이 항상 완전한 한 세대를 보게 되고, 중간에 실패하면 매니페스트가 바뀌지 않아 이전 데이터가 유지됩니다(조각이 섞인 상태는 `dataHash` 불일치로 거부하고 `클라우드의 분할 데이터가 서로 맞지 않아요`라고 안내).
- **동기화 대상**: `asn_*` 키 전체(JSON 백업과 같은 범위). **`asn_gemini_key`(Gemini API 키)와 `asn_openrouter_key`(OpenRouter API 키)는 `Gemini API 키도 같이 동기화` 스위치가 켜졌을 때만 포함**되고(기본 켜짐), 꺼짐 상태에서는 이 기기의 키를 업로드하지 않고 원격 키로 로컬 키를 덮어쓰지도 않습니다. `asn_fb_config`·`asn_sync_meta`(동기화 설정/기기 메타)·`asn_sync_include_key`(키 동기화 스위치, 기기별 설정)·`asn_sidebar_collapsed`(기기별 화면 설정)는 항상 제외합니다. **대화 사진·PDF·오디오 로컬 캐시(IndexedDB `jaeyunstudy_media`)와 녹음 원본도 동기화·JSON 백업에 포함되지 않습니다**(기기별 캐시).
- **API 키 동기화와 보호**:
  - 스위치 켜짐(기본): 한 기기에서만 키를 넣어도 다른 기기로 자동 반영되고, 원격에 키가 있으면 로컬 키가 달라도 그 값으로 맞춥니다. 원격에 키가 없을 때는 로컬 키를 지우지 않습니다.
  - **실수로 원격 키를 지우지 않음**: 로컬 키가 비어 있는 기기가 업로드할 때는 클라우드에 이미 있던 키를 그대로 보존합니다(스위치가 꺼진 기기가 업로드할 때도 이 기기의 키는 절대 올리지 않고 클라우드의 기존 키만 유지). 클라우드 키가 지워지는 경우는 스위치가 켜진 기기에서 명시적으로 `키 삭제`를 누른 뒤 업로드될 때뿐입니다.
  - **로그아웃 = 공용 PC 키 정리**: 스위치가 켜진 상태로 `로그아웃`하면 이 기기의 `localStorage.asn_gemini_key`를 즉시 지우고 AI 설정 입력 칸·상태 표시도 비웁니다(`로그아웃했어요. 이 기기에 저장된 API 키도 함께 지웠어요.`). 클라우드의 키는 그대로 남아 다시 로그인하면 즉시 복원됩니다. 스위치를 끈 기기는 직접 넣은 키를 로그아웃해도 지우지 않습니다.
  - **JSON 백업 제외**: 수동 JSON 백업·복원에서는 스위치 상태와 관계없이 `asn_gemini_key`를 절대 넣지 않습니다.
- **자동 업로드**: 로그인 + 동기화 상태에서 로컬 저장이 생기면 1.2초 디바운스 후 `setDoc`. 원격 스냅샷을 적용하는 동안에는 에코 업로드 방지 플래그로 다시 올리지 않습니다.
- **실시간 수신**: 다른 기기의 `updatedAt`이 더 최신이면 로컬에 반영하고 화면을 다시 그린 뒤 `다른 기기에서 동기화됐어요` 토스트를 보여 줍니다.
- **첫 로그인 안전장치**: 클라우드에 데이터가 있는데 이 기기에도 아직 동기화하지 않은 데이터가 있으면 덮어쓰기 전에 선택 카드(`클라우드에서 받기` / `현재 기기 내용 올리기` / `병합하기`)를 띄웁니다.
- **Firestore 1MB 한도 대응(청크 분할)**: 예전처럼 1MB를 넘으면 업로드를 막지 않습니다. 본문이 400KB를 넘으면 약 400KB 청크(`sync_chunks/c_i`)로 나눠 저장하고, 안전 상한은 **20청크 ≈ 8MB**입니다(약 900KB를 넘으면 청크 수 안내 표시, 상한을 넘으면 `안전 상한 20개(약 8.0 MB)를 넘어 올리지 않았어요`라고 알려 줍니다). API 키 보호 규칙(스위치 OFF 기기의 클라우드 키 보존·로그아웃 시 로컬 키 삭제·JSON 백업 제외)은 청크 분할에서도 그대로 유지됩니다.
- **SDK 로드**: 앱을 열면 기본 설정으로 Firebase JS SDK v11 모듈 CDN(`www.gstatic.com/firebasejs/11.10.0/`)을 동적 `import()`로 불러와 초기화합니다. 오프라인 등으로 불러오지 못하면 상태가 `오류`로 바뀌고 노트·카드·퀴즈·AI·자료 기능은 그대로 동작합니다.
- **백업·초기화**: JSON 백업에는 `asn_gemini_key`·`asn_openrouter_key`·`asn_fb_config`·`asn_sync_meta`·`asn_sync_include_key`가 포함되지 않으며, 백업 덮어쓰기·전체 데이터 초기화에서도 동기화 설정(키 동기화 스위치 포함)은 유지됩니다. `설정 초기화`는 이 기기의 사용자 지정 Firebase 설정만 지워 기본 연결(`jaeyunstudy-df3d9`)로 돌아가며, 클라우드 데이터는 그대로 둡니다.
- **기기별 메타**: 마지막으로 맞춘 시각과 내용 지문을 `localStorage.asn_sync_meta`에 저장해, 다시 열었을 때 “로컬 수정이 있는지”를 판단합니다.

## 🗑 휴지통 · 되돌리기 (4단계 #6 · `asn_trash_v1`)

- 노트·카드·문제를 삭제하면 바로 지우지 않고 `localStorage.asn_trash_v1` 배열에 `{ tid, kind: note|card|quiz, id, title, deletedAt, expiresAt }`로 넣습니다(최대 60개, **30일 보관**). 페이지를 열 때 `trashPruneExpired()`가 `expiresAt`이 지난 항목을 자동으로 정리합니다(바뀐 게 없으면 저장소에 쓰지 않음).
- 실제 숨김은 기존 소프트 삭제 플래그(`asn_deleted_<id>` · `asn_card_del_<id>` · `asn_quiz_del_<id>`)가 그대로 유지하므로, **복원은 그 플래그만 지워** 편집 오버레이·학습 기록을 보존한 채 되살립니다.
- 삭제 직후 화면 하단에 **되돌리기 바**(`#undoBar`, ~7초)가 떠서 `되돌리기` 한 번으로 방금 삭제한 항목을 복원합니다(`×`로 닫기). 시간이 지나면 바만 닫히고 항목은 휴지통에 남습니다.
- **`⚙ 설정 → 데이터 관리 → 휴지통`**: 개수 배지(`#trashCount`)와 `휴지통 열기 (N)` → 항목별 `복원` · `영구 삭제`(인라인 확인) · `휴지통 비우기`(인라인 확인). `window.confirm()`은 쓰지 않습니다. 영구 삭제는 내장 항목이면 숨김 플래그를 유지하고 수정 오버레이·학습 기록·SRS를 정리하고, 사용자 추가 항목이면 `asn_notes`/`asn_cards`/`asn_quizzes`와 원문·체크·오답·SRS·편집 오버레이에서 완전히 제거합니다(추가 노트를 영구 삭제하면 그 노트의 추가 카드·퀴즈도 함께 정리).
- `asn_*` 키라서 Firestore 실시간 동기화(`fbSyncIsKey`)와 JSON 백업/복원(덮어쓰기·병합 — 휴지통 항목은 `tid`로 병합)에 함께 포함되며, `전체 데이터 초기화` 때 삭제됩니다.

## 📊 학습 현황(통계 · 연속 · 시험 D-day) · Anki CSV · 노트 공유 (5단계 #5 · #7)

### 학습 활동 기록 `asn_study_log_v1` · 연속 학습 · 시험 `asn_exams_v1`
- **기록**: 카드를 SM-2로 평가(`rateCard`)하거나 퀴즈에 답하면(연습 `pickQuiz` · 실전 시험 `submitExam`은 제출 시) 오늘 날짜 키로 `localStorage.asn_study_log_v1`에 카운트를 쌓습니다 — `{ "2026-12-27": { cards, quizTotal, quizCorrect, subjects: { 과목: { cards, quizTotal, quizCorrect } } } }`. 저장 시 180일(`STUDY_LOG_RETENTION_DAYS`)이 지난 날짜는 `studyLogPrune`이 정리합니다.
- **연속 학습(streak)**: 오늘 학습량이 0이면 어제까지 거슬러 올라가 현재 연속을 셉니다(아침에 0일로 보이지 않게). 오늘·어제 모두 0이거나 중간에 빈 날이 있으면 끊깁니다. `studyStreak`이 `{ current, longest }`를 돌려줍니다.
- **학습 현황 스트립(노트 탭 맨 위)**: 접힘 상태에서도 한 줄 요약 **`📊 학습 현황 · 오늘 복습 N · 연속 N일 · 가장 가까운 시험 D-N`** 을 보여 주고, 누르면(`study-toggle`) 패널이 펼쳐집니다 — 오늘 복습한 카드 · 오늘 퀴즈 정답률(%) · 현재/최고 연속 타일, **최근 7일 학습량 막대 그래프**(외부 차트 라이브러리 없이 순수 HTML/CSS, 카드+퀴즈 합계), **과목별 진도 바**(암기 체크 완료 % · `asn_srs_v1` 기준 카드 익힘 `reps ≥ 1` % · 복습 대기 수), **시험 D-day 목록**.
- **시험 D-day 관리(`asn_exams_v1`)**: 시험 이름 · 과목(선택) · 날짜(`YYYY-MM-DD`)를 인라인 폼으로 추가/수정/삭제합니다(날짜순 정렬, `D-N` / `D-Day` / `D+N`, 7일 이내는 강조, 삭제는 인라인 확인). `window.prompt`·`window.confirm`을 쓰지 않습니다.
- **동기화·백업**: 둘 다 `asn_*` 키라서 Firestore 실시간 동기화(`fbSyncIsKey`)와 JSON 백업(API 키 제외)에 자동 포함됩니다. 백업 **병합**은 `asn_exams_v1`을 `id`로, `asn_study_log_v1`을 날짜 키 단위로 합칩니다. `학습 기록 초기화`는 `asn_study_log_v1`도 함께 지웁니다.

### Anki CSV 내보내기 / 가져오기
- **`Anki CSV 내보내기`**(카드 탭)는 지금 고른 과목·노트 필터의 카드를, `⚙ 설정 → 데이터 관리 → Anki CSV 내보내기 (전체 카드)`는 모든 카드를 내보냅니다. **UTF-8 BOM(`\uFEFF`)** + 헤더 없는 **`Front,Back,Tags`** 3열(Excel·Anki에서 한글 정상 표시), RFC-4180 인용 규칙(쉼표·따옴표·줄바꿈 포함 필드는 따옴표로 감싸고 `"` → `""`), Tags에는 과목 이름(공백은 `_`)과 빈칸 카드면 `cloze` 태그가 붙습니다.
- **`CSV 가져오기`**(`.csv` · `.tsv` · `.txt`, 최대 2MB): 첫 줄 기준으로 쉼표/탭 구분자를 자동 감지(`detectCsvDelimiter`)하고, 인용된 여러 줄 필드·`""` 이중 따옴표를 처리하는 RFC-4180 파서(`parseCsvRows`)로 읽습니다. `Front,Back` 머리글 행은 건너뛰고, Anki 빈칸 문법 `{{c1::정답::힌트}}`는 이 앱 문법 `{{정답::힌트}}`로 바꿔 가져옵니다. 파일을 고르면 **미리보기**(찾은 카드 수 · 형식 불일치로 건너뛴 줄 · **가져올 새 카드 수 / 이미 있는 카드(중복) 건너뜀**)를 먼저 보여 주고, 과목 칩으로 넣을 과목을 고른 뒤 인라인 `가져오기`로 확정합니다. 중복은 같은 과목의 기존 카드(질문·답 완전 일치)와 CSV 안의 중복을 모두 건너뜁니다. 과목에 노트가 없으면 `과목 · 가져온 카드` 노트를 하나 만들어 그 노트에 카드를 붙입니다.

### 노트 공유 (서버 없음 · 정적)
- 노트 상세 헤더의 **`공유`** 버튼이 모달을 열고 세 가지를 제공합니다.
  1. **`공유 링크 복사`**: 노트의 제목·과목·태그·요약·핵심 포인트·공식·마인드맵·암기 체크만 화이트리스트로 추려 JSON으로 만들고(원문 메모·다른 노트·학습 기록·API 키는 **절대 포함하지 않음**), `CompressionStream('deflate-raw')` + base64url 토큰 **`#share=z…`** 로 압축해 `https://jaeyunhandsome.github.io/jaeyunstudy/#share=…` 링크를 복사합니다. `CompressionStream`을 지원하지 않는 브라우저는 `#share=r…`(UTF-8 JSON base64url)로 폴백합니다. 링크가 **12,000자를 넘으면** 복사하지 않고 안내하며 Markdown·HTML 저장을 권합니다.
  2. **`Markdown (.md) 저장`**: 제목·요약·핵심 포인트·공식·마인드맵(2칸 들여쓰기)·암기 체크(`- [ ]`)를 담은 `.md` 파일.
  3. **`공유 HTML 저장`**: 스크립트·외부 연결·API 키가 없는 다크 미니멀 **읽기 전용 HTML 한 파일**(모든 사용자 내용은 `esc()`로 이스케이프).
- 누군가 `#share=…` 링크로 사이트를 열면 `shareHandleLocationHash()`가 토큰을 풀어 **공유된 노트 미리보기** 모달을 띄웁니다. `내 노트에 추가`는 공유 노트의 사본을 `asn_notes`에 저장(없는 과목이면 `asn_subjects`에 추가)하고 그 노트를 열어 주며, `닫기`는 해시를 지웁니다. 잘못되었거나 잘린 링크는 토스트로 안내합니다.

## 🤖 AI 직접 편집 · 자동 참고(RAG) · 출처 인용 · 화면 켜짐 유지 (6단계)

### 자동으로 노트·자료 참고하기 (`asn_ai_auto_ctx`, 기본 ON)
- `⚙ 설정 → AI 설정 → 자동 참고 · 직접 편집`의 **`자동으로 노트·자료 참고하기`** 체크박스(기본 켜짐, 끄면 `localStorage.asn_ai_auto_ctx = '0'`). 켜져 있으면 AI 채팅이 메시지를 보낼 때마다 사용자 말풍선은 건드리지 않고 `systemInstruction` 끝에 두 블록을 자동으로 붙입니다.
  - **지식 색인(`buildKnowledgeIndex`, ≈6,000자 캡)**: 오늘 날짜, 전체 과목, 모든 노트의 `[id] 과목 · 제목 — 요약(≤80자) (카드 N · 퀴즈 M)`, 시험 D-day(`D-N 제목 (날짜, 과목)`), 오늘 학습 통계(카드·퀴즈·연속 학습).
  - **스마트 자동 검색(`buildAutoContext`, ≈8,000자 캡)**: 질문에서 한국어 2글자 이상 토큰 + 2글자 n-gram(불용어 제외)과 영문 소문자 토큰을 뽑아 모든 노트·카드·퀴즈와 겹침 점수를 계산합니다(제목·과목·태그 일치 가중치 ×3). 상위 **노트 3개**(요약·핵심·공식·암기 체크·원문 1,200자 발췌)와 **카드·퀴즈 8개**(질문→정답)를 안전 한도 안에서 주입합니다.
  - **수동 참고 노트 우선**: `참고 노트`에서 직접 고른 노트는 기존처럼 `noteContextText(…, 6000)` 전체가 우선 주입되고, 자동 검색 노트에서 제외됩니다.
- AI 답변 아래에 **`📚 참고됨: 노트 N개 · 카드 M개`** 칩이 붙고, 누르면(`chat-ctx-toggle`) 실제로 주입된 노트 제목과 `카드 N장 · 퀴즈 M문항`이 펼쳐집니다. 이 정보(`ctx`)는 `asn_chat_msgs_<id>`에 함께 저장돼 새로고침 후에도 그대로 보입니다.
- 두 토글은 `asn_ai_auto_ctx` · `asn_ai_auto_apply` 키로 저장되고(바꾼 적 없으면 아무것도 쓰지 않음), `asn_*` 키라서 Firestore 동기화·JSON 백업에 자동 포함됩니다.

### AI 직접 편집 — `jaeyun-actions` 제안 · 미리보기 카드
- AI 채팅의 시스템 프롬프트가 학습장을 직접 고칠 때만 답변 끝에 ```` ```jaeyun-actions ```` 코드펜스로 JSON 배열을 제안하도록 안내합니다: `update_note` · `append_note` · `create_note` · `add_cards` · `add_quizzes` · `add_subject` · `add_exam` · `delete_note` · `delete_card` · `delete_quiz`.
- **파싱·검증**: 스트리밍이 끝난 뒤 `parseChatActions`가 블록을 뽑아 화면 글에서 숨기고(원문은 접힌 `원본 JSON 보기` `<details>`에만 보관), `validateChatAction`이 허용 타입 · 실제 존재하는 id · 문자열 길이(제목 80·요약 500·핵심 400 등) · 배치 상한(액션 20개 · 카드 30장 · 퀴즈 20문항 · 핵심/체크 20개 · 공식 12개)을 검사합니다. 형식이 깨진 블록은 `해석 실패` 카드로만 보여 주고 아무것도 적용하지 않습니다. 모든 미리보기 HTML은 `esc()`로 이스케이프합니다(XSS 안전).
- **변경 미리보기 카드**: AI 메시지 안에 `🧩 편집 제안` 카드가 붙고 `✏️ 일반화학1 · 몰(mol)과 화학양론 요약 수정`, `➕ 빈칸 카드 3장 추가 · …`, `🧩 새 노트: …`, `🗑️ 노트 삭제 → 휴지통: …`처럼 사람이 읽는 요약과 **`적용`** · **`취소`** 버튼을 보여 줍니다. 상태(`적용 대기` → `적용됨` / `취소됨`)는 메시지의 `act`로 `asn_chat_msgs_<id>`에 저장돼 새로고침 후에도 다시 적용되지 않습니다.
- **적용**: `적용`을 누르면 내장 노트는 `asn_note_edits` 오버레이에, 추가 노트는 `asn_notes`에 반영하고 카드(`asn_cards`)·퀴즈(`asn_quizzes`)·과목(`asn_subjects`)·시험(`asn_exams_v1`)을 갱신한 뒤 노트/카드/퀴즈/통계/시험 화면을 즉시 새로고침하고 `변경 N건을 적용했어요` 토스트를 띄웁니다. **`delete_*` 삭제는 Phase 4의 30일 휴지통(`asn_trash_v1`) + 하단 되돌리기 바를 그대로 거칩니다.**
- **`추가·수정 제안 자동 적용` (`asn_ai_auto_apply`, 기본 OFF)**: 켜면 응답이 끝나자마자 추가·수정(`update_note`·`append_note`·`create_note`·`add_cards`·`add_quizzes`·`add_subject`·`add_exam`)을 자동 적용합니다. **삭제(`delete_*`)는 켜져 있어도 절대 자동 적용하지 않고**, 카드가 `일부 자동 적용됨` 상태로 남아 `삭제 적용`을 직접 눌러야 휴지통으로 들어갑니다.

### 출처 인용 `[p.N]` / `[MM:SS]` · 원본 나란히 보기
- 자료 탭의 AI 자동 정리 프롬프트는 PDF·오디오처럼 쪽·시각을 알 수 있는 자료일 때 문장 끝에 `[p.N]` 또는 `[MM:SS]` 출처를 붙이도록 안내합니다(긴 PDF 청크 프롬프트에는 `[p.쪽번호]` 형식 + 청크 쪽 범위 안내).
- 노트 요약·핵심·공식·암기 체크와 AI 채팅 답변의 마크다운에서 `[p.3]` · `[12:30]`은 보라색 인라인 알약(`.cite-pill`, `data-act="cite-open"`, 숫자만 허용)으로 렌더링됩니다(인라인 코드 안은 제외, HTML은 먼저 이스케이프).
- **`[p.N]` 클릭**: 이 기기의 IndexedDB `jaeyunstudy_media`에 캐시된 PDF(자료 탭에서 PDF로 만든 노트의 `pdfMediaId` · 채팅에 첨부한 PDF · 같은 이름의 PDF)를 찾아 pdf.js 캔버스 미리보기를 그 쪽으로 이동합니다. 캐시가 없으면 `이 기기에 저장된 PDF 원본이 없어 쪽으로 이동할 수 없어요…` 토스트로 안내합니다. 노트 탭 밖(AI 채팅 답변 등)에서 누르면 같은 뷰어가 화면 가운데 모달(`#noteSourcePanel.cite-modal` + `#citeBackdrop`, Escape·바깥 클릭으로 닫기)로 열립니다.
- **`[MM:SS]` 클릭**: 노트·채팅의 캐시된 오디오를 그 시각으로 이동해 재생하거나, 화면에 있는 `<audio>` 플레이어를 그 시각으로 이동해 재생합니다.
- **`원본 나란히 보기`** (노트 상세 상단, PC ≥1100px에서만 표시): 캐시된 PDF·오디오가 있는 노트에서 버튼을 누르면 `#noteDetail`이 2단 그리드(`.source-open`)로 바뀌어 왼쪽 노트 · 오른쪽 PDF 캔버스(`noteSourceCanvas`, `← 이전 쪽` / `N / 전체` / `다음 쪽 →`) 또는 `<audio controls>` 플레이어를 나란히 보여 줍니다. 모바일에서는 노트 아래에 이어 붙습니다. `overflow-x: auto`는 기존 `.md-table-wrap` 하나뿐이라 가로 넘침은 0입니다.
- 자료 탭에서 PDF·오디오를 AI로 정리해 노트를 만들면(`saveAiMaterialNote`) 원본은 `jaeyunstudy_media`에 `pdf_<noteId>` / `aud_<noteId>`로 캐시되고 노트에는 `pdfMediaId` · `audioMediaId` · `audioName`만 남습니다(localStorage·백업에 base64 없음).

### 녹음 중 화면 켜짐 유지 (Wake Lock) · beforeunload 경고
- `🎙 녹음`(자료 탭·AI 채팅)이 `MediaRecorder.start()`에 성공하면 `navigator.wakeLock.request('screen')`을 요청합니다(기능 감지 + `try/catch`). 획득하면 녹음 바에 **`화면 켜짐 유지 중`** 알약(`.rec-wake-pill`)이 표시되고, 거부·미지원이면 각각 `화면 켜짐 유지 불가` / 조용한 폴백으로 녹음 자체는 그대로 동작합니다.
- 탭이 다시 보이면(`visibilitychange`) 락이 없을 때 자동으로 다시 요청하고, `■ 정지`·오류·정리(`recFinalize`) 때 `release()`로 깨끗하게 해제합니다.
- 녹음 중에 탭을 닫거나 새로고침하면 `beforeunload` 핸들러(`onBeforeUnloadGuard`)가 경고를 띄워 수업 녹음을 실수로 잃지 않게 막습니다.


## ⏱ 오른쪽 스터디 패널 (뽀모도로 · 백색소음 커스텀 · 내 오디오 · 🎵 플리)

오른쪽에 붙는 **`⏱ 스터디`** 패널입니다. PC(≥1100px)에서는 오른쪽 300px 도크(기본 열림, `⏱ 닫기` 버튼으로 접기, `asn_study_panel_open`에 기억)이고, 태블릿·모바일(<1100px)에서는 화면 아래 `⏱ 스터디` 버튼으로 여는 슬라이드 드로어예요. 타이머·소리는 **절대 자동 시작되지 않고** 사용자가 `시작`·`재생`을 누를 때만 시작합니다.

### 🍅 뽀모도로 타이머 · 과목 연동 · 집중 기록 (`asn_pomo_settings_v1` · `asn_pomo_log_v1`)
- 기본값: 집중 **50분** · 휴식 **10분** · 긴 휴식 **30분** · 긴 휴식 간격 **10세션** · 하루 목표 **120분** (타이머 설정에서 1~120 / 1~60 / 1~60 / 2~10 / 30~600 범위로 바꿔 저장).
- 모드 전환(집중/휴식/긴 휴식) · `시작/일시정지/계속` · `초기화` · `완료`(30초 이상 집중하면 지금까지 분을 기록). 실행 중에는 탭 제목이 `⏱ mm:ss · JaeyunStudy`로 바뀌고 상단 토글 버튼에도 남은 시간이 보여요. 완료 시 `AudioContext`(지원 기기만) 알림음 + 토스트.
- **과목 연동**: `getSubjects()`의 JaeyunStudy 과목(기본 `일반화학1`·`일반생물학1`·`의학개론` + 직접 추가한 과목)과 자유 항목 `기타` 중에서 골라 세션 분이 `asn_pomo_log_v1`의 `{ "YYYY-MM-DD": { minutes, sessions, subjects: { 과목: 분 } } }`에 쌓입니다(365일 보관).
- **집중 기록**: 오늘 분/목표 진행 바, **이번 주(월~일) 집중 막대 차트**, **최근 4주(28칸) 잔디 히트맵**(플랫 `#a78bfa` 4단계 농도 + 오늘 테두리).

### 🎧 백색소음 믹서 + 커스텀 기능
- **외부 오디오 파일 없이** Web Audio API로 합성하는 5채널: 빗소리 · 모닥불 · 카페·백색소음 · 파도·바람 · 깊은 집중(브라운). 내장 프리셋 3개(`비 오는 날` · `모닥불` · `깊은 집중`)는 읽기 전용.
- **마스터 볼륨**(0~100%) + **톤 필터**(0~100 · 50이 원음, 낮추면 저음 위주로 어둡게 / 높이면 고음 밝게 — lowshelf 220Hz · highshelf 3.4kHz ±9dB).
- **나만의 프리셋**: 지금 켠 채널·채널 볼륨·마스터·톤을 이름(최대 24자, 최대 12개)으로 저장 → `적용` 한 번으로 불러오기 → `×`로 삭제. 내장 프리셋은 삭제되지 않아요.
- **타이머와 함께 켜기·끄기** 스위치(기본 꺼짐)를 켜면 타이머 시작/정지와 함께 소리도 시작/정지합니다.
- **📁 내 오디오**: `.mp3` `.wav` `.m4a` `.ogg` 등(파일당 20MB, 최대 12개)을 이 기기의 **IndexedDB(`asn_study_audio` / `tracks`)** 에만 저장하고 반복 재생(켜고 끄기) · 볼륨(0~100%) · 삭제 · `+ 플리에 추가`를 지원해요. 파일 본체는 localStorage·백업·Firebase에 **전혀 들어가지 않고**, 이름·크기 같은 목록 정보만 `asn_pomo_settings_v1.customTracks`로 동기화돼요.

### 🎵 플리 (Playlist Queue · 디스코드 노래챗봇식 대기열)
- **공식 임베드만 사용**(음원 추출·다운로드 없음):
  - YouTube / YouTube Music: `youtube.com/watch?v=`, `youtu.be/`, `music.youtube.com/watch?v=`, `youtube.com/shorts/`, `youtube.com/playlist?list=` → `https://www.youtube-nocookie.com/embed/...`(재생목록 `list=` 지원, 재생목록 전용은 `videoseries?list=`).
  - Spotify: `open.spotify.com/(track|album|playlist|episode)/<id>` → `https://open.spotify.com/embed/...` (152px 컴팩트, `⤢`로 352px 크게 보기). `Spotify는 브라우저 로그인 시 전곡, 비로그인 시 30초 미리듣기로 재생돼요.` 안내 표시.
- 링크 + 선택 제목으로 `+ 추가`(지원하지 않는 주소는 친절한 한국어 오류), 대기열 항목 클릭으로 지금 재생, `⏮ 이전` / `다음 ⏭`, `↑`/`↓` 순서 바꾸기, `×` 삭제, **반복(루프) 스위치**. 내 오디오 파일도 대기열에 넣어 함께/따로 재생할 수 있어요.
- 대기열은 `asn_playlist_v1`(`{ items, currentId, loop }`, 최대 60곡)에 저장되고 JSON 백업·Firebase 동기화에 포함됩니다. 임베드 주소는 공식 YouTube/Spotify 임베드 형식만 허용하도록 다시 검사해요.
- 참고: 임베드 안의 실제 오디오/DRM 재생은 브라우저·로그인 상태·헤드리스 환경에 따라 제한될 수 있습니다(자동 재생 없음).


## 📴 오프라인 PWA (서비스워커 `sw.js`)

- `sw.js`가 앱 셸(`./`, `index.html`, `manifest.webmanifest`, `icon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`)을 설치 시 `CACHE_NAME = 'jaeyunstudy-v6'` 캐시에 **프리캐시**합니다(`skipWaiting` + `clients.claim`, 활성화 시 이전 버전 캐시 정리). 5단계 배포에서 `jaeyunstudy-v2` → `jaeyunstudy-v3`로, 6단계 배포에서 `jaeyunstudy-v3` → `jaeyunstudy-v4`로, JaeyunStudy 이름 변경·OpenRouter 무료 모델 배포에서 `jaeyunstudy-v4` → `jaeyunstudy-v5`로, ⏱ 오른쪽 스터디 패널(뽀모도로 · 백색소음 커스텀 · 내 오디오 · 플리) 배포에서 `jaeyunstudy-v5` → `jaeyunstudy-v6`로 올렸습니다.
- **네트워크 우선(network-first)**: 온라인이면 HTML을 네트워크에서 먼저 가져와(`cache: 'no-cache'` 재검증) 배포 업데이트가 바로 반영되고, 성공한 응답으로 캐시를 갱신합니다. 오프라인(또는 네트워크 실패)이면 캐시된 `index.html`로 즉시 열립니다.
- **외부 API는 절대 캐시하지 않음**: `firebaseapp.com`, `firestore.googleapis.com`, `googleapis.com`, `gstatic.com`, `cdnjs.cloudflare.com`, `youtube.com`, `ytimg.com` 등 다른 출처(`url.origin !== self.location.origin`)와 `EXTERNAL_API_HOSTS`, 그리고 GET이 아닌 요청(POST `generateContent`·`streamGenerateContent?alt=sse` 등, 4단계 AI 스트리밍 포함)은 `respondWith` 없이 그대로 통과시켜 절대 캐시하지 않습니다.
- `index.html`은 `'serviceWorker' in navigator` 이고 `https:` 또는 `localhost`/`127.0.0.1`일 때만 `./sw.js`를 조용히 등록하며, 등록 실패는 삼켜져 앱 동작에 영향이 없습니다.

## 동작 방식

- `index.html` 하나로 동작하며 외부 스크립트·스타일·이미지 리소스를 정적으로 불러오지 않습니다. (같은 폴더의 파비콘·홈 화면 아이콘·`manifest.webmanifest`만 불러오고, 오프라인용 `sw.js`를 HTTPS/localhost에서 조용히 등록합니다. ☁ 동기화는 기본 내장 Firebase 설정으로 시작할 때 Firebase JS SDK v11 모듈 CDN을 동적 `import()`로 불러오고, 큰 PDF 텍스트 추출이 필요할 때만 pdf.js(3.11.174), 수식이 있는 내용을 그릴 때만 KaTeX(0.16.11)를 cdnjs에서 동적 `<script>`/`<link>`로 불러옵니다. 둘 다 실패해도 기존 15MB 이하 `inlineData` 직독과 원문 텍스트 표시로 그대로 동작합니다.)
- 유튜브 링크를 넣으면 썸네일(`i.ytimg.com`)과 제목(`www.youtube.com/oembed`)만 읽어 미리보기 카드에 보여 줍니다(로딩 실패 시 조용히 생김).
- 테스트: `python3 tools/test_jaeyunstudy_gemini.py` · `v2` · `sync` · `images` · `phase1` · `phase2` · `phase3`(3단계: SM-2·PWA·유튜브 미리보기·429 폴백·키 발급 가이드) · `phase4`(4단계: SSE 스트리밍·중지·폴백, 휴지통·되돌리기, 빈칸(cloze) 카드, PC 단축키) · `phase5`(5단계: 학습 현황·연속·D-day, Anki CSV 내보내기/가져오기, 노트 공유 링크·Markdown·HTML) · `phase6`(6단계: 자동 참고(RAG)·지식 색인, AI 직접 편집 `jaeyun-actions` 미리보기/자동 적용/휴지통 삭제, `[p.N]`/`[MM:SS]` 인용·원본 나란히 보기, 녹음 Wake Lock·beforeunload) · `openrouter`(JaeyunStudy 이름 변경, OpenRouter 무료 모델 라우팅·SSE·PDF/오디오 처리·키 동기화/백업 제외).
- 입력한 노트·자료·퀴즈 기록과 Gemini API 키는 브라우저의 `localStorage`에 저장됩니다. Gemini API 키는 `☁ 동기화`의 `Gemini API 키도 같이 동기화` 스위치(기본 켜짐)가 켜져 있고 Google 로그인 상태일 때만 본인 계정(uid)의 Firestore 문서로 동기화되고, 스위치를 끄면 기기마다 따로 보관됩니다. 기존에 저장해 둔 `asn_*` 값은 그대로 호환됩니다.
- AI 기능을 사용할 때만 브라우저가 사용자의 키로 선택한 제공사 — Google Gemini API(`generativelanguage.googleapis.com`) 또는 OpenRouter(`openrouter.ai/api/v1`) — 에 직접 요청합니다. 키는 저장소 코드·GitHub·별도 서버·백업 파일에 저장되지 않습니다. 공용 PC에서는 사용 후 `로그아웃`(스위치가 켜져 있으면 이 기기의 키가 자동 삭제)하거나 `키 삭제`를 눌러 주세요. (코드에 내장된 `AIza...` 값 하나는 Firebase 웹 공개 클라이언트 식별자 `DEFAULT_FIREBASE_CONFIG.apiKey`이며 Gemini API 키가 아닙니다. Gemini API 키 하드코딩은 0건입니다.)
- 첫 방문 시에는 개인 기록 없이 깨끗한 기본 상태로 시작합니다.
- ⏱ 스터디 패널은 `asn_pomo_settings_v1`(타이머·소음·커스텀 프리셋·내 오디오 목록), `asn_pomo_log_v1`(집중 기록), `asn_playlist_v1`(플리 대기열)을 사용하고, 패널 열림 상태 `asn_study_panel_open`은 기기 설정이라 동기화에서 제외합니다. 내 오디오 파일 본체는 IndexedDB에만 있습니다.

## 파일 구조

```text
.
├── index.html            # JaeyunStudy (단일 HTML 웹앱)
├── sw.js                 # 오프라인 PWA 서비스워커 (프리캐시 jaeyunstudy-v6 · network-first · 외부 API·스트리밍 POST 통과)
├── manifest.webmanifest  # 홈 화면 설치용 웹 앱 매니페스트 (이름·테마 #090c10·아이콘)
├── icon.svg              # 앱 아이콘 원본 (플랫 단색 #090c10 + 보라 펼친 책, 그라데이션·글로우 없음, 512×512)
├── favicon-32.png        # 탭 파비콘 (32×32)
├── apple-touch-icon.png  # iOS 홈 화면 아이콘 (180×180)
├── icon-192.png          # Android·매니페스트 아이콘 (192×192, any + maskable)
├── icon-512.png          # Android·매니페스트 아이콘 (512×512, any + maskable)
├── .nojekyll
└── README.md
```
