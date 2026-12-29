// Berechnet je Eröffnungsstellung: eigene Optionen + typische Fehler, Gegnerzüge + beste Antwort
import {createRequire} from 'module';const require=createRequire(import.meta.url);const E=require('./uci');import fs from 'fs';
import {Chess} from '../chess.js';import T from '../eroeffnungen.js';import {gew} from '../erklaer.js';
const [s,n]=process.argv.slice(2).map(Number);const epd=f=>f.split(' ').slice(0,4).join(' ');
const N=new Map();let col;for(const l of T.split('\n')){if(l[0]=='#')col=l.split('|')[1].trim();if(l[0]=='>'){const z=l.slice(l.indexOf(':')+1).replace(/\{[^}]*\}/g,' ').trim().split(/\s+/);const c=new Chess();for(const m of z){const k=epd(c.fen())+'|'+col;const mv={fen:c.fen(),col,t:c.turn()==col};if(!N.has(k))N.set(k,{...mv,b:new Set()});const x=c.move(m);N.get(k).b.add(x.from+x.to+(x.promotion||''))}const k=epd(c.fen())+'|'+col;if(!N.has(k)&&!c.isGameOver())N.set(k,{fen:c.fen(),col,t:c.turn()==col,b:new Set()})}}
const all=[...N].filter((_,i)=>i%n==s);if(process.argv[4]=='c'){console.log(N.size,[...N.values()].filter(x=>x.t).length);process.exit()}
const f=`lk/${s}.jsonl`;const done=new Set(fs.existsSync(f)?fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l).k):[]);
const e=new E();const cl=l=>({cp:l.mate?Math.sign(l.v)*(10000-Math.abs(l.mate)):l.v,m:l.mate||0,pv:l.pv.slice(0,9)});
const dd=a=>{const S=new Set();return a.filter(l=>!S.has(l.pv[0])&&S.add(l.pv[0]))};
const nach=async(fen,u,nodes)=>{const c=new Chess(fen);c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});if(c.isGameOver())return{cp:c.isCheckmate()?10000:0,m:0,pv:[u]};const r=cl((await e.go(c.fen(),'nodes '+nodes)).l[0]);return{cp:-r.cp,m:-r.m,pv:[u,...r.pv]}};
const nat=(c,m)=>{let p=0;if('nb'.includes(m.piece)&&['1','8'].includes(m.from[1]))p+=3;if(m.captured)p+=3.500;if(m.san.includes('+'))p+=2.500;if(m.piece=='p'&&'cdef'.includes(m.to[0]))p+=1.8;if(/O-O/.test(m.san))p+=3;if(m.piece=='q')p+=.8;if(m.piece=='n')p+=.8;if(m.piece=='b')p+=.8;if(m.piece=='p'&&'ah'.includes(m.to[0]))p+=.7;if(m.piece=='k'&&!m.san.includes('O'))p-=2;return p};
for(const[k,x]of all){if(done.has(k))continue;const c=new Chess(x.fen);const o={k};const top=dd((await e.go(x.fen,'nodes 350000',4)).l.map(cl));
 const L=[...top];const add=async(u,q=150000)=>{if(!L.some(l=>l.pv[0]==u))L.push(await nach(x.fen,u,q))};for(const u of x.b)await add(u,250000);const B=L.reduce((a,b)=>b.cp>a.cp?b:a).cp;
 // natürliche Züge mit flacher Suche ordnen
 const fl=dd((await e.go(x.fen,'depth 2',30)).l);const rg=new Map(fl.map((l,i)=>[l.pv[0],i]));
 const kand=c.moves({verbose:true}).map(m=>({u:m.from+m.to+(m.promotion||''),p:nat(c,m)-(rg.get(m.from+m.to+(m.promotion||''))??40)*.12})).filter(z=>!L.some(l=>l.pv[0]==z.u)).sort((a,b)=>b.p-a.p).slice(0,12);
 const F=[];for(const z of kand){const r=await nach(x.fen,z.u,30000);const d=gew(B)-gew(r.cp);if(d>=(x.t?6:8))F.push({z,r,d})}
 F.sort((a,b)=>(b.z.p+Math.min(b.d,30)*.09)-(a.z.p+Math.min(a.d,30)*.09));const W=[];const mot=new Set();for(const y of F){if(W.length>=(x.t?3:2))break;const key=y.r.pv[1];if(mot.has(key))continue;const r=await nach(x.fen,y.z.u,180000);if(gew(B)-gew(r.cp)<6)continue;mot.add(key);W.push(r)}
 o.o=L.map(l=>[l.cp,l.m,l.pv.join(' ')]);o.f=W.map(l=>[l.cp,l.m,l.pv.join(' ')]);fs.appendFileSync(f,JSON.stringify(o)+'\n')}
e.kill();
