// In dữ liệu nhớ luật để soát: node soat-in.mjs > soat.txt
import fs from 'fs';const D=new URL('.',import.meta.url).pathname;const LT=JSON.parse(fs.readFileSync(D+'../so-luyen/v2/lotrinh.goc.json','utf8'));
const J={};for(const f of ['mau.json','phan-a.json','phan-b.json','phan-c.json'])Object.assign(J,JSON.parse(fs.readFileSync(D+f,'utf8')));
for(const l of LT.L){const x=J[l.id];console.log(`\n######## ${l.id} · ${l.n}\nLuật: ${l.rule}\nCUE:`);x.cue.forEach((c,i)=>console.log(` c${i}: ${c}`));console.log('SAI:');x.sai.forEach((c,i)=>console.log(` s${i}: ${c}`));
console.log('CÂU (→ đáp án | cue gán):');l.items.forEach((it,i)=>console.log(` ${i}. ${it.s} [${it.o.map(o=>o[0]).join(' / ')}] → ${it.a} | c${x.ci[i]}`));
console.log('NH:');x.nh.forEach((q,i)=>console.log(` n${i}. ${q.q}\n    [${q.o.join(' | ')}] → ${q.a}\n    why: ${q.why}`))}
