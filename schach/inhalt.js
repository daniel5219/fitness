// Taktikmotive, Endspiele und der Weg zu 1500.
export const MOTIVE={
 matt1:['Matt in 1','Finde den Zug, der sofort mattsetzt.','Prüfe jedes Schach. Der König darf nicht fliehen, niemand darf dazwischenziehen und die Figur darf nicht geschlagen werden.'],
 matt2:['Matt in 2','Erzwungenes Matt in zwei Zügen.','Beginne mit Schachs und Zügen, die dem König Felder nehmen. Welche Antworten bleiben dem Gegner? Meist ist es nur eine.'],
 matt3:['Matt in 3+','Längere Mattangriffe.','Rechne nur Zwangszüge: Schach, einzige Antwort, nächstes Schach. Opfer sind erlaubt, wenn am Ende Matt steht.'],
 grundreihe:['Grundreihenmatt','Der König ist hinter seinen eigenen Bauern gefangen.','Wenn die eigenen Bauern dem König den Weg versperren, reicht ein Turm oder eine Dame auf der letzten Reihe. Mach selbst rechtzeitig ein Luftloch.'],
 haengend:['Ungedeckte Figur','Die Figur steht frei. Nimm sie.','Frag nach jedem Gegnerzug: Welche Figur ist nicht gedeckt? Die meisten Partien unter 1200 werden genau so entschieden.'],
 gabel:['Gabel','Eine Figur greift zwei Ziele zugleich an.','Springer sind Meister der Gabel. Suche Felder, von denen aus du König und Dame oder Turm gleichzeitig triffst.'],
 fesselung:['Fesselung','Die Figur darf nicht weg, weil dahinter etwas Wertvolles steht.','Eine gefesselte Figur verteidigt nicht mehr. Greif sie noch einmal an oder schlage dort, wo sie nur scheinbar deckt.'],
 spiess:['Spieß','Die wertvolle Figur muss weichen, die dahinter fällt.','Das Gegenstück zur Fesselung: Greif König oder Dame auf einer Linie an. Nach dem Ausweichen nimmst du die Figur dahinter.'],
 abzug:['Abzug','Eine Figur zieht weg und öffnet eine Linie.','Zwei Drohungen in einem Zug: Die ziehende Figur darf fast alles tun, denn der Gegner muss auf die geöffnete Linie reagieren.'],
 doppelschach:['Doppelschach','Zwei Figuren geben gleichzeitig Schach.','Nur der König kann ziehen. Dazwischenstellen und Schlagen hilft nicht, deshalb ist Doppelschach so stark.'],
 opfer:['Opfer','Material geben, um mehr zurückzubekommen.','Ein Opfer ist kein Glücksspiel. Rechne bis zum Ende: Was bekommst du konkret zurück?'],
 ablenkung:['Ablenkung','Zwinge den Verteidiger von seinem Posten.','Welche Figur hält die Stellung zusammen? Biete ihr etwas an, das sie nehmen muss.'],
 verteidiger:['Verteidiger beseitigen','Schlage die Figur, die eine andere deckt.','Eine Figur ist nur so sicher wie ihr Verteidiger. Nimm ihn weg und die andere hängt.'],
 umwandlung:['Umwandlung','Der Bauer wird zur Dame.','Ein Bauer auf der siebten Reihe ist fast eine Dame wert. Suche nach Zügen, die das Umwandlungsfeld freiräumen.'],
 stillerzug:['Stiller Zug','Kein Schach, kein Schlagen, trotzdem gewinnt er.','Wenn Schachs und Schlagzüge nichts bringen, suche nach einer Drohung, gegen die es keine Abwehr gibt.'],
 endspiel:['Endspieltaktik','Kombinationen mit wenigen Figuren.','Im Endspiel zählen Freibauern, aktive Könige und Gabeln. Rechne genau, jeder Zug zählt.']};
export const ENDSPIELE=[
 {id:'dame',n:'Matt mit der Dame',f:'8/8/8/4k3/8/8/8/3QK3 w - - 0 1',z:'matt',st:1,t:['Halte die Dame einen Springerzug vom König entfernt. So wird sein Käfig immer kleiner.','Steht er am Rand, hol deinen eigenen König dazu.','Achtung Patt: Lass ihm immer ein Feld, bis es Matt ist.']},
 {id:'zweituerme',n:'Matt mit zwei Türmen',f:'8/8/8/4k3/8/8/8/R3K2R w - - 0 1',z:'matt',st:1,t:['Die Treppe: Ein Turm sperrt eine Reihe, der andere gibt Schach auf der nächsten.','Kommt der König zu nah, wechselst du mit dem Turm weit zur anderen Seite.']},
 {id:'turm',n:'Matt mit einem Turm',f:'8/8/8/4k3/8/8/8/R3K3 w - - 0 1',z:'matt',st:2,t:['Sperre den König mit dem Turm in ein Rechteck.','Bringe deinen König gegenüber. Stehen sich die Könige gegenüber, gib Schach und dränge ihn eine Reihe zurück.','Wenn du nicht weiterkommst: Wartezug mit dem Turm.']},
 {id:'quadrat',n:'Die Quadratregel',f:'8/8/8/8/P4k2/8/8/7K w - - 0 1',z:'dame',st:1,t:['Zeichne ein Quadrat vom Bauern bis zur letzten Reihe.','Kommt der gegnerische König nicht hinein, läuft der Bauer allein durch.']},
 {id:'opposition',n:'König und Bauer: Opposition',f:'8/4k3/8/8/4K3/8/4P3/8 w - - 0 1',z:'dame',st:2,t:['Der König geht voran, der Bauer folgt.','Opposition heißt: Die Könige stehen sich mit einem Feld Abstand gegenüber und der Gegner muss ziehen.','Behalte den Bauernzug als Reserve, um die Opposition zu gewinnen.']},
 {id:'bauernremis',n:'König gegen Bauer: Remis halten',f:'8/4k3/8/4PK2/8/8/8/8 b - - 0 1',z:'remis',st:2,t:['Bleib vor dem Bauern.','Musst du zurück, geh immer gerade nach hinten, nie schräg.','Rückt sein König vor, stellst du dich ihm genau gegenüber.']},
 {id:'durchbruch',n:'Bauerndurchbruch',f:'8/ppp5/8/PPP5/8/6k1/8/6K1 w - - 0 1',z:'dame',st:2,t:['Drei gegen drei Bauern: Der mittlere geht zuerst.','Opfere zwei Bauern, damit der dritte durchläuft.']},
 {id:'freibauer',n:'Der entfernte Freibauer',f:'8/5pkp/6p1/8/P7/6P1/5PKP/8 w - - 0 1',z:'dame',st:2,t:['Dein a-Bauer lockt den gegnerischen König weg.','Während er den Bauern holt, frisst dein König die anderen.']},
 {id:'damebauer',n:'Dame gegen Bauer auf der 2. Reihe',f:'7K/8/8/8/Q7/8/3pk3/8 w - - 0 1',z:'matt',st:3,t:['Gib Schach, bis der König vor seinen Bauern muss.','In diesem Moment kommt dein König einen Schritt näher. Wiederhole das.']},
 {id:'lucena',n:'Turmendspiel: Lucena (gewinnen)',f:'1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',z:'dame',st:3,t:['Vertreibe zuerst den König mit Td1+.','Stell deinen Turm auf die vierte Reihe: Das ist die Brücke.','Komm mit dem König heraus und blocke die Schachs mit dem Turm.']},
 {id:'philidor',n:'Turmendspiel: Philidor (Remis)',f:'4k3/R7/1r6/3KP3/8/8/8/8 b - - 0 1',z:'remis',st:3,t:['Halte deinen Turm auf der sechsten Reihe, damit der König nicht vorkommt.','Sobald der Bauer auf die sechste Reihe zieht, geh mit dem Turm weit nach unten.','Dann gibst du Schachs von hinten.']}];
// Etappen: [Text, Zähler, Ziel, Reiter]
export const WEG=[
 {elo:800,t:'Nichts mehr einstellen',d:'Unter 800 entscheidet, wer weniger Figuren verschenkt.',a:[['Matt in 1','m:matt1',20,'taktik'],['Ungedeckte Figuren','m:haengend',20,'taktik'],['Eröffnungsvarianten gelernt','o',3,'eroeffnungen'],['Dame- und Turmmatt','e:dame,zweituerme',2,'endspiele'],['Emil oder stärker schlagen','b:400',1,'spielen']]},
 {elo:1000,t:'Die wichtigsten Waffen',d:'Gabel, Fesselung und ein festes Eröffnungsrepertoire.',a:[['Gabeln','m:gabel',20,'taktik'],['Fesselungen','m:fesselung',20,'taktik'],['Eröffnungsvarianten gelernt','o',8,'eroeffnungen'],['Turmmatt und Quadratregel','e:turm,quadrat',2,'endspiele'],['Karl oder stärker schlagen','b:800',2,'spielen']]},
 {elo:1200,t:'Kombinationen rechnen',d:'Jetzt musst du zwei Züge voraussehen.',a:[['Matt in 2','m:matt2',30,'taktik'],['Abzüge','m:abzug',15,'taktik'],['Eröffnungsvarianten gelernt','o',14,'eroeffnungen'],['Bauernendspiele','e:opposition,bauernremis',2,'endspiele'],['Nora oder stärker schlagen','b:1000',3,'spielen']]},
 {elo:1400,t:'Fehler verstehen',d:'Analysiere deine Partien. Dort steckt der größte Fortschritt.',a:[['Opfer','m:opfer',25,'taktik'],['Partien analysiert','a',8,'spielen'],['Eröffnungsvarianten gelernt','o',22,'eroeffnungen'],['Durchbruch und Freibauer','e:durchbruch,freibauer',2,'endspiele'],['Otto oder stärker schlagen','b:1200',3,'spielen']]},
 {elo:1500,t:'Alles zusammen',d:'Repertoire sitzt, Taktik sitzt, Turmendspiele sitzen.',a:[['Taktikaufgaben insgesamt','t',400,'taktik'],['Eröffnungsvarianten gelernt','o',30,'eroeffnungen'],['Turmendspiele','e:lucena,philidor',2,'endspiele'],['Mila oder stärker schlagen','b:1400',3,'spielen'],['Vera schlagen','b:1500',2,'spielen']]}];
// Empfohlenes Repertoire für den Start
export const START_REP=['italienisch','londoner','carokann','slawisch'];
