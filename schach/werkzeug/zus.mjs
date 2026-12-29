import fs from 'fs';const o={};for(const i of[0,1,2,3])for(const l of fs.readFileSync(`lk/${i}.jsonl`,'utf8').split('\n').filter(Boolean)){const x=JSON.parse(l);const k=a=>a.map(([c,m,p])=>[c,m,p.split(' ').slice(0,7).join(' ')]);o[x.k]=[k(x.o),k(x.f)]}
const s=JSON.stringify(o);fs.writeFileSync('../lektionen.json',s);console.log(Object.keys(o).length,s.length);
