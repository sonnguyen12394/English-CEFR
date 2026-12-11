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
if(!h.includes('/*🔄TĐ*/')){
 // Từ điển · Học từ theo nhóm: mỗi nhóm một vòng riêng, lưu S.vg['td<bài>:<nhóm>']
 rep('vocRound({V:o.V,done:djKnown,','/*🔄TĐ*/S.vg=S.vg||{};const vk=\'td\'+b+\':\'+o.g;S.vg[vk]=S.vg[vk]||{n:1,s:{}};vocRound({V:o.V,vg:S.vg[vk],done:djKnown,');
}
if(!h.includes('/*🔄NP*/')){
 // Từ điển · Ngữ pháp theo chặng / cấp: luật sai làm lại ở vòng sau, lưu S.vg['gr:h<chặng>' | 'gr:c<cấp>']
 rep("function tdGr(id){const l=LT.L.find(x=>x.id===id);if(!l)return tdView();","function tdGr(id){const l=LT.L.find(x=>x.id===id);if(!l)return tdView();/*🔄NP*/S.vg=S.vg||{};const vk0='gr:'+(tdX()==='c'?'c'+l.lv:'h'+l.ch),vg0=S.vg[vk0]=S.vg[vk0]||{n:1,s:{}};");
 rep('<div class="card"><p class="mode">🧱 ${esc(l.n)}','<div class="card"><p class="mode">${vgTag(vg0,\'luật\')}🧱 ${esc(l.n)}');
 rep("logA('luyen',{ty:l.id,ok,nac:3,sec:20});if(ok){S.tdg=S.tdg||{};S.tdg[id]=1}","vg0.s[id]=1;logA('luyen',{ty:l.id,ok,nac:3,sec:20});if(ok){S.tdg=S.tdg||{};S.tdg[id]=1}");
 rep("const nx=L.find(x=>!tdgOk(x.id)),nxt=ok?(nx?()=>tdGr(nx.id):()=>tdCh(tdX()==='c'?l.lv:l.ch)):()=>tdGr(id);","const nL=L.filter(x=>!tdgOk(x.id)),nx=nL.length?vgL(vg0,nL,x=>x.id)[0]:null,nxt=nx?()=>tdGr(nx.id):()=>tdCh(tdX()==='c'?l.lv:l.ch);");
 rep("'<p>Làm thêm 1 câu khác của luật này. Luật đã vào lịch 🔁 Ôn.</p>'","'<p>Luật này làm lại ở vòng sau, khi đã đi hết các luật còn lại. Luật đã vào lịch 🔁 Ôn.</p>'");
 rep("${ok?(nx?'Luật tiếp ›':'‹ Về chặng'):'Làm câu khác'}","${nx?'Luật tiếp ›':'‹ Về chặng'}");
}
fs.writeFileSync(F,h);console.log('đã gắn vòng');
