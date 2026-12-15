/**
 * Social Evolution – Fragenkatalog (Lader)
 * -----------------------------------------
 * Die Fragen liegen in js/questions/<kategorie>.js – 30 Fragen pro Kategorie,
 * also 150 insgesamt. Jedes Spiel zieht davon 50 (10 pro Kategorie), siehe logic.js.
 *
 * Aufbau einer Frage:
 *   id          eindeutige Kennung (z. B. "emp-01")
 *   difficulty  1 = leicht, 2 = mittel, 3 = schwer
 *   question    die Situation (aus Sicht eines Erziehungsberechtigten)
 *   answers     genau drei Antworttexte
 *   correct     Index (0–2) der richtigen Antwort – oder ein Array mit ZWEI
 *               Indizes, wenn zwei Antworten richtig sind (z. B. [0, 2])
 *   penalties   optional: besonders schlimme Antworten kosten mehr Punkte,
 *               z. B. { 2: 4 } → Antwort 2 gibt −4 statt −1
 *   explanation Erklärung, die nach der Antwort erscheint
 *
 * Die Kategorie (category) wird hier automatisch ergänzt.
 * Die Reihenfolge der Antworten wird im Spiel zufällig gemischt.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    const sets = ['empathie', 'kommunikation', 'team', 'konflikt', 'ruecksicht'].map(function (name) {
      return require('./questions/' + name + '.js');
    });
    module.exports = factory(sets);
  } else {
    root.SOCIAL_QUESTIONS = factory(root.SOCIAL_QUESTION_SETS || []);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (sets) {
  'use strict';
  const all = [];
  sets.forEach(function (set) {
    set.questions.forEach(function (q) {
      const copy = Object.assign({ category: set.category }, q);
      copy.category = set.category;
      all.push(copy);
    });
  });
  return all;
});
