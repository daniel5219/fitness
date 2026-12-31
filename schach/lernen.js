// Die zwei Hauptmodi: Eröffnung verstehen und Partie mit Trainer.
import {Chess} from './chess.js';
import WISSEN from './wissen.js';
import {de,uz,uciVon,gew,merkmale,saetze,urteil,achtung,worte,zahl,sanfolge,dreh,hinweis as tippText,absurd,leer,ARTEN,ZEI,GUTE,SCHLIMM} from './erklaer.js';
let X;export const init=x=>{X=x};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=(s,r=document)=>r.querySelector(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const epd=f=>f.split(' ').slice(0,4).join(' ');
const pfl=(u,k='gut')=>[u.slice(0,2),u.slice(2,4),k];
const seite=f=>f=='w'?'Weiß':'Schwarz';
const punkt=s=>/[.!?]$/.test(s)?s:s+'.';
const anf=s=>s[0].toUpperCase()+s.slice(1);

// ---------- Texte aus wissen.js: Farbe+Stellung+Zug → {w, fehler:[], gegen:[]} ----------
let W=null;function wissen(){if(W)return W;W={z:new Map(),plan:new Map()};let letzte=null;for(const l of WISSEN.split('\n')){
  if(l[0]=='*'&&letzte){W.plan.set(letzte,l.slice(2));continue}if(!/^[wb]>/.test(l))continue;const f=l[0],c=new Chess();let k=null,fen='';
  for(const[,t,m]of l.slice(2).matchAll(/\{([^}]*)\}|(\S+)/g)){if(m){fen=c.fen();k=f+epd(fen);const v=c.move(m);k+=v.san;if(!W.z.has(k))W.z.set(k,{w:'',alt:[]});continue}
    const e=W.z.get(k),[w,...r]=t.split(' | ');if(w.trim())e.w=e.w||w.trim();
    for(const x of r){const i=x.indexOf(':');const zg=x.slice(1,i).trim().split(' ');const v=new Chess(fen);const pv=zg.map(s=>uciVon(v.move(s)));if(!e.alt.some(a=>a.pv[0]==pv[0]))e.alt.push({pv,t:x.slice(i+1).trim(),schw:x[0]=='~'})}}
  letzte=f+epd(c.fen())}return W}
const planVon=(o,l)=>{const c=new Chess();let p=null;for(const z of l.z){c.move(z.s);p=wissen().plan.get(o.s+epd(c.fen()))||p}return p};
export const erklaertAusfuehrlich=(o,l)=>{const c=new Chess();let n=0,g=0;for(const z of l.z){const k=o.s+epd(c.fen());const am=c.turn()==o.s;const v=c.move(z.s);if(am){g++;if(wissen().z.get(k+v.san)?.w)n++}}return n/g>.7};
let LEK=null;async function lektionen(){if(LEK)return LEK;try{const r=await fetch(new URL('lektionen.json',import.meta.url));if(!r.ok)throw 0;LEK=await r.json()}catch{return{}}return LEK}
const roh=a=>({cp:a[0],matt:a[1],pv:a[2].split(' ')});

// ---------- Tafel und Vorschau ----------
export function lehrSeite({zur,titel,unter='',leiste=false}){X.rahmen(`<header class="kz"><button data-a="${zur}" aria-label="Zurück">${X.ic('zur')}</button><div><h1>${titel}</h1><p id="ts">${unter}</p></div></header><div class="bs"><div class="br">${leiste?'<div class="wert aus" id="wert"><i></i><span></span></div>':''}<div id="b"></div></div></div><div id="zl" class="zuege"></div><div id="t" class="tafel" role="status" tabindex="-1"></div><div id="kn"></div>`)}
let VS=[],vsAlt=null;
const tafel=(h,oben=true)=>{const t=$('#t');if(!t)return;t.innerHTML=h;if(oben)t.scrollTop=0};
const kn=h=>{const k=$('#kn');if(k)k.innerHTML=h};
const kb=(...a)=>X.kb(...a);
// Zeile mit Zug und Text; Antippen spielt die Züge auf dem Brett vor
function zeile({fen,pv,san,t,art='',titel,notiz='',vt}){VS.push({fen,pv,titel:titel||san,t:vt??t,art});return `<button class="zk ${art}" data-a="vs|${VS.length-1}"><b>${san}</b><span>${notiz?`<em>${notiz}</em> `:''}${esc(t)}</span>${X.ic('auge')}</button>`}
const block=(t,h,k='')=>h?`<section class="${k}"><h3>${t}</h3>${h}</section>`:'';
const sanVon=(fen,u)=>de(new Chess(fen).move(uz(u)).san);
let vorschauLauf=0;
export function vorschau(i){const v=VS[i];if(!v)return;const my=++vorschauLauf,brett=X.brett(),t=$('#t');if(!vsAlt)vsAlt={h:t.innerHTML,top:t.scrollTop,kn:$('#kn').innerHTML,VS,cls:t.className};
  const c=new Chess(v.fen);const P=[{fen:v.fen,m:null}];for(const u of v.pv.slice(0,8)){try{const m=c.move(uz(u));P.push({fen:c.fen(),m})}catch{break}}
  let k=0,auto=true;const ich=X.sitzung().farbe;const sz=X.sitzung();sz.vor=true;
  const zeig=()=>{const p=P[k];brett.show(new Chess(p.fen),{last:p.m});if(p.m&&k)X.zugTon(p.m);
    const zuege=P.slice(1).map((q,j)=>`<button data-a="vz|${j+1}" class="${j+1==k?'an':''}">${de(q.m.san)}</button>`).join('');
    const satz=p.m?`<p><strong>${p.m.color==ich?'Du spielst':'Der Gegner spielt'} ${de(p.m.san)}.</strong> ${saetze(P[k-1].fen,uciVon(p.m),ich,2,P[k-1].m)}</p>`:'<p>Schau zu, was passiert …</p>';
    t.innerHTML=`<div class="vors"><h2>${v.titel}</h2><p>${esc(v.t)}</p><div class="folge">${zuege}</div>${satz}</div>`;$('.folge .an')?.scrollIntoView({block:'nearest',inline:'center'})};
  kn(kb('vende','zur','Zur Stellung')+kb('vz|-','start','Zurück')+kb('vz|+','','Nächster Zug',1));
  sz.vz=w=>{auto=false;if(w=='+'&&k>=P.length-1)return vende();k=w=='+'?k+1:w=='-'?Math.max(0,k-1):+w;zeig();knopf()};
  const knopf=()=>{const b=$('#kn .haupt span');if(b)b.textContent=k>=P.length-1?'Verstanden':'Nächster Zug'};
  t.scrollTop=0;zeig();(async()=>{await wait(500);while(auto&&k<Math.min(2,P.length-1)){if(my!=vorschauLauf||!sz.vor)return;k++;zeig();knopf();await wait(1500)}})()}
export function vende(){if(!vsAlt)return;vorschauLauf++;const a=vsAlt;vsAlt=null;const s=X.sitzung();s.vor=false;const t=$('#t');t.innerHTML=a.h;t.scrollTop=a.top;VS=a.VS;kn(a.kn);s.male?.()}
const neuTafel=()=>{VS=[];vsAlt=null;vorschauLauf++;const s=X.sitzung();if(s)s.vor=false};

// ---------- Urteil als Text ----------
// Urteil auf einen Blick: Stufe, ein Grund, und was lieber gespielt werden sollte
const knappHtml=u=>{const s=SCHLIMM.includes(u.art);return `<div class="ur kn z-${u.art}"><i>${ZEI[u.art]}</i><h2>${u.titel}: ${u.san}</h2></div>${s?`<p>${esc(satz(u.schlecht[0]||''))}</p>`:u.besser?'':`<p>${esc(satz(u.gut[0]||''))}${u.grund?' '+esc(u.grund):''}</p>`}${u.besser?`<p><b>${s?'Mach lieber':'Noch etwas besser:'} ${u.besser.san}.</b> ${esc(satz(u.besser.t))}</p>`:''}`};
const kopfHtml=u=>`<div class="ur z-${u.art}"><i>${ZEI[u.art]}</i><div><h2>${u.titel}${['brillant','grossartig'].includes(u.art)||u.titel=='Schachmatt'?'!':''}</h2><small>Dein Zug ${u.san}. ${u.wort}.</small></div></div>`;
// Abzeichen für den letzten eigenen Zug. U: {Halbzug: Art}, k: angesehener Halbzug oder null
export function notiz(c,U,f,k=null){const h=c.history({verbose:true}),n=k??h.length;for(let i=n;i>0&&i>n-2;i--){const v=h[i-1];if(v.color!=f)continue;return U?.[i]&&(i==n||h[n-1].to!=v.to)?[v.to,U[i],ZEI[U[i]]]:null}return null}
const satz=t=>t.split(/(?<=[a-zäöüß0-9]\.) (?=[A-ZÄÖÜ])/)[0];
// Kurzes Urteil für die Partie ohne Tipps
export function kurzUrteil(u){const s=SCHLIMM.includes(u.art);return `<strong>${ZEI[u.art]} ${u.titel}: ${u.san}.</strong> ${esc((s?u.schlecht.slice(0,2):[...u.gut.slice(0,u.besser||u.grund?1:2),...(u.grund?[u.grund]:[])]).join(' '))}${u.besser?` <strong>${s?'Besser war':'Noch etwas besser war'} ${u.besser.san}.</strong> ${esc(satz(u.besser.t))}`:''}`}
const absatz=a=>a.map(x=>`<p>${esc(x)}</p>`).join('');
function urteilHtml(u,fen,{kopf=true,opt=true}={}){const nach=new Chess(fen).move(uz(u.uci)).after;let h=kopf?kopfHtml(u):'';
  const schlimm=SCHLIMM.includes(u.art);const gut=block(schlimm?'Was daran gut war':u.art=='gut'?'Warum der Zug gut ist':`Warum der Zug ${({brillant:'brillant',grossartig:'großartig',best:'der beste',stark:'sehr gut',buch:'gut'})[u.art]} ist`,absatz([...u.gut,...(!schlimm&&u.grund?[u.grund]:[])]));
  const schl=block(schlimm?(u.art=='ungenau'?'Was daran nicht passt':u.art=='verpasst'?'Welche Chance du verpasst hast':'Was du übersehen hast'):'Was noch besser ging',absatz(schlimm?u.schlecht:u.schlecht.slice(-1)));
  h+=schlimm?schl:gut;
  if(schlimm&&u.widerlegung?.length)h+=zeile({fen:nach,pv:u.widerlegung,san:sanVon(nach,u.widerlegung[0]),t:'So nutzt der Gegner das aus. Tippe hier und sieh es dir auf dem Brett an.',vt:'So nutzt der Gegner deinen Zug aus.',titel:`Was nach ${u.san} passiert`,art:'rot'});
  if(!schlimm&&!u.besser&&u.gleich)h+=`<p class="leise">Der Computer hat noch ${u.gleich.san} im Blick. Beide Züge sind praktisch gleich gut.</p>`;
  if(u.besser)h+=block(schlimm?`Der beste Zug war ${u.besser.san}`:`Noch etwas besser: ${u.besser.san}`,zeile({fen,pv:u.besser.pv,san:u.besser.san,t:u.besser.t,titel:`Warum ${u.besser.san} besser ist`,art:'gruen'}));
  if(schlimm)h+=gut;
  if(opt)h+=optHtml(u,fen);
  return h}
function optHtml(u,fen){return !u.optionen.length?'':block('Diese Züge gingen auch',u.optionen.map(o=>zeile({fen,pv:o.pv,san:o.san,t:o.t,titel:`Die Idee von ${o.san}`})).join(''))}
export async function beurteile(fen,uci,ich,vorher,verl,buch){const n=new Chess(fen);n.move(uz(uci));let nach={cp:0,matt:0,pv:[]};
  if(!vorher?.length)vorher=(await X.denk(fen,{nodes:220000,multi:4})).linien;
  if(!n.isGameOver()){const l=(await X.denk(n.fen(),{nodes:220000})).linien[0];nach={cp:-l.cp,matt:-l.matt,pv:l.pv}}
  const u=urteil({fen,uci,ich,vorher,nachher:nach,verl,buch});u.uci=uci;u.widerlegung=nach.pv;return u}

// ---------- Lektion ----------
const zugliste=(l,i,n)=>l.z.slice(0,n).map((z,k)=>`${k%2?'':`<b>${k/2+1}.</b>`}<span class="${k==i-1?'an':''}">${de(z.s)}</span>`).join('');
function warum(o,z,fen,m,vz){const w=wissen().z.get(o.s+epd(fen)+m.san)?.w;if(w)return[w];const k=X.kommentar(z,o);const a=saetze(fen,uciVon(m),o.s,3,vz);const eigen=z.k||!/^(Entwickelt eine|Kampf um|Stützt die|Schlagen und|Die Dame rückt|Der Turm kommt auf|Der König)/.test(k);return eigen?[k,a]:[a]}
export async function lektion(id,ab=0){const{o,l}=X.LIN.get(id);const my=X.neuLauf();const L=await lektionen();if(my!=X.lauf())return;
  lehrSeite({zur:`kurs|${o.id}`,titel:esc(l.n),unter:esc(o.n)});const brett=X.brett();brett.setFlip(o.s=='b');
  const c=new Chess();let i=0,last=null,phase='intro',fal=null;const S=X.S();
  const D=fen=>{const e=L[epd(fen)+'|'+o.s];return e?{o:e[0].map(roh),f:e[1].map(roh)}:{o:[],f:[]}};
  const st={art:'lektion',farbe:o.s,fen:()=>c.fen(),verl:()=>c.history(),male(){const ar=phase=='ich'?[pfl(soll())]:[];if(fal){brett.show(new Chess(fal.fen),{last:fal.m,arrows:fal.ar,mark:[fal.m.to,'z-'+fal.art]});return}brett.show(c,{last,can:phase=='ich'?o.s:null,arrows:ar})},
    wissen:()=>phase=='ich'?`Empfohlener Zug der Lektion: ${l.z[i].s}`:'',
    zug:m=>ziehe(m),weiter,rueck};X.setSitzung(st);
  const soll=()=>uciVon(new Chess(c.fen()).move(l.z[i].s));
  const liste=()=>{$('#zl').innerHTML=zugliste(l,i,i)||'<span class="leise">Startstellung</span>';X.ende();$('#ts').textContent=`${o.n}, Schritt ${i} von ${l.z.length}`};
  function intro(){phase='intro';neuTafel();liste();$('#ts').textContent=o.n;st.male();tafel(`<h2>Darum geht es</h2><p>${esc(o.d)}</p>${block('Das ist dein Plan',`<ul>${o.ideen.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}<p class="leise">Du spielst ${seite(o.s)}. Bei jedem Zug erkläre ich dir, warum er gut ist, welche Fehler hier passieren und was du machst, wenn der Gegner abweicht. Tippe auf eine Zeile mit dem Auge, dann siehst du es auf dem Brett.</p>`);kn(kb(`ueb|${id}`,'neu','Gleich üben')+kb('lweiter','','Los geht es',1))}
  function weiter(){if(phase=='ich')return ziehe(uz(soll()));if(fal){fal=null;return ich()}if(i>=l.z.length)return fertig();c.turn()==o.s?ich():gegner()}
  function ich(){phase='ich';fal=null;neuTafel();liste();const fen=c.fen(),z=l.z[i],m=new Chess(fen).move(z.s),u=uciVon(m),d=D(fen),wi=wissen().z.get(o.s+epd(fen)+m.san);const vz=c.history({verbose:true}).at(-1);
    const F=(wi?.alt||[]).map(a=>{const e=d.f.find(f=>f.pv[0]==a.pv[0]);return{pv:e&&e.pv[1]==a.pv[1]?e.pv:a.pv,t:a.t,schw:a.schw}});for(const f of d.f)if(F.filter(a=>!a.schw).length<3&&!F.some(a=>a.pv[0]==f.pv[0])&&!absurd(fen,f.pv[0])){const x=urteil({fen,uci:f.pv[0],ich:o.s,vorher:d.o,nachher:{cp:f.cp,matt:f.matt,pv:f.pv.slice(1)},verl:c.history({verbose:true})});if(!leer(x))F.push({pv:f.pv,t:x.schlecht.slice(0,3).join(' ')})}
    const B=Math.max(...d.o.map(x=>x.cp),-9e3),eig=d.o.find(x=>x.pv[0]==u);const opt=d.o.filter(x=>x.pv[0]!=u&&!F.some(f=>f.pv[0]==x.pv[0])&&gew(B)-gew(x.cp)<5).slice(0,3);
    const nn=x=>{const g=gew(x.cp)-gew(eig?.cp??x.cp);return g>4?'Laut Computer sogar etwas genauer.':g>-2?'Genauso gut.':'Fast genauso gut.'};
    tafel(`<div class="dz"><b>${de(m.san)}</b><div><h2>Dein Zug</h2><small>Folge dem Pfeil oder tippe auf „Ziehen“</small></div></div>${block('Warum dieser Zug?',absatz(warum(o,z,fen,m,vz)))}${block('Diese Fehler solltest du vermeiden',F.filter(f=>!f.schw).map(f=>zeile({fen,pv:f.pv,san:sanVon(fen,f.pv[0]),t:f.t,titel:`Warum ${sanVon(fen,f.pv[0])} ein Fehler ist`,art:'rot'})).join(''))}${block('Möglich, aber schwächer',F.filter(f=>f.schw).map(f=>zeile({fen,pv:f.pv,san:sanVon(fen,f.pv[0]),t:f.t,titel:`Warum ${sanVon(fen,f.pv[0])} schwächer ist`,art:'gelb'})).join(''))}${block('Was ginge noch?',opt.map(x=>zeile({fen,pv:x.pv,san:sanVon(fen,x.pv[0]),t:saetze(fen,x.pv[0],o.s,2,vz),notiz:nn(x),titel:`Die Idee von ${sanVon(fen,x.pv[0])}`,art:'gruen'})).join(''))}`);
    kn(kb('lrueck','zur','Zurück')+(X.frage()?kb('frag','sprech','Fragen'):'')+kb('lweiter','','Ziehen',1));st.male()}
  async function ziehe(m){if(phase!='ich'||st.vor)return;const fen=c.fen();const v=new Chess(fen).move(m);const s=l.z[i].s;
    if(v.san==s){last=c.move(m);X.zugTon(last);i++;phase='wart';brett.show(c,{last});if(i>=l.z.length)return fertig();const j=X.neuLauf();X.setSitzung(st);tafel(`<h2>${de(s)}, genau.</h2><p>Jetzt ist ${seite(o.s=='w'?'b':'w')} am Zug …</p>`);kn('');await wait(650);if(X.lauf()!=j)return;gegner();return}
    X.ton('falsch');await falsch(fen,v)}
  async function falsch(fen,v){phase='falsch';neuTafel();const j=X.neuLauf();X.setSitzung(st);const u0=uciVon(v),d=D(fen);fal={fen:v.after,m:v,art:'gut',ar:[]};st.male();tafel(`<h2>Du hast ${de(v.san)} gespielt</h2><p>Ich schaue mir den Zug an …</p>`);kn('');
    let u;try{const f=[...d.f,...d.o].find(x=>x.pv[0]==u0);u=f&&d.o.length?Object.assign(urteil({fen,uci:u0,ich:o.s,vorher:d.o.some(x=>x.pv[0]==u0)?d.o:d.o,nachher:{cp:f.cp,matt:f.matt,pv:f.pv.slice(1)},verl:c.history({verbose:true})}),{uci:u0,widerlegung:f.pv.slice(1)}):await beurteile(fen,u0,o.s,d.o,c.history({verbose:true}))}catch{u=null}
    if(X.lauf()!=j)return;const wt=wissen().z.get(o.s+epd(fen)+new Chess(fen).move(l.z[i].s).san)?.alt.find(a=>a.pv[0]==u0)?.t;
    if(!u){tafel(`<h2>${de(v.san)} gehört nicht zu dieser Variante</h2><p>${esc(wt||'')}</p><p>Hier geht es mit ${de(l.z[i].s)} weiter.</p>`)}
    else{const ok=GUTE.includes(u.art);fal.art=u.art;if(!ok&&u.widerlegung?.[0])fal.ar=[pfl(u.widerlegung[0],'rot')];st.male();tafel(urteilHtml(u,fen).replace('</h2>','</h2>')+(wt?block('Merke dir',`<p>${esc(wt)}</p>`):'')+(ok?`<p class="leise">Du kannst so spielen. In dieser Lektion geht es aber mit ${de(l.z[i].s)} weiter.</p>`:''))}
    kn((X.frage()?kb('frag','sprech','Fragen'):'')+kb('lweiter','','Noch einmal',1))}
  function gegner(){phase='gegner';fal=null;neuTafel();const fen=c.fen(),z=l.z[i];const vz=c.history({verbose:true}).at(-1);last=c.move(z.s);i++;X.zugTon(last);liste();const d=D(fen),u=uciVon(last),wi=wissen().z.get(o.s+epd(fen)+last.san);
    const G=(wi?.alt||[]).map(a=>{const e=[...d.o,...d.f].find(x=>x.pv[0]==a.pv[0]);return{pv:e&&e.pv[1]==a.pv[1]?e.pv:a.pv,t:a.t}});const best=Math.max(...d.o.map(x=>x.cp),-9e3);
    const nimm=(x,schl)=>{if(G.length>=(wi?.alt.length?Math.max(4,wi.alt.length):5)||x.pv[0]==u||!x.pv[1]||G.some(a=>a.pv[0]==x.pv[0]))return;const n=new Chess(fen);const v=n.move(uz(x.pv[0]));const e=gew(best)-gew(x.cp)>=8||schl;G.push({pv:x.pv,t:`${e?'Das ist ein Fehler vom Gegner. ':''}${saetze(fen,x.pv[0],o.s,1,vz)} Du antwortest ${de(new Chess(v.after).move(uz(x.pv[1])).san)}. ${saetze(v.after,x.pv[1],o.s,e?2:1,v)}`})};
    d.f.slice(0,1).forEach(x=>nimm(x,true));d.o.forEach(x=>nimm(x));d.f.forEach(x=>nimm(x,true));
    tafel(`<div class="dz geg"><b>${de(last.san)}</b><div><h2>${seite(last.color)} antwortet</h2><small>So geht es in dieser Variante weiter</small></div></div>${block('Was will der Gegner?',absatz(warum(o,z,fen,last,vz)))}${block('Und wenn er etwas anderes spielt?',G.map(g=>zeile({fen,pv:g.pv,san:sanVon(fen,g.pv[0]),t:g.t,titel:`Wenn ${seite(last.color)} ${sanVon(fen,g.pv[0])} spielt`,art:'blau'})).join(''))}`);
    kn(kb('lrueck','zur','Zurück')+(X.frage()?kb('frag','sprech','Fragen'):'')+kb('lweiter','','Weiter',1));brett.show(c,{last})}
  function rueck(){if(fal){fal=null;return ich()}let ziel=phase=='ich'?i-1:i-2;if(phase=='ende')ziel=i-1;if(ziel<0)return intro();while(c.history().length>ziel)c.undo();i=ziel;last=c.history({verbose:true}).at(-1)||null;c.turn()==o.s?ich():gegner()}
  function fertig(){phase='ende';neuTafel();liste();brett.show(c,{last});X.ton('ende');if(!S.lin[id])S.lin[id]={b:0,d:X.tag()};X.plus('o');X.sichern();const plan=planVon(o,l);const n=o.lin.find(x=>!S.lin[x.id]);
    tafel(`<h2>Das hast du geschafft</h2>${block('So geht es jetzt weiter',plan?`<p>${esc(plan)}</p>`:`<ul>${o.ideen.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}${block('Jetzt festigen',`<p>Spiel die Variante einmal ohne Pfeile. Bei jedem Fehler erkläre ich dir, was daran falsch war. Danach kannst du von hier aus gegen den Trainer weiterspielen.</p>${n?`<button class="zk gruen" data-a="lern|${n.id}"><b>Neu</b><span>Nächste Variante: ${esc(n.n)}</span>${X.ic('weiter')}</button>`:''}`)}`);
    kn(kb('lrueck','zur','Zurück')+(c.isGameOver()?'':kb('abhier','auf','Gegen Trainer'))+kb(`ueb|${id}`,'','Jetzt üben',1))}
  intro()}

// ---------- Üben ohne Pfeile, mit Erklärung bei Fehlern ----------
export async function ueben(id,rest=null){const{o,l}=X.LIN.get(id);const my=X.neuLauf();const L=await lektionen();if(my!=X.lauf())return;
  lehrSeite({zur:`kurs|${o.id}`,titel:esc(l.n),unter:'Üben ohne Pfeile'});const brett=X.brett();brett.setFlip(o.s=='b');const S=X.S();
  const c=new Chess();let i=0,last=null,fehler=0,hilf=0,wart=true,ar=[],fal=null,aus=false;
  const liste=()=>{$('#zl').innerHTML=zugliste(l,i,i)||'<span class="leise">Startstellung</span>';X.ende()};
  const st={art:'ueben',rest,farbe:o.s,fen:()=>c.fen(),verl:()=>c.history(),wissen:()=>i<l.z.length?`Gesucht ist der Zug ${l.z[i].s}`:'',male(){if(fal)brett.show(new Chess(fal.fen),{last:fal.m,arrows:fal.ar,mark:[fal.m.to,'z-'+fal.art]});else brett.show(c,{last,can:wart||aus?null:o.s,arrows:ar})},
    tipp(){hilf++;const u=uciVon(new Chess(c.fen()).move(l.z[i].s));if(!st.t1){st.t1=true;brett.show(c,{last,can:o.s,mark:[u.slice(0,2),'tippf']});tafel(`<h2>Tipp</h2><p>${tippText(c.fen(),u,o.s,last)} Die markierte Figur zieht. Findest du das Feld?</p>`)}else{ar=[pfl(u)];st.male();tafel(`<h2>${de(l.z[i].s)}</h2>${absatz(warum(o,l.z[i],c.fen(),new Chess(c.fen()).move(l.z[i].s),last))}`)}},
    weiter(){fal=null;ar=[pfl(uciVon(new Chess(c.fen()).move(l.z[i].s)))];st.male();frage(`<h2>Spiel jetzt ${de(l.z[i].s)}</h2>${absatz(warum(o,l.z[i],c.fen(),new Chess(c.fen()).move(l.z[i].s),last))}`)},
    async zug(m){if(wart||aus||st.vor||fal)return;const fen=c.fen(),v=new Chess(fen).move(m),z=l.z[i];if(v.san==z.s){const w=warum(o,z,fen,v,last);last=c.move(m);X.zugTon(last);i++;ar=[];st.t1=false;liste();wart=true;brett.show(c,{last});return zugGegner(`<div class="ur z-best"><i>★</i><div><h2>${de(v.san)} ist richtig</h2></div></div>${absatz(w.slice(0,1))}`)}
      X.ton('falsch');neuTafel();const j=X.neuLauf();X.setSitzung(st);const e=L[epd(fen)+'|'+o.s],d=e?{o:e[0].map(roh),f:e[1].map(roh)}:{o:[],f:[]};const u0=uciVon(v);fal={fen:v.after,m:v,art:'gut',ar:[]};st.male();tafel(`<h2>${de(v.san)} ist hier nicht gesucht</h2><p>Ich schaue mir den Zug an …</p>`);kn('');
      let u=null;try{const f=[...d.f,...d.o].find(x=>x.pv[0]==u0);u=f?Object.assign(urteil({fen,uci:u0,ich:o.s,vorher:d.o,nachher:{cp:f.cp,matt:f.matt,pv:f.pv.slice(1)},verl:c.history({verbose:true})}),{uci:u0,widerlegung:f.pv.slice(1)}):await beurteile(fen,u0,o.s,d.o,c.history({verbose:true}))}catch{}
      if(X.lauf()!=j)return;const wt=wissen().z.get(o.s+epd(fen)+z.s)?.alt.find(a=>a.pv[0]==u0)?.t;const ok=u&&GUTE.includes(u.art);if(!ok)fehler++;
      if(u){fal.art=u.art;if(!ok&&u.widerlegung?.[0])fal.ar=[pfl(u.widerlegung[0],'rot')];st.male();tafel(urteilHtml(u,fen)+(wt?block('Merke dir',`<p>${esc(wt)}</p>`):'')+(ok?`<p class="leise">Kein Fehler. Diese Variante geht aber mit ${de(z.s)} weiter.</p>`:''))}else tafel(`<h2>Gesucht war ${de(z.s)}</h2><p>${esc(wt||'')}</p>`);
      kn((X.frage()?kb('frag','sprech','Fragen'):'')+kb('lweiter','','Weiter',1))}};X.setSitzung(st);
  const frage=h=>{neuTafel();wart=false;st.male();tafel(h);kn(kb(`lern|${id}`,'buch','Erklärung')+(X.frage()?kb('frag','sprech','Fragen'):'')+kb('ltipp','tipp','Tipp'))};
  async function zugGegner(davor=''){liste();if(i>=l.z.length)return fertig();const j=X.neuLauf();X.setSitzung(st);if(c.turn()!=o.s){wart=true;brett.show(c,{last});if(davor)tafel(davor);await wait(i?800:400);if(X.lauf()!=j)return;const z=l.z[i],fen=c.fen(),vz=last;last=c.move(z.s);X.zugTon(last);i++;liste();const w=warum(o,z,fen,last,vz);davor+=`<h3>${seite(last.color)} spielt ${de(z.s)}</h3><p>${esc(w[0])}</p>`;if(i>=l.z.length)return fertig()}
    frage(davor+`<h3>${i<2?`Du spielst ${seite(o.s)}. Was ist dein ${i?'':'erster '}Zug?`:'Was spielst du jetzt?'}</h3>`)}
  function fertig(){aus=true;neuTafel();liste();brett.show(c,{last});X.ton('ende');X.plus('o');const s=S.lin[id]||{b:0,d:X.tag()};const f=fehler+hilf,b=f==0?Math.min(6,s.b+1):f<=1?Math.max(1,s.b):0;S.lin[id]={b,d:b?X.plusTage([1,1,3,7,14,30,60][b]):X.tag()};X.sichern();const n=o.lin.find(x=>!S.lin[x.id]);
    tafel(`<h2>${f==0?'Fehlerfrei':f==1?'Fast perfekt':`Noch ${f} Unsicherheiten`}</h2><p>${b?`Ich frage dich am ${X.datum(S.lin[id].d)} wieder ab, damit es im Kopf bleibt.`:'Schau dir die Erklärung noch einmal an und versuch es dann erneut.'}</p>${block('So geht es weiter',`<p>${esc(planVon(o,l)||o.ideen.join(' '))}</p>`)}${n&&b?`<button class="zk gruen" data-a="lern|${n.id}"><b>Neu</b><span>Nächste Variante: ${esc(n.n)}</span>${X.ic('weiter')}</button>`:''}`);
    kn(kb(`lern|${id}`,'buch','Erklärung')+(!rest?.length&&!c.isGameOver()?kb('abhier','auf','Gegen Trainer'):'')+(rest?.length?kb('wdhw','','Nächste',1):b?kb(`kurs|${o.id}`,'','Fertig',1):kb(`ueb|${id}`,'','Noch einmal',1)))}
  zugGegner()}

// ---------- Partie mit Trainer ----------
// p: {tr:1, st, f, m:[san], basis}
export function trainer(p){const my=X.neuLauf(),B=X.STUFEN[p.st],S=X.S();lehrSeite({zur:'pzur',titel:`Trainer und ${B.name}`,leiste:true});const brett=X.brett();brett.setFlip(p.f=='b');
  const c=new Chess();let last=null;for(const m of p.m)last=c.move(m);let modus='laden',A=null,Afen='',Ap=null,rat=null,ar=[],mark=null,blick=null,letzt=null,wartet=null,hinweis=0;const U=p.u=p.u||{};const alt={};
  const da=()=>X.lauf()==my&&X.sitzung()==st;
  const speich=()=>{p.m=c.history();S.lauf=p;X.sichern()};
  const liste=()=>{const h=c.history();$('#zl').innerHTML=h.map((s,k)=>`${k%2?'':`<b>${k/2+1}.</b>`}<button data-a="blick|${k+1}" class="${U[k+1]?'z-'+U[k+1]:''} ${(blick??h.length)==k+1?'an':''}">${de(s)}</button>`).join('')||'<span class="leise">Noch kein Zug</span>';X.ende();$('#ts').textContent=`${B.name}, ${B.txt2||'etwa '+B.elo}. ${X.eroeffName(h).name||''}`};
  const st={art:'trainer',p,farbe:p.f,fen:()=>c.fen(),verl:()=>c.history(),vor:false,wissen:()=>letzt?.text||'',
    male(){if(blick!=null){const x=new Chess();let v=null;c.history().slice(0,blick).forEach(m=>v=x.move(m));brett.show(x,{last:v,mark:U[blick]&&v.color==p.f?[v.to,'z-'+U[blick]]:null,note:notiz(c,U,p.f,blick)})}else brett.show(c,{last,can:modus=='ich'?p.f:null,arrows:ar,mark,note:modus=='denkt'&&!mark?null:notiz(c,U,p.f)})},
    async zug(m){if(modus!='ich'||st.vor||blick!=null)return;modus='denkt';ar=[];mark=null;neuTafel();const fen=c.fen();const verl=c.history({verbose:true});last=c.move(m);X.zugTon(last);speich();liste();st.male();tafel(`<div class="ur"><i>…</i><div><h2>${de(last.san)}</h2><small>Ich schaue mir deinen Zug an</small></div></div>`);kn('');
      let u;try{const vor=await analyse(fen);u=await beurteile(fen,uciVon(last),p.f,vor.linien,verl,X.imBuch(c.fen()));
        const wi=wissen().z,k=p.f+epd(fen);if(GUTE.includes(u.art)){const w=wi.get(k+last.san)?.w;if(w)u.gut=[w];
          if(rat?.f==fen&&rat.u==u.uci&&['stark','gut','buch'].includes(u.art)){u.art='best';u.titel=ARTEN.best;u.besser=u.gleich=null}}
        else for(const[q,v]of wi)if(q.startsWith(k)){const t=v.alt.find(a=>a.pv[0]==u.uci)?.t;if(t){u.schlecht.unshift(t);break}}}catch{return stoerung()}if(!da())return;
      const ply=c.history().length;U[ply]=u.art;letzt={u,fen,ply,h:urteilHtml(u,fen),text:`${u.san}: ${u.titel}. ${[...u.gut,...(u.grund?[u.grund]:[]),...u.schlecht].join(' ')}`};alt[ply]=letzt;p.lu={u,fen,ply};(p.mom=(p.mom||[]).filter(x=>x.p<ply)).push(...(SCHLIMM.includes(u.art)?[{p:ply,f:fen,u:uciVon(last),b:u.best,d:Math.round(u.dw),a:u.art}]:[]));
      speich();liste();wertung(u.cp,u.matt);mark=[last.to,'z-'+u.art];
      if(c.isGameOver())return schluss();
      const halt=['fehler','patzer','verpasst'].includes(u.art)||u.art=='ungenau'&&u.dw>=7||S.warten;
      if(halt){modus='halt';letzt.gelesen=true;const schl=SCHLIMM.includes(u.art);ar=schl?[pfl(u.best),...(u.widerlegung?.[0]?[pfl(u.widerlegung[0],'rot')]:[])]:[];
        X.ton(schl?'falsch':'gut');st.male();if(schl){const x=new Chess(c.fen());brett.show(x,{last,arrows:u.widerlegung?.[0]?[pfl(u.widerlegung[0],'rot')]:[],mark,note:notiz(c,U,p.f)})}tafel(letzt.h);kn(kb('prueck','undo',schl?'Neu versuchen':'Zurück')+(X.frage()?kb('frag','sprech','Fragen'):'')+kb('lweiter','','Weiterspielen',1));wartet=bot;return}
      st.male();X.ton(['brillant','grossartig'].includes(u.art)?'gut':'');tafel(`${knappHtml(u)}<p class="leise">${B.name} überlegt …</p>`);await wait(900);if(da())bot()},
    weiter(){if(blick!=null){st.blick(c.history().length);return}if(wartet){const w=wartet;wartet=null;w()}},
    zurueck(){if(modus=='denkt'||modus=='ende'&&!c.history().length)return;const basis=p.basis||0,erst=basis+((basis%2?'b':'w')==p.f?0:1);if(c.history().length<=erst)return;wartet=null;blick=null;
      if(c.turn()==p.f)c.undo();if(c.history().length>basis||c.turn()!=p.f)c.undo();while(c.turn()!=p.f&&c.history().length>basis)c.undo();const n=c.history().length;for(const k of Object.keys(U))if(+k>n)delete U[k];p.mom=(p.mom||[]).filter(x=>x.p<=n);last=c.history({verbose:true}).at(-1)||null;letzt=null;p.lu=null;p.fertig=false;speich();dran('<h2>Zug zurückgenommen</h2><p>Versuch es noch einmal.</p>')},
    async tipp(){if(modus!='ich'||st.vor)return;hinweis++;const f=c.fen();if(!A||Afen!=f)tafel('<h2>Einen Moment</h2><p>Ich suche den besten Zug …</p>');let a;try{a=await analyse(f)}catch{return stoerung()}if(!da()||c.fen()!=f)return;const u=a.linien[0].pv[0];neuTafel();
      if(hinweis==1){brett.show(c,{last,can:p.f,mark:[u.slice(0,2),'tippf']});tafel(`<h2>Tipp</h2><p>${tippText(f,u,p.f,last)} Die markierte Figur zieht. Findest du das Feld?</p>${acht(f)}`);knIch()}
      else{ar=[pfl(u)];st.male();tafel(`<h2>Am besten ist ${sanVon(f,u)}</h2><p>${esc(saetze(f,u,p.f,3,last))}</p>${zeile({fen:f,pv:a.linien[0].pv,san:sanVon(f,u),t:'Tippe hier und sieh dir auf dem Brett an, wie es weitergehen könnte.',vt:'So könnte es weitergehen.',titel:`Die Idee von ${sanVon(f,u)}`,art:'gruen'})}${a.linien.length>1?block('Auch gut',a.linien.slice(1).filter(x=>gew(a.linien[0].cp)-gew(x.cp)<6).map(x=>zeile({fen:f,pv:x.pv,san:sanVon(f,x.pv[0]),t:saetze(f,x.pv[0],p.f,2,last)})).join('')):''}`)}},
    blick(k){if(st.vor)vende();if(modus=='denkt'||modus=='bot')return;if(k>=c.history().length){blick=null;liste();st.male();if(st.haupt){tafel(st.haupt.h);kn(st.haupt.kn);VS=st.haupt.VS;st.haupt=null}return}
      if(!st.haupt)st.haupt={h:$('#t').innerHTML,kn:$('#kn').innerHTML,VS};neuTafel();blick=k;liste();st.male();const x=new Chess();const h=c.history();let f='';h.slice(0,k).forEach(m=>{f=x.fen();x.move(m)});const v=new Chess(f).move(h[k-1]);const a=alt[k];
      tafel(a?urteilHtml(a.u,a.fen):`<h2>${v.color==p.f?'Du hast':B.name+' hat'} ${de(v.san)} gespielt</h2><p>${esc(saetze(f,uciVon(v),p.f,3))}</p>`);kn(kb(`blick|${Math.max(1,k-1)}`,'zur','Zug davor')+kb(`blick|${k+1}`,'weiter','Zug danach')+kb('lweiter','','Zur Partie',1))},
    aufgeben(){modus='ende';schluss('aufgegeben')},wertAn(){p.leiste=!p.leiste;const w=$('#wert');if(!p.leiste){w.classList.add('aus');X.passe()}else if(A)wertung(A.linien[0].cp,A.linien[0].matt);X.sichern()},stillAn(){S.vorab=!S.vorab;X.sichern();hinweis=0;ar=S.vorab&&rat?.f==c.fen()?[pfl(rat.u)]:[];if(modus=='ich'&&blick==null&&!st.vor){brett.setArrows(ar);st.neu?.();knIch()}},wartenAn(){S.warten=!S.warten;X.sichern()}};X.setSitzung(st);
  const wertung=(cp,m)=>{if(p.leiste)X.wertleiste(p.f=='w'?cp:-cp,m)};
  function analyse(f){if(A&&Afen==f)return Promise.resolve(A);if(Ap?.f==f)return Ap.v;const v=rechne(f).finally(()=>{if(Ap?.v==v)Ap=null});Ap={f,v};return v}
  async function rechne(f){const r=await X.denk(f,{nodes:260000,multi:4});if(!r.linien.length)throw 0;A=r;Afen=f;return r}
  const knIch=()=>kn(kb('prueck','undo','Zurück')+(!S.vorab?kb('ptipp','tipp','Tipp'):kb('pstill','auge','Tipps aus'))+(X.frage()?kb('frag','sprech','Fragen'):'')+kb('pmehr','liste','Mehr'));
  // Beste Antwort auf den Zug des Gegners. Bei fast gleich guten Zügen gewinnt der, den ich ausführlich erklären kann.
  function berate(f){const L=A.linien,o=gew(L[0].cp),wi=x=>wissen().z.get(p.f+epd(f)+new Chess(f).move(uz(x.pv[0])).san);const nah=L[0].matt?[]:L.filter(x=>o-gew(x.cp)<2);
    const x=nah.find(x=>wi(x)?.w)||nah.find(x=>o-gew(x.cp)<1&&X.imBuch(new Chess(f).move(uz(x.pv[0])).after))||L[0];return{f,u:x.pv[0],pv:x.pv,san:sanVon(f,x.pv[0]),t:wi(x)?.w||saetze(f,x.pv[0],p.f,3,last),alt:(wi(x)?.alt||[]).filter(a=>!a.schw).slice(0,2),auch:L.filter(y=>y!=x&&o-gew(y.cp)<5).slice(0,2)}}
  const ratHtml=f=>{if(!S.vorab)return'';if(rat?.f!=f)return`<section class="rat"><h3>Was ist jetzt am besten?</h3><p>Ich schaue mir die Stellung an …</p></section>`;
    return `<section class="rat"><h3>Am besten ist jetzt ${rat.san}</h3><p>${esc(rat.t)}</p>${zeile({fen:f,pv:rat.pv,san:rat.san,t:'Ansehen, wie es danach weitergeht',vt:'So geht es am besten weiter.',titel:`Die Idee von ${rat.san}`,art:'gruen'})}</section>${block('Das ginge auch',rat.auch.map(x=>zeile({fen:f,pv:x.pv,san:sanVon(f,x.pv[0]),t:saetze(f,x.pv[0],p.f,1,last),titel:`Die Idee von ${sanVon(f,x.pv[0])}`})).join(''))}${block('Das wäre ein Fehler',rat.alt.map(a=>zeile({fen:f,pv:a.pv,san:sanVon(f,a.pv[0]),t:a.t,titel:`Warum ${sanVon(f,a.pv[0])} ein Fehler ist`,art:'rot'})).join(''))}`};
  let nul=null;const acht=f=>{const a=achtung({fen:f,ich:p.f,linien:Afen==f&&A?A.linien:[],nul:nul?.f==f?nul.l:null});return a.length?`<section class="acht"><h3>Darauf musst du jetzt achten</h3>${a.map(x=>`<p class="${x.k}">${esc(x.t)}</p>`).join('')}</section>`:''};
  function dran(davor){modus='ich';hinweis=0;ar=[];mark=null;neuTafel();liste();const f=c.fen();const male=(erst)=>{if(!da()||c.fen()!=f||modus!='ich'||st.vor||hinweis||blick!=null)return;const t=$('#t'),top=t.scrollTop;VS=[...basisVS];const ra=S.vorab?ratHtml(f)+acht(f):'';tafel(davor.includes('%ACHT%')?davor.replace('%ACHT%',()=>ra):davor+ra,erst);if(!erst)t.scrollTop=top};const basisVS=davor.VS||st.dvs||[];st.dvs=null;st.neu=()=>male(false);st.male();male(true);knIch();
    (async()=>{try{const a=await analyse(f);if(!da()||c.fen()!=f)return;wertung(a.linien[0].cp,a.linien[0].matt);rat=berate(f);if(S.vorab&&modus=='ich'&&!hinweis){ar=[pfl(rat.u)];if(blick==null&&!st.vor)brett.setArrows(ar)}male(false);const n=dreh(f);if(n&&modus=='ich'){const r=await X.denk(n.fen(),{nodes:60000});if(r.linien[0]){nul={f,l:r.linien[0]};male(false)}}}catch{}})()}
  async function bot(){modus='bot';wartet=null;ar=[];st.male();kn('');const t0=Date.now(),f=c.fen();let u;try{u=await(B.id==10?X.botStart(c):null)||await X.botZug(c,B)}catch{return stoerung()}await wait(Math.max(0,500-(Date.now()-t0)));if(!da())return;const vz=last;last=c.move(uz(u));mark=null;X.zugTon(last);speich();if(c.isGameOver())return schluss();
    neuTafel();const h=letzt?urteilHtml(letzt.u,letzt.fen,{opt:false}):'';const op=letzt?optHtml(letzt.u,letzt.fen).replace('Diese Züge gingen auch',`Statt ${letzt.u.san} gingen auch`):'';const dvs=VS;st.dvs=dvs;
    const kurz=letzt?kopfHtml(letzt.u):'',rest=letzt?h.slice(kurz.length):'',mein=rest?`<div class="mein">${rest}</div>`:'';
    const sein=`<section class="zug"><p><b>${B.name} spielt ${de(last.san)}.</b> ${esc(saetze(f,u,p.f,1,vz))}</p></section>`;
    const n=X.eroeffName(c.history()).name,neu=n&&n!=p.en?`<p class="leise">Diese Eröffnung heißt: ${esc(n)}</p>`:'';if(n)p.en=n;
    // Reihenfolge: Urteil auf einen Blick, Zug vom Gegner, beste Antwort darauf. Alles Weitere zum eigenen Zug steht darunter.
    dran(`${letzt?knappHtml(letzt.u):''}${sein.replace('</section>',neu+'</section>')}%ACHT%${mein||op?`<section class="sein davor"><h2>Mehr zu deinem Zug ${letzt.u.san}</h2><p class="leise">${letzt.u.wort}.</p>${mein}</section>${op}`:''}`)}
  function stoerung(){if(!da())return;modus='halt';tafel('<h2>Der Schachcomputer antwortet nicht</h2><p>Prüfe deine Verbindung und versuch es noch einmal.</p>');kn(kb('pweiter','','Noch einmal versuchen',1))}
  function schluss(grund){modus='ende';neuTafel();liste();ar=[];st.male();X.ton('ende');const e=grund?0:c.isCheckmate()?(c.turn()==p.f?0:1):.5;const erst=!p.fertig;p.fertig=true;const M=(p.mom||[]);
    if(erst){X.plus('p');if(c.history().length>3){S.partien.unshift({d:X.tag(),g:`Mit Trainer gegen ${B.name}`,e,f:p.f,m:c.history(),o:X.eroeffName(c.history()).name});S.partien.length=Math.min(S.partien.length,25)}for(const x of M)if(x.a!='ungenau'&&x.b&&!S.eigen.some(q=>q.f==x.f)){const v=new Chess(x.f).move(uz(x.u));S.eigen.push({f:x.f,s:v.san,b:x.b,w:50})}S.eigen=S.eigen.slice(-40)}S.lauf=null;X.sichern();
    const n=Object.values(U),z=k=>n.filter(a=>k.includes(a)).length;const top=[...M].sort((a,b)=>b.d-a.d).slice(0,3);
    tafel(`<h2>${e==1?'Du hast gewonnen':e==0?'Du hast verloren':'Remis'}</h2><p>${grund?'Du hast aufgegeben.':X.ENDE(c)+'.'} ${n.length?`${n.length==1?'Von deinem einen Zug war':`Von deinen ${n.length} Zügen waren`} ${z(GUTE)} gut, ${z(['ungenau'])} ungenau und ${z(['fehler','patzer','verpasst'])} Fehler.`:''}</p>${n.length?`<div class="zahl">${Object.keys(ARTEN).filter(a=>z([a])).map(a=>`<span class="ur z-${a}"><i>${ZEI[a]}</i>${z([a])}× ${ARTEN[a]}</span>`).join('')}</div>`:''}${letzt&&!grund?urteilHtml(letzt.u,letzt.fen):''}${block('Daraus lernst du am meisten',top.map(x=>{const v=new Chess(x.f).move(uz(x.u));return x.b?zeile({fen:x.f,pv:[x.b],san:sanVon(x.f,x.b),t:`Statt ${de(v.san)} in Zug ${Math.ceil(x.p/2)}. ${saetze(x.f,x.b,p.f,2)}`,titel:`Zug ${Math.ceil(x.p/2)}: besser ${sanVon(x.f,x.b)}`,art:'gruen'}):''}).join(''))}`);
    kn(kb('geh|spielen','liste','Übersicht')+(c.history().length>3?kb('ana|0','lupe','Analyse'):'')+kb('trneu','','Neue Partie',1))}
  if(c.isGameOver())return schluss();
  if(c.turn()==p.f&&p.lu&&p.lu.ply==c.history().length-1&&U[p.lu.ply]){const{u,fen,ply}=p.lu;neuTafel();const h=urteilHtml(u,fen);letzt={u,fen,ply,h,text:`${u.san}: ${u.titel}.`,gelesen:true};alt[ply]=letzt;st.dvs=VS;const k=kopfHtml(u);dran(`${knappHtml(u)}<section class="zug"><p><b>${B.name} hat ${de(last.san)} gespielt.</b> Du bist am Zug.</p></section>%ACHT%<section class="sein davor"><h2>Mehr zu deinem Zug ${u.san}</h2><div class="mein">${h.slice(k.length)}</div></section>`)}
  else if(c.turn()==p.f)dran(p.m.length?`<h2>Du bist am Zug</h2><p>${last?`${B.name} hat zuletzt ${de(last.san)} gespielt.`:''}</p>`:`<h2>Du beginnst</h2><p>Spiel, was du willst. Nach deinem Zug sage ich dir, wie gut er war, warum, und was du lieber gespielt hättest.</p>`);
  else{tafel(`<h2>${B.name} ${p.m.length?'ist am Zug':'beginnt'}</h2><p>Ich erkläre dir gleich, was der Zug will.</p>`);liste();bot()}}

// ---------- Freie Frage an den Trainer (nur wenn Claude in der App erreichbar ist) ----------
export function fragen(){const s=X.sitzung();if(!s?.fen)return;const d=document.createElement('dialog');d.className='blatt frag';d.innerHTML=`<h2>Frag den Trainer</h2><div class="reihe">${['Was ist mein Plan?','Was droht der Gegner?','Warum ist das der beste Zug?'].map(t=>`<button type="button" data-f="${t}">${t}</button>`).join('')}</div><form><input name="q" aria-label="Deine Frage" placeholder="Zum Beispiel: Warum nicht Lb5?" autocomplete="off" maxlength="300"><button class="haupt">Fragen</button></form><div class="antw" role="status"></div><button type="button" class="zu">Schließen</button>`;
  document.body.append(d);const aus=$('.antw',d);let ab=null;d.onclose=()=>{ab?.abort();d.remove()};$('.zu',d).onclick=()=>d.close();
  const los=async q=>{q=q.trim();if(!q||ab)return;ab=new AbortController();aus.textContent='Einen Moment …';try{const f=s.fen();let L=[];if(!new Chess(f).isGameOver())L=(await X.denk(f,{nodes:200000,multi:4})).linien;const am=f.split(' ')[1];
      const t=`Du bist ein geduldiger Schachtrainer für einen deutschsprachigen Anfänger (Ziel 1500 Elo). Antworte auf Deutsch, per Du, in einfachen kurzen Sätzen, höchstens 120 Wörter, ohne Markdown und ohne Gedankenstriche. Benutze deutsche Figurenkürzel (S, L, T, D, K). Stütze dich nur auf die Stellung und die Computerzüge unten und erfinde keine Varianten.\nStellung (FEN): ${f}\nDer Schüler spielt ${seite(s.farbe)}, am Zug ist ${seite(am)}.\nBisherige Züge: ${s.verl().map(de).join(' ')||'keine'}\nStockfish (Bewertung aus Sicht von ${seite(am)} in Bauern): ${L.map(l=>`${zahl(l.cp,l.matt)}: ${sanfolge(f,l.pv,7)}`).join(' | ')}\n${s.wissen?.()||''}\nFrage des Schülers: ${q}`;
      const r=await X.frage()(t,{signal:ab.signal,cache:false,onText:({text})=>{aus.textContent=text}});aus.textContent=r.text}catch(e){if(e?.name!='AbortError'&&e?.code!='aborted')aus.textContent=e?.code=='rate_limited'?'Gerade sind zu viele Fragen unterwegs. Versuch es in ein paar Minuten noch einmal.':e?.code=='not_granted'?'Die Fragefunktion ist nicht freigegeben. Alle anderen Erklärungen funktionieren trotzdem.':'Die Antwort ist nicht angekommen. Versuch es noch einmal.'}ab=null};
  $('.reihe',d).onclick=e=>{const q=e.target.dataset.f;if(q){$('input',d).value=q;los(q)}};$('form',d).onsubmit=e=>{e.preventDefault();los($('input',d).value)};d.showModal()}
