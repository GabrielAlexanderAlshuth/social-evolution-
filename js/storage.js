/**
 * Social Evolution – Speichern & Laden
 * -------------------------------------
 * Speichert den Spielstand nach JEDER Antwort im localStorage.
 * Ist localStorage nicht verfügbar (z. B. privater Modus mancher
 * Browser), wird automatisch auf sessionStorage bzw. einen
 * Arbeitsspeicher-Ersatz ausgewichen – das Spiel läuft immer weiter.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SocialStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const KEY = 'socialEvolution.save.v1';

  function createMemoryStore() {
    const data = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; }
    };
  }

  function isUsable(store) {
    try {
      const test = '__se_test__';
      store.setItem(test, test);
      store.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }

  function pickStore() {
    const g = typeof globalThis !== 'undefined' ? globalThis : {};
    try { if (g.localStorage && isUsable(g.localStorage)) return g.localStorage; } catch (e) { /* blockiert */ }
    try { if (g.sessionStorage && isUsable(g.sessionStorage)) return g.sessionStorage; } catch (e) { /* blockiert */ }
    return createMemoryStore();
  }

  /**
   * @param store optional: eigener Speicher (für Tests)
   */
  function createStorage(store) {
    const backend = store || pickStore();
    return {
      save: function (state) {
        try {
          backend.setItem(KEY, JSON.stringify(state));
          return true;
        } catch (e) {
          return false;
        }
      },
      /** Liefert die rohen Daten oder null. Prüfen mit SocialLogic.restoreState! */
      loadRaw: function () {
        try {
          const text = backend.getItem(KEY);
          return text ? JSON.parse(text) : null;
        } catch (e) {
          return null;
        }
      },
      clear: function () {
        try { backend.removeItem(KEY); } catch (e) { /* ignorieren */ }
      }
    };
  }

  return { KEY: KEY, createStorage: createStorage, createMemoryStore: createMemoryStore };
});
