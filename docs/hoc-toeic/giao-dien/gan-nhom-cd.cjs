// node gan-nhom-cd.cjs <trang> : 🧩NC nhóm 100 từ = Học từ → ✍️ Cách dùng (người sáng lập 16/12/2026: "học xong 100 từ sẽ học tiếp cách dùng
// xong mới tiếp tục 100 từ kế"; "lấy chức năng cách dùng đã có mà tiếp nối"). Dùng lại xcRun (xếp chữ, lượt 3 từ). Nhóm xong = mọi từ đã học + đã nắm
// cách dùng (từ không có câu cách dùng tính là xong). Nhóm sau khoá tới khi nhóm trước xong. Từ màn nhóm vào Cách dùng thì "Luyện 3 từ nữa" đi tiếp
// trong nhóm, nút quay lại về màn nhóm.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');if(s.includes('/*🧩NC*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-nc',s);function one(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy đúng 1 chỗ ('+n+'): '+a.slice(0,80));s=s.replace(a,()=>b)}
function all(a,b,n0){const n=s.split(a).length-1;if(n!==n0)throw new Error('cần '+n0+' chỗ, thấy '+n+': '+a.slice(0,60));s=s.split(a).join(b)}
const i=s.indexOf('function tdNhomView(b){'),j=s.indexOf('function tdVoc(b,g=0){');if(i<0||j<i)throw new Error('không thấy tdNhomView');
s=s.slice(0,i)+`/*🧩NC*/let XC_NHOM=null;const xcOk=w=>xcV(w)||!xcSents(w).length;
function xcVe(){XC_NHOM?tdNhomView(XC_NHOM.b):xcView()}
function tdNhomXc(b,g){const x=tdBai().find(y=>y.b===b);const o=x&&tdNhom(x)[g];if(!o)return tdView();const L=o.V.filter(w=>!xcOk(w));if(!L.length)return tdNhomView(b);XC_NHOM={b,g};xcRun(L.slice(0,3))}
async function tdNhomView(b){XC_NHOM=null;await cdLoad();const x=tdBai().find(y=>y.b===b);if(!x)return tdView();
 const G=tdNhom(x).map(o=>Object.assign(o,{c:o.V.filter(xcOk).length})),xong=o=>o.a>=o.V.length&&o.c>=o.V.length,a=x.V.filter(tdK).length,d=G.filter(xong).length,nx=G.find(o=>!xong(o));
 const hocTu=nx&&nx.a<nx.V.length,lab=nx?(hocTu?'▶ Học nhóm '+(nx.g+1)+' · còn '+(nx.V.length-nx.a)+' từ':'✍️ Cách dùng nhóm '+(nx.g+1)+' · còn '+(nx.V.length-nx.c)+' từ'):'';
 const row=o=>{const n=o.V.length,ok=xong(o),khoa=nx&&o.g>nx.g&&!ok,buoc=o.a<n?'Học từ':'Cách dùng',p=(o.a+o.c)/(2*n)*100;
  return '<div><span style="flex:1"><b>'+(ok?'✓ ':khoa?'🔒 ':'')+'Nhóm '+(o.g+1)+' · từ '+(o.i+1)+'–'+(o.i+n)+'</b><br><span class="note">'+esc(o.V.slice(0,4).join(', '))+'…</span>'+
  '<span style="display:block;font-size:15px;font-weight:600;margin-top:4px">Từ '+o.a+'/'+n+' · Cách dùng '+o.c+'/'+n+'</span>'+
  '<span class="hbar" style="display:block;margin:4px 0 0"><i style="width:'+p+'%"></i></span></span>'+
  '<button class="btn ghost" data-tdn="'+o.g+'" style="flex:0 0 auto"'+(khoa?' aria-disabled="true"':'')+'>'+(ok?'Xem lại':khoa?'🔒 Khoá':buoc)+'</button></div>'};
 shell(djBar(x.t,a,x.V.length,'từ')+'<div class="card"><p class="mode">📚 '+esc(x.t)+' · ✓ '+d+'/'+G.length+' nhóm xong</p>'+(nx?'<div class="row"><button class="btn" id="nx1">'+esc(lab)+'</button></div>':'<p class="q">✓ Đã thuộc hết bài này, cả cách dùng.</p>')+
  '<div class="list">'+G.map(row).join('')+'</div><p class="note" id="nc-g">Mỗi nhóm 2 bước: học 100 từ → ✍️ xếp câu cách dùng của 100 từ đó. Xong cả hai bước (✓) mới mở nhóm kế.</p></div><div class="row"><button class="btn ghost" id="bk">‹ Học từ</button></div>');
 document.getElementById('bk').onclick=tdView;const n1=document.getElementById('nx1');if(n1)n1.onclick=()=>hocTu?tdVoc(b,nx.g):tdNhomXc(b,nx.g);
 A.querySelectorAll('[data-tdn]').forEach(bt=>bt.onclick=()=>{const o=G[+bt.dataset.tdn];if(xong(o))return tdXem({t:x.t+' · nhóm '+(o.g+1),V:o.V},()=>tdNhomView(b));
  if(nx&&o.g>nx.g){const e=document.getElementById('nc-g');if(e){e.textContent='🔒 Nhóm '+(o.g+1)+' mở khi xong nhóm '+(nx.g+1)+' (học từ + ✍️ cách dùng).';e.style.color='var(--gs)'}return}
  o.a<o.V.length?tdVoc(b,o.g):tdNhomXc(b,o.g)})}
`+s.slice(j);
one("async function xcView(){","async function xcView(){XC_NHOM=null;");
all("document.getElementById('bk').onclick=()=>xcView();","document.getElementById('bk').onclick=()=>xcVe();",2);
all('<button class="btn ghost" id="bk">‹ Cách dùng</button>',"<button class=\"btn ghost\" id=\"bk\">${XC_NHOM?'‹ Nhóm từ':'‹ Cách dùng'}</button>",2);
one('<button class="btn" id="xcmore">▶ Luyện 3 từ nữa</button>',"<button class=\"btn\" id=\"xcmore\">${XC_NHOM?(()=>{const x=tdBai().find(y=>y.b===XC_NHOM.b),o=x&&tdNhom(x)[XC_NHOM.g],k=o?o.V.filter(w=>!xcOk(w)).length:0;return k?'▶ Cách dùng 3 từ nữa · còn '+k+' từ':'✓ Xong nhóm · về danh sách nhóm'})():'▶ Luyện 3 từ nữa'}</button>");
one("document.getElementById('xcmore').onclick=async()=>{","document.getElementById('xcmore').onclick=async()=>{if(XC_NHOM)return tdNhomXc(XC_NHOM.b,XC_NHOM.g);");
fs.writeFileSync(f,s);console.log('đã gắn 🧩NC');
