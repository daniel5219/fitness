const {spawn}=require('child_process');
class Eng{constructor(){this.p=spawn(process.execPath,[require('stockfish').findEngine('lite-single')],{stdio:['pipe','pipe','ignore']});this.b='';this.p.stdout.on('data',d=>{this.b+=d;let i;while((i=this.b.indexOf('\n'))>=0){const l=this.b.slice(0,i).trim();this.b=this.b.slice(i+1);this.on&&this.on(l)}});}
send(s){this.p.stdin.write(s+'\n')}
go(fen,go,mpv=1){return new Promise(r=>{const L={};let hist=[];this.on=l=>{if(l.startsWith('info')&&l.includes(' pv ')&&!/bound/.test(l)){const m=l.match(/depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+).* pv (.*)/);if(m){const v=m[3]=='cp'?+m[4]:(m[4]>0?100000-m[4]*100:-100000-m[4]*100);L[m[2]]={d:+m[1],v,mate:m[3]=='mate'?+m[4]:0,pv:m[5].split(' ')};if(m[2]=='1')hist.push([+m[1],m[5].split(' ')[0]])}}else if(l.startsWith('bestmove'))r({l:Object.keys(L).sort((a,b)=>a-b).map(k=>L[k]),best:l.split(' ')[1],hist})};
this.send('setoption name MultiPV value '+mpv);this.send('position fen '+fen);this.send('go '+go)})}
kill(){this.p.kill()}}
module.exports=Eng;
