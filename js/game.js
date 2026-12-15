/**
 * Social Evolution – Spielsteuerung (UI)
 * ---------------------------------------
 * Verbindet Spiellogik (logic.js), Speicher (storage.js), Figuren
 * (characters.js), Sounds (sound.js), Vorlesen (speech.js) und
 * Fragen (questions.js) mit der Oberfläche.
 */
(function () {
  'use strict';

  const Logic = window.SocialLogic;
  const Characters = window.SocialCharacters;
  const QUESTIONS = window.SOCIAL_QUESTIONS;
  const Sound = window.SocialSound;
  const Speech = window.SocialSpeech;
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
  /** Ab diesem Punktestand (oder darunter) ertönt nach einem Fehler ein Warnsignal. */
  const WARNING_SCORE = Logic.LOSE_SCORE + 4;

  /* ---------- Zustand der Oberfläche ---------- */
  let state = null;           // aktueller Spielstand (aus logic.js)
  let shownQuestionId = null; // Frage, die gerade angezeigt wird
  let answerLocked = false;   // verhindert Doppelklicks / doppelte Antworten
  let evolutionOpen = false;
  let lastSpoken = [];        // was zuletzt vorgelesen wurde (für „Nochmal vorlesen“)
  let toastTimer = null;

  /* ---------- DOM-Helfer ---------- */
  const $ = function (id) { return document.getElementById(id); };
  const el = {
    screens: { start: $('screen-start'), quiz: $('screen-quiz'), result: $('screen-result') },
    btnStart: $('btn-start'), btnContinue: $('btn-continue'), btnMenu: $('btn-menu'), btnSound: $('btn-sound'),
    btnSpeech: $('btn-speech'), speechNote: $('speech-note'), btnRead: $('btn-read'),
    btnNext: $('btn-next'), btnRestart: $('btn-restart'),
    evoStrip: $('evo-strip'),
    hudQuestion: $('hud-question'), hudTotal: $('hud-total'), hudCorrect: $('hud-correct'), hudScore: $('hud-score'),
    progress: $('progress'), progressFill: $('progress-fill'),
    streak: $('streak'), streakNum: $('streak-num'), bonusToast: $('bonus-toast'),
    levelBadge: $('level-badge'), levelName: $('level-name'), character: $('character'), scorePop: $('score-pop'),
    meterTrack: $('meter-track'), meterMarker: $('meter-marker'), meterLabels: $('meter-labels'), nextHint: $('next-hint'),
    categoryTag: $('category-tag'), difficulty: $('difficulty'), questionText: $('question-text'), answers: $('answers'),
    feedback: $('feedback'), feedbackTitle: $('feedback-title'), feedbackExtra: $('feedback-extra'), feedbackText: $('feedback-text'),
    evo: $('evo-overlay'), evoTitle: $('evo-title'), evoOld: $('evo-old'), evoNew: $('evo-new'),
    evoName: $('evo-name'), evoDesc: $('evo-desc'), evoClose: $('evo-close'), confetti: $('confetti'),
    resultTitle: $('result-title'), resultSubtitle: $('result-subtitle'), resultCharacter: $('result-character'),
    resultScore: $('result-score'), resultLevel: $('result-level'), resultCorrect: $('result-correct'),
    resultWrong: $('result-wrong'), resultAnswered: $('result-answered'), resultStreak: $('result-streak'),
    categoryList: $('category-list'), recap: $('recap')
  };

  function categoryLabel(id) {
    const c = Logic.CATEGORIES.find(function (cat) { return cat.id === id; });
    return c ? c.icon + ' ' + c.label : id;
  }

  function formatScore(n) {
    return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0';
  }

  function points(n) {
    const abs = Math.abs(n);
    return abs + ' Punkt' + (abs === 1 ? '' : 'e');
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
     Vorlesen
     ========================================================= */
  function say(texts) {
    lastSpoken = texts;
    Speech.speak(texts);
  }

  function renderSpeechButton() {
    if (!Speech.supported) {
      el.btnSpeech.disabled = true;
      el.speechNote.hidden = false;
      el.btnRead.hidden = true;
      return;
    }
    const on = Speech.isEnabled();
    el.btnSpeech.innerHTML = (on ? '🔊' : '🔈') + ' Fragen vorlesen: <strong>' + (on ? 'an' : 'aus') + '</strong>';
    el.btnSpeech.setAttribute('aria-pressed', String(on));
    el.btnSpeech.classList.toggle('is-on', on);
    el.btnRead.hidden = !on;
  }

  /* =========================================================
     Startmenü
     ========================================================= */
  function buildEvoStrip() {
    const html = [-2, -1, 0, 1, 2, 3, 4].map(function (lvl) {
      const info = Logic.getLevelInfo(lvl);
      return '<div class="mini" title="' + info.name + ' (' + info.range + ')">' + Characters.svg(info.key) +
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
    Sound.start();
    showScreen('quiz');
    renderCharacter(true);
    renderStreak(false);
    renderQuestion();
  }

  function continueGame() {
    const saved = Logic.restoreState(storage.loadRaw(), QUESTIONS);
    if (!saved) { startNewGame(); return; }
    state = saved;
    if (state.status !== 'playing') { showResult(); return; }
    Sound.start();
    showScreen('quiz');
    renderCharacter(true);
    renderStreak(false);
    renderQuestion();
  }

  /* =========================================================
     Punkteleiste: Zonen und Beschriftung aus den Levelgrenzen
     ========================================================= */
  function meterPercent(score) {
    const min = Logic.METER_MIN, max = Logic.METER_MAX;
    const clamped = Math.max(min, Math.min(max, score));
    return (clamped - min) / (max - min) * 100;
  }

  function buildMeter() {
    const stops = [];
    for (let lvl = Logic.MIN_LEVEL; lvl <= Logic.MAX_LEVEL; lvl++) {
      const info = Logic.getLevelInfo(lvl);
      const from = lvl === Logic.MIN_LEVEL ? 0 : meterPercent(info.min);
      const to = lvl === Logic.MAX_LEVEL ? 100 : meterPercent(Logic.getLevelInfo(lvl + 1).min);
      stops.push(info.color + ' ' + from.toFixed(2) + '% ' + to.toFixed(2) + '%');
    }
    el.meterTrack.style.background = 'linear-gradient(90deg, ' + stops.join(', ') + ')';

    el.meterLabels.innerHTML = '';
    [Logic.LOSE_SCORE, -5, 0, 10, 20, 30, 40].forEach(function (value) {
      const span = document.createElement('span');
      span.textContent = value < 0 ? '−' + Math.abs(value) : String(value);
      span.style.left = meterPercent(value) + '%';
      if (value === Logic.LOSE_SCORE) span.className = 'is-first';
      el.meterLabels.appendChild(span);
    });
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

    el.meterMarker.style.left = meterPercent(state.score) + '%';

    const toNext = Logic.pointsToNextLevel(state.score);
    const toLose = state.score - Logic.LOSE_SCORE;
    if (toNext === null) {
      el.nextHint.textContent = '🏆 Höchste Stufe erreicht!';
    } else if (state.score < 0) {
      el.nextHint.textContent = '⚠️ Nur noch ' + points(toLose) + ' bis zum Spielende · ' + toNext + ' bis zum Aufstieg';
    } else {
      el.nextHint.textContent = 'Noch ' + points(toNext) + ' bis zur nächsten Stufe';
    }
    el.nextHint.classList.toggle('danger', state.score <= WARNING_SCORE);
  }

  /** Flamme für die Serie: grau bei 0, wächst mit der Serie. */
  function renderStreak(animate, extinguished) {
    const n = state.streak || 0;
    el.streakNum.textContent = n;
    const tier = n === 0 ? 0 : n < 3 ? 1 : n < 5 ? 2 : n < 10 ? 3 : 4;
    el.streak.dataset.tier = String(tier);
    el.streak.classList.toggle('is-out', n === 0);
    el.streak.setAttribute('aria-label', 'Serie: ' + n + ' richtige in Folge');
    if (animate) restartAnimation(el.streak, 'flare');
    if (extinguished) restartAnimation(el.streak, 'extinguish');
  }

  function showBonusToast(streak) {
    el.bonusToast.textContent = '🔥 ' + streak + 'er-Serie! +1 Bonus';
    el.bonusToast.hidden = false;
    restartAnimation(el.bonusToast, 'show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.bonusToast.hidden = true; }, 2200);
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
    const diff = Logic.DIFFICULTIES[q.difficulty] || Logic.DIFFICULTIES[1];
    el.difficulty.textContent = diff.stars;
    el.difficulty.title = 'Schwierigkeit: ' + diff.label;
    el.difficulty.setAttribute('aria-label', 'Schwierigkeit: ' + diff.label);
    el.difficulty.dataset.level = String(q.difficulty || 1);
    el.questionText.textContent = q.question;

    // Antworten in der (pro Spiel gespeicherten) zufälligen Reihenfolge anzeigen
    el.answers.innerHTML = '';
    const order = state.answerOrders[q.id];
    order.forEach(function (originalIndex, displayIndex) {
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

    say([q.question].concat(order.map(function (orig, i) { return LETTERS[i] + ': ' + q.answers[orig]; })));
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

    const prevStreak = state.streak || 0;
    const result = Logic.applyAnswer(state, shownQuestionId, displayIndex, byId);
    if (!result.accepted) return; // z. B. 'duplicate' – nichts passiert

    state = result.state;
    storage.save(state); // sofort speichern → Punktestand übersteht Neuladen

    // Buttons sperren und einfärben (bei zwei richtigen Antworten werden beide grün)
    Array.prototype.forEach.call(el.answers.children, function (b, i) {
      b.disabled = true;
      if (result.correctDisplayIndices.indexOf(i) !== -1) {
        b.classList.add('is-correct');
        if (i === displayIndex) b.classList.add('is-chosen');
      } else if (i === displayIndex) {
        b.classList.add(result.severe ? 'is-severe' : 'is-wrong');
      } else {
        b.classList.add('is-dimmed');
      }
    });

    // Feedback & Erklärung
    const q = byId[shownQuestionId];
    let title, spokenTitle;
    if (result.correct) {
      title = '✔ Richtig! +1 Punkt';
      spokenTitle = 'Richtig!';
    } else if (result.severe) {
      title = '✘ Sehr schlechte Reaktion! −' + points(result.base);
      spokenTitle = 'Sehr schlechte Reaktion! Minus ' + points(result.base) + '.';
    } else {
      title = '✘ Leider falsch! −1 Punkt';
      spokenTitle = 'Leider falsch.';
    }
    const extras = [];
    if (result.bonus) extras.push('🔥 ' + result.streak + 'er-Serie! +' + points(result.bonus) + ' Bonus');
    if (result.twoCorrect) extras.push('✌️ Hier waren zwei Antworten richtig!');

    el.feedback.classList.toggle('good', result.correct);
    el.feedback.classList.toggle('bad', !result.correct);
    el.feedback.classList.toggle('severe', result.severe);
    el.feedbackTitle.textContent = title;
    el.feedbackExtra.textContent = extras.join('  ·  ');
    el.feedbackExtra.hidden = extras.length === 0;
    el.feedbackText.textContent = q.explanation;
    el.btnNext.textContent = state.status === 'playing' ? 'Nächste Frage ➜' : 'Zum Ergebnis ➜';
    el.feedback.hidden = false;

    // Soundeffekte
    if (result.correct) {
      Sound.correct();
      if (result.bonus) Sound.bonus();
    } else {
      if (result.severe) Sound.severe(); else Sound.wrong();
      if (state.status === 'playing' && state.score <= WARNING_SCORE && !result.levelChanged) Sound.warning();
    }

    // Serie (Flamme) & Bonus
    renderStreak(result.correct, !result.correct && prevStreak > 0);
    if (result.bonus) showBonusToast(result.streak);

    // Punkte-Animation (zeigt den echten Wert, z. B. −4 oder +2)
    el.scorePop.textContent = formatScore(result.delta);
    el.scorePop.className = 'score-pop ' + (result.delta > 0 ? 'plus' : 'minus') + (result.severe ? ' big' : '');
    restartAnimation(el.scorePop, 'show');
    restartAnimation(el.hudScore, 'bump');
    el.character.classList.remove('idle', 'happy', 'sad');
    restartAnimation(el.character, result.correct ? 'happy' : 'sad');
    setTimeout(function () {
      el.character.classList.remove('happy', 'sad');
      el.character.classList.add('idle');
    }, 800);

    renderHud();

    say([spokenTitle].concat(result.twoCorrect ? ['Hier waren zwei Antworten richtig.'] : [],
      result.bonus ? [result.streak + 'er-Serie! Ein Bonuspunkt.'] : [], [q.explanation]));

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
    Speech.stop();
    Sound.click();
    if (state.status !== 'playing') { showResult(); return; }
    if (state.answered[shownQuestionId] === undefined) return; // aktuelle Frage noch offen
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     Entwicklungsanimation (funktioniert auch bei Sprüngen über mehrere Stufen)
     ========================================================= */
  function playEvolution(oldLevel, newLevel) {
    const up = newLevel > oldLevel;
    const steps = Math.abs(newLevel - oldLevel);
    const oldInfo = Logic.getLevelInfo(oldLevel);
    const newInfo = Logic.getLevelInfo(newLevel);

    evolutionOpen = true;
    el.evo.classList.remove('up', 'down');
    el.evo.classList.add(up ? 'up' : 'down');
    el.evoTitle.textContent = (up ? 'Level Up!' : 'Level Down!') + (steps > 1 ? ' ×' + steps : '');
    el.evoOld.innerHTML = Characters.svg(oldInfo.key);
    el.evoNew.innerHTML = Characters.svg(newInfo.key);
    el.evoName.textContent = (up ? '⬆ ' : '⬇ ') + newInfo.name;
    el.evoName.style.color = newInfo.color;
    el.evoDesc.textContent = newInfo.desc;
    el.evo.hidden = false;

    // Animationen neu starten, falls das Overlay schon einmal offen war
    [el.evoOld, el.evoNew, el.evoName, el.evoDesc, el.evoClose, el.evo.querySelector('.evo-flash'), el.evo.querySelector('.evo-box')]
      .forEach(function (node) { node.style.animation = 'none'; void node.offsetWidth; node.style.animation = ''; });

    if (up) { launchConfetti(); Sound.levelUp(); } else { Sound.levelDown(); }
    renderCharacter();
    setTimeout(function () { el.evoClose.focus({ preventScroll: true }); }, 50);
  }

  function closeEvolution() {
    if (!evolutionOpen) return;
    evolutionOpen = false;
    el.evo.hidden = true;
    el.confetti.innerHTML = '';
    Sound.click();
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
    Speech.stop();
    const s = Logic.summarize(state, byId);
    const info = Logic.getLevelInfo(s.level);

    let title, subtitle;
    if (s.status === 'lost') {
      title = 'Spiel verloren!';
      subtitle = 'Du bist auf ' + formatScore(s.score) + ' Punkte gefallen. Tommy braucht jetzt eine zweite Chance – und du auch! Probier es gleich nochmal.';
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
    if (s.status === 'lost') Sound.lost(); else Sound.finished();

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
    el.resultStreak.textContent = s.bestStreak;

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
          row.querySelector('.ok').style.width = (c.total ? c.correct / c.total * 100 : 0) + '%';
          row.querySelector('.no').style.width = (c.total ? c.wrong / c.total * 100 : 0) + '%';
        });
      });
    });

    // „Dein Rückblick“: kurze, persönliche Bemerkungen
    el.recap.innerHTML = '';
    s.recap.forEach(function (text, i) {
      const li = document.createElement('li');
      li.textContent = text;
      li.style.animationDelay = (0.3 + i * 0.12) + 's';
      el.recap.appendChild(li);
    });

    showScreen('result');
  }

  function restart() {
    storage.clear();
    startNewGame();
  }

  function goToMenu() {
    Speech.stop();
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
      Sound.click();
    });
    el.btnSpeech.addEventListener('click', function () {
      Speech.setEnabled(!Speech.isEnabled());
      renderSpeechButton();
      Sound.click();
      if (Speech.isEnabled()) say(['Vorlesen ist eingeschaltet.']);
    });
    el.btnRead.addEventListener('click', function () { Speech.speak(lastSpoken); });
    el.answers.addEventListener('click', onAnswerClick);
    el.btnNext.addEventListener('click', goNext);
    el.btnRestart.addEventListener('click', restart);
    el.evoClose.addEventListener('click', closeEvolution);

    // Tastatur: 1/2/3 bzw. A/B/C zum Antworten, M = Ton, V = vorlesen, Escape schließt die Animation
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (evolutionOpen) {
        if (e.key === 'Escape') closeEvolution();
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'm') { el.btnSound.click(); return; }
      if (!el.screens.quiz.classList.contains('is-active')) return;
      if (key === 'v' && Speech.isEnabled()) { el.btnRead.click(); return; }
      if (answerLocked) return;
      const map = { '1': 0, '2': 1, '3': 2, 'a': 0, 'b': 1, 'c': 2 };
      const idx = map[key];
      if (idx !== undefined) submitAnswer(idx);
    });
  }

  function renderSoundButton() {
    const on = !Sound.isMuted();
    el.btnSound.textContent = on ? '🔊' : '🔇';
    el.btnSound.setAttribute('aria-pressed', String(on));
    el.btnSound.title = on ? 'Soundeffekte ausschalten' : 'Soundeffekte einschalten';
  }

  function init() {
    renderSoundButton();
    renderSpeechButton();
    buildEvoStrip();
    buildMeter();
    bindEvents();
    refreshStartMenu();
  }

  init();
})();
