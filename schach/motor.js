// Stockfish im Hintergrund-Thread, eine Anfrage nach der anderen.
let w=null,ready=null,chain=Promise.resolve(),on=null;
const base=new URL('.',import.meta.url).href;
function boot(make){return new Promise((ok,no)=>{let t=setTimeout(()=>no(new Error('Zeit')),25000);let x;try{x=make()}catch(e){clearTimeout(t);return no(e)}
  x.onerror=e=>{clearTimeout(t);x.terminate();no(e)};
  x.onmessage=e=>{const l=String(e.data);if(l.includes('uciok')){clearTimeout(t);x.onerror=null;x.onmessage=m=>on&&on(String(m.data));ok(x)}};x.postMessage('uci')})}
export function start(){return ready||(ready=(async()=>{
  try{w=await boot(()=>new Worker(base+'stockfish.js'))}
  catch{const[j,b]=await Promise.all([fetch(base+'stockfish.js').then(r=>r.text()),fetch(base+'stockfish.wasm').then(r=>r.arrayBuffer())]);
    const wu=URL.createObjectURL(new Blob([b],{type:'application/wasm'}));const ju=URL.createObjectURL(new Blob([j],{type:'text/javascript'}));
    w=await boot(()=>new Worker(ju+'#'+encodeURIComponent(wu)))}
  w.postMessage('setoption name Hash value 16');return true})().catch(e=>{ready=null;throw e}))}
export function denk(fen,{nodes=100000,multi=1,elo=0}={}){
  const job=()=>start().then(()=>new Promise((ok,no)=>{const L=[];const to=setTimeout(()=>{on=null;w.terminate();ready=null;no(new Error('Zeit'))},40000);
    on=l=>{if(l.startsWith('info')&&l.includes(' pv ')&&!l.includes('bound')){const m=l.match(/ multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)/);
        if(m){const n=+m[3];L[m[1]-1]={cp:m[2]=='cp'?n:(n>0?10000-n:-10000-n),matt:m[2]=='mate'?n:0,pv:m[4].trim().split(' ')}}}
      else if(l.startsWith('bestmove')){clearTimeout(to);on=null;ok({linien:L.filter(Boolean),best:l.split(' ')[1]})}};
    w.postMessage('setoption name UCI_LimitStrength value '+(elo?'true':'false'));if(elo)w.postMessage('setoption name UCI_Elo value '+elo);
    w.postMessage('setoption name MultiPV value '+multi);w.postMessage('position fen '+fen);w.postMessage('go nodes '+nodes)}));
  const r=chain.then(job,job);chain=r.catch(()=>{});return r}
// Spielstufen: Zufall in der Zugwahl macht den Computer menschlich schwach.
export const STUFEN=[
 {id:0,name:'Emil',elo:400,T:420,rnd:.28,nodes:300,txt:'Übersieht fast alles'},
 {id:1,name:'Lena',elo:600,T:300,rnd:.18,nodes:400,txt:'Stellt oft Figuren ein'},
 {id:2,name:'Karl',elo:800,T:215,rnd:.11,nodes:700,txt:'Kennt die Grundregeln'},
 {id:3,name:'Nora',elo:1000,T:150,rnd:.065,nodes:1200,txt:'Sieht einfache Taktik'},
 {id:4,name:'Otto',elo:1200,T:105,rnd:.04,nodes:2000,txt:'Bestraft klare Fehler'},
 {id:5,name:'Mila',elo:1400,T:86,rnd:.026,nodes:3500,txt:'Solider Vereinsspieler'},
 {id:6,name:'Vera',elo:1500,T:75,rnd:.02,nodes:5000,txt:'Dein Ziel: Schlag sie'},
 {id:7,name:'Igor',elo:1700,T:58,rnd:.011,nodes:9000,txt:'Für alle nach 1500'},
 {id:8,name:'Rosa',elo:1900,T:34,rnd:.004,nodes:25000,txt:'Starke Vereinsspielerin'},
 {id:9,name:'Viktor',elo:2200,T:14,rnd:0,nodes:90000,txt:'Richtig stark, macht kaum Fehler'},
 {id:10,name:'Stockfish',elo:3000,txt2:'volle Stärke',T:0,rnd:0,nodes:450000,txt:'Einer der besten Schachcomputer der Welt'}];
export async function botZug(chess,st){const ms=chess.moves({verbose:true});
  if(Math.random()<st.rnd){const m=ms[Math.random()*ms.length|0];return m.from+m.to+(m.promotion||'')}
  if(!st.T)return(await denk(chess.fen(),{nodes:st.nodes})).best;
  const r=await denk(chess.fen(),{nodes:st.nodes,multi:st.id>8?5:12});const L=r.linien;if(!L.length)return r.best;
  const v=x=>Math.max(-1500,Math.min(1500,x.cp));const g=L.map(x=>Math.exp((v(x)-v(L[0]))/st.T));let z=Math.random()*g.reduce((a,b)=>a+b),i=0;while((z-=g[i])>0&&i<g.length-1)i++;return L[i].pv[0]}
