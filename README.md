# Social Evolution 🧬

Ein Comic-Quiz über soziale Kompetenzen. Du bist Mama oder Papa von **Tommy** und entscheidest, wie du in Alltagssituationen reagierst. Richtige Antworten lassen deinen Charakter wachsen – vom Teufelchen bis zur Pädagogik-Lehrerin.

## Starten

**Variante 1 (am einfachsten):** Doppelklick auf `index.html`. Das Spiel läuft direkt im Browser, ohne Installation und ohne Internet.

**Variante 2 (lokaler Server, z. B. zum Testen auf dem Handy im selben WLAN):**
```bash
cd social-evolution
python3 -m http.server 8000
# dann im Browser: http://localhost:8000  (Handy: http://<IP-deines-PCs>:8000)
```

**Tests:** `node tests/logic.test.js` ausführen oder `tests/index.html` im Browser öffnen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau aller Bildschirme (Start, Quiz, Animation, Ergebnis) |
| `css/style.css` | Comic-Design, Animationen, Anpassung an Handy/Tablet |
| `js/questions.js` | **Alle 50 Fragen** mit Antworten und Erklärungen |
| `js/logic.js` | Spielregeln: Punkte, Levelgrenzen, Spielende (ohne Oberfläche, testbar) |
| `js/storage.js` | Speichert den Spielstand nach jeder Antwort |
| `js/characters.js` | Die 7 Comic-Figuren als SVG-Zeichnungen |
| `js/game.js` | Steuerung: verbindet Logik, Figuren und Oberfläche |
| `tests/` | 22 automatische Tests |

## Regeln & Levelgrenzen

| Punkte | Level | Figur |
|---|---|---|
| ab 20 | 4 | Pädagogik-Lehrerin |
| 15 bis 19 | 3 | Erwachsener |
| 10 bis 14 | 2 | Jugendlicher |
| 5 bis 9 | 1 | Kind |
| −4 bis 4 | 0 | Baby (Start) |
| −5 bis −9 | −1 | Höhlenmensch |
| −10 bis −14 | −2 | Teufelchen |
| −15 | – | Spiel verloren |

## Anpassen

- **Frage ändern/hinzufügen:** in `js/questions.js` einen Eintrag kopieren und anpassen. `correct` ist die Position der richtigen Antwort (0, 1 oder 2). Die Antworten werden im Spiel automatisch gemischt. Pro Kategorie müssen es 10 Fragen sein, sonst schlägt der Test fehl. Wenn du das ändern willst, passe den Test in `tests/logic.test.js` an.
- **Punkte pro Antwort:** `POINTS_CORRECT` / `POINTS_WRONG` in `js/logic.js`.
- **Levelgrenzen:** Funktion `getLevel()` und `NEXT_LEVEL_SCORE` in `js/logic.js`, Spielende über `LOSE_SCORE`.
- **Levelnamen & Texte:** Objekt `LEVELS` in `js/logic.js`.
- **Farben:** Variablen ganz oben in `css/style.css` (`--primary`, `--accent` …).
- **Kategorien:** `CATEGORIES` in `js/logic.js` (und Farben in `CATEGORY_COLORS` in `js/game.js`).
- **Figuren:** Funktionen `devil()`, `baby()` … in `js/characters.js`. Farben wie `skin` oder `hair` stehen jeweils oben in der Funktion.

Nach jeder Änderung `node tests/logic.test.js` ausführen.

## Bedienung

- Klicken/Tippen oder Tasten **1/2/3** bzw. **A/B/C** zum Antworten
- **☰** führt zurück zum Menü. Der Spielstand bleibt gespeichert und kann über „Fortsetzen“ weitergespielt werden, auch nach dem Neuladen der Seite.
