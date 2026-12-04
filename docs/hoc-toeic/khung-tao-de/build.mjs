import fs from 'node:fs';import {md} from './md.mjs';
const R='/home/user/English-CEFR/docs/';
const a=md(fs.readFileSync(R+'KHUON-SOAN-DE-DOC.md','utf8'),'k'),b=md(fs.readFileSync(R+'KHUON-DE-TOEIC.md','utf8'),'t');
const toc=(t)=>t.filter(x=>x[0]===2).map(x=>`<a href="#${x[2]}">${x[1].replace(/`/g,'')}</a>`).join('');
let p=fs.readFileSync('tpl.html','utf8');
p=p.replace('<!--KHUNG-->',`<nav class="toc">${toc(a.toc)}</nav><div class="doc">${a.h}</div>`).replace('<!--KHUON-->',`<nav class="toc">${toc(b.toc)}</nav><div class="doc">${b.h}</div>`);
fs.writeFileSync('khung-tao-de.html',p);for(const k of [9,10,11,12,13,14,15,16,17,18,19])fs.copyFileSync(`../so-luyen/v2/de${k}.json`,`de${k}.json`);fs.copyFileSync('/home/user/English-CEFR/docs/hoc-toeic/tudien/tu-loi.json','tu-loi.json');console.log('ok',p.length)
