# Social Evolution 🧬

Ein Comic-Quiz über soziale Kompetenzen. Du bist Mama oder Papa von **Tommy** und entscheidest, wie du in Alltagssituationen reagierst. Richtige Antworten lassen deinen Charakter wachsen – vom Teufelchen bis zur Pädagogik-Lehrerin.

**Online spielen:** https://gabrielalexanderalshuth.github.io/social-evolution-/

## Starten

**Variante 1 (am einfachsten):** Doppelklick auf `index.html`. Das Spiel läuft direkt im Browser, ohne Installation und ohne Internet.

**Variante 2 (lokaler Server, z. B. zum Testen auf dem Handy im selben WLAN):**
```bash
cd social-evolution
python3 -m http.server 8000
# dann im Browser: http://localhost:8000  (Handy: http://<IP-deines-PCs>:8000)
```

**Tests:** `node tests/logic.test.js` ausführen oder `tests/index.html` im Browser öffnen.

**Spieldauer:** etwa 30 Minuten (20–40 Minuten, je nach Lesetempo).

## Regeln

- **150 Fragen** im Pool (30 pro Kategorie). Jedes Spiel zieht **50**, also 10 pro Kategorie, und immer andere.
- Die Fragen werden **schwerer**: zuerst 17 leichte (★☆☆), dann 17 mittlere (★★☆), dann 16 schwere (★★★).
- **+1** für eine richtige Antwort, **−1** für eine falsche.
- **Sehr schlechte Reaktionen** (z. B. Schlagen oder Bloßstellen) kosten **3 bis 5 Punkte**.
- Bei manchen Fragen sind **zwei Antworten richtig**. Du wählst eine, und beide zählen.
- **Serie 🔥:** Die Flamme zählt richtige Antworten in Folge. Bei 5, 10, 15 … in Folge gibt es **+1 Bonus**. Eine falsche Antwort löscht die Flamme.
- Bei **−15 Punkten** oder weniger ist das Spiel verloren.
- Am Ende gibt es eine Auswertung nach Kategorien und **„Dein Rückblick“** mit persönlichen Bemerkungen.
- **Vorlesen** (optional): Im Startmenü „🔈 Fragen vorlesen“ einschalten. Dann werden Frage, Antworten und Erklärung vorgelesen.

## Levelgrenzen

| Punkte | Level | Figur |
|---|---|---|
| ab 40 | 4 | Pädagogik-Lehrerin |
| 30 bis 39 | 3 | Erwachsener |
| 20 bis 29 | 2 | Jugendlicher |
| 10 bis 19 | 1 | Kind |
| −4 bis 9 | 0 | Baby (Start) |
| −5 bis −9 | −1 | Höhlenmensch |
| −10 bis −14 | −2 | Teufelchen |
| −15 und weniger | – | Spiel verloren |

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau aller Bildschirme (Start, Quiz, Animation, Ergebnis) |
| `css/style.css` | Comic-Design, Animationen, Anpassung an Handy/Tablet |
| `js/questions/*.js` | **Die Fragen**, eine Datei pro Kategorie (je 30) |
| `js/questions.js` | Fügt die Kategorie-Dateien zu einem Fragenkatalog zusammen |
| `js/logic.js` | Spielregeln: Fragenauswahl, Punkte, Abzüge, Serie, Level, Rückblick (ohne Oberfläche, testbar) |
| `js/storage.js` | Speichert den Spielstand nach jeder Antwort |
| `js/characters.js` | Die 7 Comic-Figuren als SVG-Zeichnungen |
| `js/sound.js` | Soundeffekte (im Browser erzeugt, keine Audiodateien) |
| `js/speech.js` | Vorlesen mit der Sprachausgabe des Browsers |
| `js/game.js` | Steuerung: verbindet alles mit der Oberfläche |
| `tests/` | 35 automatische Tests |

## Anpassen

- **Frage ändern/hinzufügen:** in `js/questions/<kategorie>.js` einen Eintrag kopieren und anpassen.
  - `difficulty`: 1, 2 oder 3.
  - `correct`: die Position der richtigen Antwort (0, 1 oder 2). Bei zwei richtigen Antworten schreibst du z. B. `[0, 2]`.
  - `penalties`: optional, z. B. `{ 2: 4 }`. Dann kostet Antwort 2 vier Punkte.
  - Die Antworten werden im Spiel automatisch gemischt.
  - Die Tests erwarten 10 Fragen pro Kategorie und Schwierigkeit. Wenn du mehr hinzufügst, passe den Test in `tests/logic.test.js` an.
- **Punkte, Bonus, Spielende:** `POINTS_CORRECT`, `POINTS_WRONG`, `STREAK_STEP`, `STREAK_BONUS` und `LOSE_SCORE` in `js/logic.js`.
- **Levelgrenzen:** `getLevel()`, `NEXT_LEVEL_SCORE` und `LEVELS` (`min`, `range`) in `js/logic.js`. Die Punkteleiste passt sich automatisch an.
- **Farben:** Variablen ganz oben in `css/style.css` (`--primary`, `--accent` …).
- **Kategorien:** `CATEGORIES` in `js/logic.js` (mit Tipp für den Rückblick), Farben in `CATEGORY_COLORS` in `js/game.js`.
- **Figuren:** Funktionen `devil()`, `baby()` … in `js/characters.js`.

Nach jeder Änderung `node tests/logic.test.js` ausführen.

## Bedienung

- Zum Antworten klicken oder tippen, oder die Tasten **1/2/3** bzw. **A/B/C** drücken.
- **M** schaltet die Soundeffekte ein und aus. **V** liest noch einmal vor, wenn Vorlesen an ist.
- **☰** führt zurück zum Menü. Der Spielstand bleibt gespeichert und kann über „Fortsetzen“ weitergespielt werden, auch nach dem Neuladen der Seite.

## Zusatzprojekt: AVO – Die Gewürzfabrik (Website-Entwurf)

Im Ordner `avo/` liegt ein moderner One-Page-Website-Entwurf für die Gewürzfabrik AVO
(`avo/index.html` im Browser öffnen). Enthalten: Hero, Sortiment mit Filter, Gewürz-Entdecker,
Lösungen, Herstellungsprozess, Qualität, Karriere und Kontaktformular (Demo, versendet nichts).
Alle Texte, Zahlen, Stellen und Kontaktdaten sind Platzhalter und müssen vor einer Veröffentlichung
durch echte Angaben ersetzt werden.
