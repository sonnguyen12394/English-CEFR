// In luật để soạn: node in.mjs <chặng...>   (bỏ qua 3 luật mẫu)
import fs from 'fs';const D=new URL('.',import.meta.url).pathname;const LT=JSON.parse(fs.readFileSync(D+'../so-luyen/v2/lotrinh.goc.json','utf8'));
const ch=process.argv.slice(2).map(Number),M=['cn:doi','g:mao','dt:bd'];
for(const l of LT.L.filter(l=>ch.includes(l.ch)&&!M.includes(l.id))){console.log(`\n## ${l.id} · ${l.n} · ${l.lv}\nDấu hiệu: ${l.sig}\nLuật: ${l.rule}`);l.items.forEach((it,i)=>console.log(`${i}. ${it.s} [${it.o.map(o=>o[0]).join(' / ')}] → ${it.a} | ${it.why}`))}
