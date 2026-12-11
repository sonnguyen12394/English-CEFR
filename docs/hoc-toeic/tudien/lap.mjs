// Đo lặp / mới giữa các đề Phần Đọc (chạy trong thư mục chứa so-luyen/v2/, như thieu.mjs).
//   node lap.mjs            → báo cáo 8 đề ETS (Đề 9–16) + ghi tu-loi.json (từ lõi: có ở ≥ 4 / 8 đề ETS)
//   node lap.mjs de20.json  → đo một đề mới so với Đề 9–16 + các đề đã có (ngưỡng ở docs/KHUON-SOAN-DE-DOC.md mục 8)
// Chỉ in số và từ đơn; không in câu của đề ETS.
import fs from 'node:fs';import {toks,deTexts,mk} from './thieu.mjs';
const V='so-luyen/v2/',T=JSON.parse(fs.readFileSync(V+'tuvung.json')),{lemOf}=mk(T);
const ETS=[9,10,11,12,13,14,15,16],ld=k=>JSON.parse(fs.readFileSync(V+`de${k}.json`)),has=k=>fs.existsSync(V+`de${k}.json`);
const voc=d=>{const s=new Set();for(const t of deTexts(d))for(const w of toks(t)){const l=lemOf(w.toLowerCase());if(l)s.add(l)}return s};
const laws=d=>new Set(d.u.flatMap(u=>u.qs.map(q=>q.law)).filter(Boolean));
const p5a=d=>d.u.filter(u=>u.p===5).flatMap(u=>u.qs.map(q=>String(q.a).toLowerCase()));
const sh=d=>{const s=new Set();d.u.forEach(u=>{const w=[u.text||'',...(u.docs||[]).map(x=>x.text),...u.qs.map(q=>q.s||'')].join(' ').toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);for(let i=0;i+6<=w.length;i++)s.add(w.slice(i,i+6).join(' '))});return s};
const E=ETS.filter(has).map(k=>({k,d:ld(k)}));if(E.length<8)console.log('⚠️ thiếu đề ETS trên máy này:',ETS.filter(k=>!has(k)).join(', '));
E.forEach(e=>{e.v=voc(e.d);e.l=laws(e.d);e.s=sh(e.d)});
const cnt=new Map();E.forEach(e=>e.v.forEach(w=>cnt.set(w,(cnt.get(w)||0)+1)));const core=[...cnt].filter(([w,c])=>c>=4).map(([w])=>w).sort();
const f=process.argv[2];
if(!f){const dist={};cnt.forEach(c=>dist[c]=(dist[c]||0)+1);console.log('Từ khác nhau cả',E.length,'đề:',cnt.size,'· phân bố theo số đề có từ:',dist);
 let seen=new Set(),sl=new Set();E.forEach(e=>{const n=[...e.v].filter(w=>!seen.has(w)).length,nl=[...e.l].filter(x=>!sl.has(x)).length,only=[...e.v].filter(w=>cnt.get(w)===1).length,
  sc=new Map();E.forEach(o=>{if(o!==e)o.s.forEach(x=>sc.set(x,1))});const rp=[...e.s].filter(x=>sc.has(x)).length;
  console.log(`Đề ${e.k}: ${e.v.size} từ · mới ${n} (${Math.round(n/e.v.size*100)}%) · chỉ đề này ${only} · từ lõi ${Math.round([...e.v].filter(w=>cnt.get(w)>=4).length/e.v.size*100)}% · luật ${e.l.size} (mới ${nl}) · cụm 6 từ trùng đề khác ${(rp/e.s.size*100).toFixed(1)}%`);e.v.forEach(w=>seen.add(w));e.l.forEach(x=>sl.add(x))});
 fs.writeFileSync(new URL('./tu-loi.json',import.meta.url),JSON.stringify({ghi:'Từ lõi Phần Đọc: có ở ≥ 4 / 8 đề ETS (Đề 9–16), gom về dạng gốc theo từ điển Sổ luyện. Chỉ từ đơn.',n:core.length,w:core}));console.log('Ghi tu-loi.json:',core.length,'từ lõi');process.exit(0)}
const D=JSON.parse(fs.readFileSync(f)),v=voc(D),l=laws(D),s=sh(D),me=f.match(/de(\d+)\.json$/);
const app=[17,18,19,20,21,22,23,24,25,26,27,28,29,30].filter(k=>has(k)&&!(me&&+me[1]===k)).map(k=>({k,d:ld(k)}));app.forEach(e=>{e.v=voc(e.d);e.s=sh(e.d)});
const inE=[...v].filter(w=>cnt.has(w)).length,cs=new Set(core),inC=[...v].filter(w=>cs.has(w)).length,
 old=new Set([...E,...app].flatMap(e=>[...e.v])),nw=[...v].filter(w=>!old.has(w)).length,
 oS=new Set([...E,...app].flatMap(e=>[...e.s])),rp=[...s].filter(x=>oS.has(x)),
 oA=new Set([...E,...app].flatMap(e=>p5a(e.d))),ra=p5a(D).filter(a=>oA.has(a));
const R=[['Từ khác nhau',v.size,''],['Từ có trong 8 đề ETS',Math.round(inE/v.size*100)+'%','80–92%'],['Từ thuộc từ lõi',Math.round(inC/v.size*100)+'%','50–65%'],['Phủ từ lõi',Math.round(inC/core.length*100)+'%','≥ 55%'],
 ['Từ chưa có ở mọi đề trước',nw+' ('+Math.round(nw/v.size*100)+'%)','8–20%'],['Số luật ngữ pháp',l.size,'13–16'],['Cụm 6 từ trùng đề trước',(rp.length/s.size*100).toFixed(1)+'%','≤ 0,5%, chỉ câu khuôn'],['Đáp án Part 5 trùng đề trước',ra.length+'/30','≤ 6']];
console.log('Đề',f,'so với',E.length,'đề ETS +',app.length,'đề app');R.forEach(r=>console.log(' ',r[0]+':',r[1],r[2]?'· ngưỡng '+r[2]:''));
if(rp.length)console.log('  Cụm trùng (xem có phải câu khuôn không):',rp.slice(0,30).join(' | '));
