// 🔤XT: Từ điển xếp A–Z (mặc định) / Hay gặp / Cấp CEFR, thanh chữ cái, lọc tình trạng học.
// Chạy sau gan-ten-tab.cjs. node gan-xep-tu.cjs <tệp html>
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(s.includes('/*🔤XT*/')){console.log('đã có 🔤XT');process.exit(0)}
const all=(a,b,n)=>{const c=s.split(a).length-1;if(c!==n)throw new Error('cần '+n+' lần, thấy '+c+': '+a.slice(0,60));s=s.split(a).join(b)};
// 1) sắp xếp + lọc
all("let ws=TVD.W.filter(x=>x.vi);if(TD.de)ws=ws.filter(x=>ix[TD.de].c[x.w]).sort((a,b)=>ix[TD.de].c[b.w]-ix[TD.de].c[a.w]);",
"let ws=TVD.W.filter(x=>x.vi);/*🔤XT*/const xx=S.tdX||'az',xst=S.tdSt||'';ws=xtSap(ws,xx);if(xst)ws=ws.filter(x=>xtTt(x.w)===xst);if(xx==='az'&&TD.ch&&!TD.q.trim())ws=ws.filter(x=>xtCh(x.w)===TD.ch);if(TD.de)ws=ws.filter(x=>ix[TD.de].c[x.w]).sort((a,b)=>ix[TD.de].c[b.w]-ix[TD.de].c[a.w]);",1);
// 2) thanh điều khiển dưới bộ lọc đề
all("${chips}\n<p class=\"note\">${tot} từ${TD.de?' của Đề '+TD.de+', xếp theo số lần gặp trong đề':''}.",
"${chips}${xtThanh()}\n<p class=\"note\">${tot} từ${TD.de?' của Đề '+TD.de+', xếp theo số lần gặp trong đề':(xx==='az'&&TD.ch&&!TD.q.trim()?' vần '+TD.ch:'')}.",1);
// 3) gắn sự kiện
all("{const sl=document.getElementById('tdde');if(sl)sl.onchange=()=>{TD.de=+sl.value;TD.n=40;TD.open=null;tdTra()}}",
"{const sl=document.getElementById('tdde');if(sl)sl.onchange=()=>{TD.de=+sl.value;TD.n=40;TD.open=null;tdTra()}}A.querySelectorAll('[data-xtx]').forEach(b=>b.onclick=()=>{S.tdX=b.dataset.xtx;TD.ch=null;TD.n=40;TD.open=null;save();tdTra()});A.querySelectorAll('[data-xts]').forEach(b=>b.onclick=()=>{S.tdSt=b.dataset.xts;TD.n=40;TD.open=null;save();tdTra()});A.querySelectorAll('[data-xtc]').forEach(b=>b.onclick=()=>{TD.ch=TD.ch===b.dataset.xtc?null:b.dataset.xtc;TD.n=40;TD.open=null;tdTra()});",1);
// 3b) trạng thái trống theo tình trạng
all("${tot?sh.map(row).join(''):'<p>Không tìm thấy từ nào.</p>'}","${tot?sh.map(row).join(''):'<p>'+(xst&&!TD.q.trim()?({chua:'Bạn đã học hết các từ ở đây.',on:'Chưa có từ nào đang ôn. Mở một từ, bấm ➕ Ôn từ này.',thuoc:'Chưa có từ nào đã thuộc. Ôn tiếp để lên ✓.'})[xst]:'Không tìm thấy từ nào.')+'</p>'}",1);
// 4) hàm phụ
const js=`/*🔤XT hàm*/
const XT_LV=['A1','A2','A2+','B1','B1+','B2','B2+','C1','C2','TOEIC'];
function xtCh(w){const c=String(w).trim()[0];return c&&/[a-z]/i.test(c)?c.toUpperCase():'#'}
function xtTt(w){const v=tvS(w);return !v?'chua':(v.v||v.k==='b')?'thuoc':'on'}
function xtSap(ws,x){if(x==='f')return ws;const i=new Map(ws.map((w,k)=>[w,k]));if(x==='lv'){const r=l=>{const k=XT_LV.indexOf(l);return k<0?99:k};return ws.slice().sort((a,b)=>r(a.lv)-r(b.lv)||i.get(a)-i.get(b))}return ws.slice().sort((a,b)=>String(a.w).toLowerCase().localeCompare(String(b.w).toLowerCase()))}
function xtThanh(){const x=S.tdX||'az',st=S.tdSt||'';
const nut=(a,v,t,cur)=>\`<button class="tdx-b\${cur===v?' on':''}" \${a}="\${v}" aria-pressed="\${cur===v}">\${t}</button>\`;
let h='<div class="tdx"><p class="tdx-t">Xếp theo</p><div class="tdx-r">'+nut('data-xtx','az','A–Z',x)+nut('data-xtx','f','Hay gặp',x)+nut('data-xtx','lv','Cấp CEFR',x)+'</div>';
h+='<p class="tdx-t">Tình trạng</p><div class="tdx-r">'+nut('data-xts','','Tất cả',st)+nut('data-xts','chua','Chưa học',st)+nut('data-xts','on','Đang ôn',st)+nut('data-xts','thuoc','Đã thuộc',st)+'</div>';
if(x==='az'&&!TD.q.trim()&&!TD.de){const co=new Set(TVD.W.filter(w=>w.vi).map(w=>xtCh(w.w)));h+='<div class="tdx-c" role="group" aria-label="Chọn chữ cái đầu">'+[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(c=>co.has(c)).map(c=>\`<button class="tdx-l\${TD.ch===c?' on':''}" data-xtc="\${c}" aria-pressed="\${TD.ch===c}">\${c}</button>\`).join('')+'</div>'}
return h+'</div>'}
`;
all("async function tdTra(){",js+"async function tdTra(){",1);
const css=`/*🔤XT*/.tdx{margin:6px 0 4px}.tdx-t{margin:8px 0 4px;font-size:14px;font-weight:600;color:var(--mut)}.tdx-r{display:flex;gap:5px;flex-wrap:wrap}.tdx-b{flex:1 1 0;min-width:0;min-height:44px;padding:6px 4px;white-space:nowrap;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--ink);font:inherit;font-size:14px;font-weight:600}.tdx-b.on,.tdx-l.on{background:var(--band);border-color:var(--band);color:#fff}.tdx-c{display:flex;max-width:100%;min-width:0;gap:6px;overflow-x:auto;padding:8px 0 4px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.tdx-l{flex:0 0 44px;height:44px;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--ink);font:inherit;font-size:17px;font-weight:700}
</style>`;
all("</style>",css,1);
fs.writeFileSync(f,s);console.log('ok 🔤XT');
