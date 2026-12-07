// Gộp mau.json + phan-*.json vào lotrinh.goc.json → lotrinh.json (cue, sai, nh ở luật; ci ở từng câu)
import fs from 'fs';import path from 'path';
const D=path.dirname(new URL(import.meta.url).pathname),V=D+'/../so-luyen/v2/';
const LT=JSON.parse(fs.readFileSync(V+'lotrinh.goc.json','utf8'));let n=0;
const ARG=process.argv.slice(2);for(const f of (ARG.length?ARG:fs.readdirSync(D).filter(f=>/^(mau|phan-.*)\.json$/.test(f)))){const J=JSON.parse(fs.readFileSync(D+'/'+f,'utf8'));
for(const [id,x] of Object.entries(J)){const l=LT.L.find(y=>y.id===id);if(!l)continue;l.cue=x.cue;l.sai=x.sai;l.nh=x.nh;l.items.forEach((it,i)=>it.ci=x.ci[i]);n++}}
fs.writeFileSync(V+'lotrinh.json',JSON.stringify(LT));console.log('gộp',n,'luật →',V+'lotrinh.json');
