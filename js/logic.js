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

  const STATE_VERSION = 2;
  const ANSWERS_PER_QUESTION = 3;

  /** Fragen pro Spiel und pro Kategorie (aus einem Pool von 30 je Kategorie). */
  const GAME_SIZE = 50;
  const PER_CATEGORY = 10;

  /** Punkte pro Antwort. Besonders schlimme Antworten kosten mehr (siehe "penalties" in den Fragen). */
  const POINTS_CORRECT = 1;
  const POINTS_WRONG = -1;

  /** Serien-Bonus: alle 5 richtigen Antworten in Folge gibt es +1 extra. */
  const STREAK_STEP = 5;
  const STREAK_BONUS = 1;

  /** Ab diesem Punktestand (oder darunter) ist das Spiel verloren. */
  const LOSE_SCORE = -15;

  /** Bereich der Punkteleiste im Spiel (etwas über 40, damit die Lehrerin-Zone sichtbar ist). */
  const METER_MIN = LOSE_SCORE;
  const METER_MAX = 45;

  const DIFFICULTIES = {
    1: { label: 'leicht', stars: '★☆☆' },
    2: { label: 'mittel', stars: '★★☆' },
    3: { label: 'schwer', stars: '★★★' }
  };

  const CATEGORIES = [
    { id: 'empathie', label: 'Empathie', icon: '💛',
      tip: 'Benenne zuerst das Gefühl hinter dem Verhalten („Du bist enttäuscht, oder?“) – dann erst die Lösung.' },
    { id: 'kommunikation', label: 'Kommunikation', icon: '💬',
      tip: 'Ich-Botschaften und echtes Zuhören wirken mehr als Vorwürfe und lange Vorträge.' },
    { id: 'team', label: 'Teamfähigkeit', icon: '🤝',
      tip: 'Gemeinsame Ziele, faire Aufgaben und ehrliche Anerkennung machen aus Einzelnen ein Team.' },
    { id: 'konflikt', label: 'Konfliktlösung', icon: '🕊️',
      tip: 'Erst beruhigen, dann beide Seiten anhören und zusammen eine Lösung suchen – ohne Gewalt und Bloßstellen.' },
    { id: 'ruecksicht', label: 'Rücksichtnahme', icon: '🌱',
      tip: 'Frag dich öfter: Wie wirkt mein Verhalten gerade auf die anderen?' }
  ];

  /**
   * Die Entwicklungsstufen.
   * "key" verweist auf die Figur in characters.js.
   */
  const LEVELS = {
    '-2': { level: -2, key: 'devil', name: 'Teufelchen', range: '−10 bis −14 Punkte', min: -14, color: '#e63946',
      desc: 'Oje! Gemeinheiten machen dich zum kleinen Teufelchen. Zeit, umzudenken!' },
    '-1': { level: -1, key: 'caveman', name: 'Höhlenmensch', range: '−5 bis −9 Punkte', min: -9, color: '#b5651d',
      desc: 'Uga uga! Mit Keule statt Köpfchen – soziale Kompetenz ist noch Steinzeit.' },
    '0': { level: 0, key: 'baby', name: 'Baby', range: '−4 bis 9 Punkte', min: -4, color: '#4cc9f0',
      desc: 'Alles beginnt hier: neugierig, offen und bereit zu lernen.' },
    '1': { level: 1, key: 'child', name: 'Kind', range: '10 bis 19 Punkte', min: 10, color: '#2ec4b6',
      desc: 'Du entdeckst, wie wichtig Gefühle, Freunde und Regeln sind.' },
    '2': { level: 2, key: 'teen', name: 'Jugendlicher', range: '20 bis 29 Punkte', min: 20, color: '#8b5cf6',
      desc: 'Du hörst zu, diskutierst fair und findest Kompromisse.' },
    '3': { level: 3, key: 'adult', name: 'Erwachsener', range: '30 bis 39 Punkte', min: 30, color: '#f77f00',
      desc: 'Ruhig, klar und verständnisvoll – ein echtes Vorbild!' },
    '4': { level: 4, key: 'teacher', name: 'Pädagogik-Lehrerin', range: 'ab 40 Punkten', min: 40, color: '#f4b400',
      desc: 'Die höchste Stufe! Du begleitest Kinder mit Herz, Geduld und Fachwissen.' }
  };

  const MIN_LEVEL = -2;
  const MAX_LEVEL = 4;

  /** Punktestand, der für den Aufstieg in die nächsthöhere Stufe nötig ist. */
  const NEXT_LEVEL_SCORE = { '-2': -9, '-1': -4, '0': 10, '1': 20, '2': 30, '3': 40 };

  /**
   * Ermittelt die Entwicklungsstufe zu einem Punktestand.
   *  ≥ 40 → 4 | ≥ 30 → 3 | ≥ 20 → 2 | ≥ 10 → 1
   *  −4…9 → 0 | ≤ −5 → −1 | ≤ −10 → −2
   */
  function getLevel(score) {
    if (score >= 40) return 4;
    if (score >= 30) return 3;
    if (score >= 20) return 2;
    if (score >= 10) return 1;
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

  /** Liste der richtigen Antwort-Indizes (eine oder zwei). */
  function correctIndices(question) {
    return Array.isArray(question.correct) ? question.correct.slice() : [question.correct];
  }

  /** Punktabzug einer falschen Antwort (Standard 1, schlimme Antworten 3–5). */
  function penaltyFor(question, originalIndex) {
    const p = question.penalties && question.penalties[originalIndex];
    return typeof p === 'number' && p > 0 ? p : -POINTS_WRONG;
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

  /**
   * Wählt die Fragen für ein Spiel aus und bringt sie in Reihenfolge:
   *  • 10 Fragen pro Kategorie (insgesamt 50)
   *  • erst ein Block leichter (17), dann mittlerer (17), dann schwerer Fragen (16)
   *  • innerhalb eines Blocks sind die Kategorien gemischt
   * Ist eine Schwierigkeit in einer Kategorie knapp, wird mit anderen Fragen
   * derselben Kategorie aufgefüllt.
   * @returns Array von Fragen-IDs
   */
  function selectQuestions(questions, rng) {
    // Wie viele leichte/mittlere/schwere Fragen jede (gemischte) Kategorie bekommt.
    // Spaltensummen: 17 / 17 / 16, Zeilensummen: je 10.
    const PLAN = [[4, 3, 3], [4, 3, 3], [3, 4, 3], [3, 4, 3], [3, 3, 4]];
    const cats = shuffle(CATEGORIES.map(function (c) { return c.id; }), rng);
    const blocks = [[], [], []];

    cats.forEach(function (cat, ci) {
      const inCat = questions.filter(function (q) { return q.category === cat; });
      const pools = [1, 2, 3].map(function (d) {
        return shuffle(inCat.filter(function (q) { return (q.difficulty || 1) === d; }), rng);
      });
      const plan = PLAN[ci % PLAN.length];
      const taken = [[], [], []];
      plan.forEach(function (count, d) { taken[d] = pools[d].splice(0, count); });
      // Auffüllen, falls eine Schwierigkeitsstufe nicht genug Fragen hat
      let missing = Math.min(PER_CATEGORY, inCat.length) - taken[0].length - taken[1].length - taken[2].length;
      for (let d = 0; d < 3 && missing > 0; d++) {
        for (let other = 0; other < 3 && missing > 0; other++) {
          while (taken[d].length < plan[d] && pools[other].length && missing > 0) {
            taken[d].push(pools[other].shift());
            missing--;
          }
        }
      }
      for (let d = 0; d < 3 && missing > 0; d++) {
        while (pools[d].length && missing > 0) { taken[d].push(pools[d].shift()); missing--; }
      }
      taken.forEach(function (list, d) { list.forEach(function (q) { blocks[d].push(q.id); }); });
    });

    return [].concat(shuffle(blocks[0], rng), shuffle(blocks[1], rng), shuffle(blocks[2], rng));
  }

  function emptyCategoryStats(order, byId) {
    const stats = {};
    CATEGORIES.forEach(function (c) { stats[c.id] = { correct: 0, wrong: 0, total: 0 }; });
    order.forEach(function (id) {
      const q = byId[id];
      if (q && stats[q.category]) stats[q.category].total++;
    });
    return stats;
  }

  function freshState(order, answerOrders, byId, startedAt) {
    return {
      version: STATE_VERSION,
      order: order.slice(),
      answerOrders: answerOrders,
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      answered: {},
      categoryStats: emptyCategoryStats(order, byId),
      status: 'playing',
      startedAt: startedAt
    };
  }

  /**
   * Erzeugt einen neuen Spielstand: 50 zufällig gezogene Fragen mit
   * steigender Schwierigkeit und zufälliger Antwortreihenfolge.
   */
  function createInitialState(questions, rng) {
    const byId = indexQuestions(questions);
    const order = selectQuestions(questions, rng);
    const answerOrders = {};
    order.forEach(function (id) {
      answerOrders[id] = shuffle([0, 1, 2], rng);
    });
    return freshState(order, answerOrders, byId, Date.now());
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
   * @returns {
   *   accepted, reason?, state, correct, delta (inkl. Bonus), base, bonus,
   *   severe (Abzug > 1), streak, oldLevel, newLevel, levelChanged,
   *   correctDisplayIndices, correctDisplayIndex, twoCorrect
   * }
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
    const rightOnes = correctIndices(question);
    const correct = rightOnes.indexOf(originalIndex) !== -1;

    const base = correct ? POINTS_CORRECT : -penaltyFor(question, originalIndex);
    const streak = correct ? (state.streak || 0) + 1 : 0;
    const bonus = correct && streak % STREAK_STEP === 0 ? STREAK_BONUS : 0;
    const delta = base + bonus;

    const next = clone(state);
    const oldLevel = getLevel(state.score);
    next.score = state.score + delta;
    next.streak = streak;
    next.bestStreak = Math.max(state.bestStreak || 0, streak);
    next.answered[questionId] = {
      choice: displayIndex, original: originalIndex, correct: correct,
      delta: delta, bonus: bonus, severe: base < -1
    };
    const stats = next.categoryStats[question.category];
    if (stats) { if (correct) stats.correct++; else stats.wrong++; }
    next.index = state.index + 1;

    if (isLost(next.score)) next.status = 'lost';
    else if (next.index >= next.order.length) next.status = 'finished';

    const newLevel = getLevel(next.score);
    const correctDisplayIndices = rightOnes.map(function (orig) { return mapping.indexOf(orig); }).sort();
    return {
      accepted: true,
      state: next,
      correct: correct,
      delta: delta,
      base: base,
      bonus: bonus,
      severe: base < -1,
      streak: streak,
      oldLevel: oldLevel,
      newLevel: newLevel,
      levelChanged: oldLevel !== newLevel,
      correctDisplayIndices: correctDisplayIndices,
      correctDisplayIndex: correctDisplayIndices[0],
      twoCorrect: rightOnes.length > 1
    };
  }

  function isPermutationOf012(arr) {
    return Array.isArray(arr) && arr.length === 3 &&
      arr.slice().sort().join(',') === '0,1,2';
  }

  /**
   * Prüft einen gespeicherten Spielstand und baut ihn sicher wieder auf.
   * Punktestand, Serie, Bonus und Kategorie-Statistik werden aus den
   * gespeicherten Antworten NEU berechnet – so kann ein manipulierter oder
   * halb gespeicherter Wert nie zu einem falschen Punktestand führen.
   * @returns gültiger Zustand oder null
   */
  function restoreState(raw, questions) {
    try {
      if (!raw || typeof raw !== 'object' || raw.version !== STATE_VERSION) return null;
      const byId = indexQuestions(questions);
      const order = raw.order;
      if (!Array.isArray(order) || order.length === 0 || order.length > GAME_SIZE) return null;
      if (new Set(order).size !== order.length) return null;
      if (!order.every(function (id) { return byId[id]; })) return null;
      if (!raw.answerOrders || !order.every(function (id) { return isPermutationOf012(raw.answerOrders[id]); })) return null;
      if (!raw.answered || typeof raw.answered !== 'object') return null;

      const answeredIds = Object.keys(raw.answered);
      const index = answeredIds.length;
      if (index > order.length) return null;
      // Beantwortet sein müssen genau die ersten "index" Fragen der Reihenfolge.
      for (let i = 0; i < index; i++) {
        if (!Object.prototype.hasOwnProperty.call(raw.answered, order[i])) return null;
      }

      let state = freshState(order, clone(raw.answerOrders), byId,
        typeof raw.startedAt === 'number' ? raw.startedAt : Date.now());

      // Antworten der Reihe nach erneut anwenden → garantiert konsistente Punkte.
      for (let i = 0; i < index; i++) {
        const id = order[i];
        const choice = raw.answered[id] && raw.answered[id].choice;
        const result = applyAnswer(state, id, choice, byId);
        if (!result.accepted) return null;
        state = result.state;
      }
      return state;
    } catch (e) {
      return null;
    }
  }

  /** Zusammenfassung für den Ergebnisbildschirm. */
  function summarize(state, byId) {
    const ids = state.order.filter(function (id) { return state.answered[id]; });
    let correct = 0, severe = 0, severePoints = 0, bonusPoints = 0, twoTotal = 0, twoCorrect = 0;
    ids.forEach(function (id) {
      const a = state.answered[id];
      if (a.correct) correct++;
      if (a.severe) { severe++; severePoints += -a.delta; }
      bonusPoints += a.bonus || 0;
      const q = byId && byId[id];
      if (q && Array.isArray(q.correct)) { twoTotal++; if (a.correct) twoCorrect++; }
    });
    const categories = CATEGORIES.map(function (c) {
      const s = state.categoryStats[c.id];
      const done = s.correct + s.wrong;
      return {
        id: c.id, label: c.label, icon: c.icon, tip: c.tip,
        correct: s.correct, wrong: s.wrong, total: s.total, done: done,
        open: s.total - done,
        percent: done ? Math.round((s.correct / done) * 100) : 0
      };
    });
    const summary = {
      score: state.score,
      level: getLevel(state.score),
      answered: ids.length,
      correct: correct,
      wrong: ids.length - correct,
      total: state.order.length,
      status: state.status,
      bestStreak: state.bestStreak || 0,
      bonusPoints: bonusPoints,
      severe: severe,
      severePoints: severePoints,
      twoTotal: twoTotal,
      twoCorrect: twoCorrect,
      categories: categories
    };
    summary.recap = buildRecap(state, summary);
    return summary;
  }

  function percentOf(state, ids) {
    if (!ids.length) return null;
    const right = ids.filter(function (id) { return state.answered[id].correct; }).length;
    return Math.round(right / ids.length * 100);
  }

  /**
   * „Dein Rückblick“: 3–5 kurze, persönliche Bemerkungen zum Spiel –
   * ohne die einzelnen Fragen aufzulisten.
   */
  function buildRecap(state, s) {
    const notes = [];
    const done = s.categories.filter(function (c) { return c.done > 0; });

    // 1 + 2: stärkste und schwächste Kategorie
    if (done.length) {
      const sorted = done.slice().sort(function (a, b) { return b.percent - a.percent || b.done - a.done; });
      const best = sorted[0];
      const worst = sorted[sorted.length - 1];
      if (best.percent === 100 && worst.percent === 100) {
        notes.push('🌟 In allen Kategorien hast du jede Frage richtig beantwortet – Wahnsinn!');
      } else {
        notes.push('💪 Am stärksten warst du bei ' + best.icon + ' ' + best.label +
          ' (' + best.correct + ' von ' + best.done + ' richtig).');
        if (worst !== best && worst.percent < best.percent) {
          notes.push('🎯 Ausbaufähig: ' + worst.icon + ' ' + worst.label + ' (' + worst.correct + ' von ' +
            worst.done + '). Tipp: ' + worst.tip);
        }
      }
    }

    // 3: extreme Reaktionen
    if (s.severe > 0) {
      notes.push('⚠️ ' + (s.severe === 1 ? 'Einmal' : s.severe + '-mal') + ' hast du sehr heftig reagiert – das hat dich ' +
        s.severePoints + ' Punkte gekostet. Strafen, Bloßstellen oder Gewalt schaden Kindern mehr, als sie helfen.');
    } else if (s.answered >= 10) {
      notes.push('🛡️ Keine einzige extreme Reaktion – du bleibst auch in schwierigen Momenten fair.');
    }

    // 4: Serie
    if (s.bestStreak >= 3) {
      notes.push('🔥 Deine längste Serie: ' + s.bestStreak + ' richtige Antworten in Folge.' +
        (s.bonusPoints ? ' Insgesamt hast du ' + s.bonusPoints + ' Serien-Bonuspunkt' + (s.bonusPoints === 1 ? '' : 'e') + ' gesammelt.' : ''));
    }

    // 5: Verlauf leicht → schwer
    const ids = state.order.filter(function (id) { return state.answered[id]; });
    if (ids.length >= 20) {
      const third = Math.floor(ids.length / 3);
      const early = percentOf(state, ids.slice(0, third));
      const late = percentOf(state, ids.slice(ids.length - third));
      if (late >= early) {
        notes.push('📈 Auch als die Fragen schwerer wurden, bist du stark geblieben (' + late + ' % am Ende).');
      } else if (early - late >= 20) {
        notes.push('📉 Die schweren Fragen am Ende waren knifflig: ' + late + ' % richtig statt ' + early + ' % am Anfang.');
      } else {
        notes.push('↔️ Von den leichten bis zu den schweren Fragen warst du ziemlich gleichmäßig (' + early + ' % → ' + late + ' %).');
      }
    }

    // 6: Fragen mit zwei richtigen Antworten
    if (s.twoTotal > 0) {
      notes.push('✌️ ' + s.twoTotal + ' Frage' + (s.twoTotal === 1 ? ' hatte' : 'n hatten') +
        ' zwei richtige Antworten – davon hast du ' + s.twoCorrect + ' gelöst.');
    }

    return notes.slice(0, 5);
  }

  return {
    STATE_VERSION: STATE_VERSION,
    GAME_SIZE: GAME_SIZE,
    PER_CATEGORY: PER_CATEGORY,
    POINTS_CORRECT: POINTS_CORRECT,
    POINTS_WRONG: POINTS_WRONG,
    STREAK_STEP: STREAK_STEP,
    STREAK_BONUS: STREAK_BONUS,
    LOSE_SCORE: LOSE_SCORE,
    METER_MIN: METER_MIN,
    METER_MAX: METER_MAX,
    DIFFICULTIES: DIFFICULTIES,
    CATEGORIES: CATEGORIES,
    LEVELS: LEVELS,
    MIN_LEVEL: MIN_LEVEL,
    MAX_LEVEL: MAX_LEVEL,
    getLevel: getLevel,
    getLevelInfo: getLevelInfo,
    isLost: isLost,
    pointsToNextLevel: pointsToNextLevel,
    correctIndices: correctIndices,
    penaltyFor: penaltyFor,
    shuffle: shuffle,
    indexQuestions: indexQuestions,
    selectQuestions: selectQuestions,
    createInitialState: createInitialState,
    currentQuestionId: currentQuestionId,
    applyAnswer: applyAnswer,
    restoreState: restoreState,
    summarize: summarize,
    buildRecap: buildRecap
  };
});
