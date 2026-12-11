// node gan-noi.cjs <so-luyen-toeic.html> : nối Từ điển ↔ các đề (người sáng lập 11/12/2026). Chỉ mục ĐÚNG NGAY LẦN ĐẦU (ở bất kỳ đâu) mới được bỏ qua ở phía kia;
// mục từng sai thì mỗi bên phải tự làm lại đúng (lưu riêng: đề st.hv / st.hc / st.hg; Từ điển S.tdv / S.tdc / S.tdr). Dấu 🔗TĐ. Chạy lại được (đã gắn thì bỏ qua).
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🔗TĐ*/')){console.log('đã nối sẵn');process.exit(0)}
const rep=(a,b,all)=>{const n=h.split(a).length-1;if(!n||(!all&&n>1))throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,60));h=all?h.split(a).join(b):h.replace(a,()=>b)};
// —— Từ: Từ điển tự làm lại đúng thì ra khỏi nhóm (S.tdv), không tính sang đề
rep("const djKnown=w=>{const s=tvS(w);return s&&(s.k==='b'||s.v)};","const djKnown=w=>{const s=tvS(w);return s&&(s.k==='b'||s.v)};/*🔗TĐ*/const tdK=w=>djKnown(w)||!!(S.tdv&&S.tdv[w]);");
rep("return G.map(o=>Object.assign(o,{a:o.V.filter(djKnown).length}))","return G.map(o=>Object.assign(o,{a:o.V.filter(tdK).length}))");
rep("Object.assign(x,{a:x.V.filter(djKnown).length})","Object.assign(x,{a:x.V.filter(tdK).length})");
rep("const G=tdNhom(x),a=x.V.filter(djKnown).length","const G=tdNhom(x),a=x.V.filter(tdK).length");
rep("vocRound({V:o.V,vg:S.vg[vk],done:djKnown,","vocRound({V:o.V,vg:S.vg[vk],done:tdK,");
rep("backLab:'‹ Các nhóm',ok:()=>{},","backLab:'‹ Các nhóm',ok:w=>{S.tdv=S.tdv||{};S.tdv[w]=1},");
// —— Cụm: S.cmh = từng sai; cmF = đúng ngay lần đầu; mỗi bên lưu riêng phần làm lại (đề st.hc, Từ điển S.tdc)
rep("cmOk=p=>!!(S.cm&&S.cm[p]);","cmF=p=>!!(S.cm&&S.cm[p])&&!(S.cmh&&S.cmh[p]),cmOk=p=>cmF(p)||!!(S.tdc&&S.tdc[p]);");
rep("const BK=g.back||cmView,BL=g.backLab||'‹ Cụm từ';CMB.f=BK;CMB.l=BL;const left0=g.C.filter(c=>!cmOk(c.p));","const LS=g.ls||(S.tdc=S.tdc||{}),cK=p=>cmF(p)||!!LS[p];const BK=g.back||cmView,BL=g.backLab||'‹ Cụm từ';CMB.f=BK;CMB.l=BL;const left0=g.C.filter(c=>!cK(c.p));");
rep("if(ok)S.cm[c.p]=1;else{wr.push(c);addRev('cm:'+c.p)}});save();","if(ok){S.cm[c.p]=1;LS[c.p]=1}else{S.cmh=S.cmh||{};S.cmh[c.p]=1;wr.push(c);addRev('cm:'+c.p)}});save();");
rep("shell(djBar(esc(g.t),g.C.filter(c=>cmOk(c.p)).length,g.C.length,'cụm')","shell(djBar(esc(g.t),g.C.filter(c=>cK(c.p)).length,g.C.length,'cụm')");
rep("cmLearn({id:'de'+k,","cmLearn({ls:(st.hc=st.hc||{}),id:'de'+k,");
rep("const cmD=cmL.filter(c=>cmOk(c.p)).length;","const cmD=cmL.filter(c=>cmF(c.p)||!!(x.st.hc||{})[c.p]).length;");
rep("cm=!!x.st.cmCu||L.every(c=>cmOk(c.p))","cm=!!x.st.cmCu||L.every(c=>cmF(c.p)||!!(x.st.hc||{})[c.p])");
rep("if(!cmOk(c.p)&&cmIn(c.p,T))","if(!cmF(c.p)&&cmIn(c.p,T))");
// —— Ngữ pháp: S.tdh = luật từng sai; lwF = đúng ngay lần đầu (hoặc 🔁 Ôn đã vững); Từ điển làm lại đúng lưu S.tdr; đề bỏ qua điểm có luật lwF
rep("tdgOk=id=>!!((S.tdg||{})[id])||lwSt(id)==='v';","lwF=id=>(!!((S.tdg||{})[id])&&!((S.tdh||{})[id]))||lwSt(id)==='v',tdgOk=id=>lwF(id)||!!((S.tdr||{})[id]);const djLaws=q=>{const pre=DJ_MAP[q.ty]||[];return q.law&&LT.L.find(l=>l.id===q.law)?[q.law]:LT.L.filter(l=>pre.some(p=>l.id.startsWith(p))).map(l=>l.id)};const djGK=q=>{const L=djLaws(q);return L.length>0&&L.every(lwF)};");
rep("const gL=x.G.filter(q=>!x.st.hg[q.n]);","const gL=x.G.filter(q=>!x.st.hg[q.n]&&!djGK(q));");
rep("gd=G.filter(q=>st.hg[q.n]).length","gd=G.filter(q=>st.hg[q.n]||djGK(q)).length");
rep("logA('luyen',{ty:l.id,ok,nac:3,sec:20});x.st.vgG.s[g.n]=1;if(ok)x.st.hg[g.n]=1;else addRev('lw:'+l.id);","logA('luyen',{ty:l.id,ok,nac:3,sec:20});x.st.vgG.s[g.n]=1;if(ok){x.st.hg[g.n]=1;if(!(S.tdh||{})[l.id]){S.tdg=S.tdg||{};S.tdg[l.id]=1}}else{S.tdh=S.tdh||{};S.tdh[l.id]=1;addRev('lw:'+l.id)}");
rep("if(ok){S.tdg=S.tdg||{};S.tdg[id]=1}else addRev('lw:'+l.id);","if(ok){S.tdg=S.tdg||{};S.tdg[id]=1;S.tdr=S.tdr||{};S.tdr[id]=1}else{S.tdh=S.tdh||{};S.tdh[id]=1;addRev('lw:'+l.id)}");
fs.writeFileSync(F,h);console.log('đã nối Từ điển ↔ đề');
