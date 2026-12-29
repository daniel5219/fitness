// Eröffnungskurse. # id | Farbe | ECO | Stufe | Name | Beschreibung   + Idee   > Variante: Züge {Erklärung}
export default `# italienisch | w | C50 | 1 | Italienische Partie | Die beste erste Eröffnung für Weiß: schnelle Entwicklung, der Läufer zielt auf f7, der schwächste Punkt der schwarzen Stellung.
+ Läufer auf c4 und Springer auf f3 zielen auf f7.
+ Mit c3 bereitest du d4 vor und baust ein starkes Zentrum.
+ Rochiere früh, erst danach beginnt der Angriff.
> Ruhiges Italienisch (Giuoco Pianissimo): e4 {Besetzt das Zentrum und öffnet Läufer und Dame.} e5 Nf3 {Greift e5 an und entwickelt eine Figur.} Nc6 Bc4 {Der Läufer schaut auf f7. Das ist die Italienische Partie.} Bc5 c3 {Bereitet d4 vor und gibt dem Läufer später das Feld c2.} Nf6 d3 {Schützt e4 solide. Du spielst d4 erst, wenn alles entwickelt ist.} d6 O-O {König in Sicherheit.} O-O Re1 {Stützt e4 und macht f1 für den Springer frei.} a6 Bb3 {Der Läufer weicht Angriffen wie b5 oder Sa5 aus.} Ba7 h3 {Verhindert Lg4 mit lästiger Fesselung.} h6 Nbd2 {Der Springer wandert über f1 nach g3.} Re8 Nf1 {Weiter nach g3, von dort schaut er auf f5.}
> Zentrumsangriff mit d4: e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 {Sofort ins Zentrum. Schwarz muss tauschen.} exd4 cxd4 {Jetzt stehen zwei Bauern nebeneinander.} Bb4+ Bd2 {Sicherste Antwort: Du bietest den Läufertausch an.} Bxd2+ Nbxd2 {Mit dem Springer zurückschlagen, das deckt e4.} d5 exd5 Nxd5 Qb3 {Druck auf d5 und f7 gleichzeitig.} Nce7 O-O O-O Rfe1 {Offene e-Linie besetzen. Dein Isolani auf d4 gibt dir Raum.}
> Zweispringerspiel mit Sg5: e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {Doppelter Angriff auf f7. Schwarz muss sofort reagieren.} d5 exd5 {Öffnet das Zentrum.} Na5 {Der beste Zug von Schwarz.} Bb5+ {Schach, bevor der Läufer geschlagen wird.} c6 dxc6 bxc6 Bd3 {Moderner Rückzug: Der Läufer deckt e4, dorthin kann der Springer zurück.} Nd5 Nf3 {Zurück und den Mehrbauern behalten.} Bd6 O-O {König weg, dann in Ruhe entwickeln.}
> Fegatello (Fried Liver): e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 {Ein häufiger Fehler. Jetzt kommt das berühmte Opfer.} Nxf7 {Springeropfer. Der König muss heraus.} Kxf7 Qf3+ {Doppelangriff auf König und d5.} Ke6 Nc3 {Noch ein Angreifer auf d5. Der König steht im Freien.} Nb4 Bb3 {Der Läufer bleibt auf der tödlichen Diagonale.} c6 a3 {Vertreibt den Verteidiger.} Na6 d4 {Linien öffnen: Der König steht mitten im Feuer.}

# evans | w | C51 | 2 | Evans-Gambit | Weiß opfert den b-Bauern, um mit Tempo ein riesiges Zentrum aufzubauen. Sehr gefährlich auf Klubniveau.
+ Der Bauer auf b4 kauft Zeit: Nach c3 und d4 gehört dir das Zentrum.
+ Greife schnell an, bevor Schwarz rochiert.
+ Db3 und La3 sind typische Angriffszüge.
> Angenommen mit La5: e4 e5 Nf3 Nc6 Bc4 Bc5 b4 {Das Opfer: Der Läufer wird weggelockt.} Bxb4 c3 {Tempogewinn gegen den Läufer.} Ba5 d4 {Das Zentrum rollt.} exd4 O-O {Entwicklung ist wichtiger als der Bauer.} Nge7 cxd4 {Jetzt ist dein Zentrum ideal.} d5 exd5 Nxd5 Ba3 {Verhindert die Rochade: f8 ist angegriffen.}
> Rückzug nach e7: e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 {Droht sofort d5.} Na5 Nxe5 {Den Bauern zurückholen und f7 angreifen.} Nxc4 Nxc4 {Du hast den Bauern zurück und das volle Zentrum.} d5 exd5 Qxd5 Ne3 {Mit Tempo auf die Dame.} Qa5 O-O {Fertig entwickelt, das Zentrum bleibt stark.}
> Abgelehnt: e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bb6 a4 {Droht a5 und fängt fast den Läufer.} a6 Nc3 {Einfach entwickeln, Sd5 liegt in der Luft.} Nf6 Nd5 {Zentraler Springer, greift Lb6 an.} Nxd5 exd5 Nd4 a5 {Vertreibt den Läufer.} Ba7 O-O {Raumvorteil und sicherer König.}

# spanisch | w | C60 | 2 | Spanische Partie (Ruy López) | Die klassische Eröffnung der Weltmeister. Weiß setzt den Springer c6 unter Druck und damit indirekt e5.
+ Der Läufer b5 greift den Verteidiger von e5 an.
+ c3 und d4 bilden das Zentrum, der Läufer lebt auf c2 weiter.
+ Der Springer wandert über d2 und f1 nach g3.
> Geschlossenes Spanisch: e4 e5 Nf3 Nc6 Bb5 {Druck auf den Verteidiger von e5.} a6 Ba4 {Die Spannung bleibt. Sxe5 droht erst nach dem Tausch.} Nf6 O-O {Rochade, e4 ist indirekt gedeckt.} Be7 Re1 {Deckt e4 wirklich, jetzt droht Lxc6 und Sxe5.} b5 Bb3 {Der Läufer zielt wieder auf f7.} d6 c3 {Fluchtfeld c2 und Vorbereitung für d4.} O-O h3 {Verhindert Lg4 vor dem Vorstoß d4.} Na5 Bc2 {Den Läufer behalten, er ist wertvoll.} c5 d4 {Das Ziel ist erreicht: volles Zentrum.} Qc7 Nbd2 {Auf dem Weg nach f1 und g3.}
> Berliner Verteidigung: e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 {Öffnet das Zentrum, statt den Bauern zu jagen.} Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ {Damentausch: Schwarz verliert die Rochade.} Kxd8 Nc3 {Du hast eine Bauernmehrheit am Königsflügel.} Ke8 h3 {Bereitet g4 und den Vormarsch vor.} h5 Bf4 {Entwickeln und e5 stützen.}
> Berliner ohne Risiko (d3): e4 e5 Nf3 Nc6 Bb5 Nf6 d3 {Vermeidet das Berliner Endspiel.} Bc5 c3 O-O O-O d6 Nbd2 {Wieder der Weg nach f1 und g3.} a6 Ba4 Ba7 h3 {Nimmt Lg4 weg.} Ne7 Re1 Ng6 Nf1 {Gleiche Pläne wie im ruhigen Italienisch.}
> Abtauschvariante: e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 {Zerstört die schwarze Bauernstruktur.} dxc6 O-O {Jetzt droht wirklich Sxe5.} f6 d4 exd4 Nxd4 {Bauernendspiele sind für dich meist gewonnen.} c5 Nb3 Qxd1 Rxd1 {Der Damentausch hilft dir.} Bg4 f3 Be6 Nc3 {Entspannt entwickeln, langfristiger Vorteil.}

# schottisch | w | C45 | 1 | Schottische Partie | Weiß öffnet sofort das Zentrum. Weniger Theorie als Spanisch und klare Pläne.
+ d4 im dritten Zug öffnet Linien für alle Figuren.
+ Der Springer steht auf d4 stark im Zentrum.
+ Ziel: Raumvorteil und schnelle Entwicklung.
> Klassisch mit Lc5: e4 e5 Nf3 Nc6 d4 {Sofort das Zentrum öffnen.} exd4 Nxd4 {Der Springer steht zentral.} Bc5 Be3 {Deckt d4 und droht Sxc6 mit Läufergewinn.} Qf6 c3 {Stützt d4 noch einmal.} Nge7 Bc4 {Aktives Feld für den Läufer.} Ne5 Be2 {Läufer erhalten. f4 kommt später mit Tempo.} Qg6 O-O {Den Bauern e4 anbieten: Dxe4 verliert Zeit.} d6 f3 {Festigt das Zentrum.}
> Mieses-Variante: e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 {Tauscht und lässt e5 folgen.} bxc6 e5 {Vertreibt den Springer.} Qe7 Qe2 {Einzige gute Deckung von e5.} Nd5 c4 {Weiter Druck auf den Springer.} Ba6 b3 {Schützt c4 und bereitet Lb2 vor.} g6 Bb2 {Der Läufer deckt e5 dauerhaft.}
> Schottisches Gambit: e4 e5 Nf3 Nc6 d4 exd4 Bc4 {Entwicklung statt Bauer.} Nf6 e5 {Greift den Springer an.} d5 Bb5 {Wichtig: nicht schlagen, sondern fesseln.} Ne4 Nxd4 {Den Bauern zurückholen.} Bd7 Bxc6 bxc6 O-O {Sicherer König, danach f3 gegen den Springer.}

# wiener | w | C25 | 1 | Wiener Partie | Mit Sc3 bereitet Weiß f4 vor. Ein Königsgambit mit Absicherung, viele Gegner kennen es nicht.
+ Sc3 deckt e4, danach kommt f4 mit Angriff.
+ Nach f4 nie exf4 zulassen, ohne e5 zu spielen.
+ Offene f-Linie gegen f7 nutzen.
> Wiener Gambit: e4 e5 Nc3 {Deckt e4 und hält den f-Bauern frei.} Nf6 f4 {Das Wiener Gambit.} d5 {Die beste Antwort.} fxe5 Nxe4 Qf3 {Greift den Springer sofort an.} Nxc3 bxc3 {Das Zentrum wird stärker.} Be7 d4 {Raum und freie Läufer.} O-O Bd3 {Zielt auf h7.} c5 Ne2 {Stützt d4 und hält die f-Linie frei.} Nc6 O-O {König sicher, Dame und Turm drücken auf der f-Linie.}
> Gambit falsch angenommen: e4 e5 Nc3 Nf6 f4 exf4 {Der häufigste Fehler.} e5 {Der Springer muss zurück.} Ng8 Nf3 {Entwickeln und Dh4+ verhindern.} d6 d4 {Volles Zentrum.} dxe5 Qe2 {Fesselt e5 und gewinnt ihn zurück.} Be7 Qxe5 {Du hast alles entwickelt, Schwarz nichts.} Nf6 Bxf4 {Bauer zurück mit klarem Vorteil.}
> Ruhig mit Lc4: e4 e5 Nc3 Nf6 Bc4 {Zielt auf f7.} Nc6 d3 {Schützt e4.} Bc5 Na4 {Tauscht den starken Läufer c5.} Bb6 Nxb6 axb6 f4 {Jetzt kommt der Vorstoß.} d6 Nf3 {Entwickelt, dann Rochade.}

# koenigsgambit | w | C30 | 2 | Königsgambit | Romantisches Angriffsschach: Weiß opfert einen Bauern für f-Linie und Zentrum. Objektiv leicht riskant, im Klub sehr gefährlich.
+ Der f-Bauer lenkt e5 ab, danach beherrscht d4 das Zentrum.
+ Sf3 ist Pflicht, sonst kommt Dh4+.
+ Die f-Linie zielt auf f7.
> Angenommen mit g5: e4 e5 f4 {Bauernopfer für Zentrum und f-Linie.} exf4 Nf3 {Verhindert Dh4+.} g5 h4 {Bricht die Bauernkette sofort auf.} g4 Ne5 {Das Kieseritzky-Gambit.} Nf6 Bc4 {Angriff auf f7.} d5 exd5 Bd6 d4 {Deckt e5 und greift f4 an.} Nh5 O-O {Der Turm kommt auf die f-Linie.}
> Angenommen mit d5: e4 e5 f4 exf4 Nf3 d5 exd5 {Einfach zurückschlagen lassen.} Nf6 Bc4 {Entwickeln, d5 stützen.} Nxd5 O-O {Rochade und Druck auf f4.} Be7 Bxd5 Qxd5 Nc3 {Tempo gegen die Dame.} Qd8 d4 {Zentrum, f4 fällt bald.}
> Abgelehnt mit Lc5: e4 e5 f4 Bc5 {Schwarz verhindert die Rochade.} Nf3 {Nicht fxe5?? wegen Dh4+.} d6 c3 {Bereitet d4 vor.} Nf6 d4 exd4 cxd4 Bb4+ Bd2 {Zentrum steht, Entwicklung läuft.} Bxd2+ Nbxd2 {Starkes Zentrum ohne Schwächen.}
> Falkbeer-Gegengambit: e4 e5 f4 d5 exd5 {Schlage d5, nicht e5.} e4 d3 {Greift den Keil auf e4 sofort an.} Nf6 dxe4 Nxe4 Nf3 {Verhindert Dh4+.} Bc5 Qe2 {Fesselt den Springer an den König.} Bf5 Nc3 {Entwickelt und greift e4 weiter an.}

# vierspringer | w | C47 | 1 | Vierspringerspiel | Solide und logisch: Alle Springer zuerst. Ideal zum Lernen der Grundregeln.
+ Erst Springer, dann Läufer, dann Rochade.
+ Das Zentrum wird mit d4 oder d3 gestützt.
+ Achte auf Fesselungen durch Lb5 und Lg5.
> Spanisches Vierspringerspiel: e4 e5 Nf3 Nc6 Nc3 {Alle Springer kommen heraus.} Nf6 Bb5 {Druck auf c6.} Bb4 O-O O-O d3 {Stützt e4.} d6 Bg5 {Fesselt den Springer f6.} Bxc3 bxc3 {Halboffene b-Linie und Zentrum.} Qe7 Re1 {Vorbereitung von d4.} Nd8 d4 {Raum im Zentrum.}
> Schottisches Vierspringerspiel: e4 e5 Nf3 Nc6 Nc3 Nf6 d4 {Öffnet das Zentrum.} exd4 Nxd4 Bb4 Nxc6 {Verhindert Ärger auf e4.} bxc6 Bd3 {Deckt e4.} d5 exd5 cxd5 O-O {König sicher.} O-O Bg5 {Unangenehme Fesselung.} c6 Qf3 {Dame greift f6 zusätzlich an.}

# laeuferspiel | w | C23 | 1 | Läuferspiel | Lc4 im zweiten Zug vermeidet die Russische Verteidigung und führt oft ins Italienische.
+ Direkt auf f7 zielen.
+ Mit d3 und Sf3 entsteht ein ruhiges Italienisch.
+ Du umgehst viel Theorie.
> Hauptvariante: e4 e5 Bc4 {Zielt auf f7.} Nf6 d3 {Schützt e4 ruhig.} c6 Nf3 {Greift e5 an.} d5 Bb3 {Läufer sichern, Spannung halten.} Bd6 Nc3 {Druck auf d5.} dxe4 Ng5 {Aktiv: f7 ist angegriffen.} O-O Ncxe4 {Figur zurück im Zentrum.} Nxe4 Nxe4 {Gleiches Material, aktive Figuren.}
> Übergang ins Italienische: e4 e5 Bc4 Nf6 d3 Nc6 Nf3 {Jetzt ist es eine Italienische Partie.} Bc5 c3 {Bereitet d4 vor.} d6 O-O a6 Bb3 {Weicht Sa5 aus.} Ba7 Re1 O-O h3 {Verhindert Lg4.}

# daenisch | w | C21 | 2 | Dänisches Gambit | Zwei Bauern für zwei Läufer, die auf den schwarzen König zielen. Macht Spaß im Blitz.
+ Die Läufer auf c4 und b2 sind enorm stark.
+ Greife an, bevor Schwarz rochiert.
+ Gegen d5 bekommst du deine Bauern zurück.
> Beide Bauern genommen: e4 e5 d4 {Öffnet sofort alles.} exd4 c3 {Das Dänische Gambit.} dxc3 Bc4 {Noch ein Bauer für Entwicklung.} cxb2 Bxb2 {Zwei Traumläufer.} d5 {Beste Verteidigung: Schwarz gibt zurück.} Bxd5 Nf6 Bxf7+ {Kombination: Der König wird abgelenkt.} Kxf7 Qxd8 {Die Dame ist gewonnen.} Bb4+ Qd2 {Schwarz bekommt sie zurück.} Bxd2+ Nxd2 {Gleiches Material, offene Partie.}
> Abgelehnt mit d5: e4 e5 d4 exd4 c3 d5 exd5 {Einfach schlagen.} Qxd5 cxd4 {Freies Spiel mit Isolani.} Nc6 Nf3 Bg4 Nc3 {Tempo auf die Dame.} Bb4 Be2 {Löst die Fesselung auf.} Nf6 O-O {Bequeme Entwicklung.}

# offensizilianisch | w | B32 | 2 | Offener Sizilianer (als Weiß) | Der beste Weg gegen 1...c5: d4 öffnet das Zentrum, du bekommst Raum und Entwicklung.
+ Nach d4 hast du mehr Raum und schnellere Entwicklung.
+ Rochiere lang und stürme mit g- und h-Bauer.
+ Der Springer auf d4 ist dein Schlüsselstein.
> Gegen Najdorf (Englischer Angriff): e4 c5 Nf3 {Bereitet d4 vor.} d6 d4 {Öffnet das Zentrum.} cxd4 Nxd4 Nf6 Nc3 {Deckt e4.} a6 Be3 {Der Englische Angriff.} e5 Nb3 {Sicherer Rückzug.} Be6 f3 {Stützt e4 und bereitet g4 vor.} Be7 Qd2 {Macht den Weg frei für die lange Rochade.} O-O O-O-O {König links, Angriff rechts.} Nbd7 g4 {Der Bauernsturm beginnt.}
> Gegen den Drachen (Jugoslawisch): e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 {Aufbau mit Dd2 und langer Rochade.} Bg7 f3 {Verhindert Sg4.} O-O Qd2 {Bereitet Lh6 vor.} Nc6 Bc4 {Hält d5 zurück.} Bd7 O-O-O {Entgegengesetzte Rochaden: Wer schneller ist, gewinnt.} Rc8 Bb3 Ne5 h4 {Öffne die h-Linie gegen den König.}
> Gegen Sc6 (Sweschnikow): e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 {Das Loch auf d6 ausnutzen.} d6 Bg5 {Fesselt den Verteidiger von d5.} a6 Na3 b5 Nd5 {Dein Springer steht auf dem Traumfeld.} Be7 Bxf6 Bxf6 c3 {Bereitet Sc2 und e3 vor, d5 bleibt fest.}

# alapin | w | B22 | 1 | Alapin gegen Sizilianisch | 2.c3 ist die einfachste gute Waffe gegen Sizilianisch: Weiß will d4 mit vollem Zentrum.
+ c3 stützt d4: Nach cxd4 schlägst du mit dem c-Bauern zurück.
+ Wenig Theorie, klares Spiel.
+ Gegen Sf6 stößt du mit e5 vor.
> Gegen Sf6: e4 c5 c3 {Bereitet d4 vor.} Nf6 e5 {Vertreibt den Springer.} Nd5 d4 {Volles Zentrum.} cxd4 Nf3 {Erst entwickeln, der Bauer läuft nicht weg.} Nc6 cxd4 {Jetzt zurückschlagen.} d6 Bc4 {Greift den Springer an.} Nb6 Bb5 {Fesselt den Springer c6.} dxe5 Nxe5 {Aktiver Springer.} Bd7 Nxd7 Qxd7 Nc3 {Gesunde Entwicklung mit Läuferpaar.}
> Gegen d5: e4 c5 c3 d5 exd5 Qxd5 d4 {Die Dame steht früh draußen.} Nf6 Nf3 {Entwickeln.} e6 Bd3 {Zielt auf h7.} Nc6 O-O {Rochade, dann c4 mit Tempo.} Be7 c4 {Vertreibt die Dame.} Qd8 dxc5 {Dein Läufer oder Freibauer wird aktiv.} Bxc5 Nc3 {Bequemes Spiel mit mehr Raum.}

# smithmorra | w | B21 | 2 | Smith-Morra-Gambit | Ein Bauer für offene Linien und Entwicklungsvorsprung gegen Sizilianisch. Im Klub sehr wirksam.
+ Türme gehören auf c1 und d1.
+ Lc4, De2, Td1 ist der Standardaufbau.
+ Achte auf den Durchbruch e5.
> Angenommen: e4 c5 d4 cxd4 c3 {Das Gambit.} dxc3 Nxc3 {Entwicklung mit Tempo.} Nc6 Nf3 d6 Bc4 {Zielt auf f7.} e6 O-O Nf6 Qe2 {Macht d1 für den Turm frei.} Be7 Rd1 {Druck auf der d-Linie.} e5 h3 {Verhindert Lg4.} O-O Be3 {Alle Figuren sind im Spiel.}
> Abgelehnt mit Sf6: e4 c5 d4 cxd4 c3 Nf6 e5 {Übergang in den Alapin.} Nd5 Nf3 {Entwickeln.} Nc6 cxd4 {Zentrum steht.} d6 Bc4 {Greift d5 an.} e6 O-O {Gute Stellung mit Raumvorteil.}

# geschlossensizilianisch | w | B23 | 1 | Geschlossener Sizilianer | Ohne d4: Weiß baut mit g3, Lg2, d3 und f4 einen langsamen Königsangriff auf.
+ Aufbau immer gleich: Sc3, g3, Lg2, d3, f4.
+ Der Angriff läuft mit f5 und g4.
+ Ideal, wenn du keine Sizilianisch-Theorie lernen willst.
> Hauptvariante: e4 c5 Nc3 {Kontrolliert d5.} Nc6 g3 {Der Läufer kommt nach g2.} g6 Bg2 Bg7 d3 {Stabiles Zentrum.} d6 f4 {Bereitet den Königsangriff vor.} e6 Nf3 Nge7 O-O {König in Sicherheit.} O-O Be3 {Unterstützt d4 und Dd2.} Nd4 Bf2 {Überdeckt und lässt d4 später zu.}
> Grand-Prix-Angriff: e4 c5 Nc3 Nc6 f4 {Sofort zum Angriff.} g6 Nf3 Bg7 Bb5 {Tauscht gegen den Springer c6.} Nd4 O-O {Entwickeln, Schwarz verliert Zeit.} Nxb5 Nxb5 d6 d3 {Plan: De1 nach h4.} Nf6 Qe1 {Die Dame geht nach h4 zum Königsangriff.}

# gegenfranzoesisch | w | C02 | 1 | Gegen Französisch: Vorstoß | 3.e5 nimmt Raum. Du verteidigst d4 und spielst am Königsflügel.
+ Deine Bauernkette zeigt zum Königsflügel, dort greifst du an.
+ Schütze d4 mit c3 und Sf3.
+ Der schwarze Läufer c8 bleibt schlecht.
> Hauptvariante: e4 e6 d4 d5 e5 {Raumgewinn.} c5 c3 {Stützt d4.} Nc6 Nf3 {Noch eine Deckung von d4.} Qb6 a3 {Bereitet b4 vor und nimmt b4 weg.} c4 {Schwarz schließt den Damenflügel.} Nbd2 {Druck auf c4, der Springer kommt später nach e3 oder g3.} Na5 Be2 Bd7 O-O {Danach Se1 und f4.} Ne7 Re1 {Stützt e5.}
> Milner-Barry-Gambit: e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 {Bietet d4 an.} cxd4 cxd4 Bd7 {Jetzt ist d4 wirklich angegriffen.} O-O {Du gibst den Bauern für Entwicklung.} Nxd4 Nxd4 Qxd4 Nc3 {Schneller entwickelt, Sb5 droht.} a6 Qe2 {Bereitet Td1 vor, das trifft die Dame.}

# gegencarokann | w | B12 | 1 | Gegen Caro-Kann | Zwei klare Systeme gegen 1...c6: Vorstoß und Abtausch.
+ Im Vorstoß nimmst du Raum und jagst den Läufer f5.
+ Im Abtausch spielst du Ld3 und Lf4.
+ In beiden Fällen: Entwickeln und am Königsflügel spielen.
> Vorstoß (Short-System): e4 c6 d4 d5 e5 {Raumgewinn.} Bf5 Nf3 {Ruhige Entwicklung.} e6 Be2 {Bereitet die Rochade vor.} c5 Be3 {Deckt d4.} Nd7 O-O Ne7 c4 {Öffnet das Spiel, solange Schwarz unrochiert ist.} dxc4 Na3 {Der Springer holt c4 zurück.}
> Abtauschvariante: e4 c6 d4 d5 exd5 cxd5 Bd3 {Nimmt dem Läufer c8 das Feld f5.} Nc6 c3 {Schützt d4.} Nf6 Bf4 {Aktiver Läufer vor der Bauernkette.} Bg4 Qb3 {Greift b7 und d5 an.} Qd7 Nd2 {Entwickelt, danach Sgf3 und Rochade.} e6 Ngf3 {Harmonische Aufstellung.}

# damengambit | w | D06 | 1 | Damengambit | Die wichtigste 1.d4-Eröffnung. Der c-Bauer greift d5 an. Es ist kein echtes Opfer, du bekommst ihn zurück.
+ c4 greift das Zentrum von der Seite an.
+ Lg5 setzt den Springer f6 unter Druck.
+ Nach dem Abtausch auf d5 kommt der Minoritätsangriff mit b4 und b5.
> Abgelehnt, klassisch: d4 d5 c4 {Greift d5 an.} e6 Nc3 {Noch mehr Druck auf d5.} Nf6 Bg5 {Fesselt den Verteidiger.} Be7 e3 {Öffnet den Läufer f1.} O-O Nf3 h6 Bh4 {Die Fesselung bleibt.} b6 cxd5 {Tauscht, bevor der Läufer auf b7 gut steht.} Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 {Druck auf den Bauern c7.}
> Abtauschvariante: d4 d5 c4 e6 Nc3 Nf6 cxd5 {Legt die Bauernstruktur fest.} exd5 Bg5 {Aktive Fesselung.} c6 e3 Be7 Bd3 {Zielt auf h7.} Nbd7 Qc2 {Kontrolliert f5 und die c-Linie.} O-O Nf3 Re8 O-O {Plan: Tab1 und b4-b5.} Nf8 Rab1 {Startet den Minoritätsangriff.}
> Angenommen: d4 d5 c4 dxc4 Nf3 {Verhindert e5.} Nf6 e3 {Der Läufer holt c4 zurück.} e6 Bxc4 {Bauer zurück mit Entwicklung.} c5 O-O a6 Bb3 {Weicht b5 schon vorher aus.} Nc6 Nc3 b5 Qe2 {Macht d1 für den Turm frei.} Bb7 Rd1 {Bereit für den Durchbruch d5.}
> Gegen Slawisch: d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 {Verhindert b5.} Bf5 e3 {Holt c4 zurück.} e6 Bxc4 Bb4 O-O {Sicherer König.} O-O Qe2 {Plan: e4 mit starkem Zentrum.} Nbd7 e4 {Zentrum mit Tempo auf Lf5.}

# londoner | w | D02 | 1 | Londoner System | Fast immer derselbe Aufbau: d4, Lf4, e3, c3, Sf3, Sbd2, Ld3. Der schnellste Weg zu einer soliden Weiß-Eröffnung.
+ Der Läufer geht vor e3 nach f4.
+ Bauerndreieck c3, d4, e3 ist sehr stabil.
+ Se5 und danach f4 oder Df3 bringt Angriff.
> Hauptaufbau: d4 d5 Bf4 {Läufer raus, bevor e3 ihn einsperrt.} Nf6 e3 {Stützt d4.} c5 c3 {Das Dreieck steht.} Nc6 Nd2 {Dieser Springer zuerst, das vermeidet Ärger auf b2.} e6 Ngf3 Bd6 Bg3 {Lass Schwarz tauschen: Dann öffnet sich die h-Linie.} O-O Bd3 {Zielt auf h7.} b6 Ne5 {Der typische Vorposten.} Bb7 f4 {Zementiert den Springer auf e5.}
> Gegen frühes Db6: d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 {Die einfachste Antwort auf den Angriff gegen b2.} c4 Qc2 {Droht nichts, aber Schwarz hat den Druck auf d4 aufgegeben.} Nf6 Nd2 {Entwickeln und e4 vorbereiten.} g6 Ngf3 Bf5 Qc1 {Die Dame weicht aus und deckt b2.} Bg7 b3 {Bricht den Damenflügel auf.}
> Gegen Königsindisch: d4 Nf6 Bf4 g6 Nf3 {Zuerst entwickeln.} Bg7 e3 O-O Be2 {Gegen g6 steht der Läufer besser auf e2.} d6 h3 {Fluchtfeld h2 für den Läufer.} Nbd7 O-O Qe8 c4 {Raum am Damenflügel.} e5 Bh2 {Genau dafür war h3.}

# colle | w | D05 | 1 | Colle-System | Ruhiger Aufbau mit einem klaren Ziel: der Durchbruch e4 und Angriff auf h7.
+ Aufbau: d4, Sf3, e3, Ld3, Rochade, Sbd2.
+ Dann e4 mit Öffnung des Zentrums.
+ Der Läufer d3 zielt auf h7.
> Colle-Koltanowski: d4 d5 Nf3 Nf6 e3 {Ruhiger Aufbau.} e6 Bd3 {Zielt auf h7.} c5 c3 {Stützt d4.} Nc6 Nbd2 {Bereitet e4 vor.} Bd6 O-O O-O dxc5 {Entlastet, damit e4 stark wird.} Bxc5 e4 {Der thematische Durchbruch.} Qc7 Qe2 {Unterstützt e5 mit Angriff.}
> Colle-Zukertort: d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 b3 {Der Läufer kommt nach b2.} Nc6 O-O Bd6 Bb2 {Zielt durch das Zentrum auf g7.} O-O Nbd2 {Deckt e4.} b6 Ne5 {Vorposten für den Angriff.} Bb7 f4 {Festigt e5, dann Tf3-h3.}

# katalanisch | w | E00 | 3 | Katalanisch | 1.d4, c4 und g3: Der Läufer auf g2 übt langen Druck auf der Diagonale aus.
+ Der Läufer g2 ist deine wichtigste Figur.
+ Den Bauern c4 bekommst du meist mit Dc2 zurück.
+ Langfristiger Druck statt schneller Angriff.
> Offenes Katalanisch: d4 Nf6 c4 e6 g3 {Der Läufer kommt nach g2.} d5 Bg2 dxc4 Nf3 {Ruhig entwickeln, c4 läuft nicht weg.} Be7 O-O O-O Qc2 {Greift c4 an.} a6 Qxc4 {Bauer zurück.} b5 Qc2 Bb7 Bd2 {Verhindert c5 mit der Idee La5.} Nc6 e3 {Stützt d4.}
> Geschlossenes Katalanisch: d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 {Deckt c4 und bereitet e4 vor.} Nbd7 Nbd2 {Unterstützt e4.} b6 e4 {Der thematische Vorstoß.} Bb7 e5 {Raumvorteil am Königsflügel.}

# trompowsky | w | A45 | 2 | Trompowsky-Angriff | 2.Lg5 bringt Schwarz sofort aus der Vorbereitung.
+ Tausch auf f6 beschädigt die Bauernstruktur.
+ Wenig Theorie nötig.
+ Gut gegen Königsindisch-Spieler.
> Gegen Se4: d4 Nf6 Bg5 {Droht den Tausch auf f6.} Ne4 Bf4 {Der Läufer bleibt aktiv.} c5 f3 {Vertreibt den Springer.} Qa5+ c3 Nf6 d5 {Raum im Zentrum.} Qb6 Bc1 {Deckt b2. Der Raumvorteil bleibt.} e6 c4 {Hält das Zentrum zusammen.}
> Gegen d5: d4 Nf6 Bg5 d5 Bxf6 {Doppelbauer für Schwarz.} exf6 e3 {Stabiler Aufbau.} Bd6 c4 {Greift d5 an.} dxc4 Bxc4 O-O Nc3 {Gesündere Bauern, freies Spiel.} f5 Nge2 {Der Springer lässt den Weg für g3 offen.}

# englisch | w | A10 | 2 | Englische Eröffnung | 1.c4 kontrolliert d5 von der Seite. Flexibel und positionell.
+ Der c-Bauer kontrolliert d5.
+ Lg2 stützt die langen Diagonalen.
+ Es ist oft Sizilianisch mit vertauschten Farben.
> Gegen e5: c4 {Kontrolliert d5.} e5 Nc3 Nf6 Nf3 Nc6 g3 {Der Läufer nimmt die lange Diagonale.} d5 cxd5 Nxd5 Bg2 {Druck auf d5.} Nb6 O-O Be7 d3 {Solide.} O-O a3 {Plan: b4 mit Raum am Damenflügel.} Be6 b4 {Der Damenflügel gehört dir.}
> Symmetrisch: c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 {Bricht die Symmetrie.} cxd4 Nxd4 {Zentraler Springer.} Nxd4 Qxd4 d6 Qd3 {Die Dame weicht Abzügen aus.} a6 Bd2 {Ruhig weiterentwickeln, mehr Raum für dich.}

# reti | w | A04 | 2 | Réti-Eröffnung | 1.Sf3 und c4: Das Zentrum wird von der Seite angegriffen statt besetzt.
+ Erst entwickeln, dann das Zentrum angreifen.
+ Lg2 und c4 zielen auf d5.
+ Leicht in Damengambit oder Katalanisch überzuleiten.
> Hauptvariante: Nf3 {Flexibel, verhindert e5.} d5 c4 {Greift das Zentrum an.} e6 g3 Nf6 Bg2 Be7 O-O O-O b3 {Der zweite Läufer kommt nach b2.} c5 Bb2 Nc6 e3 {Stabil. Danach De2 und Td1.} b6 Nc3 {Druck auf d5.}
> Königsindischer Angriff: Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 {Aufbau wie Königsindisch, nur mit Weiß.} O-O Nbd2 c5 e4 {Der thematische Vorstoß.} Nc6 Re1 {Stützt e5.} b5 e5 {Raum für den Königsangriff.} Nd7 Nf1 {Auf dem Weg nach h2 und g4.}

# bird | w | A02 | 2 | Bird-Eröffnung | 1.f4 kontrolliert e5. Selten und unbequem für Gegner.
+ Kontrolliere e5 mit f4, Sf3 und b3.
+ Rochiere schnell, f4 schwächt den König etwas.
+ Achte auf das From-Gambit mit e5.
> Klassischer Aufbau: f4 {Kontrolliert e5.} d5 Nf3 Nf6 e3 g6 Be2 Bg7 O-O O-O d3 {Bereitet e4 vor.} c5 Qe1 {Die Dame geht nach h4.} Nc6 Nc3 {Danach e4.}
> Gegen das From-Gambit: f4 e5 fxe5 {Annehmen ist gut.} d6 exd6 Bxd6 {Es droht Dh4+ mit Matt.} Nf3 {Pflichtzug gegen die Drohung.} g5 d4 {Zentrum besetzen.} g4 Ne5 {Aktiver Springer.} Bxe5 dxe5 Qxd1+ Kxd1 {Damen weg, du hast einen Mehrbauern.}

# larsen | w | A01 | 1 | Larsen-Eröffnung | 1.b3 mit Lb2: Der Läufer drückt auf e5 und g7.
+ Der Läufer b2 kontrolliert die lange Diagonale.
+ e3, Lb5 oder Sf3 greifen e5 an.
+ Wenig Theorie, eigene Wege.
> Gegen e5: b3 {Der Läufer kommt nach b2.} e5 Bb2 Nc6 e3 {Öffnet den Läufer f1.} Nf6 Bb5 {Greift den Verteidiger von e5 an.} Bd6 Na3 {Will nach c4 gegen den Läufer d6.} Na5 Be2 {Weicht aus, der Springer a5 steht am Rand.} a6 c4 {Raum und Kontrolle von d5.}
> Gegen d5: b3 d5 Bb2 Nf6 e3 e6 Nf3 {Kontrolliert e5.} Be7 c4 {Greift d5 an.} O-O Nc3 c5 cxd5 Nxd5 Nxd5 exd5 Be2 {Danach Rochade und Druck auf d5.}

# najdorf | b | B90 | 3 | Sizilianisch: Najdorf | Die Waffe von Fischer und Kasparow. Schwarz spielt aktiv auf Sieg.
+ a6 nimmt b5 und bereitet b5 vor.
+ e5 oder e6 kontrolliert das Zentrum.
+ Gegenspiel auf der c-Linie.
> Englischer Angriff: e4 c5 {Kämpft asymmetrisch ums Zentrum.} Nf3 d6 d4 cxd4 {Tauscht einen Flügelbauern gegen einen Zentrumsbauern.} Nxd4 Nf6 {Greift e4 an.} Nc3 a6 {Der Najdorf-Zug: b5 ist kontrolliert.} Be3 e5 {Vertreibt den Springer.} Nb3 Be6 {Kontrolliert d5.} f3 Be7 Qd2 O-O O-O-O Nbd7 {Danach b5 und Gegenangriff.} g4 b5 {Wettlauf der Angriffe.}
> Klassisch mit Le2: e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 {Raum im Zentrum.} Nb3 Be7 O-O O-O Be3 Be6 {Kämpft um d5.} Qd2 Nbd7 {Flexible Entwicklung.} a4 Rc8 {Druck auf der c-Linie.}
> Gegen Lg5: e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 {Schützt gegen den Doppelbauern.} f4 Be7 {Löst die Fesselung.} Qf3 Qc7 {Kontrolliert c4 und e5.} O-O-O Nbd7 {Vollständig entwickelt, b5 folgt.} g4 b5 {Gegenangriff sofort.}

# drache | b | B70 | 2 | Sizilianisch: Drache | Der Läufer auf g7 atmet Feuer auf der langen Diagonale. Scharf und logisch.
+ Der Läufer g7 ist deine stärkste Figur, nicht leichtfertig tauschen.
+ Druck über die c-Linie und Opfer auf c3.
+ Bei langer Rochade von Weiß: schneller angreifen.
> Jugoslawischer Angriff: e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 {Der Läufer kommt nach g7.} Be3 Bg7 {Nie Sg4 wegen Lb5+.} f3 O-O Qd2 Nc6 Bc4 Bd7 {Bereitet Tc8 vor.} O-O-O Rc8 {Druck auf c4 und c3.} Bb3 Ne5 {Zielt auf c4.} h4 h5 {Bremst den weißen Sturm.}
> Klassisch: e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 {Druck auf d4.} Nb3 Be6 {Kontrolliert d5 und c4.} f4 Na5 {Will nach c4.} f5 Bc4 {Aktiver Läufer, gutes Gegenspiel.}

# beschleunigterdrache | b | B34 | 2 | Sizilianisch: Beschleunigter Drache | g6 schon im vierten Zug: Schwarz will d5 in einem Rutsch spielen.
+ Du sparst d6 und kannst oft direkt d5 spielen.
+ Der Läufer g7 drückt auf d4.
+ Gegen den Maroczy-Aufbau (c4) spielst du ruhig weiter.
> Hauptvariante: e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 {Beschleunigt: d6 wird gespart.} Nc3 Bg7 {Druck auf d4.} Be3 Nf6 Bc4 O-O {König sicher, bevor es losgeht.} Bb3 d6 {Jetzt ist d6 richtig.} f3 Bd7 Qd2 Nxd4 {Entlastet die Stellung.} Bxd4 b5 {Sofortiges Gegenspiel.}
> Maroczy-Aufbau: e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 {Weiß klemmt d5 ein.} Nf6 Nc3 d6 {Solide.} Be2 Nxd4 {Weniger Figuren heißt weniger Enge.} Qxd4 Bg7 Be3 O-O Qd2 Be6 {Druck auf c4.} O-O Qa5 {Aktive Dame, danach Tfc8.}

# sweschnikow | b | B33 | 3 | Sizilianisch: Sweschnikow | Schwarz akzeptiert ein Loch auf d5 und bekommt dafür Aktivität und das Läuferpaar.
+ e5 vertreibt den Springer sofort.
+ Aktivität ist wichtiger als die Bauernstruktur.
+ f5 ist dein wichtigster Hebel.
> Hauptvariante: e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 {Gewinnt Zeit gegen den Springer.} Ndb5 d6 {Verhindert Sd6+.} Bg5 a6 {Schickt den Springer an den Rand.} Na3 b5 {Droht b4 mit Gabel.} Nd5 Be7 {Entfesselt.} Bxf6 Bxf6 {Du hast das Läuferpaar.} c3 O-O Nc2 Bg5 {Aktiviert den Läufer.}
> Mit Doppelbauer: e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 {Nimm mit dem Bauern, f5 folgt.} Nd5 f5 {Greift das Zentrum an.} Bd3 Be6 {Kämpft um d5.} O-O Bxd5 {Entfernt den starken Springer.} exd5 Ne7 {Greift d5 an.}

# taimanow | b | B46 | 2 | Sizilianisch: Taimanow und Kan | Flexible Systeme mit e6 und a6. Weniger Zwangszüge als im Najdorf.
+ Dc7 kontrolliert e5 und die c-Linie.
+ a6 und b5 bringen Raum am Damenflügel.
+ Lb4 setzt Sc3 unter Druck.
> Taimanow: e4 c5 Nf3 e6 {Flexibel.} d4 cxd4 Nxd4 Nc6 Nc3 Qc7 {Kontrolliert e5.} Be3 a6 {Nimmt b5.} Qd2 Nf6 O-O-O Bb4 {Fesselt den Springer.} f3 Ne5 {Zentraler Springer.} Nb3 b5 {Angriff am Damenflügel.}
> Kan: e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 {Das Kan-System.} Bd3 Nf6 O-O Qc7 {Verhindert e5.} Qe2 d6 {Baut einen Igel auf.} c4 g6 {Der Läufer kommt nach g7.} Nc3 Bg7 {Solide und flexibel.}

# scheveningen | b | B80 | 3 | Sizilianisch: Scheveninger | Kleines Zentrum mit d6 und e6: elastisch und schwer zu knacken.
+ d6 und e6 kontrollieren d5 und e5.
+ Gegenspiel mit a6, b5 und auf der c-Linie.
+ Im richtigen Moment d5 durchbrechen.
> Klassisch: e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 {Das kleine Zentrum.} Be2 a6 {Kontrolliert b5.} O-O Be7 f4 O-O Be3 Nc6 {Druck auf d4.} a4 Qc7 {Harmonische Aufstellung.} Kh1 Re8 {Gegen f5 vorbereitet.}

# franzoesisch | b | C00 | 1 | Französische Verteidigung | Solide gegen 1.e4: Schwarz baut e6 und d5 auf und greift das weiße Zentrum mit c5 an.
+ Greife die Bauernkette mit c5 an ihrer Basis an.
+ Db6 und Sc6 drücken auf d4.
+ Das Problemkind ist der Läufer c8, tausche ihn, wenn möglich.
> Gegen den Vorstoß: e4 e6 {Bereitet d5 vor.} d4 d5 {Greift e4 an.} e5 c5 {Sofort an der Basis der Kette rütteln.} c3 Nc6 {Druck auf d4.} Nf3 Qb6 {Noch mehr Druck, auch auf b2.} a3 Nh6 {Der Springer will nach f5.} b4 cxd4 {Jetzt tauschen.} cxd4 Nf5 {Alle Figuren zielen auf d4.}
> Winawer: e4 e6 d4 d5 Nc3 Bb4 {Fesselt den Springer.} e5 c5 {Angriff auf die Basis.} a3 Bxc3+ {Verdirbt die weiße Struktur.} bxc3 Ne7 {Der Springer geht nach f5 oder g6.} Qg4 O-O {Mutig, aber gut.} Bd3 Nbc6 {Entwickelt mit Druck auf d4.} Qh5 Ng6 {Schützt h7.}
> Klassisch: e4 e6 d4 d5 Nc3 Nf6 {Greift e4 an.} Bg5 Be7 {Entfesselt.} e5 Nfd7 {Zieht sich zurück, c5 folgt.} Bxe7 Qxe7 f4 O-O {König sicher.} Nf3 c5 {Der thematische Hebel.} Qd2 Nc6 {Druck auf d4.}
> Tarrasch: e4 e6 d4 d5 Nd2 c5 {Nutzt aus, dass d4 weniger gedeckt ist.} exd5 Qxd5 {Vermeidet den Isolani.} Ngf3 cxd4 Bc4 Qd6 {Sicheres Feld.} O-O Nf6 Nb3 Nc6 {Verteidigt d4.} Nbxd4 Nxd4 {Entlastet.} Nxd4 a6 {Nimmt b5. Solide Stellung.}
> Abtausch: e4 e6 d4 d5 exd5 exd5 {Dein Läufer c8 ist jetzt frei.} Nf3 Nf6 Bd3 Bd6 {Symmetrisch und gesund.} O-O O-O Bg5 Bg4 {Gleiche Waffen.} Nbd2 Nbd7 {Danach c6 und Dc7.}

# carokann | b | B10 | 1 | Caro-Kann | Sehr solide Antwort auf 1.e4: Schwarz spielt d5 und behält einen guten Läufer c8.
+ c6 stützt d5, der Läufer c8 kommt vor e6 heraus.
+ Gesunde Bauernstruktur, gute Endspiele.
+ c5 ist der wichtige Hebel gegen d4.
> Klassisch: e4 c6 {Bereitet d5 vor, ohne den Läufer einzusperren.} d4 d5 Nc3 dxe4 Nxe4 Bf5 {Der Läufer kommt heraus.} Ng3 Bg6 h4 h6 {Fluchtfeld für den Läufer.} Nf3 Nd7 {Verhindert Se5.} h5 Bh7 Bd3 Bxd3 {Tauscht den weißen Angriffsläufer.} Qxd3 e6 {Festung steht.} Bd2 Ngf6 {Danach Le7 und Rochade.}
> Vorstoß: e4 c6 d4 d5 e5 Bf5 {Läufer raus vor e6.} Nf3 e6 Be2 c5 {Greift die Basis d4 an.} Be3 cxd4 {Klärt das Zentrum.} Nxd4 Ne7 {Schützt den Läufer.} O-O Nbc6 {Alles entwickelt.} Bb5 a6 {Fragt den Läufer.}
> Abtausch: e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 {Druck auf d4.} c3 Nf6 Bf4 Bg4 {Aktiver Läufer.} Qb3 Qd7 {Deckt b7.} Nd2 e6 {Jetzt erst e6.} Ngf3 Bd6 {Tauscht den weißen Läufer.}
> Panow-Angriff: e4 c6 d4 d5 exd5 cxd5 c4 Nf6 {Deckt d5.} Nc3 e6 {Solide.} Nf3 Bb4 {Fesselt den Springer.} cxd5 Nxd5 {Blockiert den Isolani.} Bd2 Nc6 Bd3 O-O {König sicher.} O-O Be7 {Flexibler Rückzug.}

# skandinavisch | b | B01 | 1 | Skandinavisch | 1...d5 zwingt Weiß sofort zur Entscheidung. Leicht zu lernen, immer ähnliche Stellungen.
+ Nach exd5 schlägst du mit der Dame zurück.
+ Aufbau: c6, Lf5, e6, Sf6.
+ Die Dame steht auf a5 oder d6 sicher.
> Hauptvariante mit Da5: e4 d5 {Direkter Angriff auf e4.} exd5 Qxd5 Nc3 Qa5 {Sicheres Feld für die Dame.} d4 Nf6 Nf3 c6 {Fluchtweg für die Dame.} Bc4 Bf5 {Läufer raus vor e6.} Bd2 e6 {Festung wie im Caro-Kann.} Nd5 Qd8 {Die Dame zieht sich sicher zurück.} Nxf6+ gxf6 {Halboffene g-Linie als Ausgleich.}
> Mit Dd6: e4 d5 exd5 Qxd5 Nc3 Qd6 {Moderne Wahl.} d4 Nf6 Nf3 c6 {Kontrolliert b5 und d5.} g3 Bg4 {Fesselt den Springer.} Bg2 e6 O-O Be7 {Solide.} h3 Bh5 {Die Fesselung bleibt.}
> Modern mit Sf6: e4 d5 exd5 Nf6 {Holt den Bauern mit dem Springer.} d4 Nxd5 Nf3 g6 {Läufer nach g7.} c4 Nb6 Nc3 Bg7 {Druck auf d4.} h3 O-O Be3 Nc6 {Greift d4 an.} Qd2 e5 {Sprengt das Zentrum.}

# pirc | b | B07 | 2 | Pirc-Verteidigung | Schwarz lässt Weiß das Zentrum bauen und greift es dann an.
+ Der Läufer g7 zielt auf d4.
+ Nach der Rochade folgt e5 oder c5.
+ Bleib flexibel, reagiere auf den weißen Aufbau.
> Klassisch: e4 d6 {Lässt Weiß kommen.} d4 Nf6 {Greift e4 an.} Nc3 g6 Nf3 Bg7 {Druck auf d4.} Be2 O-O O-O Bg4 {Will den Verteidiger von d4 tauschen.} Be3 Nc6 {Mehr Druck auf d4.} Qd2 e5 {Schlag im Zentrum.}
> Österreichischer Angriff: e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O {König zuerst.} Bd3 Na6 {Unterstützt c5.} O-O c5 {Greift das große Zentrum an.} d5 Rb8 {Bereitet b5 vor.} Kh1 Nc7 {Weiter mit b5.}

# modern | b | B06 | 2 | Moderne Verteidigung | 1...g6 gegen fast alles: ein System für jede weiße Eröffnung.
+ Lg7, d6, a6 und b5 ist der flexible Aufbau.
+ Greife das Zentrum mit c5 oder e5 an.
+ Lass den Springer g8 zunächst warten.
> Mit a6 und b5: e4 g6 d4 Bg7 Nc3 d6 {Kontrolliert e5.} Be3 a6 {Bereitet b5 vor.} Qd2 b5 {Raum am Damenflügel.} f3 Nd7 {Flexibel.} O-O-O Bb7 {Druck auf e4.} h4 h5 {Stoppt den Sturm.}

# aljechin | b | B02 | 2 | Aljechin-Verteidigung | 1...Sf6 lockt die weißen Bauern nach vorne und greift sie dann an.
+ Lass Weiß überdehnen, dann schlage zurück.
+ d6 greift e5 sofort an.
+ Lg4 tauscht den Verteidiger von d4.
> Moderne Variante: e4 Nf6 {Provoziert e5.} e5 Nd5 d4 d6 {Greift e5 an.} Nf3 Bg4 {Fesselt den Verteidiger.} Be2 e6 {Solide.} O-O Be7 c4 Nb6 {Weicht aus und schaut auf c4.} Nc3 O-O Be3 Nc6 {Druck auf d4.} exd6 cxd6 {Gesunde Struktur.}
> Vierbauernangriff: e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 {Weiß nimmt alles.} dxe5 {Sofort öffnen.} fxe5 Nc6 {Druck auf d4.} Be3 Bf5 {Aktiver Läufer.} Nc3 e6 Nf3 Be7 {Danach f6 gegen das Zentrum.} Be2 O-O {Rochade, dann f6.}

# philidor | b | C41 | 1 | Philidor-Verteidigung | Solide mit d6: etwas eng, aber leicht zu merken.
+ d6 deckt e5 fest.
+ Sf6, Le7, Rochade und dann c6.
+ Spiele geduldig, suche b5 oder d5.
> Hanham-Aufbau: e4 e5 Nf3 d6 {Deckt e5.} d4 Nf6 {Greift e4 an.} Nc3 Nbd7 {Hält e5.} Bc4 Be7 {Vorsicht auf f7.} O-O O-O Re1 c6 {Raum für die Dame, plant b5.} a4 b6 {Der Läufer kommt nach b7.}
> Mit exd4: e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 {Greift e4 an.} Nc3 Be7 Bf4 O-O {Schnelle Rochade.} Qd2 d5 {Befreit das Spiel.} exd5 Nxd5 Nxd5 Qxd5 {Offenes, ausgeglichenes Spiel.}

# russisch | b | C42 | 1 | Russische Verteidigung (Petrow) | Schwarz greift e4 an, statt e5 zu decken. Sehr solide.
+ Nie sofort Sxe4 spielen, erst d6.
+ Symmetrie führt zu ruhigen Stellungen.
+ d5 stützt den Springer auf e4.
> Hauptvariante: e4 e5 Nf3 Nf6 {Gegenangriff auf e4.} Nxe5 d6 {Zuerst den Springer vertreiben.} Nf3 Nxe4 {Jetzt den Bauern nehmen.} d4 d5 {Stützt den Springer.} Bd3 Nc6 {Druck auf d4.} O-O Be7 Re1 Bg4 {Fesselung.} c3 f5 {Hält den Vorposten.}
> Mit 3.d4: e4 e5 Nf3 Nf6 d4 Nxe4 {Hier darfst du sofort nehmen.} Bd3 d5 {Stützt den Springer.} Nxe5 Nd7 {Fordert den starken Springer heraus.} Nxd7 Bxd7 O-O Qh4 {Aktiv, danach lange Rochade.} c4 O-O-O {Entgegengesetzte Rochaden mit Spiel.}

# zweispringer | b | C55 | 1 | Gegen Italienisch (als Schwarz) | So spielst du sicher gegen 3.Lc4, auch gegen den Angriff mit Sg5.
+ Auf Sg5 immer d5 spielen.
+ Nach exd5 kommt Sa5, nie Sxd5.
+ Gegen ruhiges Spiel: Lc5, d6, Rochade, a6.
> Gegen Sg5: e4 e5 Nf3 Nc6 Bc4 Nf6 {Greift e4 an.} Ng5 d5 {Einziger guter Zug gegen Sxf7.} exd5 Na5 {Greift den Läufer an. Nicht Sxd5!} Bb5+ c6 {Bauer für Entwicklung.} dxc6 bxc6 Be2 h6 {Vertreibt den Springer.} Nf3 e4 {Weiter jagen.} Ne5 Bd6 {Aktive Figuren für den Bauern.} d4 exd3 Nxd3 Qc7 {Druck auf h2.}
> Gegen ruhiges Italienisch: e4 e5 Nf3 Nc6 Bc4 Bc5 {Aktiver Läufer.} c3 Nf6 {Greift e4 an.} d3 d6 O-O O-O Re1 a6 {Rückzugsfeld a7.} Bb3 Ba7 {Sicher auf der Diagonale.} h3 h6 {Verhindert Lg5.} Nbd2 Be6 {Tauscht den starken weißen Läufer.}
> Gegen Spanisch (Morphy): e4 e5 Nf3 Nc6 Bb5 a6 {Fragt den Läufer.} Ba4 Nf6 {Greift e4 an.} O-O Be7 {Bereitet die Rochade vor.} Re1 b5 {Vertreibt den Läufer.} Bb3 d6 {Stützt e5.} c3 O-O h3 Na5 {Greift den Läufer an und plant c5.} Bc2 c5 {Raum am Damenflügel.} d4 Qc7 {Hält e5.}
> Gegen Schottisch: e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 {Greift d4 an.} Be3 Qf6 {Noch mehr Druck auf d4.} c3 Nge7 {Entwickelt und deckt c6.} Bc4 Ne5 {Greift den Läufer an.} Be2 Qg6 {Doppelter Angriff auf e4 und g2.}

# dgabgelehnt | b | D30 | 1 | Abgelehntes Damengambit | Die klassische und sicherste Antwort auf 1.d4.
+ e6 stützt d5 felsenfest.
+ Le7, Rochade, dann c5 oder b6.
+ Den Läufer c8 über b7 aktivieren.
> Klassisch mit h6 und b6: d4 d5 c4 e6 {Deckt d5.} Nc3 Nf6 Bg5 Be7 {Entfesselt.} e3 O-O Nf3 h6 {Fragt den Läufer.} Bh4 b6 {Tartakower: Der Läufer kommt nach b7.} cxd5 Nxd5 {Tauscht Figuren.} Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6 {Solide, danach c5.}
> Gegen den Abtausch: d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 {Der Läufer c8 ist frei.} Bg5 c6 {Stützt d5.} e3 Bf5 {Aktiver Läufer.} Qf3 Bg6 {Erlaubt den Tausch, die Struktur hält.} Bxf6 Qxf6 Qxf6 gxf6 {Festes Endspiel mit Läuferpaar.}
> Gegen das Londoner System: d4 d5 Bf4 Nf6 e3 c5 {Greift sofort d4 an.} c3 Nc6 Nd2 e6 Ngf3 Bd6 {Bietet den Läufertausch an.} Bg3 O-O Bd3 b6 {Der Läufer kommt nach b7.} Ne5 Bb7 {Kontrolliert e4.} f4 Ne7 {Plan: Sf5 oder Se4.}

# dgangenommen | b | D20 | 2 | Angenommenes Damengambit | Schwarz nimmt c4 und gibt den Bauern für freie Entwicklung zurück.
+ Den Bauern nicht festhalten.
+ c5 greift das Zentrum an.
+ a6 und b5 aktivieren den Läufer nach b7.
> Hauptvariante: d4 d5 c4 dxc4 {Gibt das Zentrum kurz auf.} Nf3 Nf6 {Verhindert e4.} e3 e6 Bxc4 c5 {Greift d4 an.} O-O a6 {Plant b5.} dxc5 Qxd1 {Damentausch ist gut für dich.} Rxd1 Bxc5 {Gleiches, einfaches Endspiel.} Be2 Ke7 {Der König bleibt im Endspiel zentral.}
> Gegen e4: d4 d5 c4 dxc4 e4 e5 {Schlägt sofort zurück.} Nf3 exd4 Bxc4 Nc6 {Entwickelt und hält d4.} O-O Be6 {Tauscht den aktiven Läufer.} Bxe6 fxe6 Qb3 Qd7 {Deckt b7 und e6.} Qxb7 Rb8 {Tempo gegen die Dame.} Qa6 Nf6 {Aktive Figuren.}

# slawisch | b | D10 | 1 | Slawische Verteidigung | c6 stützt d5, ohne den Läufer c8 einzusperren. Sehr beliebt und solide.
+ Der Läufer c8 bleibt frei.
+ dxc4 und b5 ist eine ständige Idee.
+ Leicht zu kombinieren mit Caro-Kann.
> Hauptvariante: d4 d5 c4 c6 {Deckt d5 und lässt c8 frei.} Nf3 Nf6 Nc3 dxc4 {Jetzt nehmen.} a4 Bf5 {Läufer heraus.} e3 e6 Bxc4 Bb4 {Fesselt Sc3.} O-O O-O Qe2 Nbd7 {Komplett entwickelt.} e4 Bg6 {Läufer zurück, Druck auf e4.}
> Abtausch: d4 d5 c4 c6 cxd5 cxd5 {Symmetrisch.} Nc3 Nf6 Bf4 Nc6 e3 Bf5 {Gleiche Figuren, gleiches Spiel.} Nf3 e6 Qb3 Bb4 {Aktive Fesselung.} Bb5 O-O {König sicher.} O-O Bxc3 {Klärt die Lage am Damenflügel.}

# semislawisch | b | D43 | 3 | Halbslawisch | c6 und e6 zusammen: solide Festung mit explosivem Gegenspiel.
+ dxc4 und b5 mit Raum am Damenflügel.
+ c5 oder e5 befreit die Stellung.
+ Der Läufer c8 kommt über b7 ins Spiel.
> Meraner Variante: d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 {Das Halbslawische Dreieck.} e3 Nbd7 {Flexibel.} Bd3 dxc4 {Erst nehmen, wenn der Läufer gezogen hat.} Bxc4 b5 {Tempo gegen den Läufer.} Bd3 Bb7 {Aktive Diagonale.} O-O a6 {Bereitet c5 vor.} e4 c5 {Der befreiende Vorstoß.}
> Gegen Lg5 (Moskauer): d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 h6 {Fragt den Läufer.} Bxf6 Qxf6 {Läuferpaar für dich.} e3 Nd7 Bd3 dxc4 {Gewinnt Zeit.} Bxc4 g6 {Läufer nach g7.} O-O Bg7 {Solide, danach e5.}

# tarrasch | b | D32 | 2 | Tarrasch-Verteidigung | Schwarz nimmt einen Isolani in Kauf und bekommt freie, aktive Figuren.
+ c5 im dritten Zug kämpft sofort ums Zentrum.
+ Der Isolani d5 gibt dir Raum.
+ Aktivität statt Passivität.
> Hauptvariante: d4 d5 c4 e6 Nc3 c5 {Sofort ins Zentrum.} cxd5 exd5 {Isolani möglich, dafür freie Figuren.} Nf3 Nc6 {Druck auf d4.} g3 Nf6 Bg2 Be7 O-O O-O {Entwicklung abgeschlossen.} Bg5 cxd4 {Klärt das Zentrum.} Nxd4 h6 {Fragt den Läufer.} Be3 Re8 {Aktiver Turm auf der e-Linie.}

# koenigsindisch | b | E60 | 2 | Königsindisch | Schwarz lässt Weiß das Zentrum und greift dann am Königsflügel an. Kampf pur.
+ Lg7, d6, Rochade, dann e5.
+ Nach d5 von Weiß spielst du f5 mit Königsangriff.
+ Derselbe Aufbau geht gegen fast alles außer 1.e4.
> Klassisch (Mar del Plata): d4 Nf6 c4 g6 Nc3 Bg7 {Der Läufer schaut ins Zentrum.} e4 d6 {Verhindert e5.} Nf3 O-O {König sicher.} Be2 e5 {Der thematische Schlag.} O-O Nc6 {Zwingt Weiß zur Entscheidung.} d5 Ne7 {Der Springer geht zum Königsflügel.} Ne1 Nd7 {Macht den Weg für f5 frei.} Nd3 f5 {Der Angriff beginnt.}
> Gegen Sämisch: d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 {Bauernopfer für Aktivität.} dxc5 dxc5 Qxd8 Rxd8 {Damen weg, aber aktive Türme.} Bxc5 Nc6 {Entwicklungsvorsprung als Ausgleich.} Nd5 Nd7 {Greift c5 und b2 an.}
> Gegen Fianchetto: d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 {Unterstützt e5.} Nc3 e5 {Zentrum angreifen.} e4 c6 {Kontrolliert d5.} h3 Re8 {Druck auf e4.} Re1 exd4 {Öffnet den Läufer g7.} Nxd4 Nc5 {Greift e4 an.}

# nimzoindisch | b | E20 | 2 | Nimzoindisch | Lb4 fesselt den Springer und verhindert e4. Eine der besten Verteidigungen gegen 1.d4.
+ Der Läufer b4 kontrolliert indirekt e4.
+ Tausch auf c3 gibt Weiß Doppelbauern.
+ Danach blockierst du das Zentrum.
> Rubinstein (e3): d4 Nf6 c4 e6 Nc3 Bb4 {Fesselt und verhindert e4.} e3 O-O Bd3 d5 {Kämpft ums Zentrum.} Nf3 c5 {Doppelter Druck.} O-O Nc6 {Volle Entwicklung.} a3 Bxc3 {Doppelbauer für Weiß.} bxc3 dxc4 {Klärt.} Bxc4 Qc7 {Bereitet e5 vor.}
> Klassisch (Dc2): d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O {Flexibel.} a3 Bxc3+ Qxc3 b6 {Der Läufer kommt nach b7.} Bg5 Bb7 {Kontrolliert e4.} e3 d6 Nf3 Nbd7 {Solide.} Be2 c5 {Schlägt am Zentrum.}

# damenindisch | b | E12 | 2 | Damenindisch | Wenn Weiß 3.Sf3 spielt: b6 und Lb7 kontrollieren e4.
+ Der Läufer b7 kontrolliert e4.
+ Solide Ergänzung zu Nimzoindisch.
+ c5 oder d5 zur richtigen Zeit.
> Mit g3: d4 Nf6 c4 e6 Nf3 b6 {Läufer nach b7 oder a6.} g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 {Besetzt das Schlüsselfeld.} Qc2 Nxc3 Qxc3 c5 {Greift d4 an.} Rd1 d6 {Solide.}
> Mit La6: d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 {Greift c4 an.} b3 Bb4+ {Stört die Koordination.} Bd2 Be7 {Der Läufer d2 steht jetzt schlechter.} Bg2 c6 {Bereitet d5 vor.} Bc3 d5 {Zentrum besetzen.} Ne5 Nfd7 {Fordert den Springer heraus.}

# bogoindisch | b | E11 | 1 | Bogoindisch | Ein einfaches Schach auf b4, danach problemlose Entwicklung.
+ Lb4+ tauscht oder stört.
+ Danach d6 und e5 oder d5.
+ Wenig Theorie.
> Hauptvariante: d4 Nf6 c4 e6 Nf3 Bb4+ {Schach mit Entwicklung.} Bd2 Qe7 {Deckt und bereitet e5 vor.} g3 Nc6 {Druck auf d4.} Bg2 Bxd2+ {Tausch im richtigen Moment.} Nbxd2 d6 {Plant e5.} O-O O-O e4 e5 {Gleichgewicht im Zentrum.}

# gruenfeld | b | D80 | 3 | Grünfeld-Indisch | Schwarz schenkt Weiß das Zentrum und beschießt es dann mit Lg7 und c5.
+ Das weiße Zentrum ist dein Ziel.
+ Lg7, c5, Sc6 und Lg4 greifen d4 an.
+ Aktivität ist alles.
> Abtausch: d4 Nf6 c4 g6 Nc3 d5 {Der Grünfeld-Zug.} cxd5 Nxd5 e4 Nxc3 {Tauscht.} bxc3 Bg7 {Zielt auf d4.} Bc4 c5 {Sofortiger Angriff auf das Zentrum.} Ne2 Nc6 {Noch mehr Druck.} Be3 O-O O-O Bg4 {Provoziert f3.} f3 Na5 {Greift den Läufer an.}
> Russisches System: d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 {Lockt die Dame heraus.} Qxc4 O-O e4 a6 {Bereitet b5 mit Tempo vor.} Be2 b5 {Gewinnt Zeit gegen die Dame.} Qb3 c5 {Greift d4 an.} dxc5 Bb7 {Druck auf e4.}

# benoni | b | A60 | 3 | Moderne Benoni | Unausgeglichen und dynamisch: Schwarz bekommt die Damenflügelmehrheit und einen starken Läufer g7.
+ b5 ist dein Hauptplan.
+ Der Läufer g7 beherrscht die Diagonale.
+ Die halboffene e-Linie drückt auf e4.
> Klassisch: d4 Nf6 c4 c5 {Fordert d5 heraus.} d5 e6 {Öffnet die e-Linie.} Nc3 exd5 cxd5 d6 {Stoppt d6.} e4 g6 {Läufer nach g7.} Nf3 Bg7 Be2 O-O O-O Re8 {Druck auf e4.} Nd2 Na6 {Über c7 nach b5.} f3 Nc7 {Unterstützt b5.}

# wolga | b | A57 | 2 | Wolga-Gambit (Benkö) | Ein Bauer für dauerhaften Druck auf a- und b-Linie. Leicht zu spielen, auch im Endspiel.
+ Türme auf a8 und b8.
+ Der Läufer g7 drückt auf b2.
+ Auch nach Damentausch bleibt dein Druck.
> Angenommen: d4 Nf6 c4 c5 d5 b5 {Das Gambit.} cxb5 a6 {Öffnet die a-Linie.} bxa6 g6 {Kein Grund zur Eile.} Nc3 Bxa6 {Aktiver Läufer.} e4 Bxf1 {Weiß verliert die Rochade.} Kxf1 d6 Nf3 Bg7 {Druck auf die lange Diagonale.} g3 O-O {Dann Sbd7 und Db6.}

# hollaendisch | b | A80 | 2 | Holländische Verteidigung | 1...f5 kontrolliert e4 und zielt auf den Königsflügel.
+ f5 kontrolliert e4.
+ Stonewall: Bauern auf d5, e6, f5, c6.
+ Leningrader: Läufer nach g7.
> Leningrader: d4 f5 {Kontrolliert e4.} g3 Nf6 Bg2 g6 {Leningrader Aufbau.} Nf3 Bg7 O-O O-O c4 d6 {Plant e5.} Nc3 Qe8 {Unterstützt e5.} d5 Na6 {Über c5 ins Spiel.}
> Stonewall: d4 f5 g3 Nf6 Bg2 e6 Nf3 d5 {Die Mauer.} O-O Bd6 {Zielt auf h2.} c4 c6 {Festigt d5.} b3 Qe7 {Verhindert La3.} Bb2 O-O {Danach Se4 und Königsangriff.} Nbd2 b6 {Aktiviert den Läufer c8.}

# budapester | b | A51 | 2 | Budapester Gambit | 2...e5 überrascht viele d4-Spieler. Du bekommst den Bauern meist zurück.
+ Der Springer kommt über g4 zurück nach e5.
+ Lc5 oder Lb4+ mit schneller Entwicklung.
+ Viele taktische Fallen.
> Mit Lf4: d4 Nf6 c4 e5 {Überraschung.} dxe5 Ng4 {Greift e5 an.} Bf4 Nc6 Nf3 Bb4+ {Entwickelt mit Schach.} Nbd2 Qe7 {Dritter Angreifer auf e5.} e3 Ngxe5 {Bauer zurück.} Nxe5 Nxe5 Be2 O-O {Gleiche Stellung.}
> Mit Sf3: d4 Nf6 c4 e5 dxe5 Ng4 Nf3 Bc5 {Greift f2 an.} e3 Nc6 {Druck auf e5.} Be2 Ngxe5 {Bauer zurück.} Nxe5 Nxe5 O-O O-O {Solide Entwicklung.} Nc3 a5 {Plan: Ta6 und Schwenk zum Königsflügel.}

# albin | b | D08 | 2 | Albins Gegengambit | Gegen das Damengambit: 2...e5 mit einem lästigen Freibauern auf d4.
+ Der Bauer d4 stört die weiße Entwicklung.
+ Lange Rochade und Angriff.
+ Kenne die Lasker-Falle (siehe Fallen).
> Hauptvariante: d4 d5 c4 e5 {Gegenangriff.} dxe5 d4 {Der Keil.} Nf3 Nc6 {Deckt d4 und greift e5 an.} g3 Nge7 {Will nach g6.} Bg2 Ng6 {Greift e5 an.} O-O Ngxe5 {Bauer zurück.} Nxe5 Nxe5 {Aktiver Springer.}

# gegenenglisch | b | A20 | 1 | Gegen Englisch und Réti | Einfache Aufstellungen gegen 1.c4 und 1.Sf3.
+ Gegen c4: e5 mit Sf6 und Sc6.
+ Gegen Sf3: d5 und solide weiter.
+ Rochiere schnell, dann Zentrum.
> Gegen 1.c4: c4 e5 {Besetzt das Zentrum.} Nc3 Nf6 Nf3 Nc6 {Entwickeln.} g3 Bb4 {Aktiver Läufer, droht den Tausch auf c3.} Bg2 O-O {König sicher.} O-O e4 {Gewinnt Raum.} Ng5 Bxc3 {Verdirbt die Bauern.} bxc3 Re8 {Schützt e4.}
> Gegen 1.Sf3: Nf3 d5 {Besetzt das Zentrum.} g3 Nf6 Bg2 c6 {Baut eine Mauer gegen Lg2.} O-O Bf5 {Läufer raus vor e6.} d3 e6 Nbd2 h6 {Fluchtfeld für den Läufer.} b3 Be7 Bb2 O-O {Solide und problemlos.}

# fallen | w | - | 1 | Eröffnungsfallen für Weiß | Berühmte Fallen, die du kennen musst: zum Stellen und zum Vermeiden.
+ Die Gegnerzüge enthalten hier absichtlich Fehler.
+ Verlass dich nie darauf, dass der Gegner hineintappt.
+ Lerne vor allem das Mattmuster.
> Schäfermatt: e4 e5 Bc4 {Zielt auf f7.} Nc6 Qh5 {Droht Matt auf f7. Gegen gute Spieler zu früh!} Nf6 {Der Fehler. Richtig war g6.} Qxf7# {Matt: Der Läufer deckt die Dame.}
> Seekadettenmatt (Légal): e4 e5 Nf3 d6 Bc4 Bg4 Nc3 {Entwickeln und auf den Fehler warten.} g6 Nxe5 {Damenopfer. Der Springer ist nur scheinbar gefesselt.} Bxd1 Bxf7+ {Schach.} Ke7 Nd5# {Matt mit drei Leichtfiguren.}
> Caro-Kann-Matt: e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 {Fesselt den e-Bauern heimlich.} Ngf6 {Der natürliche Zug verliert sofort.} Nd6# {Ersticktes Matt: e7 ist gefesselt.}
> Damiano-Verteidigung bestrafen: e4 e5 Nf3 f6 {Damiano: ein schwacher Zug.} Nxe5 {Opfer, das sofort gewinnt.} fxe5 Qh5+ {Doppelangriff auf König und e5.} Ke7 Qxe5+ Kf7 Bc4+ {Der König wird weiter gejagt.} d5 Bxd5+ Kg6 Qg3+ {Schach und zugleich Blick auf c7.} Qg5 Qxc7 {Mehrere Bauern mehr, der schwarze König bleibt nackt.}
> Tennison-Falle: Nf3 d5 e4 {Das Tennison-Gambit.} dxe4 Ng5 Nf6 d3 {Öffnet Linien. Objektiv zweifelhaft, aber eine echte Falle.} exd3 Bxd3 h6 {Der Fehler.} Nxf7 {Springeropfer.} Kxf7 Bg6+ {Abzug: Die Dame d8 fällt.} Kxg6 Qxd8 {Dame gewonnen.}

# fallenschwarz | b | - | 1 | Eröffnungsfallen für Schwarz | Diese Fallen kannst du mit Schwarz stellen.
+ Die weißen Züge enthalten hier absichtlich Fehler.
+ Achte darauf, welche Felder rund um den König fehlen.
+ Prüfe immer Schachs, Schlagzüge und Drohungen.
> Narrenmatt: f3 e5 {Öffnet die Dame.} g4 Qh4# {Das kürzeste Matt im Schach.}
> Elefantenfalle: d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 {Lädt zum Schlagen ein.} cxd5 exd5 Nxd5 {Weiß glaubt, der Springer f6 sei gefesselt.} Nxd5 {Doch, du darfst die Dame geben.} Bxd8 Bb4+ {Weiß muss die Dame zurückgeben.} Qd2 Bxd2+ Kxd2 Kxd8 {Du hast eine Figur mehr.}
> Lasker-Falle (Albin): d4 d5 c4 e5 dxe5 d4 e3 {Der Fehler.} Bb4+ Bd2 dxe3 {Ignoriert den Läufer.} Bxb4 exf2+ {Schach.} Ke2 fxg1=N+ {Unterverwandlung in einen Springer!} Rxg1 Bg4+ {Spieß: König und Dame.}
> Kieninger-Falle (Budapest): d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 {Der Läufer hängt absichtlich.} axb4 Nd3# {Ersticktes Matt: e2 ist gefesselt.}
> Blackburne-Shilling-Falle: e4 e5 Nf3 Nc6 Bc4 Nd4 {Objektiv schwach, aber voller Gift.} Nxe5 {Gierig.} Qg5 {Doppelangriff auf e5 und g2.} Nxf7 Qxg2 {Jetzt brennt es.} Rf1 Qxe4+ Be2 Nf3# {Ersticktes Matt.}
> Arche-Noah-Falle: e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 {Vertreibt den Läufer.} Bb3 Nxd4 Nxd4 exd4 Qxd4 {Der Fehler.} c5 {Greift die Dame an.} Qd5 Be6 {Und noch einmal.} Qc6+ Bd7 Qd5 c4 {Der Läufer b3 ist gefangen.}
> Sibirische Falle: e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 {Zielt auf h2.} O-O Nf6 Qe2 Ng4 {Droht Sd4.} h3 {Der Fehler.} Nd4 {Greift Dame und f3 an, Matt auf h2 droht.} Nxd4 Qh2# {Matt.}
`;
