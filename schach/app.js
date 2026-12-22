import {Chess} from './chess.js';
import {Board} from './brett.js';
import {denk,start as motorStart,STUFEN,botZug} from './motor.js';
import {MOTIVE,ENDSPIELE,WEG,START_REP} from './inhalt.js';
import TEXT from './eroeffnungen.js';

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
const eroeffName=ms=>{const b=buch(),c=new Chess();let r=null,t=0;ms.forEach((m,i)=>{if(!zug(c,m))return;const e=b.get(key(c.fen()));if(e&&i>1){r=e.mehr?e.n:`${e.n}, ${e.v}`;t=i+1}});return{name:r,tief:t}};

// ---------- Speicher ----------
const LEER={v:1,zeit:0,start:0,tac:800,spiel:800,tacN:0,spielN:0,ok:0,mot:{},lin:{},end:{},sieg:{},ana:0,partien:[],falsch:[],eigen:[],gesehen:[],tage:{},verlauf:[],rush:0,ton:true,lauf:null};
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
function brettSeite(html,{leiste=false}={}){app.innerHTML=`<div class="spiel"><div class="brettsp${leiste?' mitleiste':''}">${leiste?'<div class="wert" id="wert" hidden><i></i><span></span></div>':''}<div id="b"></div></div><section class="feld" id="f">${html}</section></div>`;brett=new Board($('#b'),m=>sitzung?.zug?.(m));scrollTo(0,0);return $('#f')}
const melde=(txt,art='')=>{const m=$('#m');if(m){m.className='meld '+art;m.innerHTML=txt}};
const balken=(a,b)=>`<span class="balken"><i style="width:${Math.min(100,b?a/b*100:0)}%"></i></span>`;
function aktion(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...p]=b.dataset.a.split('|');AKT[a]?.(...p,b)}
document.addEventListener('click',aktion);
function geh(r){if(location.hash.slice(1)==r)zeige();else location.hash=r}
function zeige(){lauf++;sitzung=null;let r=location.hash.slice(1);if(!REITER.includes(r))r='start';$$('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash=='#'+r));
  document.body.dataset.r=r;if(!S.start)return willkommen();({start:startSeite,eroeffnungen:eroeffSeite,taktik:taktikSeite,spielen:spielSeite,endspiele:endSeite})[r]()}
addEventListener('hashchange',zeige);

// ---------- Start ----------
function willkommen(){app.innerHTML=`<div class="seite schmal"><h1>Schach 1500</h1><p class="gross">Eröffnungen, Taktik, Endspiele und Partien gegen den Computer. Schritt für Schritt bis 1500 Elo.</p><h2>Wo stehst du gerade?</h2><div class="liste">${[[400,'Ich kenne gerade die Regeln'],[700,'Ich spiele ab und zu'],[1000,'Ich spiele regelmäßig online'],[1250,'Ich will nur noch die letzten Punkte']].map(([e,t])=>`<button class="zeile" data-a="los|${e}"><span><strong>${t}</strong><small>Start bei etwa ${e}</small></span>${pfeil}</button>`).join('')}</div></div>`}
const pfeil='<svg class="pf" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
function zaehler(k){const[a,p]=k.split(':');if(a=='m')return S.mot[p]||0;if(a=='o')return Object.values(S.lin).filter(x=>x.b>=1).length;if(a=='e')return p.split(',').filter(x=>S.end[x]).length;if(a=='b')return Object.entries(S.sieg).reduce((s,[e,n])=>s+(+e>=+p?n:0),0);if(a=='a')return S.ana;if(a=='t')return S.ok}
const faellig=()=>Object.entries(S.lin).filter(([i,x])=>LIN.has(i)&&x.d<=tag()).map(([i])=>i);
const etappe=()=>{const i=WEG.findIndex(w=>w.elo>S.start&&w.a.some(a=>zaehler(a[1])<a[2]));return i<0?WEG.length-1:i};
function startSeite(){const h=heute(),f=faellig(),et=etappe(),w=WEG[et],x=e=>Math.max(0,Math.min(100,(e-400)/1100*100));
  const naechste=naechsteLinie();const s=serie();
  const plan=[['taktik',`${h.t} von 10 Taktikaufgaben`,'Schult das Auge für Kombinationen',h.t,10,'tak|mix'],['eroeffnungen',f.length?`${f.length} ${f.length==1?'Variante':'Varianten'} wiederholen`:naechste?`Neu lernen: ${esc(naechste.o.n)}`:'Eröffnungen wiederholen',f.length?'Heute fällig':naechste?esc(naechste.l.n):'Alles gelernt',h.o,2,f.length?'wdh':naechste?`lern|${naechste.l.id}`:'geh|eroeffnungen'],['spielen','Eine Partie spielen','Danach die Fehler ansehen',h.p,1,'geh|spielen']];
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Dein Weg zu 1500</h1><p>${s?`${s} ${s==1?'Tag':'Tage'} in Folge trainiert`:'Heute ist ein guter Tag zum Anfangen'}</p></header>
  <section class="weg"><div class="skala"><i class="fuell" style="width:${x(S.spiel)}%"></i>${WEG.map((q,i)=>`<b class="${i<et?'fertig':i==et?'jetzt':''}" style="left:${x(q.elo)}%">${q.elo}</b>`).join('')}</div>
  <div class="zahlen"><div><strong>${S.spiel}</strong><span>Partien${S.spielN?`, ${S.spielN} gewertet`:', noch keine gewertet'}</span></div><div><strong>${S.tac}</strong><span>Taktik${S.tacN?`, ${S.tacN} gelöst oder versucht`:', noch nichts gelöst'}</span></div></div>
  ${kurve()}<p class="klein">Die Zahlen gelten nur in dieser App. Auf Chess.com kann deine Wertung abweichen.</p></section>
  <h2>Heute</h2><div class="liste">${plan.map(([r,t,d,a,b,k])=>`<button class="zeile${a>=b?' ok':''}" data-a="${k}"><span class="ring" style="--p:${Math.min(100,a/b*100)}">${a>=b?haken:''}</span><span><strong>${t}</strong><small>${d}</small></span>${pfeil}</button>`).join('')}</div>
  <h2>Etappe bis ${w.elo}: ${w.t}</h2><p>${w.d}</p><div class="liste">${w.a.map(([t,k,z,r])=>{const n=Math.min(z,zaehler(k));const m=k[0]=='m'?`tak|${k.slice(2)}`:`geh|${r}`;return `<button class="zeile${n>=z?' ok':''}" data-a="${m}"><span><strong>${t}</strong>${balken(n,z)}</span><em>${n} / ${z}</em></button>`}).join('')}</div>
  <details><summary>Einstellungen und Sicherung</summary><p><label class="schalter"><input type="checkbox" id="ton" ${S.ton?'checked':''}> Töne</label></p><p>Sichere deinen Lernstand als Text oder übertrage ihn auf ein anderes Gerät.</p><div class="reihe"><button data-a="kopie">Lernstand kopieren</button><button data-a="einspielen">Eingefügten Text laden</button></div><textarea id="sicher" rows="3" aria-label="Gesicherter Lernstand" placeholder="Gesicherten Text hier einfügen"></textarea><p id="m" class="meld"></p><p class="klein">Schachcomputer: Stockfish 19 (GPLv3). Figuren: Colin M. L. Burnett. Regeln: chess.js.</p></details></div>`;
  $('#ton').onchange=e=>{S.ton=e.target.checked;sichern()}}
const haken='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L19 7"/></svg>';
function kurve(){const v=S.verlauf;if(v.length<3)return'';const a=v.map(x=>x[1]),mi=Math.min(...a)-20,ma=Math.max(...a)+20;const P=v.map((x,i)=>`${(i/(v.length-1)*300).toFixed(1)},${(60-(x[1]-mi)/(ma-mi)*56-2).toFixed(1)}`).join(' ');return `<svg class="kurve" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Verlauf deiner Partiewertung von ${a[0]} bis ${a.at(-1)}"><polyline points="${P}"/></svg><p class="klein">Partiewertung über die letzten ${v.length} gewerteten Partien</p>`}
function naechsteLinie(){const ids=[...START_REP,...EROEFF.filter(o=>!START_REP.includes(o.id)).sort((a,b)=>a.st-b.st).map(o=>o.id)];for(const i of ids){const o=EROEFF.find(o=>o.id==i);const l=o.lin.find(l=>!S.lin[l.id]);if(l)return{o,l}}return null}

// ---------- Eröffnungen ----------
let fi={s:'alle',q:''};
function eroeffSeite(){const f=faellig(),g=Object.values(S.lin).filter(x=>x.b>=1).length;
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Eröffnungen</h1><p>${EROEFF.length} Kurse, ${LIN.size} Varianten, ${g} gelernt</p></header>
  ${f.length?`<button class="gross-k" data-a="wdh">${f.length} fällige ${f.length==1?'Variante':'Varianten'} wiederholen</button>`:''}
  <div class="filter"><input id="suche" type="search" placeholder="Eröffnung suchen" aria-label="Eröffnung suchen" value="${esc(fi.q)}"><div class="wahl" role="group" aria-label="Farbe">${[['alle','Alle'],['w','Weiß'],['b','Schwarz']].map(([k,t])=>`<button data-a="farbe|${k}" aria-pressed="${fi.s==k}">${t}</button>`).join('')}</div></div><div id="ol"></div></div>`;
  $('#suche').oninput=e=>{fi.q=e.target.value;ol()};ol()}
function ol(){const q=fi.q.trim().toLowerCase();const L=EROEFF.filter(o=>(fi.s=='alle'||o.s==fi.s)&&(!q||(o.n+' '+o.eco+' '+o.lin.map(l=>l.n).join(' ')).toLowerCase().includes(q)));
  const k=o=>{const n=o.lin.filter(l=>S.lin[l.id]?.b>=1).length;return `<button class="karte" data-a="kurs|${o.id}">${mini(o)}<span><strong>${esc(o.n)}</strong><small>${o.s=='w'?'Weiß':'Schwarz'}${o.eco!='-'?', '+o.eco:''}, ${['leicht','mittel','anspruchsvoll'][o.st-1]}</small>${balken(n,o.lin.length)}<small>${n} von ${o.lin.length} gelernt</small></span></button>`};
  const e=!q?L.filter(o=>START_REP.includes(o.id)):[];const r=L.filter(o=>!e.includes(o));
  $('#ol').innerHTML=(e.length?`<h2>Damit anfangen</h2><div class="karten">${e.map(k).join('')}</div><h2>Alle weiteren</h2>`:'')+(r.length?`<div class="karten">${r.sort((a,b)=>a.st-b.st).map(k).join('')}</div>`:e.length?'':'<p>Nichts gefunden. Versuch es mit einem anderen Namen oder dem ECO-Code, zum Beispiel C50.</p>')}
const miniC={};function mini(o){if(miniC[o.id])return miniC[o.id];const c=new Chess();const z=o.lin[0].z;for(const m of z.slice(0,Math.min(z.length,o.id.startsWith('fallen')?6:7)))c.move(m.s);return miniC[o.id]=miniBrett(c.fen(),o.s=='b')}
function miniBrett(fen,flip){const N={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};let h='';const b=new Chess(fen).board();b.forEach((r,y)=>r.forEach((p,x)=>{if(p){const X=flip?7-x:x,Y=flip?7-y:y;h+=`<i class="pc ${N[p.type]} ${p.color=='w'?'white':'black'}" style="left:${X*12.5}%;top:${Y*12.5}%"></i>`}}));return `<span class="mini">${h}</span>`}
function kursSeite(id){const o=EROEFF.find(o=>o.id==id);const f=brettSeite(`<button class="zur" data-a="geh|eroeffnungen">Alle Eröffnungen</button><h1>${esc(o.n)}</h1><p>${esc(o.d)}</p><ul class="ideen">${o.ideen.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><h2>Varianten</h2><div class="liste">${o.lin.map(l=>{const s=S.lin[l.id];return `<div class="var"><div><strong>${esc(l.n)}</strong><small>${s?s.b>=1?`Gelernt, nächste Wiederholung ${s.d<=tag()?'heute':datum(s.d)}`:'Angefangen':`${Math.ceil(l.z.length/2)} Züge`}</small></div><div class="reihe"><button class="${s?'':'haupt'}" data-a="lern|${l.id}">Lernen</button><button class="${s?'haupt':''}" data-a="ueb|${l.id}">Üben</button></div></div>`}).join('')}</div>`);
  brett.setFlip(o.s=='b');const c=new Chess();const z=o.lin[0].z.slice(0,7);let m;for(const x of z)m=c.move(x.s);brett.show(c,{last:m});sitzung={art:'kurs'};f.scrollTop=0}
const datum=d=>{const[y,m,t]=d.split('-');return `${+t}.${+m}.`};

// Eine Variante lernen (mit Pfeil) oder üben (ohne Hilfe)
function linie(id,lernen,rest=null){const{o,l}=LIN.get(id);const my=++lauf;
  brettSeite(`<button class="zur" data-a="kurs|${o.id}">${esc(o.n)}</button><h1>${esc(l.n)}</h1><p class="klein">${lernen?'Spiel den Zug, den der Pfeil zeigt, und lies dazu die Idee.':`Spiel die Züge aus dem Kopf.${rest?` Noch ${rest.length+1} in der Wiederholung.`:''}`}</p>${balken(0,1)}<div id="m" class="meld"></div><div id="zl" class="zuege"></div><div class="reihe" id="kn"></div>`);
  brett.setFlip(o.s=='b');const c=new Chess();let i=0,fehler=0,hilf=0,last=null,zeig=0;
  const kn=h=>$('#kn').innerHTML=h;
  const malen=()=>{$('.feld .balken i').style.width=i/l.z.length*100+'%';let h='';l.z.slice(0,Math.max(i,zeig)).forEach((z,k)=>{if(k%2==0)h+=`<b>${k/2+1}.</b>`;h+=`<span class="${k==i-1?'an':''}">${de(z.s)}</span>`});$('#zl').innerHTML=h;$('#zl').scrollTop=1e5};
  const pf=()=>{const t=new Chess(c.fen()).move(l.z[i].s);return[[t.from,t.to,'gut']]};
  async function weiter(){if(my!=lauf)return;malen();if(i>=l.z.length)return fertig();
    if(c.turn()!=o.s){sitzung.wart=true;brett.show(c,{last});await wait(i?(lernen?900:450):350);if(my!=lauf)return;const z=l.z[i];last=c.move(z.s);zugTon(last);i++;if(z.k)melde(`<strong>${o.s=='w'?'Schwarz':'Weiß'} spielt ${de(z.s)}.</strong> ${esc(z.k)}`);return weiter()}
    sitzung.wart=false;brett.show(c,{last,can:o.s,arrows:lernen?pf():[]});
    if(lernen){const z=l.z[i];melde(`<strong>Dein Zug: ${de(z.s)}</strong> ${esc(kommentar(z,o))}`,'tipp')}else if(!fehler||!sitzung.f)melde('Du bist am Zug.');
    kn(lernen?'':'<button data-a="ltipp">Zug zeigen</button>')}
  function fertig(){ton('ende');brett.show(c,{last});const s=S.lin[id]||{b:0,d:tag()};plus('o');
    if(lernen){if(!S.lin[id])S.lin[id]={b:0,d:tag()};melde('<strong>Durchgespielt.</strong> Jetzt einmal ohne Pfeile, dann sitzt die Variante.','gut');kn(`<button class="haupt" data-a="ueb|${id}">Jetzt üben</button><button data-a="kurs|${o.id}">Zum Kurs</button>`)}
    else{const f=fehler+hilf;const b=f==0?Math.min(6,s.b+1):f<=1?Math.max(1,s.b):0;S.lin[id]={b,d:b?plusTage([1,1,3,7,14,30,60][b]):tag()};
      melde(f==0?`<strong>Fehlerfrei.</strong> Nächste Wiederholung am ${datum(S.lin[id].d)}`:f<=1?'<strong>Fast perfekt.</strong> Morgen noch einmal.':`<strong>${f} Fehler.</strong> Versuch es gleich noch einmal.`,f<=1?'gut':'falsch');
      const sp=!c.isGameOver();kn(rest?.length?`<button class="haupt" data-a="wdhw">Nächste Variante</button>`:`${f>1?`<button class="haupt" data-a="ueb|${id}">Noch einmal</button>`:naechste(o,id)}${sp?`<button data-a="abhier">Ab hier gegen den Computer</button>`:''}<button data-a="kurs|${o.id}">Zum Kurs</button>`)}
    sichern()}
  sitzung={art:'linie',rest,fen:()=>c.fen(),farbe:o.s,verl:()=>c.history(),tipp(){hilf++;brett.show(c,{last,can:o.s,arrows:pf()});const z=l.z[i];melde(`<strong>${de(z.s)}</strong> ${esc(kommentar(z,o))}`,'tipp')},
    zug(m){if(this.wart||i>=l.z.length)return;const soll=l.z[i];const t=new Chess(c.fen()).move(m);
      if(t.san==soll.s)
        {last=c.move(m);zugTon(last);i++;this.f=false;const z=soll;brett.show(c,{last});if(!lernen)melde(`<strong>Richtig: ${de(z.s)}</strong> ${esc(kommentar(z,o))}`,'gut');weiter()}
      else{ton('falsch');const n=new Chess(c.fen());n.move(m);const auch=[...LIN.values()].some(x=>x.o==o&&x.l!=l&&passt(x.l,n.fen()));brett.refresh();
        if(auch){melde(`<strong>${de(t.san)} ist auch gut,</strong> gehört aber zu einer anderen Variante dieses Kurses. Hier geht es um „${esc(l.n)}“.`);brett.show(c,{last,can:o.s,arrows:lernen?pf():[]});return}
        if(!lernen){fehler++;this.f=true}brett.show(c,{last,can:o.s,arrows:pf()});melde(`<strong>${de(t.san)} passt hier nicht.</strong> Richtig ist ${de(soll.s)}. ${esc(kommentar(soll,o))}`,'falsch')}}};
  malen();weiter()}
const passt=(l,fen)=>{const c=new Chess();const k=key(fen);for(const z of l.z){c.move(z.s);if(key(c.fen())==k)return true}return false};
const naechste=(o,id)=>{const n=o.lin.find(l=>!S.lin[l.id]);return n?`<button class="haupt" data-a="lern|${n.id}">Nächste Variante lernen</button>`:''};

// ---------- Taktik ----------
let AUF=null;async function aufgaben(){if(AUF)return AUF;const r=await fetch(new URL('aufgaben.json',import.meta.url));if(!r.ok)throw new Error(r.status);return AUF=await r.json()}
function taktikSeite(){app.innerHTML=`<div class="seite"><header class="kopf"><h1>Taktik</h1><p>Deine Wertung: ${S.tac}. Gelöst: ${S.ok}.</p></header>
  <div class="drei"><button class="gross-k" data-a="tak|mix">Gewertete Aufgaben<small>Passend zu deiner Stärke</small></button><button class="gross-k blau" data-a="tak|sturm">Taktik-Sturm<small>3 Minuten, 3 Fehler. Rekord: ${S.rush}</small></button><button class="gross-k grau" data-a="tak|falsch" ${S.falsch.length?'':'disabled'}>Fehler wiederholen<small>${S.falsch.length?`${S.falsch.length} offen`:'Keine offen'}</small></button><button class="gross-k grau" data-a="tak|eigen" ${S.eigen.length?'':'disabled'}>Aus deinen Partien<small>${S.eigen.length?`${S.eigen.length} verpasste Züge`:'Erst eine Partie analysieren'}</small></button></div>
  <h2>Nach Motiv lernen</h2><div class="motive" id="mo">Aufgaben werden geladen …</div></div>`;
  const my=lauf;aufgaben().then(A=>{if(my!=lauf)return;const z={};A.forEach(a=>a.t.forEach(t=>z[t]=(z[t]||0)+1));$('#mo').innerHTML=Object.entries(MOTIVE).filter(([k])=>z[k]>4).map(([k,m])=>`<button class="karte" data-a="motiv|${k}"><span><strong>${m[0]}</strong><small>${m[1]}</small><small>${S.mot[k]||0} gelöst, ${z[k]} im Vorrat</small></span></button>`).join('')}).catch(()=>{if(my==lauf)$('#mo').textContent='Die Aufgaben konnten nicht geladen werden. Prüfe deine Verbindung und öffne die Seite neu.'})}
async function motivSeite(k){const m=MOTIVE[k];const my=++lauf;const A=await aufgaben();if(my!=lauf)return;const a=A.filter(x=>x.t.includes(k)&&x.n<=3).sort((x,y)=>x.r-y.r)[3]||A.find(x=>x.t.includes(k));
  brettSeite(`<button class="zur" data-a="geh|taktik">Alle Motive</button><h1>${m[0]}</h1><p class="gross">${m[1]}</p><p>${m[2]}</p><div id="m" class="meld">Beispiel: Schau dir die Lösung an.</div><div class="reihe"><button class="haupt" data-a="tak|${k}">Aufgaben starten</button><button data-a="motiv|${k}">Beispiel noch einmal</button></div>`);
  sitzung={art:'motiv'};const c=new Chess(a.f);const ich=c.turn()=='w'?'b':'w';brett.setFlip(ich=='b');brett.show(c);const nl=lauf;await wait(700);
  for(let i=0;i<a.m.length;i++){if(nl!=lauf)return;if(i%2){brett.show(c,{last:null,arrows:[[a.m[i].slice(0,2),a.m[i].slice(2,4),'gut']]});await wait(1300);if(nl!=lauf)return}const v=c.move(uci(a.m[i]));brett.show(c,{last:v});if(i%2)melde(`<strong>${de(v.san)}</strong> ${i==a.m.length-1?(c.isCheckmate()?'und Matt.':'und der Gewinn ist da.'):''}`,'gut');await wait(1100)}}
function waehle(A,mod){if(mod=='falsch'){const i=S.falsch[0];return A.find(a=>a.i==i)}
  let P=A;if(MOTIVE[mod])P=A.filter(a=>a.t.includes(mod));const ziel=mod=='sturm'?450+sitzung.punkte*45:MOTIVE[mod]?Math.max(450,S.tac-120):S.tac;const ges=new Set(S.gesehen);let F=P.filter(a=>!ges.has(a.i));if(!F.length){const weg=new Set(P.map(a=>a.i));S.gesehen=S.gesehen.filter(i=>!weg.has(i));F=P}
  F=F.map(a=>[Math.abs(a.r-ziel)+Math.random()*110,a]).sort((a,b)=>a[0]-b[0]).slice(0,8);return F[Math.random()*F.length|0]?.[1]}
async function taktik(mod){const my=++lauf;let A;try{A=await aufgaben()}catch{geh('taktik');return}if(my!=lauf)return;const st=mod=='sturm';
  brettSeite(`<button class="zur" data-a="tend">${st?'Sturm beenden':'Taktik'}</button><div class="tk"><h1>${st?'Taktik-Sturm':mod=='mix'?'Gewertete Aufgabe':mod=='falsch'?'Fehler wiederholen':mod=='eigen'?'Aus deinen Partien':MOTIVE[mod][0]}</h1><p id="ts" class="stand"></p></div><div id="m" class="meld"></div><div id="tm" class="chips"></div><div class="reihe" id="kn"></div>`);
  sitzung={art:'taktik',mod,punkte:0,leben:3,serie:0,ende:st?Date.now()+180e3:0};
  if(st){const s=sitzung;const uhr=()=>{if(sitzung!=s)return;const r=Math.max(0,s.ende-Date.now());$('#ts').textContent=`${Math.floor(r/6e4)}:${String(Math.floor(r/1e3)%60).padStart(2,'0')}   Punkte: ${s.punkte}   Leben: ${s.leben}`;if(!r||s.leben<1)return sturmEnde();setTimeout(uhr,200)};uhr()}
  if(mod=='eigen')naechsteEigen();else aufgabe(A)}
function sturmEnde(){const p=sitzung.punkte;lauf++;const neu=p>S.rush;if(neu)S.rush=p;sichern();ton('ende');sitzung={art:'aus'};brett.show(brett.chess);$('#tm').innerHTML='';melde(`<strong>${p} ${p==1?'Punkt':'Punkte'}.</strong> ${neu?'Neuer Rekord.':`Dein Rekord ist ${S.rush}.`}`,'gut');$('#kn').innerHTML='<button class="haupt" data-a="tak|sturm">Noch einmal</button><button data-a="geh|taktik">Fertig</button>'}
async function aufgabe(A){const s=sitzung,mod=s.mod,st=mod=='sturm';const a=waehle(A,mod);if(!a){melde('<strong>Alles erledigt.</strong> Keine offenen Fehler mehr.','gut');$('#kn').innerHTML='<button class="haupt" data-a="tak|mix">Weiter mit neuen Aufgaben</button>';$('#tm').innerHTML='';s.zug=null;brett.show(brett.chess||new Chess());return}
  const my=++lauf;const c=new Chess(a.f);const ich=c.turn()=='w'?'b':'w';let i=0,last=null,gef=false,aus=false,wart=true,tip=0;
  $('#tm').innerHTML='';if(!st)$('#ts').textContent=`Aufgabe etwa ${a.r}, du ${S.tac}${s.serie>1?`, ${s.serie} richtig in Folge`:''}`;
  brett.setFlip(ich=='b');brett.show(c);melde(`<strong>${ich=='w'?'Weiß':'Schwarz'} am Zug.</strong> ${a.t.includes('matt')?`Matt in ${a.n}.`:'Finde den besten Zug.'}`);
  $('#kn').innerHTML=st?'':'<button data-a="ttipp">Tipp</button><button data-a="tloes">Lösung</button>';
  const wert=ok=>{if(gef)return;gef=true;if(!st)plus('t');else if(ok)plus('t');if(!S.gesehen.includes(a.i))S.gesehen.push(a.i);if(S.gesehen.length>2500)S.gesehen.shift();
    if(mod!='falsch'&&!st){S.tac=elo(S.tac,a.r,ok?1:0,S.tacN<25?40:20);S.tacN++}
    if(ok){S.ok++;s.serie++;a.t.forEach(t=>{if(MOTIVE[t])S.mot[t]=(S.mot[t]||0)+1});if(a.t.includes('matt4'))S.mot.matt3=(S.mot.matt3||0)+1;S.falsch=S.falsch.filter(x=>x!=a.i)}else{s.serie=0;S.falsch=S.falsch.filter(x=>x!=a.i);S.falsch.push(a.i);if(S.falsch.length>200)S.falsch.shift()}
    if(!st)$('#ts').textContent=`Deine Wertung: ${S.tac}`;sichern()};
  const fertig=ok=>{aus=true;brett.show(c,{last});if(st){s.punkte++;ton('gut');setTimeout(()=>my==lauf&&sitzung==s&&aufgabe(A),350);return}
    if(ok)ton('gut');const mo=a.t.filter(t=>MOTIVE[t]&&t!='endspiel');melde(ok?'<strong>Gelöst.</strong>'+(mo.length?' '+MOTIVE[mo[0]][2]:''):'<strong>So geht es.</strong> Die Aufgabe kommt unter „Fehler wiederholen“ zurück.',ok?'gut':'');
    $('#tm').innerHTML=mo.map(t=>`<button data-a="motiv|${t}">${MOTIVE[t][0]}</button>`).join('');$('#kn').innerHTML='<button class="haupt" data-a="tweiter">Nächste Aufgabe</button><button data-a="tnoch">Analysieren</button>'};
  const gegner=async()=>{wart=true;brett.show(c,{last});await wait(st?230:420);if(my!=lauf)return;last=c.move(uci(a.m[i++]));zugTon(last);wart=false;brett.show(c,{last,can:ich})};
  Object.assign(s,{A,fen:()=>c.fen(),farbe:ich,tipp(){if(aus||wart)return;tip++;const u=a.m[i];if(tip==1){brett.show(c,{last,can:ich,mark:[u.slice(0,2),'tippf']});melde('Diese Figur zieht. Mit Tipp gelöst zählt die Aufgabe nicht als richtig.','tipp');if(!gef)wert(false)}else brett.show(c,{last,can:ich,arrows:[[u.slice(0,2),u.slice(2,4),'gut']]})},
    async loesung(){if(aus||wart)return;wert(false);aus=true;$('#kn').innerHTML='';while(i<a.m.length){if(my!=lauf)return;last=c.move(uci(a.m[i++]));zugTon(last);brett.show(c,{last});await wait(800)}if(my==lauf)fertig(false)},
    zug(m){if(aus||wart)return;const u=m.from+m.to+(m.promotion||'');const n=new Chess(c.fen());const v=n.move(m);
      if(u==a.m[i]||n.isCheckmate()){last=c.move(m);zugTon(last);i++;tip=0;if(i>=a.m.length||c.isCheckmate()){const ok=!gef;wert(true);fertig(ok);return}melde('<strong>Richtig.</strong> Weiter.','gut');gegner()}
      else{ton('falsch');wert(false);if(st){s.leben--;aus=true;brett.show(c,{last,arrows:[[a.m[i].slice(0,2),a.m[i].slice(2,4),'gut']]});if(s.leben>0)setTimeout(()=>my==lauf&&sitzung==s&&aufgabe(A),900);return}
        brett.show(c,{last,can:ich});melde(`<strong>${de(v.san)} ist es nicht.</strong> Prüfe Schachs, Schlagzüge und Drohungen und versuch es noch einmal.`,'falsch')}}});
  gegner()}
function naechsteEigen(){const s=sitzung,my=++lauf;const e=S.eigen[0];if(!e){$('#tm').innerHTML='';melde('<strong>Alle eigenen Fehler sind ausgebessert.</strong>','gut');$('#kn').innerHTML='<button class="haupt" data-a="geh|spielen">Neue Partie</button>';s.zug=null;return}
  const c=new Chess(e.f);let aus=false;$('#ts').textContent=`Noch ${S.eigen.length}`;brett.setFlip(c.turn()=='b');brett.show(c,{can:c.turn()});$('#tm').innerHTML='';melde(`Hier hast du <strong>${de(e.s)}</strong> gespielt. Finde etwas Besseres.`);$('#kn').innerHTML='<button data-a="tloes">Lösung</button>';
  const zu=t=>{aus=true;S.eigen.shift();sichern();melde(t,'gut');$('#kn').innerHTML='<button class="haupt" data-a="eigenw">Weiter</button>'};
  Object.assign(s,{fen:()=>c.fen(),farbe:c.turn(),loesung(){const v=c.move(uci(e.b));aus=true;brett.show(c,{last:v});const x=S.eigen.shift();S.eigen.push(x);sichern();melde(`Besser war <strong>${de(v.san)}</strong>. Die Stellung kommt noch einmal.`);$('#kn').innerHTML='<button class="haupt" data-a="eigenw">Weiter</button>'},
    async zug(m){if(aus)return;const n=new Chess(c.fen());const v=n.move(m);const u=m.from+m.to+(m.promotion||'');brett.show(n,{last:v});zugTon(v);if(u==e.b||n.isCheckmate())return ton('gut'),zu(`<strong>${de(v.san)} ist der beste Zug.</strong>`);
      melde('Ich prüfe deinen Zug …');try{const r=await denk(n.fen(),{nodes:120000});if(my!=lauf)return;const w=100-gew(r.linien[0]?.cp??0);if(w>=e.w-6)return ton('gut'),zu(`<strong>${de(v.san)} ist auch stark.</strong> Der Computer spielt ${san(e.f,e.b)}.`)}catch{}
      if(my!=lauf)return;ton('falsch');brett.show(c,{can:c.turn()});melde(`<strong>${de(v.san)} reicht nicht.</strong> Versuch es noch einmal.`,'falsch')}})}

// ---------- Spielen ----------
const gew=cp=>50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,cp))))-1);
let wahl={st:null,f:'w'};
function spielSeite(){if(S.lauf)return partie(S.lauf);if(wahl.st==null)wahl.st=STUFEN.reduce((a,s)=>Math.abs(s.elo-S.spiel)<Math.abs(STUFEN[a].elo-S.spiel)?s.id:a,0);
  app.innerHTML=`<div class="seite"><header class="kopf"><h1>Spielen</h1><p>Deine Wertung: ${S.spiel}</p></header><h2>Gegner</h2><div class="gegner">${STUFEN.map(s=>`<button data-a="stufe|${s.id}" aria-pressed="${wahl.st==s.id}"><i class="pc ${['pawn','pawn','knight','knight','bishop','rook','queen','king'][s.id]} ${s.id%2?'black':'white'}"></i><strong>${s.name}</strong><em>etwa ${s.elo}</em><small>${s.txt}</small>${S.sieg[s.elo]?`<small>${S.sieg[s.elo]}-mal besiegt</small>`:''}</button>`).join('')}</div>
  <h2>Deine Farbe</h2><div class="wahl">${[['w','Weiß'],['b','Schwarz'],['z','Zufall']].map(([k,t])=>`<button data-a="pfarbe|${k}" aria-pressed="${wahl.f==k}">${t}</button>`).join('')}</div><button class="gross-k" data-a="neu">Partie starten</button>
  <h2>Partien analysieren</h2>${S.partien.length?`<div class="liste">${S.partien.map((p,i)=>`<button class="zeile" data-a="ana|${i}"><span class="erg ${p.e==1?'s':p.e==0?'n':'r'}">${p.e==1?'Sieg':p.e==0?'Niederlage':p.e==.5?'Remis':'Import'}</span><span><strong>${esc(p.g)}</strong><small>${datum(p.d)} ${esc(p.o||'')}, ${Math.ceil(p.m.length/2)} Züge${p.q!=null?`, Genauigkeit ${p.q} %`:''}</small></span>${pfeil}</button>`).join('')}</div>`:'<p>Nach deiner ersten Partie findest du sie hier wieder.</p>'}
  <details><summary>Partie von Chess.com oder Lichess einfügen</summary><p>Auf Chess.com: Partie öffnen, Teilen, PGN kopieren. Hier einfügen und deine Farbe wählen.</p><textarea id="pgn" rows="5" aria-label="PGN der Partie" placeholder="1. e4 e5 2. Nf3 Nc6 …"></textarea><div class="reihe"><button data-a="pgn|w">Ich hatte Weiß</button><button data-a="pgn|b">Ich hatte Schwarz</button></div><p id="m" class="meld"></p></details></div>`;motorStart().catch(()=>{})}
const ENDE=c=>c.isCheckmate()?'Matt':c.isStalemate()?'Patt':c.isInsufficientMaterial()?'zu wenig Material':c.isThreefoldRepetition()?'dreifache Wiederholung':'50-Züge-Regel';
// p: {st,f,start,m:[san],hilfe,end?}
function partie(p){const my=++lauf;const st=p.end?{name:'Stockfish',elo:0}:STUFEN[p.st];const eg=p.end&&ENDSPIELE.find(e=>e.id==p.end);
  brettSeite(`${eg?`<button class="zur" data-a="geh|endspiele">Alle Endspiele</button><h1>${eg.n}</h1><ul class="ideen">${eg.t.map(t=>`<li>${t}</li>`).join('')}</ul>`:`<h1>Gegen ${st.name} <small>etwa ${st.elo}</small></h1><p id="on" class="klein"></p>`}<div id="m" class="meld"></div><div id="zl" class="zuege"></div><div class="reihe" id="kn"></div>`,{leiste:!eg});
  const c=new Chess(p.start||START);let last=null;for(const m of p.m)last=c.move(m);brett.setFlip(p.f=='b');let denkt=false,aus=false,blick=null;
  const vor=()=>p.basis||0;
  const malen=()=>{const h=c.history();let t='';const s0=new Chess(p.start||START).turn()=='b'?1:0;h.forEach((s,k)=>{if((k+s0)%2==0||!k)t+=`<b>${((k+s0)>>1)+1}.${(k+s0)%2?'..':''}</b>`;t+=`<button data-a="blick|${k+1}" class="${(blick??h.length)==k+1?'an':''}">${de(s)}</button>`});$('#zl').innerHTML=t;if(blick==null)$('#zl').scrollTop=1e5;if($('#on')&&!p.start){const o=eroeffName(h);$('#on').textContent=o.name?`Eröffnung: ${o.name}`:'Freie Eröffnung'}
    $('#kn').innerHTML=aus?'':`<button data-a="ptipp">Tipp</button><button data-a="prueck" ${c.history().length>vor()+(c.turn()==p.f?1:0)?'':'disabled'}>Zug zurück</button>${eg?'<button data-a="egneu">Neu starten</button>':`<button data-a="pwert">${p.leiste?'Bewertung aus':'Bewertung an'}</button><button data-a="pauf">Aufgeben</button>`}`};
  const zeig=()=>{if(blick!=null){const x=new Chess(p.start||START);let l=null;c.history().slice(0,blick).forEach(m=>l=x.move(m));brett.show(x,{last:l})}else brett.show(c,{last,can:aus||denkt?null:p.f});malen()};
  const bewerte=async()=>{const w=$('#wert');if(!w)return;w.hidden=!p.leiste;if(!p.leiste||aus)return;try{const f=c.fen();const r=await denk(f,{nodes:60000});if(my!=lauf||c.fen()!=f||!$('#wert'))return;const l=r.linien[0];if(!l)return;const cp=c.turn()=='w'?l.cp:-l.cp;wertleiste(cp,l.matt)}catch{}};
  const speich=()=>{if(!eg){p.m=c.history();S.lauf=p;sichern()}};
  function schluss(e,grund){aus=true;blick=null;ton('ende');if(eg){const gut=eg.z=='remis'?e==.5:e==1;if(gut){S.end[eg.id]=(S.end[eg.id]||0)+(p.hilfe?0:1);if(p.hilfe&&!S.end[eg.id])delete S.end[eg.id]}sichern();zeig();const n=ENDSPIELE[ENDSPIELE.indexOf(eg)+1];melde(gut?(p.hilfe?`<strong>Geschafft (${grund}).</strong> Jetzt noch einmal ohne Tipp, dann zählt es.`:`<strong>Geschafft (${grund}).</strong> Dieses Endspiel kannst du.`):`<strong>Nicht geschafft: ${grund}.</strong> Lies die Regeln noch einmal und probier es erneut.`,gut?'gut':'falsch');$('#kn').innerHTML=`<button class="haupt" data-a="${gut&&!p.hilfe&&n?`eg|${n.id}`:`eg|${eg.id}`}">${gut&&!p.hilfe&&n?'Nächstes Endspiel':'Noch einmal'}</button><button data-a="geh|endspiele">Übersicht</button>`;return}
    S.lauf=null;let w='';plus('p');if(!p.hilfe&&!p.basis){const a=S.spiel;S.spiel=elo(S.spiel,st.elo,e,S.spielN<10?48:28);S.spielN++;S.verlauf.push([tag(),S.spiel]);if(S.verlauf.length>60)S.verlauf.shift();w=` Wertung ${a} → ${S.spiel}.`}else w=' Nicht gewertet, weil du Hilfe oder eine Eröffnungsstellung genutzt hast.';
    if(e==1&&!p.hilfe&&!p.basis)S.sieg[st.elo]=(S.sieg[st.elo]||0)+1;
    if(c.history().length>3){S.partien.unshift({d:tag(),g:`Gegen ${st.name} (${st.elo})`,e,f:p.f,m:c.history(),o:eroeffName(c.history()).name});S.partien.length=Math.min(S.partien.length,25)}sichern();zeig();
    melde(`<strong>${e==1?'Gewonnen':e==0?'Verloren':'Remis'}: ${grund}.</strong>${w}`,e==1?'gut':e==0?'falsch':'');$('#kn').innerHTML=`${c.history().length>3?'<button class="haupt" data-a="ana|0">Partie analysieren</button>':''}<button data-a="neu">Revanche</button><button data-a="geh|spielen">Übersicht</button>`}
  function pruef(){if(c.isGameOver()){schluss(c.isCheckmate()?(c.turn()==p.f?0:1):.5,ENDE(c));return true}
    if(eg){if(eg.z=='dame'&&last?.promotion=='q'&&last.color==p.f){const n=c.attackers(last.to,p.f=='w'?'b':'w').length&&!c.attackers(last.to,p.f).length;if(!n){schluss(1,'Bauer umgewandelt');return true}}
      if(eg.z=='remis'&&c.history().length>=50){schluss(.5,'25 Züge gehalten');return true}if(eg.z=='remis'&&last?.promotion&&last.color!=p.f){schluss(0,'der Bauer ist durch');return true}
      if(eg.z!='remis'&&!c.board().flat().some(q=>q&&q.color==p.f&&q.type!='k')){schluss(.5,'kein Material mehr');return true}}return false}
  async function gegner(){if(aus||c.turn()==p.f)return;denkt=true;zeig();if(!eg)melde(`${st.name} denkt …`);const t=Date.now();let u;try{u=eg?(await denk(c.fen(),{nodes:150000})).best:await botZug(c,st)}catch{if(my!=lauf)return;denkt=false;melde('<strong>Der Schachcomputer antwortet nicht.</strong> Prüfe deine Verbindung und versuch es noch einmal.','falsch');$('#kn').innerHTML='<button class="haupt" data-a="pweiter">Noch einmal versuchen</button>';return}
    await wait(Math.max(0,(eg?350:500+Math.random()*500)-(Date.now()-t)));if(my!=lauf||aus)return;denkt=false;last=c.move(uci(u));zugTon(last);speich();if(pruef())return;zeig();melde(`${st.name} spielt <strong>${de(last.san)}</strong>. Du bist am Zug.`);bewerte()}
  sitzung={art:'partie',p,gegner,fen:()=>c.fen(),farbe:p.f,zug(m){if(denkt||aus||c.turn()!=p.f)return;last=c.move(m);zugTon(last);speich();if(pruef())return;gegner();bewerte()},
    async tipp(){if(denkt||aus)return;p.hilfe=true;const f=c.fen();melde('Suche den besten Zug …');try{const r=await denk(f,{nodes:200000});if(my!=lauf||c.fen()!=f)return;const u=r.best;brett.show(c,{last,can:p.f,arrows:[[u.slice(0,2),u.slice(2,4),'gut']]});melde(`Tipp: <strong>${san(f,u)}</strong>`,'tipp')}catch{melde('Der Tipp ist gerade nicht verfügbar.')}},
    zurueck(){if(denkt||aus)return;p.hilfe=true;c.undo();if(c.turn()!=p.f&&c.history().length>vor())c.undo();const h=c.history({verbose:true});last=h.at(-1)||null;blick=null;speich();zeig();melde('Zug zurückgenommen. Die Partie wird nicht mehr gewertet.');if(c.turn()!=p.f)gegner();else bewerte()},
    aufgeben(b){if(b.dataset.sicher)return schluss(0,'aufgegeben');b.dataset.sicher=1;b.textContent='Wirklich aufgeben?';b.classList.add('rot')},wert(){p.leiste=!p.leiste;if(p.leiste)p.hilfe=true;speich();malen();bewerte()},
    blick(k){blick=k==c.history().length?null:k;zeig()}};
  if(!pruef()){zeig();if(c.turn()==p.f){melde('Du bist am Zug.');bewerte()}else gegner()}}
function wertleiste(cp,matt){const w=$('#wert');if(!w)return;w.hidden=false;const g=gew(cp);w.classList.toggle('um',brett.flip);$('i',w).style.height=g+'%';const s=$('span',w);s.textContent=matt?'M'+Math.abs(matt):(Math.abs(cp)/100).toFixed(1).replace('.',',');s.className=(cp>=0)!=brett.flip?'unten':'oben';s.style.color=cp>=0?'#262421':'#fff'}

// ---------- Analyse ----------
const ART={buch:'Buchzug',best:'Bester Zug',gut:'Gut',ungenau:'Ungenau',fehler:'Fehler',patzer:'Patzer'};
async function analyse(i){const p=S.partien[i];if(!p)return geh('spielen');const my=++lauf;
  brettSeite(`<button class="zur" data-a="geh|spielen">Alle Partien</button><h1>Analyse</h1><p class="klein">${esc(p.g)}${p.o?', '+esc(p.o):''}</p><div id="gr"></div><div id="m" class="meld">Stockfish prüft die Partie …</div><div class="reihe steuer"><button data-a="as|0" aria-label="Zum Anfang">Anfang</button><button data-a="as|-" aria-label="Zug zurück">Zurück</button><button class="haupt" data-a="as|+">Weiter</button><button data-a="as|f">Nächster Fehler</button></div><div id="zl" class="zuege"></div><div id="sm"></div>`,{leiste:true});
  brett.setFlip(p.f=='b');const c=new Chess();const P=[{fen:c.fen()}];for(const m of p.m){const v=c.move(m);P.push({fen:c.fen(),v,ende:c.isGameOver()?(c.isCheckmate()?(c.turn()=='w'?-10000:10000):0):null})}
  let k=0;const b=eroeffName(p.m).tief;
  const zeig=()=>{const q=P[k],vo=P[k-1];const ar=[];if(q.art&&vo?.best&&!['best','buch'].includes(q.art))ar.push([vo.best.slice(0,2),vo.best.slice(2,4),'gut']);brett.show(new Chess(q.fen),{last:q.v,arrows:ar,mark:q.art?[q.v.to,'z-'+q.art]:null});if(q.cp!=null)wertleiste(q.cp,q.matt);
    if(q.art)melde(`<strong>${de(q.v.san)}: ${ART[q.art]}.</strong> ${q.art=='buch'?'Bekannte Eröffnungstheorie.':q.art=='best'?'':vo.best?`Am besten war ${san(vo.fen,vo.best)}${vo.pv?` (${folge(vo.fen,vo.pv)})`:''}.`:''}`,{best:'gut',patzer:'falsch',fehler:'falsch'}[q.art]||'');else if(!k&&P.fertig)melde('Geh die Partie Zug für Zug durch oder spring direkt zum nächsten Fehler.');
    $$('#zl button').forEach((e,x)=>e.classList.toggle('an',x+1==k));$('#zl .an')?.scrollIntoView({block:'nearest'});$('#gr line')?.setAttribute('x1',k/(P.length-1)*300);$('#gr line')?.setAttribute('x2',k/(P.length-1)*300)};
  const zl=()=>{$('#zl').innerHTML=p.m.map((s,x)=>`${x%2?'':`<b>${x/2+1}.</b>`}<button data-a="as|=${x+1}" class="${P[x+1].art?'z-'+P[x+1].art:''}">${de(s)}</button>`).join('')};
  sitzung={art:'analyse',schritt(w){if(w=='f'){let n=P.findIndex((q,x)=>x>k&&q.v?.color==p.f&&['patzer','fehler','ungenau'].includes(q.art));if(n<0)n=P.findIndex(q=>q.v?.color==p.f&&['patzer','fehler','ungenau'].includes(q.art));if(n<0)return melde('Keine Fehler gefunden. Stark gespielt.','gut');k=n}else if(w[0]=='=')k=+w.slice(1);else k=w=='0'?0:Math.max(0,Math.min(P.length-1,k+(w=='+'?1:-1)));zeig()},fen:()=>P[k].fen,farbe:p.f};
  zl();k=0;zeig();
  try{for(let x=0;x<P.length;x++){const q=P[x];if(q.ende!=null)q.cp=q.ende;else{const r=await denk(q.fen,{nodes:p.m.length>120?70000:120000});if(my!=lauf)return;const l=r.linien[0];const w=q.fen.split(' ')[1]=='w';q.cp=w?l.cp:-l.cp;q.matt=l.matt;q.best=l.pv[0];q.pv=l.pv.slice(0,5)}
    if(x){const o=P[x-1],w=q.v.color=='w'?1:-1;const u=q.v.from+q.v.to+(q.v.promotion||'');q.dw=Math.max(0,gew(o.cp*w)-gew(q.cp*w));q.art=x<=b?'buch':u==o.best||q.dw<1.5?'best':q.dw<6?'gut':q.dw<11?'ungenau':q.dw<20?'fehler':'patzer'}
    if(!P.beruehrt&&x%4==0)melde(`Stockfish prüft die Partie: ${Math.round(x/P.length*100)} %`)}}catch{if(my==lauf)melde('<strong>Die Analyse ist abgebrochen.</strong> Öffne die Partie noch einmal.','falsch');return}
  P.fertig=true;const gen=f=>{const a=P.filter(q=>q.v?.color==f).map(q=>Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*q.dw)-3.1669)));return a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):0};const g=p.f=='w'?'b':'w';
  const neu=p.q==null;p.q=gen(p.f);if(neu){S.ana++;for(let x=1;x<P.length;x++){const q=P[x];if(q.v.color==p.f&&['patzer','fehler'].includes(q.art)&&P[x-1].best&&!S.eigen.some(e=>e.f==P[x-1].fen)){const o=P[x-1];S.eigen.push({f:o.fen,s:q.v.san,b:o.best,w:Math.round(gew(o.cp*(p.f=='w'?1:-1)))})}}S.eigen=S.eigen.slice(-40)}sichern();
  const pt=P.map((q,x)=>`${(x/(P.length-1)*300).toFixed(1)},${(60-gew(q.cp)*.6).toFixed(1)}`).join(' ');$('#gr').innerHTML=`<svg class="graf" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Verlauf der Bewertung"><polygon points="0,60 ${pt} 300,60"/><line x1="0" x2="0" y1="0" y2="60"/></svg>`;
  $('#gr svg').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();sitzung.schritt('='+Math.round((e.clientX-r.left)/r.width*(P.length-1)))};
  const n=(f,a)=>P.filter(q=>q.v?.color==f&&q.art==a).length;$('#sm').innerHTML=`<table><thead><tr><th></th><th>Du</th><th>Gegner</th></tr></thead><tbody><tr><td>Genauigkeit</td><td><strong>${p.q} %</strong></td><td>${gen(g)} %</td></tr>${Object.entries(ART).map(([a,t])=>`<tr><td><i class="pkt z-${a}"></i>${t}</td><td>${n(p.f,a)}</td><td>${n(g,a)}</td></tr>`).join('')}</tbody></table>${S.eigen.length?'<button data-a="tak|eigen">Eigene Fehler nachspielen</button>':''}`;zl();zeig()}
const folge=(fen,pv)=>{const c=new Chess(fen);return pv.map(u=>zug(c,uci(u))?.san).filter(Boolean).map(de).join(' ')};

// ---------- Endspiele ----------
function endSeite(){const n=ENDSPIELE.filter(e=>S.end[e.id]).length;app.innerHTML=`<div class="seite"><header class="kopf"><h1>Endspiele</h1><p>${n} von ${ENDSPIELE.length} geschafft. Du spielst gegen Stockfish in voller Stärke.</p></header><div class="karten">${ENDSPIELE.map(e=>`<button class="karte" data-a="eg|${e.id}">${miniBrett(e.f,e.f.split(' ')[1]=='b')}<span><strong>${e.n}</strong><small>Ziel: ${{matt:'mattsetzen',dame:'Bauern umwandeln',remis:'Remis halten'}[e.z]}</small><small>${S.end[e.id]?'Geschafft':['Grundlage','Wichtig bis 1200','Wichtig bis 1500'][e.st-1]}</small></span></button>`).join('')}</div></div>`;motorStart().catch(()=>{})}

// ---------- Aktionen ----------
const AKT={
 los(e){S.start=+e;S.tac=S.spiel=+e;sichern();geh('start')},geh,kurs:id=>{lauf++;kursSeite(id)},lern:id=>linie(id,true),ueb:id=>linie(id,false),
 wdh(){const f=faellig();if(f.length)linie(f[0],false,f.slice(1))},wdhw(){const r=sitzung.rest;linie(r[0],false,r.slice(1))},ltipp(){sitzung.tipp()},
 farbe(k){fi.s=k;$$('.filter .wahl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a=='farbe|'+k));ol()},
 abhier(){const v=sitzung.verl();const f=sitzung.farbe;const st=STUFEN.reduce((a,s)=>Math.abs(s.elo-S.spiel)<Math.abs(STUFEN[a].elo-S.spiel)?s.id:a,0);S.lauf={st,f,m:v,basis:v.length};sichern();geh('spielen')},
 tak:m=>taktik(m),motiv:motivSeite,tend(){geh('taktik')},ttipp(){sitzung.tipp()},tloes(){sitzung.loesung()},tweiter(){aufgabe(sitzung.A)},eigenw(){naechsteEigen()},
 async tnoch(b){const s=sitzung,my=lauf,f=s.fen();b.disabled=true;melde('Stockfish rechnet …');try{const r=await denk(f,{nodes:200000});if(my!=lauf)return;const l=r.linien[0];melde(l?`Endstellung: ${l.matt?`Matt in ${Math.abs(l.matt)}`:`Vorteil ${(Math.abs(l.cp)/100).toFixed(1).replace('.',',')} für ${(l.cp>0)==(f.split(' ')[1]=='w')?'Weiß':'Schwarz'}`}. So geht es weiter: ${folge(f,l.pv.slice(0,6))}`:'Matt. Die Partie ist zu Ende.')}catch{melde('Die Analyse ist gerade nicht verfügbar.')}},
 stufe(i){wahl.st=+i;$$('.gegner button').forEach((b,x)=>b.setAttribute('aria-pressed',x==i))},pfarbe(k,b){wahl.f=k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x==b))},
 neu(){const f=wahl.f=='z'?(Math.random()<.5?'w':'b'):wahl.f;partie({st:wahl.st??0,f,m:[]})},
 ptipp(){sitzung.tipp()},prueck(){sitzung.zurueck()},pauf(b){sitzung.aufgeben(b)},pwert(){sitzung.wert()},pweiter(){partie(sitzung.p.end?{...sitzung.p}:S.lauf||sitzung.p)},blick(k){sitzung.blick(+k)},
 eg(id){const e=ENDSPIELE.find(e=>e.id==id);partie({end:id,start:e.f,f:e.f.split(' ')[1],m:[]})},egneu(){AKT.eg(sitzung.p.end)},
 ana:i=>analyse(+i),as(w){sitzung.schritt(w)},
 pgn(f){const t=$('#pgn').value.trim();const c=new Chess();try{c.loadPgn(t);if(c.history().length<2)throw 0}catch{return melde('<strong>Das ist keine lesbare Partie.</strong> Kopiere den ganzen PGN-Text mit allen Zügen.','falsch')}
   const h=c.getHeaders();if(h.SetUp=='1'||h.FEN)return melde('Partien mit eigener Startstellung gehen hier nicht.','falsch');const ok=s=>s&&s!='?'?s:'';const g=ok(f=='w'?h.Black:h.White);const r=h.Result;const e=r=='1/2-1/2'?.5:r=='1-0'?(f=='w'?1:0):r=='0-1'?(f=='b'?1:0):null;S.partien.unshift({d:tag(),g:g?`Gegen ${g.slice(0,40)}`:'Eingefügte Partie',e,f,m:c.history(),o:eroeffName(c.history()).name});S.partien.length=Math.min(S.partien.length,25);sichern();analyse(0)},
 async kopie(){const t=JSON.stringify(S);$('#sicher').value=t;try{await navigator.clipboard.writeText(t);melde('Kopiert. Bewahre den Text gut auf.','gut')}catch{$('#sicher').select();melde('Der Text steht im Feld. Kopiere ihn von dort.')}},
 einspielen(){try{const x=JSON.parse($('#sicher').value);if(!x||x.v!=1||!x.lin)throw 0;S={...structuredClone(LEER),...x};sichern();zeige()}catch{melde('<strong>Das ist kein gültiger Lernstand.</strong>','falsch')}}};
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(sitzung?.schritt){if(e.key=='ArrowRight')sitzung.schritt('+');if(e.key=='ArrowLeft')sitzung.schritt('-')}});
zeige();
if('serviceWorker'in navigator&&!window.claude?.use&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
