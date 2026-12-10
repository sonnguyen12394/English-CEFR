// node gan-vong.cjs <so-luyen-toeic.html> : gắn cơ chế làm theo vòng cho Học từ + Ngữ pháp của đề (Cụm sửa thẳng trong cum/khoi-cum.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🔄 VÒNG JS \*\/[\s\S]*?\/\* hết 🔄 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,50));h=h.replace(a,()=>b)};
rep('revQBu();(async()=>{','/* 🔄 VÒNG JS */'+fs.readFileSync(D+'/vong.js','utf8')+'/* hết 🔄 */\nrevQBu();(async()=>{');
if(!h.includes('/*🔄*/')){
 // Học từ (vocRound dùng chung với Từ điển: chỉ áp khi có o.vg)
 rep('const left=o.V.filter(w=>!o.done(w));if(!left.length)return o.back();','let left=o.V.filter(w=>!o.done(w));if(!left.length)return o.back();/*🔄*/if(o.vg)left=vgL(o.vg,left,w=>w);');
 rep("pick.forEach((p,i)=>{const ok=!bad.has(i);logA('luyen',{ty:'tv'","pick.forEach((p,i)=>{const ok=!bad.has(i);if(o.vg)o.vg.s[p.w]=1;logA('luyen',{ty:'tv'");
 rep('Từ nối nhầm sẽ quay lại ở lượt sau','Từ nối nhầm sẽ làm lại ở vòng sau, khi đã đi hết các từ còn lại');
 rep('<p class="mode">🔗 Chạm 1 từ → chạm loại từ → chạm nghĩa</p>','<p class="mode">${o.vg?vgTag(o.vg,\'từ\'):\'\'}🔗 Chạm 1 từ → chạm loại từ → chạm nghĩa</p>');
 rep('vocRound({V:x.V,done:w=>x.st.hv[w]||djKnown(w),','x.st.vgT=x.st.vgT||{n:1,s:{}};vocRound({V:x.V,vg:x.st.vgT,done:w=>x.st.hv[w]||djKnown(w),');
 // Ngữ pháp
 rep('const g=x.G.find(q=>!x.st.hg[q.n]);if(!g)return deView();','const gL=x.G.filter(q=>!x.st.hg[q.n]);if(!gL.length)return deView();x.st.vgG=x.st.vgG||{n:1,s:{}};const g=vgL(x.st.vgG,gL,q=>q.n)[0];');
 rep("if(ok)x.st.hg[g.n]=1;else addRev('lw:'+l.id);save();","x.st.vgG.s[g.n]=1;if(ok)x.st.hg[g.n]=1;else addRev('lw:'+l.id);save();");
 rep("'<p>Làm thêm 1 câu khác của luật này.</p>'","'<p>Điểm này làm lại ở vòng sau, khi đã đi hết các điểm còn lại.</p>'");
 rep('<p class="mode">📝 Đề ${k} · Học ngữ pháp của đề · ','<p class="mode">${vgTag(x.st.vgG,\'điểm\')}📝 Đề ${k} · Học ngữ pháp của đề · ');
}
fs.writeFileSync(F,h);console.log('đã gắn vòng');
