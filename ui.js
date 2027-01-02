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
    ['settings', ICO.gear, '설정', function () { closePanel(); var g = $('aiSetBtn'); if (g) g.click(); }]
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
      '<button type="button" class="ui-big-btn dark" id="uiExamVariant">' + ICO.doc.replace('<svg', '<svg width="24" height="24"') + ' 족보로 변형 문제 만들기</button>' +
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
    if (row) {
      var attach = el('button', 'ui-attach-btn', ICO.plus); attach.type = 'button'; attach.setAttribute('aria-label', '첨부 열기');
      attach.addEventListener('click', function () { viewAi.classList.toggle('ui-ai-attach'); });
      row.insertBefore(attach, row.firstChild);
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

  /* ---------- 설정 화면 ---------- */
  var overlay = $('aiSetOverlay');
  var sheet = overlay ? overlay.querySelector('.ai-sheet') : null;
  var menuRows = [];
  function openSection(sec, row) {
    var b = document.querySelector('#settingsTabs [data-arg="' + sec + '"]');
    if (b) b.click();
    menuRows.forEach(function (r) { r.classList.toggle('on', r === row); });
    if (row && row.getAttribute('data-ui-label') === '일반') {
      var gt = $('setSecStudy');
      if (gt) setTimeout(function () { gt.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      return;
    }
    var target = { ai: 'setSecAi', study: 'setSecStudy', data: 'setSecData', sync: 'setSecSync' }[sec];
    var t = target && $(target);
    if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  }
  if (sheet) {
    var title = $('aiSetTitle'); if (title) title.textContent = '설정';
    var setHome = el('div', 'ui-set-home');
    setHome.innerHTML =
      '<input class="ui-set-search" id="uiSetSearch" type="search" placeholder="설정 검색" aria-label="설정 검색">' +
      '<button type="button" class="ui-set-card" id="uiProfileCard">' +
      '<span class="ui-set-avatar"><img src="./icon-192.png?v=70" alt=""></span>' +
      '<span><span class="ui-set-name">익명</span><div class="ui-set-sub" id="uiProfileSub">로그인 안 됨</div></span>' +
      '<span class="ui-set-chev">›</span></button>' +
      '<div class="ui-sub-card"><span style="display:inline-flex">' + ICO.card.replace('<svg', '<svg width="28" height="28"') + '</span>' +
      '<span><div class="ui-set-name">구독</div><div class="ui-set-sub">기본 플랜</div></span>' +
      '<button type="button" class="ui-upgrade" id="uiUpgrade">업그레이드</button></div>';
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
          r.addEventListener('click', function () {
            var old = setHome.querySelector('.ui-set-info'); if (old) old.remove();
            var p = el('p', 'ui-set-info', item[2].slice(5));
            g.parentNode.insertBefore(p, g.nextSibling);
            p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });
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
      openSection('sync');
    });
    setHome.appendChild(logout);
    var tabsEl = $('settingsTabs');
    if (tabsEl) sheet.insertBefore(setHome, tabsEl); else sheet.appendChild(setHome);
    $('uiProfileCard').addEventListener('click', function () { openSection('sync'); });
    $('uiUpgrade').addEventListener('click', function () { openSection('sync'); });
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
