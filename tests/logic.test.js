/**
 * Social Evolution – Tests für Punkteberechnung, Levelgrenzen, Abzüge,
 * Serien-Bonus, Fragenauswahl, doppelte Antworten, Spielende,
 * Fragenkatalog, Speicherung und Rückblick.
 *
 * Ausführen:
 *   • Node.js:  node tests/logic.test.js
 *   • Browser:  tests/index.html öffnen
 */
(function () {
  'use strict';

  const isNode = typeof module !== 'undefined' && typeof require === 'function';
  const Logic = isNode ? require('../js/logic.js') : window.SocialLogic;
  const QUESTIONS = isNode ? require('../js/questions.js') : window.SOCIAL_QUESTIONS;
  const Storage = isNode ? require('../js/storage.js') : window.SocialStorage;

  /* ---------- Mini-Testrunner ---------- */
  const results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, error: e.message }); }
  }
  function eq(actual, expected, msg) {
    if (actual !== expected) throw new Error((msg || '') + ' erwartet ' + JSON.stringify(expected) + ', erhalten ' + JSON.stringify(actual));
  }
  function ok(value, msg) { if (!value) throw new Error(msg || 'Bedingung nicht erfüllt'); }

  /** Deterministischer Zufallsgenerator, damit Tests reproduzierbar sind. */
  function seededRng(seed) {
    let s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  const byId = Logic.indexQuestions(QUESTIONS);

  /**
   * Beantwortet die aktuelle Frage.
   * kind: true/'correct' = richtig, false/'wrong' = normal falsch (−1),
   *       'severe' = eine besonders schlimme Antwort (falls vorhanden)
   */
  function answer(state, kind) {
    const id = Logic.currentQuestionId(state);
    const q = byId[id];
    const mapping = state.answerOrders[id];
    const right = Logic.correctIndices(q);
    let display;
    if (kind === true || kind === 'correct') {
      display = mapping.indexOf(right[0]);
    } else {
      const wrongs = [0, 1, 2].filter(function (o) { return right.indexOf(o) === -1; });
      const pick = kind === 'severe'
        ? wrongs.find(function (o) { return Logic.penaltyFor(q, o) > 1; })
        : (wrongs.find(function (o) { return Logic.penaltyFor(q, o) === 1; }));
      display = mapping.indexOf(pick === undefined ? wrongs[0] : pick);
    }
    return Logic.applyAnswer(state, id, display, byId);
  }

  /** Spielstand mit fest vorgegebenen Fragen, Punktestand und Serie (Antworten in Originalreihenfolge). */
  function customState(ids, score, streak) {
    const s = Logic.createInitialState(QUESTIONS, seededRng(99));
    s.order = ids.slice();
    s.answerOrders = {};
    ids.forEach(function (id) { s.answerOrders[id] = [0, 1, 2]; });
    s.score = score || 0;
    s.streak = streak || 0;
    s.bestStreak = streak || 0;
    return s;
  }

  const NORMAL_ID = QUESTIONS.find(function (q) { return !q.penalties && !Array.isArray(q.correct); }).id;
  const NORMAL_WRONG = [0, 1, 2].find(function (i) { return i !== byId[NORMAL_ID].correct; });

  /* ================= Levelgrenzen ================= */
  test('Levelgrenzen: jede Grenze exakt (Kind 10, Jugendlicher 20, Erwachsener 30, Lehrerin 40)', function () {
    const cases = [
      [60, 4], [41, 4], [40, 4], [39, 3], [30, 3], [29, 2], [20, 2], [19, 1], [10, 1],
      [9, 0], [5, 0], [0, 0], [-1, 0], [-4, 0],
      [-5, -1], [-9, -1], [-10, -2], [-14, -2], [-15, -2]
    ];
    cases.forEach(function (c) { eq(Logic.getLevel(c[0]), c[1], 'Score ' + c[0] + ':'); });
  });

  test('Levelnamen passen zur Aufgabenstellung', function () {
    eq(Logic.getLevelInfo(-2).name, 'Teufelchen');
    eq(Logic.getLevelInfo(-1).name, 'Höhlenmensch');
    eq(Logic.getLevelInfo(0).name, 'Baby');
    eq(Logic.getLevelInfo(1).name, 'Kind');
    eq(Logic.getLevelInfo(2).name, 'Jugendlicher');
    eq(Logic.getLevelInfo(3).name, 'Erwachsener');
    eq(Logic.getLevelInfo(4).name, 'Pädagogik-Lehrerin');
  });

  test('Untergrenzen in LEVELS stimmen mit getLevel überein', function () {
    for (let lvl = Logic.MIN_LEVEL; lvl <= Logic.MAX_LEVEL; lvl++) {
      const min = Logic.getLevelInfo(lvl).min;
      eq(Logic.getLevel(min), lvl, 'Level ' + lvl + ' ab ' + min + ':');
      if (lvl > Logic.MIN_LEVEL) eq(Logic.getLevel(min - 1), lvl - 1, 'unter ' + min + ':');
    }
  });

  test('Spiel verloren genau ab −15', function () {
    eq(Logic.isLost(-14), false);
    eq(Logic.isLost(-15), true);
    eq(Logic.isLost(-16), true);
    eq(Logic.isLost(0), false);
  });

  test('Punkte bis zur nächsten Stufe', function () {
    eq(Logic.pointsToNextLevel(0), 10);
    eq(Logic.pointsToNextLevel(9), 1);
    eq(Logic.pointsToNextLevel(10), 10);
    eq(Logic.pointsToNextLevel(39), 1);
    eq(Logic.pointsToNextLevel(40), null);
    eq(Logic.pointsToNextLevel(-5), 1);   // −5 → −4 = Baby
    eq(Logic.pointsToNextLevel(-10), 1);  // −10 → −9 = Höhlenmensch
    for (let s = -14; s < 40; s++) {
      const need = Logic.pointsToNextLevel(s);
      eq(Logic.getLevel(s + need), Logic.getLevel(s) + 1, 'Aufstieg ab ' + s + ':');
      eq(Logic.getLevel(s + need - 1), Logic.getLevel(s), 'kein Aufstieg ab ' + s + ':');
    }
  });

  /* ================= Fragenauswahl ================= */
  test('Jedes Spiel: 50 verschiedene Fragen, 10 pro Kategorie', function () {
    for (let seed = 1; seed <= 20; seed++) {
      const s = Logic.createInitialState(QUESTIONS, seededRng(seed));
      eq(s.order.length, 50, 'Seed ' + seed + ':');
      eq(new Set(s.order).size, 50);
      const perCat = {};
      s.order.forEach(function (id) { perCat[byId[id].category] = (perCat[byId[id].category] || 0) + 1; });
      Logic.CATEGORIES.forEach(function (c) { eq(perCat[c.id], 10, c.label + ':'); });
      eq(s.categoryStats.empathie.total, 10);
      s.order.forEach(function (id) { eq(s.answerOrders[id].slice().sort().join(), '0,1,2'); });
    }
  });

  test('Schwierigkeit steigt: 17 leicht, 17 mittel, 16 schwer – Kategorien gemischt', function () {
    for (let seed = 1; seed <= 20; seed++) {
      const s = Logic.createInitialState(QUESTIONS, seededRng(seed * 7));
      const d = s.order.map(function (id) { return byId[id].difficulty; });
      eq(d.slice(0, 17).every(function (x) { return x === 1; }), true, 'Seed ' + seed + ' leicht:');
      eq(d.slice(17, 34).every(function (x) { return x === 2; }), true, 'mittel:');
      eq(d.slice(34).every(function (x) { return x === 3; }), true, 'schwer:');
      [[0, 17], [17, 34], [34, 50]].forEach(function (r) {
        const cats = new Set(s.order.slice(r[0], r[1]).map(function (id) { return byId[id].category; }));
        eq(cats.size, 5, 'Block ' + r[0] + ' enthält alle Kategorien:');
      });
    }
  });

  test('Nicht immer dieselben 50: verschiedene Spiele ziehen verschiedene Fragen', function () {
    const a = Logic.createInitialState(QUESTIONS, seededRng(13));
    const b = Logic.createInitialState(QUESTIONS, seededRng(14));
    const overlap = a.order.filter(function (id) { return b.order.indexOf(id) !== -1; }).length;
    ok(overlap < 40, 'Zu viele gleiche Fragen: ' + overlap);
    const seen = new Set();
    for (let seed = 1; seed <= 40; seed++) {
      Logic.createInitialState(QUESTIONS, seededRng(seed * 31)).order.forEach(function (id) { seen.add(id); });
    }
    eq(seen.size, QUESTIONS.length, 'Nach 40 Spielen sollte jede Frage einmal dran gewesen sein:');
  });

  /* ================= Punkteberechnung ================= */
  test('Richtige Antwort: +1 Punkt', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(1));
    const r = answer(s0, true);
    ok(r.accepted, 'Antwort muss akzeptiert werden');
    eq(r.correct, true); eq(r.delta, 1); eq(r.state.score, 1);
    eq(s0.score, 0, 'Ursprünglicher Zustand darf nicht verändert werden:');
  });

  test('Normale falsche Antwort: −1 Punkt', function () {
    const r = Logic.applyAnswer(customState([NORMAL_ID]), NORMAL_ID, NORMAL_WRONG, byId);
    eq(r.correct, false); eq(r.delta, -1); eq(r.state.score, -1); eq(r.severe, false);
  });

  test('Jede Antwort jeder Frage gibt +1 bzw. −1 oder den hinterlegten Abzug', function () {
    QUESTIONS.forEach(function (q) {
      const s = customState([q.id]);
      [0, 1, 2].forEach(function (i) {
        const r = Logic.applyAnswer(s, q.id, i, byId);
        const isRight = Logic.correctIndices(q).indexOf(i) !== -1;
        const expected = isRight ? 1 : -((q.penalties && q.penalties[i]) || 1);
        eq(r.delta, expected, q.id + ' Antwort ' + i + ':');
      });
    });
  });

  test('Sehr schlechte Antwort kostet 3–5 Punkte', function () {
    const q = QUESTIONS.find(function (x) { return x.penalties && Object.values(x.penalties).indexOf(5) !== -1; });
    const idx = Number(Object.keys(q.penalties).find(function (k) { return q.penalties[k] === 5; }));
    const r = Logic.applyAnswer(customState([q.id], 3), q.id, idx, byId);
    eq(r.delta, -5); eq(r.severe, true); eq(r.state.score, -2);
    eq(r.state.answered[q.id].severe, true);
    eq(r.state.streak, 0);
  });

  test('Abstieg durch großen Abzug: Baby (−3) → −7 Höhlenmensch', function () {
    const q = QUESTIONS.find(function (x) { return x.penalties && Object.values(x.penalties).indexOf(4) !== -1; });
    const idx = Number(Object.keys(q.penalties).find(function (k) { return q.penalties[k] === 4; }));
    const r = Logic.applyAnswer(customState([q.id, NORMAL_ID], -3), q.id, idx, byId);
    eq(r.state.score, -7); eq(r.oldLevel, 0); eq(r.newLevel, -1); ok(r.levelChanged);
  });

  test('Großer Abzug meldet alte und neue Stufe korrekt', function () {
    const q = QUESTIONS.find(function (x) { return x.penalties && Object.values(x.penalties).indexOf(5) !== -1; });
    const idx = Number(Object.keys(q.penalties).find(function (k) { return q.penalties[k] === 5; }));
    const r = Logic.applyAnswer(customState([q.id, NORMAL_ID], -4), q.id, idx, byId);
    eq(r.oldLevel, 0); eq(r.newLevel, -1);
    const r2 = Logic.applyAnswer(customState([q.id, NORMAL_ID], -1), q.id, idx, byId);
    eq(r2.state.score, -6); eq(r2.newLevel - r2.oldLevel, -1);
    // Von −10 mit −5 direkt ins Spielende
    const r3 = Logic.applyAnswer(customState([q.id, NORMAL_ID], -10), q.id, idx, byId);
    eq(r3.state.status, 'lost');
  });

  test('Verloren durch großen Abzug: −12 und −4 → −16 = Spielende', function () {
    const q = QUESTIONS.find(function (x) { return x.penalties && Object.values(x.penalties).indexOf(4) !== -1; });
    const idx = Number(Object.keys(q.penalties).find(function (k) { return q.penalties[k] === 4; }));
    const r = Logic.applyAnswer(customState([q.id, NORMAL_ID], -12), q.id, idx, byId);
    eq(r.state.score, -16); eq(r.state.status, 'lost');
    eq(Logic.applyAnswer(r.state, NORMAL_ID, 0, byId).reason, 'not-playing');
  });

  test('Zwei richtige Antworten: beide geben +1, die dritte nicht', function () {
    const q = QUESTIONS.find(function (x) { return Array.isArray(x.correct); });
    const s = customState([q.id]);
    q.correct.forEach(function (i) {
      const r = Logic.applyAnswer(s, q.id, i, byId);
      eq(r.correct, true); eq(r.delta, 1); eq(r.twoCorrect, true);
      eq(JSON.stringify(r.correctDisplayIndices), JSON.stringify(q.correct.slice().sort()));
    });
    const other = [0, 1, 2].find(function (i) { return q.correct.indexOf(i) === -1; });
    eq(Logic.applyAnswer(s, q.id, other, byId).correct, false);
  });

  test('Kategoriestatistik wird korrekt gezählt', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(4));
    const expected = {};
    for (let i = 0; i < 20; i++) {
      const id = Logic.currentQuestionId(state);
      const cat = byId[id].category;
      const correct = i % 3 !== 0;
      expected[cat] = expected[cat] || { c: 0, w: 0 };
      if (correct) expected[cat].c++; else expected[cat].w++;
      state = answer(state, correct).state;
    }
    Object.keys(expected).forEach(function (cat) {
      eq(state.categoryStats[cat].correct, expected[cat].c, cat + ' richtig:');
      eq(state.categoryStats[cat].wrong, expected[cat].w, cat + ' falsch:');
    });
  });

  /* ================= Serie & Bonus ================= */
  test('Serie zählt hoch und erlischt bei falscher Antwort', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(20));
    for (let i = 1; i <= 3; i++) { state = answer(state, true).state; eq(state.streak, i); }
    state = answer(state, false).state;
    eq(state.streak, 0); eq(state.bestStreak, 3);
    state = answer(state, true).state;
    eq(state.streak, 1); eq(state.bestStreak, 3);
  });

  test('Serienbonus: +1 extra bei 5, 10, 15 … richtigen in Folge', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(21));
    const bonuses = [];
    for (let i = 1; i <= 15; i++) {
      const r = answer(state, true);
      if (r.bonus) bonuses.push(i);
      eq(r.delta, 1 + r.bonus);
      state = r.state;
    }
    eq(JSON.stringify(bonuses), '[5,10,15]');
    eq(state.score, 18);
  });

  test('Nach einer Unterbrechung beginnt die Serie von vorn', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(22));
    for (let i = 0; i < 4; i++) state = answer(state, true).state;
    state = answer(state, false).state;            // Serie weg bei 4
    let bonus = 0;
    for (let i = 0; i < 4; i++) { const r = answer(state, true); bonus += r.bonus; state = r.state; }
    eq(bonus, 0, 'Kein Bonus nach nur 4 neuen Richtigen:');
    const r = answer(state, true);
    eq(r.bonus, 1);
    eq(r.state.score, 4 - 1 + 5 + 1);
  });

  test('Levelaufstieg durch Bonus: 8 Punkte, Serie 4 → +2 → Kind', function () {
    const s = customState([NORMAL_ID], 8, 4);
    const r = Logic.applyAnswer(s, NORMAL_ID, byId[NORMAL_ID].correct, byId);
    eq(r.delta, 2); eq(r.bonus, 1); eq(r.state.score, 10);
    ok(r.levelChanged); eq(r.newLevel, 1);
  });

  test('Alle 50 richtig: 50 + 10 Bonus = 60 Punkte, Lehrerin', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(11));
    const changes = [];
    for (let i = 0; i < 50; i++) {
      const r = answer(state, true);
      if (r.levelChanged) changes.push(r.newLevel);
      state = r.state;
    }
    eq(state.score, 60); eq(state.status, 'finished'); eq(Logic.getLevel(state.score), 4);
    eq(JSON.stringify(changes), '[1,2,3,4]');
    eq(state.bestStreak, 50);
    const sum = Logic.summarize(state, byId);
    eq(sum.correct, 50); eq(sum.wrong, 0); eq(sum.bonusPoints, 10);
    sum.categories.forEach(function (c) { eq(c.correct, 10, c.label + ':'); });
  });

  test('Gemischtes Spiel: Punkte = Summe aller Deltas (inkl. Bonus und Abzügen)', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(12));
    let sum = 0;
    for (let i = 0; i < 50 && state.status === 'playing'; i++) {
      const kind = (i % 6 === 0) ? 'wrong' : (i % 13 === 0 ? 'severe' : 'correct');
      const r = answer(state, kind);
      sum += r.delta;
      state = r.state;
    }
    eq(state.score, sum);
  });

  /* ================= Doppelte Antworten ================= */
  test('Doppelte Antwort wird abgelehnt, Punkte bleiben gleich', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(5));
    const id = Logic.currentQuestionId(s0);
    const r1 = Logic.applyAnswer(s0, id, 0, byId);
    const r2 = Logic.applyAnswer(r1.state, id, 1, byId);
    eq(r2.accepted, false); eq(r2.reason, 'duplicate');
    eq(r2.state.score, r1.state.score);
    eq(r2.state.index, 1);
  });

  test('Nur die aktuelle Frage kann beantwortet werden', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(6));
    const r = Logic.applyAnswer(s0, s0.order[5], 0, byId);
    eq(r.accepted, false); eq(r.reason, 'not-current'); eq(r.state.score, 0);
  });

  test('Ungültiger Antwortindex wird abgelehnt', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(7));
    const id = Logic.currentQuestionId(s0);
    [-1, 3, 1.5, NaN, undefined].forEach(function (bad) {
      eq(Logic.applyAnswer(s0, id, bad, byId).accepted, false, 'Index ' + bad + ':');
    });
  });

  test('Abstieg bei −5 und −10, Ende bei −15 (nur normale Fehler)', function () {
    let state = customState(QUESTIONS.filter(function (q) { return !q.penalties && !Array.isArray(q.correct); })
      .slice(0, 20).map(function (q) { return q.id; }));
    const changes = [];
    for (let i = 0; i < 15; i++) {
      const r = answer(state, false);
      if (r.levelChanged) changes.push([r.state.score, r.newLevel]);
      state = r.state;
    }
    eq(JSON.stringify(changes), JSON.stringify([[-5, -1], [-10, -2]]));
    eq(state.score, -15); eq(state.status, 'lost');
  });

  /* ================= Fragenkatalog ================= */
  test('Fragenpool: 150 Fragen, je Kategorie 10 leicht/10 mittel/10 schwer', function () {
    eq(QUESTIONS.length, 150);
    const ids = new Set();
    const count = {};
    QUESTIONS.forEach(function (q) {
      ok(!ids.has(q.id), 'doppelte ID ' + q.id); ids.add(q.id);
      eq(q.answers.length, 3, q.id + ' Antworten:');
      ok([1, 2, 3].indexOf(q.difficulty) >= 0, q.id + ' Schwierigkeit ungültig');
      ok(q.question.length > 20 && q.explanation.length > 40, q.id + ' Text zu kurz');
      ok(q.question.indexOf('Tommy') >= 0, q.id + ' erwähnt Tommy nicht');
      const key = q.category + '/' + q.difficulty;
      count[key] = (count[key] || 0) + 1;
    });
    Logic.CATEGORIES.forEach(function (c) {
      [1, 2, 3].forEach(function (d) { eq(count[c.id + '/' + d], 10, c.label + ' Stufe ' + d + ':'); });
    });
  });

  test('Richtige Antworten und Abzüge sind gültig', function () {
    let two = 0, severe = 0;
    QUESTIONS.forEach(function (q) {
      const right = Logic.correctIndices(q);
      ok(right.length === 1 || right.length === 2, q.id + ': 1 oder 2 richtige');
      ok(new Set(right).size === right.length, q.id + ': doppelter Index');
      right.forEach(function (i) { ok([0, 1, 2].indexOf(i) >= 0, q.id + ': Index ' + i); });
      if (right.length === 2) {
        two++;
        ok(/zwei Antworten richtig/.test(q.explanation), q.id + ': Erklärung nennt die zwei richtigen nicht');
      }
      Object.keys(q.penalties || {}).forEach(function (k) {
        severe++;
        ok(right.indexOf(Number(k)) === -1, q.id + ': Abzug auf richtiger Antwort');
        ok(q.penalties[k] >= 3 && q.penalties[k] <= 5, q.id + ': Abzug muss 3–5 sein');
      });
    });
    ok(two >= 10, 'Mindestens 10 Fragen mit zwei richtigen Antworten (' + two + ')');
    ok(severe >= 10, 'Mindestens 10 sehr schlechte Antworten (' + severe + ')');
  });

  test('Kein Längen-Trick: richtige Antwort ist höchstens in 40 % die längste', function () {
    let longest = 0, shortest = 0, n = 0;
    QUESTIONS.forEach(function (q) {
      if (Array.isArray(q.correct)) return;
      const len = q.answers.map(function (a) { return a.length; });
      n++;
      if (len[q.correct] === Math.max.apply(null, len)) longest++;
      if (len[q.correct] === Math.min.apply(null, len)) shortest++;
    });
    ok(longest / n <= 0.4, 'richtige = längste in ' + Math.round(longest / n * 100) + ' %');
    ok(shortest / n >= 0.2, 'richtige = kürzeste nur in ' + Math.round(shortest / n * 100) + ' %');
  });

  /* ================= Speichern & Laden ================= */
  test('Speichern und Laden stellt Spielstand exakt wieder her (inkl. Serie)', function () {
    const store = Storage.createStorage(Storage.createMemoryStore());
    let state = Logic.createInitialState(QUESTIONS, seededRng(15));
    for (let i = 0; i < 12; i++) state = answer(state, i !== 2 ? 'correct' : 'severe').state;
    ok(store.save(state));
    const restored = Logic.restoreState(store.loadRaw(), QUESTIONS);
    ok(restored, 'Spielstand sollte gültig sein');
    eq(restored.score, state.score); eq(restored.index, 12);
    eq(restored.streak, state.streak); eq(restored.bestStreak, state.bestStreak);
    eq(JSON.stringify(restored.categoryStats), JSON.stringify(state.categoryStats));
    eq(Logic.currentQuestionId(restored), Logic.currentQuestionId(state));
  });

  test('Manipulierter Punktestand und Serie werden neu berechnet', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(16));
    for (let i = 0; i < 6; i++) state = answer(state, true).state;
    const raw = JSON.parse(JSON.stringify(state));
    raw.score = 999; raw.streak = 42; raw.bestStreak = 42;
    const r = Logic.restoreState(raw, QUESTIONS);
    eq(r.score, 7); eq(r.streak, 6); eq(r.bestStreak, 6);
  });

  test('Kaputte oder alte Spielstände werden abgelehnt', function () {
    const good = Logic.createInitialState(QUESTIONS, seededRng(17));
    eq(Logic.restoreState(null, QUESTIONS), null);
    eq(Logic.restoreState('kaputt', QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { version: 1 }), QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { order: good.order.concat(['gibts-nicht']) }), QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { order: good.order.concat(good.order[0]) }), QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { order: [] }), QUESTIONS), null);
    const lueckenhaft = JSON.parse(JSON.stringify(good));
    lueckenhaft.answered[good.order[3]] = { choice: 0 }; // Frage 4 beantwortet, Frage 1 nicht
    eq(Logic.restoreState(lueckenhaft, QUESTIONS), null);
    ok(Logic.restoreState(JSON.parse(JSON.stringify(good)), QUESTIONS), 'gültiger Stand muss laden');
  });

  test('Verlorenes Spiel wird beim Laden als verloren erkannt', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(18));
    while (state.status === 'playing') state = answer(state, 'severe').state;
    const restored = Logic.restoreState(JSON.parse(JSON.stringify(state)), QUESTIONS);
    eq(restored.status, 'lost'); eq(restored.score, state.score);
    ok(restored.score <= -15);
  });

  /* ================= Rückblick ================= */
  test('Rückblick: 3–5 Bemerkungen, mit Serie und schlimmen Reaktionen', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(30));
    let i = 0;
    while (state.status === 'playing') {
      state = answer(state, i === 40 ? 'severe' : (i % 9 === 4 ? 'wrong' : 'correct')).state;
      i++;
    }
    const s = Logic.summarize(state, byId);
    ok(s.recap.length >= 3 && s.recap.length <= 5, 'Anzahl ' + s.recap.length);
    ok(s.recap.some(function (t) { return t.indexOf('Serie') !== -1; }), 'Serie fehlt');
    ok(s.recap.some(function (t) { return t.indexOf('Am stärksten') !== -1; }), 'Stärke fehlt');
    eq(s.bestStreak, state.bestStreak);
    if (s.severe) ok(s.recap.some(function (t) { return t.indexOf('heftig') !== -1; }), 'Heftige Reaktion fehlt');
  });

  /* ---------- Ausgabe ---------- */
  const failed = results.filter(function (r) { return !r.ok; });
  const summary = (results.length - failed.length) + ' von ' + results.length + ' Tests bestanden';

  if (isNode) {
    results.forEach(function (r) {
      console.log((r.ok ? '  ✔ ' : '  ✘ ') + r.name + (r.ok ? '' : '\n      → ' + r.error));
    });
    console.log('\n' + summary);
    if (failed.length) process.exitCode = 1;
  } else {
    const out = document.getElementById('results');
    out.innerHTML = '<h2 class="' + (failed.length ? 'fail' : 'pass') + '">' + summary + '</h2>' +
      results.map(function (r) {
        return '<li class="' + (r.ok ? 'pass' : 'fail') + '">' + (r.ok ? '✔ ' : '✘ ') + r.name +
          (r.ok ? '' : '<br><small>' + r.error + '</small>') + '</li>';
      }).join('');
  }
})();
