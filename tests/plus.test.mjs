import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../plus.js');
const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

test('단답 채점: 띄어쓰기·대소문자·동의어', () => {
  assert.equal(core.shortCorrect('미토콘드리아|mitochondria', ' 미토콘드리아 '), true);
  assert.equal(core.shortCorrect('미토콘드리아|Mitochondria', 'mitochondria'), true);
  assert.equal(core.shortCorrect('ATP 합성', 'atp합성.'), true);
  assert.equal(core.shortCorrect('미토콘드리아', '엽록체'), false);
  assert.equal(core.shortCorrect('미토콘드리아', ''), false);
});

test('복습 스케줄 버킷', () => {
  const now = new Date('2026-12-28T12:00:00').getTime();
  const day = 86400000;
  const b = core.scheduleBuckets([
    { dueAt: now - 2 * day, reps: 2 }, { dueAt: now, reps: 1 },
    { dueAt: now + day, reps: 1 }, { dueAt: now + 3 * day, reps: 1 },
    { dueAt: now + 20 * day, reps: 1 }, { dueAt: 0, reps: 0 }
  ], now);
  assert.deepEqual([b.overdue, b.today, b.tomorrow, b.week, b.month, b.fresh], [1, 1, 1, 1, 1, 1]);
});

test('밀림 분산: 하루 cap 준수, 전부 배치', () => {
  const now = new Date('2026-12-28T12:00:00').getTime();
  const ids = Array.from({ length: 45 }, (_, i) => 'c' + i);
  const plan = core.spreadOverdue(ids, now, 20);
  assert.equal(Object.keys(plan).length, 45);
  const days = new Set(Object.values(plan).map((t) => core.dayStart(t)));
  assert.equal(days.size, 3);
});

test('시험 역산 플랜', () => {
  const p = core.examPlanCalc({ daysLeft: 9, checksDone: 10, checksTotal: 100, cardsMastered: 20, cardsTotal: 80, cardsDue: 18 });
  assert.equal(p.checksLeft, 90);
  assert.equal(p.checksPerDay, 10);
  assert.equal(p.cardsPerDay, 7);
  assert.equal(p.progressPct, 17);
  const p0 = core.examPlanCalc({ daysLeft: 0, checksDone: 0, checksTotal: 5, cardsMastered: 0, cardsTotal: 0, cardsDue: 0 });
  assert.equal(p0.checksPerDay, 5);
});

test('오답 집계: 과목·노트·문항 정렬', () => {
  const hist = { q1: { wrong: 3, correct: 1, lastWrong: 100 }, q2: { wrong: 1, correct: 0, lastWrong: 200 } };
  const quizzes = [{ id: 'q1', q: 'A' }, { id: 'q2', q: 'B' }, { id: 'q3', q: 'C' }];
  const agg = core.wrongAggregate(hist, quizzes, () => ({ subject: '화학', title: '원자' }));
  assert.equal(agg.items.length, 2);
  assert.equal(agg.items[0].id, 'q1');
  assert.equal(agg.subjects[0].wrong, 4);
});

test('통합 검색 점수', () => {
  assert.ok(core.searchScore('미토콘드리아 ATP', ['미토콘드리아']) > 0);
  assert.equal(core.searchScore('엽록체', ['미토콘드리아']), -1);
  assert.equal(core.searchScore('세포 호흡 ATP', ['세포', 'atp']) >= 0, true);
});

test('정적 점검: manifest·sw·index 연동', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 3);
  assert.ok(manifest.share_target && manifest.share_target.params.title);
  const sw = read('sw.js');
  assert.match(sw, /jaeyunstudy-v19/);
  assert.match(sw, /plus\.js/);
  assert.match(sw, /notificationclick/);
  const index = read('index.html');
  assert.match(index, /plus\.js\?v=2/);
  assert.match(index, /plus\.css\?v=2/);
  assert.match(index, /type === 'short'/);
  assert.match(index, /plusOccHtml/);
  assert.ok(existsSync(new URL('plus.js', root)));
  assert.ok(existsSync(new URL('plus.css', root)));
});

test('리뷰 버그: 퀴즈 정답은 답한 뒤에만 공개, 키 동기화 기본 OFF', () => {
  const index = read('index.html');
  assert.match(index, /var revealed = \(mode === 'review'\) \|\| !!locked;/);
  assert.match(index, /if \(revealed && \(mode === 'practice'/);
  assert.match(index, /return lsGet\(SYNC_INCLUDE_KEY_STORE\) === '1';/);
  assert.doesNotMatch(index, /이론수득률/);
});
