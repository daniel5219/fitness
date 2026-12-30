// Der Trainer: macht aus Stellung, Zug und Stockfish-Zahlen verständliche deutsche Erklärungen.
import {Chess} from './chess.js';
export const V={p:1,n:3,b:3,r:5,q:9,k:0};
const NAME={p:'Bauer',n:'Springer',b:'Läufer',r:'Turm',q:'Dame',k:'König'};
const op=c=>c=='w'?'b':'w';
export const de=s=>s.replace(/[NBRQ]/g,c=>({N:'S',B:'L',R:'T',Q:'D'}[c]));
export const uz=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
export const uciVon=m=>m.from+m.to+(m.promotion||'');
export const gew=cp=>50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,cp))))-1);
const xy=s=>[s.charCodeAt(0)-97,+s[1]-1],sq=(x,y)=>x<0||y<0||x>7||y>7?null:'abcdefgh'[x]+(y+1);
// Wortformen: Fall n/a/d, wessen: 'd' dein, 'g' gegnerisch, 'x' nur Artikel
function wort(t,fall,wes){const f=t=='q';const n=NAME[t]+(t=='p'&&fall!='n'?'en':'').replace('en','n');const N=t=='p'&&fall!='n'?'Bauern':NAME[t];
  if(wes=='d')return(f?{n:'deine',a:'deine',d:'deiner'}:{n:'dein',a:'deinen',d:'deinem'})[fall]+' '+N;
  const a=(f?{n:'die',a:'die',d:'der'}:{n:'der',a:'den',d:'dem'})[fall];
  return wes=='g'?a+' '+((f&&fall!='d')||(!f&&fall=='n')?'gegnerische':'gegnerischen')+' '+N:a+' '+N}
const gross=s=>s[0].toUpperCase()+s.slice(1);
const und=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a.at(-1);
const figuren=c=>c.board().flat().filter(Boolean);
export const material=(c,f)=>figuren(c).reduce((s,p)=>s+(p.color==f?1:-1)*V[p.type],0);
// Stellung mit der anderen Seite am Zug, null wenn regelwidrig
export function dreh(fen){const p=fen.split(' ');p[1]=op(p[1]);p[3]='-';try{const c=new Chess(p.join(' '));const k=figuren(c).find(q=>q.type=='k'&&q.color!=c.turn());return c.attackers(k.square,c.turn()).length?null:c}catch{return null}}
const amZug=(fen,f)=>fen.split(' ')[1]==f?new Chess(fen):dreh(fen);
function see(c,to){const ms=c.moves({verbose:true}).filter(m=>m.to==to&&m.captured);if(!ms.length)return 0;const m=ms.reduce((a,b)=>V[b.piece]+(b.piece=='k'?50:0)<V[a.piece]+(a.piece=='k'?50:0)?b:a);c.move(m);const g=V[m.captured]-see(c,to);c.undo();return Math.max(0,g)}
const gewinn=(c,m)=>{c.move(m);const g=(m.captured?V[m.captured]:0)+(m.promotion?V[m.promotion]-1:0)-see(c,m.to);c.undo();return g};
// Was könnte Farbe f sofort gewinnen? je Zielfeld das Beste
export function drohungen(fen,f){const c=amZug(fen,f);if(!c)return[];const r=new Map();for(const m of c.moves({verbose:true})){if(m.san.includes('#')){r.set('matt',{m,g:99,matt:true});continue}if(!m.captured&&!m.promotion)continue;const g=gewinn(c,m);if(g>=1&&(!r.has(m.to)||r.get(m.to).g<g))r.set(m.to,{m,g})}return[...r.values()].sort((a,b)=>b.g-a.g)}
const strahl=(c,s,typ)=>{const[x,y]=xy(s),r=[];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const gerade=!dx||!dy;if(typ=='r'&&!gerade||typ=='b'&&gerade)continue;const t=[];let i=x+dx,j=y+dy,q;while(q=sq(i,j)){const p=c.get(q);if(p){t.push({...p,square:q});if(t.length==2)break}i+=dx;j+=dy}r.push(t)}return r};
function fesselungen(c,s){const p=c.get(s);if(!p||!'brq'.includes(p.type))return[];return strahl(c,s,p.type).filter(([a,b])=>a&&b&&a.color!=p.color&&b.color!=p.color&&a.type!='k'&&a.type!='p'&&(b.type=='k'||b.type=='q'&&p.type!='q'&&a.type!='q'&&V[b.type]>V[a.type]))}
const offen=(c,x)=>{let w=0,b=0;for(let y=0;y<8;y++){const p=c.get(sq(x,y));if(p?.type=='p')p.color=='w'?w++:b++}return[w,b]};
const phase=c=>{const n=figuren(c).filter(p=>!'pk'.includes(p.type)).reduce((s,p)=>s+V[p.type],0);return n<=26?'end':c.moveNumber()<=12?'eroeff':'mitte'};
const heim={w:{n:['b1','g1'],b:['c1','f1']},b:{n:['b8','g8'],b:['c8','f8']}};
const unentwickelt=(c,f)=>['n','b'].flatMap(t=>heim[f][t].filter(s=>{const p=c.get(s);return p&&p.type==t&&p.color==f}).map(s=>({t,s})));
const rochiert=(c,f)=>{const k=figuren(c).find(p=>p.type=='k'&&p.color==f).square;return'abcgh'.includes(k[0])&&k[1]==(f=='w'?'1':'8')};
const frei=(c,s)=>{const p=c.get(s);const[x,y]=xy(s);const d=p.color=='w'?1:-1;for(let j=y+d;j>=0&&j<8;j+=d)for(const i of[x-1,x,x+1]){const q=sq(i,j)&&c.get(sq(i,j));if(q&&q.type=='p'&&q.color!=p.color)return false}return true};

// Was leistet dieser Zug? Liste {k: Art, p: Wichtigkeit, t: Satz}. ich = Farbe des Lernenden
export function merkmale(fen,u,ich,vorzug=null){
  const c0=new Chess(fen);let m;try{m=new Chess(fen).move(typeof u=='string'&&/^[a-h][1-8][a-h][1-8]/.test(u)?uz(u):u)}catch{return[]}
  const c1=new Chess(m.after),f=m.color,eig=f==ich,W=eig?'d':'g',G=eig?'g':'d';const R=[];const add=(k,p,t)=>R.push({k,p,t:gross(t)});
  const fig=(t,fall='n')=>wort(t,fall,W),ziel=(t,fall='a')=>wort(t,fall,G);const seins=eig?'dein':'sein';
  if(c1.isCheckmate()){add('matt',100,'das ist Schachmatt.');return R}
  if(c1.isStalemate()){add('patt',99,'das ist Patt, also Remis.');return R}
  const vorD=c0.isCheck()?[]:drohungen(fen,op(f)),nachD=drohungen(m.after,op(f)).filter(d=>!d.matt||1);
  const vorA=c0.isCheck()?[]:drohungen(fen,f),nachA=c1.isCheck()?[]:drohungen(m.after,f);
  if(c0.isCheck()){if(m.piece=='k'){const gd=m.captured?null:figuren(c1).filter(p=>p.color==f&&!'pk'.includes(p.type)&&c1.attackers(p.square,f).includes(m.to)&&c1.attackers(p.square,op(f)).length).sort((a,b)=>V[b.type]-V[a.type])[0];add('schachweg',70,`${fig('k')} geht aus dem Schach${gd?` und deckt dabei ${wort(gd.type,'a',W)} auf ${gd.square}`:''}.`)}else if(m.captured&&c0.attackers(figuren(c0).find(p=>p.type=='k'&&p.color==f).square,op(f)).includes(m.to))add('schachweg',72,`${fig(m.piece)} schlägt die Figur, die Schach gibt.`);else add('schachweg',70,`${fig(m.piece)} stellt sich dazwischen und beendet das Schach.`)}
  const g=m.captured||m.promotion?gewinn(c0,m):0;
  if(m.promotion)add('dame',90,`der Bauer wird zur ${m.promotion=='q'?'Dame':NAME[m.promotion]}.`);
  if(m.captured){const zur=vorzug&&vorzug.to==m.to&&vorzug.captured;
    if(zur&&Math.abs(V[vorzug.captured]-V[m.captured])<=1)add('zurueck',60,`${fig(m.piece)} schlägt zurück. Das Material ist damit wieder ${V[vorzug.captured]==V[m.captured]||V[vorzug.captured]+V[m.captured]==6?'ausgeglichen':'fast ausgeglichen'}.`);
    else if(g>=1)add('gewinnt',80+g,`${fig(m.piece)} schlägt auf ${m.to} ${ziel(m.captured)}${c0.attackers(m.to,op(f)).length?'. Selbst wenn zurückgeschlagen wird, bleibt ein Gewinn':m.captured=='p'?'. Er war nicht gedeckt':', und nichts deckt '+(m.captured=='q'?'sie':'ihn')}.`);
    else if(g==0)add('tausch',50,`${fig(m.piece)} schlägt auf ${m.to}. Das ist ein Tausch: ${NAME[m.piece]} gegen ${NAME[m.captured]}.`);
    else add('opfer',66,`das ist ein Opfer: ${fig(m.piece)} schlägt auf ${m.to}, obwohl zurückgeschlagen werden kann.${c1.attackers(m.to,op(f)).some(s=>c1.get(s).type=='k')?` Dafür wird der König ins Freie gezogen und kann nicht mehr rochieren.`:''}`)}
  else{const h=nachD.find(d=>d.m.to==m.to);if(h&&V[m.piece]>=3)add('haengt',64,`${fig(m.piece)} kann auf ${m.to} geschlagen werden.`)}
  if(m.flags.match(/[kq]/)){add('rochade',75,`Rochade: ${fig('k')} steht jetzt sicherer am Rand, und der Turm kommt ins Spiel.`);}
  // Verteidigung
  const mattWeg=vorD.some(d=>d.matt)&&!nachD.some(d=>d.matt);if(mattWeg)add('mattweg',88,'das verhindert ein sofortiges Matt.');
  const war=vorD.find(d=>d.m.to==m.from&&!d.matt);if(war&&!nachD.some(d=>d.m.to==m.to)&&m.piece!='k'&&!m.captured)add('rettet',72,`${fig(m.piece)} war auf ${m.from} angegriffen und steht jetzt sicher.`);
  const deckt=vorD.filter(d=>!d.matt&&d.m.to!=m.from&&d.m.captured&&!nachD.some(n=>n.m.to==d.m.to)&&c1.get(d.m.to)?.color==f);for(const d of deckt.slice(0,1)){const direkt=c1.attackers(d.m.to,f).includes(m.to);add('deckt',69,direkt?`das deckt ${wort(d.m.captured,'a',W)} auf ${d.m.to}, der sonst verloren ginge.`.replace(/(Dame auf ..), der/,'$1, die'):`das nimmt ${wort(d.m.captured,'d',W)} auf ${d.m.to} die Gefahr.`)}
  // Schach und Drohungen
  const ab=c1.isCheck()&&!c1.attackers(figuren(c1).find(p=>p.type=='k'&&p.color!=f).square,f).includes(m.to);
  const gt=nachZiel(c1,m,f);
  if(c1.isCheck()){const stark=gt.filter(t=>t.type!='k');if(stark.length&&!nachD.some(d=>d.m.to==m.to))add('gabel',86,`Schach und zugleich ein Angriff auf ${stark.map(t=>`${ziel(t.type)} auf ${t.square}`)[0]}. Beides auf einmal lässt sich kaum abwehren.`);else add('schach',ab?68:52,ab?'das ist ein Abzugsschach: Die Figur dahinter gibt Schach.':`das gibt Schach, ${eig?'der Gegner muss':'du musst'} sofort reagieren.`)}
  else{const neu=nachA.filter(d=>!vorA.some(v=>v.m.to==d.m.to&&v.g>=d.g));const mt=neu.find(d=>d.matt);if(mt)add('drohtmatt',87,`es droht sofort Matt mit ${de(mt.m.san)}.`);
    const nz=neu.filter(d=>!d.matt&&d.m.captured);const sicher=!nachD.some(d=>d.m.to==m.to);const von=nz.filter(d=>d.m.from==m.to&&d.g>=2);
    if(von.length>1&&sicher)add('gabel',85,`das ist eine Gabel: ${fig(m.piece)} greift ${und(von.slice(0,3).map(d=>`${ziel(d.m.captured)} auf ${d.m.to}`))} gleichzeitig an.`);
    else if(nz.length&&sicher){const d=nz[0];add('greift',d.g>=2?67:d.m.from==m.to?56:48,d.m.from==m.to?`${fig(m.piece)} greift ${ziel(d.m.captured)} auf ${d.m.to} an.`:`dadurch ist jetzt ${wort(d.m.captured,'n',G)} auf ${d.m.to} angegriffen${d.m.from!=m.from?` (${('von '+wort(d.m.piece,'d',W)).replace('von dem','vom')} auf ${d.m.from})`:''}.`)}}
  if(!nachD.some(d=>d.m.to==m.to))for(const[a,b]of fesselungen(c1,m.to)){const alt=strahl(c0,m.from,m.piece);if(!fesselungen(c0,m.from).some(([q,r])=>q.square==a.square&&r.square==b.square))add('fesselt',63,`das fesselt ${ziel(a.type)} auf ${a.square}: Zieht ${a.type=='q'?'sie':'er'} weg, steht ${wort(b.type,'n',G)} auf ${b.square} offen da.`)}
  const ph=phase(c0),H=heim[f];const mitte=['d4','e4','d5','e5'];
  if((m.piece=='n'||m.piece=='b')&&H[m.piece].includes(m.from)&&!m.captured){const k=mitte.filter(s=>c1.attackers(s,f).includes(m.to));const f7=f=='w'?'f7':'f2';const zf=m.piece=='b'&&strahlt(c1,m.to,f7);
    add('entwickelt',58,`${fig(m.piece)} kommt ins Spiel${zf?` und zielt auf ${f7}, das anfangs nur vom König gedeckt ist`:k.length?` und kontrolliert ${und(k)} im Zentrum`:''}.`)}
  if(m.piece=='p'&&!m.captured){const br=f=='w'?1:-1;
    if(mitte.includes(m.to)&&ph!='end')add('zentrum',57,`${fig('p')} auf ${m.to} beansprucht das Zentrum und nimmt ${eig?'dem Gegner':'dir'} Raum.`);
    for(const s of['c1','f1','c8','f8']){const p=c1.get(s);if(p?.type=='b'&&p.color==f&&ph!='end'){const n=z=>[...z.moves({square:s,verbose:true})].length;const a=amZug(fen,f),b=amZug(m.after,f);if(a&&b&&n(a)==0&&n(b)>0)add('oeffnet',46,`das macht den Weg frei für ${wort('b','a',W)} auf ${s}.`)}}
    const[x,y]=xy(m.to);const st=[sq(x-1,y+br),sq(x+1,y+br)].filter(Boolean);const zf=st.filter(s=>mitte.includes(s)&&!c1.get(s));const de1=st.filter(s=>c1.get(s)?.color==f&&c1.get(s).type=='p');const dr=st.filter(s=>c1.get(s)?.color==op(f)&&c1.get(s).type=='p');if(dr.length&&ph!='end'&&!R.some(r=>['greift','gabel'].includes(r.k)))add('druck',53,`der Bauer greift ${ziel('p')} auf ${dr[0]} an und stellt damit das ${eig?'gegnerische':'eigene'} Zentrum in Frage.`.replace('das eigene','dein'));
    if(de1.length&&ph!='end')add('stuetzt',47,`das stützt ${wort('p','a',W)} auf ${de1[0]}.`);else if(zf.length&&!mitte.includes(m.to)&&ph!='end'){const z=zf.find(q=>c1.get(q[0]+(f=='w'?'2':'7'))?.type=='p')||zf[0];const eigene=z[1]==(f=='w'?'4':'5');if(!eigene)add('seite',50,`der Bauer kämpft von der Seite um das Feld ${z}.`);else if(c1.get(z[0]+(f=='w'?'2':'7'))?.type=='p'&&c1.get(z[0]+(f=='w'?'2':'7')).color==f)add('bereit',45,`das bereitet den Bauernzug nach ${z} vor.`)}
    const luft=c1.isCheck()?null:st.filter(s=>c1.get(s)&&c1.get(s).color!=f&&V[c1.get(s).type]>=3);if(luft?.length&&!R.some(r=>['greift','gabel'].includes(r.k)))add('jagt',61,`der Bauer greift ${ziel(c1.get(luft[0]).type)} auf ${luft[0]} an.`);
    if('ah'.includes(m.to[0])&&'36'.includes(m.to[1])&&ph!='end'){const s=m.to[0]=='h'?(f=='w'?'g4':'g5'):(f=='w'?'b4':'b5');add('nimmt',43,`das nimmt ${eig?'den gegnerischen':'deinen'} Figuren das Feld ${s}.`)}
    if(frei(c1,m.to)&&ph=='end')add('freibauer',59,`${fig('p')} ist ein Freibauer: Kein gegnerischer Bauer kann ihn mehr aufhalten.`)}
  if(m.piece=='r'&&!m.captured){const[w,b]=offen(c1,xy(m.to)[0]);if(m.from[0]!=m.to[0]){if(!w&&!b)add('linie',55,`der Turm steht auf der offenen ${m.to[0]}-Linie, da hat er freie Bahn.`);else if(!(f=='w'?w:b))add('linie',49,`der Turm steht auf der halboffenen ${m.to[0]}-Linie und drückt auf den Bauern.`);else if('de'.includes(m.to[0])&&ph!='end')add('linie',42,`der Turm stützt das Zentrum von hinten.`)}if(m.to[1]==(f=='w'?'7':'2'))add('siebte',54,'der Turm auf der vorletzten Reihe greift Bauern an und sperrt den König ein.')}
  if(m.piece=='k'&&ph=='end'&&!c0.isCheck())add('koenig',44,'im Endspiel ist der König eine starke Figur und gehört nach vorn.');
  if(m.piece=='n'&&!H.n.includes(m.from)&&!m.captured){const k=mitte.filter(s=>c1.attackers(s,f).includes(m.to));if(mitte.includes(m.to))add('vorposten',51,`der Springer steht zentral auf ${m.to} und wirkt in alle Richtungen.`);else if('ah'.includes(m.to[0]))add('rand',20,'der Springer steht am Rand und hat dort wenig Felder.');else if(k.length>1)add('springer',41,`der Springer kontrolliert von ${m.to} aus ${und(k)}.`)}
  if(m.piece=='q'&&!m.captured&&!R.length)add('dame1',30,`die Dame sucht auf ${m.to} ein aktiveres Feld.`);
  if(m.piece=='b'&&!H.b.includes(m.from)&&!m.captured&&!R.length)add('laeufer',30,`der Läufer wechselt nach ${m.to} auf eine andere Diagonale.`);
  if(!R.length)add('still',10,'ein ruhiger Zug, der die Stellung verbessert, ohne direkt etwas zu drohen.');
  return R.sort((a,b)=>b.p-a.p)}
function strahlt(c,s,z){const[x,y]=xy(s),[u,v]=xy(z);if(Math.abs(x-u)!=Math.abs(y-v))return false;const dx=Math.sign(u-x),dy=Math.sign(v-y);for(let i=x+dx,j=y+dy;i!=u;i+=dx,j+=dy)if(c.get(sq(i,j)))return false;return true}
function nachZiel(c1,m,f){return figuren(c1).filter(p=>p.color!=f&&c1.attackers(p.square,f).includes(m.to)&&(p.type=='k'||p.type!='p'&&(V[p.type]>V[c1.get(m.to).type]||!c1.attackers(p.square,p.color).length)))}
export const saetze=(fen,u,ich,n=2,vorzug)=>{const r=merkmale(fen,u,ich,vorzug);const hoch=r[0]?.p||0;return r.filter((x,i)=>i==0||x.p>=40&&x.k!='schach'||hoch<40).slice(0,n).map(x=>x.t).join(' ')};

// Bewertung in Worten, cp aus Sicht des Lernenden
export function worte(cp,matt){if(matt)return matt>0?`Du setzt in ${matt} ${matt==1?'Zug':'Zügen'} matt`:`Der Gegner setzt in ${-matt} ${matt==-1?'Zug':'Zügen'} matt`;const a=Math.abs(cp),w=cp>0?'du stehst':'der Gegner steht';if(a<35)return'Die Stellung ist ausgeglichen';if(a<90)return gross(w)+' etwas besser';if(a<200)return gross(w)+' deutlich besser';if(a<450)return gross(w)+' klar auf Gewinn';return gross(w)+' haushoch auf Gewinn'}
export const zahl=(cp,matt)=>matt?(matt>0?'':'-')+'M'+Math.abs(matt):(cp>=0?'+':'-')+(Math.abs(cp)/100).toFixed(1).replace('.',',');
export function sanfolge(fen,pv,n=6){const c=new Chess(fen);const r=[];for(const u of pv.slice(0,n)){try{const w=c.turn()=='w',nr=c.moveNumber();const m=c.move(uz(u));r.push((w?nr+'. ':r.length?'':nr+'... ')+de(m.san))}catch{break}}return r.join(' ')}
// Materialänderung entlang der Hauptvariante (aus Sicht ich), endet nicht mitten im Tausch
export function ertrag(fen,pv,ich,n=8){const c=new Chess(fen);const m0=material(c,ich);let r=0,i=0;for(const u of pv.slice(0,n)){let m;try{m=c.move(uz(u))}catch{break}i++;const d=material(c,ich)-m0;if(!m.captured||i==pv.length||i==n){const nx=c.isGameOver()?0:see(c,m.to);r=d+(c.turn()==ich?1:-1)*0-(m.color==ich?nx:-nx)*(m.captured?1:0)}}return r}
const bauern=n=>({1:'einen Bauern',2:'Material im Wert von zwei Bauern',3:'eine Figur',4:'eine Figur und einen Bauern',5:'einen Turm',9:'die Dame'})[n]||`Material im Wert von ${n} Punkten`;

export const ARTEN={brillant:'Brillant',grossartig:'Großartig',buch:'Buchzug',best:'Bester Zug',stark:'Sehr gut',gut:'Gut',ungenau:'Ungenau',verpasst:'Chance verpasst',fehler:'Fehler',patzer:'Grober Fehler'};
export const ZEI={brillant:'!!',grossartig:'!',buch:'B',best:'★',stark:'✓✓',gut:'✓',ungenau:'?!',verpasst:'✕',fehler:'?',patzer:'??'};
export const GUTE=['brillant','grossartig','best','stark','gut','buch'],SCHLIMM=['ungenau','verpasst','fehler','patzer'];
export const artVon=(dw,best)=>best?'best':dw<1.5?'stark':dw<5?'gut':dw<10?'ungenau':dw<19?'fehler':'patzer';
// Allgemeine Eröffnungsfehler eines Zuges
function schwaechen(fen,m,ich,verl){const c0=new Chess(fen),c1=new Chess(m.after);const r=[];if(phase(c0)=='eroeff'){
    const h=ich=='w'?'1':'8',sf=ich=='w'?'3':'6';
    for(const[a,b]of[['g','f'],['b','c']])if(m.to==b+sf&&m.piece!='n'&&!m.captured&&c1.get(a+h)?.type=='n'&&c1.get(a+h).color==ich&&!(m.piece=='p'&&b=='c'))r.push(`${gross(wort(m.piece,'n','d'))} steht auf ${m.to} deinem Springer im Weg. Das ist sein bestes Feld.`);
    if(m.piece=='p'&&m.from[0]=='f'&&!rochiert(c0,ich)&&!m.captured)r.push('Der f-Bauer schützt deinen König. Rückt er früh vor, öffnen sich Wege zu ihm.');
    if(m.piece=='n'&&'ah'.includes(m.to[0])&&!m.captured)r.push('Am Rand erreicht der Springer nur halb so viele Felder wie in der Mitte.');
    if(!m.captured&&!c1.isCheck())for(const q of['c'+h,'f'+h]){const b=c0.get(q);if(b?.type=='b'&&b.color==ich&&q!=m.from&&c1.get(q)){const n=z=>z?z.moves({square:q}).length:0;const z0=n(amZug(fen,ich)),z1=n(amZug(m.after,ich));if(z0>0&&z1==0)r.push(`Damit sperrst du deinen Läufer auf ${q} ein.`)}}
    const un=unentwickelt(c1,ich);
    if(m.piece=='q'&&!m.captured&&un.length>=3)r.push('Die Dame kommt zu früh heraus. Der Gegner kann sie angreifen und dabei seine Figuren entwickeln.');
    if(m.piece=='k'&&!m.flags.match(/[kq]/)&&!c0.isCheck()&&/[KQ]/.test(ich=='w'?fen.split(' ')[2]:fen.split(' ')[2].toUpperCase().replace(/[^KQ]/g,'')))r.push('Mit diesem Königszug verlierst du das Recht zu rochieren.');
    if('nb'.includes(m.piece)&&verl?.some(v=>v.color==ich&&v.to==m.from)&&!m.captured&&un.length>=2&&!drohungen(fen,op(ich)).some(d=>d.m.to==m.from))r.push('Du ziehst dieselbe Figur noch einmal, während andere noch auf dem Startfeld stehen. In der Eröffnung soll möglichst jeder Zug eine neue Figur ins Spiel bringen.');
    if(m.piece=='p'&&'abgh'.includes(m.to[0])&&un.length>=3&&!m.captured)r.push('Randbauern helfen in der Eröffnung wenig. Zentrum, Figuren und Rochade sind wichtiger.')}
  if(m.piece=='p'&&rochiert(c0,ich)){const k=figuren(c0).find(p=>p.type=='k'&&p.color==ich).square;if(Math.abs(xy(k)[0]-xy(m.from)[0])<=1&&'fgh'.includes(m.from[0]))r.push('Der Bauernzug reißt ein Loch in den Schutz vor deinem König. Bauern können nicht zurück.')}
  return r}
/* Urteil über einen Zug des Lernenden.
   vorher: Stockfish-Linien vor dem Zug (cp aus Sicht des Ziehenden), nachher: {cp,matt,pv} nach dem Zug aus Sicht des Lernenden, pv beginnt mit der Antwort */
export function urteil({fen,uci,ich,vorher,nachher,verl=[],buch=false}){
  vorher=vorher.filter((l,i)=>vorher.findIndex(k=>k.pv[0]==l.pv[0])==i);
  const c0=new Chess(fen);const m=new Chess(fen).move(uz(uci));const c1=new Chess(m.after);const B=vorher[0];const best=B.pv[0]==uci;
  const cpN=c1.isCheckmate()?10000:c1.isGameOver()?0:nachher.cp;const dw=best?0:Math.max(0,gew(B.cp)-gew(cpN));let art=artVon(dw,best||c1.isCheckmate());if(buch&&dw<6&&!best)art='buch';if(nachher.matt<0&&!(B.matt<0)&&nachher.matt>-8)art='patzer';
  const vz=verl.at(-1),F=merkmale(fen,uci,ich,vz);let grund=null;
  const zwei=vorher.find(l=>l.pv[0]!=uci),san2=zwei&&de(new Chess(fen).move(uz(zwei.pv[0])).san);
  if(!c1.isGameOver()&&(best||dw<1.5)&&gew(cpN)>=42){
    if(F.some(x=>x.k=='opfer')&&m.piece!='p'&&(!zwei||gew(zwei.cp)<92)){art='brillant';grund=`Du gibst Material her, und trotzdem ist es ${best?'der beste Zug':'einer der besten Züge'}. So etwas zu sehen ist schwer.`}
    else if(best&&zwei&&gew(B.cp)-gew(zwei.cp)>=10&&!(m.captured&&vz?.to==m.to&&vz?.captured)&&c0.moves().length>3){art='grossartig';grund=`Nur dieser Zug ist hier richtig stark. Schon der zweitbeste, ${san2}, ist deutlich schlechter.`}
    else if(best&&zwei&&gew(B.cp)-gew(zwei.cp)>=3)grund=`Der zweitbeste Zug, ${san2}, ist etwas schwächer.`}
  if(['fehler','patzer'].includes(art)&&gew(cpN)>=45&&(B.matt>0||gew(B.cp)>=70))art='verpasst';
  const U={art,grund,titel:c1.isCheckmate()?'Schachmatt':ARTEN[art],san:de(m.san),dw,cp:cpN,matt:c1.isCheckmate()?0:nachher.matt,gut:[],schlecht:[],besser:null,best:B.pv[0]};
  const schlimm=['fehler','patzer','verpasst'].includes(art);
  U.gut=F.filter(x=>!['haengt','still','rand'].includes(x.k)&&(!SCHLIMM.includes(art)||x.p>=40)&&!(schlimm&&['opfer','greift','gabel'].includes(x.k))).slice(0,schlimm?1:3).map(x=>x.t);if(!U.gut.length&&GUTE.includes(art))U.gut=[saetze(fen,uci,ich,1,vz)];
  if(!best&&!c1.isGameOver()&&dw>=1.5){
    const r1=nachher.pv?.[0];const e=nachher.pv?ertrag(m.after,nachher.pv,ich):0,eb=ertrag(fen,B.pv,ich);const g0=m.captured?V[m.captured]:0;const netto=e+g0;
    if(nachher.matt<0&&!(B.matt<0))U.schlecht.push(`Damit läufst du in ein Matt in ${-nachher.matt} ${nachher.matt==-1?'Zug':'Zügen'}: ${sanfolge(m.after,nachher.pv,7)}.`);
    if(r1&&dw>=5){const rm=new Chess(m.after).move(uz(r1));const rf=merkmale(m.after,r1,ich,m).filter(x=>!['still','zurueck'].includes(x.k)).slice(0,2).map(x=>x.t).join(' ');
      if(rm.captured&&(netto<=-1||dw>=10)&&!(nachher.matt<0)){const z=rm.to;const P=c1.get(z)||{type:rm.captured};
        if(z==m.to&&m.captured==undefined)U.schlecht.push(`${gross(wort(P.type,'n','d'))} steht auf ${z} nicht sicher: ${c1.attackers(z,ich).length?'Er ist zwar gedeckt, aber der Angreifer ist weniger wert oder in der Überzahl':'Er ist dort ungedeckt'}.`.replace(/Er ist (zwar|dort)/,P.type=='q'?'Sie ist $1':'Er ist $1'));
        else if(z!=m.to){const vorher=drohungen(fen,op(ich)).some(d=>d.m.to==z);const deckte=c0.attackers(z,ich).includes(m.from);
          U.schlecht.push(vorher?`${gross(wort(P.type,'n','d'))} auf ${z} war schon vorher angegriffen. Das hättest du zuerst lösen müssen.`:deckte?`${gross(wort(m.piece,'n','d'))} hat bisher ${wort(P.type,'a','d')} auf ${z} gedeckt. Durch den Zug fehlt dieser Schutz.`:`${gross(wort(P.type,'n','d'))} auf ${z} wird jetzt zum Ziel.`)}}
      if(!(nachher.matt<0))U.schlecht.push(`Der Gegner antwortet am besten ${de(rm.san)}. ${rf}${netto<=-1?` ${netto==-2&&m.captured=='p'?'Unterm Strich gibst du eine Figur für einen Bauern her':'Am Ende verlierst du dabei '+bauern(-netto)}.`:''}`.trim())}
    const chance=B.matt>0&&!(nachher.matt>0)?`Du hattest ein Matt in ${B.matt} ${B.matt==1?'Zug':'Zügen'} auf dem Brett.`:eb>=2&&eb-Math.max(0,netto)>=2?`Du hättest ${bauern(eb)} gewinnen können.`:null;if(chance)U.schlecht.unshift(chance);
    if(dw>=1.5){const sw=schwaechen(fen,m,ich,verl).slice(0,2);if(netto<=-1||nachher.matt<0)U.schlecht.push(...sw.slice(0,1));else U.schlecht.unshift(...sw)}
    if(!U.schlecht.length)U.schlecht.push(dw<5?'Der Unterschied ist klein. Es gab nur eine noch etwas genauere Fortsetzung.':'Der Zug verschenkt etwas, weil er weniger bewirkt als der beste Zug.');
    U.besser={uci:B.pv[0],san:de(new Chess(fen).move(uz(B.pv[0])).san),t:saetze(fen,B.pv[0],ich,3,vz),pv:B.pv}}
  U.gleich=!best&&dw<1.5&&!c1.isGameOver()?{uci:B.pv[0],san:de(new Chess(fen).move(uz(B.pv[0])).san)}:null;
  U.optionen=vorher.filter(l=>l.pv[0]!=uci&&!(U.besser&&l.pv[0]==U.besser.uci)&&gew(B.cp)-gew(l.cp)<10).slice(0,3).map(l=>({uci:l.pv[0],san:de(new Chess(fen).move(uz(l.pv[0])).san),t:saetze(fen,l.pv[0],ich,2,vz),cp:l.cp,matt:l.matt,pv:l.pv}));
  U.wort=c1.isCheckmate()?'Schachmatt. Du hast gewonnen':c1.isGameOver()?'Remis':worte(cpN,U.matt);return U}
// Was will der Gegner und worauf muss man achten? fen: Lernender am Zug. null: Stockfish-Linie, wenn der Gegner noch einmal ziehen dürfte (cp aus seiner Sicht)
export function achtung({fen,ich,linien=[],nul=null,letzter=null}){const c=new Chess(fen),r=[];if(c.isGameOver())return r;
  const D=drohungen(fen,op(ich));const jetzt=linien[0]?.cp??0;
  if(c.isCheck())r.push({k:'gefahr',t:'Du stehst im Schach. Prüfe alle drei Möglichkeiten: Angreifer schlagen, etwas dazwischenstellen oder mit dem König gehen.'});
  else{const mt=D.find(d=>d.matt);if(mt)r.push({k:'gefahr',t:`Achtung, es droht Matt mit ${de(mt.m.san)}!`,z:uciVon(mt.m)});
    const s=D.filter(d=>!d.matt&&d.m.captured);for(const d of s.slice(0,2))r.push({k:'gefahr',t:`${gross(wort(d.m.captured,'n','d'))} auf ${d.m.to} ist in Gefahr. Der Gegner droht ${de(d.m.san)}.`,z:uciVon(d.m)});
    if(!r.length&&nul&&nul.cp+jetzt>=130){const q=dreh(fen);if(q){const m=q.move(uz(nul.pv[0]));const t=merkmale(dreh(fen).fen(),nul.pv[0],ich).slice(0,1).map(x=>x.t).join('');r.push({k:'gefahr',t:`Der Gegner hat etwas vor: ${de(m.san)}. ${t}`,z:nul.pv[0]})}}}
  const ch=linien[0]&&(linien[0].matt>0||(ertrag(fen,linien[0].pv,ich)>=2&&jetzt>=120&&(!linien[1]||gew(jetzt)-gew(linien[1].cp)>6)));
  if(ch)r.push({k:'chance',t:linien[0].matt>0?'Hier gibt es ein erzwungenes Matt für dich. Such nach Schachs!':'Der Gegner hat dir eine Chance gelassen. Prüfe alle Schachs und Schlagzüge, bevor du ziehst.'});
  if(r.length<2){const ph=phase(c);if(ph=='eroeff'){const un=unentwickelt(c,ich);if(un.length)r.push({k:'plan',t:`Noch auf dem Startfeld: ${und(un.map(x=>`${NAME[x.t]} ${x.s}`))}. ${rochiert(c,ich)?'':'Und denk an die Rochade.'}`.trim()});else if(!rochiert(c,ich)&&/[KQ]/.test(ich=='w'?fen.split(' ')[2]:fen.split(' ')[2].replace(/[KQ]/g,'').toUpperCase()))r.push({k:'plan',t:'Deine Figuren sind draußen. Jetzt gehört der König per Rochade in Sicherheit.'});else r.push({k:'plan',t:'Die Entwicklung ist fertig. Such dir einen Plan: Türme auf offene Linien und die schlechteste Figur verbessern.'})}
    else if(ph=='mitte'){const tu=figuren(c).filter(p=>p.color==ich&&p.type=='r');const ol=[...Array(8).keys()].filter(x=>!offen(c,x)[0]&&!offen(c,x)[1]);const leer=ol.find(x=>!tu.some(t=>xy(t.square)[0]==x));r.push({k:'plan',t:tu.length&&leer!=null?`Die ${'abcdefgh'[leer]}-Linie ist offen. Ein Turm steht dort sehr gut.`:'Frag dich vor jedem Zug: Was droht der Gegner? Welche meiner Figuren steht am schlechtesten?'})}
    else r.push({k:'plan',t:'Endspiel: Bring den König nach vorn, schaffe einen Freibauern und stell Türme hinter Freibauern.'})}
  return r}

const HINWEIS={gewinnt:'Du kannst Material gewinnen.',gabel:'Es gibt einen Doppelangriff.',matt:'Es gibt ein Matt!',mattweg:'Dir droht ein Matt. Verhindere es.',drohtmatt:'Du kannst Matt drohen.',rochade:'Denk an die Sicherheit deines Königs.',rettet:'Eine deiner Figuren ist in Gefahr. Bring sie in Sicherheit.',deckt:'Etwas von dir braucht Schutz.',entwickelt:'Bring eine neue Figur ins Spiel.',zentrum:'Kämpfe um das Zentrum.',greift:'Du kannst etwas angreifen.',jagt:'Vertreib eine gegnerische Figur.',druck:'Greif das gegnerische Zentrum an.',fesselt:'Eine Fesselung ist möglich.',zurueck:'Schlag zurück.',tausch:'Ein Tausch ist gut für dich.',opfer:'Trau dich, etwas zu opfern.',schach:'Such nach einem Schach.',oeffnet:'Mach einer Figur den Weg frei.',stuetzt:'Stütze dein Zentrum.',bereit:'Bereite einen Vorstoß im Zentrum vor.',seite:'Kämpfe von der Seite um das Zentrum.',linie:'Ein Turm braucht eine gute Linie.',nimmt:'Nimm dem Gegner ein wichtiges Feld.'};
export const hinweis=(fen,u,ich,vz)=>HINWEIS[merkmale(fen,u,ich,vz)[0]?.k]||'Verbessere deine Stellung in Ruhe.';
// Züge, die so kein Mensch spielt (Figur ohne Grund auf ein bewachtes Feld): in Lektionen nicht als "typischer Fehler" zeigen.
export function absurd(fen,uci){const c=new Chess(fen),m=c.move(uz(uci));if(m.piece=='p'||m.piece=='k'||c.isCheck())return false;const g=m.color=='w'?'b':'w';const an=c.attackers(m.to,g);if(!an.length)return false;
  const klein=Math.min(...an.map(q=>V[c.get(q).type]||99)),gedeckt=c.attackers(m.to,m.color).length>0;const verlust=V[m.piece]-(gedeckt?klein:0);return verlust-(m.captured?V[m.captured]:0)>=(m.captured?(m.piece=='q'?4:9):2)}
// Begründung ohne Aussage: nur eine normale Antwort des Gegners.
export const leer=u=>u.schlecht.length<2&&!/schlägt|greif|Schach|matt|droh|gewinn|verlier|fessel|Gabel|Angriff|König|sperrst|im Weg|Zentrum/i.test(u.schlecht.join(' '));
