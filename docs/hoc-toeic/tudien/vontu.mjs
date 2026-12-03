// node tudien/vontu.mjs de19.json [...] : đo vốn từ Phần Đọc (từ khác nhau, B2+, từ công sở TOEIC) theo từ điển app + ngưỡng từ đề ETS
import fs from 'node:fs';import {toks,deTexts,TD_IRR} from './thieu.mjs';
const R=new URL('../../../', import.meta.url).pathname;const LV={};const LM={pre:'A1',a1:'A1',a2:'A2',a2p:'A2',b1:'B1',b1p:'B1',b2:'B2',b2p:'B2',c1:'C1',c2:'C2'};
for(const f of ['a1','a2','b'])JSON.parse(fs.readFileSync(R+f+'.json')).units.forEach(u=>(u.words||[]).forEach(w=>{if(!LV[w.w])LV[w.w]=LM[u.lv]}));
const TO=new Set();JSON.parse(fs.readFileSync(R+'toeic.json')).voc.forEach(g=>g.w.forEach(x=>TO.add(x[0].toLowerCase())));
const STOP=new Set('the a an and or but of to in on at for with by from as is are was were be been being it its this that these those he she they we you i his her their our your my me him them us not no yes do does did have has had will would can could may might must should shall'.split(' '));
const lem=w=>{if(TD_IRR[w])return TD_IRR[w];for(const [r,s] of [[/ies$/,'y'],[/ied$/,'y'],[/ves$/,'f'],[/sses$/,'ss'],[/([^s])s$/,'$1'],[/(.)\1ing$/,'$1'],[/(.)\1ed$/,'$1'],[/ing$/,''],[/ing$/,'e'],[/ed$/,''],[/d$/,''],[/ily$/,'y'],[/ly$/,'']]){const y=w.replace(r,s);if(y!==w&&y.length>2&&(LV[y]||TO.has(y)))return y}return w};
export const NG={tu:1060,b2:200,to:120};
export function vontu(D){const R={...D,u:D.u.filter(u=>u.p>=5)};const tx=deTexts(R);const S=new Set();let n=0;
 for(const t of tx)for(const w0 of toks(t)){if(w0[0]!==w0[0].toLowerCase()&&!/^[A-Z][a-z]+$/.test(w0))continue;const w=w0.toLowerCase();if(w.length<3||STOP.has(w)||/-/.test(w))continue;n++;S.add(lem(w))}
 // bỏ tên riêng: chỉ giữ từ có lúc viết thường trong đề
 const low=new Set();for(const t of tx)for(const w of toks(t))if(w===w.toLowerCase())low.add(lem(w));const L=[...S].filter(x=>low.has(x));
 const b2=L.filter(x=>/B2|C1|C2/.test(LV[x]||'')).length,to=L.filter(x=>TO.has(x)).length;return {chu:n,tu:L.length,b2,to,ok:L.length>=NG.tu&&b2>=NG.b2&&to>=NG.to}}
if((process.argv[1]||'').endsWith('vontu.mjs'))for(const f of process.argv.slice(2)){const r=vontu(JSON.parse(fs.readFileSync(f)));console.log(f.split('/').pop(),'từ khác nhau',r.tu,'(≥'+NG.tu+')','B2+',r.b2,'(≥'+NG.b2+')','TOEIC',r.to,'(≥'+NG.to+')',r.ok?'✓':'✗')}
