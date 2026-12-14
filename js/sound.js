/**
 * Social Evolution – Soundeffekte
 * --------------------------------
 * Alle Töne werden mit der Web Audio API im Browser erzeugt (Synthesizer).
 * Keine Audiodateien nötig, funktioniert offline.
 *
 *   SocialSound.correct()   fröhliche, aufsteigende Melodie
 *   SocialSound.wrong()     tiefes, absteigendes „Wah-wah“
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

  function setMuted(value) {
    muted = !!value;
    try { root.localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* egal */ }
  }

  function isMuted() { return muted; }

  root.SocialSound = { correct: correct, wrong: wrong, setMuted: setMuted, isMuted: isMuted };
})(typeof globalThis !== 'undefined' ? globalThis : this);
