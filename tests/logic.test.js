/**
 * Social Evolution – Tests für Punkteberechnung, Levelgrenzen,
 * doppelte Antworten, Spielende, Fragenkatalog und Speicherung.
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

  /** Klickt die richtige (true) oder falsche (false) Antwort der aktuellen Frage. */
  function answer(state, wantCorrect) {
    const id = Logic.currentQuestionId(state);
    const q = byId[id];
    const mapping = state.answerOrders[id];
    const display = wantCorrect
      ? mapping.indexOf(q.correct)
      : mapping.findIndex(function (orig) { return orig !== q.correct; });
    return Logic.applyAnswer(state, id, display, byId);
  }

  /* ================= Levelgrenzen ================= */
  test('Levelgrenzen: jede Grenze exakt', function () {
    const cases = [
      [50, 4], [21, 4], [20, 4], [19, 3], [15, 3], [14, 2], [10, 2], [9, 1], [5, 1],
      [4, 0], [1, 0], [0, 0], [-1, 0], [-4, 0],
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

  test('Spiel verloren genau ab −15', function () {
    eq(Logic.isLost(-14), false);
    eq(Logic.isLost(-15), true);
    eq(Logic.isLost(-16), true);
    eq(Logic.isLost(0), false);
  });

  test('Punkte bis zur nächsten Stufe', function () {
    eq(Logic.pointsToNextLevel(0), 5);
    eq(Logic.pointsToNextLevel(4), 1);
    eq(Logic.pointsToNextLevel(5), 5);
    eq(Logic.pointsToNextLevel(19), 1);
    eq(Logic.pointsToNextLevel(20), null);
    eq(Logic.pointsToNextLevel(-5), 1);   // −5 → −4 = Baby
    eq(Logic.pointsToNextLevel(-10), 1);  // −10 → −9 = Höhlenmensch
    // Nach so vielen Punkten muss tatsächlich die nächste Stufe erreicht sein
    for (let s = -14; s < 20; s++) {
      const need = Logic.pointsToNextLevel(s);
      eq(Logic.getLevel(s + need), Logic.getLevel(s) + 1, 'Aufstieg ab ' + s + ':');
      eq(Logic.getLevel(s + need - 1), Logic.getLevel(s), 'kein Aufstieg ab ' + s + ':');
    }
  });

  /* ================= Punkteberechnung ================= */
  test('Richtige Antwort: +1 Punkt', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(1));
    const r = answer(s0, true);
    ok(r.accepted, 'Antwort muss akzeptiert werden');
    eq(r.correct, true); eq(r.delta, 1); eq(r.state.score, 1);
    eq(s0.score, 0, 'Ursprünglicher Zustand darf nicht verändert werden:');
  });

  test('Falsche Antwort: −1 Punkt', function () {
    const s0 = Logic.createInitialState(QUESTIONS, seededRng(2));
    const r = answer(s0, false);
    eq(r.correct, false); eq(r.delta, -1); eq(r.state.score, -1);
  });

  test('Beide falschen Antworten geben −1, die richtige +1 (alle 50 Fragen)', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(3));
    QUESTIONS.forEach(function () {
      const id = Logic.currentQuestionId(state);
      const mapping = state.answerOrders[id];
      [0, 1, 2].forEach(function (d) {
        const r = Logic.applyAnswer(state, id, d, byId);
        eq(r.delta, mapping[d] === byId[id].correct ? 1 : -1, id + ' Position ' + d + ':');
      });
      state = answer(state, true).state;
    });
  });

  test('Kategoriestatistik wird korrekt gezählt', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(4));
    let expected = {};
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

  /* ================= Levelwechsel im Spielverlauf ================= */
  test('Aufstieg genau bei 5, 10, 15, 20 Punkten', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(8));
    const changes = [];
    for (let i = 0; i < 25; i++) {
      const r = answer(state, true);
      if (r.levelChanged) changes.push([r.state.score, r.newLevel]);
      state = r.state;
    }
    eq(JSON.stringify(changes), JSON.stringify([[5, 1], [10, 2], [15, 3], [20, 4]]));
  });

  test('Abstieg genau bei −5 und −10 Punkten, Ende bei −15', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(9));
    const changes = [];
    let last;
    for (let i = 0; i < 15; i++) {
      last = answer(state, false);
      if (last.levelChanged) changes.push([last.state.score, last.newLevel]);
      state = last.state;
    }
    eq(JSON.stringify(changes), JSON.stringify([[-5, -1], [-10, -2]]));
    eq(state.score, -15); eq(state.status, 'lost');
    eq(Logic.applyAnswer(state, Logic.currentQuestionId(state), 0, byId).reason, 'not-playing');
  });

  test('Wiederaufstieg aus dem Minus: −10 → −9 = Höhlenmensch, −5 → −4 = Baby', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(10));
    for (let i = 0; i < 10; i++) state = answer(state, false).state;
    eq(Logic.getLevel(state.score), -2);
    let r = answer(state, true);
    eq(r.state.score, -9); eq(r.newLevel, -1); ok(r.levelChanged);
    state = r.state;
    for (let i = 0; i < 4; i++) state = answer(state, true).state;
    eq(state.score, -5); eq(Logic.getLevel(state.score), -1);
    r = answer(state, true);
    eq(r.state.score, -4); eq(r.newLevel, 0);
  });

  test('Alle 50 richtig: 50 Punkte, Status "finished", Level 4', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(11));
    for (let i = 0; i < 50; i++) state = answer(state, true).state;
    eq(state.score, 50); eq(state.status, 'finished'); eq(Logic.getLevel(state.score), 4);
    const sum = Logic.summarize(state);
    eq(sum.correct, 50); eq(sum.wrong, 0);
    sum.categories.forEach(function (c) { eq(c.correct, 10, c.label + ':'); });
  });

  test('Gemischtes Spiel bis zum Ende: Punkte = richtig − falsch', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(12));
    let c = 0, w = 0;
    for (let i = 0; i < 50; i++) {
      const correct = (i % 5) !== 0 && (i % 7) !== 0;
      if (correct) c++; else w++;
      state = answer(state, correct).state;
    }
    eq(state.score, c - w); eq(state.status, 'finished');
  });

  /* ================= Fragenkatalog ================= */
  test('Fragenkatalog: 50 Fragen, 10 je Kategorie, 3 Antworten, Erklärung', function () {
    eq(QUESTIONS.length, 50);
    const ids = new Set();
    const perCat = {};
    QUESTIONS.forEach(function (q) {
      ok(!ids.has(q.id), 'doppelte ID ' + q.id); ids.add(q.id);
      eq(q.answers.length, 3, q.id + ' Antworten:');
      ok([0, 1, 2].indexOf(q.correct) >= 0, q.id + ' correct ungültig');
      ok(q.question.length > 20 && q.explanation.length > 40, q.id + ' Text zu kurz');
      ok(q.question.indexOf('Tommy') >= 0, q.id + ' erwähnt Tommy nicht');
      perCat[q.category] = (perCat[q.category] || 0) + 1;
    });
    Logic.CATEGORIES.forEach(function (c) { eq(perCat[c.id], 10, c.label + ':'); });
  });

  test('Zufällige Reihenfolge enthält jede Frage genau einmal', function () {
    const a = Logic.createInitialState(QUESTIONS, seededRng(13));
    const b = Logic.createInitialState(QUESTIONS, seededRng(14));
    eq(new Set(a.order).size, 50);
    ok(a.order.join() !== b.order.join(), 'Reihenfolgen sollten sich unterscheiden');
    a.order.forEach(function (id) { eq(a.answerOrders[id].slice().sort().join(), '0,1,2'); });
  });

  /* ================= Speichern & Laden ================= */
  test('Speichern und Laden stellt Spielstand exakt wieder her', function () {
    const store = Storage.createStorage(Storage.createMemoryStore());
    let state = Logic.createInitialState(QUESTIONS, seededRng(15));
    for (let i = 0; i < 12; i++) state = answer(state, i % 4 !== 0).state;
    ok(store.save(state));
    const restored = Logic.restoreState(store.loadRaw(), QUESTIONS);
    ok(restored, 'Spielstand sollte gültig sein');
    eq(restored.score, state.score); eq(restored.index, 12);
    eq(JSON.stringify(restored.categoryStats), JSON.stringify(state.categoryStats));
    eq(Logic.currentQuestionId(restored), Logic.currentQuestionId(state));
  });

  test('Manipulierter Punktestand wird aus den Antworten neu berechnet', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(16));
    for (let i = 0; i < 6; i++) state = answer(state, true).state;
    const raw = JSON.parse(JSON.stringify(state));
    raw.score = 999;
    eq(Logic.restoreState(raw, QUESTIONS).score, 6);
  });

  test('Kaputte Spielstände werden abgelehnt', function () {
    const good = Logic.createInitialState(QUESTIONS, seededRng(17));
    eq(Logic.restoreState(null, QUESTIONS), null);
    eq(Logic.restoreState('kaputt', QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { version: 99 }), QUESTIONS), null);
    eq(Logic.restoreState(Object.assign({}, good, { order: good.order.slice(1) }), QUESTIONS), null);
    const lückenhaft = JSON.parse(JSON.stringify(good));
    lückenhaft.answered[good.order[3]] = { choice: 0 }; // Frage 4 beantwortet, Frage 1 nicht
    eq(Logic.restoreState(lückenhaft, QUESTIONS), null);
  });

  test('Verlorenes Spiel wird beim Laden als verloren erkannt', function () {
    let state = Logic.createInitialState(QUESTIONS, seededRng(18));
    for (let i = 0; i < 15; i++) state = answer(state, false).state;
    const restored = Logic.restoreState(JSON.parse(JSON.stringify(state)), QUESTIONS);
    eq(restored.status, 'lost'); eq(restored.score, -15);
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
