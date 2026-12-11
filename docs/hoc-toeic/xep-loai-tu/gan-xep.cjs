// node gan-xep.cjs <so-luyen-toeic.html> : 🧩 Xếp loại từ · giai đoạn 1 (người sáng lập 11/12/2026).
// 39 dạng vị trí lấy từ POS_MORE (ô "Xem thêm về …"). Câu ở xep.json. Nấc ý 4 (có khuôn, chữ không màu) → ý 3 (chữ tô màu, không khuôn).
// Nắm dạng = đúng 3 câu khác nhau liền (câu 1 nấc ý 4, câu 2–3 nấc ý 3); sai → chuỗi về 0. Lưu S.xlk (chuỗi), S.xlu (câu đã ra trong chuỗi), S.xlv (đã nắm), S.xlc (số lần gặp).
// Cần gắn sau loai-tu (POS_MORE) và kpi-ngay (dkHit). Dấu 🧩XL. Chạy lại thì bỏ qua.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🧩XL*/')){console.log('đã gắn sẵn');process.exit(0)}
for(const m of ['POS_MORE=','/*🎯NGAY*/'])if(!h.includes(m))throw new Error('thiếu '+m);
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("function themView(){",`/*🧩XL*/let XL=null;const XLK=3,XLP={danh:'Danh',dong:'Động',kk:'Khiếm khuyết',tu:'Tiểu từ',tinh:'Tính',trang:'Trạng',gioi:'Giới',lien:'Liên',dai:'Đại',hd:'Hạn định',so:'Số',than:'Thán'};
const xlC=p=>({kk:'dong',tu:'dong',so:'hd',than:'lien'})[p]||p;
async function xlLoad(){if(!XL)XL=await getJ('xep.json');return XL}
const xlIds=()=>Object.keys(POS_MORE).flatMap(p=>(POS_MORE[p].vt||[]).map((_,i)=>p+':'+i)).filter(id=>XL&&XL[id]&&XL[id].length);
const xlVt=id=>{const [p,i]=id.split(':');return POS_MORE[p].vt[+i]};const xlTxt=h=>String(h).replace(/<[^>]+>/g,'');
const xlV=id=>!!(S.xlv||{})[id],xlKn=id=>(S.xlk||{})[id]||0;
const xlLo=t=>t.map(w=>w[0].toLowerCase()).join(' ');
function xlPS(it){const sq=s=>{const u=it.t.map(w=>[w[0].toLowerCase(),w[1]]);return s.split(' ').map(x=>{const j=u.findIndex(z=>z&&z[0]===x);if(j<0)return '?';const p=u[j][1];u[j]=null;return p}).join(' ')};return new Set([it.t.map(w=>w[1]).join(' '),...(it.alt||[]).map(sq)])}
function xlPick(id){const A=XL[id],u=(S.xlu||{})[id]||[];S.xlc=S.xlc||{};let P=A.map((_,i)=>i).filter(i=>!u.includes(i));if(!P.length)P=A.map((_,i)=>i);const c=i=>(S.xlc[id+'#'+i]||0)+Math.random()*.5;return P.sort((a,b)=>c(a)-c(b))[0]}
function xlNext(id){const L=xlIds().filter(x=>!xlV(x)),p=id?id.split(':')[0]:'';return L.find(x=>x.split(':')[0]===p&&x!==id)||L.find(x=>x!==id)||null}
async function xlHome(){await xlLoad();const L=xlIds(),k=L.filter(xlV).length,nx=xlNext();
shell(\`<div class="card"><p class="mode">🧩 XẾP LOẠI TỪ · giai đoạn 1: thuộc vị trí</p><p style="margin:6px 0 0">Đã nắm</p><div class="big">\${k}/\${L.length} dạng</div><div class="hbar"><i style="width:\${L.length?k/L.length*100:0}%"></i></div>
<p class="note">Mỗi dạng: câu 1 có khuôn loại từ, câu 2–3 chỉ có màu. Đúng \${XLK} câu khác nhau liền là nắm dạng.</p>
\${nx?\`<div class="row"><button class="btn" data-xl="\${nx}">▶ Học tiếp: \${esc(POS_TEN[nx.split(':')[0]]||'')} · \${esc(xlTxt(xlVt(nx)[0]).split(':')[0])}</button></div>\`:'<p class="q">✓ Đã nắm hết các dạng.</p>'}
<p class="note">🔒 Giai đoạn 2 (gắn loại từ + cụm cho câu trong đề) mở khi nắm đủ \${L.length}/\${L.length} dạng.</p></div>
\${Object.keys(POS_MORE).filter(p=>L.some(x=>x.startsWith(p+':'))).map(p=>{const D=L.filter(x=>x.startsWith(p+':'));return \`<div class="card"><p class="mode">\${esc(POS_TEN[p]||p)} · \${D.filter(xlV).length}/\${D.length}</p><div class="list">\${D.map(x=>\`<div><button class="btn ghost" data-xl="\${x}" style="flex:1;text-align:left;font-weight:400;min-height:44px;padding:6px 10px">\${xlTxt(xlVt(x)[0])}</button><span class="tag \${xlV(x)?'ok':''}">\${xlV(x)?'✓':xlKn(x)?xlKn(x)+'/'+XLK:'mới'}</span></div>\`).join('')}</div></div>\`}).join('')}\`)}
async function xlRun(id){await xlLoad();if(!XL[id]){const L=xlIds().filter(x=>x.startsWith(id.split(':')[0]+':'));id=L.find(x=>!xlV(x))||L[0];if(!id)return xlHome()}
const ii=xlPick(id),it=XL[id][ii],k=xlKn(id),n4=k===0,N=it.t.length,ok0=new Set([xlLo(it.t),...(it.alt||[])]),PS=xlPS(it),[p]=id.split(':'),vt=xlVt(id);
const tok=it.t.map((w,i)=>({i,w:w[0],p:w[1],c:(i===0&&!w[2]&&w[0]!=='I')?w[0][0].toLowerCase()+w[0].slice(1):w[0]}));
let sh;for(let z=0;z<30;z++){sh=tok.slice().sort(()=>Math.random()-.5);if(!ok0.has(sh.map(x=>x.w.toLowerCase()).join(' ')))break}
const slot=Array(N).fill(null);let done=false;
shell(\`<div class="card"><p class="mode">🧩 \${esc(POS_TEN[p]||p)} · \${xlTxt(vt[0])}</p><p class="mode">Câu \${k+1}/\${XLK} · \${n4?'có khuôn: đặt chữ vào đúng ô loại từ':'chữ đã tô màu theo loại từ: tự xếp thành câu'}</p>
<div class="xls" id="xls"></div><div class="xlb" id="xlb"></div>
<div class="row"><button class="btn ghost" id="xlr">↺ Xếp lại</button><button class="btn" id="xlk" disabled>Kiểm tra</button></div><div id="fb"></div></div>
<div class="row"><button class="btn ghost" id="bk">‹ Danh sách dạng</button></div>\`);
const tile=(x,col)=>\`<span class="xw">\${esc(x.c)}</span>\${col?\`<small>\${XLP[x.p]}</small>\`:''}\`;
function draw(){const s=document.getElementById('xls'),b=document.getElementById('xlb');
s.innerHTML=slot.map((x,j)=>\`<button type="button" class="xslot\${x?' full':''}\${!n4&&x?' pc-'+xlC(x.p):''}" data-s="\${j}" \${done?'disabled':''}>\${n4?\`<small class="pc-\${xlC(it.t[j][1])}">\${XLP[it.t[j][1]]}</small>\`:''}\${x?tile(x,!n4):'<span class="xw">&nbsp;</span>'}</button>\`).join('')+\`<span class="xe">\${it.e}</span>\`;
b.innerHTML=sh.map((x,j)=>slot.includes(x)?'':\`<button type="button" class="xt\${n4?'':' pc-'+xlC(x.p)}" data-t="\${j}" \${done?'disabled':''}>\${tile(x,!n4)}</button>\`).join('');
s.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{slot[+e.dataset.s]=null;draw()});
b.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{const j=slot.indexOf(null);if(j>=0){slot[j]=sh[+e.dataset.t];draw()}});
document.getElementById('xlk').disabled=done||slot.includes(null)}
draw();document.getElementById('xlr').onclick=()=>{slot.fill(null);draw()};document.getElementById('bk').onclick=()=>xlHome();
document.getElementById('xlk').onclick=()=>{if(done)return;done=true;const s=slot.map(x=>x.w.toLowerCase()).join(' '),ps=slot.map(x=>x.p).join(' '),ok=n4?ps===it.t.map(w=>w[1]).join(' '):PS.has(ps),khac=ok&&!ok0.has(s);
S.xlc=S.xlc||{};S.xlc[id+'#'+ii]=(S.xlc[id+'#'+ii]||0)+1;S.xlk=S.xlk||{};S.xlu=S.xlu||{};let kk=0,xong=false;
if(ok){S.xlu[id]=[...(S.xlu[id]||[]),ii];kk=S.xlk[id]=(S.xlk[id]||0)+1;if(kk>=XLK){xong=true;S.xlv=S.xlv||{};S.xlv[id]=dkD(now());S.xlk[id]=0;S.xlu[id]=[]}try{dkHit()}catch(e){}}else{S.xlk[id]=0;S.xlu[id]=[];try{CB=0}catch(e){}}save();
try{sfx(ok?'ok':'no')}catch(e){}draw();
const right=it.t.map((w,j)=>\`<span class="xr pc-\${xlC(w[1])}\${it.tg.includes(j)?' tg':''}"><b>\${esc(w[0])}</b><small>\${XLP[w[1]]}</small></span>\`).join('')+\`<span class="xe">\${it.e}</span>\`;
const nx=xong?xlNext(id):id;
document.getElementById('fb').innerHTML=\`<div class="box \${ok?'ok':'no'}"><p><b>\${ok?'✓ Đúng thứ tự loại từ':'✗ Chưa đúng. Câu đúng:'}</b></p>\${khac?'<p class="note">Chữ cùng loại đổi chỗ vẫn tính đúng. Câu gốc tự nhiên hơn:</p>':''}<div class="xrr">\${right}</div>\${(it.alt||[]).length?\`<p class="note">Cũng đúng: \${it.alt.map(esc).join(' · ')}</p>\`:''}<p><b>Dịch:</b> \${esc(it.vi)}</p><p><b>Dạng:</b> \${xlTxt(vt[0])}<br><span class="note">→ \${esc(vt[1])}</span></p>
\${xong?\`<p>✓ Đúng \${XLK} câu liền: đã nắm dạng này.</p>\`:ok?\`<p>Đúng \${kk}/\${XLK}. Câu sau chỉ có màu, không có khuôn.</p>\`:'<p>Chuỗi về 0. Làm lại từ câu có khuôn.</p>'}</div><div class="row"><button class="btn" id="nx">\${ok&&!xong?'Câu tiếp ›':!ok?'Làm lại dạng này ›':nx?'Dạng tiếp ›':'‹ Danh sách dạng'}</button></div>\`;
document.getElementById('nx').onclick=()=>nx?xlRun(nx):xlHome()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-xl]');if(!b)return;e.preventDefault();try{hush();stopT()}catch(_){}tab='xl';cur=null;xlRun(b.dataset.xl)});
function themView(){`);
rep('<div class="opts">\n<button class="opt" data-th="hoc">','<div class="opts">\n<button class="opt" data-th="xl"><span class="L">🧩</span><span><b>Xếp loại từ</b><small>thuộc 39 vị trí loại từ trong câu</small></span></button>\n<button class="opt" data-th="hoc">');
rep("({td:tdView,","({xl:xlHome,td:tdView,");
rep("TAB_OF=t=>['lt','hoc',","TAB_OF=t=>['xl','lt','hoc',");
rep("→ ${esc(x[1])}</span></li>`).join('')}</ul>","→ ${esc(x[1])}</span></li>`).join('')}</ul><div class=\"row\"><button type=\"button\" class=\"btn ghost\" data-xl=\"${p}:0\">🧩 Luyện xếp vị trí ${esc(POS_TEN[p]||p)}</button></div>");
rep("</style>",`/*🧩XL*/:root{--p-danh:light-dark(#1f5fbf,#86b4ff);--p-dong:light-dark(#b34d00,#ffa45c);--p-tinh:light-dark(#7a3fb5,#cfa8ff);--p-trang:light-dark(#a1366e,#ff92c9);--p-gioi:light-dark(#0e7480,#62d3dc);--p-lien:light-dark(#8a6200,#f2c55c);--p-dai:light-dark(#3f5596,#aebdf0);--p-hd:light-dark(#566660,#a9bdb4)}
.pc-danh{--p:var(--p-danh)}.pc-dong{--p:var(--p-dong)}.pc-tinh{--p:var(--p-tinh)}.pc-trang{--p:var(--p-trang)}.pc-gioi{--p:var(--p-gioi)}.pc-lien{--p:var(--p-lien)}.pc-dai{--p:var(--p-dai)}.pc-hd{--p:var(--p-hd)}
.xls,.xlb,.xrr{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end;margin:10px 0}.xlb{min-height:52px;padding-top:10px;border-top:1px dashed var(--line)}
.xslot,.xt{min-height:48px;min-width:52px;border-radius:10px;font:600 17px/1.2 "Be Vietnam Pro",system-ui,sans-serif;padding:4px 10px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;color:var(--ink)}
.xslot{border:2px dashed var(--line);background:var(--bg)}.xslot.full{border-style:solid}.xt{border:1px solid var(--line);background:var(--bg)}
.xslot>small:first-child{font-size:12px;font-weight:700;color:var(--p,var(--mut))}
.xt[class*=pc-],.xslot.full[class*=pc-],.xr{border-color:var(--p);background:color-mix(in srgb,var(--p) 13%,var(--bg))}
.xt small,.xslot.full small:last-child,.xr small{font-size:12px;font-weight:600;color:var(--p,var(--mut))}
.xr{display:inline-flex;flex-direction:column;align-items:center;border:1px solid;border-radius:8px;padding:2px 7px;font-size:16px}.xr.tg{outline:3px solid var(--p);outline-offset:1px}
.xe{font:600 20px/1 "Be Vietnam Pro",system-ui,sans-serif;padding-bottom:12px}
.xslot:disabled,.xt:disabled{cursor:default}
</style>`);
fs.writeFileSync(F,h);console.log('đã gắn 🧩XL');
