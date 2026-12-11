// node kiem.mjs <de.json> [--de N] [--chot] [--tk thiet-ke-N.json] [--cu ban-cu.json] [--so de-khac.json ...]
// --chot: đề đã chốt, bắt buộc có lời giải lg. Chưa chốt: lời giải chưa cần (soạn sau cùng), nhưng bắt buộc bảng sự thật `sai` ở Part 7.
// Đo khuôn Phần Đọc (tools/do-khuon.mjs) + cơ cấu + gần trùng kho app + luật mới (luat-moi.mjs, so với bang-chung.json trừ chính đề N).
// Mã thoát 1 khi có lỗi; nhắc thì người soát xem, không chặn.
import fs from 'node:fs';
const ROOT='/home/user/English-CEFR/';
const { KHUON } = await import(ROOT+'tools/do-khuon.mjs');
const A=process.argv.slice(2);const f=A[0];const opt=k=>{const i=A.indexOf(k);return i>0?A[i+1]:null};const so=[];A.forEach((x,i)=>{if(A[i-1]==='--so')so.push(x)});const d=JSON.parse(fs.readFileSync(f,'utf8'));let bad=0;
for(const [n,fn,ok,r] of KHUON){let v;try{v=fn(d)}catch(e){v=NaN}const p=ok(v);if(!p)bad++;console.log((p?'✓':'✗')+' '+n+': '+(typeof v==='number'?Math.round(v*100)/100:v)+' (ETS '+r+')')}
// cơ cấu
const e=[];if(d.p5.length!==30)e.push('p5 cần 30');if(d.p6.length!==4||d.p6.some(x=>x.gaps.length!==4))e.push('p6 cần 4 đoạn × 4 chỗ');
const n7=d.p7.reduce((a,s)=>a+s.qs.length,0);if(n7!==54)e.push('p7 cần 54 câu, có '+n7);
const sz=d.p7.map(s=>s.docs.length+':'+s.qs.length).join(' ');const want='1:2 1:2 1:2 1:2 1:3 1:3 1:3 1:4 1:4 1:4 2:5 2:5 3:5 3:5 3:5';if(sz!==want)e.push('p7 cơ cấu '+sz+' ≠ '+want);
for(const q of d.p5){if(!q.o.includes(q.a))e.push(q.id+' đáp án không có trong o');if(A.includes('--chot')&&(!q.lg||!q.lg.og||Object.keys(q.lg.og).length!==4))e.push(q.id+' thiếu lg.og')}
for(const x of d.p6)x.gaps.forEach((g,i)=>{if(!g.o.includes(g.a))e.push(x.id+' gap'+(i+1)+' đáp án');if(!x.text.includes('{'+(i+1)+'}'))e.push(x.id+' thiếu {'+(i+1)+'}')});
for(const s of d.p7)for(const q of s.qs){if(q.w.length!==3||q.w.includes(q.a))e.push(s.id+' '+q.q.slice(0,30)+' phương án');const T=s.docs.map(x=>x.text).join(' ');if(q.ev&&!T.includes(q.ev))e.push(s.id+' ev không có nguyên văn: '+q.ev.slice(0,40))}
// gần trùng
const tok=s=>new Set(String(s).toLowerCase().match(/[a-z]{3,}/g)||[]);const J=(a,b)=>{let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i||1)};
const old=[];const T=JSON.parse(fs.readFileSync(ROOT+'toeic.json'));for(const q of T.p5)old.push(q.s);for(const x of T.p6)old.push(x.text);for(const x of T.p7)x.docs.forEach(y=>old.push(y.text));
for(let k=3;k<=8;k++){const D=JSON.parse(fs.readFileSync(ROOT+'toeic-tron/de'+k+'.json'));D.p5.forEach(q=>old.push(q.s));D.p6.forEach(x=>old.push(x.text));D.p7.forEach(x=>x.docs.forEach(y=>old.push(y.text)))}
for(const g of so){try{const D=JSON.parse(fs.readFileSync(g,'utf8'));D.p5.forEach(q=>old.push(q.s));D.p6.forEach(x=>old.push(x.text));D.p7.forEach(x=>x.docs.forEach(y=>old.push(y.text)))}catch(e){}}
const OT=old.map(tok);const chk=(id,s,th)=>{const t=tok(s);OT.forEach((o,i)=>{if(J(t,o)>=th)e.push(id+' gần trùng ('+J(t,o).toFixed(2)+'): '+old[i].slice(0,60))})};
d.p5.forEach(q=>chk(q.id,q.s,0.55));d.p6.forEach(x=>chk(x.id,x.text,0.4));d.p7.forEach(s=>s.docs.forEach(y=>chk(s.id,y.text,0.4)));
const la={};d.p5.forEach(q=>{const i=[q.a,...q.o.filter(x=>x!==q.a)];});
console.log(e.length?'LỖI:\n- '+e.join('\n- '):'✓ cơ cấu, đáp án, gần trùng: ổn');console.log('Khuôn lệch: '+bad);
const { luatMoi } = await import('./luat-moi.mjs');let bang=null;try{bang=JSON.parse(fs.readFileSync(new URL('./bang-chung.json',import.meta.url)));const N=opt('--de');if(N){const t='Đề '+N;const keep=x=>x.de!==t;bang={...bang,ten:bang.ten.filter(keep),tinh:bang.tinh.filter(keep),p5:bang.p5.filter((_,i)=>bang.p5de?bang.p5de[i]!==t:true),chen:[]}}}catch(x){}
const cu=opt('--cu')?JSON.parse(fs.readFileSync(opt('--cu'),'utf8')):null;const tk=opt('--tk')?JSON.parse(fs.readFileSync(opt('--tk'),'utf8')):null;const L=luatMoi(d,bang,cu,{chot:A.includes('--chot'),tk});const nl=L.filter(x=>x.muc==='loi');
console.log('Luật mới: '+nl.length+' lỗi, '+(L.length-nl.length)+' nhắc');for(const x of L)console.log((x.muc==='loi'?'  ✗ ':'  · ')+x.ma+' '+x.tin);
process.exit(e.length||bad||nl.length?1:0);
