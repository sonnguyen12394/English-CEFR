// node gan-tu-dien.cjs <so-luyen-toeic.html> : mục từ 🔍 Tra cứu kiểu từ điển người học (người sáng lập 12/12/2026). Dấu 📕TD. Gắn sau gan-tra.
// 1) nghĩa theo nhãn (x.ng, khuôn KHUON-NG.md) có ⭐ TOEIC; 2) phiên âm UK + US (x.us); 3) nút ➕ Ôn từ này; 4) hàng "Vừa tra".
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*📕TD*/')){console.log('đã gắn sẵn');process.exit(0)}
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
// phiên âm
rep("${x.ipa?`<p>${esc(x.ipa)} <button class=\"btn ghost\" style=\"min-height:44px\" data-tds=\"${esc(x.w)}\">🔊</button></p>`:`<p><button class=\"btn ghost\" style=\"min-height:44px\" data-tds=\"${esc(x.w)}\">🔊 Nghe</button></p>`}",
"${tdAm(x)}");
// dòng tóm tắt trong danh sách: lấy từ các nghĩa đầu khi có ng
rep("<br><span>${esc(x.vi)}</span></span>","<br><span>${esc(x.ng&&x.ng.length?x.ng.slice(0,3).map(n=>n.vi.split(/[,(;]/)[0].trim()).join('; '):x.vi)}</span></span>");
// nghĩa
rep("${x.tv?`<p><b>Nghĩa trong TOEIC:</b> ${esc(x.tv)}</p>`:''}${ltH(x,1)}","${x.ng&&x.ng.length?tdNg(x):(x.tv?`<p><b>Nghĩa trong TOEIC:</b> ${esc(x.tv)}</p>`:'')+ltH(x,1)}${tdOn(x)}");
// mở từ → nhớ vừa tra
rep("A.querySelectorAll('[data-tdw]').forEach(b=>b.onclick=()=>{TD.open=TD.open===b.dataset.tdw?null:b.dataset.tdw;tdTra()});",
"A.querySelectorAll('[data-tdw]').forEach(b=>b.onclick=()=>{TD.open=TD.open===b.dataset.tdw?null:b.dataset.tdw;if(TD.open)tdNho(TD.open);tdTra()});\nA.querySelectorAll('[data-tdon]').forEach(b=>b.onclick=()=>{const w=b.dataset.tdon;S.tv[w]={k:'h',nac:1,ok:0,d3:[],v:0};save();sfx('ok');tdTra()});\nA.querySelectorAll('[data-tdh]').forEach(b=>b.onclick=()=>{TD.q=b.dataset.tdh;TD.open=b.dataset.tdh;TD.de=0;tdNho(TD.open);tdTra()});");
// hàng vừa tra (khi chưa gõ tìm)
rep("box-sizing:border-box\">${chips}\n<p class=\"note\">${tot} từ","box-sizing:border-box\">${!TD.q.trim()&&(S.tdH||[]).length?`<p class=\"td-h-t\">🕘 Vừa tra</p><div class=\"td-h\">${S.tdH.slice(0,12).map(w=>`<button class=\"btn ghost\" data-tdh=\"${esc(w)}\">${esc(w)}</button>`).join('')}</div>`:''}${chips}\n<p class=\"note\">${tot} từ");
rep("function themView(){",`/*📕TD*/function tdNho(w){S.tdH=[w,...(S.tdH||[]).filter(v=>v!==w)].slice(0,20);save()}
function tdAm(x){const b=\`<button class="btn ghost td-sp" data-tds="\${esc(x.w)}" aria-label="Nghe \${esc(x.w)}">🔊</button>\`;
 if(!x.ipa)return \`<p>\${b}</p>\`;return \`<p class="td-am"><span><small>UK</small> \${esc(x.ipa)}</span>\${x.us?\`<span><small>US</small> \${esc(x.us)}</span>\`:''}\${b}</p>\`}
function tdNg(x){return \`<ol class="td-ng">\${x.ng.map(n=>\`<li><p class="td-nh"><b>\${esc(n.nh)}</b> <small>\${esc((POSV(n.p)||n.p).split(' · ')[0])}</small>\${n.t?' <span class="td-t">⭐ TOEIC</span>':''}</p><p class="td-vi">\${esc(n.vi)}</p>\${n.ex?\`<p><i>\${cdBold(n.ex,x.w)}</i><br><span class="note">\${esc(n.exVi||'')}</span></p>\`:''}</li>\`).join('')}</ol>\`}
function tdOn(x){const s=tvS(x.w);if(s&&s.k==='h'&&!s.v)return '<p class="td-on">✓ Đang trong danh sách ôn</p>';
 return \`<div class="row"><button class="btn" data-tdon="\${esc(x.w)}">\${s&&(s.v||s.k==='b')?'🔁 Ôn lại từ này':'➕ Ôn từ này'}</button></div>\`}
function themView(){`);
rep("</style>",`/*📕TD*/.td-am{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px}.td-am small{color:var(--mut);font-weight:700;margin-right:2px}
.td-sp{min-height:44px;min-width:44px;padding:4px 10px}
.td-ng{list-style:none;padding:0;margin:8px 0;counter-reset:ng}.td-ng li{counter-increment:ng;border-top:1px solid var(--line);padding:10px 0 4px}
.td-ng li:first-child{border-top:0}.td-nh{margin:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.td-nh::before{content:counter(ng);font-weight:700;color:var(--mut);min-width:1.2em}
.td-nh b{letter-spacing:.04em;color:var(--ok)}.td-nh small{color:var(--mut)}.td-t{font-size:13px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--okbg);color:var(--ok)}
.td-vi{margin:2px 0 4px;font-size:18px;font-weight:600}.td-on{color:var(--ok);font-weight:700}
.td-h-t{margin:10px 0 4px;font-weight:700}.td-h{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}.td-h .btn{flex:none;min-height:44px;padding:6px 12px}
</style>`);
fs.writeFileSync(F,h);console.log('ok 📕TD');
