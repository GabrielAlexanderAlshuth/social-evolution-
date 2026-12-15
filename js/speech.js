/**
 * Social Evolution – Vorlesen (Sprachausgabe)
 * --------------------------------------------
 * Nutzt die im Browser eingebaute Web Speech API (speechSynthesis).
 * Standardmäßig AUS – kann im Startmenü eingeschaltet werden.
 * Die Einstellung wird im localStorage gemerkt.
 *
 *   SocialSpeech.supported       true, wenn der Browser vorlesen kann
 *   SocialSpeech.isEnabled()     / setEnabled(true|false)
 *   SocialSpeech.speak(texte)    liest einen Text oder eine Liste von Texten vor
 *   SocialSpeech.stop()          bricht das Vorlesen ab
 */
(function (root) {
  'use strict';

  const KEY = 'socialEvolution.speech';
  const synth = root.speechSynthesis;
  const supported = !!(synth && root.SpeechSynthesisUtterance);
  let enabled = supported && read();
  let voice = null;

  function read() {
    try { return root.localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }

  /** Sucht eine deutsche Stimme (falls vorhanden). */
  function pickVoice() {
    if (!supported) return null;
    const voices = synth.getVoices() || [];
    return voices.find(function (v) { return /^de(-|_)DE/i.test(v.lang); }) ||
      voices.find(function (v) { return /^de/i.test(v.lang); }) || null;
  }

  if (supported) {
    voice = pickVoice();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', function () { voice = pickVoice(); });
    }
  }

  function stop() {
    if (supported) { try { synth.cancel(); } catch (e) { /* egal */ } }
  }

  /** Liest Texte nacheinander vor. Laufendes Vorlesen wird vorher abgebrochen. */
  function speak(texts) {
    if (!supported || !enabled) return;
    stop();
    [].concat(texts).filter(Boolean).forEach(function (text) {
      const u = new root.SpeechSynthesisUtterance(String(text));
      u.lang = 'de-DE';
      u.rate = 0.9;   // etwas langsamer als normal – besser verständlich
      u.pitch = 1;
      if (voice) u.voice = voice;
      synth.speak(u);
    });
  }

  function setEnabled(value) {
    enabled = supported && !!value;
    try { root.localStorage.setItem(KEY, enabled ? '1' : '0'); } catch (e) { /* egal */ }
    if (!enabled) stop();
  }

  function isEnabled() { return enabled; }

  root.SocialSpeech = { supported: supported, speak: speak, stop: stop, setEnabled: setEnabled, isEnabled: isEnabled };
})(typeof globalThis !== 'undefined' ? globalThis : this);
