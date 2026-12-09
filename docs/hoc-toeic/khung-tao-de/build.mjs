import fs from 'node:fs';import {md} from './md.mjs';
const R='/home/user/English-CEFR/docs/';
const a=md(fs.readFileSync(R+'KHUON-SOAN-DE-DOC.md','utf8'),'k'),b=md(fs.readFileSync(R+'KHUON-DE-TOEIC.md','utf8'),'t');
const toc=(t,lv=2)=>t.filter(x=>x[0]===lv).map(x=>`<a href="#${x[2]}">${x[1].replace(/`/g,'')}</a>`).join('');
const src=fs.readFileSync(R+'KHUON-SOAN-DE-DOC.md','utf8'),l5=md(src.slice(src.indexOf('## 5. Sổ lỗi'),src.indexOf('## 6. Định dạng')),'l');
let p=fs.readFileSync('tpl.html','utf8');
p=p.replace('<!--KHUNG-->',`<nav class="toc">${toc(a.toc)}</nav><div class="doc">${a.h}</div>`).replace('<!--LOI-->',`<nav class="toc">${toc(l5.toc,3)}</nav><div class="doc" style="max-width:none">${l5.h}</div>`).replace('<!--KHUON-->',`<nav class="toc">${toc(b.toc)}</nav><div class="doc">${b.h}</div>`);
fs.writeFileSync('khung-tao-de.html',p);for(const k of [9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26])fs.copyFileSync(`../so-luyen/v2/de${k}.json`,`de${k}.json`);fs.copyFileSync('/home/user/English-CEFR/docs/hoc-toeic/tudien/tu-loi.json','tu-loi.json');fs.copyFileSync('/home/user/English-CEFR/content/toeic/so-loi.json','so-loi.json');console.log('ok',p.length)
