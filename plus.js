/* JaeyunStudy plus — 부족 기능 보완 모듈
   1 복습 배지/알림 · 2 통합 검색 · 3 시험 역산 플랜 · 4 단답/이미지 가리기(코어 연동)
   5 복습 미리보기/밀림 분산 · 6 오답노트 · 7 백업 안전망 · 9 PWA 바로가기/공유
   10 글자 크기/테마/즐겨찾기/최근 본 노트
   새 동기화 키는 asn_* (백업·동기화 자동 포함), 기기 전용 설정은 plus_* */
(function () {
  'use strict';
  /* ---------- 순수 헬퍼 (테스트 대상) ---------- */
  function normalizeShort(v) {
    return String(v === undefined || v === null ? '' : v).toLowerCase()
      .replace(/[\s\u3000]+/g, '').replace(/[.,!?;:'"()\[\]{}<>·・、。]/g, '');
  }
  function shortCorrect(answer, val) {
    var got = normalizeShort(val);
    if (!got) return false;
    var alts = String(answer || '').split('|');
    for (var i = 0; i < alts.length; i++) if (normalizeShort(alts[i]) === got) return true;
    return false;
  }
  var DAY = 86400000;
  var ICO_STAR = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>';
  var ICO_CLOCK = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var ICO_SAVE = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h11l5 5v13H5z"/><path d="M8 3v5h8V3M8 21v-7h8v7"/></svg>';
  var ICO_TARGET = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>';
  var ICO_BOOK = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>';
  function dayStart(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  /* entries: [{dueAt, reps}] → 버킷 카운트 */
  function scheduleBuckets(entries, now) {
    var today = dayStart(now);
    var b = { overdue: 0, today: 0, tomorrow: 0, week: 0, twoWeek: 0, month: 0, later: 0, fresh: 0 };
    (entries || []).forEach(function (e) {
      if (!e || !e.reps) { b.fresh++; return; }
      var due = Number(e.dueAt) || 0;
      var d = Math.floor((dayStart(due) - today) / DAY);
      if (d < 0) b.overdue++;
      else if (d === 0) b.today++;
      else if (d === 1) b.tomorrow++;
      else if (d <= 6) b.week++;
      else if (d <= 13) b.twoWeek++;
      else if (d <= 30) b.month++;
      else b.later++;
    });
    return b;
  }
  /* 밀린 카드 id 목록을 하루 cap개씩 앞으로 분산한 {id: newDueAt} */
  function spreadOverdue(ids, now, capPerDay) {
    var cap = Math.max(1, Math.floor(capPerDay) || 20);
    var out = {};
    var base = dayStart(now) + 9 * 3600000; /* 오늘 오전 9시부터 */
    (ids || []).forEach(function (id, i) {
      var dayIdx = Math.floor(i / cap);
      out[id] = base + dayIdx * DAY + (i % cap) * 60000;
    });
    return out;
  }
  /* 시험 역산: 남은 양 / 남은 일수 → 하루 목표 */
  function examPlanCalc(input) {
    var daysLeft = Math.max(0, Math.floor(input.daysLeft) || 0);
    var studyDays = Math.max(1, daysLeft); /* 오늘 포함해 공부 가능한 날 */
    var checksLeft = Math.max(0, input.checksTotal - input.checksDone);
    var cardsLeft = Math.max(0, input.cardsTotal - input.cardsMastered);
    var totalUnits = (input.checksTotal || 0) + (input.cardsTotal || 0);
    var doneUnits = (input.checksDone || 0) + (input.cardsMastered || 0);
    return {
      daysLeft: daysLeft,
      studyDays: studyDays,
      checksLeft: checksLeft,
      cardsLeft: cardsLeft,
      checksPerDay: Math.ceil(checksLeft / studyDays),
      cardsPerDay: Math.ceil(cardsLeft / studyDays),
      duePerDay: Math.ceil(Math.max(0, input.cardsDue || 0) / studyDays),
      progressPct: totalUnits ? Math.round(doneUnits / totalUnits * 100) : 0
    };
  }
  /* 오답 집계: hist {qid:{wrong,correct,lastWrong}}, quizzes [{id,noteId,q}], noteOf(q)->{subject,title} */
  function wrongAggregate(hist, quizzes, noteOf) {
    var bySubject = {}, byNote = {}, items = [];
    (quizzes || []).forEach(function (q) {
      var h = (hist || {})[q.id];
      var wrongFlag = false;
      try { wrongFlag = typeof lsGet === 'function' && lsGet('asn_qwrong_' + q.id) === '1'; } catch (e) {}
      var wrong = h ? (h.wrong || 0) : (wrongFlag ? 1 : 0);
      if (!wrong && !wrongFlag) return;
      var n = noteOf(q) || {};
      var subj = n.subject || '기타';
      if (!bySubject[subj]) bySubject[subj] = { subject: subj, wrong: 0, correct: 0, questions: 0 };
      bySubject[subj].wrong += wrong;
      bySubject[subj].correct += h ? (h.correct || 0) : 0;
      bySubject[subj].questions++;
      var nk = subj + ' · ' + (n.title || '');
      if (!byNote[nk]) byNote[nk] = { label: nk, wrong: 0, questions: 0 };
      byNote[nk].wrong += wrong; byNote[nk].questions++;
      items.push({ id: q.id, q: q.q, subject: subj, noteTitle: n.title || '', wrong: wrong, correct: h ? (h.correct || 0) : 0, lastWrong: h ? (h.lastWrong || 0) : 0, stillWrong: wrongFlag });
    });
    items.sort(function (a, b) { return (b.wrong - a.wrong) || (b.lastWrong - a.lastWrong); });
    var subjects = Object.keys(bySubject).map(function (k) { return bySubject[k]; })
      .sort(function (a, b) { return b.wrong - a.wrong; });
    var notes = Object.keys(byNote).map(function (k) { return byNote[k]; })
      .sort(function (a, b) { return b.wrong - a.wrong; });
    return { items: items, subjects: subjects, notes: notes };
  }
  function searchScore(text, tokens) {
    var hay = String(text || '').toLowerCase();
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var idx = hay.indexOf(tokens[i]);
      if (idx < 0) return -1;
      score += idx === 0 ? 3 : 1;
    }
    return score;
  }
  var PlusCore = { normalizeShort: normalizeShort, shortCorrect: shortCorrect, scheduleBuckets: scheduleBuckets, spreadOverdue: spreadOverdue, examPlanCalc: examPlanCalc, wrongAggregate: wrongAggregate, searchScore: searchScore, dayStart: dayStart };
  if (typeof module !== 'undefined' && module.exports) { module.exports = PlusCore; return; }
  if (typeof window !== 'undefined') window.PlusCore = PlusCore;
  if (typeof document === 'undefined') return;

  /* ---------- 공통 ---------- */
  function el(id) { return document.getElementById(id); }
  function escHtml(s) { return typeof esc === 'function' ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lsJson(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v === null ? fallback : v; } catch (e) { return fallback; } }
  function lsJsonSet(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function dueCards() {
    var cards = getAllCards(); var map = srsMap(); var now = Date.now();
    return cards.filter(function (c) { return srsIsDue(c.id, now, map); });
  }

  /* ---------- 10. 테마 · 글자 크기 ---------- */
  function applyTheme(t) {
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('plus_theme', t); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f4f5f9' : '#090c10');
    var dark = el('plusThemeDark'), light = el('plusThemeLight');
    if (dark) { dark.classList.toggle('on', t !== 'light'); dark.setAttribute('aria-pressed', t !== 'light' ? 'true' : 'false'); }
    if (light) { light.classList.toggle('on', t === 'light'); light.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false'); }
  }
  function applyFont(pct) {
    var v = Math.min(130, Math.max(85, pct)) / 100;
    document.documentElement.style.setProperty('--plus-font', v);
    try { localStorage.setItem('plus_font_scale', String(v)); } catch (e) {}
    var lab = el('plusFontVal'); if (lab) lab.textContent = Math.round(v * 100) + '%';
    var rng = el('plusFontScale'); if (rng && Number(rng.value) !== Math.round(v * 100)) rng.value = Math.round(v * 100);
  }
  function bindDisplaySettings() {
    var rng = el('plusFontScale');
    if (rng && !rng.dataset.plusBound) {
      rng.dataset.plusBound = '1';
      rng.addEventListener('input', function () { applyFont(Number(rng.value)); });
    }
    var dark = el('plusThemeDark'), light = el('plusThemeLight');
    if (dark && !dark.dataset.plusBound) { dark.dataset.plusBound = '1'; dark.addEventListener('click', function () { applyTheme('dark'); }); }
    if (light && !light.dataset.plusBound) { light.dataset.plusBound = '1'; light.addEventListener('click', function () { applyTheme('light'); }); }
    var savedTheme = 'dark';
    try { if (localStorage.getItem('plus_theme') === 'light') savedTheme = 'light'; } catch (e) {}
    applyTheme(savedTheme);
    var saved = 100;
    try { var f = parseFloat(localStorage.getItem('plus_font_scale')); if (f >= 0.85 && f <= 1.3) saved = Math.round(f * 100); } catch (e) {}
    applyFont(saved);
  }

  /* ---------- 1. 복습 배지 · 알림 ---------- */
  function updateBadge() {
    var n = 0;
    try { n = dueCards().length; } catch (e) {}
    try {
      if (navigator.setAppBadge) { if (n > 0) navigator.setAppBadge(n); else if (navigator.clearAppBadge) navigator.clearAppBadge(); }
    } catch (e) {}
    return n;
  }
  function maybeNotify() {
    var n = updateBadge();
    if (!n) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var todayKey = new Date().toDateString();
    try { if (localStorage.getItem('plus_notified_day') === todayKey) return; } catch (e) {}
    var title = 'JaeyunStudy 복습 알림';
    var body = '오늘 복습할 카드가 ' + n + '개 있어요.';
    function mark() { try { localStorage.setItem('plus_notified_day', todayKey); } catch (e) {} }
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(function (reg) {
        if (reg && reg.showNotification) return reg.showNotification(title, { body: body, icon: './icon-192.png?v=2', badge: './icon-192.png?v=2', tag: 'plus-review' });
        throw new Error('no reg');
      }).then(mark).catch(function () { try { new Notification(title, { body: body }); mark(); } catch (e) {} });
    } else {
      try { new Notification(title, { body: body }); mark(); } catch (e) {}
    }
  }
  function renderNotifSettings() {
    var st = el('plusNotifState'), btn = el('plusNotifBtn');
    if (!st || !btn) return;
    var n = 0; try { n = dueCards().length; } catch (e) {}
    var perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    st.textContent = '오늘 복습할 카드 ' + n + '개 · 알림 권한: ' +
      (perm === 'granted' ? '허용됨' : perm === 'denied' ? '차단됨 (브라우저 설정에서 풀어 주세요)' : perm === 'unsupported' ? '이 브라우저는 알림 미지원' : '아직 안 켬');
    btn.textContent = perm === 'granted' ? '알림 테스트 보내기' : '복습 알림 켜기';
    if (!btn.dataset.plusBound) {
      btn.dataset.plusBound = '1';
      btn.addEventListener('click', function () {
        if (!('Notification' in window)) { toast('이 브라우저는 알림을 지원하지 않아요'); return; }
        if (Notification.permission === 'granted') {
          try { localStorage.removeItem('plus_notified_day'); } catch (e) {}
          maybeNotify(); toast('복습 알림을 보냈어요 (오늘 복습이 없으면 안 와요)');
          return;
        }
        Notification.requestPermission().then(function () { renderNotifSettings(); maybeNotify(); });
      });
    }
  }

  /* ---------- 10. 즐겨찾기 · 최근 본 노트 ---------- */
  function favIds() { var v = lsJson('asn_fav_notes_v1', []); return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : []; }
  function recentNotes() { var v = lsJson('asn_recent_notes_v1', []); return Array.isArray(v) ? v.filter(function (x) { return x && x.id; }) : []; }
  function toggleFav(id) {
    var favs = favIds(); var i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1); else favs.unshift(id);
    lsJsonSet('asn_fav_notes_v1', favs.slice(0, 50));
    renderNotesView();
  }
  function pushRecent(id) {
    var rec = recentNotes().filter(function (x) { return x.id !== id; });
    rec.unshift({ id: id, ts: Date.now() });
    lsJsonSet('asn_recent_notes_v1', rec.slice(0, 10));
  }
  function decorateNoteList() {
    var wrap = el('noteListWrap'); if (!wrap) return;
    var favs = favIds(); var rec = recentNotes();
    var old = el('plusFavRow'); if (old) old.remove();
    var chips = '';
    favs.forEach(function (id) { var n = noteById(id); if (n) chips += '<button type="button" class="plus-note-chip" data-plus-open-note="' + escHtml(id) + '">' + ICO_STAR + ' ' + escHtml(n.title) + '</button>'; });
    rec.forEach(function (r) { var n = noteById(r.id); if (n && favs.indexOf(r.id) < 0) chips += '<button type="button" class="plus-note-chip" data-plus-open-note="' + escHtml(r.id) + '">' + ICO_CLOCK + ' ' + escHtml(n.title) + '</button>'; });
    if (chips) {
      var row = document.createElement('div');
      row.id = 'plusFavRow'; row.className = 'plus-fav-row';
      row.innerHTML = '<div class="sec-head">' + ICO_STAR + ' 즐겨찾기 · 최근 본 노트</div><div class="plus-chiprow">' + chips + '</div>';
      var search = el('noteSearch');
      if (search && search.parentNode) search.parentNode.insertBefore(row, search);
      else wrap.insertBefore(row, wrap.firstChild);
    }
    /* 카드마다 별 버튼 */
    var cards = document.querySelectorAll('#noteList .note-card');
    cards.forEach(function (card) {
      var id = card.getAttribute('data-arg'); if (!id) return;
      if (card.querySelector('.plus-star')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'plus-star' + (favs.indexOf(id) >= 0 ? ' on' : '');
      b.innerHTML = favs.indexOf(id) >= 0 ? '<svg class="ico" viewBox="0 0 24 24" width="19" height="19" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>' : '<svg class="ico" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
      b.setAttribute('aria-label', '즐겨찾기 토글');
      b.setAttribute('aria-pressed', favs.indexOf(id) >= 0 ? 'true' : 'false');
      b.setAttribute('data-plus-fav', id);
      card.appendChild(b);
    });
    renderBackupBanner();
  }

  /* ---------- 7. 백업 안전망 ---------- */
  function backupMeta() { return lsJson('asn_backup_meta_v1', {}); }
  function renderBackupBanner() {
    var wrap = el('noteListWrap'); if (!wrap) return;
    var old = el('plusBackupBanner'); if (old) old.remove();
    var meta = backupMeta();
    var last = Number(meta.lastExportAt) || 0;
    var stale = !last || (Date.now() - last > 14 * DAY);
    if (!stale) return;
    /* 데이터가 거의 없으면 조용히 */
    var hasData = false;
    try { hasData = getNotes().length > 4 || getAllCards().length > 19; } catch (e) {}
    if (!hasData && !last) return;
    var div = document.createElement('div');
    div.id = 'plusBackupBanner'; div.className = 'plus-banner';
    div.innerHTML = '<span>' + ICO_SAVE + ' ' + (last ? '마지막 백업이 ' + Math.floor((Date.now() - last) / DAY) + '일 전이에요.' : '아직 백업을 내보낸 적이 없어요.') + ' JSON 백업을 권장해요.</span>'
      + '<span class="plus-row"><button type="button" class="btn small primary" data-plus-backup-now="1">지금 백업</button>'
      + '<button type="button" class="btn small ghost" data-plus-backup-dismiss="1">닫기</button></span>';
    var strip = el('studyStrip');
    if (strip && strip.parentNode) strip.parentNode.insertBefore(div, strip.nextSibling);
    else wrap.insertBefore(div, wrap.firstChild);
  }
  /* IndexedDB 자동 스냅샷 (기기 전용, 동기화·백업 제외) */
  function snapDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('no idb')); return; }
      var req = indexedDB.open('jaeyunstudy-plus', 1);
      req.onupgradeneeded = function () { req.result.createObjectStore('snapshots', { keyPath: 'id' }); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  function collectSnapshotData() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!k || k.indexOf('asn_') !== 0) continue;
      if (k === 'asn_gemini_key' || k === 'asn_openrouter_key' || k === 'asn_fb_config' || k === 'asn_sync_meta' || k === 'asn_sync_include_key') continue;
      data[k] = localStorage.getItem(k);
    }
    return data;
  }
  function takeSnapshot(reason) {
    return snapDb().then(function (db) {
      return new Promise(function (resolve) {
        var data = collectSnapshotData();
        var snap = { id: 'snap_' + Date.now(), ts: Date.now(), reason: reason || '자동', keys: Object.keys(data).length, data: data };
        var tx = db.transaction('snapshots', 'readwrite');
        var store = tx.objectStore('snapshots');
        store.put(snap);
        var allReq = store.getAll();
        allReq.onsuccess = function () {
          var all = (allReq.result || []).sort(function (a, b) { return b.ts - a.ts; });
          all.slice(7).forEach(function (s) { store.delete(s.id); });
        };
        tx.oncomplete = function () { resolve(snap); };
        tx.onerror = function () { resolve(null); };
      });
    }).catch(function () { return null; });
  }
  function listSnapshots() {
    return snapDb().then(function (db) {
      return new Promise(function (resolve) {
        var req = db.transaction('snapshots', 'readonly').objectStore('snapshots').getAll();
        req.onsuccess = function () { resolve((req.result || []).sort(function (a, b) { return b.ts - a.ts; })); };
        req.onerror = function () { resolve([]); };
      });
    }).catch(function () { return []; });
  }
  function restoreSnapshot(id) {
    return listSnapshots().then(function (list) {
      var snap = list.filter(function (s) { return s.id === id; })[0];
      if (!snap) return false;
      Object.keys(snap.data).forEach(function (k) { try { localStorage.setItem(k, snap.data[k]); } catch (e) {} });
      return true;
    });
  }
  function fmtDate(ts) { var d = new Date(ts); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function renderDataSafety() {
    var box = el('plusDataSafety'); if (!box) return;
    var meta = backupMeta();
    var last = Number(meta.lastExportAt) || 0;
    box.innerHTML = '<div class="set-divider"></div><div class="set-item">'
      + '<div class="sec-head">백업 안전망 · 버전 기록</div>'
      + '<p class="field-hint">마지막 JSON 백업: ' + (last ? fmtDate(last) : '없음') + ' · 14일 넘으면 노트 탭에서 알려줘요.</p>'
      + '<p class="field-hint">자동 스냅샷은 하루 1번 이 기기(IndexedDB)에만 저장되고 최근 7개까지 남아요. API 키는 포함하지 않아요.</p>'
      + '<div class="plus-row"><button type="button" class="btn small" data-plus-snap-now="1">지금 스냅샷 찍기</button></div>'
      + '<div id="plusSnapList"><p class="field-hint">스냅샷 목록 불러오는 중…</p></div></div>';
    listSnapshots().then(function (list) {
      var t = el('plusSnapList'); if (!t) return;
      if (!list.length) { t.innerHTML = '<p class="field-hint">아직 스냅샷이 없어요.</p>'; return; }
      t.innerHTML = list.map(function (s) {
        return '<div class="plus-snap-item"><span>' + fmtDate(s.ts) + ' · ' + escHtml(s.reason || '') + ' · 항목 ' + s.keys + '개</span>'
          + '<button type="button" class="btn small ghost" data-plus-snap-restore="' + escHtml(s.id) + '">이 시점으로 복원</button></div>';
      }).join('');
    });
  }
  function renderSyncHelp() {
    var box = el('plusSyncHelp'); if (!box) return;
    box.innerHTML = '<div class="plus-panel"><h3>동기화 충돌이 뜨면</h3>'
      + '<p class="field-hint">폰·PC에서 동시에 고치면 어느 쪽을 남길지 물어봐요. 고르기 전에 아래 버튼으로 이 기기 상태를 스냅샷으로 남겨 두면, 잘못 골라도 설정 → 데이터에서 되돌릴 수 있어요.</p>'
      + '<div class="plus-row"><button type="button" class="btn small" data-plus-snap-now="1">충돌 고르기 전 스냅샷 찍기</button></div></div>';
  }
  function dailySnapshot() {
    var todayKey = new Date().toDateString();
    try { if (localStorage.getItem('plus_snap_day') === todayKey) return; } catch (e) {}
    takeSnapshot('자동(하루 1번)').then(function (s) {
      if (s) try { localStorage.setItem('plus_snap_day', todayKey); } catch (e) {}
    });
  }

  /* ---------- 2. 통합 검색 ---------- */
  var searchOverlay = null;
  function buildSearchIndex() {
    var out = [];
    getNotes().forEach(function (n) {
      var text = [n.title, n.subject, n.tag, n.summary, (n.points || []).join(' '), (n.checks || []).join(' '),
        (n.formulas || []).map(function (f) { return (f.label || '') + ' ' + (f.text || ''); }).join(' '),
        String(getRaw(n) || '').slice(0, 3000)].join(' ');
      out.push({ kind: '노트', id: n.id, title: n.title, sub: n.subject, text: text });
      out.push({ kind: '자료', id: n.id, title: n.title + ' (자료 원문)', sub: n.subject, text: String(getRaw(n) || '') + ' ' + (n.pdfName || '') });
    });
    getAllCards().forEach(function (c) {
      var n = noteById(c.noteId);
      out.push({ kind: '카드', id: c.id, noteId: c.noteId, title: c.q, sub: n ? n.title : '', text: c.q + ' ' + c.a + ' ' + (c.ex || '') });
    });
    getAllQuizzes().forEach(function (q) {
      var n = noteById(q.noteId);
      out.push({ kind: '퀴즈', id: q.id, noteId: q.noteId, title: q.q, sub: n ? n.title : '', text: q.q + ' ' + (q.choices || []).join(' ') + ' ' + (q.explain || '') });
    });
    try {
      loadChatList().forEach(function (c) {
        var msgs = loadChatMsgs(c.id);
        var text = c.title + ' ' + msgs.map(function (m) { return m.text; }).join(' ').slice(0, 4000);
        out.push({ kind: 'AI 채팅', id: c.id, title: c.title, sub: '대화', text: text });
      });
    } catch (e) {}
    return out;
  }
  function openSearch() {
    if (!searchOverlay) {
      searchOverlay = document.createElement('div');
      searchOverlay.className = 'plus-overlay'; searchOverlay.id = 'plusSearchOverlay';
      searchOverlay.innerHTML = '<div class="plus-sheet" role="dialog" aria-label="통합 검색">'
        + '<div class="plus-sheet-head"><h2 class="sec-title"><svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg> 통합 검색</h2>'
        + '<button type="button" class="btn ghost small" data-plus-search-close="1">닫기</button></div>'
        + '<input id="plusSearchInput" aria-label="통합 검색" class="input search" type="search" placeholder="노트·카드·퀴즈·AI 채팅·자료 검색" autocomplete="off">'
        + '<div id="plusSearchResults" class="plus-results"></div></div>';
      document.body.appendChild(searchOverlay);
      searchOverlay.addEventListener('click', function (e) { if (e.target === searchOverlay) closeSearch(); });
      el('plusSearchInput').addEventListener('input', function () { renderSearchResults(this.value); });
    }
    searchOverlay.hidden = false;
    var inp = el('plusSearchInput'); inp.value = ''; renderSearchResults('');
    setTimeout(function () { inp.focus(); }, 30);
  }
  function closeSearch() { if (searchOverlay) searchOverlay.hidden = true; }
  function renderSearchResults(query) {
    var box = el('plusSearchResults'); if (!box) return;
    var q = String(query || '').trim().toLowerCase();
    if (!q) { box.innerHTML = '<p class="field-hint">검색어를 입력해 주세요. 여러 단어는 모두 포함된 항목만 보여줘요.</p>'; return; }
    var tokens = q.split(/\s+/);
    var hits = buildSearchIndex().map(function (item) {
      var score = searchScore(item.title + ' ' + item.text, tokens);
      return score < 0 ? null : { item: item, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 40);
    if (!hits.length) { box.innerHTML = '<p class="field-hint">검색 결과가 없어요.</p>'; return; }
    box.innerHTML = hits.map(function (h) {
      var it = h.item;
      var snip = String(it.text || '').replace(/\s+/g, ' ').slice(0, 140);
      return '<button type="button" class="plus-result" data-plus-search-go="' + escHtml(it.kind) + '" data-plus-search-id="' + escHtml(it.id) + '" data-plus-search-note="' + escHtml(it.noteId || '') + '">'
        + '<span class="pr-kind">' + escHtml(it.kind) + (it.sub ? ' · ' + escHtml(it.sub) : '') + '</span>'
        + '<div class="pr-title">' + escHtml(String(it.title).slice(0, 90)) + '</div>'
        + '<div class="pr-snip">' + escHtml(snip) + '</div></button>';
    }).join('');
  }
  function searchGo(kind, id, noteId) {
    closeSearch();
    if (kind === '노트' || kind === '자료') { setTab('notes'); openNote(id); }
    else if (kind === '카드') {
      setTab('cards');
      if (noteId && noteById(noteId)) { state.cardSubject = noteById(noteId).subject; state.cardNote = noteId; resetDeck(); renderCardsView(); }
    } else if (kind === '퀴즈') {
      setTab('quiz');
      if (noteId && noteById(noteId)) { state.quizSubject = noteById(noteId).subject; state.quizNote = noteId; rebuildQuizPool(); renderQuizView(); }
    } else if (kind === 'AI 채팅') { setTab('ai'); try { chatOpen(id); } catch (e) {} }
  }
  function injectSearchButton() {
    if (el('plusSearchBtn')) return;
    var tools = document.querySelector('.brand-tools');
    if (!tools) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'plusSearchBtn'; b.className = 'plus-search-btn';
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'; b.title = '통합 검색'; b.setAttribute('aria-label', '통합 검색 열기');
    b.addEventListener('click', openSearch);
    tools.insertBefore(b, tools.firstChild);
  }

  /* ---------- 3·5. 학습 현황 확장: 시험 역산 + 복습 미리보기 ---------- */
  function renderPlusStudy() {
    var box = el('plusStudy'); if (!box) return;
    var now = Date.now();
    var html = '';
    /* 복습 스케줄 미리보기 */
    var cards = getAllCards(); var map = srsMap();
    var entries = cards.map(function (c) { var e = srsGet(c.id, map); return e ? { dueAt: e.dueAt, reps: e.reps } : { dueAt: 0, reps: 0 }; });
    var b = scheduleBuckets(entries, now);
    var cols = [
      ['밀림', b.overdue, true], ['오늘', b.today], ['내일', b.tomorrow],
      ['2~6일', b.week], ['1~2주', b.twoWeek], ['2주~1달', b.month], ['새 카드', b.fresh]
    ];
    var max = Math.max.apply(null, cols.map(function (c) { return c[1]; }).concat([1]));
    html += '<div class="plus-panel"><h3><svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg> 복습 스케줄 미리보기</h3><div class="plus-bars">'
      + cols.map(function (c) {
        return '<div class="plus-bar-col"><span class="plus-bar-num mono">' + c[1] + '</span>'
          + '<div class="plus-bar' + (c[2] && c[1] ? ' over' : '') + '" style="height:' + Math.max(3, Math.round(c[1] / max * 52)) + 'px"></div>'
          + '<span class="plus-bar-lab">' + c[0] + '</span></div>';
      }).join('') + '</div>';
    if (b.overdue > 0) {
      html += '<p class="field-hint">밀린 카드 ' + b.overdue + '개를 하루 20개씩 앞으로 나눠 배치할 수 있어요. 간격·익힘 기록은 그대로예요.</p>'
        + '<div class="plus-row"><button type="button" class="btn small primary" data-plus-spread="1">밀린 복습 분산하기</button></div>';
    } else {
      html += '<p class="field-hint">밀린 복습이 없어요. 좋아요!</p>';
    }
    html += '</div>';
    /* 시험 역산 플랜 */
    var exams = examsLoad().filter(function (e) { return examDaysLeft(e.date, now) >= 0; });
    if (exams.length) {
      var stats = studySubjectStats(now);
      html += '<div class="plus-panel"><h3>' + ICO_TARGET + ' 시험 역산 플랜</h3>';
      exams.slice(0, 3).forEach(function (ex) {
        var scope = stats.filter(function (s) { return !ex.subject || s.name === ex.subject; });
        var agg = scope.reduce(function (a, s) {
          a.checksDone += s.checksDone; a.checksTotal += s.checksTotal;
          a.cardsTotal += s.cardsTotal; a.cardsMastered += s.cardsMastered; a.cardsDue += s.cardsDue;
          return a;
        }, { checksDone: 0, checksTotal: 0, cardsTotal: 0, cardsMastered: 0, cardsDue: 0 });
        var plan = examPlanCalc(Object.assign({ daysLeft: examDaysLeft(ex.date, now) }, agg));
        html += '<div class="plus-wrong-item"><b>' + escHtml(ex.title) + '</b> <span class="mono">' + escHtml(examDdayLabel(ex.date, now)) + '</span>'
          + (ex.subject ? ' · ' + escHtml(ex.subject) : ' · 전체 과목')
          + '<div class="prog" style="margin:8px 0"><i style="width:' + plan.progressPct + '%"></i></div>'
          + '<div class="plus-plan-grid">'
          + '<div class="plus-plan-cell"><b class="mono">' + plan.progressPct + '%</b>범위 진도</div>'
          + '<div class="plus-plan-cell"><b class="mono">' + plan.checksPerDay + '개/일</b>암기 체크 (남은 ' + plan.checksLeft + ')</div>'
          + '<div class="plus-plan-cell"><b class="mono">' + plan.cardsPerDay + '장/일</b>카드 익히기 (남은 ' + plan.cardsLeft + ')</div>'
          + '<div class="plus-plan-cell"><b class="mono">' + agg.cardsDue + '장</b>지금 복습 대기</div>'
          + '</div>'
          + '<p class="field-hint">오늘 할 일: 암기 체크 ' + plan.checksPerDay + '개 · 카드 ' + Math.max(plan.cardsPerDay, Math.min(agg.cardsDue, 20)) + '장 복습이면 시험까지 범위 완주가 가능해요.</p></div>';
      });
      html += '</div>';
    }
    box.innerHTML = html;
  }
  function spreadOverdueCards() {
    var now = Date.now(); var today = dayStart(now);
    var map = srsMap();
    var ids = getAllCards().filter(function (c) {
      var e = srsGet(c.id, map);
      return e && e.reps > 0 && dayStart(e.dueAt) < today;
    }).map(function (c) { return c.id; });
    if (!ids.length) { toast('밀린 복습이 없어요'); return; }
    var plan = spreadOverdue(ids, now, 20);
    ids.forEach(function (id) { map[id] = Object.assign({}, map[id], { dueAt: plan[id] }); });
    srsSaveMap(map);
    toast('밀린 카드 ' + ids.length + '개를 하루 20개씩 분산했어요');
    renderStudyStrip(); updateBadge();
  }

  /* ---------- 6. 오답노트 ---------- */
  function wrongHist() { var v = lsJson('asn_qwrong_hist_v1', {}); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }
  function recordWrong(qid, ok) {
    var hist = wrongHist();
    var h = hist[qid] || { wrong: 0, correct: 0, lastWrong: 0, last: 0 };
    if (ok) h.correct++; else { h.wrong++; h.lastWrong = Date.now(); }
    h.last = Date.now();
    hist[qid] = h;
    lsJsonSet('asn_qwrong_hist_v1', hist);
  }
  var wrongNoteOpen = false;
  function renderWrongNote() {
    var view = el('viewQuiz'); if (!view) return;
    var old = el('plusWrongPanel'); if (old) old.remove();
    var btnRow = view.querySelector('.quiz-tools');
    if (btnRow && !el('plusWrongBtn')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'plusWrongBtn'; b.className = 'btn small';
      b.innerHTML = ICO_BOOK + ' 오답노트';
      b.addEventListener('click', function () { wrongNoteOpen = !wrongNoteOpen; renderWrongNote(); });
      btnRow.appendChild(b);
    }
    if (!wrongNoteOpen) return;
    var agg = wrongAggregate(wrongHist(), getAllQuizzes(), function (q) { return noteById(q.noteId); });
    var panel = document.createElement('div');
    panel.id = 'plusWrongPanel'; panel.className = 'plus-panel';
    if (!agg.items.length) {
      panel.innerHTML = '<h3>' + ICO_BOOK + ' 오답노트</h3><p class="field-hint">아직 틀린 문제가 없어요. 퀴즈를 풀면 틀린 문제가 개념별로 쌓여요.</p>';
    } else {
      panel.innerHTML = '<h3>' + ICO_BOOK + ' 오답노트 · 자주 틀리는 개념</h3>'
        + '<div class="plus-chiprow">' + agg.subjects.map(function (s) {
            return '<span class="plus-note-chip">' + escHtml(s.subject) + ' · 오답 ' + s.wrong + '회 / ' + s.questions + '문항</span>';
          }).join('') + '</div>'
        + '<p class="field-hint">노트별: ' + agg.notes.slice(0, 5).map(function (n) { return escHtml(n.label) + ' (' + n.wrong + '회)'; }).join(' · ') + '</p>'
        + agg.items.slice(0, 20).map(function (it) {
            return '<div class="plus-wrong-item"><b>' + escHtml(String(it.q).slice(0, 90)) + '</b>'
              + '<div class="field-hint">' + escHtml(it.subject) + ' · ' + escHtml(it.noteTitle)
              + ' · 틀림 ' + it.wrong + '회 · 맞힘 ' + it.correct + '회'
              + (it.lastWrong ? ' · 마지막 오답 ' + fmtDate(it.lastWrong) : '')
              + (it.stillWrong ? ' · <b>아직 오답 목록에 있음</b>' : ' · 극복함') + '</div></div>';
          }).join('')
        + '<div class="plus-row"><button type="button" class="btn small primary" data-plus-wrong-go="1">오답만 다시 풀기</button></div>';
    }
    var body = el('quizBody');
    if (body && body.parentNode) body.parentNode.insertBefore(panel, body);
    else view.appendChild(panel);
  }

  /* ---------- 4. 이미지 가리기 카드 ---------- */
  window.plusOccHtml = function (card, revealed) {
    var masks = (card.masks || []).map(function (m, i) {
      var style = 'left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '%;height:' + m.h + '%';
      var label = revealed ? escHtml(m.label || '') : String(i + 1);
      return '<span class="plus-occ-mask' + (revealed ? ' revealed' : '') + '" style="' + style + '">' + label + '</span>';
    }).join('');
    return '<div class="plus-occ-wrap"><img src="' + card.img + '" alt="이미지 가리기 카드">' + masks + '</div>';
  };
  var occState = { img: '', masks: [], open: false };
  function renderOccPanel() {
    var view = el('viewCards'); if (!view) return;
    var tools = view.querySelector('.card-edit-tools');
    if (tools && !el('plusOccBtn')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'plusOccBtn'; b.className = 'btn small';
      b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-3 5 5"/></svg> 이미지 가리기 카드';
      b.addEventListener('click', function () { occState.open = !occState.open; renderOccPanel(); });
      tools.appendChild(b);
    }
    var old = el('plusOccPanel'); if (old) old.remove();
    if (!occState.open) return;
    var notes = getNotes();
    var panel = document.createElement('div');
    panel.id = 'plusOccPanel'; panel.className = 'plus-panel';
    panel.innerHTML = '<h3><svg class="ico" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-3 5 5"/></svg> 이미지 가리기 카드 만들기</h3>'
      + '<p class="field-hint">해부도·구조식 사진을 올리고, 가릴 부분을 드래그로 그어 주세요. 앞면은 가려지고 뒷면에서 이름이 드러나요. 이미지는 줄여서 저장되며 동기화·백업에 포함돼요.</p>'
      + '<div class="field"><label class="field-label" for="plusOccNote">노트</label><div class="select-wrap"><select id="plusOccNote" class="input select">'
      + notes.map(function (n) { return '<option value="' + escHtml(n.id) + '">' + escHtml(n.subject + ' · ' + n.title) + '</option>'; }).join('')
      + '</select></div></div>'
      + '<div class="file-row"><label class="btn small file-btn" for="plusOccFile">사진 고르기</label>'
      + '<input id="plusOccFile" class="file-input" type="file" accept="image/*"></div>'
      + '<div id="plusOccEditor"></div>'
      + '<div id="plusOccMasks"></div>'
      + '<div class="field"><label class="field-label" for="plusOccQ">질문</label><input id="plusOccQ" aria-label="이미지 가리기 카드 질문" class="input" type="text" maxlength="300" placeholder="예: 가려진 부위의 이름은?"></div>'
      + '<div class="field"><label class="field-label" for="plusOccA">정답</label><input id="plusOccA" aria-label="이미지 가리기 카드 정답" class="input" type="text" maxlength="400" placeholder="예: 미토콘드리아"></div>'
      + '<div class="plus-row"><button type="button" class="btn primary" data-plus-occ-save="1">카드 저장</button>'
      + '<button type="button" class="btn ghost" data-plus-occ-clear="1">가리기 초기화</button></div>';
    var form = el('cardForm');
    if (form && form.parentNode) form.parentNode.insertBefore(panel, form.nextSibling);
    else view.appendChild(panel);
    renderOccEditor();
    var file = el('plusOccFile');
    file.addEventListener('change', function () {
      var f = file.files && file.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, 1100 / img.width);
          var canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          occState.img = canvas.toDataURL('image/jpeg', 0.78);
          occState.masks = [];
          renderOccEditor();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
    });
  }
  function renderOccEditor() {
    var ed = el('plusOccEditor'), list = el('plusOccMasks');
    if (!ed) return;
    if (!occState.img) { ed.innerHTML = ''; if (list) list.innerHTML = ''; return; }
    ed.innerHTML = '<div class="plus-occ-editor" id="plusOccCanvas"><img src="' + occState.img + '" alt="">'
      + occState.masks.map(function (m, i) {
          return '<span class="plus-occ-mask" style="left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '%;height:' + m.h + '%">' + (i + 1) + '</span>';
        }).join('') + '</div>'
      + '<p class="field-hint">사진 위를 드래그하면 가릴 칸이 생겨요.</p>';
    if (list) {
      list.innerHTML = occState.masks.map(function (m, i) {
        return '<div class="plus-mask-item"><span class="mono">' + (i + 1) + '</span>'
          + '<input class="input" type="text" maxlength="40" placeholder="이 칸의 이름 (뒷면에 표시)" value="' + escHtml(m.label || '') + '" data-plus-mask-label="' + i + '">'
          + '<button type="button" class="btn small danger-ghost" data-plus-mask-del="' + i + '">삭제</button></div>';
      }).join('');
      list.querySelectorAll('[data-plus-mask-label]').forEach(function (inp) {
        inp.addEventListener('input', function () { occState.masks[Number(inp.getAttribute('data-plus-mask-label'))].label = inp.value; });
      });
    }
    var canvas = el('plusOccCanvas');
    var start = null, drawEl = null;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var cx = (e.touches ? e.touches[0].clientX : e.clientX), cy = (e.touches ? e.touches[0].clientY : e.clientY);
      return { x: Math.min(100, Math.max(0, (cx - r.left) / r.width * 100)), y: Math.min(100, Math.max(0, (cy - r.top) / r.height * 100)) };
    }
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      start = pos(e);
      drawEl = document.createElement('span'); drawEl.className = 'plus-occ-draw';
      canvas.appendChild(drawEl);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!start || !drawEl) return;
      var p = pos(e);
      drawEl.style.left = Math.min(start.x, p.x) + '%'; drawEl.style.top = Math.min(start.y, p.y) + '%';
      drawEl.style.width = Math.abs(p.x - start.x) + '%'; drawEl.style.height = Math.abs(p.y - start.y) + '%';
    });
    canvas.addEventListener('pointerup', function (e) {
      if (!start) return;
      var p = pos(e);
      var m = { x: Math.round(Math.min(start.x, p.x) * 10) / 10, y: Math.round(Math.min(start.y, p.y) * 10) / 10, w: Math.round(Math.abs(p.x - start.x) * 10) / 10, h: Math.round(Math.abs(p.y - start.y) * 10) / 10, label: '' };
      start = null;
      if (m.w >= 3 && m.h >= 3 && occState.masks.length < 20) occState.masks.push(m);
      renderOccEditor();
    });
  }
  function saveOccCard() {
    var noteId = (el('plusOccNote') || {}).value;
    var q = ((el('plusOccQ') || {}).value || '').trim();
    var a = ((el('plusOccA') || {}).value || '').trim();
    if (!occState.img) { toast('먼저 사진을 골라 주세요'); return; }
    if (!occState.masks.length) { toast('가릴 부분을 드래그로 그어 주세요'); return; }
    if (!noteId || !noteById(noteId)) { toast('노트를 골라 주세요'); return; }
    if (!q || !a) { toast('질문과 정답을 입력해 주세요'); return; }
    if (occState.img.length > 600000) { toast('이미지가 커서 저장 용량을 많이 써요. 더 작은 사진을 써 주세요'); return; }
    var store = readJsonArray('asn_cards');
    var id = newId('ac');
    store.push({ id: id, noteId: noteId, q: q, a: a, ex: '', img: occState.img, masks: occState.masks });
    try { lsSet('asn_cards', JSON.stringify(store)); } catch (e) { toast('저장 공간이 부족해요'); return; }
    occState = { img: '', masks: [], open: false };
    invalidateNoteCaches();
    renderCardsView(); renderHeadMeta(); updateBadge();
    toast('이미지 가리기 카드를 추가했어요');
  }

  /* ---------- 전역 클릭 위임 ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    function closest(attr) { var n = t; while (n && n !== document) { if (n.getAttribute && n.getAttribute(attr) !== null) return n; n = n.parentNode; } return null; }
    var fav = closest('data-plus-fav');
    if (fav) { e.stopPropagation(); e.preventDefault(); toggleFav(fav.getAttribute('data-plus-fav')); return; }
    var open = closest('data-plus-open-note');
    if (open) { openNote(open.getAttribute('data-plus-open-note')); return; }
    if (closest('data-plus-search-close')) { closeSearch(); return; }
    var go = closest('data-plus-search-go');
    if (go) { searchGo(go.getAttribute('data-plus-search-go'), go.getAttribute('data-plus-search-id'), go.getAttribute('data-plus-search-note')); return; }
    if (closest('data-plus-spread')) { spreadOverdueCards(); return; }
    if (closest('data-plus-wrong-go')) { wrongNoteOpen = false; setQuizMode('wrong'); renderWrongNote(); return; }
    if (closest('data-plus-backup-now')) { exportBackup(); return; }
    if (closest('data-plus-backup-dismiss')) {
      var meta = backupMeta(); meta.dismissedAt = Date.now();
      meta.lastExportAt = meta.lastExportAt || (Date.now() - 13 * DAY); /* 하루 뒤 다시 알림 */
      lsJsonSet('asn_backup_meta_v1', meta);
      var bn = el('plusBackupBanner'); if (bn) bn.remove();
      return;
    }
    if (closest('data-plus-snap-now')) {
      takeSnapshot('수동').then(function (s) { toast(s ? '스냅샷을 찍었어요' : '스냅샷을 찍지 못했어요'); renderDataSafety(); });
      return;
    }
    var restore = closest('data-plus-snap-restore');
    if (restore) {
      if (!window.confirm('이 시점 데이터로 되돌릴까요? 지금 상태는 먼저 스냅샷으로 남겨요.')) return;
      takeSnapshot('복원 전 자동').then(function () {
        return restoreSnapshot(restore.getAttribute('data-plus-snap-restore'));
      }).then(function (ok) {
        if (ok) { toast('복원했어요. 새로 고칠게요'); setTimeout(function () { location.reload(); }, 600); }
        else toast('복원하지 못했어요');
      });
      return;
    }
    var maskDel = closest('data-plus-mask-del');
    if (maskDel) { occState.masks.splice(Number(maskDel.getAttribute('data-plus-mask-del')), 1); renderOccEditor(); return; }
    if (closest('data-plus-occ-save')) { saveOccCard(); return; }
    if (closest('data-plus-occ-clear')) { occState.masks = []; renderOccEditor(); return; }
    var shortBtn = closest('data-plus-short-submit');
    if (shortBtn) {
      var mode = shortBtn.getAttribute('data-plus-short-submit');
      var input = document.querySelector('[data-plus-short="' + mode + '"]');
      var val = input ? input.value : '';
      if (!String(val).trim()) { toast('정답을 입력해 주세요'); return; }
      if (mode === 'exam') pickExam(val);
      else if (mode === 'diag') pickDiag(val);
      else pickQuiz(val);
      return;
    }
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
    if (e.key === 'Enter' && e.target && e.target.getAttribute && e.target.getAttribute('data-plus-short')) {
      e.preventDefault();
      var mode = e.target.getAttribute('data-plus-short');
      var btn = document.querySelector('[data-plus-short-submit="' + mode + '"]');
      if (btn) btn.click();
    }
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  });

  /* ---------- 기존 함수 감싸기 (호환 유지) ---------- */
  var _renderNotesView = renderNotesView;
  renderNotesView = function () { _renderNotesView(); try { decorateNoteList(); } catch (e) {} };
  var _openNote = openNote;
  openNote = function (id) { _openNote(id); try { pushRecent(id); } catch (e) {} };
  var _renderStudyStrip = renderStudyStrip;
  renderStudyStrip = function () { _renderStudyStrip(); try { renderPlusStudy(); } catch (e) {} };
  var _renderQuizView = renderQuizView;
  renderQuizView = function () { _renderQuizView(); try { renderWrongNote(); } catch (e) {} };
  var _renderCardsView = renderCardsView;
  renderCardsView = function () { _renderCardsView(); try { renderOccPanel(); updateBadge(); } catch (e) {} };
  var _pickQuiz = pickQuiz;
  pickQuiz = function (arg) {
    var wasAnswered = state.quizAnswered;
    var pool = currentPracticePool(); var q = pool[state.quizIdx];
    _pickQuiz(arg);
    if (!wasAnswered && state.quizAnswered && q) recordWrong(q.id, isCorrectAnswer(q, state.quizPicked));
  };
  var _pickDiag = pickDiag;
  pickDiag = function (arg) {
    var d = state.diag; var q = d && d.active ? quizById(d.qids[d.idx]) : null;
    var was = d ? d.answered : true;
    _pickDiag(arg);
    if (q && !was && d.answered) recordWrong(q.id, isCorrectAnswer(q, d.picked));
  };
  var _submitExam = submitExam;
  submitExam = function () {
    var ex = state.exam;
    var answers = ex && ex.active ? Object.assign({}, ex.answers) : null;
    var qids = ex && ex.active ? ex.qids.slice() : [];
    _submitExam();
    if (answers) qids.forEach(function (qid) {
      var q = quizById(qid); if (!q) return;
      var picked = answers[qid];
      recordWrong(qid, picked !== undefined && picked !== null && isCorrectAnswer(q, picked));
    });
    try { renderWrongNote(); } catch (e) {}
  };
  var _exportBackup = exportBackup;
  exportBackup = function () {
    _exportBackup();
    var meta = backupMeta(); meta.lastExportAt = Date.now();
    lsJsonSet('asn_backup_meta_v1', meta);
    var bn = el('plusBackupBanner'); if (bn) bn.remove();
    renderDataSafety();
  };
  var _renderDataSection = renderDataSection;
  renderDataSection = function () { _renderDataSection(); try { renderDataSafety(); } catch (e) {} };
  var _renderSettingsSections = renderSettingsSections;
  renderSettingsSections = function () {
    _renderSettingsSections();
    try { bindDisplaySettings(); renderNotifSettings(); renderDataSafety(); renderSyncHelp(); } catch (e) {}
  };
  var _rateCard = rateCard;
  rateCard = function (r) { _rateCard(r); try { updateBadge(); } catch (e) {} };

  /* ---------- 9. 바로가기 · 공유 대상 파라미터 ---------- */
  function handleLaunchParams() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    var tab = params.get('tab');
    var mode = params.get('mode');
    var shareTitle = params.get('share_title') || '';
    var shareText = params.get('share_text') || '';
    var shareUrl = params.get('share_url') || '';
    if (shareTitle || shareText || shareUrl) {
      setTab('materials');
      var titleEl = el('matTitle'), contentEl = el('matContent'), ytEl = el('matYoutube');
      if (titleEl && shareTitle) { titleEl.value = shareTitle.slice(0, 80); state.matTitle = titleEl.value; }
      var body = [shareText, shareUrl].filter(Boolean).join('\n');
      if (contentEl && body) { contentEl.value = body; state.matContent = body; }
      if (ytEl && /youtu\.?be/.test(shareUrl)) { ytEl.value = shareUrl; state.matYoutube = shareUrl; }
      toast('공유받은 내용을 자료 탭에 넣었어요');
    } else if (tab && ['notes', 'cards', 'quiz', 'ai', 'materials'].indexOf(tab) >= 0) {
      setTab(tab);
      if (tab === 'cards' && mode === 'today') { state.cardQueue = 'today'; resetDeck(); renderCardsView(); }
      if (tab === 'quiz' && mode === 'wrong') setQuizMode('wrong');
    }
    if (tab || shareTitle || shareText || shareUrl) {
      try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    }
  }

  /* ---------- 초기화 ---------- */
  function plusInit() {
    injectSearchButton();
    bindDisplaySettings();
    renderNotifSettings();
    renderDataSafety();
    renderSyncHelp();
    try { decorateNoteList(); } catch (e) {}
    try { renderPlusStudy(); } catch (e) {}
    try { renderWrongNote(); } catch (e) {}
    try { renderOccPanel(); } catch (e) {}
    maybeNotify();
    dailySnapshot();
    handleLaunchParams();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) maybeNotify(); });
    setInterval(maybeNotify, 3600000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', plusInit);
  else plusInit();
})();
