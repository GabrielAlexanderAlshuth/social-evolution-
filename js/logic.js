/**
 * Social Evolution – Spiellogik
 * ------------------------------
 * Reine Funktionen ohne DOM-Zugriff. Dadurch lässt sich alles
 * im Browser UND in Node.js testen (siehe tests/logic.test.js).
 *
 * Wichtig: Funktionen verändern den übergebenen Zustand NIE direkt,
 * sondern liefern immer einen neuen Zustand zurück.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SocialLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const STATE_VERSION = 1;
  const ANSWERS_PER_QUESTION = 3;

  /** Punkte pro Antwort */
  const POINTS_CORRECT = 1;
  const POINTS_WRONG = -1;

  /** Ab diesem Punktestand (oder darunter) ist das Spiel verloren. */
  const LOSE_SCORE = -15;

  const CATEGORIES = [
    { id: 'empathie', label: 'Empathie', icon: '💛' },
    { id: 'kommunikation', label: 'Kommunikation', icon: '💬' },
    { id: 'team', label: 'Teamfähigkeit', icon: '🤝' },
    { id: 'konflikt', label: 'Konfliktlösung', icon: '🕊️' },
    { id: 'ruecksicht', label: 'Rücksichtnahme', icon: '🌱' }
  ];

  /**
   * Die Entwicklungsstufen.
   * "key" verweist auf die Figur in characters.js.
   */
  const LEVELS = {
    '-2': { level: -2, key: 'devil', name: 'Teufelchen', range: '−10 bis −14 Punkte', color: '#e63946',
      desc: 'Oje! Gemeinheiten machen dich zum kleinen Teufelchen. Zeit, umzudenken!' },
    '-1': { level: -1, key: 'caveman', name: 'Höhlenmensch', range: '−5 bis −9 Punkte', color: '#b5651d',
      desc: 'Uga uga! Mit Keule statt Köpfchen – soziale Kompetenz ist noch Steinzeit.' },
    '0': { level: 0, key: 'baby', name: 'Baby', range: '−4 bis 4 Punkte', color: '#4cc9f0',
      desc: 'Alles beginnt hier: neugierig, offen und bereit zu lernen.' },
    '1': { level: 1, key: 'child', name: 'Kind', range: '5 bis 9 Punkte', color: '#2ec4b6',
      desc: 'Du entdeckst, wie wichtig Gefühle, Freunde und Regeln sind.' },
    '2': { level: 2, key: 'teen', name: 'Jugendlicher', range: '10 bis 14 Punkte', color: '#8b5cf6',
      desc: 'Du hörst zu, diskutierst fair und findest Kompromisse.' },
    '3': { level: 3, key: 'adult', name: 'Erwachsener', range: '15 bis 19 Punkte', color: '#f77f00',
      desc: 'Ruhig, klar und verständnisvoll – ein echtes Vorbild!' },
    '4': { level: 4, key: 'teacher', name: 'Pädagogik-Lehrerin', range: 'ab 20 Punkten', color: '#f4b400',
      desc: 'Die höchste Stufe! Du begleitest Kinder mit Herz, Geduld und Fachwissen.' }
  };

  const MIN_LEVEL = -2;
  const MAX_LEVEL = 4;

  /** Punktestand, der für den Aufstieg in die nächsthöhere Stufe nötig ist. */
  const NEXT_LEVEL_SCORE = { '-2': -9, '-1': -4, '0': 5, '1': 10, '2': 15, '3': 20 };

  /**
   * Ermittelt die Entwicklungsstufe zu einem Punktestand.
   *  ≥ 20 → 4 | ≥ 15 → 3 | ≥ 10 → 2 | ≥ 5 → 1
   *  −4…4 → 0 | ≤ −5 → −1 | ≤ −10 → −2
   */
  function getLevel(score) {
    if (score >= 20) return 4;
    if (score >= 15) return 3;
    if (score >= 10) return 2;
    if (score >= 5) return 1;
    if (score <= -10) return -2;
    if (score <= -5) return -1;
    return 0;
  }

  function getLevelInfo(level) {
    return LEVELS[String(level)];
  }

  function isLost(score) {
    return score <= LOSE_SCORE;
  }

  /** Wie viele Punkte fehlen bis zur nächsten Stufe? null = höchste Stufe erreicht. */
  function pointsToNextLevel(score) {
    const level = getLevel(score);
    if (level >= MAX_LEVEL) return null;
    return NEXT_LEVEL_SCORE[String(level)] - score;
  }

  /** Fisher-Yates-Mischung; liefert ein neues Array. */
  function shuffle(array, rng) {
    const random = rng || Math.random;
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const tmp = result[i];
      result[i] = result[j];
      result[j] = tmp;
    }
    return result;
  }

  /** Macht aus dem Fragen-Array ein Objekt { id: frage } für schnellen Zugriff. */
  function indexQuestions(questions) {
    const map = {};
    questions.forEach(function (q) { map[q.id] = q; });
    return map;
  }

  function emptyCategoryStats(questions) {
    const stats = {};
    CATEGORIES.forEach(function (c) { stats[c.id] = { correct: 0, wrong: 0, total: 0 }; });
    questions.forEach(function (q) {
      if (stats[q.category]) stats[q.category].total++;
    });
    return stats;
  }

  /** Erzeugt einen neuen Spielstand mit zufälliger Fragen- und Antwortreihenfolge. */
  function createInitialState(questions, rng) {
    const order = shuffle(questions.map(function (q) { return q.id; }), rng);
    const answerOrders = {};
    order.forEach(function (id) {
      answerOrders[id] = shuffle([0, 1, 2], rng);
    });
    return {
      version: STATE_VERSION,
      order: order,
      answerOrders: answerOrders,
      index: 0,
      score: 0,
      answered: {},
      categoryStats: emptyCategoryStats(questions),
      status: 'playing',
      startedAt: Date.now()
    };
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function currentQuestionId(state) {
    return state.order[state.index] || null;
  }

  /**
   * Wertet eine Antwort aus.
   * @param state         aktueller Spielstand
   * @param questionId    ID der beantworteten Frage
   * @param displayIndex  angeklickte Position (0–2) in der angezeigten Reihenfolge
   * @param byId          Fragen-Index aus indexQuestions()
   * @returns { accepted, reason?, state, correct, delta, oldLevel, newLevel, levelChanged, correctDisplayIndex }
   */
  function applyAnswer(state, questionId, displayIndex, byId) {
    const reject = function (reason) { return { accepted: false, reason: reason, state: state }; };

    if (state.status !== 'playing') return reject('not-playing');
    if (Object.prototype.hasOwnProperty.call(state.answered, questionId)) return reject('duplicate');
    if (questionId !== currentQuestionId(state)) return reject('not-current');
    if (!Number.isInteger(displayIndex) || displayIndex < 0 || displayIndex >= ANSWERS_PER_QUESTION) {
      return reject('invalid-answer');
    }
    const question = byId[questionId];
    if (!question) return reject('unknown-question');

    const mapping = state.answerOrders[questionId];
    const originalIndex = mapping[displayIndex];
    const correct = originalIndex === question.correct;
    const delta = correct ? POINTS_CORRECT : POINTS_WRONG;

    const next = clone(state);
    const oldLevel = getLevel(state.score);
    next.score = state.score + delta;
    next.answered[questionId] = { choice: displayIndex, original: originalIndex, correct: correct };
    const stats = next.categoryStats[question.category];
    if (correct) stats.correct++; else stats.wrong++;
    next.index = state.index + 1;

    if (isLost(next.score)) next.status = 'lost';
    else if (next.index >= next.order.length) next.status = 'finished';

    const newLevel = getLevel(next.score);
    return {
      accepted: true,
      state: next,
      correct: correct,
      delta: delta,
      oldLevel: oldLevel,
      newLevel: newLevel,
      levelChanged: oldLevel !== newLevel,
      correctDisplayIndex: mapping.indexOf(question.correct)
    };
  }

  function isPermutationOf012(arr) {
    return Array.isArray(arr) && arr.length === 3 &&
      arr.slice().sort().join(',') === '0,1,2';
  }

  /**
   * Prüft einen gespeicherten Spielstand und baut ihn sicher wieder auf.
   * Punktestand und Kategorie-Statistik werden aus den gespeicherten
   * Antworten NEU berechnet – so kann ein manipulierter oder halb
   * gespeicherter Wert nie zu einem falschen Punktestand führen.
   * @returns gültiger Zustand oder null
   */
  function restoreState(raw, questions) {
    try {
      if (!raw || typeof raw !== 'object' || raw.version !== STATE_VERSION) return null;
      const byId = indexQuestions(questions);
      const order = raw.order;
      if (!Array.isArray(order) || order.length !== questions.length) return null;
      if (new Set(order).size !== order.length) return null;
      if (!order.every(function (id) { return byId[id]; })) return null;
      if (!raw.answerOrders || !order.every(function (id) { return isPermutationOf012(raw.answerOrders[id]); })) return null;
      if (!raw.answered || typeof raw.answered !== 'object') return null;

      const answeredIds = Object.keys(raw.answered);
      const index = answeredIds.length;
      // Beantwortet sein müssen genau die ersten "index" Fragen der Reihenfolge.
      for (let i = 0; i < index; i++) {
        if (!Object.prototype.hasOwnProperty.call(raw.answered, order[i])) return null;
      }

      const state = {
        version: STATE_VERSION,
        order: order.slice(),
        answerOrders: clone(raw.answerOrders),
        index: 0,
        score: 0,
        answered: {},
        categoryStats: emptyCategoryStats(questions),
        status: 'playing',
        startedAt: typeof raw.startedAt === 'number' ? raw.startedAt : Date.now()
      };

      // Antworten der Reihe nach erneut anwenden → garantiert konsistente Punkte.
      for (let i = 0; i < index; i++) {
        const id = order[i];
        const choice = raw.answered[id] && raw.answered[id].choice;
        const result = applyAnswer(state, id, choice, byId);
        if (!result.accepted) return null;
        Object.assign(state, result.state);
      }
      return state;
    } catch (e) {
      return null;
    }
  }

  /** Zusammenfassung für den Ergebnisbildschirm. */
  function summarize(state) {
    const answered = Object.keys(state.answered).length;
    let correct = 0;
    Object.keys(state.answered).forEach(function (id) { if (state.answered[id].correct) correct++; });
    const categories = CATEGORIES.map(function (c) {
      const s = state.categoryStats[c.id];
      const done = s.correct + s.wrong;
      return {
        id: c.id, label: c.label, icon: c.icon,
        correct: s.correct, wrong: s.wrong, total: s.total,
        open: s.total - done,
        percent: done ? Math.round((s.correct / done) * 100) : 0
      };
    });
    return {
      score: state.score,
      level: getLevel(state.score),
      answered: answered,
      correct: correct,
      wrong: answered - correct,
      total: state.order.length,
      status: state.status,
      categories: categories
    };
  }

  return {
    STATE_VERSION: STATE_VERSION,
    POINTS_CORRECT: POINTS_CORRECT,
    POINTS_WRONG: POINTS_WRONG,
    LOSE_SCORE: LOSE_SCORE,
    CATEGORIES: CATEGORIES,
    LEVELS: LEVELS,
    MIN_LEVEL: MIN_LEVEL,
    MAX_LEVEL: MAX_LEVEL,
    getLevel: getLevel,
    getLevelInfo: getLevelInfo,
    isLost: isLost,
    pointsToNextLevel: pointsToNextLevel,
    shuffle: shuffle,
    indexQuestions: indexQuestions,
    createInitialState: createInitialState,
    currentQuestionId: currentQuestionId,
    applyAnswer: applyAnswer,
    restoreState: restoreState,
    summarize: summarize
  };
});
