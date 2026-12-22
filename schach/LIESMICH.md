# Schach 1500

Private Lernapp: Eröffnungen, Taktik, Endspiele, Partien gegen den Computer und Analyse.
Läuft ohne Build-Schritt: Ordner auf einen Webserver legen und `index.html` öffnen.

- `eroeffnungen.js`: alle Kurse als Text. Format steht in der ersten Zeile, neue Varianten einfach ergänzen.
- `aufgaben.json`: Taktikaufgaben (`f` Stellung vor dem Gegnerzug, `m` Züge, `t` Motive, `r` geschätzte Schwierigkeit). Mit Stockfish erzeugt.
- `inhalt.js`: Motive, Endspiele, Etappen. `motor.js`: Gegnerstufen.
- Nach Änderungen in `sw.js` die Version (`schach-v1`) erhöhen.

Fremde Teile: Stockfish.js 19 (GPLv3, siehe `LIZENZ-stockfish.txt`, Quelltext: github.com/nmrugg/stockfish.js), chess.js (BSD-2), Figuren von Colin M. L. Burnett (GPLv2+).
