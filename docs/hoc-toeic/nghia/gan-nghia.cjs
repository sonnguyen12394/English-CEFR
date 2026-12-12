// node gan-nghia.cjs <so-luyen-toeic.html> : thẻ từ hiện nghĩa + ví dụ theo TỪNG loại từ (x.lt) khi từ có ≥ 2 loại (người sáng lập 12/12/2026). Dấu 📗LT.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*📗LT*/')){console.log('đã gắn sẵn');process.exit(0)}
const all=(a,b,n)=>{const k=h.split(a).length-1;if(k!==n)throw new Error('thấy '+k+'/'+n+': '+a.slice(0,60));h=h.split(a).join(b)};
const A="${x.ex?`<p>${esc(x.ex)}</p>`:''}${x.exVi?`<p class=\"note\">${esc(x.exVi)}</p>`:''}";
all(A,"${ltH(x,0)}",3);
all("${x.ex?`<p><i>${esc(x.ex)}</i>${x.exVi?'<br>'+esc(x.exVi):''}</p>`:''}","${ltH(x,1)}",1);
all("function themView(){",`/*📗LT*/function ltH(x,i){const L=x.lt&&x.lt.length>1?x.lt:null;
if(!L)return i?(x.ex?\`<p><i>\${esc(x.ex)}</i>\${x.exVi?'<br>'+esc(x.exVi):''}</p>\`:''):(x.ex?\`<p>\${esc(x.ex)}</p>\`:'')+(x.exVi?\`<p class="note">\${esc(x.exVi)}</p>\`:'');
return L.map(l=>\`<p style="margin:10px 0 2px"><b>\${esc(POSV(l.p)||l.p)}</b> · \${esc(l.vi||'')}</p>\${l.ex?(i?\`<p><i>\${esc(l.ex)}</i>\${l.exVi?'<br>'+esc(l.exVi):''}</p>\`:\`<p>\${esc(l.ex)}</p>\${l.exVi?\`<p class="note">\${esc(l.exVi)}</p>\`:''}\`):''}\`).join('')}
function themView(){`,1);
fs.writeFileSync(F,h);console.log('ok 📗LT');
