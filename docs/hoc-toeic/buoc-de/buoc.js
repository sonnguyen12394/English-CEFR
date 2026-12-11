/* Thanh 4 bước của đề (người sáng lập 10/12/2026): khi đang làm một bước của Chinh phục đề, đầu màn hiện ① Từ ② Cụm ③ Ngữ pháp ④ Luyện ⑤ Thi, đang ở bước nào; bước Luyện / Thi thêm số câu từng Part. */
const DJC={};
djLoad=(o=>async k=>{const x=await o(k);let cm=1;try{if(COL){const L=cmDeL(k);cm=!!x.st.cmCu||L.every(c=>cmOk(c.p))}}catch(e){}DJC[k]={v:x.vd===x.V.length,c:cm,g:x.gd===x.G.length,l:x.luXong,p:!!x.st.pass};return x})(djLoad);
const DBN=['Từ','Cụm','Ngữ pháp','Luyện','Thi'],DPR=[[5,101,130],[6,131,146],[7,147,200]];
function dBuoc(k,cur){const c=DJC[k]||{v:1,c:1,g:1,l:1,p:0},dn=[c.v,c.c,c.g,c.l,c.p];
return `<ol class="dbuoc" aria-label="Các bước của Đề ${k}">${DBN.map((t,i)=>{const s=i===cur?'dang':dn[i]?'xong':i<cur?'xong':'sau';return `<li class="${s}"${i===cur?' aria-current="step"':''}><b aria-hidden="true">${s==='xong'?'✓':i+1}</b>${t}<span class="sr">${s==='xong'?' (xong)':s==='dang'?' (đang làm)':''}</span></li>`}).join('')}</ol>`}
function dPart(has,curP){return `<div class="dpart">${DPR.map(([p,a,b])=>{let n=0;for(let i=a;i<=b;i++)if(has(i))n++;return `<span class="${p===curP?'dang':''}">P${p} ${n}/${b-a+1}${n===b-a+1?' ✓':''}</span>`}).join('')}</div>`}
shell=(o=>inner=>{const m=typeof inner==='string'&&inner.startsWith('<div class="pbar"><div class="wrap">')&&inner.slice(0,400).match(/>Đề (\d+) · (Học từ|Cụm từ|Học ngữ pháp|Luyện) · /);
if(m&&DJ.includes(+m[1])){const k=+m[1],cur={'Học từ':0,'Cụm từ':1,'Học ngữ pháp':2,'Luyện':3}[m[2]];let h=inner.replace('<div class="pbar"><div class="wrap">','<div class="pbar"><div class="wrap">'+dBuoc(k,cur));
if(cur===3){const lu=djS(k).lu||{},curP=(DPR.find(([p,a,b])=>{for(let i=a;i<=b;i++)if(!lu[i])return 1;return 0})||[])[0];h=h.replace('</i></div></div></div>','</i></div>'+dPart(i=>lu[i],curP)+'</div></div>')}inner=h}
return o(inner)})(shell);
rBar=(o=>()=>{let h=o();const r=S.run;if(!r||!DJ.includes(r.de)||r.phase!=='R')return h;let curP;try{curP=RU()[r.ui||0].p}catch(e){}
return h.replace('<div class="wrap" style="flex-wrap:wrap">','<div class="wrap" style="flex-wrap:wrap">'+dBuoc(r.de,4)).replace(/(<div class="hbar"[^>]*><i id="tbar"[^>]*><\/i><\/div>)/,'$1'+dPart(i=>r.ans[i]!=null,curP).replace('class="dpart"','class="dpart" style="flex-basis:100%"'))})(rBar);
