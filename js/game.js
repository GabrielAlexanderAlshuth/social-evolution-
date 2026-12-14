/**
 * Social Evolution – Spielsteuerung (UI)
 * ---------------------------------------
 * Verbindet Spiellogik (logic.js), Speicher (storage.js),
 * Figuren (characters.js) und Fragen (questions.js) mit der Oberfläche.
 */
(function () {
  'use strict';

  const Logic = window.SocialLogic;
  const Characters = window.SocialCharacters;
  const QUESTIONS = window.SOCIAL_QUESTIONS;
  const Sound = window.SocialSound;
  const storage = window.SocialStorage.createStorage();
  const byId = Logic.indexQuestions(QUESTIONS);

  const CATEGORY_COLORS = {
    empathie: '#ffd166',
    kommunikation: '#9be7ff',
    team: '#b9fbc0',
    konflikt: '#ffc8dd',
    ruecksicht: '#d9c8ff'
  };
  const LETTERS = ['A', 'B', 'C'];

  /* ---------- Zustand der Oberfläche ---------- */
  let state = null;          // aktueller Spielstand (aus logic.js)
  let shownQuestionId = null; // Frage, die gerade angezeigt wird
  let answerLocked = false;  // verhindert Doppelklicks / doppelte Antworten
  let evolutionOpen = false;

  /* ---------- DOM-Helfer ---------- */
  const $ = function (id) { return document.getElementById(id); };
  const el = {
    screens: { start: $('screen-start'), quiz: $('screen-quiz'), result: $('screen-result') },
    btnStart: $('btn-start'), btnContinue: $('btn-continue'), btnMenu: $('btn-menu'), btnSound: $('btn-sound'),
    btnNext: $('btn-next'), btnRestart: $('btn-restart'),
    evoStrip: $('evo-strip'),
    hudQuestion: $('hud-question'), hudTotal: $('hud-total'), hudCorrect: $('hud-correct'), hudScore: $('hud-score'),
    progress: $('progress'), progressFill: $('progress-fill'),
    levelBadge: $('level-badge'), levelName: $('level-name'), character: $('character'), scorePop: $('score-pop'),
    meterMarker: $('meter-marker'), nextHint: $('next-hint'),
    categoryTag: $('category-tag'), questionText: $('question-text'), answers: $('answers'),
    feedback: $('feedback'), feedbackTitle: $('feedback-title'), feedbackText: $('feedback-text'),
    evo: $('evo-overlay'), evoTitle: $('evo-title'), evoOld: $('evo-old'), evoNew: $('evo-new'),
    evoName: $('evo-name'), evoDesc: $('evo-desc'), evoClose: $('evo-close'), confetti: $('confetti'),
    resultTitle: $('result-title'), resultSubtitle: $('result-subtitle'), resultCharacter: $('result-character'),
    resultScore: $('result-score'), resultLevel: $('result-level'), resultCorrect: $('result-correct'),
    resultWrong: $('result-wrong'), resultAnswered: $('result-answered'), categoryList: $('category-list'),
    resultTip: $('result-tip')
  };

  function categoryLabel(id) {
    const c = Logic.CATEGORIES.find(function (cat) { return cat.id === id; });
    return c ? c.icon + ' ' + c.label : id;
  }

  function formatScore(n) {
    return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0';
  }

  /** Startet eine CSS-Animation neu (Klasse entfernen, Reflow, wieder setzen). */
  function restartAnimation(node, className) {
    node.classList.remove(className);
    void node.offsetWidth;
    node.classList.add(className);
  }

  function showScreen(name) {
    Object.keys(el.screens).forEach(function (key) {
      el.screens[key].classList.toggle('is-active', key === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     Startmenü
     ========================================================= */
  function buildEvoStrip() {
    const html = [-2, -1, 0, 1, 2, 3, 4].map(function (lvl) {
      const info = Logic.getLevelInfo(lvl);
      return '<div class="mini" title="' + info.name + '">' + Characters.svg(info.key) +
        '<div class="mini-label">' + info.name.replace('Pädagogik-', 'Päd.-') + '</div></div>';
    }).join('');
    el.evoStrip.innerHTML = html;
  }

  function refreshStartMenu() {
    const saved = Logic.restoreState(storage.loadRaw(), QUESTIONS);
    const canContinue = saved && saved.status === 'playing' && saved.index > 0;
    el.btnContinue.hidden = !canContinue;
    if (canContinue) {
      el.btnContinue.textContent = 'Fortsetzen (Frage ' + (saved.index + 1) + ', ' + formatScore(saved.score) + ' Pkt.)';
    }
  }

  function startNewGame() {
    state = Logic.createInitialState(QUESTIONS);
    storage.save(state);
    showScreen('quiz');
    renderCharacter(true);
    renderQuestion();
  }

  function continueGame() {
    const saved = Logic.restoreState(storage.loadRaw(), QUESTIONS);
    if (!saved) { startNewGame(); return; }
    state = saved;
    if (state.status !== 'playing') { showResult(); return; }
    showScreen('quiz');
    renderCharacter(true);
    renderQuestion();
  }

  /* =========================================================
     Quiz
     ========================================================= */
  function renderHud() {
    const total = state.order.length;
    const answered = Object.keys(state.answered).length;
    const correct = Object.keys(state.answered).filter(function (id) { return state.answered[id].correct; }).length;
    const shownNumber = Math.min(state.order.indexOf(shownQuestionId) + 1 || answered + 1, total);

    el.hudQuestion.textContent = shownNumber;
    el.hudTotal.textContent = total;
    el.hudCorrect.textContent = answered ? correct + ' von ' + answered + ' richtig' : '';
    el.hudScore.textContent = formatScore(state.score);
    el.progressFill.style.width = (answered / total * 100) + '%';
    el.progress.setAttribute('aria-valuenow', String(answered));
    el.progress.setAttribute('aria-valuemax', String(total));

    // Punkteleiste von −15 bis +20
    const min = Logic.LOSE_SCORE, max = 20;
    const clamped = Math.max(min, Math.min(max, state.score));
    el.meterMarker.style.left = ((clamped - min) / (max - min) * 100) + '%';

    const toNext = Logic.pointsToNextLevel(state.score);
    const toLose = state.score - Logic.LOSE_SCORE;
    if (toNext === null) {
      el.nextHint.textContent = '🏆 Höchste Stufe erreicht!';
    } else if (state.score < 0) {
      el.nextHint.textContent = '⚠️ Noch ' + toLose + ' Fehler bis zum Spielende · ' + toNext + ' richtige bis zum Aufstieg';
    } else {
      el.nextHint.textContent = 'Noch ' + toNext + ' Punkt' + (toNext === 1 ? '' : 'e') + ' bis zur nächsten Stufe';
    }
  }

  /** Zeichnet die Figur passend zum Level. */
  function renderCharacter(force) {
    const level = Logic.getLevel(state.score);
    const info = Logic.getLevelInfo(level);
    if (force || el.character.dataset.key !== info.key) {
      el.character.innerHTML = Characters.svg(info.key);
      el.character.dataset.key = info.key;
    }
    el.levelBadge.textContent = 'Level ' + (level < 0 ? '−' + Math.abs(level) : level);
    el.levelName.textContent = info.name;
    el.screens.quiz.style.setProperty('--level-color', info.color);
  }

  function renderQuestion() {
    shownQuestionId = Logic.currentQuestionId(state);
    const q = byId[shownQuestionId];
    if (!q) { showResult(); return; }

    el.categoryTag.textContent = categoryLabel(q.category);
    el.categoryTag.style.setProperty('--cat-color', CATEGORY_COLORS[q.category]);
    el.questionText.textContent = q.question;

    // Antworten in der (pro Spiel gespeicherten) zufälligen Reihenfolge anzeigen
    el.answers.innerHTML = '';
    state.answerOrders[q.id].forEach(function (originalIndex, displayIndex) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'answer';
      btn.dataset.index = String(displayIndex);
      btn.innerHTML = '<span class="answer-letter">' + LETTERS[displayIndex] + '</span><span class="answer-text"></span>';
      btn.querySelector('.answer-text').textContent = q.answers[originalIndex];
      el.answers.appendChild(btn);
    });

    el.feedback.hidden = true;
    answerLocked = false;
    renderHud();
  }

  function onAnswerClick(event) {
    const btn = event.target.closest('.answer');
    if (!btn || btn.disabled) return;
    submitAnswer(Number(btn.dataset.index));
  }

  /**
   * Antwort abgeben. Doppelte Antworten werden zweifach verhindert:
   * 1. answerLocked sperrt die Oberfläche sofort,
   * 2. Logic.applyAnswer lehnt bereits beantwortete Fragen ab.
   */
  function submitAnswer(displayIndex) {
    if (answerLocked || evolutionOpen || !state) return;
    answerLocked = true;

    const result = Logic.applyAnswer(state, shownQuestionId, displayIndex, byId);
    if (!result.accepted) return; // z. B. 'duplicate' – nichts passiert

    state = result.state;
    storage.save(state); // sofort speichern → Punktestand übersteht Neuladen

    // Buttons sperren und einfärben
    Array.prototype.forEach.call(el.answers.children, function (b, i) {
      b.disabled = true;
      if (i === result.correctDisplayIndex) b.classList.add('is-correct');
      else if (i === displayIndex) b.classList.add('is-wrong');
      else b.classList.add('is-dimmed');
    });

    // Feedback & Erklärung
    const q = byId[shownQuestionId];
    el.feedback.classList.toggle('good', result.correct);
    el.feedback.classList.toggle('bad', !result.correct);
    el.feedbackTitle.textContent = result.correct ? '✔ Richtig! +1 Punkt' : '✘ Leider falsch! −1 Punkt';
    el.feedbackText.textContent = q.explanation;
    el.btnNext.textContent = state.status === 'playing' ? 'Nächste Frage ➜' : 'Zum Ergebnis ➜';
    el.feedback.hidden = false;

    // Soundeffekt
    if (result.correct) Sound.correct(); else Sound.wrong();

    // Punkte-Animation
    el.scorePop.textContent = result.correct ? '+1' : '−1';
    el.scorePop.className = 'score-pop ' + (result.correct ? 'plus' : 'minus');
    restartAnimation(el.scorePop, 'show');
    restartAnimation(el.hudScore, 'bump');
    el.character.classList.remove('idle', 'happy', 'sad');
    restartAnimation(el.character, result.correct ? 'happy' : 'sad');
    setTimeout(function () {
      el.character.classList.remove('happy', 'sad');
      el.character.classList.add('idle');
    }, 800);

    renderHud();

    if (result.levelChanged) {
      setTimeout(function () { playEvolution(result.oldLevel, result.newLevel); }, 650);
    } else {
      el.btnNext.focus({ preventScroll: true });
      scrollFeedbackIntoView();
    }
  }

  function scrollFeedbackIntoView() {
    if (window.innerWidth <= 860) {
      el.feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function goNext() {
    if (!state || evolutionOpen) return;
    if (state.status !== 'playing') { showResult(); return; }
    if (state.answered[shownQuestionId] === undefined) return; // aktuelle Frage noch offen
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     Entwicklungsanimation
     ========================================================= */
  function playEvolution(oldLevel, newLevel) {
    const up = newLevel > oldLevel;
    const oldInfo = Logic.getLevelInfo(oldLevel);
    const newInfo = Logic.getLevelInfo(newLevel);

    evolutionOpen = true;
    el.evo.classList.remove('up', 'down');
    el.evo.classList.add(up ? 'up' : 'down');
    el.evoTitle.textContent = up ? 'Level Up!' : 'Level Down!';
    el.evoOld.innerHTML = Characters.svg(oldInfo.key);
    el.evoNew.innerHTML = Characters.svg(newInfo.key);
    el.evoName.textContent = (up ? '⬆ ' : '⬇ ') + newInfo.name;
    el.evoName.style.color = newInfo.color;
    el.evoDesc.textContent = newInfo.desc;
    el.evo.hidden = false;

    // Animationen neu starten, falls das Overlay schon einmal offen war
    [el.evoOld, el.evoNew, el.evoName, el.evoDesc, el.evoClose, el.evo.querySelector('.evo-flash'), el.evo.querySelector('.evo-box')]
      .forEach(function (node) { node.style.animation = 'none'; void node.offsetWidth; node.style.animation = ''; });

    if (up) launchConfetti();
    renderCharacter();
    setTimeout(function () { el.evoClose.focus({ preventScroll: true }); }, 50);
  }

  function closeEvolution() {
    if (!evolutionOpen) return;
    evolutionOpen = false;
    el.evo.hidden = true;
    el.confetti.innerHTML = '';
    el.btnNext.focus({ preventScroll: true });
    scrollFeedbackIntoView();
  }

  function launchConfetti() {
    const colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#8b5cf6', '#ff9f1c'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement('i');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (1.8 + Math.random() * 1.8) + 's';
      piece.style.animationDelay = (0.9 + Math.random() * 0.8) + 's';
      piece.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      frag.appendChild(piece);
    }
    el.confetti.innerHTML = '';
    el.confetti.appendChild(frag);
  }

  /* =========================================================
     Ergebnis
     ========================================================= */
  function showResult() {
    const s = Logic.summarize(state);
    const info = Logic.getLevelInfo(s.level);

    let title, subtitle;
    if (s.status === 'lost') {
      title = 'Spiel verloren!';
      subtitle = 'Du bist auf ' + formatScore(Logic.LOSE_SCORE) + ' Punkte gefallen. Tommy braucht jetzt eine zweite Chance – und du auch! Probier es gleich nochmal.';
    } else if (s.level === Logic.MAX_LEVEL) {
      title = 'Fantastisch!';
      subtitle = 'Du hast die höchste Stufe erreicht: Pädagogik-Lehrerin! Tommy kann sich glücklich schätzen.';
    } else if (s.level >= 1) {
      title = 'Gut gemacht!';
      subtitle = 'Du bist als ' + info.name + ' ins Ziel gekommen. Mit etwas Übung schaffst du die nächste Stufe!';
    } else {
      title = 'Geschafft!';
      subtitle = 'Du hast alle Fragen beantwortet. Lies dir die Erklärungen noch einmal durch – da steckt viel drin!';
    }

    el.resultTitle.textContent = title;
    el.resultTitle.classList.toggle('lost', s.status === 'lost');
    el.resultSubtitle.textContent = subtitle;
    el.resultCharacter.innerHTML = Characters.svg(info.key);
    el.resultScore.textContent = formatScore(s.score);
    el.resultLevel.textContent = 'Level ' + (s.level < 0 ? '−' + Math.abs(s.level) : s.level) + ' · ' + info.name;
    el.screens.result.style.setProperty('--level-color', info.color);
    el.resultCorrect.textContent = s.correct;
    el.resultWrong.textContent = s.wrong;
    el.resultAnswered.textContent = s.answered + '/' + s.total;

    el.categoryList.innerHTML = '';
    s.categories.forEach(function (c, i) {
      const row = document.createElement('div');
      row.className = 'cat-row';
      row.style.animationDelay = (i * 0.08) + 's';
      row.innerHTML =
        '<span class="cat-name"></span>' +
        '<div class="cat-bar" title="grün = richtig, rot = falsch"><div class="ok" style="width:0"></div><div class="no" style="width:0"></div></div>' +
        '<span class="cat-value"></span>';
      row.querySelector('.cat-name').textContent = c.icon + ' ' + c.label;
      row.querySelector('.cat-value').textContent = c.correct + '/' + c.total + ' richtig';
      el.categoryList.appendChild(row);
      // Balken nach dem Einblenden wachsen lassen
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          row.querySelector('.ok').style.width = (c.correct / c.total * 100) + '%';
          row.querySelector('.no').style.width = (c.wrong / c.total * 100) + '%';
        });
      });
    });

    el.resultTip.textContent = buildTip(s);
    showScreen('result');
  }

  function buildTip(summary) {
    const answeredCats = summary.categories.filter(function (c) { return c.correct + c.wrong > 0; });
    if (!answeredCats.length) return '';
    const sorted = answeredCats.slice().sort(function (a, b) { return a.percent - b.percent; });
    const weakest = sorted[0];
    const strongest = sorted[sorted.length - 1];
    if (weakest.percent === 100) return '💡 Alle Kategorien perfekt gelöst – Wahnsinn!';
    return '💡 Deine Stärke: ' + strongest.icon + ' ' + strongest.label + ' (' + strongest.percent + ' %). ' +
      'Hier kannst du noch wachsen: ' + weakest.icon + ' ' + weakest.label + ' (' + weakest.percent + ' %).';
  }

  function restart() {
    storage.clear();
    startNewGame();
  }

  function goToMenu() {
    el.btnStart.textContent = 'Spiel starten';
    el.btnStart.classList.remove('btn-warn');
    refreshStartMenu();
    showScreen('start');
  }

  /* =========================================================
     Ereignisse
     ========================================================= */
  function bindEvents() {
    // Gibt es einen Spielstand, muss ein Neustart mit einem zweiten Klick bestätigt werden
    // (eigener Dialog statt window.confirm, das in manchen Umgebungen blockiert ist).
    let confirmPending = false;
    el.btnStart.addEventListener('click', function () {
      const saved = Logic.restoreState(storage.loadRaw(), QUESTIONS);
      if (saved && saved.status === 'playing' && saved.index > 0 && !confirmPending) {
        confirmPending = true;
        el.btnStart.textContent = 'Spielstand verwerfen & neu starten?';
        el.btnStart.classList.add('btn-warn');
        return;
      }
      confirmPending = false;
      el.btnStart.textContent = 'Spiel starten';
      el.btnStart.classList.remove('btn-warn');
      storage.clear();
      startNewGame();
    });
    el.btnContinue.addEventListener('click', continueGame);
    el.btnMenu.addEventListener('click', goToMenu);
    el.btnSound.addEventListener('click', function () {
      Sound.setMuted(!Sound.isMuted());
      renderSoundButton();
    });
    el.answers.addEventListener('click', onAnswerClick);
    el.btnNext.addEventListener('click', goNext);
    el.btnRestart.addEventListener('click', restart);
    el.evoClose.addEventListener('click', closeEvolution);

    // Tastatur: 1/2/3 bzw. A/B/C zum Antworten, Escape schließt die Animation
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (evolutionOpen) {
        if (e.key === 'Escape') closeEvolution();
        return;
      }
      if (e.key.toLowerCase() === 'm') { el.btnSound.click(); return; }
      if (!el.screens.quiz.classList.contains('is-active') || answerLocked) return;
      const map = { '1': 0, '2': 1, '3': 2, 'a': 0, 'b': 1, 'c': 2 };
      const idx = map[e.key.toLowerCase()];
      if (idx !== undefined) submitAnswer(idx);
    });
  }

  function renderSoundButton() {
    const on = !Sound.isMuted();
    el.btnSound.textContent = on ? '🔊' : '🔇';
    el.btnSound.setAttribute('aria-pressed', String(on));
    el.btnSound.title = on ? 'Ton ausschalten' : 'Ton einschalten';
  }

  function init() {
    renderSoundButton();
    buildEvoStrip();
    bindEvents();
    refreshStartMenu();
  }

  init();
})();
