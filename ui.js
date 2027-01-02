/* JaeyunStudy UI 개편 — 스크린샷 구조(홈 문서/시험/AI/뽀모도로/설정 + 하단 아이콘 탭바)
   기존 탭·설정·데이터 로직은 그대로 쓰고, 새 화면 요소가 기존 버튼을 눌러 주는 방식으로 연결한다. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var ICO = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3l1.9 5.1L17 10l-5.1 1.9L10 17l-1.9-5.1L3 10l5.1-1.9z"/><path d="M18.5 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/></svg>',
    sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v13M8 17l-3.5-3.5M8 17l3.5-3.5M16 20V7M16 7l-3.5 3.5M16 7l3.5 3.5"/></svg>',
    chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2.2"/><circle cx="9" cy="16" r="2.2"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4.5-4.5"/><path d="M3 19h18"/></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 8.6 4.5 4.5 0 0 0 7 18z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="m10 8-4 4 4 4M6 12h11"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    compose: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/><path d="M17.5 2.5a2.1 2.1 0 0 1 3 3L12 14l-4 1 1-4z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  function closeSettings() {
    var ov = $('aiSetOverlay');
    if (ov && !ov.hidden) {
      var c = ov.querySelector('[data-act="ai-settings-close"]');
      if (c) c.click(); else ov.hidden = true;
    }
  }
  function closePanel() {
    if (document.body.classList.contains('study-panel-open')) {
      var c = $('studyPanelCloseBtn');
      if (c) c.click(); else document.body.classList.remove('study-panel-open');
    }
  }
  function goTab(name) {
    closePanel();
    closeSettings();
    var b = document.querySelector('#tabbar [data-arg="' + name + '"]');
    if (b) b.click();
    window.scrollTo({ top: 0 });
  }
  function currentTab() {
    var map = [['viewNotes', 'notes'], ['viewCards', 'cards'], ['viewQuiz', 'quiz'], ['viewAi', 'ai'], ['viewMaterials', 'materials']];
    for (var i = 0; i < map.length; i++) { var v = $(map[i][0]); if (v && !v.hidden) return map[i][1]; }
    return 'notes';
  }

  /* ---------- 하단 탭바 ---------- */
  var tabbar = el('nav', 'ui-tabbar'); tabbar.setAttribute('aria-label', '주요 화면');
  var tabIn = el('div', 'ui-tabbar-in');
  var tabs = [
    ['home', ICO.home, '홈', function () { goTab('notes'); }],
    ['exam', ICO.exam, '시험', function () { goTab('quiz'); }],
    ['ai', ICO.spark, 'AI', function () { goTab('ai'); }],
    ['pomo', ICO.timer, '뽀모도로', function () {
      /* 기존 스터디 패널 토글을 그대로 눌러 연다/닫는다 (플로팅 버튼은 CSS로 숨김) */
      var ov = $('aiSetOverlay');
      var settingsWasOpen = !!(ov && !ov.hidden);
      closeSettings();
      var panelOpen = document.body.classList.contains('study-panel-open');
      if (settingsWasOpen && panelOpen) { syncActive(); return; }
      var b = $('studyPanelBtn'); if (b) b.click();
      syncActive();
    }],
    ['settings', ICO.gear, '설정', function () { closePanel(); var g = $('aiSetBtn'); if (g) g.click(); window.scrollTo({ top: 0 }); }]
  ];
  var tabBtns = {};
  tabs.forEach(function (t) {
    var b = el('button', 'ui-tab', t[1] + '<span class="ui-tab-label">' + t[2] + '</span>'); b.type = 'button'; b.setAttribute('aria-label', t[2]); b.title = t[2];
    if (t[0] === 'pomo') { b.setAttribute('aria-controls', 'sideStudyPanel'); b.setAttribute('aria-expanded', 'false'); }
    b.addEventListener('click', t[3]); tabBtns[t[0]] = b; tabIn.appendChild(b);
  });
  tabbar.appendChild(tabIn); document.body.appendChild(tabbar);

  /* ---------- 홈 헤더 (문서/카드/자료) ---------- */
  var main = $('main');
  var homeHead = el('div', 'ui-home-wrap');
  homeHead.innerHTML =
    '<div class="ui-home-head"><div class="ui-home-title" id="uiHomeTitle">문서</div>' +
    '<div class="ui-circle-row">' +
    '<button type="button" class="ui-circle" id="uiSearchBtn" aria-label="통합 검색" title="통합 검색">' + ICO.search + '</button>' +
    '<button type="button" class="ui-circle" id="uiCardsBtn" aria-label="카드 복습" title="카드 복습">' + ICO.check + '</button>' +
    '<button type="button" class="ui-circle" id="uiSortBtn" aria-label="노트 순서 뒤집기" title="노트 순서 뒤집기">' + ICO.sort + '</button>' +
    '</div></div>' +
    '<div class="ui-subnav" role="tablist" aria-label="홈 화면">' +
    '<button type="button" data-ui-sub="notes">노트</button>' +
    '<button type="button" data-ui-sub="cards">카드</button>' +
    '<button type="button" data-ui-sub="materials">자료</button></div>' +
    '<div class="ui-viewrow" id="uiViewRow"><button type="button" class="ui-viewtoggle" id="uiViewToggle">격자 보기 ' + ICO.chevD + '</button></div>';
  if (main) main.insertBefore(homeHead, main.firstChild);
  homeHead.querySelectorAll('[data-ui-sub]').forEach(function (b) {
    b.addEventListener('click', function () { goTab(b.getAttribute('data-ui-sub')); });
  });
  $('uiSearchBtn').addEventListener('click', function () {
    var p = $('plusSearchBtn'); if (p) { p.click(); return; }
    toggleNoteSearch();
  });
  $('uiCardsBtn').addEventListener('click', function () { goTab('cards'); });
  var sortRev = false;
  $('uiSortBtn').addEventListener('click', function () {
    var list = $('noteList'); if (!list) return;
    sortRev = !sortRev;
    var cards = Array.prototype.slice.call(list.querySelectorAll('.note-card')).reverse();
    cards.forEach(function (c) { list.appendChild(c); });
  });
  function toggleNoteSearch() {
    var s = $('noteSearch'); if (!s) return;
    s.classList.toggle('ui-show');
    if (s.classList.contains('ui-show')) s.focus();
  }
  $('uiViewToggle').addEventListener('click', function () {
    var list = $('noteList'); if (!list) return;
    var isList = list.classList.toggle('ui-list');
    this.innerHTML = (isList ? '목록 보기 ' : '격자 보기 ') + ICO.chevD;
  });

  /* 노트 격자에 '새로 만들기' 카드와 ⋮ 버튼 얹기 (렌더링 때마다) */
  var noteList = $('noteList');
  function decorateNotes() {
    if (!noteList || noteList.hidden) return;
    if (!noteList.querySelector('.ui-create-card')) {
      var c = el('button', 'ui-create-card', '<span class="ui-plus">+</span><span>새로 만들기</span>');
      c.type = 'button'; c.setAttribute('aria-label', '새 자료 만들기');
      c.addEventListener('click', function () { goTab('materials'); });
      noteList.insertBefore(c, noteList.firstChild);
    }
    noteList.querySelectorAll('.note-card').forEach(function (card) {
      if (card.querySelector('.ui-note-menu')) return;
      var m = el('button', 'ui-note-menu', '⋮'); m.type = 'button'; m.setAttribute('aria-label', '노트 열기');
      m.addEventListener('click', function (ev) { ev.stopPropagation(); card.click(); });
      card.appendChild(m);
    });
  }
  if (noteList && window.MutationObserver) {
    new MutationObserver(function () { decorateNotes(); }).observe(noteList, { childList: true });
  }
  decorateNotes();

  /* ---------- 시험 히어로 ---------- */
  var viewQuiz = $('viewQuiz');
  if (viewQuiz) {
    var dots = '';
    var filled = { '1-3': 1, '2-1': 1, '3-3': 1, '4-4': 1 };
    [1, 4, 2, 5, 3, 6].forEach(function (q) {
      dots += '<div class="ui-answer-row"><b>' + q + '</b>';
      for (var i = 1; i <= 4; i++) dots += '<span class="ui-dot' + (filled[q + '-' + i] ? ' fill' : '') + '">' + i + '</span>';
      dots += '</div>';
    });
    var hero = el('div', 'ui-exam-hero');
    hero.innerHTML =
      '<div class="ui-exam-kicker">시험 문제 만들기</div>' +
      '<div class="ui-exam-title">내 자료로 모의고사 만들기</div>' +
      '<p class="ui-exam-desc">자료를 고르면 AI가 시험지를<br>만들고 서술형까지 채점해요.</p>' +
      '<div class="ui-answer-card"><div class="ui-answer-head"><span>답안지</span><span class="ui-timer">39:58</span></div>' +
      '<div class="ui-answer-grid">' + dots + '</div></div>' +
      '<button type="button" class="ui-big-btn white" id="uiExamMake">+ 시험지 만들기</button>' +
      '<button type="button" class="ui-big-btn dark" id="uiExamVariant">' + ICO.doc.replace('<svg', '<svg width="20" height="20"') + ' 족보로 변형 문제 만들기</button>' +
      '<div class="ui-plan-row"><span style="display:inline-flex;gap:10px;align-items:center">' + ICO.cal + '시험 계획</span>' +
      '<button type="button" class="ui-plan-add" id="uiPlanAdd">+ 계획 추가</button></div>';
    viewQuiz.insertBefore(hero, viewQuiz.firstChild);
    $('uiExamMake').addEventListener('click', function () {
      var b = document.querySelector('#quizModes [data-arg="exam"]');
      if (b) b.click();
      var body = $('quizBody'); if (body) body.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('uiExamVariant').addEventListener('click', function () {
      goTab('ai');
      var input = $('chatInput');
      if (input) { input.value = '내 노트·자료를 바탕으로 족보 스타일 변형 문제를 만들어 줘. 정답과 해설은 문제 아래에 따로 정리해 줘.'; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); }
    });
    $('uiPlanAdd').addEventListener('click', function () {
      goTab('notes');
      setTimeout(function () {
        var strip = $('studyStrip');
        if (strip) {
          var head = strip.querySelector('.study-strip-head');
          if (head && head.getAttribute('aria-expanded') === 'false') head.click();
          strip.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  }

  /* ---------- AI 화면 ---------- */
  var viewAi = $('viewAi');
  if (viewAi) {
    var aiTop = el('div', 'ui-ai-top');
    aiTop.innerHTML =
      '<button type="button" class="ui-circle" id="uiAiMenu" aria-label="대화·모델 설정 열기">' + ICO.menu + '</button>' +
      '<span class="ui-ai-top-right" id="uiAiTopRight">' +
      '<button type="button" class="ui-circle" id="uiAiNew" aria-label="새 대화">' + ICO.compose + '</button></span>';
    viewAi.insertBefore(aiTop, viewAi.firstChild);
    var greet = el('div', 'ui-ai-greet');
    greet.innerHTML = '<h2>익명님, 무엇을 도와드릴까요?</h2><div class="ui-ai-chips">' +
      '<button type="button" data-ui-chip="photo">사진으로 문제 풀기</button>' +
      '<button type="button" data-ui-chip="개념을 쉽게 설명해 줘: ">개념 쉽게 설명</button>' +
      '<button type="button" data-ui-chip="과제·리포트 초안을 써 줘. 주제: ">과제·리포트 초안</button>' +
      '<button type="button" data-ui-chip="발표 자료를 만들어 줘. 주제: ">발표 자료 만들기</button></div>';
    var msgs = $('chatMsgs');
    if (msgs) viewAi.insertBefore(greet, msgs);
    $('uiAiMenu').addEventListener('click', function () { viewAi.classList.toggle('ui-ai-tools'); });
    $('uiAiNew').addEventListener('click', function () { var n = $('chatNewBtn'); if (n) n.click(); });
    greet.querySelectorAll('[data-ui-chip]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-ui-chip');
        if (v === 'photo') { var f = $('chatFile'); if (f) f.click(); return; }
        var input = $('chatInput');
        if (input) { input.value = v; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); }
      });
    });
    function syncGreet() {
      /* 빈 상태 안내(.empty-inline)만 있을 때는 인사말+칩을 그대로 보여준다 */
      var hasMsg = false;
      if (msgs) for (var i = 0; i < msgs.children.length; i++) {
        if (!msgs.children[i].classList.contains('empty-inline')) { hasMsg = true; break; }
      }
      greet.style.display = hasMsg ? 'none' : '';
      viewAi.classList.toggle('ui-ai-empty', !hasMsg);
    }
    if (msgs && window.MutationObserver) new MutationObserver(syncGreet).observe(msgs, { childList: true });
    syncGreet();
    /* 입력창: + 첨부 토글 · 원형 전송 */
    var compose = $('chatCompose');
    var row = compose ? compose.querySelector('.confirm-row') : null;
    /* v88: + 첨부/녹음 메뉴를 + 버튼 오른쪽 빈 공간에 가로로 배치 (별도 행·빈 공간 없음) */
    if (compose) {
      var recBar = $('chatRecBar');
      if (recBar) compose.appendChild(recBar);
    }
    if (row) {
      var attach = el('button', 'ui-attach-btn', ICO.plus); attach.type = 'button'; attach.setAttribute('aria-label', '첨부 열기');
      attach.addEventListener('click', function () { viewAi.classList.toggle('ui-ai-attach'); });
      row.insertBefore(attach, row.firstChild);
      var tools = compose ? compose.querySelector('.row-tools') : null;
      if (tools) {
        var fileLabel = tools.querySelector('.file-btn');
        if (fileLabel) {
          fileLabel.setAttribute('aria-label', '사진 · PDF · 오디오 · TXT · MD 첨부');
          fileLabel.setAttribute('title', '사진 · PDF · 오디오 · TXT · MD 첨부');
          for (var ti = 0; ti < fileLabel.childNodes.length; ti++) {
            if (fileLabel.childNodes[ti].nodeType === 3) fileLabel.childNodes[ti].textContent = ' 파일 첨부';
          }
        }
        row.insertBefore(tools, attach.nextSibling);
      }
    }
    var send = $('chatSendBtn');
    if (send) { send.innerHTML = ICO.arrowUp; send.setAttribute('aria-label', '보내기'); }
    var input2 = $('chatInput');
    if (input2) {
      input2.placeholder = '무엇이든 물어보세요';
      /* 기본 1줄 높이, 글 쓸 때만 자동 확장 (최대 160px) */
      var autoGrow = function () {
        input2.style.height = 'auto';
        input2.style.height = Math.min(input2.scrollHeight, 160) + 'px';
      };
      input2.addEventListener('input', autoGrow);
      autoGrow();
      if (send) send.addEventListener('click', function () { setTimeout(autoGrow, 60); });
    }
  }

  /* ---------- 설정 화면 (v83: 시트/오버레이가 아니라 따로 탭 페이지) ----------
     기존 설정 DOM·기능은 그대로 두고, 오버레이 노드를 #main 안으로 옮겨
     다른 탭처럼 문서 흐름에서 페이지 전환되게 한다. 스크롤은 페이지(body)가 한다. */
  var overlay = $('aiSetOverlay');
  var sheet = overlay ? overlay.querySelector('.ai-sheet') : null;
  if (overlay && main && overlay.parentNode !== main) {
    overlay.classList.add('ui-settings-view');
    overlay.removeAttribute('aria-modal');
    if (sheet) { sheet.removeAttribute('role'); sheet.removeAttribute('aria-modal'); }
    main.appendChild(overlay);
  }
  var menuRows = [];
  /* v85: 설정 목록/항목 페이지 분리 — 목록에는 메뉴만, 항목을 누르면 그 섹션만
     따로 페이지로 열리고 뒤로 버튼으로 목록에 돌아온다. */
  var setPage = null; /* null=목록, {sec,label} 또는 {info,label} */
  var pendingAiPage = false;
  var setBackBtn = null, setInfoPage = null, setHomeEl = null;
  function applySetPage() {
    if (!overlay) return;
    overlay.setAttribute('data-set-page', setPage ? (setPage.sec || 'info') : 'list');
    var title = $('aiSetTitle');
    if (title) title.textContent = setPage ? setPage.label : '설정';
    if (setBackBtn) setBackBtn.hidden = !setPage;
    if (setInfoPage) {
      var showInfo = !!(setPage && setPage.info);
      setInfoPage.hidden = !showInfo;
      if (showInfo) setInfoPage.textContent = setPage.info;
    }
  }
  function goSetList() { setPage = null; applySetPage(); window.scrollTo({ top: 0 }); }
  function openSection(sec, row, label) {
    var b = document.querySelector('#settingsTabs [data-arg="' + sec + '"]');
    if (b) b.click();
    menuRows.forEach(function (r) { r.classList.toggle('on', r === row); });
    setPage = { sec: sec, label: label || (row && row.getAttribute('data-ui-label')) || '설정' };
    applySetPage();
    window.scrollTo({ top: 0 });
  }
  function openInfo(label, text) {
    setPage = { info: text, label: label };
    applySetPage();
    window.scrollTo({ top: 0 });
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-act="ai-settings-open"]') : null;
    if (t && t.getAttribute('data-arg') === 'ai') pendingAiPage = true;
  }, true);
  if (sheet) {
    var title = $('aiSetTitle'); if (title) title.textContent = '설정';
    var setHome = el('div', 'ui-set-home');
    setHome.innerHTML =
      '<input class="ui-set-search" id="uiSetSearch" type="search" placeholder="설정 검색" aria-label="설정 검색">' +
      '<button type="button" class="ui-set-card" id="uiProfileCard">' +
      '<span class="ui-set-avatar"><img src="./icon-192.png?v=77" alt=""></span>' +
      '<span><span class="ui-set-name">익명</span><div class="ui-set-sub" id="uiProfileSub">로그인 안 됨</div></span>' +
      '<span class="ui-set-chev">›</span></button>';
    var groups = [
      [['일반', ICO.gear, 'study'], ['AI 설정', ICO.sliders, 'ai'], ['맞춤 설정', ICO.pencil, 'study'],
       ['알림', ICO.bell, 'study'], ['사용량', ICO.gauge, 'data'], ['데이터', ICO.db, 'data'], ['동기화', ICO.cloud, 'sync']],
      [['피드백 남기기', ICO.send, 'info:피드백은 앱을 만든 사람에게 직접 전해 주세요.'],
       ['이용약관', ICO.doc, 'info:개인 학습용 앱이에요. 노트·카드·퀴즈 데이터는 이 브라우저와, 로그인한 경우 본인 Google 계정 동기화 공간에만 저장돼요.'],
       ['개인정보 처리방침', ICO.shield, 'info:API 키는 이 브라우저에만 저장되고, 키 동기화를 켠 경우에만 본인 계정으로 동기화돼요. JSON 백업에는 키가 포함되지 않아요.'],
       ['광고 설정', ICO.bell, 'info:광고가 없는 앱이라 따로 설정할 광고 항목이 없어요.']]
    ];
    groups.forEach(function (group) {
      var g = el('div', 'ui-menu-group');
      group.forEach(function (item) {
        var r = el('button', 'ui-menu-row', item[1] + '<span>' + item[0] + '</span><span class="ui-set-chev">›</span>');
        r.type = 'button'; r.setAttribute('data-ui-label', item[0]);
        if (item[2].indexOf('info:') === 0) {
          (function (label, text) {
            r.addEventListener('click', function () { openInfo(label, text); });
          })(item[0], item[2].slice(5));
        } else {
          r.setAttribute('data-ui-sec', item[2]);
          r.addEventListener('click', function () { openSection(item[2], r); });
          menuRows.push(r);
        }
        g.appendChild(r);
      });
      setHome.appendChild(g);
    });
    var logout = el('button', 'ui-logout', ICO.logout + '<span>로그아웃</span>');
    logout.type = 'button';
    logout.addEventListener('click', function () {
      var out = $('syncSignOutBtn');
      if (out) { out.click(); return; }
      openSection('sync', null, '동기화');
    });
    setHome.appendChild(logout);
    var tabsEl = $('settingsTabs');
    if (tabsEl) sheet.insertBefore(setHome, tabsEl); else sheet.appendChild(setHome);
    setHomeEl = setHome;
    setInfoPage = el('p', 'ui-set-info-page');
    setInfoPage.hidden = true;
    sheet.appendChild(setInfoPage);
    var head = sheet.querySelector('.ai-sheet-head');
    if (head) {
      setBackBtn = el('button', 'ui-set-back',
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg><span>설정</span>');
      setBackBtn.type = 'button';
      setBackBtn.setAttribute('aria-label', '설정 목록으로 돌아가기');
      setBackBtn.hidden = true;
      setBackBtn.addEventListener('click', goSetList);
      head.insertBefore(setBackBtn, head.firstChild);
    }
    applySetPage();
    if (window.MutationObserver) {
      var wasOpen = !overlay.hidden;
      new MutationObserver(function () {
        var nowOpen = !overlay.hidden;
        if (nowOpen && !wasOpen) {
          var msg = $('aiSetMsg');
          if (pendingAiPage || (msg && msg.textContent.trim())) {
            pendingAiPage = false;
            openSection('ai', null, 'AI 설정');
          } else {
            goSetList();
          }
        }
        wasOpen = nowOpen;
      }).observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
    }
    $('uiProfileCard').addEventListener('click', function () { openSection('sync', null, '동기화'); });
    $('uiSetSearch').addEventListener('input', function () {
      var q = this.value.trim();
      setHome.querySelectorAll('.ui-menu-row').forEach(function (r) {
        r.style.display = (!q || r.getAttribute('data-ui-label').indexOf(q) >= 0) ? '' : 'none';
      });
    });
    function syncProfile() {
      var sub = $('syncStatusSub'), out = $('uiProfileSub');
      if (!out) return;
      var m = sub && sub.textContent.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
      out.textContent = m ? m[0] : '로그인 안 됨';
      var lo = setHome.querySelector('.ui-logout');
      if (lo) lo.style.display = m ? '' : 'none';
    }
    if (window.MutationObserver) {
      new MutationObserver(syncProfile).observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
      var ss = $('syncStatusSub');
      if (ss) new MutationObserver(syncProfile).observe(ss, { childList: true, characterData: true, subtree: true });
    }
    syncProfile();
  }

  /* ---------- v73: 카드 탭 전면 리디자인 (참고 이미지 구조) ----------
     기존 데이터·학습 로직(state/getAllCards/renderCardsView/data-act)은 그대로 쓰고
     목록·허브·바텀시트·그룹 선택·학습 설정 UI만 새로 얹는다. */
  var viewCards = $('viewCards');
  if (viewCards && window.getAllCards && window.state) {
    viewCards.classList.add('uc-on');
    var UC = {
      sort: '등록순', search: '', bookmarkOnly: false, mode: 'flash',
      count: 0, autoRead: false, showEx: true, autoTimer: null, quizWay: '단어 보고 뜻 맞히기'
    };
    function ucEsc(s) { return window.esc ? window.esc(s) : String(s == null ? '' : s); }
    function ucBookmarks() {
      try { var v = JSON.parse(localStorage.getItem('asn_card_bookmarks') || '[]'); return Array.isArray(v) ? v : []; }
      catch (e) { return []; }
    }
    function ucSetBookmarks(list) { try { localStorage.setItem('asn_card_bookmarks', JSON.stringify(list)); } catch (e) {} }
    function ucStatus(id) { var s = window.lsGet('asn_card_' + id); return s === 'know' ? 'know' : (s === 'hard' ? 'hard' : 'new'); }
    function ucScopeCards() {
      var all = window.getAllCards(), out = [];
      for (var i = 0; i < all.length; i++) {
        var n = window.noteById(all[i].noteId); if (!n) continue;
        if (state.cardSubject !== 'all' && n.subject !== state.cardSubject) continue;
        if (state.cardNote !== 'all' && all[i].noteId !== state.cardNote) continue;
        out.push(all[i]);
      }
      return out;
    }
    function ucGroupName() {
      if (state.cardNote !== 'all') { var n = window.noteById(state.cardNote); if (n) return n.title; }
      if (state.cardSubject !== 'all') return state.cardSubject;
      return '모든 그룹';
    }
    function ucRefresh() {
      if (!window.renderCardsView) return;
      window.renderCardsView();
      ucRender();
    }
    function ucSetCurrent(id) {
      var idx = state.cardDeck.indexOf(id);
      if (idx < 0) { state.cardDeck = ucScopeCards().map(function (c) { return c.id; }); idx = state.cardDeck.indexOf(id); }
      if (idx >= 0) { state.cardIdx = idx; state.cardFlipped = false; window.renderCardsView(); }
    }

    var ucRoot = el('div', 'uc-root');
    ucRoot.innerHTML =
      '<div class="uc-head">' +
      '<button type="button" class="uc-group-btn" id="ucGroupBtn" aria-haspopup="dialog" aria-label="그룹 선택 열기"><span id="ucGroupName">모든 그룹</span>' + ICO.chevD + '</button>' +
      '<div class="uc-head-btns">' +
      '<button type="button" class="uc-circle" id="ucShuffleBtn" aria-label="셔플" title="셔플"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 14 4 4-4 4"></path><path d="m18 2 4 4-4 4"></path><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"></path><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"></path><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"></path></svg></button>' +
      '<button type="button" class="uc-circle" id="ucSearchBtn" aria-label="카드 검색" aria-expanded="false" title="검색">' + ICO.search + '</button>' +
      '<button type="button" class="uc-circle" id="ucMoreBtn" aria-label="카드 메뉴" aria-haspopup="dialog" title="메뉴"><span class="uc-dots" aria-hidden="true">···</span></button>' +
      '</div></div>' +
      '<div class="uc-search" id="ucSearchBox" hidden><input type="search" id="ucSearchInput" placeholder="카드 앞면·뒷면 검색" aria-label="카드 검색어"></div>' +
      '<section class="uc-hub" aria-label="학습 허브">' +
      '<div class="uc-goal"><div class="uc-goal-label">오늘의 학습 목표</div>' +
      '<div class="uc-goal-num"><b id="ucGoalDone">0</b><span id="ucGoalTotal"> / 0</span></div>' +
      '<div class="uc-goal-msg" id="ucGoalMsg">한 개만 맞혀도 불씨가 살아나요</div>' +
      '<div class="uc-goal-bar" role="progressbar" aria-label="오늘 목표 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="ucGoalBarWrap"><i id="ucGoalBar"></i></div>' +
      '<div class="uc-goal-chips"><span id="ucKnowChip">알고 있음 0</span><span id="ucDueChip">오늘 복습 0</span></div></div>' +
      '<h3 class="uc-hub-title">어떻게 학습할까요?</h3>' +
      '<div class="uc-modes" role="list">' +
      '<button type="button" class="uc-mode" data-uc-mode="flash" aria-current="true"><span class="uc-mode-ico tint-violet">' + ICO.card + '</span><span>플래시카드</span><span class="uc-chev">›</span></button>' +
      '<button type="button" class="uc-mode" data-uc-mode="quiz"><span class="uc-mode-ico tint-blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg></span><span>객관식퀴즈</span><span class="uc-chev">›</span></button>' +
      '<button type="button" class="uc-mode" data-uc-mode="cloze"><span class="uc-mode-ico tint-green">' + ICO.pencil + '</span><span>빈칸·쓰기</span><span class="uc-chev">›</span></button>' +
      '<button type="button" class="uc-mode" data-uc-mode="auto"><span class="uc-mode-ico tint-orange"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><span>자동재생</span><span class="uc-chev">›</span></button>' +
      '</div>' +
      '<div class="uc-start-card"><div class="uc-start-info"><div class="uc-start-label">학습 설정</div>' +
      '<div class="uc-start-sum" id="ucStartSum"></div></div>' +
      '<button type="button" class="uc-change-btn" id="ucChangeBtn" aria-haspopup="dialog">변경</button></div>' +
      '<button type="button" class="uc-start-btn" id="ucStartBtn">시작하기</button>' +
      '</section>' +
      '<div class="uc-list-head"><h3>카드 목록</h3><span id="ucListCount"></span></div>' +
      '<div class="uc-list" id="ucList"></div>' +
      '<p class="uc-empty" id="ucEmpty" hidden>조건에 맞는 카드가 없어요.</p>';
    viewCards.insertBefore(ucRoot, viewCards.firstChild);

    var ucFab = el('button', 'uc-fab', ICO.plus); ucFab.type = 'button';
    ucFab.setAttribute('aria-label', '새 카드 추가'); ucFab.title = '새 카드';
    document.body.appendChild(ucFab);
    ucFab.addEventListener('click', function () {
      var b = $('cardAddBtn'); if (b) b.click();
      var f = $('cardForm'); if (f) setTimeout(function () { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    });

    /* 오버레이 공통 (바텀시트/모달) */
    var ucOverlay = el('div', 'uc-overlay'); ucOverlay.hidden = true;
    ucOverlay.innerHTML = '<div class="uc-sheet" role="dialog" aria-modal="true" aria-label="카드 메뉴"><div class="uc-handle" aria-hidden="true"></div><div class="uc-sheet-body" id="ucSheetBody"></div></div>';
    document.body.appendChild(ucOverlay);
    var ucSheetBody = ucOverlay.querySelector('#ucSheetBody');
    function ucOpen(html, label) {
      ucSheetBody.innerHTML = html;
      ucOverlay.querySelector('.uc-sheet').setAttribute('aria-label', label || '카드 메뉴');
      ucOverlay.hidden = false;
      document.body.classList.add('uc-sheet-open');
      var first = ucSheetBody.querySelector('button,input,select'); if (first) first.focus();
    }
    function ucClose() { ucOverlay.hidden = true; document.body.classList.remove('uc-sheet-open'); }
    ucOverlay.addEventListener('click', function (e) { if (e.target === ucOverlay) ucClose(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ucOverlay.hidden) ucClose(); });

    function ucChip(act, val, label, on) {
      return '<button type="button" class="uc-chip' + (on ? ' on' : '') + '" data-uc-act="' + act + '" data-uc-val="' + ucEsc(val) + '"' + (on ? ' aria-current="true"' : '') + '>' + ucEsc(label) + '</button>';
    }
    function ucOpenMore() {
      var subjects = window.getSubjects ? window.getSubjects() : [];
      var subjChips = ucChip('subject', 'all', '전체 과목', state.cardSubject === 'all');
      subjects.forEach(function (s) { subjChips += ucChip('subject', s, s, state.cardSubject === s); });
      ucOpen(
        '<div class="uc-sec"><div class="uc-sec-title"><span class="uc-sec-ico">⇅</span>정렬</div>' +
        '<label class="uc-select-row"><span class="uc-sr">정렬 방식</span><select id="ucSortSel" aria-label="정렬 방식">' +
        ['등록순', '앞면 가나다순', '헷갈림 먼저', '미학습 먼저'].map(function (o) {
          return '<option' + (UC.sort === o ? ' selected' : '') + '>' + o + '</option>';
        }).join('') + '</select></label></div>' +
        '<div class="uc-sec"><div class="uc-sec-title"><span class="uc-sec-ico">◉</span>보여줄 카드</div>' +
        '<div class="uc-chiprow" role="group" aria-label="복습 범위">' +
        ucChip('queue', 'all', '전체 카드', state.cardQueue === 'all') +
        ucChip('queue', 'today', '오늘 복습', state.cardQueue === 'today') +
        ucChip('queue', 'skim', '스키밍', state.cardQueue === 'skim') + '</div>' +
        '<div class="uc-chiprow" role="group" aria-label="학습 상태 필터">' +
        ucChip('status', 'all', '전체 상태', state.cardStatus === 'all') +
        ucChip('status', 'hard', '헷갈림만', state.cardStatus === 'hard') +
        ucChip('status', 'new', '미학습', state.cardStatus === 'new') + '</div>' +
        '<div class="uc-chiprow" role="group" aria-label="과목 필터">' + subjChips + '</div></div>' +
        '<div class="uc-sec"><div class="uc-sec-title"><span class="uc-sec-ico">▸</span>모아 보기</div>' +
        '<button type="button" class="uc-row-btn" id="ucBookmarkOnly" aria-pressed="' + UC.bookmarkOnly + '"><span>중요한 카드 (북마크만)</span><span class="uc-chev">' + (UC.bookmarkOnly ? '켜짐' : '›') + '</span></button></div>' +
        '<div class="uc-sec"><div class="uc-sec-title"><span class="uc-sec-ico">☰</span>목록</div><div class="uc-menu-list">' +
        '<button type="button" class="uc-menu-row" data-act="card-speak-accent"><span>음성 설정 (발음 억양 바꾸기)</span><span class="uc-chev">›</span></button>' +
        '<button type="button" class="uc-menu-row" id="ucEditBtn"><span>목록 편집 (현재 카드 수정)</span><span class="uc-chev">›</span></button>' +
        '<button type="button" class="uc-menu-row" data-act="anki-export"><span>Anki CSV 내보내기</span><span class="uc-chev">›</span></button>' +
        '<label class="uc-menu-row" for="csvImportFile"><span>CSV 가져오기</span><span class="uc-chev">›</span></label>' +
        '<button type="button" class="uc-menu-row danger" id="ucResetBtn"><span>기록 초기화</span><span class="uc-chev">›</span></button>' +
        '</div></div>', '카드 메뉴');
      var sel = $('ucSortSel');
      if (sel) sel.addEventListener('change', function () { UC.sort = sel.value; ucRender(); });
      var bm = $('ucBookmarkOnly');
      if (bm) bm.addEventListener('click', function () { UC.bookmarkOnly = !UC.bookmarkOnly; ucRender(); ucOpenMore(); });
      var ed = $('ucEditBtn');
      if (ed) ed.addEventListener('click', function () {
        ucClose(); var b = $('cardEditBtn'); if (b) b.click();
        var f = $('cardForm'); if (f) setTimeout(function () { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
      });
      var rs = $('ucResetBtn');
      if (rs) rs.addEventListener('click', function () {
        ucClose();
        var b = viewCards.querySelector('[data-act="card-reset-ask"]'); if (b) b.click();
        var c = $('cardResetConfirm'); if (c) setTimeout(function () { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
      });
      ucSheetBody.querySelectorAll('[data-uc-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-uc-act'), val = b.getAttribute('data-uc-val');
          if (act === 'queue') state.cardQueue = val;
          if (act === 'status') state.cardStatus = val;
          if (act === 'subject') { state.cardSubject = val; state.cardNote = 'all'; }
          state.cardIdx = 0; state.cardFlipped = false;
          ucRefresh(); ucOpenMore();
        });
      });
    }
    function ucOpenGroups() {
      var notes = window.getNotes ? window.getNotes() : [];
      var all = window.getAllCards();
      function stats(list) {
        var know = 0; list.forEach(function (c) { if (ucStatus(c.id) === 'know') know++; });
        return { n: list.length, pct: list.length ? Math.round(know / list.length * 100) : 0 };
      }
      function row(id, title, sub, st, on) {
        var right = st.pct === 100 && st.n > 0
          ? '<span class="uc-trophy" aria-label="100% 외웠어요"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/></svg></span>'
          : '<span class="uc-group-pct"><b>' + st.pct + '%</b><small>외웠어요</small></span>';
        return '<div class="uc-group-row' + (on ? ' on' : '') + '">' +
          '<button type="button" class="uc-group-main" data-uc-group="' + ucEsc(id) + '"' + (on ? ' aria-current="true"' : '') + '>' +
          '<span class="uc-radio' + (on ? ' on' : '') + '" aria-hidden="true"></span>' +
          '<span class="uc-group-text"><b>' + ucEsc(title) + '</b><small>' + ucEsc(sub) + '</small></span>' + right + '</button>' +
          (id !== 'all' ? '<button type="button" class="uc-group-more" data-uc-group-more="' + ucEsc(id) + '" aria-label="' + ucEsc(title) + ' 그룹 메뉴">···</button>' : '') +
          '</div>';
      }
      var html = '<div class="uc-sheet-head"><button type="button" class="uc-circle" id="ucGroupBack" aria-label="뒤로가기">‹</button>' +
        '<h3>그룹 선택</h3>' +
        '<button type="button" class="uc-circle" id="ucGroupNew" aria-label="새 그룹 만들기">+</button></div>' +
        '<input type="search" class="uc-group-search" id="ucGroupSearch" placeholder="찾고 싶은 그룹 이름을 입력하세요." aria-label="그룹 검색">' +
        '<div class="uc-chiprow"><span class="uc-chip on" aria-current="true">전체 ' + notes.length + '</span>' +
        '<button type="button" class="uc-chip" id="ucNewCollection">+ 새 컬렉션</button></div>' +
        '<div class="uc-group-list" id="ucGroupList">' +
        row('all', '모든 그룹', notes.length + '개 그룹 · ' + all.length + ' 카드', stats(all), state.cardNote === 'all' && state.cardSubject === 'all');
      notes.forEach(function (n) {
        var list = all.filter(function (c) { return c.noteId === n.id; });
        html += row(n.id, n.title, list.length + ' 카드 · ' + (n.subject || ''), stats(list), state.cardNote === n.id);
      });
      html += '</div>';
      ucOpen(html, '그룹 선택');
      $('ucGroupBack').addEventListener('click', ucClose);
      function newGroup() { ucClose(); goTab('materials'); }
      $('ucGroupNew').addEventListener('click', newGroup);
      $('ucNewCollection').addEventListener('click', newGroup);
      var gs = $('ucGroupSearch');
      gs.addEventListener('input', function () {
        var q = gs.value.trim();
        ucSheetBody.querySelectorAll('.uc-group-row').forEach(function (r) {
          r.style.display = (!q || r.textContent.indexOf(q) >= 0) ? '' : 'none';
        });
      });
      ucSheetBody.querySelectorAll('[data-uc-group]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-uc-group');
          state.cardNote = id; state.cardSubject = 'all'; state.cardIdx = 0; state.cardFlipped = false;
          ucClose(); ucRefresh();
        });
      });
      ucSheetBody.querySelectorAll('[data-uc-group-more]').forEach(function (b) {
        b.addEventListener('click', function () { ucOpenMore(); });
      });
    }
    function ucOpenChange() {
      var ways = ['단어 보고 뜻 맞히기', '뜻 보고 단어 맞히기', '단어 보고 발음 맞히기', '발음 듣고 뜻 맞히기', '단어와 뜻 무작위 출제'];
      ucOpen(
        '<div class="uc-sheet-head"><button type="button" class="uc-circle" id="ucChangeClose" aria-label="닫기">✕</button><h3>학습 설정</h3><span class="uc-head-spacer"></span></div>' +
        '<div class="uc-sec"><div class="uc-sec-title">단어 레벨</div><div class="uc-chiprow" role="group" aria-label="난이도">' +
        ucChip('status', 'all', 'hard, normal, easy', state.cardStatus === 'all') +
        ucChip('status', 'hard', '어려움만', state.cardStatus === 'hard') +
        ucChip('status', 'new', '미학습만', state.cardStatus === 'new') + '</div></div>' +
        '<div class="uc-sec"><div class="uc-sec-title">퀴즈 방식</div><div class="uc-radio-list" role="radiogroup" aria-label="퀴즈 방식">' +
        ways.map(function (w) {
          var on = UC.quizWay === w;
          return '<button type="button" class="uc-radio-row" role="radio" aria-checked="' + on + '" data-uc-way="' + ucEsc(w) + '"' + (on ? ' aria-current="true"' : '') + '><span>' + ucEsc(w) + '</span><span class="uc-radio' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '✓' : '') + '</span></button>';
        }).join('') + '</div></div>' +
        '<div class="uc-sec"><div class="uc-sec-title">구간별 문제 수</div>' +
        '<p class="uc-sec-desc">설정한 수만큼 나누어 구간별로 학습해요.</p><div class="uc-chiprow" role="group" aria-label="문제 수">' +
        [0, 10, 20, 30, 40, 50].map(function (n) {
          return ucChip('count', String(n), n === 0 ? '구간 없음' : n + '문제', UC.count === n);
        }).join('') + '</div></div>' +
        '<div class="uc-sec"><div class="uc-sec-title">상세 설정</div><div class="uc-menu-list">' +
        '<button type="button" class="uc-menu-row" id="ucAutoRead" aria-pressed="' + UC.autoRead + '"><span>자동 읽기<small>다음 문제로 넘어갈 때 단어를 읽어줘요.</small></span><span class="uc-toggle' + (UC.autoRead ? ' on' : '') + '" aria-hidden="true"></span></button>' +
        '<button type="button" class="uc-menu-row" id="ucShowEx" aria-pressed="' + UC.showEx + '"><span>예문·설명 표시<small>카드 목록에 설명을 함께 보여줘요.</small></span><span class="uc-toggle' + (UC.showEx ? ' on' : '') + '" aria-hidden="true"></span></button>' +
        '<button type="button" class="uc-menu-row" id="ucBookmarkOnly2" aria-pressed="' + UC.bookmarkOnly + '"><span>북마크만 보기<small>중요한 카드만 모아 학습해요.</small></span><span class="uc-toggle' + (UC.bookmarkOnly ? ' on' : '') + '" aria-hidden="true"></span></button>' +
        '</div></div>' +
        '<button type="button" class="uc-start-btn" id="ucChangeStart">시작하기</button>', '학습 설정');
      $('ucChangeClose').addEventListener('click', ucClose);
      ucSheetBody.querySelectorAll('[data-uc-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-uc-act'), val = b.getAttribute('data-uc-val');
          if (act === 'status') state.cardStatus = val;
          if (act === 'count') UC.count = Number(val) || 0;
          ucRefresh(); ucOpenChange();
        });
      });
      ucSheetBody.querySelectorAll('[data-uc-way]').forEach(function (b) {
        b.addEventListener('click', function () { UC.quizWay = b.getAttribute('data-uc-way'); ucRender(); ucOpenChange(); });
      });
      $('ucAutoRead').addEventListener('click', function () { UC.autoRead = !UC.autoRead; ucOpenChange(); });
      $('ucShowEx').addEventListener('click', function () { UC.showEx = !UC.showEx; ucRender(); ucOpenChange(); });
      $('ucBookmarkOnly2').addEventListener('click', function () { UC.bookmarkOnly = !UC.bookmarkOnly; ucRender(); ucOpenChange(); });
      $('ucChangeStart').addEventListener('click', function () { ucClose(); ucStart(); });
    }
    function ucStart() {
      if (UC.mode === 'quiz') { goTab('quiz'); return; }
      if (UC.count > 0 && state.cardDeck.length > UC.count) {
        state.cardDeck = state.cardDeck.slice(0, UC.count); state.cardIdx = 0; window.renderCardsView();
      }
      var fw = $('flashWrap');
      if (fw) fw.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (UC.mode === 'auto') ucAutoPlay();
    }
    function ucAutoPlay() {
      if (UC.autoTimer) { clearInterval(UC.autoTimer); UC.autoTimer = null; ucRender(); return; }
      UC.autoTimer = setInterval(function () {
        var fc = $('flashcard'); if (!fc || viewCards.hidden) { clearInterval(UC.autoTimer); UC.autoTimer = null; return; }
        if (!state.cardFlipped) { fc.click(); if (UC.autoRead) { var s = fc.querySelector('[data-act="card-speak"]'); if (s) s.click(); } }
        else { var nx = viewCards.querySelector('[data-act="card-next"]'); if (nx) nx.click(); }
      }, 3000);
      ucRender();
    }

    $('ucGroupBtn').addEventListener('click', ucOpenGroups);
    $('ucMoreBtn').addEventListener('click', ucOpenMore);
    $('ucChangeBtn').addEventListener('click', ucOpenChange);
    $('ucStartBtn').addEventListener('click', ucStart);
    $('ucShuffleBtn').addEventListener('click', function () {
      var b = viewCards.querySelector('[data-act="card-shuffle"]'); if (b) b.click(); ucRender();
    });
    $('ucSearchBtn').addEventListener('click', function () {
      var box = $('ucSearchBox'); box.hidden = !box.hidden;
      this.setAttribute('aria-expanded', box.hidden ? 'false' : 'true');
      if (!box.hidden) $('ucSearchInput').focus();
    });
    $('ucSearchInput').addEventListener('input', function () { UC.search = this.value.trim(); ucRender(); });
    ucRoot.querySelectorAll('[data-uc-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        UC.mode = b.getAttribute('data-uc-mode');
        ucRoot.querySelectorAll('[data-uc-mode]').forEach(function (x) {
          var on = x === b;
          if (on) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
          x.classList.toggle('on', on);
        });
        if (UC.mode === 'cloze') { UC.search = ''; }
        ucRender(); ucStart();
      });
    });

    function ucRender() {
      var gn = $('ucGroupName'); if (gn) gn.textContent = ucGroupName();
      var scope = ucScopeCards();
      var know = scope.filter(function (c) { return ucStatus(c.id) === 'know'; }).length;
      var due = window.srsDueCount ? window.srsDueCount(scope.map(function (c) { return c.id; }), Date.now()) : 0;
      var goal = Math.max(due, 0);
      var gd = $('ucGoalDone'); if (gd) gd.textContent = know;
      var gt = $('ucGoalTotal'); if (gt) gt.textContent = ' / ' + scope.length;
      var pct = scope.length ? Math.round(know / scope.length * 100) : 0;
      var bar = $('ucGoalBar'); if (bar) bar.style.width = pct + '%';
      var bw = $('ucGoalBarWrap'); if (bw) bw.setAttribute('aria-valuenow', String(pct));
      var kc = $('ucKnowChip'); if (kc) kc.textContent = '알고 있음 ' + know + ' · ' + pct + '%';
      var dc = $('ucDueChip'); if (dc) dc.textContent = '오늘 복습 ' + goal;
      var gm = $('ucGoalMsg'); if (gm) gm.textContent = pct === 100 && scope.length ? '전부 외웠어요. 트로피 달성!' : '한 개만 맞혀도 불씨가 살아나요';
      var sum = $('ucStartSum');
      if (sum) sum.innerHTML = '<span class="uc-sum-ico uc-sum-hard"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-3 5-1.5"/></svg></span><span class="uc-sum-ico uc-sum-normal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 3.5-3 5-1.5"/></svg></span><span class="uc-sum-ico uc-sum-easy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg></span> ' +
        ucEsc(UC.quizWay) + ' · ' + (UC.count ? UC.count + '문제 구간' : '구간 없음') + ' · ' + scope.length + '카드';
      var sb = $('ucStartBtn');
      if (sb) sb.textContent = UC.mode === 'auto' && UC.autoTimer ? '자동재생 멈추기' : '시작하기';

      var bookmarks = ucBookmarks();
      var list = scope.filter(function (c) {
        if (state.cardStatus === 'hard' && ucStatus(c.id) !== 'hard') return false;
        if (state.cardStatus === 'new' && ucStatus(c.id) !== 'new') return false;
        if (UC.bookmarkOnly && bookmarks.indexOf(c.id) < 0) return false;
        if (UC.mode === 'cloze' && !(window.hasCloze && window.hasCloze(c.q))) return false;
        if (UC.search && (c.q + ' ' + c.a + ' ' + (c.ex || '')).indexOf(UC.search) < 0) return false;
        return true;
      });
      if (UC.sort === '앞면 가나다순') list.sort(function (a, b) { return String(a.q).localeCompare(String(b.q), 'ko'); });
      if (UC.sort === '헷갈림 먼저') list.sort(function (a, b) { return (ucStatus(a.id) === 'hard' ? 0 : 1) - (ucStatus(b.id) === 'hard' ? 0 : 1); });
      if (UC.sort === '미학습 먼저') list.sort(function (a, b) { return (ucStatus(a.id) === 'new' ? 0 : 1) - (ucStatus(b.id) === 'new' ? 0 : 1); });
      var lc = $('ucListCount'); if (lc) lc.textContent = list.length + '개';
      var listEl = $('ucList'); if (!listEl) return;
      var badgeMap = { hard: ['어려움', 'hard'], new: ['보통', 'normal'], know: ['쉬움', 'easy'] };
      listEl.innerHTML = list.map(function (c) {
        var st = ucStatus(c.id), bm = bookmarks.indexOf(c.id) >= 0;
        var note = window.noteById(c.noteId);
        return '<article class="uc-card">' +
          '<div class="uc-card-top"><span class="uc-badge ' + badgeMap[st][1] + '" aria-label="상태 ' + badgeMap[st][0] + '">~</span>' +
          '<span class="uc-card-note">' + ucEsc(note ? note.title : '') + '</span>' +
          '<span class="uc-card-btns">' +
          '<button type="button" class="uc-circle tint" data-uc-card-act="speak" data-uc-id="' + ucEsc(c.id) + '" aria-label="발음 듣기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg></button>' +
          '<button type="button" class="uc-circle' + (bm ? ' bookmarked' : '') + '" data-uc-card-act="bookmark" data-uc-id="' + ucEsc(c.id) + '" aria-label="북마크" aria-pressed="' + bm + '"><svg viewBox="0 0 24 24" fill="' + (bm ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg></button>' +
          '<button type="button" class="uc-circle" data-uc-card-act="menu" data-uc-id="' + ucEsc(c.id) + '" aria-label="카드 메뉴">···</button>' +
          '</span></div>' +
          '<div class="uc-card-front">' + (window.clozeCardFrontHtml ? window.clozeCardFrontHtml(c.q) : ucEsc(c.q)) + '</div>' +
          '<div class="uc-card-back">' + ucEsc(c.a) + '</div>' +
          (UC.showEx && c.ex ? '<div class="uc-card-ex">' + ucEsc(c.ex) + '</div>' : '') +
          '<div class="uc-card-actions">' +
          '<button type="button" data-uc-card-act="ai" data-uc-id="' + ucEsc(c.id) + '"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z"/></svg><span>예문 만들기</span></button>' +
          '<button type="button" data-uc-card-act="study" data-uc-id="' + ucEsc(c.id) + '">이 카드 학습</button>' +
          '</div></article>';
      }).join('');
      var empty = $('ucEmpty'); if (empty) empty.hidden = list.length > 0;
      listEl.querySelectorAll('[data-uc-card-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-uc-card-act'), id = b.getAttribute('data-uc-id');
          var card = window.cardById(id);
          if (act === 'bookmark') {
            var bm2 = ucBookmarks(), i = bm2.indexOf(id);
            if (i >= 0) bm2.splice(i, 1); else bm2.push(id);
            ucSetBookmarks(bm2); ucRender(); return;
          }
          if (act === 'speak') {
            ucSetCurrent(id);
            var s = $('flashcard') && $('flashcard').querySelector('[data-act="card-speak"]');
            if (s) s.click(); else { var fw = $('flashWrap'); if (fw) fw.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
            return;
          }
          if (act === 'study') {
            ucSetCurrent(id);
            var fw2 = $('flashWrap'); if (fw2) fw2.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
          if (act === 'ai' && card) {
            goTab('ai');
            var input = $('chatInput');
            if (input) {
              input.value = '다음 카드로 예문과 설명을 만들어 줘.\n앞면: ' + card.q + '\n뒷면: ' + card.a;
              input.dispatchEvent(new Event('input', { bubbles: true })); input.focus();
            }
            return;
          }
          if (act === 'menu') {
            ucSetCurrent(id);
            ucOpen('<div class="uc-sec"><div class="uc-sec-title">카드</div><div class="uc-menu-list">' +
              '<button type="button" class="uc-menu-row" id="ucCardEdit"><span>수정</span><span class="uc-chev">›</span></button>' +
              '<button type="button" class="uc-menu-row" id="ucCardStudy"><span>이 카드 학습</span><span class="uc-chev">›</span></button>' +
              '<button type="button" class="uc-menu-row danger" id="ucCardDelete"><span>삭제</span><span class="uc-chev">›</span></button>' +
              '</div></div>', '카드 메뉴');
            $('ucCardEdit').addEventListener('click', function () {
              ucClose(); var eb = $('cardEditBtn'); if (eb) eb.click();
              var f = $('cardForm'); if (f) setTimeout(function () { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
            });
            $('ucCardStudy').addEventListener('click', function () {
              ucClose(); var fw3 = $('flashWrap'); if (fw3) fw3.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            $('ucCardDelete').addEventListener('click', function () {
              ucClose(); var db = $('cardDeleteBtn'); if (db) db.click();
              var cfm = $('cardDeleteConfirm'); if (cfm) setTimeout(function () { cfm.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
            });
          }
        });
      });
    }
    ucRender();
    /* 기존 렌더(필터 칩·플래시카드)가 바뀌면 목록·허브도 동기화 */
    var ucSyncTimer = null;
    function ucSync() {
      clearTimeout(ucSyncTimer);
      ucSyncTimer = setTimeout(function () { if (!viewCards.hidden) ucRender(); }, 80);
    }
    if (window.MutationObserver) {
      ['cardQueueChips', 'cardSubjectChips', 'cardNoteChips', 'cardStatusChips', 'flashcard'].forEach(function (id) {
        var t = $(id); if (t) new MutationObserver(ucSync).observe(t, { childList: true });
      });
      new MutationObserver(function () {
        ucFab.style.display = viewCards.hidden ? 'none' : '';
        if (!viewCards.hidden) ucRender();
      }).observe(viewCards, { attributes: true, attributeFilter: ['hidden'] });
    }
    ucFab.style.display = viewCards.hidden ? 'none' : '';
  }


  /* ---------- 활성 탭 표시 동기화 ---------- */
  function syncActive() {
    var tab = currentTab();
    var settingsOpen = overlay && !overlay.hidden;
    var panelOpen = document.body.classList.contains('study-panel-open');
    var active = settingsOpen ? 'settings' : panelOpen ? 'pomo' : (tab === 'quiz' ? 'exam' : tab === 'ai' ? 'ai' : 'home');
    Object.keys(tabBtns).forEach(function (k) {
      tabBtns[k].classList.toggle('on', k === active);
      if (k === active) tabBtns[k].setAttribute('aria-current', 'page');
      else tabBtns[k].removeAttribute('aria-current');
    });
    if (tabBtns.pomo) tabBtns.pomo.setAttribute('aria-expanded', panelOpen ? 'true' : 'false');
    document.body.classList.toggle('ui-tab-ai', tab === 'ai' && !settingsOpen);
    document.body.classList.toggle('ui-tab-notes', tab === 'notes' && !settingsOpen && !panelOpen);
    document.body.classList.toggle('ui-sub-cards', tab === 'cards' && !settingsOpen);
    document.body.classList.toggle('ui-sub-materials', tab === 'materials' && !settingsOpen);
    document.body.classList.toggle('ui-settings-open', !!settingsOpen);
    document.documentElement.classList.toggle('ui-settings-open', !!settingsOpen);
    var homeTabs = { notes: '문서', cards: '카드', materials: '자료' };
    homeHead.style.display = homeTabs[tab] ? '' : 'none';
    var ht = $('uiHomeTitle'); if (ht && homeTabs[tab]) ht.textContent = homeTabs[tab];
    var detail = $('noteDetail');
    var detailOpen = !!(detail && !detail.hidden);
    var vr = $('uiViewRow'); if (vr) vr.style.display = (tab === 'notes' && !detailOpen) ? '' : 'none';
    homeHead.querySelectorAll('[data-ui-sub]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-ui-sub') === tab);
    });
    decorateNotes();
  }
  if (window.MutationObserver && main) {
    new MutationObserver(syncActive).observe(main, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  }
  if (overlay && window.MutationObserver) {
    new MutationObserver(syncActive).observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
  }
  /* 패널 열림/닫힘(body.study-panel-open)이 바뀌면 뽀모도로 탭 활성 표시 동기화.
     패널 안 닫기 버튼·백드롭·Esc로 닫아도 여기서 해제된다. */
  if (window.MutationObserver) {
    var lastPanelOpen = document.body.classList.contains('study-panel-open');
    new MutationObserver(function () {
      var nowOpen = document.body.classList.contains('study-panel-open');
      if (nowOpen !== lastPanelOpen) { lastPanelOpen = nowOpen; syncActive(); }
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  closePanel();
  syncActive();
})();

/* v79: 백색소음 슬라이더 채움 표시 (커스텀 썸이라 트랙 채움을 직접 그림) */
(function () {
  function paint(el) {
    if (!el || el.type !== 'range') return;
    var min = +el.min || 0, max = +el.max || 100, v = +el.value || 0;
    var pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    var fill = light ? '#171b26' : '#fff';
    var rest = light ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.22)';
    el.style.setProperty('--sdp-fill', 'linear-gradient(to right,' + fill + ' 0 ' + pct + '%,' + rest + ' ' + pct + '% 100%)');
  }
  function paintAll() {
    document.querySelectorAll('.sdp-noise-ch .sdp-range').forEach(paint);
  }
  document.addEventListener('input', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('sdp-range')) paint(e.target);
  }, true);
  if (window.MutationObserver) {
    new MutationObserver(paintAll).observe(document.body, { childList: true, subtree: true });
  }
  paintAll();
})();
