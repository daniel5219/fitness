// Schachbrett: Tippen oder Ziehen, Animation, Pfeile, Umwandlung.
const NAMES={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const DE={p:'Bauer',n:'Springer',b:'Läufer',r:'Turm',q:'Dame',k:'König'};
const xy=s=>[s.charCodeAt(0)-97,8-s[1]];
export class Board{
  constructor(el,onMove){
    this.el=el;this.onMove=onMove;this.flip=false;this.els=new Map();this.arrows=[];this.can=null;this.sel=null;
    el.className='brett';el.innerHTML='<div class="felder"></div><div class="marken"></div><div class="fig"></div><svg class="pfeile" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="note" aria-hidden="true"></div><div class="umw" hidden></div>';
    [this.fe,this.ma,this.fi,this.sv,this.no,this.um]=el.children;
    el.addEventListener('pointerdown',e=>this.down(e));
    el.addEventListener('pointermove',e=>this.drag(e));
    el.addEventListener('pointerup',e=>this.up(e));
    el.addEventListener('pointercancel',()=>this.drop());
    this.grid();
  }
  grid(){let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const f=this.flip?7-x:x,r=this.flip?y+1:8-y;
    h+=`<i class="${(x+y)%2?'d':'h'}">${x==0?`<b>${r}</b>`:''}${y==7?`<u>${'abcdefgh'[f]}</u>`:''}</i>`}this.fe.innerHTML=h}
  setFlip(f){if(f==this.flip)return;this.flip=f;this.grid();for(const[s,e]of this.els)this.put(e,s);this.marks();this.draw();this.zeigNote()}
  // Abzeichen oben rechts auf der gezogenen Figur, z.B. "!!" für brillant. note: [Feld, Klasse, Zeichen]
  zeigNote(){const n=this.note;if(!n){this.no.innerHTML='';this.noAlt='';return}const k=n.join()+this.flip;if(k==this.noAlt)return;this.noAlt=k;const[x,y]=this.p(n[0]);this.no.innerHTML=`<i class="z-${n[1]}" style="left:${Math.min(93.6,x*12.5+8.7)}%;top:${Math.max(.4,y*12.5-2.2)}%">${n[2]}</i>`}
  p(s){const[x,y]=xy(s);return this.flip?[7-x,7-y]:[x,y]}
  put(e,s){const[x,y]=this.p(s);e.style.transform=`translate(${x*100}%,${y*100}%)`}
  // chess: aktuelle Stellung, can: Farbe, die ziehen darf (oder null)
  show(chess,{last=null,can=null,arrows=[],mark=null,note=null}={}){
    this.chess=chess;this.last=last;this.can=can;this.arrows=arrows;this.mark=mark;this.note=note;this.sel=null;this.um.hidden=true;
    const want=new Map();for(const r of chess.board())for(const p of r)if(p)want.set(p.square,p.color+p.type);
    const free=[];for(const[s,e]of this.els)if(want.get(s)!=e.k){free.push([s,e]);this.els.delete(s)}
    for(const[s,k]of want){if(this.els.has(s))continue;
      let i=free.findIndex(([q,e])=>e.k==k&&last&&q==last.from&&s==last.to);if(i<0)i=free.findIndex(([,e])=>e.k==k);
      let e;if(i>=0)e=free.splice(i,1)[0][1];else{e=document.createElement('div');e.k=k;e.className=`pc ${NAMES[k[1]]} ${k[0]=='w'?'white':'black'}`;this.fi.append(e)}
      this.put(e,s);this.els.set(s,e)}
    for(const[,e]of free)e.remove();
    this.marks();this.draw();this.zeigNote();
  }
  marks(){if(!this.chess)return;const m=[];const add=(s,c)=>{const[x,y]=this.p(s);m.push(`<i class="${c}" style="left:${x*12.5}%;top:${y*12.5}%"></i>`)};
    if(this.last){add(this.last.from,'last');add(this.last.to,'last')}
    if(this.mark)add(this.mark[0],this.mark[1]);
    if(this.chess.isCheck()){const k=this.chess.board().flat().find(p=>p&&p.type=='k'&&p.color==this.chess.turn());add(k.square,'schach')}
    if(this.sel){add(this.sel,'sel');for(const v of this.legal(this.sel))add(v.to,v.captured?'ring':'dot')}
    this.ma.innerHTML=m.join('')}
  setArrows(a){this.arrows=a;this.draw()}
  legal(s){return this.can&&this.can==this.chess.turn()?this.chess.moves({square:s,verbose:true}):[]}
  draw(){this.sv.innerHTML=this.arrows.map(([a,b,c])=>{const[x,y]=this.p(a),[u,v]=this.p(b);const L=Math.hypot(u-x,v-y)||1,dx=(u-x)/L,dy=(v-y)/L,ex=u+.5-dx*.12,ey=v+.5-dy*.12,bx=ex-dx*.42,by=ey-dy*.42;
    return `<g class="${c||'gut'}"><line x1="${x+.5+dx*.25}" y1="${y+.5+dy*.25}" x2="${bx}" y2="${by}"/><path d="M${ex} ${ey}L${bx-dy*.26} ${by+dx*.26}L${bx+dy*.26} ${by-dx*.26}Z"/></g>`}).join('')}
  at(e){const r=this.el.getBoundingClientRect();let x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);if(x<0||y<0||x>7||y>7)return null;if(this.flip){x=7-x;y=7-y}return 'abcdefgh'[x]+(8-y)}
  down(e){if(!this.chess||!this.um.hidden||e.button)return;const s=this.at(e);if(!s||!this.can||this.can!=this.chess.turn())return;
    if(this.sel&&this.sel!=s&&this.legal(this.sel).some(m=>m.to==s)){this.go(this.sel,s);return}
    const p=this.chess.get(s);if(p&&p.color==this.can){this.again=this.sel==s;this.sel=s;this.dr={s,e:this.els.get(s),x:e.clientX,y:e.clientY,on:false};try{this.el.setPointerCapture(e.pointerId)}catch{}}else this.sel=null;
    this.marks()}
  drag(e){const d=this.dr;if(!d)return;if(!d.on&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<5)return;d.on=true;const r=this.el.getBoundingClientRect(),q=r.width/8;d.e.classList.add('zieht');d.e.style.transform=`translate(${e.clientX-r.left-q/2}px,${e.clientY-r.top-q/2}px)`}
  up(e){const d=this.dr;if(!d)return;this.dr=null;
    if(!d.on){if(this.again){this.sel=null;this.marks()}return}
    const s=this.at(e);const ok=s&&s!=d.s&&this.legal(d.s).some(m=>m.to==s);
    if(ok)this.put(d.e,s);else this.put(d.e,d.s);requestAnimationFrame(()=>d.e.classList.remove('zieht'));if(ok)this.go(d.s,s)}
  drop(){if(this.dr){this.put(this.dr.e,this.dr.s);this.dr.e.classList.remove('zieht');this.dr=null}}
  go(from,to){const ms=this.legal(from).filter(m=>m.to==to);this.sel=null;
    if(ms.length>1){const c=this.can;this.um.innerHTML=['q','r','b','n'].map(t=>`<button class="pc ${NAMES[t]} ${c=='w'?'white':'black'}" data-t="${t}" aria-label="${DE[t]}"></button>`).join('');this.um.hidden=false;this.marks();
      this.um.onclick=ev=>{const t=ev.target.dataset.t;this.um.hidden=true;if(t)this.onMove({from,to,promotion:t});else this.refresh()};return}
    this.onMove({from,to,promotion:ms[0]?.promotion})}
  refresh(){for(const[s,e]of this.els)this.put(e,s);this.marks()}
}
