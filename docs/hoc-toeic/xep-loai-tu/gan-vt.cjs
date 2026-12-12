// node gan-vt.cjs <so-luyen-toeic.html> : 🧩 Loại từ trong 📖 Từ điển, thay giai đoạn 1 cũ (xếp cả câu). Người sáng lập 12/12/2026:
// "bỏ vào từ điển chức năng này … chọn mục trạng từ thì sẽ có các chỗ đứng khác nhau và mỗi chỗ đứng ý nghĩa ra sao".
// Từ điển có thêm mục "Loại từ" (13 loại). Chọn 1 loại → xem các chỗ đứng (mẫu + ý nghĩa) → luyện CHỈ loại đó, mỗi câu 2 bài:
// bài 1 chạm khe đặt từ đích; bài 2 chọn từ đích đang ở chỗ đứng nào. Đúng cả 2 bài, 3 câu khác nhau liền của một chỗ đứng = nắm (S.vtv).
// Dữ liệu vt.json (khuôn KHUON-VT.md) + xep.json. Nắm đủ chỗ đứng → mở giai đoạn 2 như cũ. Cần gắn sau gan-xg-de.cjs. Dấu 🧩VT.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🧩VT*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🏷️XGDE*/'))throw new Error('chưa gắn gan-xg-de');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("function themView(){",`/*🧩VT*/let VT=null;async function vtLoad(){await xlLoad();if(!VT){try{VT=await getJ('vt.json')}catch(e){VT=[]}}return VT}
let VTCUR=null;const VTK=3,VTP=['noun','verb','adjective','adverb','preposition','conjunction','pronoun','determiner','modal verb','phrasal verb','number','exclamation','phrase'];
const vtV=id=>!!(S.vtv||{})[id],vtM=id=>(VT||[]).filter(m=>m.id===id&&!m.bo&&XL[id]&&XL[id][m.i]);
const vtAll=p=>((POS_MORE[p]||{}).vt||[]).map((_,i)=>p+':'+i),vtD=p=>vtAll(p).filter(id=>vtM(id).length);
const vtPat=id=>{const [p,i]=id.split(':'),v=POS_MORE[p].vt[+i],a=v[0].split(' : ');return{pat:a[0].replace(/<[^>]+>/g,''),ex:a[1]||'',y:VTY[id]||v[1].split(' Dịch:')[0]}};const VTY={'adverb:0':'Nói hành động diễn ra thế nào, bao lâu một lần (cách thức, tần suất).'};
const vtTen=p=>{const t=POS_TEN[p]||p;return t[0].toUpperCase()+t.slice(1)};
const vtIds=()=>VTP.flatMap(vtD);
async function vtView(){shell('<div class="card"><p>Đang tải…</p></div>');await vtLoad();const L=vtIds(),k=L.filter(vtV).length;
shell(\`<div class="card"><p class="mode">📖 HỌC TỪ ĐIỂN · từ và luật dùng cho mọi đề</p>\${tdSeg()}<p style="margin:6px 0 0">Chỗ đứng của loại từ · đã nắm</p><div class="big">\${k}/\${L.length}</div><div class="hbar"><i style="width:\${L.length?k/L.length*100:0}%"></i></div>
<p class="note">Chọn một loại từ: xem nó đứng được ở đâu trong câu, mỗi chỗ mang ý nghĩa gì, rồi luyện riêng loại đó.</p>
<div class="list">\${VTP.filter(p=>vtD(p).length).map(p=>{const D=vtD(p),n=D.filter(vtV).length;return \`<div><button class="btn ghost" data-vtp="\${esc(p)}" style="flex:1;text-align:left;font-weight:600;min-height:48px;padding:6px 12px"><span class="vtw pc-\${xlC(VTC[p]||'danh')}" style="margin-right:8px">\${esc(vtTen(p))}</span>\${D.length} chỗ đứng</button><span class="tag \${n===D.length?'ok':''}">\${n}/\${D.length}</span></div>\`}).join('')}</div>
<div class="row"><button class="btn ghost" id="xg2">🏷️ Giai đoạn 2: câu trong đề\${k<L.length?\` · 🔒 mở khi nắm \${L.length}/\${L.length} chỗ đứng\`:''}</button></div></div>\`);
tdSegBind();document.getElementById('xg2').onclick=()=>xgList()}
const VTC={noun:'danh',verb:'dong',adjective:'tinh',adverb:'trang',preposition:'gioi',conjunction:'lien',pronoun:'dai',determiner:'hd','modal verb':'dong','phrasal verb':'dong',number:'hd',exclamation:'lien',phrase:'gioi'};
async function vtPos(p){await vtLoad();const A0=vtAll(p),D=vtD(p),n=D.filter(vtV).length;
shell(\`<div class="card"><p class="mode">🧩 \${esc(vtTen(p).toUpperCase())} · \${A0.length} chỗ đứng</p><p>Mỗi chỗ đứng cho biết từ đó làm gì trong câu. Nắm một chỗ đứng = đúng cả 2 bài ở \${VTK} câu khác nhau liền.</p>
<div class="vtl">\${A0.map((id,i)=>{const v=vtPat(id),ok=vtV(id),c=(S.vtk||{})[id]||0;return \`<div class="vti\${ok?' ok':''}"><p class="vtn">\${ok?'✓':i+1}</p><div><p><b>\${esc(v.pat)}</b></p>\${v.ex?\`<p class="vte">\${v.ex}</p>\`:''}<p>\${esc(v.y)}</p>\${D.includes(id)?\`<p class="note">\${ok?'Đã nắm':c?\`Đang đúng \${c}/\${VTK} câu liền\`:'Chưa luyện'}</p>\`:''}</div></div>\`}).join('')}</div>
<div class="row"><button class="btn" id="vtgo">\${n===D.length?'🔁 Luyện lại '+esc(POS_TEN[p]||p):'▶ Luyện '+esc(POS_TEN[p]||p)+(n?' · còn '+(D.length-n)+' chỗ':'')}</button></div></div>
<div class="row"><button class="btn ghost" id="bk">‹ Loại từ</button></div>\`);
document.getElementById('vtgo').onclick=()=>vtRun(p);document.getElementById('bk').onclick=()=>vtView()}
function vtRun(p){const D=vtD(p),U=D.filter(id=>!vtV(id)),pool=U.length?U:D;S.vtr=S.vtr||{};const r=S.vtr[p]=((S.vtr[p]||0)+1)%pool.length,id=pool[r];
S.vtu=S.vtu||{};const used=S.vtu[id]||[],M=vtM(id),fr=M.filter(m=>!used.includes(m.i+':'+m.w[0])),m=(fr.length?fr:M)[Math.floor(Math.random()*(fr.length?fr:M).length)];
VTCUR=m;const s=XL[id][m.i],[a,b]=m.w,T=s.t.map(x=>x[0]),tw=T.slice(a,b+1).join(' '),R=T.filter((_,j)=>j<a||j>b),prop=j=>s.t[j][2]||/^I$/.test(T[j]);
const lead=a===0,chip=lead&&!prop(0)?tw[0].toLowerCase()+tw.slice(1):tw,R0=R.map((x,j)=>j===0&&lead&&!prop(b+1)?x[0].toUpperCase()+x.slice(1):x);
const cls='pc-'+xlC(s.t[a][1]),A0=vtAll(p),two=A0.length>1;let ok1=null,ok2=two?null:true,k1=null;
const cap=x=>x[0].toUpperCase()+x.slice(1),low=x=>x[0].toLowerCase()+x.slice(1);
const sent=k=>{const z=R.map((x,j)=>j===0?(k===0?(lead||prop(0)?x:low(x)):(lead?cap(x):x)):x);const w=k===0?(lead?tw:cap(tw)):chip;z.splice(k,0,'\\u0001');return z.map(x=>x==='\\u0001'?\`<span class="vtw \${cls}">\${esc(w)}</span>\`:esc(x)).join(' ')+esc(s.e)};
const orig=()=>T.map((x,j)=>j===a?\`<span class="vtw \${cls}">\${esc(tw)}</span>\`:j>a&&j<=b?'':esc(x)).filter(Boolean).join(' ')+esc(s.e);
const head=()=>{const c=(S.vtk||{})[id]||0;return \`<p class="mode">🧩 \${esc(vtTen(p))} · \${D.filter(vtV).length}/\${D.length} chỗ đứng đã nắm · chuỗi \${c}/\${VTK}</p>\`};
function b1(){shell(\`<div class="card">\${head()}<p class="mode" id="vtm">Bài 1\${two?'/2':''} · Đặt <span class="vtw \${cls}">\${esc(chip)}</span> vào đâu? Chạm khe ＋</p>
<p class="vts">\${R0.map((x,j)=>\`<button type="button" class="vtk" data-k="\${j}" aria-label="Đặt trước chữ \${esc(x)}">＋</button><span>\${esc(x)}</span>\`).join('')}<button type="button" class="vtk" data-k="\${R.length}" aria-label="Đặt ở cuối câu">＋</button>\${esc(s.e)}</p><div id="fb"></div></div>
<div class="row"><button class="btn ghost" id="bk">‹ \${esc(vtTen(p))}</button></div>\`);
document.getElementById('bk').onclick=()=>vtPos(p);A.querySelectorAll('.vtk').forEach(x=>x.onclick=()=>pick1(+x.dataset.k))}
function pick1(k){if(ok1!=null)return;k1=k;ok1=m.s.includes(k);A.querySelectorAll('.vtk').forEach(x=>{x.disabled=true;const j=+x.dataset.k;if(j===k)x.classList.add(ok1?'ok':'no');else if(!ok1&&j===a)x.classList.add('ok')});try{sfx(ok1?'ok':'no')}catch(e){}
const oth=m.s.filter(j=>j!==a&&j!==k);document.getElementById('fb').innerHTML=\`<div class="box \${ok1?'ok':'no'}"><p><b>\${ok1?'✓ Đúng chỗ':'✗ Chưa đúng chỗ'}</b></p>\${ok1&&k===a?'':\`<p>Câu gốc: \${orig()}</p>\`}\${oth.length?\`<p class="note">Cũng đúng: \${oth.map(sent).join(' · ')}</p>\`:''}<p><b>Dịch:</b> \${esc(s.vi)}</p></div><div class="row"><button class="btn" id="nx">\${two?'Bài 2 ›':'Xong câu ›'}</button></div>\`;
document.getElementById('nx').onclick=()=>two?b2():fin()}
function b2(){shell(\`<div class="card">\${head()}<p class="mode" id="vtm">Bài 2/2 · <span class="vtw \${cls}">\${esc(tw)}</span> trong câu này đứng ở chỗ nào?</p><p class="vts">\${orig()}</p>
<div class="vtos">\${A0.map((x,j)=>{const v=vtPat(x);return \`<button type="button" class="vto" data-o="\${esc(x)}"><b>\${esc(v.pat)}</b><small>\${esc(v.y)}</small></button>\`}).join('')}</div><div id="fb"></div></div>
<div class="row"><button class="btn ghost" id="bk">‹ \${esc(vtTen(p))}</button></div>\`);
document.getElementById('bk').onclick=()=>vtPos(p);A.querySelectorAll('.vto').forEach(x=>x.onclick=()=>pick2(x.dataset.o))}
function pick2(o){if(ok2!=null)return;ok2=m.d.includes(o);A.querySelectorAll('.vto').forEach(x=>{x.disabled=true;if(m.d.includes(x.dataset.o))x.classList.add('ok');else if(x.dataset.o===o)x.classList.add('no')});try{sfx(ok2?'ok':'no')}catch(e){}
const v=vtPat(id);document.getElementById('fb').innerHTML=\`<div class="box \${ok2?'ok':'no'}"><p><b>\${ok2?'✓ Đúng':'✗ Chỗ đứng đúng: '+esc(v.pat)}</b></p><p><b>Ý nghĩa:</b> \${esc(v.y)}</p>\${m.d.length>1?\`<p class="note">Câu này khớp cả: \${m.d.map(x=>esc(vtPat(x).pat)).join(' · ')}</p>\`:''}</div><div class="row"><button class="btn" id="nx">Xong câu ›</button></div>\`;document.getElementById('nx').onclick=fin}
function fin(){const ok=ok1&&ok2;S.vtk=S.vtk||{};let xong=false;
if(ok){S.vtu[id]=[...used,m.i+':'+m.w[0]];const c=S.vtk[id]=(S.vtk[id]||0)+1;if(c>=VTK&&!vtV(id)){xong=true;S.vtv=S.vtv||{};S.vtv[id]=dkD(now());S.vtk[id]=0;S.vtu[id]=[]}else if(c>=VTK){S.vtk[id]=0;S.vtu[id]=[]}try{dkHit()}catch(e){}}else{S.vtk[id]=0;S.vtu[id]=[];try{CB=0}catch(e){}}
try{logA('luyen',{ty:'vt:'+id,ok,nac:3,sec:20})}catch(e){}save();const all=D.every(vtV);
shell(\`<div class="card">\${head()}<div class="box \${ok?'ok':'no'}"><p><b>\${ok?'✓ Đúng cả câu':'Chuỗi về 0'}</b></p><p>Bài 1: \${ok1?'✓':'✗'}\${two?' · Bài 2: '+(ok2?'✓':'✗'):''}</p>\${xong?\`<p>🎉 Đã nắm chỗ đứng: <b>\${esc(vtPat(id).pat)}</b></p>\`:''}\${!ok?\`<p class="note">Chỗ đứng "\${esc(vtPat(id).pat)}" cần đúng \${VTK} câu liền.</p>\`:''}</div><div id="fb"></div>
<div class="row"><button class="btn" id="nx">\${xong&&all?'✓ Xong '+esc(POS_TEN[p]||p)+' · xem lại':'Câu tiếp ›'}</button></div></div><div class="row"><button class="btn ghost" id="bk">‹ \${esc(vtTen(p))}</button></div>\`);
document.getElementById('nx').onclick=()=>xong&&all?vtPos(p):vtRun(p);document.getElementById('bk').onclick=()=>vtPos(p)}
b1()}
document.addEventListener('click',e=>{const x=e.target.closest('[data-vtp]');if(!x)return;e.preventDefault();try{hush();stopT()}catch(_){}tab='td';cur=null;TD.m='lt';vtPos(x.dataset.vtp)});
function themView(){`);
// Từ điển: thêm mục Loại từ
rep("const tdSeg=()=>`<div class=\"row\" style=\"gap:8px;margin:0 0 10px\">${[['tv','Từ vựng'],['cm','Cụm từ'],['np','Ngữ pháp']]","const tdSeg=()=>`<div style=\"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 10px\">${[['tv','Từ vựng'],['cm','Cụm từ'],['np','Ngữ pháp'],['lt','Loại từ']]");
rep("async function tdView(){if(TD.m==='cm')return cmView();","async function tdView(){if(TD.m==='cm')return cmView();if(TD.m==='lt')return vtView();");
// Bỏ giai đoạn 1 cũ: lối vào cũ dẫn về Từ điển › Loại từ
rep('<button class="opt" data-th="xl"><span class="L">🧩</span><span><b>Xếp loại từ</b><small>thuộc 39 vị trí loại từ trong câu</small></span></button>\n','');
rep("async function xlHome(){","async function xlHome(){tab='td';cur=null;TD.m='lt';return vtView();");
rep('data-xl="${p}:0">🧩 Luyện xếp vị trí ${esc(POS_TEN[p]||p)}','data-vtp="${p}">🧩 Chỗ đứng của ${esc(POS_TEN[p]||p)} · luyện');
rep("const xgOpen=()=>{try{const L=xlIds();return L.length>0&&L.every(xlV)}","const xgOpen=()=>{try{const L=vtIds();return L.length>0&&L.every(vtV)}");
rep("async function xgList(){XGBK=null;await xgLoad();","async function xgList(){XGBK=null;await xgLoad();await vtLoad();");
rep("()=>Object.keys(S.xlv||{}).length,n=>`Nắm ${n} dạng vị trí loại từ`","()=>Object.keys(S.vtv||{}).length,n=>`Nắm ${n} chỗ đứng loại từ`");
rep("</style>",`/*🧩VT*/.vtw{display:inline-block;padding:1px 8px;border-radius:8px;border:2px solid var(--p,var(--line));background:color-mix(in srgb,var(--p,var(--line)) 14%,var(--bg));color:var(--ink);font-weight:700}
.vts{font-size:20px;line-height:2.4;margin:10px 0}.vts .vtw{line-height:1.3}body:has(.vts) #dog{display:none}.vtk{display:inline-flex;align-items:center;justify-content:center;width:34px;height:44px;vertical-align:middle;margin:0 3px;border:2px dashed var(--line);border-radius:10px;background:transparent;color:var(--ink);font-size:18px;cursor:pointer;padding:0}
.vtk.ok{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 22%,var(--bg))}.vtk.no{border:2px solid var(--no);background:color-mix(in srgb,var(--no) 22%,var(--bg))}.vtk:disabled:not(.ok):not(.no){opacity:.45}
.vtos{display:grid;gap:8px}.vto{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-height:48px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 17px/1.3 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer}.vto small{font-weight:400;font-size:15px;opacity:.85}
.vto.ok{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 16%,var(--card))}.vto.no{border:2px solid var(--no);background:color-mix(in srgb,var(--no) 16%,var(--card))}
.vtl{display:grid;gap:10px;margin:10px 0}.vti{display:grid;grid-template-columns:32px 1fr;gap:8px;padding:10px;border:1px solid var(--line);border-radius:12px}.vti p{margin:2px 0}.vti.ok{border-color:var(--ok)}.vtn{font-weight:700;font-size:18px;text-align:center}.vte{font-style:italic}
</style>`);
fs.writeFileSync(F,h);console.log('ok 🧩VT');
