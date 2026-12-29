// bewertet jeden handgeschriebenen Fehler/Gegnerzug tief und speichert das Ergebnis
import {createRequire} from 'module';const require=createRequire(import.meta.url);const E=require('./uci');import fs from 'fs';import {Chess} from '../chess.js';import T from '../wissen.js';import {gew,uciVon} from '../erklaer.js';
const [s,n]=process.argv.slice(2).map(Number);const J=[];
for(const l of T.split('\n')){if(!/^[wb]>/.test(l))continue;const c=new Chess();let fen;for(const[,k,m]of l.slice(2).matchAll(/\{([^}]*)\}|(\S+)/g)){if(m){fen=c.fen();c.move(m);continue}for(const t of k.split(' | ').slice(1)){const i=t.indexOf(':');J.push({l0:l.slice(0,60),t,art:t[0]=='~'?'!':t[0],mv:t.slice(1,i).trim().split(' '),fen,h:c.history().join(' ')})}}}
const f=`lk/a${s}.jsonl`;fs.writeFileSync(f,'');const e=new E();const go=async(x,k=250000)=>{const r=(await e.go(x,'nodes '+k)).l[0];return{cp:r.mate?Math.sign(r.v)*(10000-Math.abs(r.mate)):r.v,m:r.mate||0,pv:r.pv.slice(0,7)}};
for(const j of J.filter((_,i)=>i%n==s)){const v=new Chess(j.fen);const a=await go(j.fen);const u=uciVon(v.move(j.mv[0]));const b=await go(v.fen());const w=uciVon(v.move(j.mv[1]));const g=v.isGameOver()?{cp:-10000,m:0,pv:[]}:await go(v.fen());
 // Verlust durch den Zug, Verlust durch die genannte Antwort
 fs.appendFileSync(f,JSON.stringify({...j,verl:+(gew(a.cp)-gew(-b.cp)).toFixed(1),antw:+(gew(b.cp)-gew(-g.cp)).toFixed(1),cp:-b.cp,m:-b.m,cpg:g.cp,mg:g.m,u,w,best:b.pv,pvg:g.pv})+'\n')}
e.kill()
