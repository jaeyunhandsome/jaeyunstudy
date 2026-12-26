# 📚 AI 스터디 노트

강의 원문·자료를 모아 과목별 노트로 정리하고, 플래시카드·퀴즈로 복습하며, 본인의 무료 Gemini API 키로 요약·카드·퀴즈 자동 생성, 범용 AI 채팅까지 할 수 있는 정적 웹앱입니다. 서버가 없어 모든 입력과 Gemini API 키는 방문자의 브라우저 `localStorage`에만 저장됩니다. **Firestore + Google 로그인 실시간 자동 동기화는 기본 Firebase 프로젝트(`jaeyunstudy-df3d9`) 설정이 내장돼 있어, 사이트를 열고 `Google 로그인` 한 번만 하면 바로 사용할 수 있습니다.** (원하면 `고급: 다른 Firebase 프로젝트로 바꾸기`에서 다른 프로젝트로 교체할 수 있습니다.)

- 주소: https://jaeyunhandsome.github.io/jaeyunstudy/
- 배포: GitHub Pages (`main` · `gh-pages` 브랜치, `.nojekyll` 포함)

## 화면 구성

- **PC(≥900px)**: 왼쪽 고정 사이드바(210px) — 상단 앱 제목·요약(`노트 N · 카드 N · 퀴즈 N`)과 닫기 버튼 `◧`, 세로 탭 5개 **노트 / 카드 / 퀴즈 / AI / 자료**, 하단 **⚙ 설정**. 사이드바를 접으면(`asn_sidebar_collapsed`에 유지) 본문 좌측 상단의 `☰` 버튼으로 다시 열 수 있습니다. 오른쪽 본문은 가운데 정렬 · 좌우 여백 32px · 최대 1320px로 모든 탭·노트 상세가 같은 폭으로 정렬됩니다.
- **모바일(<900px)**: 상단 고정 헤더 + 가로 5등분 탭바 5개(**노트 / 카드 / 퀴즈 / AI / 자료**) · 우측 상단 **⚙ 설정**

## 기능

- **노트**: 내장 노트 4개(일반화학1 몰·화학양론 / 원자 구조와 주기율, 일반생물학1 세포의 구조와 소기관, 의학개론 바이오의약 1학년 공부 로드맵)와 새 과목·노트 추가. 노트 상세는 요약 · 마인드맵 · 암기 체크 · 원문 메모 4개 서브탭으로 구성됩니다.
- **✎ 노트 편집(내장 노트 포함)**: 노트 상세의 `✎ 편집`을 누르면 제목 · 과목 · 주차/태그 · 요약 · 핵심 포인트 · 공식·정의(이름/식/메모) · 마인드맵 트리(대주제/소주제/상세) · 암기 체크 · 원문 메모를 인라인으로 고칠 수 있습니다. 내장 노트는 원본 코드를 두고 오버라이드 맵(`asn_note_edits`, `asn_subject_edits`, `asn_raw_<id>`)에 저장해 새로고침 후에도 유지됩니다.
- **⚙ 설정(통합 시트)**: 4개 섹션으로 나뉩니다.
  1. **AI 설정**: Gemini API 키 저장/보기/삭제(브라우저 `localStorage` `asn_gemini_key`), 모델 선택(`gemini-3.5-flash-lite` 기본 · `gemini-3.8-flash` · `gemini-3.6-flash` · `gemini-3.1-flash-lite` · 직접 입력, `asn_gemini_model`), `내 키로 모델 불러오기`, `연결 테스트`, **AI 답변 스타일(시스템 프롬프트, `asn_ai_system_prompt`)** + 기본값 복원. 예전에 저장된 종료 모델(`gemini-2.5-flash`·`gemini-2.0-flash`·`gemini-2.0-flash-lite`)은 자동으로 `gemini-3.5-flash-lite`로 바꿔 줍니다.
  2. **학습 · 화면**: 앱 표시 이름/부제(`asn_app_title`, `asn_app_subtitle`), 기본 시작 탭(`asn_default_tab`), 실전 퀴즈 기본 시간(문항당 30/45/60/90초, `asn_quiz_sec_per_q`), 내장 샘플 노트 4개 한 번에 숨기기/다시 보이기(`asn_builtin_hidden`).
  3. **데이터 관리**: `JSON 백업 내보내기`(노트·카드·퀴즈·채팅·설정 전부, **Gemini API 키는 절대 포함하지 않음**), `JSON 백업 불러오기`(요약 미리보기 → 덮어쓰기/병합, API 키는 유지), `학습 기록 초기화`(체크·카드 상태·오답만), `전체 데이터 초기화`(2단계 확인 + API 키 유지 옵션).
  4. **☁ 동기화**: 아래 ‘☁ 실시간 동기화’ 참고. 맨 위에 동기화 상태(`로그인 필요` / `실시간 동기화 중` / `방금 동기화됨 (HH:MM)` / `오류`) + 이메일과 큼직한 `Google 로그인` 버튼, 로그인 후에는 `로그아웃` · `지금 올리기(PC→클라우드)` · `지금 받기(클라우드→기기)`가 나옵니다. 같은 Google 계정 안내 문구가 한 줄 있고, `고급: 다른 Firebase 프로젝트로 바꾸기` `<details>` 안에 Firebase 설정 붙여넣기(`asn_fb_config`) / `설정 저장` / `설정 초기화`(기본 `jaeyunstudy-df3d9`로 복귀), Firestore 보안 규칙 코드 블록과 `규칙 복사` 버튼, 승인된 도메인 안내가 접혀 있습니다. 1MB 문서 한도 경고(약 900KB).
- **AI 탭(범용 채팅)**: ChatGPT·Gemini처럼 바로 대화하는 멀티턴 채팅.
  - 대화 목록(`asn_chats`, `asn_chat_msgs_<id>`), `+ 새 대화`, 첫 질문 앞부분 자동 제목, 인라인 이름 변경/삭제.
  - 참고 노트 선택(선택사항): 고른 노트 내용을 `systemInstruction`에 넣어 내 자료 기반으로 답변, 안 고르면 일반 범용 AI.
  - `.pdf`(≤15MB base64 `inlineData`) · `.txt` / `.md` 파일 첨부.
  - 안전한 렌더링(`esc()` + `pre-wrap` + 간단한 코드블록/굵게), 답변마다 `복사` · `노트로 저장`(제목/과목 인라인 선택 → `asn_notes`에 저장), `답변 생성 중…` 로딩, 실패 시 입력·첨부 복원, 키 미설정 시 `설정 → AI 설정 열기` 안내.
- **과목 관리**: 과목 필터 줄의 `⚙ 과목 관리`에서 과목 이름 변경 · 삭제(노트는 ‘기타’로 이동) · 순서 이동(↑↓) · 추가. 내장 과목도 이름 변경/삭제 가능(`asn_subject_edits`, `asn_subject_order`).
- **카드**: 플래시카드 19장 뒤집기, 헷갈림/알고 있음 표시, 섞기. `+ 카드 추가`(과목/노트 선택, 질문/정답/해설), 현재 카드 `✎ 수정`/`삭제`(2단계 확인). 내장 카드 수정은 `asn_card_edits`, 삭제는 `asn_card_del_<id>`.
- **퀴즈**: 15문항(객관식·OX) 연습, 오답만 다시 풀기, 실전 타이머(시험 시작을 눌러야 시작, 문항당 기본 시간 기준 권장 시간 표시), 제출 시 문항별 해설 리포트, **목록 보기**.
  - `+ 문제 추가`(과목/노트, 객관식/OX, 문제·보기·정답·해설), 각 문제 카드의 `✎ 수정`/`삭제`(2단계 확인). 내장 문제 수정은 `asn_quiz_edits`, 삭제는 `asn_quiz_del_<id>`.
- **자료**:
  - 텍스트·`.txt`/`.md` 파일·유튜브 강의 링크를 저장하고 정리 프롬프트를 클립보드로 복사(키가 없어도 동작).
  - **✨ AI로 자동 정리**: Gemini API(`generateContent`, `x-goog-api-key` 헤더, JSON 응답 모드)로 노트·요약·마인드맵·암기 체크·플래시카드·퀴즈를 만들어 노트 탭에 저장하고 상세 화면으로 이동합니다.
  - **PDF 직접 첨부**: `.pdf`(최대 15MB)는 브라우저 메모리에서 base64로 읽어 Gemini `inlineData`로 그대로 보냅니다.
  - 유튜브 링크는 프롬프트에 함께 넣어 참고 자료로만 쓰고, 실패해도 입력한 초안·PDF 첨부는 그대로 남습니다.
- **노트 상세의 AI 기능**:
  - **✨ AI 추가 문제 생성**: 노트의 요약·핵심 포인트·원문을 근거로 객관식/OX 4문항을 만들어 기존 퀴즈에 추가합니다.

## ☁ 실시간 동기화 (기본 연결 완료 — Google 로그인만 하면 바로 사용 가능)

Firebase 웹 설정이 `DEFAULT_FIREBASE_CONFIG`로 코드에 내장돼 있습니다(프로젝트 `jaeyunstudy-df3d9`, Firebase 웹 `firebaseConfig`는 공식 공개 클라이언트 식별자이며 실제 접근 제어는 Firestore 보안 규칙 `request.auth.uid == uid`가 담당합니다).

- 앱을 열면 기본 프로젝트로 자동 연결되어 상태가 **`로그인 필요`**로 표시되고 **`Google 로그인`** 버튼이 바로 보입니다.
- 같은 Google 계정으로 폰·PC에서 `Google 로그인`을 누르면 노트·카드·퀴즈·AI 대화가 실시간으로 동기화됩니다. 이미 로그인 세션이 남아 있는 재방문자는 자동 로그인 + 실시간 동기화로 이어집니다. (팝업이 차단되면 자동으로 로그인 페이지 이동 방식으로 바뀝니다.)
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
- **저장 위치**: Firestore `users/{uid}/app/state` 문서 하나 — `{ schema: 2, updatedAt, deviceLabel, data }`.
- **동기화 대상**: JSON 백업과 같은 `asn_*` 키 전체. 단 **`asn_gemini_key`(Gemini API 키)는 무조건 제외**, `asn_fb_config`·`asn_sync_meta`(동기화 설정/기기 메타)·`asn_sidebar_collapsed`(기기별 화면 설정)도 제외합니다.
- **자동 업로드**: 로그인 + 동기화 상태에서 로컬 저장이 생기면 1.2초 디바운스 후 `setDoc`. 원격 스냅샷을 적용하는 동안에는 에코 업로드 방지 플래그로 다시 올리지 않습니다.
- **실시간 수신**: 다른 기기의 `updatedAt`이 더 최신이면 로컬에 반영하고 화면을 다시 그린 뒤 `다른 기기에서 동기화됐어요` 토스트를 보여 줍니다.
- **첫 로그인 안전장치**: 클라우드에 데이터가 있는데 이 기기에도 아직 동기화하지 않은 데이터가 있으면 덮어쓰기 전에 선택 카드(`클라우드에서 받기` / `현재 기기 내용 올리기` / `병합하기`)를 띄웁니다.
- **Firestore 문서 한도(1MB)**: 직렬화 크기가 약 900KB를 넘으면 경고하고, 약 1MB를 넘으면 업로드하지 않고 알려 줍니다.
- **SDK 로드**: 앱을 열면 기본 설정으로 Firebase JS SDK v11 모듈 CDN(`www.gstatic.com/firebasejs/11.10.0/`)을 동적 `import()`로 불러와 초기화합니다. 오프라인 등으로 불러오지 못하면 상태가 `오류`로 바뀌고 노트·카드·퀴즈·AI·자료 기능은 그대로 동작합니다.
- **백업·초기화**: JSON 백업에는 `asn_fb_config`·`asn_sync_meta`가 포함되지 않으며, 백업 덮어쓰기·전체 데이터 초기화에서도 동기화 설정은 유지됩니다. `설정 초기화`는 이 기기의 사용자 지정 Firebase 설정만 지워 기본 연결(`jaeyunstudy-df3d9`)로 돌아가며, 클라우드 데이터는 그대로 둡니다.
- **기기별 메타**: 마지막으로 맞춘 시각과 내용 지문을 `localStorage.asn_sync_meta`에 저장해, 다시 열었을 때 “로컬 수정이 있는지”를 판단합니다.

## 동작 방식

- `index.html` 하나로 동작하며 외부 스크립트·스타일·이미지 리소스를 정적으로 불러오지 않습니다. (☁ 동기화는 기본 내장 Firebase 설정으로 시작할 때 Firebase SDK를 동적 `import()`로 불러옵니다.)
- 입력한 노트·자료·퀴즈 기록과 Gemini API 키는 브라우저의 `localStorage`에만 저장됩니다(기기·브라우저마다 따로). 기존에 저장해 둔 `asn_*` 값은 그대로 호환됩니다.
- AI 기능을 사용할 때만 브라우저가 사용자의 키로 Google Gemini API(`generativelanguage.googleapis.com`)에 직접 요청합니다. 키는 저장소 코드·GitHub·별도 서버·백업 파일에 저장되지 않습니다. 공용 PC에서는 사용 후 `키 삭제`를 눌러 주세요. (코드에 내장된 `AIza...` 값 하나는 Firebase 웹 공개 클라이언트 식별자 `DEFAULT_FIREBASE_CONFIG.apiKey`이며 Gemini API 키가 아닙니다. Gemini API 키 하드코딩은 0건입니다.)
- 첫 방문 시에는 개인 기록 없이 깨끗한 기본 상태로 시작합니다.

## 파일 구조

```text
.
├── index.html    # AI 스터디 노트 (단일 HTML 웹앱)
├── .nojekyll
└── README.md
```
