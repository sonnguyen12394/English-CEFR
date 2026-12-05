// node chuyen.mjs deA.json 17 out.json phieu.txt [chon] : chon = phiếu giải mù bỏ câu Part 5 từ vựng (t: voc), giữ số câu gốc; chuyển đề nguồn → dữ liệu Sổ luyện (chỉ Đọc, câu 101–200) + phiếu giải mù (không đáp án)
import fs from 'node:fs';
const [,,src,num,out,ph,mode]=process.argv;const d=JSON.parse(fs.readFileSync(src,'utf8'));let n=100;const U=[];let seed=+num*7919;const r=()=>(seed=seed*16807%2147483647)/2147483647;
let last=-1,run=0;const CN=[0,0,0,0];const place=(a,w)=>{const mn=Math.min(...CN);let c=[0,1,2,3].filter(i=>CN[i]<=mn+1&&!(i===last&&run>=2));if(!c.length)c=[0,1,2,3].filter(i=>i!==last);const pos=c[Math.floor(r()*c.length)];CN[pos]++;run=pos===last?run+1:1;last=pos;const o=[...w];o.splice(pos,0,a);return o};
const cnt=q=>{const i=q.o.indexOf(q.a);if(i>=0)CN[i]++};for(const x of d.p5){n++;cnt(x);U.push({p:5,qs:[{n,s:x.s,o:x.o,a:x.a,ty:x.t||'',lg:x.lg,why:x.why}]})}
for(const x of d.p6){x.gaps.forEach(cnt);}for(const x of d.p6)U.push({p:6,kind:x.kind,title:x.title,text:x.text,qs:x.gaps.map(g=>({n:++n,o:g.o,a:g.a,ty:'p6'+(g.t||''),lg:g.lg,why:g.why}))});
for(const x of d.p7)U.push({p:7,kind:x.kind,docs:x.docs,qs:x.qs.map(q=>{n++;const ins=/\[\d\]/.test(q.a)&&[q.a,...q.w].every(t=>/^\[\d\]$/.test(t));return{n,q:q.q,o:ins?[q.a,...q.w].sort():place(q.a,q.w),a:q.a,ty:'p7'+(q.qt||''),ev:q.ev||'',lg:q.lg,why:q.why}})});
if(n!==200)throw new Error('n='+n);
fs.writeFileSync(out,JSON.stringify({id:'de'+num,t:'Đề '+num+' (Đọc)',ro:1,u:U}));
const L='ABCD';let t='PHIẾU GIẢI ĐỀ '+num+' · PHẦN ĐỌC (câu 101–200). Chọn 1 chữ cái cho mỗi câu.\n';
let bo=0;for(const u of U){if(mode==='chon'&&u.p===5&&u.qs[0].ty==='voc'){bo++;continue}t+='\n';if(u.p===6)t+='--- Part 6 · '+(u.kind||'')+' · '+(u.title||'')+'\n'+u.text.replace(/\{(\d)\}/g,(m,i)=>'('+u.qs[i-1].n+')')+'\n';if(u.p===7)t+='--- Part 7 · '+(u.kind||'')+'\n'+u.docs.map(x=>(x.title?'['+x.title+']\n':'')+x.text).join('\n\n')+'\n';
for(const q of u.qs)t+=q.n+'. '+(q.s||q.q||'')+'\n'+q.o.map((x,i)=>'  ('+L[i]+') '+x).join('\n')+'\n'}
fs.writeFileSync(ph,t);if(bo)console.log('phiếu chọn lọc: bỏ',bo,'câu Part 5 từ vựng');
const c={};U.forEach(u=>u.qs.forEach(q=>{const i=q.o.indexOf(q.a);c[L[i]]=(c[L[i]]||0)+1}));console.log('ok',n,c);
