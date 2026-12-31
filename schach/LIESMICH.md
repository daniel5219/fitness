# Schach 1500

Private Lernapp. Hauptmodus: sofort gegen Stockfish spielen, der Trainer bewertet jeden Zug, nachdem er gespielt ist, und nennt den besseren mit Grund (auf Wunsch auch vorher, `S.vorab`). Der Bot wechselt die Eröffnung (`botStart` in `app.js`). Außerdem: Eröffnungen verstehen (jeder Zug mit Grund, typischen Fehlern und Antworten auf andere Gegnerzüge) und Partien mit Trainer (jeder Zug wird bewertet und erklärt). Dazu Taktik, Endspiele und Analyse.
Läuft ohne Build-Schritt: Ordner auf einen Webserver legen und `index.html` öffnen.

- `eroeffnungen.js`: alle Kurse als Text. Format steht in der ersten Zeile, neue Varianten einfach ergänzen.
- `lernen.js`: Lektion, Üben, Partie mit Trainer, Frage an den Trainer. `erklaer.js`: macht aus Stellung und Stockfish-Zahlen deutsche Sätze.
- `wissen.js`: handgeschriebene Erklärungen zu den Hauptvarianten. Format steht oben in der Datei.
- `lektionen.json`: je Eröffnungsstellung gute Züge und typische Fehler, von Stockfish berechnet. Nach Änderungen an `eroeffnungen.js` neu erzeugen: im Ordner `werkzeug` (braucht `npm install stockfish`) `mkdir lk`, `node lek.mjs 0 4` bis `node lek.mjs 3 4`, dann `node zus.mjs`. `wiss2.mjs` prüft die Texte in `wissen.js`.
- `aufgaben.json`: Taktikaufgaben (`f` Stellung vor dem Gegnerzug, `m` Züge, `t` Motive, `r` geschätzte Schwierigkeit). Mit Stockfish erzeugt.
- `inhalt.js`: Motive, Endspiele, Etappen. `motor.js`: Gegnerstufen.
- Nach Änderungen in `sw.js` die Version (`schach-v6`) erhöhen.

Fremde Teile: Stockfish.js 19 (GPLv3, siehe `LIZENZ-stockfish.txt`, Quelltext: github.com/nmrugg/stockfish.js), chess.js (BSD-2), Figuren von Colin M. L. Burnett (GPLv2+).
