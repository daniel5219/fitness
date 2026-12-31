import {Chess} from './chess.js';
import {Board} from './brett.js';
import {denk,start as motorStart,STUFEN,botZug} from './motor.js';
import {MOTIVE,ENDSPIELE,WEG,START_REP} from './inhalt.js';
import TEXT from './eroeffnungen.js';
import {init,lektion,ueben,trainer,vorschau,vende,fragen,erklaertAusfuehrlich,beurteile,notiz,kurzUrteil} from './lernen.js';

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const de=s=>s.replace(/[NBRQ]/g,c=>({N:'S',B:'L',R:'T',Q:'D'}[c]));
const uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const tag=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plusTage=n=>{const d=new Date();d.setDate(d.getDate()+n);return tag(d)};
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const zug=(c,u)=>{try{return c.move(u)}catch{return null}};
const san=(fen,u)=>{const c=new Chess(fen);const m=zug(c,uci(u));return m?de(m.san):u};
const key=fen=>fen.split(' ').slice(0,3).join(' ');

// ---------- Eröffnungen einlesen ----------
const EROEFF=[];{let o;for(const l of TEXT.split('\n')){
  if(l[0]=='#'){const[id,s,eco,st,n,d]=l.slice(2).split(' | ');o={id,s,eco,st:+st,n,d,ideen:[],lin:[]};EROEFF.push(o)}
  else if(l[0]=='+')o.ideen.push(l.slice(2));
  else if(l[0]=='>'){const i=l.search(/: (?=(e4|d4|c4|b3|f4|f3|Nf3) )/);const z=[];for(const[,k,m]of l.slice(i+2).matchAll(/\{([^}]*)\}|(\S+)/g))m?z.push({s:m,k:''}):z.at(-1).k=k;o.lin.push({id:o.id+'/'+o.lin.length,n:l.slice(2,i),z})}}}
// Gleiche Züge in gleicher Stellung teilen sich die Erklärung; Reste bekommen einen kurzen Standardsatz.
const KOM=new Map();function erklaert(o){for(const l of o.lin){if(l.fertig)continue;const c=new Chess();for(const z of l.z){const k=key(c.fen());const m=c.move(z.s);z.at=k+z.s;z.std=m.flags.match(/[kq]/)?'Der König kommt in Sicherheit und der Turm ins Spiel.':m.san.includes('#')?'Matt.':m.captured?'Schlagen und das Material im Gleichgewicht halten.':m.san.includes('+')?'Schach, der Gegner muss reagieren.':'nb'.includes(m.piece)?'Entwickelt eine Figur auf ein aktives Feld.':m.piece=='p'?'dec'.includes(m.to[0])?'Kampf um das Zentrum.':'Stützt die Stellung und öffnet Linien.':m.piece=='q'?'Die Dame rückt auf ein besseres Feld.':m.piece=='r'?'Der Turm kommt auf eine wirksame Linie.':'Der König weicht aus.'}l.fertig=true}}
function kommentar(z,o){if(z.k)return z.k;if(!KOM.size)for(const x of EROEFF){if(x.eco=='-')continue;erklaert(x);for(const l of x.lin)for(const y of l.z)if(y.k&&!KOM.has(x.s+y.at))KOM.set(x.s+y.at,y.k)}erklaert(o);return KOM.get(o.s+z.at)||z.std}
const LIN=new Map(EROEFF.flatMap(o=>o.lin.map(l=>[l.id,{o,l}])));
const BUCH=new Map();let buchFertig=false;
function buch(){if(buchFertig)return BUCH;buchFertig=true;for(const o of EROEFF)if(o.eco!='-')for(const l of o.lin){const c=new Chess();l.z.forEach((z,i)=>{c.move(z.s);const k=key(c.fen());const e=BUCH.get(k);if(!e)BUCH.set(k,{n:o.n,v:l.n,tief:i,mehr:false});else if(e.v!=l.n)e.mehr=true})}return BUCH}
// Eröffnungszüge des stärksten Bots: bekannte Eröffnungen, jedes Mal möglichst eine andere, nie ein schlechter Zug.
let folgen=null;function buchZuege(fen){if(!folgen){folgen=new Map();for(const o of EROEFF)if(o.eco!='-')for(const l of o.lin){const c=new Chess();for(const z of l.z){const k=key(c.fen());c.move(z.s);if(!folgen.has(k))folgen.set(k,new Set());folgen.get(k).add(c.history().at(-1))}}}return folgen.get(key(fen))}
async function botStart(c){if(c.history().length>=16)return null;const f=c.fen(),B=buchZuege(f);if(!B)return null;const L=(await denk(f,{nodes:200000,multi:8})).linien;if(!L.length)return null;
  const g=x=>gew(x.cp),W=L.filter(x=>g(L[0])-g(x)<4.5&&!x.matt&&B.has(new Chess(f).move(uci(x.pv[0])).san)).map(x=>{const k=key(f).replace(/ .*/,'')+x.pv[0];return{u:x.pv[0],k,w:1/(1+3*(S.botz[k]||0))**2}});if(!W.length)return null;
  let z=Math.random()*W.reduce((a,b)=>a+b.w,0),i=0;while((z-=W[i].w)>0&&i<W.length-1)i++;S.botz[W[i].k]=(S.botz[W[i].k]||0)+1;const ks=Object.keys(S.botz);if(ks.length>300)for(const k of ks.slice(0,100))delete S.botz[k];return W[i].u}
const eroeffName=ms=>{const b=buch(),c=new Chess();let r=null,t=0;ms.forEach((m,i)=>{if(!zug(c,m))return;const e=b.get(key(c.fen()));if(e&&i>1){r=e.mehr?e.n:`${e.n}, ${e.v}`;t=i+1}});return{name:r,tief:t}};

// ---------- Speicher ----------
const LEER={v:1,zeit:0,start:0,tac:800,spiel:800,tacN:0,spielN:0,ok:0,mot:{},lin:{},end:{},sieg:{},ana:0,partien:[],falsch:[],eigen:[],gesehen:[],tage:{},verlauf:[],rush:0,ton:true,warten:false,vorab:false,nf:'w',botz:{},lauf:null,pause:null};
let S=structuredClone(LEER);const LS='schach1500';
try{const x=JSON.parse(localStorage.getItem(LS));if(x)S={...S,...x}}catch{}
let wolke=null,wolkeAlt=null,wolkeT,wolkeBusy=false;
function sichern(){S.zeit=Date.now();try{localStorage.setItem(LS,JSON.stringify(S))}catch{}clearTimeout(wolkeT);if(wolke)wolkeT=setTimeout(hoch,1500)}
async function hoch(){if(wolkeBusy){wolkeT=setTimeout(hoch,1500);return}wolkeBusy=true;try{await wolke.set({daten:JSON.stringify(S)})}catch{}wolkeBusy=false}
(async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const d=db.doc('data/users/'+id+'/lernstand');const s=await d.get();if(s.metadata?.fromCache&&!s.exists)return;wolke=d;
  if(s.exists){const x=JSON.parse(s.data().daten);const menge=y=>y.tacN+y.spielN+Object.keys(y.lin).length;if(menge(S)?x.zeit>S.zeit&&menge(x):menge(x)||x.zeit>S.zeit){S={...structuredClone(LEER),...x};try{localStorage.setItem(LS,JSON.stringify(S))}catch{}if(!sitzung)zeige();return}}
  if(S.zeit)hoch()}catch{}})();
const heute=()=>{const t=tag();return S.tage[t]||(S.tage[t]={t:0,o:0,p:0})};
const plus=k=>{heute()[k]++;const ks=Object.keys(S.tage).sort();while(ks.length>120)delete S.tage[ks.shift()]};
function serie(){let n=0;const d=new Date();const da=()=>{const x=S.tage[tag(d)];return x&&x.t+x.o+x.p>0};if(!da())d.setDate(d.getDate()-1);while(da()){n++;d.setDate(d.getDate()-1)}return n}
const elo=(a,b,p,k)=>Math.max(100,Math.round(a+k*(p-1/(1+10**((b-a)/400)))));

// ---------- Ton ----------
let ac;function ton(a){if(!S.ton)return;try{ac=ac||new AudioContext();ac.resume();const t=ac.currentTime;const n=(f,s,d,ty='triangle',g=.16)=>{const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(g,t+s);v.gain.exponentialRampToValueAtTime(.001,t+s+d);o.connect(v).connect(ac.destination);o.start(t+s);o.stop(t+s+d)};
  if(a=='zug')n(190,0,.07);else if(a=='nimm'){n(150,0,.09,'square',.07);n(240,.02,.06)}else if(a=='gut'){n(520,0,.1);n(780,.09,.16)}else if(a=='falsch')n(120,0,.22,'sawtooth',.07);else if(a=='ende'){n(392,0,.14);n(523,.13,.14);n(659,.26,.28)}}catch{}}
const zugTon=m=>ton(m.captured?'nimm':'zug');

// ---------- Rahmen ----------
const app=$('#app');let brett,sitzung=null,lauf=0; // lauf: entwertet alte Zeitgeber
const REITER=['start','eroeffnungen','taktik','spielen','endspiele'];
const IC={zur:'M15 5l-7 7 7 7',tipp:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500c.8.8 1 1.500 1 2.500h6c0-1 .2-1.700 1-2.500A6 6 0 0012 3z',undo:'M9 6L4 11l5 5M4 11h10a6 6 0 010 12',wert:'M5 21V10M12 21V3M19 21v-7',auf:'M6 21V4h12l-3 4 3 4H6',weiter:'M9 5l7 7-7 7',start:'M18 5l-7 7 7 7M6 5v14',fehler:'M12 3l10 18H2zM12 10v5M12 18v.5',auge:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6',lupe:'M10 4a6 6 0 100 12 6 6 0 000-12M15 15l6 6',neu:'M20 11a8 8 0 10-2 6M20 4v7h-7',buch:'M4 4h7l1 1 1-1h7v15h-7l-1 1-1-1H4zM12 5v15',sprech:'M4 5h16v11h-9l-5 4v-4H4z',liste:'M5 6h14M5 12h14M5 18h14',stern:'M12 3l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6L3 10l6-1z'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
// Knopf in der festen Leiste: Aktion, Symbol, Text, hervorgehoben
const kb=(a,i,t,h)=>`<button data-a="${a}" class="${h?'haupt':''}">${h?'':ic(i)}<span>${t}</span></button>`;
let messer=null;
function messen(){messer?.disconnect();messer=new ResizeObserver(passe);messer.observe($('#sp'));if($('#ex'))messer.observe($('#ex'));passe()}
// Lehransicht: Brett oben, darunter (oder daneben) eine Tafel, die für sich scrollt
function rahmen(h){document.body.classList.add('imspiel');app.innerHTML=`<div id="sp" class="lehr">${h}</div>`;brett=new Board($('#b'),m=>sitzung?.zug?.(m));messen()}
// Brettansicht: füllt genau den Bildschirm, scrollt nie. Das Brett bekommt den größten Platz, der ganz hineinpasst.
function brettSeite({zur,titel,unter='',ex='',leiste=false,spieler=false,coach='knight white'}){
  document.body.classList.add('imspiel');
  app.innerHTML=`<div id="sp"><header class="kz"><button data-a="${zur}" aria-label="Zurück">${ic('zur')}</button><div><h1>${titel}</h1><p id="ts">${unter}</p></div></header><div id="ex">${ex}</div><div class="coach"><i class="pc ${coach}"></i><div id="m" class="meld" role="status"></div></div><div class="bs">${spieler?'<div class="spl" id="so"></div>':''}<div class="br">${leiste?'<div class="wert aus" id="wert"><i></i><span></span></div>':''}<div id="b"></div></div>${spieler?'<div class="spl" id="su"></div>':''}</div><div id="zl" class="zuege"></div><div id="kn"></div></div>`;
  brett=new Board($('#b'),m=>sitzung?.zug?.(m));messen()}
function passe(){const sp=$('#sp');if(!sp)return;const st=getComputedStyle(sp),W=sp.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight),H=sp.clientHeight-parseFloat(st.paddingTop)-parseFloat(st.paddingBottom);
  const quer=W>=520&&W>H*1.02;const lw=$('#wert:not(.aus)')?26:0,h=q=>$(q)?.offsetHeight||0,sl=$('#so')?2:0;let s;
  sp.classList.toggle('quer',quer);
  if(sp.classList.contains('lehr')){const eng=H<520;sp.classList.toggle('eng',eng);s=quer?Math.min(H,W-lw-Math.max(290,Math.min(W*.38,480))-20):Math.min(W-lw,720,H-h('.kz')-h('#zl')-h('#kn')-Math.max(H<560?120:170,H*.27));s=Math.max(160,Math.floor(s/8)*8);sp.style.setProperty('--s',s+'px');sp.style.setProperty('--lw',lw+'px');return}
  if(quer){const eng=H<520;sp.classList.toggle('eng',eng);s=Math.min(H-(eng?0:sl*44),W-lw-Math.max(270,Math.min(W*.32,400))-20)}
  else{const fest=h('.kz')+h('#ex')+40+66;const voll=H-fest-sl*40-92-12;const eng=voll<Math.min(W-lw,560);sp.classList.toggle('eng',eng);s=Math.min(W-lw,eng?H-fest-(H<600?62:88)-4:voll)}
  s=Math.max(160,Math.floor(s/8)*8);sp.style.setProperty('--s',s+'px');sp.style.setProperty('--lw',lw+'px')}
const melde=(txt,art='')=>{const m=$('#m');if(m){m.className='meld '+art;m.innerHTML=txt;m.scrollTop=0}};
const knoepfe=h=>{const k=$('#kn');if(k)k.innerHTML=h};
const balken=(a,b)=>`<span class="balken"><i style="width:${Math.min(100,b?a/b*100:0)}%"></i></span>`;
function aktion(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...p]=b.dataset.a.split('|');AKT[a]?.(...p,b)}
document.addEventListener('click',aktion);
function geh(r){if(location.hash.slice(1)==r)zeige();else location.hash=r}
function zeige(){lauf++;sitzung=null;document.body.classList.remove('imspiel');scrollTo(0,0);let r=location.hash.slice(1);if(!REITER.includes(r))r='start';$$('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash=='#'+r));
  document.body.dataset.r=r;if(!S.start)return willkommen();({start:startSeite,eroeffnungen:eroeffSeite,taktik:taktikSeite,spielen:spielSeite,endspiele:endSeite})[r]()}
addEventListener('hashchange',zeige);

// ---------- Start ----------
function willkommen(){app.innerHTML=`<div class="seite schmal"><h1>Schach 1500</h1><p class="gross">Eröffnungen, Taktik, Endspiele und Partien gegen den Computer. Schritt für Schritt bis 1500 Elo.</p><h2>Wo stehst du gerade?</h2><div class="liste">${[[400,'Ich kenne gerade die Regeln'],[700,'Ich spiele ab und zu'],[1000,'Ich spiele regelmäßig online'],[1250,'Ich will nur noch die letzten Punkte']].map(([e,t])=>`<button class="zeile" data-a="los|${e}"><span><strong>${t}</strong><small>Start bei etwa ${e}</small></span>${pfeil}</button>`).join('')}</div></div>`}
const pfeil='<svg class="pf" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
function zaehler(k){const[a,p]=k.split(':');if(a=='m')return S.mot[p]||0;if(a=='o')return Object.values(S.lin).filter(x=>x.b>=1).length;if(a=='e')return p.split(',').filter(x=>S.end[x]).length;if(a=='b')return Object.entries(S.sieg).reduce((s,[e,n])=>s+(+e>=+p?n:0),0);if(a=='a')return S.ana;if(a=='t')return S.ok}
const faellig=()=>Object.entries(S.lin).filter(([i,x])=>LIN.has(i)&&x.d<=tag()).map(([i])=>i);
const etappe=()=>{const i=WEG.findIndex(w=>w.elo>S.start&&w.a.some(a=>zaehler(a[1])<a[2]));return i<0?WEG.length-1:i};
function startSeite(){const h=heute(),f=faellig(),et=etappe(),w=WEG[et],x=e=>Math.max(0,Math.min(100,(e-400)/1100*100));
  const naechste=naechsteLinie();const s=serie();const p=S.pause||S.lauf;
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Spiel einfach los</h1><p>${s?`${s} ${s==1?'Tag':'Tage'} in Folge trainiert`:'Du lernst beim Spielen'}</p></header>
  <button class="haupt-k gr" data-a="${p?'fort':'schnell'}">${miniBrett(TRFEN,false)}<span><strong>${p?'Weiterspielen':'Jetzt spielen'}</strong><small>Du gegen Stockfish, den stärksten Bot. Du ziehst, danach sagt dir der Trainer, wie gut der Zug war und was besser gewesen wäre.</small><em>${p?`${p.tr?'':'Gewertete '}Partie gegen ${STUFEN[p.st].name}, Zug ${Math.ceil((p.m.length+1)/2)}`:'Startet sofort'}</em></span></button>
  ${p?'<div class="reihe neben"><button data-a="schnell">Neue Partie von vorn</button></div>':''}
  ${naechste?`<h2>Eine Eröffnung in Ruhe anschauen</h2><button class="haupt-k a" data-a="lern|${naechste.l.id}">${mini(naechste.o)}<span><strong>${esc(naechste.o.n)}</strong><small>${esc(naechste.l.n)}. Jeder Zug wird erklärt.</small></span></button>`:''}
  <div class="reihe neben"><button data-a="geh|eroeffnungen">Alle Eröffnungen</button>${f.length?`<button data-a="wdh">${f.length} ${f.length==1?'Variante':'Varianten'} wiederholen</button>`:''}</div>
  <h2>Dazu passend trainieren</h2><div class="kacheln">${[['tak|mix','bishop black','Taktik',`${h.t} von 10 heute`,h.t>=10,'a'],['tak|eigen','queen white','Deine Fehler',S.eigen.length?`${S.eigen.length} aus Partien`:'Noch keine',false,'b'],['tak|sturm','knight black','Taktik-Sturm',`Rekord: ${S.rush}`,false,'c'],['geh|endspiele','rook white','Endspiele',`${ENDSPIELE.filter(e=>S.end[e.id]).length} von ${ENDSPIELE.length} geschafft`,false,'d']].map(([k,p,t,d,ok,c])=>`<button class="kachel ${c}" data-a="${k}" ${k=='tak|eigen'&&!S.eigen.length?'disabled':''}><i class="pc ${p}"></i><strong>${t}</strong><small>${d}</small>${ok?haken:''}</button>`).join('')}</div>
  <h2>Dein Weg zu 1500</h2><section class="weg"><div class="skala"><i class="fuell" style="width:${x(S.spiel)}%"></i>${WEG.map((q,i)=>`<b class="${i<et?'fertig':i==et?'jetzt':''}" style="left:${x(q.elo)}%">${q.elo}</b>`).join('')}</div>
  <div class="zahlen"><div><strong>${S.spiel}</strong><span>Partien</span></div><div><strong>${S.tac}</strong><span>Taktik</span></div></div>${kurve()}<p class="klein">Schätzwerte dieser App, nicht deine Chess.com-Wertung.</p></section>
  <h2>Etappe bis ${w.elo}: ${w.t}</h2><p>${w.d}</p><div class="liste">${w.a.map(([t,k,z,r])=>{const n=Math.min(z,zaehler(k));const m=k[0]=='m'?`tak|${k.slice(2)}`:`geh|${r}`;return `<button class="zeile${n>=z?' ok':''}" data-a="${m}"><span><strong>${t}</strong>${balken(n,z)}</span><em>${n} / ${z}</em></button>`}).join('')}</div>
  <details><summary>Einstellungen und Sicherung</summary><p><label class="schalter"><input type="checkbox" id="ton" ${S.ton?'checked':''}> Töne</label></p><p>Sichere deinen Lernstand als Text oder übertrage ihn auf ein anderes Gerät.</p><div class="reihe"><button data-a="kopie">Lernstand kopieren</button><button data-a="einspielen">Eingefügten Text laden</button></div><textarea id="sicher" rows="3" aria-label="Gesicherter Lernstand" placeholder="Gesicherten Text hier einfügen"></textarea><p id="m" class="meld"></p><p class="klein">Schachcomputer: Stockfish 19 (GPLv3). Figuren: Colin M. L. Burnett. Regeln: chess.js.</p></details></div>`;
  $('#ton').onchange=e=>{S.ton=e.target.checked;sichern()}}
const haken='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L19 7"/></svg>';
function kurve(){const v=S.verlauf;if(v.length<3)return'';const a=v.map(x=>x[1]),mi=Math.min(...a)-20,ma=Math.max(...a)+20;const P=v.map((x,i)=>`${(i/(v.length-1)*300).toFixed(1)},${(60-(x[1]-mi)/(ma-mi)*56-2).toFixed(1)}`).join(' ');return `<svg class="kurve" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Verlauf deiner Partiewertung von ${a[0]} bis ${a.at(-1)}"><polyline points="${P}"/></svg><p class="klein">Partiewertung über die letzten ${v.length} gewerteten Partien</p>`}
const TRFEN='r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
function naechsteLinie(){const ids=[...START_REP,...EROEFF.filter(o=>!START_REP.includes(o.id)).sort((a,b)=>a.st-b.st).map(o=>o.id)];for(const i of ids){const o=EROEFF.find(o=>o.id==i);const l=o.lin.find(l=>!S.lin[l.id]);if(l)return{o,l}}return null}

// ---------- Eröffnungen ----------
let fi={s:'alle',q:''};const AUSF=['italienisch','londoner','damengambit','wiener','carokann','zweispringer','slawisch','koenigsindisch','franzoesisch','skandinavisch'];
function eroeffSeite(){const f=faellig(),g=Object.values(S.lin).filter(x=>x.b>=1).length;
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Eröffnungen verstehen</h1><p>${EROEFF.length} Eröffnungen, ${LIN.size} Varianten, ${g} sicher gelernt. Zu jedem Zug bekommst du das Warum, die typischen Fehler und Antworten auf andere Gegnerzüge.</p></header>
  ${f.length?`<button class="gross-k" data-a="wdh">${f.length} fällige ${f.length==1?'Variante':'Varianten'} wiederholen</button>`:''}
  <div class="filter"><input id="suche" type="search" placeholder="Eröffnung suchen" aria-label="Eröffnung suchen" value="${esc(fi.q)}"><div class="wahl" role="group" aria-label="Farbe">${[['alle','Alle'],['w','Weiß'],['b','Schwarz']].map(([k,t])=>`<button data-a="farbe|${k}" aria-pressed="${fi.s==k}">${t}</button>`).join('')}</div></div><div id="ol"></div></div>`;
  $('#suche').oninput=e=>{fi.q=e.target.value;ol()};ol()}
function ol(){const q=fi.q.trim().toLowerCase();const L=EROEFF.filter(o=>(fi.s=='alle'||o.s==fi.s)&&(!q||(o.n+' '+o.eco+' '+o.lin.map(l=>l.n).join(' ')).toLowerCase().includes(q)));
  const k=o=>{const n=o.lin.filter(l=>S.lin[l.id]?.b>=1).length;return `<button class="karte" data-a="kurs|${o.id}">${mini(o)}<span><strong>${esc(o.n)}</strong><small>${o.s=='w'?'Weiß':'Schwarz'}${o.eco!='-'?', '+o.eco:''}, ${['leicht','mittel','anspruchsvoll'][o.st-1]}</small>${balken(n,o.lin.length)}<small>${n} von ${o.lin.length} gelernt</small></span></button>`};
  const e=!q?AUSF.map(i=>L.find(o=>o.id==i)).filter(Boolean):[];const r=L.filter(o=>!e.includes(o));
  $('#ol').innerHTML=(e.length?`<h2>Besonders ausführlich erklärt</h2><div class="karten">${e.map(k).join('')}</div><h2>Alle weiteren</h2>`:'')+(r.length?`<div class="karten">${r.sort((a,b)=>a.st-b.st).map(k).join('')}</div>`:e.length?'':'<p>Nichts gefunden. Versuch es mit einem anderen Namen oder dem ECO-Code, zum Beispiel C50.</p>')}
const miniC={};function mini(o){if(miniC[o.id])return miniC[o.id];const c=new Chess();const z=o.lin[0].z;for(const m of z.slice(0,Math.min(z.length,o.id.startsWith('fallen')?6:7)))c.move(m.s);return miniC[o.id]=miniBrett(c.fen(),o.s=='b')}
function miniBrett(fen,flip){const N={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};let h='';const b=new Chess(fen).board();b.forEach((r,y)=>r.forEach((p,x)=>{if(p){const X=flip?7-x:x,Y=flip?7-y:y;h+=`<i class="pc ${N[p.type]} ${p.color=='w'?'white':'black'}" style="left:${X*12.5}%;top:${Y*12.5}%"></i>`}}));return `<span class="mini">${h}</span>`}
function kursSeite(id){const o=EROEFF.find(o=>o.id==id);document.body.classList.remove('imspiel');sitzung={art:'kurs'};
  app.innerHTML=`<div class="seite"><button class="zur" data-a="geh|eroeffnungen">Alle Eröffnungen</button><div class="kurs">${mini(o)}<div><h1>${esc(o.n)}</h1><p>${esc(o.d)}</p></div></div><ul class="ideen">${o.ideen.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><h2>Varianten</h2><div class="liste zwei">${o.lin.map(l=>{const s=S.lin[l.id];return `<div class="var"><div><strong>${esc(l.n)}</strong><small>${s?s.b>=1?`Gelernt, nächste Wiederholung ${s.d<=tag()?'heute':'am '+datum(s.d)}`:'Angefangen':`${Math.ceil(l.z.length/2)} Züge`}${erklaertAusfuehrlich(o,l)?', besonders ausführlich':''}</small></div><div class="reihe"><button class="${s?'':'haupt'}" data-a="lern|${l.id}">Verstehen</button><button class="${s?'haupt':''}" data-a="ueb|${l.id}">Üben</button></div></div>`}).join('')}</div></div>`;scrollTo(0,0)}
const datum=d=>{const[y,m,t]=d.split('-');return `${+t}.${+m}.`};

const ende=()=>{const z=$('#zl');if(!z)return;const a=$('.an',z);if(a){const r=a.getBoundingClientRect(),q=z.getBoundingClientRect();z.scrollLeft+=r.left-q.left-q.width/2+r.width/2;z.scrollTop+=r.top-q.top-q.height/2}else{z.scrollLeft=1e5;z.scrollTop=1e5}};

// ---------- Taktik ----------
let AUF=null;async function aufgaben(){if(AUF)return AUF;const r=await fetch(new URL('aufgaben.json',import.meta.url));if(!r.ok)throw new Error(r.status);return AUF=await r.json()}
function taktikSeite(){app.innerHTML=`<div class="seite"><header class="kopf"><h1>Taktik</h1><p>Deine Wertung: ${S.tac}. Gelöst: ${S.ok}.</p></header>
  <div class="drei"><button class="gross-k" data-a="tak|mix">Gewertete Aufgaben<small>Passend zu deiner Stärke</small></button><button class="gross-k blau" data-a="tak|sturm">Taktik-Sturm<small>3 Minuten, 3 Fehler. Rekord: ${S.rush}</small></button><button class="gross-k grau" data-a="tak|falsch" ${S.falsch.length?'':'disabled'}>Fehler wiederholen<small>${S.falsch.length?`${S.falsch.length} offen`:'Keine offen'}</small></button><button class="gross-k grau" data-a="tak|eigen" ${S.eigen.length?'':'disabled'}>Aus deinen Partien<small>${S.eigen.length?`${S.eigen.length} verpasste Züge`:'Erst eine Partie analysieren'}</small></button></div>
  <h2>Nach Motiv lernen</h2><div class="motive" id="mo">Aufgaben werden geladen …</div></div>`;
  const my=lauf;aufgaben().then(A=>{if(my!=lauf)return;const z={};A.forEach(a=>a.t.forEach(t=>z[t]=(z[t]||0)+1));$('#mo').innerHTML=Object.entries(MOTIVE).filter(([k])=>z[k]>4).map(([k,m])=>`<button class="karte" data-a="motiv|${k}"><span><strong>${m[0]}</strong><small>${m[1]}</small><small>${S.mot[k]||0} gelöst, ${z[k]} im Vorrat</small></span></button>`).join('')}).catch(()=>{if(my==lauf)$('#mo').textContent='Die Aufgaben konnten nicht geladen werden. Prüfe deine Verbindung und öffne die Seite neu.'})}
async function motivSeite(k){const m=MOTIVE[k];const my=++lauf;const A=await aufgaben();if(my!=lauf)return;const a=A.filter(x=>x.t.includes(k)&&x.n<=3).sort((x,y)=>x.r-y.r)[3]||A.find(x=>x.t.includes(k));
  brettSeite({zur:'geh|taktik',titel:m[0],unter:'Beispiel'});melde(`<strong>${m[1]}</strong> ${m[2]}`);knoepfe(kb(`motiv|${k}`,'neu','Beispiel')+kb(`tak|${k}`,'','Aufgaben starten',1));
  sitzung={art:'motiv'};const c=new Chess(a.f);const ich=c.turn()=='w'?'b':'w';brett.setFlip(ich=='b');brett.show(c);const nl=lauf;await wait(1500);
  for(let i=0;i<a.m.length;i++){if(nl!=lauf)return;if(i%2){brett.show(c,{last:null,arrows:[[a.m[i].slice(0,2),a.m[i].slice(2,4),'gut']]});await wait(1300);if(nl!=lauf)return}const v=c.move(uci(a.m[i]));brett.show(c,{last:v});if(i==a.m.length-1)melde(`<strong>${de(v.san)} ${c.isCheckmate()?'und Matt.':'gewinnt.'}</strong> ${m[2]}`);await wait(1100)}}
function waehle(A,mod){if(mod=='falsch'){const i=S.falsch[0];return A.find(a=>a.i==i)}
  let P=A;if(MOTIVE[mod])P=A.filter(a=>a.t.includes(mod));const ziel=mod=='sturm'?450+sitzung.punkte*45:MOTIVE[mod]?Math.max(450,S.tac-120):S.tac;const ges=new Set(S.gesehen);let F=P.filter(a=>!ges.has(a.i));if(!F.length){const weg=new Set(P.map(a=>a.i));S.gesehen=S.gesehen.filter(i=>!weg.has(i));F=P}
  F=F.map(a=>[Math.abs(a.r-ziel)+Math.random()*110,a]).sort((a,b)=>a[0]-b[0]).slice(0,8);return F[Math.random()*F.length|0]?.[1]}
async function taktik(mod){const my=++lauf;let A;try{A=await aufgaben()}catch{geh('taktik');return}if(my!=lauf)return;const st=mod=='sturm';
  brettSeite({zur:'tend',titel:st?'Taktik-Sturm':mod=='mix'?'Taktik':mod=='falsch'?'Fehler wiederholen':mod=='eigen'?'Aus deinen Partien':MOTIVE[mod][0]});
  sitzung={art:'taktik',mod,punkte:0,leben:3,serie:0,ende:st?Date.now()+180e3:0};
  if(st){const s=sitzung;const uhr=()=>{if(sitzung!=s)return;const r=Math.max(0,s.ende-Date.now());$('#ts').textContent=`${Math.floor(r/6e4)}:${String(Math.floor(r/1e3)%60).padStart(2,'0')}, ${s.punkte} ${s.punkte==1?'Punkt':'Punkte'}, ${s.leben} Leben`;if(!r||s.leben<1)return sturmEnde();setTimeout(uhr,200)};uhr()}
  if(mod=='eigen')naechsteEigen();else aufgabe(A)}
function sturmEnde(){const p=sitzung.punkte;lauf++;const neu=p>S.rush;if(neu)S.rush=p;sichern();ton('ende');sitzung={art:'aus'};brett.show(brett.chess);melde(`<strong>${p} ${p==1?'Punkt':'Punkte'}.</strong> ${neu?'Neuer Rekord.':`Dein Rekord ist ${S.rush}.`}`,'gut');knoepfe(kb('geh|taktik','liste','Fertig')+kb('tak|sturm','','Noch einmal',1))}
async function aufgabe(A){const s=sitzung,mod=s.mod,st=mod=='sturm';const a=waehle(A,mod);if(!a){melde('<strong>Alles erledigt.</strong> Keine offenen Fehler mehr.','gut');knoepfe(kb('tak|mix','','Neue Aufgaben',1));s.zug=null;brett.show(brett.chess||new Chess());return}
  const my=++lauf;const c=new Chess(a.f);const ich=c.turn()=='w'?'b':'w';let i=0,last=null,gef=false,aus=false,wart=true,tip=0;
  if(!st)$('#ts').textContent=`Aufgabe etwa ${a.r}, du ${S.tac}${s.serie>1?`, ${s.serie} richtig in Folge`:''}`;
  brett.setFlip(ich=='b');brett.show(c);melde(`<strong>${ich=='w'?'Weiß':'Schwarz'} am Zug.</strong> ${a.t.includes('matt')?`Matt in ${a.n}.`:'Finde den besten Zug.'}`);
  knoepfe(st?'':kb('ttipp','tipp','Tipp')+kb('tloes','auge','Lösung'));
  const wert=ok=>{if(gef)return;gef=true;if(!st)plus('t');else if(ok)plus('t');if(!S.gesehen.includes(a.i))S.gesehen.push(a.i);if(S.gesehen.length>2500)S.gesehen.shift();
    if(mod!='falsch'&&!st){S.tac=elo(S.tac,a.r,ok?1:0,S.tacN<25?40:20);S.tacN++}
    if(ok){S.ok++;s.serie++;a.t.forEach(t=>{if(MOTIVE[t])S.mot[t]=(S.mot[t]||0)+1});if(a.t.includes('matt4'))S.mot.matt3=(S.mot.matt3||0)+1;S.falsch=S.falsch.filter(x=>x!=a.i)}else{s.serie=0;S.falsch=S.falsch.filter(x=>x!=a.i);S.falsch.push(a.i);if(S.falsch.length>200)S.falsch.shift()}
    if(!st)$('#ts').textContent=`Deine Wertung: ${S.tac}`;sichern()};
  const fertig=ok=>{aus=true;brett.show(c,{last});if(st){s.punkte++;ton('gut');setTimeout(()=>my==lauf&&sitzung==s&&aufgabe(A),350);return}
    if(ok)ton('gut');const mo=a.t.filter(t=>MOTIVE[t]&&t!='endspiel');melde(ok?'<strong>Gelöst.</strong>'+(mo.length?` ${MOTIVE[mo[0]][0]}: ${MOTIVE[mo[0]][1]}`:''):'<strong>So geht es.</strong> Die Aufgabe kommt unter „Fehler wiederholen“ zurück.',ok?'gut':'');
    knoepfe(kb('tnoch','lupe','Analyse')+(mo[0]?kb(`motiv|${mo[0]}`,'buch',MOTIVE[mo[0]][0]):'')+kb('tweiter','','Weiter',1))};
  const gegner=async()=>{wart=true;brett.show(c,{last});await wait(st?230:420);if(my!=lauf)return;last=c.move(uci(a.m[i++]));zugTon(last);wart=false;brett.show(c,{last,can:ich})};
  Object.assign(s,{A,fen:()=>c.fen(),farbe:ich,tipp(){if(aus||wart)return;tip++;const u=a.m[i];if(tip==1){brett.show(c,{last,can:ich,mark:[u.slice(0,2),'tippf']});melde('Diese Figur zieht. Mit Tipp gelöst zählt die Aufgabe nicht als richtig.','tipp');if(!gef)wert(false)}else brett.show(c,{last,can:ich,arrows:[[u.slice(0,2),u.slice(2,4),'gut']]})},
    async loesung(){if(aus||wart)return;wert(false);aus=true;knoepfe('');while(i<a.m.length){if(my!=lauf)return;last=c.move(uci(a.m[i++]));zugTon(last);brett.show(c,{last});await wait(800)}if(my==lauf)fertig(false)},
    zug(m){if(aus||wart)return;const u=m.from+m.to+(m.promotion||'');const n=new Chess(c.fen());const v=n.move(m);
      if(u==a.m[i]||n.isCheckmate()){last=c.move(m);zugTon(last);i++;tip=0;if(i>=a.m.length||c.isCheckmate()){const ok=!gef;wert(true);fertig(ok);return}melde('<strong>Richtig.</strong> Weiter.','gut');gegner()}
      else{ton('falsch');wert(false);if(st){s.leben--;aus=true;brett.show(c,{last,arrows:[[a.m[i].slice(0,2),a.m[i].slice(2,4),'gut']]});if(s.leben>0)setTimeout(()=>my==lauf&&sitzung==s&&aufgabe(A),900);return}
        brett.show(c,{last,can:ich});melde(`<strong>${de(v.san)} ist es nicht.</strong> Prüfe Schachs, Schlagzüge und Drohungen und versuch es noch einmal.`,'falsch')}}});
  gegner()}
function naechsteEigen(){const s=sitzung,my=++lauf;const e=S.eigen[0];if(!e){melde('<strong>Alle eigenen Fehler sind ausgebessert.</strong>','gut');knoepfe(kb('geh|spielen','','Neue Partie',1));s.zug=null;return}
  const c=new Chess(e.f);let aus=false;$('#ts').textContent=`Noch ${S.eigen.length}`;brett.setFlip(c.turn()=='b');brett.show(c,{can:c.turn()});melde(`Hier hast du <strong>${de(e.s)}</strong> gespielt. Finde etwas Besseres.`);knoepfe(kb('tloes','auge','Lösung'));
  const zu=t=>{aus=true;S.eigen.shift();sichern();melde(t,'gut');knoepfe(kb('eigenw','','Weiter',1))};
  Object.assign(s,{fen:()=>c.fen(),farbe:c.turn(),loesung(){const v=c.move(uci(e.b));aus=true;brett.show(c,{last:v});const x=S.eigen.shift();S.eigen.push(x);sichern();melde(`Besser war <strong>${de(v.san)}</strong>. Die Stellung kommt noch einmal.`);knoepfe(kb('eigenw','','Weiter',1))},
    async zug(m){if(aus)return;const n=new Chess(c.fen());const v=n.move(m);const u=m.from+m.to+(m.promotion||'');brett.show(n,{last:v});zugTon(v);if(u==e.b||n.isCheckmate())return ton('gut'),zu(`<strong>${de(v.san)} ist der beste Zug.</strong>`);
      melde('Ich prüfe deinen Zug …');try{const r=await denk(n.fen(),{nodes:120000});if(my!=lauf)return;const w=100-gew(r.linien[0]?.cp??0);if(w>=e.w-6)return ton('gut'),zu(`<strong>${de(v.san)} ist auch stark.</strong> Der Computer spielt ${san(e.f,e.b)}.`)}catch{}
      if(my!=lauf)return;ton('falsch');brett.show(c,{can:c.turn()});melde(`<strong>${de(v.san)} reicht nicht.</strong> Versuch es noch einmal.`,'falsch')}})}

// ---------- Spielen ----------
const gew=cp=>50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,cp))))-1);
let wahl={st:null,f:'w',tr:1};
function spielSeite(){if(S.lauf)return S.lauf.tr?trainer(S.lauf):partie(S.lauf);if(wahl.st==null)wahl.st=10;
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Mit Trainer spielen</h1><p>Du ziehst, dein Gegner antwortet, und du siehst nach jedem deiner Züge sofort, wie gut er war und warum.</p></header><button class="gross-k" data-a="schnell">Sofort losspielen<small>Gegen Stockfish, mit Trainer</small></button>${S.pause?`<button class="gross-k" data-a="fort">Partie fortsetzen<small>${S.pause.tr?'Mit Trainer gegen':'Gegen'} ${STUFEN[S.pause.st].name}, Zug ${Math.ceil((S.pause.m.length+1)/2)}</small></button>`:''}<div class="wahl tr">${[[1,'Mit Trainer'],[0,'Gewertet, ohne Tipps']].map(([k,t])=>`<button data-a="trwahl|${k}" aria-pressed="${wahl.tr==k}">${t}</button>`).join('')}</div><h2>Gegner</h2><div class="gegner">${[...STUFEN].reverse().map(s=>`<button data-a="stufe|${s.id}" aria-pressed="${wahl.st==s.id}"><i class="pc ${FIG[s.id]}"></i><strong>${s.name}</strong><em>${s.txt2||'etwa '+s.elo}</em><small>${s.txt}</small>${S.sieg[s.elo]?`<small>${S.sieg[s.elo]}-mal besiegt</small>`:''}</button>`).join('')}</div>
  <h2>Deine Farbe</h2><div class="wahl">${[['w','Weiß'],['b','Schwarz'],['z','Zufall']].map(([k,t])=>`<button data-a="pfarbe|${k}" aria-pressed="${wahl.f==k}">${t}</button>`).join('')}</div><button class="gross-k" data-a="neu">Partie starten</button>
  <h2>Partien analysieren</h2>${S.partien.length?`<div class="liste">${S.partien.map((p,i)=>`<button class="zeile" data-a="ana|${i}"><span class="erg ${p.e==1?'s':p.e==0?'n':'r'}">${p.e==1?'Sieg':p.e==0?'Niederlage':p.e==.5?'Remis':'Import'}</span><span><strong>${esc(p.g)}</strong><small>${datum(p.d)} ${esc(p.o||'')}, ${Math.ceil(p.m.length/2)} Züge${p.q!=null?`, Genauigkeit ${p.q} %`:''}</small></span>${pfeil}</button>`).join('')}</div>`:'<p>Nach deiner ersten Partie findest du sie hier wieder.</p>'}
  <details><summary>Partie von Chess.com oder Lichess einfügen</summary><p>Auf Chess.com: Partie öffnen, Teilen, PGN kopieren. Hier einfügen und deine Farbe wählen.</p><textarea id="pgn" rows="5" aria-label="PGN der Partie" placeholder="1. e4 e5 2. Nf3 Nc6 …"></textarea><div class="reihe"><button data-a="pgn|w">Ich hatte Weiß</button><button data-a="pgn|b">Ich hatte Schwarz</button></div><p id="m" class="meld"></p></details></div>`;motorStart().catch(()=>{})}
const FIG=['pawn white','pawn black','knight white','knight black','bishop white','rook black','queen white','king black','rook white','queen black','king white'];const ZIEL={matt:'mattsetzen',dame:'Bauern umwandeln',remis:'Remis halten'};
const PW={p:1,n:3,b:3,r:5,q:9},PN={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'};
function beute(c,f){const n={p:8,n:2,b:2,r:2,q:1};let d=0;for(const p of c.board().flat())if(p&&p.type!='k'){d+=(p.color==f?1:-1)*PW[p.type];if(p.color!=f)n[p.type]--}const g=f=='w'?'black':'white';return `<span class="beute">${['q','r','b','n','p'].map(t=>`<i class="pc ${PN[t]} ${g}"></i>`.repeat(Math.max(0,n[t]))).join('')}${d>0?`<em>+${d}</em>`:''}</span>`}
const ENDE=c=>c.isCheckmate()?'Matt':c.isStalemate()?'Patt':c.isInsufficientMaterial()?'zu wenig Material':c.isThreefoldRepetition()?'dreifache Wiederholung':'50-Züge-Regel';
// p: {st,f,start,m:[san],hilfe,end?}
function partie(p){const my=++lauf;const st=p.end?{name:'Stockfish',elo:0}:STUFEN[p.st];const eg=p.end&&ENDSPIELE.find(e=>e.id==p.end);
  brettSeite(eg?{zur:'geh|endspiele',titel:eg.n,unter:'Ziel: '+ZIEL[eg.z]}:{zur:'pzur',titel:`Gegen ${st.name}`,leiste:true,spieler:true,coach:FIG[st.id]});
  const c=new Chess(p.start||START);let last=null;for(const m of p.m)last=c.move(m);brett.setFlip(p.f=='b');let denkt=false,aus=false,blick=null,urt='',urtArt='';const U=p.u=p.u||{};
  const regeln=eg?eg.t.join(' '):'';
  const vor=()=>p.basis||0;
  const malen=()=>{const h=c.history();let t='';const s0=new Chess(p.start||START).turn()=='b'?1:0;h.forEach((s,k)=>{if((k+s0)%2==0||!k)t+=`<b>${((k+s0)>>1)+1}.${(k+s0)%2?'..':''}</b>`;t+=`<button data-a="blick|${k+1}" class="${U[k+1]?'z-'+U[k+1]:''} ${(blick??h.length)==k+1?'an':''}">${de(s)}</button>`});$('#zl').innerHTML=t;ende();if(!eg){const o=p.start?null:eroeffName(h).name;$('#ts').textContent=o||'Freie Eröffnung';const q=c;$('#so').innerHTML=`<i class="pc ${FIG[st.id]}"></i><strong>${st.name}</strong><small>${st.txt2||st.elo}</small>${beute(q,p.f=='w'?'b':'w')}`;$('#su').innerHTML=`<i class="pc pawn ${p.f=='w'?'white':'black'}"></i><strong>Du</strong><small>${S.spiel}</small>${beute(q,p.f)}`}
    if(!aus)knoepfe(kb('ptipp','tipp','Tipp')+kb('prueck','undo','Zurück')+(eg?kb('egregel','buch','Regeln')+kb('egneu','neu','Neu'):kb('pwert','wert',p.leiste?'Wert aus':'Wert an')+kb('pauf','auf','Aufgeben')))};
  const zeig=()=>{if(blick!=null){const x=new Chess(p.start||START);let l=null;c.history().slice(0,blick).forEach(m=>l=x.move(m));brett.show(x,{last:l,note:notiz(c,U,p.f,blick)})}else brett.show(c,{last,can:aus||denkt?null:p.f,note:notiz(c,U,p.f)});malen()};
  const bewerte=async()=>{const w=$('#wert');if(!w)return;w.classList.toggle('aus',!p.leiste);passe();if(!p.leiste||aus)return;try{const f=c.fen();const r=await denk(f,{nodes:60000});if(my!=lauf||c.fen()!=f||!$('#wert'))return;const l=r.linien[0];if(!l)return;const cp=c.turn()=='w'?l.cp:-l.cp;wertleiste(cp,l.matt)}catch{}};
  const speich=()=>{if(!eg){p.m=c.history();S.lauf=p;sichern()}};
  function schluss(e,grund){aus=true;blick=null;ton('ende');if(eg){const gut=eg.z=='remis'?e==.5:e==1;if(gut){S.end[eg.id]=(S.end[eg.id]||0)+(p.hilfe?0:1);if(p.hilfe&&!S.end[eg.id])delete S.end[eg.id]}sichern();zeig();const n=ENDSPIELE[ENDSPIELE.indexOf(eg)+1];melde(gut?(p.hilfe?`<strong>Geschafft (${grund}).</strong> Jetzt noch einmal ohne Tipp, dann zählt es.`:`<strong>Geschafft (${grund}).</strong> Dieses Endspiel kannst du.`):`<strong>Nicht geschafft: ${grund}.</strong> Lies die Regeln noch einmal und probier es erneut.`,gut?'gut':'falsch');{const w=gut&&!p.hilfe&&n;knoepfe(kb('geh|endspiele','liste','Übersicht')+(w?kb(`eg|${eg.id}`,'neu','Noch einmal'):'')+kb(`eg|${w?n.id:eg.id}`,'',w?'Nächstes':'Noch einmal',1))};return}
    S.lauf=null;let w='';plus('p');if(!p.hilfe&&!p.basis){const a=S.spiel;S.spiel=elo(S.spiel,st.elo,e,S.spielN<10?48:28);S.spielN++;S.verlauf.push([tag(),S.spiel]);if(S.verlauf.length>60)S.verlauf.shift();w=` Wertung ${a} → ${S.spiel}.`}else w=' Nicht gewertet, weil du Hilfe oder eine Eröffnungsstellung genutzt hast.';
    if(e==1&&!p.hilfe&&!p.basis)S.sieg[st.elo]=(S.sieg[st.elo]||0)+1;
    if(c.history().length>3){S.partien.unshift({d:tag(),g:`Gegen ${st.name} (${st.elo})`,e,f:p.f,m:c.history(),o:eroeffName(c.history()).name});S.partien.length=Math.min(S.partien.length,25)}sichern();zeig();
    melde(`<strong>${e==1?'Gewonnen':e==0?'Verloren':'Remis'}: ${grund}.</strong>${w}`,e==1?'gut':e==0?'falsch':'');knoepfe(kb('geh|spielen','liste','Übersicht')+kb('neu','neu','Revanche')+(c.history().length>3?kb('ana|0','','Analysieren',1):''))}
  function pruef(){if(c.isGameOver()){schluss(c.isCheckmate()?(c.turn()==p.f?0:1):.5,ENDE(c));return true}
    if(eg){if(eg.z=='dame'&&last?.promotion=='q'&&last.color==p.f){const n=c.attackers(last.to,p.f=='w'?'b':'w').length&&!c.attackers(last.to,p.f).length;if(!n){schluss(1,'Bauer umgewandelt');return true}}
      if(eg.z=='remis'&&c.history().length>=50){schluss(.5,'25 Züge gehalten');return true}if(eg.z=='remis'&&last?.promotion&&last.color!=p.f){schluss(0,'der Bauer ist durch');return true}
      if(eg.z!='remis'&&!c.board().flat().some(q=>q&&q.color==p.f&&q.type!='k')){schluss(.5,'kein Material mehr');return true}}return false}
  async function gegner(){if(aus||c.turn()==p.f)return;denkt=true;zeig();if(!eg)melde(urt?`${urt}<br>Ich überlege …`:'Ich überlege …',urtArt);const t=Date.now();let u;try{u=eg?(await denk(c.fen(),{nodes:150000})).best:await botZug(c,st)}catch{if(my!=lauf)return;denkt=false;melde('<strong>Der Schachcomputer antwortet nicht.</strong> Prüfe deine Verbindung und versuch es noch einmal.','falsch');knoepfe(kb('pweiter','','Noch einmal versuchen',1));return}
    await wait(Math.max(0,(eg?350:500+Math.random()*500)-(Date.now()-t)));if(my!=lauf||aus)return;denkt=false;last=c.move(uci(u));zugTon(last);speich();if(pruef())return;zeig();melde(`${urt?urt+'<br>':''}${eg?'Der Gegner spielt':'Ich spiele'} <strong>${de(last.san)}</strong>. Du bist am Zug.`,urtArt);urt=urtArt='';bewerte()}
  // Nach jedem eigenen Zug: Abzeichen und kurze Begründung (keine Hilfe vorab, die Partie bleibt gewertet)
  async function richter(fen,verl){denkt=true;zeig();melde(`Du spielst <strong>${de(last.san)}</strong>. Ich schaue mir den Zug an …`);try{const u=await beurteile(fen,last.from+last.to+(last.promotion||''),p.f,null,verl,buch().has(key(c.fen())));if(my!=lauf||aus)return;U[c.history().length]=u.art;urt=kurzUrteil(u);urtArt=['ungenau'].includes(u.art)?'tipp':['fehler','patzer','verpasst'].includes(u.art)?'falsch':'gut';speich();zeig();melde(urt,urtArt);await wait(900)}catch{}if(my!=lauf||aus)return;denkt=false;gegner()}
  sitzung={art:'partie',p,gegner,regeln:()=>melde(regeln),fen:()=>c.fen(),farbe:p.f,zug(m){if(denkt||aus||c.turn()!=p.f)return;const fen=c.fen(),verl=c.history({verbose:true});last=c.move(m);zugTon(last);speich();if(pruef())return;if(!eg)return richter(fen,verl);gegner();bewerte()},
    async tipp(){if(denkt||aus)return;p.hilfe=true;const f=c.fen();melde('Suche den besten Zug …');try{const r=await denk(f,{nodes:200000});if(my!=lauf||c.fen()!=f)return;const u=r.best;brett.show(c,{last,can:p.f,arrows:[[u.slice(0,2),u.slice(2,4),'gut']]});melde(`Tipp: <strong>${san(f,u)}</strong>`,'tipp')}catch{melde('Der Tipp ist gerade nicht verfügbar.')}},
    zurueck(){if(denkt||aus)return;if(c.history().length<=vor()+(c.turn()==p.f?1:0))return melde('Hier gibt es noch keinen Zug zum Zurücknehmen.');p.hilfe=true;c.undo();if(c.turn()!=p.f&&c.history().length>vor())c.undo();const h=c.history({verbose:true});for(const k of Object.keys(U))if(+k>h.length)delete U[k];last=h.at(-1)||null;blick=null;speich();zeig();melde('Zug zurückgenommen. Die Partie wird nicht mehr gewertet.');if(c.turn()!=p.f)gegner();else bewerte()},
    aufgeben(b){if(b.dataset.sicher)return schluss(0,'aufgegeben');b.dataset.sicher=1;$('span',b).textContent='Sicher?';b.classList.add('rot')},wert(){p.leiste=!p.leiste;if(p.leiste)p.hilfe=true;speich();malen();bewerte()},
    blick(k){blick=k==c.history().length?null:k;zeig()}};
  if(!pruef()){zeig();if(c.turn()==p.f){melde(eg&&!p.m.length?regeln+' <strong>Du bist am Zug.</strong>':'Du bist am Zug.');bewerte()}else gegner()}}
function wertleiste(cp,matt){const w=$('#wert');if(!w)return;if(w.classList.contains('aus')){w.classList.remove('aus');passe()}const g=gew(cp);w.classList.toggle('um',brett.flip);$('i',w).style.height=g+'%';const s=$('span',w);s.textContent=matt?'M'+Math.abs(matt):(Math.abs(cp)/100).toFixed(1).replace('.',',');s.className=(cp>=0)!=brett.flip?'unten':'oben';s.style.color=cp>=0?'#262421':'#fff'}

// ---------- Analyse ----------
const ART={buch:'Buchzug',best:'Bester Zug',gut:'Gut',ungenau:'Ungenau',fehler:'Fehler',patzer:'Patzer'};
async function analyse(i){const p=S.partien[i];if(!p)return geh('spielen');const my=++lauf;
  brettSeite({zur:'geh|spielen',titel:'Analyse',unter:esc(p.g)+(p.o?', '+esc(p.o):''),leiste:true,ex:'<div id="gr"></div>'});melde('Stockfish prüft die Partie …');knoepfe(kb('as|-','zur','Zurück')+kb('as|f','fehler','Fehler')+kb('bericht','liste','Bericht')+kb('as|+','','Weiter',1));let bericht='';
  brett.setFlip(p.f=='b');const c=new Chess();const P=[{fen:c.fen()}];for(const m of p.m){const v=c.move(m);P.push({fen:c.fen(),v,ende:c.isGameOver()?(c.isCheckmate()?(c.turn()=='w'?-10000:10000):0):null})}
  let k=0;const b=eroeffName(p.m).tief;
  const zeig=()=>{const q=P[k],vo=P[k-1];const ar=[];if(q.art&&vo?.best&&!['best','buch'].includes(q.art))ar.push([vo.best.slice(0,2),vo.best.slice(2,4),'gut']);brett.show(new Chess(q.fen),{last:q.v,arrows:ar,mark:q.art?[q.v.to,'z-'+q.art]:null});if(q.cp!=null)wertleiste(q.cp,q.matt);
    if(q.art)melde(`<strong>${de(q.v.san)}: ${ART[q.art]}.</strong> ${q.art=='buch'?'Bekannte Eröffnungstheorie.':q.art=='best'?'':vo.best?`Am besten war ${san(vo.fen,vo.best)}${vo.pv?` (${folge(vo.fen,vo.pv)})`:''}.`:''}`,{best:'gut',patzer:'falsch',fehler:'falsch'}[q.art]||'');else if(!k&&P.fertig)melde('Geh die Partie Zug für Zug durch oder spring direkt zum nächsten Fehler.');
    $$('#zl button').forEach((e,x)=>e.classList.toggle('an',x+1==k));ende();$('#gr line')?.setAttribute('x1',k/(P.length-1)*300);$('#gr line')?.setAttribute('x2',k/(P.length-1)*300)};
  const zl=()=>{$('#zl').innerHTML=p.m.map((s,x)=>`${x%2?'':`<b>${x/2+1}.</b>`}<button data-a="as|=${x+1}" class="${P[x+1].art?'z-'+P[x+1].art:''}">${de(s)}</button>`).join('')};
  sitzung={art:'analyse',bericht(){if(!bericht)return melde('Der Bericht kommt, sobald die Prüfung fertig ist.');blatt(`<h2>${esc(p.g)}</h2>${bericht}`)},schritt(w){if(w=='f'){let n=P.findIndex((q,x)=>x>k&&q.v?.color==p.f&&['patzer','fehler','ungenau'].includes(q.art));if(n<0)n=P.findIndex(q=>q.v?.color==p.f&&['patzer','fehler','ungenau'].includes(q.art));if(n<0)return melde('Keine Fehler gefunden. Stark gespielt.','gut');k=n}else if(w[0]=='=')k=+w.slice(1);else k=w=='0'?0:Math.max(0,Math.min(P.length-1,k+(w=='+'?1:-1)));zeig()},fen:()=>P[k].fen,farbe:p.f};
  zl();k=0;zeig();
  try{for(let x=0;x<P.length;x++){const q=P[x];if(q.ende!=null)q.cp=q.ende;else{const r=await denk(q.fen,{nodes:p.m.length>120?70000:120000});if(my!=lauf)return;const l=r.linien[0];const w=q.fen.split(' ')[1]=='w';q.cp=w?l.cp:-l.cp;q.matt=l.matt;q.best=l.pv[0];q.pv=l.pv.slice(0,5)}
    if(x){const o=P[x-1],w=q.v.color=='w'?1:-1;const u=q.v.from+q.v.to+(q.v.promotion||'');q.dw=Math.max(0,gew(o.cp*w)-gew(q.cp*w));q.art=x<=b?'buch':u==o.best||q.dw<1.5?'best':q.dw<6?'gut':q.dw<11?'ungenau':q.dw<20?'fehler':'patzer'}
    if(!P.beruehrt&&x%4==0)melde(`Stockfish prüft die Partie: ${Math.round(x/P.length*100)} %`)}}catch{if(my==lauf)melde('<strong>Die Analyse ist abgebrochen.</strong> Öffne die Partie noch einmal.','falsch');return}
  P.fertig=true;const gen=f=>{const a=P.filter(q=>q.v?.color==f).map(q=>Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*q.dw)-3.1669)));return a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):0};const g=p.f=='w'?'b':'w';
  const neu=p.q==null;p.q=gen(p.f);if(neu){S.ana++;for(let x=1;x<P.length;x++){const q=P[x];if(q.v.color==p.f&&['patzer','fehler'].includes(q.art)&&P[x-1].best&&!S.eigen.some(e=>e.f==P[x-1].fen)){const o=P[x-1];S.eigen.push({f:o.fen,s:q.v.san,b:o.best,w:Math.round(gew(o.cp*(p.f=='w'?1:-1)))})}}S.eigen=S.eigen.slice(-40)}sichern();
  const pt=P.map((q,x)=>`${(x/(P.length-1)*300).toFixed(1)},${(60-gew(q.cp)*.6).toFixed(1)}`).join(' ');$('#gr').innerHTML=`<svg class="graf" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Verlauf der Bewertung"><polygon points="0,60 ${pt} 300,60"/><line x1="0" x2="0" y1="0" y2="60"/></svg>`;
  $('#gr svg').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();sitzung.schritt('='+Math.round((e.clientX-r.left)/r.width*(P.length-1)))};
  const n=(f,a)=>P.filter(q=>q.v?.color==f&&q.art==a).length;bericht=`<table><thead><tr><th></th><th>Du</th><th>Gegner</th></tr></thead><tbody><tr><td>Genauigkeit</td><td><strong>${p.q} %</strong></td><td>${gen(g)} %</td></tr>${Object.entries(ART).map(([a,t])=>`<tr><td><i class="pkt z-${a}"></i>${t}</td><td>${n(p.f,a)}</td><td>${n(g,a)}</td></tr>`).join('')}</tbody></table>${S.eigen.length?'<button data-a="tak|eigen">Eigene Fehler nachspielen</button>':''}`;zl();zeig()}
function blatt(h){const d=document.createElement('dialog');d.className='blatt';d.innerHTML=h+'<button class="zu">Schließen</button>';document.body.append(d);d.onclick=e=>{if(e.target==d||e.target.closest('button'))d.close()};d.onclose=()=>d.remove();d.showModal();return d}
const folge=(fen,pv)=>{const c=new Chess(fen);return pv.map(u=>zug(c,uci(u))?.san).filter(Boolean).map(de).join(' ')};

// ---------- Endspiele ----------
function endSeite(){const n=ENDSPIELE.filter(e=>S.end[e.id]).length;app.innerHTML=`<div class="seite"><header class="kopf"><h1>Endspiele</h1><p>${n} von ${ENDSPIELE.length} geschafft. Du spielst gegen Stockfish in voller Stärke.</p></header><div class="karten">${ENDSPIELE.map(e=>`<button class="karte" data-a="eg|${e.id}">${miniBrett(e.f,e.f.split(' ')[1]=='b')}<span><strong>${e.n}</strong><small>Ziel: ${ZIEL[e.z]}</small><small>${S.end[e.id]?'Geschafft':['Grundlage','Wichtig bis 1200','Wichtig bis 1500'][e.st-1]}</small></span></button>`).join('')}</div></div>`;motorStart().catch(()=>{})}

// ---------- Aktionen ----------
const AKT={
 los(e){S.start=+e;S.tac=S.spiel=+e;sichern();geh('start')},geh,kurs:id=>{lauf++;kursSeite(id)},lern:id=>lektion(id),ueb:id=>ueben(id),
 wdh(){const f=faellig();if(f.length)ueben(f[0],f.slice(1))},vs:i=>vorschau(+i),vz(w){sitzung.vz(w)},vende(){vende()},lweiter(){sitzung.weiter()},lrueck(){sitzung.rueck()},frag(){fragen()},
 trwahl(k,b){wahl.tr=+k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x==b))},schnell(){const f=S.nf||'w';S.nf=f=='w'?'b':'w';S.pause=null;S.lauf={tr:1,st:10,f,q:1,m:[]};sichern();geh('spielen')},pstill(){sitzung.stillAn()},trneu(){sitzung.p.q?AKT.schnell():trainer({tr:1,st:sitzung.p.st,f:sitzung.p.f,m:[]})},
 pmehr(){const s=sitzung,d=blatt(`<h2>Partie</h2><button data-b="stillAn">${S.vorab?'Besten Zug erst nach meinem Zug zeigen':'Besten Zug schon vorher zeigen'}</button><button data-b="wertAn">${s.p.leiste?'Bewertungsleiste ausblenden':'Bewertungsleiste zeigen'}</button><button data-b="wartenAn">${S.warten?'Gegner antwortet wieder sofort':'Nach jedem Zug warten, bis ich weitertippe'}</button><button data-b="auf">Aufgeben</button>`);d.addEventListener('click',e=>{const a=e.target.dataset?.b;if(a=='auf'){const x=blatt('<h2>Wirklich aufgeben?</h2><button data-b="ja">Ja, aufgeben</button>');x.addEventListener('click',q=>{if(q.target.dataset?.b=='ja'&&sitzung==s)s.aufgeben()})}else if(a)s[a]()})},egregel(){sitzung.regeln()},bericht(){sitzung.bericht()},pzur(){const p=S.lauf;if(p){S.pause=p;S.lauf=null;sichern()}geh('spielen')},fort(){S.lauf=S.lauf||S.pause;S.pause=null;sichern();geh('spielen')},wdhw(){const r=sitzung.rest;ueben(r[0],r.slice(1))},ltipp(){sitzung.tipp()},
 farbe(k){fi.s=k;$$('.filter .wahl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a=='farbe|'+k));ol()},
 abhier(){const v=sitzung.verl();const f=sitzung.farbe;S.lauf={tr:1,st:wahl.st??10,f,m:v,basis:v.length};sichern();geh('spielen')},
 tak:m=>taktik(m),motiv:motivSeite,tend(){geh('taktik')},ttipp(){sitzung.tipp()},tloes(){sitzung.loesung()},tweiter(){aufgabe(sitzung.A)},eigenw(){naechsteEigen()},
 async tnoch(b){const s=sitzung,my=lauf,f=s.fen();b.disabled=true;melde('Stockfish rechnet …');try{const r=await denk(f,{nodes:200000});if(my!=lauf)return;const l=r.linien[0];melde(l?`Endstellung: ${l.matt?`Matt in ${Math.abs(l.matt)}`:`Vorteil ${(Math.abs(l.cp)/100).toFixed(1).replace('.',',')} für ${(l.cp>0)==(f.split(' ')[1]=='w')?'Weiß':'Schwarz'}`}. So geht es weiter: ${folge(f,l.pv.slice(0,6))}`:'Matt. Die Partie ist zu Ende.')}catch{melde('Die Analyse ist gerade nicht verfügbar.')}},
 stufe(i){wahl.st=+i;$$('.gegner button').forEach((b,x)=>b.setAttribute('aria-pressed',x==i))},pfarbe(k,b){wahl.f=k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x==b))},
 neu(){const f=wahl.f=='z'?(Math.random()<.5?'w':'b'):wahl.f;const st=wahl.st??10;wahl.tr?trainer({tr:1,st,f,m:[]}):partie({st,f,m:[]})},
 ptipp(){sitzung.tipp()},prueck(){sitzung.zurueck()},pauf(b){sitzung.aufgeben(b)},pwert(){sitzung.wert()},pweiter(){const p=sitzung.p;p.tr?trainer(S.lauf||p):partie(p.end?{...p}:S.lauf||p)},blick(k){sitzung.blick(+k)},
 eg(id){const e=ENDSPIELE.find(e=>e.id==id);partie({end:id,start:e.f,f:e.f.split(' ')[1],m:[]})},egneu(){AKT.eg(sitzung.p.end)},
 ana:i=>analyse(+i),as(w){sitzung.schritt(w)},
 pgn(f){const t=$('#pgn').value.trim();const c=new Chess();try{c.loadPgn(t);if(c.history().length<2)throw 0}catch{return melde('<strong>Das ist keine lesbare Partie.</strong> Kopiere den ganzen PGN-Text mit allen Zügen.','falsch')}
   const h=c.getHeaders();if(h.SetUp=='1'||h.FEN)return melde('Partien mit eigener Startstellung gehen hier nicht.','falsch');const ok=s=>s&&s!='?'?s:'';const g=ok(f=='w'?h.Black:h.White);const r=h.Result;const e=r=='1/2-1/2'?.5:r=='1-0'?(f=='w'?1:0):r=='0-1'?(f=='b'?1:0):null;S.partien.unshift({d:tag(),g:g?`Gegen ${g.slice(0,40)}`:'Eingefügte Partie',e,f,m:c.history(),o:eroeffName(c.history()).name});S.partien.length=Math.min(S.partien.length,25);sichern();analyse(0)},
 async kopie(){const t=JSON.stringify(S);$('#sicher').value=t;try{await navigator.clipboard.writeText(t);melde('Kopiert. Bewahre den Text gut auf.','gut')}catch{$('#sicher').select();melde('Der Text steht im Feld. Kopiere ihn von dort.')}},
 einspielen(){try{const x=JSON.parse($('#sicher').value);if(!x||x.v!=1||!x.lin)throw 0;S={...structuredClone(LEER),...x};sichern();zeige()}catch{melde('<strong>Das ist kein gültiger Lernstand.</strong>','falsch')}}};
let frage=null;(async()=>{try{frage=await window.claude?.use?.('sample')||null}catch{}})();
init({S:()=>S,sitzung:()=>sitzung,setSitzung:s=>{sitzung=s},lauf:()=>lauf,neuLauf:()=>++lauf,brett:()=>brett,frage:()=>frage,rahmen,kb,ic,ende,passe,sichern,ton,zugTon,denk,botZug,STUFEN,LIN,kommentar,eroeffName,plus,plusTage,tag,datum,wertleiste,ENDE,imBuch:f=>buch().has(key(f)),botStart});
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(sitzung?.vor){if(e.key=='ArrowRight')sitzung.vz('+');if(e.key=='ArrowLeft')sitzung.vz('-');return}if(sitzung?.schritt){if(e.key=='ArrowRight')sitzung.schritt('+');if(e.key=='ArrowLeft')sitzung.schritt('-')}});
zeige();
if('serviceWorker'in navigator&&!window.claude?.use&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
