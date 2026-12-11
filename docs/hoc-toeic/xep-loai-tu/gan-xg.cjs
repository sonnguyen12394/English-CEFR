// node gan-xg.cjs <so-luyen-toeic.html> : 🏷️ Xếp loại từ · giai đoạn 2 (người sáng lập 11/12/2026).
// Câu Part 5 trong đề đã điền đáp án (xg.json, chỉ ở Sổ luyện, KHÔNG vào repo). Mỗi câu 2 bài: (1) loại từ từng chữ, 8 nút; (2) vai trò từng cụm, 5 nút.
// Câu không sai chỗ nào → S.xg[id]=ngày, đếm 1 vào thanh 🎯. Mở khi nắm đủ dạng giai đoạn 1. Cần gắn sau gan-xep.cjs (🧩XL). Dấu 🏷️XG.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🏷️XG*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🧩XL*/'))throw new Error('chưa gắn gan-xep');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("function themView(){",`/*🏷️XG*/let XG=null;async function xgLoad(){if(!XG){try{XG=await getJ('xg.json')}catch(e){XG={}}}return XG}
const XGB=[['danh','Danh'],['dong','Động'],['tinh','Tính'],['trang','Trạng'],['gioi','Giới'],['lien','Liên'],['dai','Đại'],['hd','Hạn định']],XGG=p=>({kk:'dong',tu:'dong',so:'hd',than:'trang'})[p]||p;
const XGC=[['cd','Cụm danh'],['cdg','Cụm động'],['cg','Cụm giới'],['ct','Cụm tính/trạng'],['nt','Từ nối']],XGCN=Object.fromEntries(XGC),XGBN=Object.fromEntries(XGB);
const xgOpen=()=>{try{const L=xlIds();return L.length>0&&L.every(xlV)}catch(e){return false}};
const xgDe=()=>{const D={};Object.keys(XG||{}).forEach(id=>{const d=id.split(':')[0];(D[d]=D[d]||[]).push(id)});return D};
function xgHintP(it,i){const P=it.p.map(XGG),p=P[i],pv=P[i-1],nx=P[i+1],w=it.t[i].toLowerCase().replace(/[^a-z']/g,'');
if(it.p[i]==='kk')return 'can / will / must / should… là động từ khiếm khuyết → Động.';if(it.p[i]==='tu')return 'Tiểu từ đi với động từ thành cụm động từ → Động.';if(it.p[i]==='so')return 'Số đếm / số thứ tự đứng trước danh từ → xếp vào Hạn định.';
if(p==='tinh')return nx==='danh'?'Đứng trước danh từ, tả nó → Tính từ.':pv==='dong'?'Sau be / seem / become…, tả chủ ngữ → Tính từ.':'Tả tính chất của danh từ → Tính từ.';
if(p==='trang')return nx==='tinh'?'Đứng trước tính từ, bổ nghĩa cho nó → Trạng từ.':(nx==='dong'||pv==='dong')?'Bổ nghĩa cho động từ → Trạng từ.':'Bổ nghĩa cho động từ / tính từ / cả câu → Trạng từ.';
if(p==='danh'&&/['’]s?$/.test(it.t[i]))return 'Sở hữu cách (\\'s) chỉ "của ai", vẫn là Danh từ.';if(p==='danh')return nx==='danh'?'Danh từ đứng trước danh từ làm định ngữ (sales team) vẫn là Danh từ.':(pv==='hd'||pv==='tinh')?'Sau từ hạn định / tính từ → Danh từ.':pv==='gioi'?'Sau giới từ → Danh từ.':'Gọi tên người / vật / việc → Danh từ.';
if(p==='dong')return w==='to'?'to + động từ nguyên mẫu: tính chung là Động.':it.p[i-1]==='kk'?'Sau can / will / must… → Động từ nguyên mẫu.':'Diễn tả hành động / trạng thái → Động từ.';
if(p==='gioi')return 'Đứng trước cụm danh từ / V-ing, nối nó vào câu → Giới từ.';if(p==='lien')return 'Nối hai vế câu / hai từ cùng loại → Liên từ.';
if(p==='dai')return /^(who|whom|whose|which|that)$/.test(w)?'Thay cho danh từ đứng trước và mở vế câu → Đại từ quan hệ.':'Thay cho danh từ → Đại từ.';
return 'Đứng đầu cụm danh từ, cho biết cái nào / bao nhiêu / của ai → Hạn định.'}
const XGHC={cd:'Lõi là danh từ / đại từ (kèm hạn định, tính từ đứng trước) → Cụm danh.',cdg:'Lõi là động từ (kèm trợ động từ, trạng từ chen giữa) → Cụm động.',cg:'Mở bằng giới từ (+ cụm danh sau nó) → Cụm giới.',ct:'Tính / trạng từ đứng riêng, không nằm trong cụm danh / động → Cụm tính/trạng.',nt:'Liên từ / đại từ quan hệ / từ hỏi mở một vế câu → Từ nối.'};
async function xgList(){await xgLoad();await xlLoad();const D=xgDe(),op=xgOpen();
shell(\`<div class="card"><p class="mode">🏷️ XẾP LOẠI TỪ · giai đoạn 2: câu trong đề</p><p>Mỗi câu Part 5 đã điền đáp án. Bài 1: chọn loại từ cho từng chữ. Bài 2: chọn vai trò cho từng cụm.</p>\${op?'':'<p class="note">🔒 Mở khi nắm đủ dạng ở giai đoạn 1. Bạn vẫn xem được danh sách.</p>'}<div class="list">\${Object.keys(D).sort((a,b)=>a-b).map(d=>{const k=D[d].filter(id=>(S.xg||{})[id]).length;return \`<div><button class="btn ghost" data-xg="\${d}" \${op?'':'disabled'} style="flex:1;text-align:left;font-weight:400;min-height:44px;padding:6px 10px">Đề \${d} · Part 5</button><span class="tag \${k===D[d].length?'ok':''}">\${k}/\${D[d].length}</span></div>\`}).join('')||'<p class="note">Chưa có câu.</p>'}</div><div class="row"><button class="btn ghost" id="xgb">‹ Giai đoạn 1</button></div></div>\`);
document.getElementById('xgb').onclick=()=>xlHome();A.querySelectorAll('[data-xg]').forEach(b=>b.onclick=()=>xgRun(b.dataset.xg))}
async function xgRun(d,last){await xgLoad();const L=(xgDe()[d]||[]).sort((a,b)=>a.split(':')[1]-b.split(':')[1]),U=L.filter(x=>!(S.xg||{})[x]),id=(last&&U.find(x=>+x.split(':')[1]>+last.split(':')[1]))||U[0];if(!id)return xgList();
const it=XG[id],N=it.t.length,ans=Array(N).fill(null),cans=Array(it.c.length).fill(null);let st=1,cur=0,hint='';
function tokHtml(i,show){const a=ans[i],ok=a===XGG(it.p[i]),g=XGG(it.p[i]);const on=show||a!=null;return \`<span class="xgw\${on?' pc-'+g:''}\${st===1&&i===cur?' cur':''}\${a!=null&&!ok?' bad':''}\${it.b.includes(i)?' ans':''}"><b>\${esc(it.t[i])}</b><small>\${on?XGBN[g]:'&nbsp;'}</small></span>\`}
function draw(){const q=st===1?\`<div class="xgs">\${it.t.map((_,i)=>tokHtml(i,false)).join('')}<span class="xe">\${it.e}</span></div>\`:\`<div class="xgs">\${it.c.map(([s,e,l],j)=>\`<span class="xgc\${j===cur&&st===2?' cur':''}\${cans[j]!=null&&cans[j]!==l?' bad':''}">\${it.t.slice(s,e+1).map((_,k)=>tokHtml(s+k,true)).join('')}<em>\${cans[j]!=null||st===3?XGCN[l]:'?'}</em></span>\`).join('')}<span class="xe">\${it.e}</span></div>\`;
const nB=st===1?XGB:XGC;
document.getElementById('xgq').innerHTML=q;document.getElementById('xgm').textContent=st===1?\`Bài 1/2 · chữ \${cur+1}/\${N}: chữ này là loại từ gì?\`:st===2?\`Bài 2/2 · cụm \${cur+1}/\${it.c.length}: cụm này đóng vai trò gì?\`:'Xong câu này';
document.getElementById('xgh').innerHTML=hint;document.getElementById('xgk').innerHTML=st===3?'':nB.map(([k,n])=>\`<button type="button" class="xgbt\${st===1?' pc-'+k:''}" data-k="\${k}">\${n}</button>\`).join('');
document.getElementById('xgk').className='xgk'+(st===2?' c5':'');
document.querySelectorAll('#xgk [data-k]').forEach(b=>b.onclick=()=>pick(b.dataset.k));
const c=document.querySelector('#xgq .cur');if(c)c.scrollIntoView({block:'nearest'})}
function pick(k){if(st===1){const g=XGG(it.p[cur]);ans[cur]=k;if(k===g){try{sfx('ok')}catch(e){}}else{hint=\`<b>✗ "\${esc(it.t[cur])}" là \${XGBN[g]}.</b> \${xgHintP(it,cur)}\`;try{sfx('no')}catch(e){}}cur++;if(cur>=N){st=2;cur=0}}
else if(st===2){const l=it.c[cur][2];cans[cur]=k;if(k===l){try{sfx('ok')}catch(e){}}else{hint=\`<b>✗ [\${esc(it.t.slice(it.c[cur][0],it.c[cur][1]+1).join(' '))}] là \${XGCN[l]}.</b> \${XGHC[l]}\`;try{sfx('no')}catch(e){}}cur++;if(cur>=it.c.length){st=3;fin()}}
draw()}
function fin(){const e1=ans.filter((a,i)=>a!==XGG(it.p[i])).length,e2=cans.filter((a,j)=>a!==it.c[j][2]).length,ok=!e1&&!e2;
if(ok){S.xg=S.xg||{};S.xg[id]=dkD(now());try{dkHit()}catch(e){}}else{try{CB=0}catch(e){}}S.xgn=S.xgn||{};S.xgn[id]=(S.xgn[id]||0)+1;save();
const L2=L.filter(x=>!(S.xg||{})[x]);
hint+=\`<div class="box \${ok?'ok':'no'}"><p><b>\${ok?'✓ Đúng hết cả 2 bài':'Câu này sẽ gặp lại'}</b></p><p>Bài 1: \${N-e1}/\${N} chữ đúng · Bài 2: \${it.c.length-e2}/\${it.c.length} cụm đúng.</p><p class="note">Chữ gạch dưới là đáp án của câu. Đề \${d}: \${L.length-L2.length}/\${L.length} câu xong.</p></div><div class="row"><button class="btn" id="nx">\${L2.length?'Câu tiếp ›':'‹ Danh sách đề'}</button></div>\`;
setTimeout(()=>{const b=document.getElementById('nx');if(b)b.onclick=()=>L2.length?xgRun(d,id):xgList()},0)}
shell(\`<div class="card"><p class="mode">🏷️ Đề \${d} · câu \${id.split(':')[1]}</p><p class="mode" id="xgm"></p><div id="xgq"></div><div class="xgk" id="xgk"></div><div id="xgh" class="xgh" aria-live="polite"></div><div id="fb"></div></div><div class="row"><button class="btn ghost" id="bk">‹ Danh sách đề</button></div>\`);
document.getElementById('bk').onclick=()=>xgList();draw()}
function themView(){`);
rep('<p class="note">🔒 Giai đoạn 2 (gắn loại từ + cụm cho câu trong đề) mở khi nắm đủ ${L.length}/${L.length} dạng.</p></div>','<div class="row"><button class="btn ghost" id="xg2">🏷️ Giai đoạn 2: câu trong đề${k<L.length?` · 🔒 mở khi nắm ${L.length}/${L.length} dạng`:\'\'}</button></div></div>');
rep("async function xlHome(){await xlLoad();","async function xlHome(){await xlLoad();setTimeout(()=>{const b=document.getElementById('xg2');if(b)b.onclick=()=>xgList()},0);");
rep("</style>",`/*🏷️XG*/.xgs{display:flex;flex-wrap:wrap;gap:6px 4px;align-items:flex-end;margin:10px 0;line-height:1.2}
.xgw{display:inline-flex;flex-direction:column;align-items:center;padding:3px 5px;border-radius:8px;border:1px solid transparent;font-size:17px}.xgw small{font-size:11px;font-weight:600;color:var(--p,var(--mut));min-height:13px}
.xgw[class*=pc-]{border-color:var(--p);background:color-mix(in srgb,var(--p) 12%,var(--bg))}.xgw.cur{outline:3px solid var(--band);outline-offset:1px;background:var(--bg)}
.xgw.bad{box-shadow:inset 0 -3px 0 var(--no)}.xgw.ans b{text-decoration:underline;text-underline-offset:3px}
.xgc{display:inline-flex;flex-wrap:wrap;gap:3px;align-items:flex-end;padding:4px 4px 2px;border:2px solid var(--line);border-radius:10px;position:relative;margin-bottom:14px}.xgc em{position:absolute;left:6px;bottom:-15px;font:700 11px/1 "Be Vietnam Pro",system-ui,sans-serif;font-style:normal;color:var(--mut);background:var(--card);padding:0 3px}
.xgc.cur{border-color:var(--band);box-shadow:0 0 0 2px var(--band)}.xgc.bad{border-color:var(--no)}
.xgk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px;position:sticky;bottom:0;z-index:2;background:var(--card);padding:8px 0 calc(8px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 12px -8px rgba(0,0,0,.18)}.xgk:empty{display:none}.xgk.c5{grid-template-columns:repeat(3,1fr)}
.xgbt{min-height:48px;border-radius:10px;border:1px solid var(--p,var(--line));background:color-mix(in srgb,var(--p,var(--line)) 12%,var(--bg));color:var(--ink);font:600 15px/1.15 "Be Vietnam Pro",system-ui,sans-serif;padding:4px;cursor:pointer}
body:has(#xgk) #dog{display:none}
.xgh{margin-top:10px;font-size:15px;line-height:1.4;min-height:1.4em}
</style>`);
fs.writeFileSync(F,h);console.log('đã gắn 🏷️XG');
