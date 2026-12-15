/**
 * Social Evolution – Soundeffekte
 * --------------------------------
 * Alle Töne werden mit der Web Audio API im Browser erzeugt (Synthesizer).
 * Keine Audiodateien nötig, funktioniert offline.
 *
 *   SocialSound.correct()   fröhliche, aufsteigende Melodie
 *   SocialSound.wrong()     tiefes, absteigendes „Wah-wah“
 *   SocialSound.severe()    dumpfer Gong bei einer sehr schlechten Reaktion
 *   SocialSound.bonus()     Glitzern beim Serien-Bonus
 *   SocialSound.levelUp()   kleine Fanfare beim Aufstieg
 *   SocialSound.levelDown() absteigende Tonleiter beim Abstieg
 *   SocialSound.warning()   Warnpiepen kurz vor −15
 *   SocialSound.lost()      trauriges Ende
 *   SocialSound.finished()  Siegesmelodie am Spielende
 *   SocialSound.start()     kurzer Startjingle
 *   SocialSound.click()     leises Klicken (z. B. „Weiter“)
 *   SocialSound.setMuted(true/false), SocialSound.isMuted()
 *
 * Browser erlauben Ton erst nach einer Nutzeraktion (Klick/Taste).
 * Da Sounds nur nach dem Antworten abgespielt werden, ist das immer erfüllt.
 */
(function (root) {
  'use strict';

  const MUTE_KEY = 'socialEvolution.muted';
  const VOLUME = 0.35; // Gesamtlautstärke (0 bis 1)

  let ctx = null;
  let master = null;
  let muted = readMuted();

  function readMuted() {
    try { return root.localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { return false; }
  }

  /** Erstellt den Audio-Kontext beim ersten Gebrauch. Gibt null zurück, falls nicht verfügbar. */
  function getContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      return ctx;
    }
    const AudioCtx = root.AudioContext || root.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = VOLUME;
      master.connect(ctx.destination);
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  /**
   * Spielt einen einzelnen Ton.
   * @param freq   Startfrequenz in Hz
   * @param start  Startzeit in Sekunden (relativ zu jetzt)
   * @param dur    Dauer in Sekunden
   * @param opts   { type, toFreq, gain, filter }
   */
  function tone(freq, start, dur, opts) {
    const o = opts || {};
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = o.type || 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    if (o.toFreq) osc.frequency.exponentialRampToValueAtTime(o.toFreq, t0 + dur);

    // Hüllkurve: schnell an, weich aus (vermeidet Knackgeräusche)
    const peak = o.gain || 0.6;
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    let node = osc;
    if (o.filter) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = o.filter;
      osc.connect(lp);
      node = lp;
    }
    node.connect(amp);
    amp.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  /** Richtige Antwort: helles Arpeggio C–E–G–C mit Glitzer-Ton. */
  function correct() {
    if (muted || !getContext()) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (f, i) {
      tone(f, i * 0.075, 0.22, { type: 'triangle', gain: 0.55 });
      tone(f * 2, i * 0.075, 0.12, { type: 'sine', gain: 0.12 });
    });
    tone(2093, 0.32, 0.35, { type: 'sine', gain: 0.18 });
  }

  /** Falsche Antwort: zwei absteigende, gedämpfte „Wah“-Töne. */
  function wrong() {
    if (muted || !getContext()) return;
    tone(311, 0, 0.22, { type: 'sawtooth', toFreq: 277, gain: 0.4, filter: 900 });
    tone(262, 0.24, 0.42, { type: 'sawtooth', toFreq: 196, gain: 0.4, filter: 700 });
  }

  /** Sehr schlechte Reaktion: tiefer, dumpfer Gong plus Brummen. */
  function severe() {
    if (muted || !getContext()) return;
    tone(98, 0, 0.9, { type: 'sawtooth', toFreq: 55, gain: 0.5, filter: 500 });
    tone(147, 0, 0.6, { type: 'square', toFreq: 82, gain: 0.25, filter: 400 });
    tone(73, 0.05, 1.0, { type: 'sine', gain: 0.6 });
  }

  /** Serien-Bonus: schnelles Glitzern nach oben. */
  function bonus() {
    if (muted || !getContext()) return;
    [1318.5, 1568, 1975.5, 2637].forEach(function (f, i) {
      tone(f, 0.25 + i * 0.05, 0.18, { type: 'sine', gain: 0.25 });
    });
    tone(880, 0.25, 0.35, { type: 'triangle', toFreq: 1760, gain: 0.2 });
  }

  /** Aufstieg: Fanfare G–C–E–G mit langem Schlusston. */
  function levelUp() {
    if (muted || !getContext()) return;
    const notes = [392, 523.25, 659.25, 783.99];
    notes.forEach(function (f, i) {
      tone(f, i * 0.12, 0.16, { type: 'square', gain: 0.22, filter: 2500 });
    });
    tone(1046.5, 0.5, 0.7, { type: 'square', gain: 0.25, filter: 2500 });
    tone(523.25, 0.5, 0.7, { type: 'triangle', gain: 0.35 });
    tone(659.25, 0.5, 0.7, { type: 'triangle', gain: 0.25 });
  }

  /** Abstieg: traurige, absteigende Töne. */
  function levelDown() {
    if (muted || !getContext()) return;
    [523.25, 466.16, 415.3, 349.23].forEach(function (f, i) {
      tone(f, i * 0.18, 0.24, { type: 'triangle', gain: 0.4 });
    });
    tone(262, 0.72, 0.6, { type: 'sawtooth', toFreq: 220, gain: 0.25, filter: 800 });
  }

  /** Warnung: zwei kurze Pieptöne (wenn das Spielende nahe ist). */
  function warning() {
    if (muted || !getContext()) return;
    tone(880, 0.45, 0.1, { type: 'square', gain: 0.15, filter: 3000 });
    tone(880, 0.62, 0.1, { type: 'square', gain: 0.15, filter: 3000 });
  }

  /** Spiel verloren: langsames „Wah-wah-wah-waaah“. */
  function lost() {
    if (muted || !getContext()) return;
    [392, 370, 349.23].forEach(function (f, i) {
      tone(f, i * 0.4, 0.35, { type: 'sawtooth', gain: 0.35, filter: 900 });
    });
    tone(330, 1.2, 1.0, { type: 'sawtooth', toFreq: 300, gain: 0.35, filter: 800 });
  }

  /** Spiel geschafft: fröhliche Siegesmelodie. */
  function finished() {
    if (muted || !getContext()) return;
    const melody = [[523.25, 0], [523.25, 0.15], [523.25, 0.3], [659.25, 0.45], [783.99, 0.75], [659.25, 0.95], [1046.5, 1.15]];
    melody.forEach(function (m, i) {
      tone(m[0], m[1], i === melody.length - 1 ? 0.8 : 0.18, { type: 'square', gain: 0.2, filter: 2800 });
      tone(m[0] / 2, m[1], 0.2, { type: 'triangle', gain: 0.25 });
    });
  }

  /** Spielstart: kurzer, aufsteigender Jingle. */
  function start() {
    if (muted || !getContext()) return;
    tone(392, 0, 0.12, { type: 'triangle', gain: 0.4 });
    tone(587.33, 0.1, 0.12, { type: 'triangle', gain: 0.4 });
    tone(783.99, 0.2, 0.3, { type: 'triangle', gain: 0.45 });
  }

  /** Leises Klicken für Knöpfe. */
  function click() {
    if (muted || !getContext()) return;
    tone(1200, 0, 0.05, { type: 'square', toFreq: 800, gain: 0.12, filter: 4000 });
  }

  function setMuted(value) {
    muted = !!value;
    try { root.localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* egal */ }
  }

  function isMuted() { return muted; }

  root.SocialSound = {
    correct: correct, wrong: wrong, severe: severe, bonus: bonus,
    levelUp: levelUp, levelDown: levelDown, warning: warning,
    lost: lost, finished: finished, start: start, click: click,
    setMuted: setMuted, isMuted: isMuted
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
