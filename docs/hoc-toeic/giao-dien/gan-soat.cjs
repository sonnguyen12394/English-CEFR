// 🔎KS (16/12/2026): dấu "đã soát" trong Từ điển. Đọc trường ks = [lượt đủ, lượt ví dụ, lượt nghĩa/loại từ, lượt nghĩa phụ (-1: không có)]
// do docs/hoc-toeic/tu-dien/soat.cjs ghi vào tuvung.json. Dấu soát (🔎) khác dấu đã học (✓ cuối dòng).
//   node gan-soat.cjs <trang.html>
const fs = require('fs'), f = process.argv[2]; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error('KS: thấy ' + n + ' lần: ' + a.slice(0, 70)); s = s.replace(a, () => b) };
if (s.includes('/*🔎KS*/')) throw new Error('đã gắn 🔎KS');

// 1. Hàm phụ + lọc theo dấu soát
one(`const tot=ws.length,sh=ws.slice(0,TD.n);`,
  `/*🔎KS*/const ksTong=TVD.W.filter(x=>x.vi),ksDu=ksTong.filter(x=>ksL(x)>0).length;if(TD.ks)ws=ws.filter(x=>TD.ks==='co'?ksL(x)>0:!ksL(x));const tot=ws.length,sh=ws.slice(0,TD.n);`);
// 2. Huy hiệu ở dòng từ
one(`<small>\${esc(POSV(x.pos))}</small>`, `<small>\${esc(POSV(x.pos))}</small>\${ksB(x)}`);
// 3. Dòng chi tiết khi mở từ
one('${op?`<div style="padding:10px 14px">${tdAm(x)}', '${op?`<div style="padding:10px 14px">${ksDong(x)}${tdAm(x)}');
// 4. Thanh đếm + lọc trên ô tìm
one('body=`<input id="tdq" type="search" value="${esc(TD.q)}" placeholder="Tìm từ tiếng Anh',
  'body=`${ksThanh(ksDu,ksTong.length)}<input id="tdq" type="search" value="${esc(TD.q)}" placeholder="Tìm từ tiếng Anh');
// 5. Gắn sự kiện nút lọc
one(`{const sl=document.getElementById('tdde');if(sl)sl.onchange=`,
  `A.querySelectorAll('[data-ksl]').forEach(b=>b.onclick=()=>{TD.ks=b.dataset.ksl;TD.n=40;TD.open=null;tdTra()});{const sl=document.getElementById('tdde');if(sl)sl.onchange=`);
// 6. Hàm + CSS
one(`async function tdTra(){`, `/*🔎KS*/const ksL=x=>x.ks?x.ks[0]:0;
function ksB(x){const l=ksL(x);return l?\` <span class="ksB" role="img" aria-label="Đã soát \${l} lượt">🔎\${'✓'.repeat(Math.min(l,5))}</span>\`:''}
function ksDong(x){const k=x.ks||[0,0,0,x.ng&&x.ng.length?0:-1],m=v=>v>0?'✓':'chưa';
 const t=k[0]?\`🔎 Đã soát \${k[0]} lượt\`:(x.ks?'🔎 Mới soát một phần':'🔎 Chưa soát');
 return \`<p class="ksD"><b>\${t}</b> · Ví dụ \${m(k[1])} · Nghĩa, loại từ \${m(k[2])}\${k[3]<0?'':' · Nghĩa phụ '+m(k[3])}</p>\`}
function ksThanh(du,n){const b=(v,t)=>\`<button class="tdx-b\${(TD.ks||'')===v?' on':''}" data-ksl="\${v}" aria-pressed="\${(TD.ks||'')===v}">\${t}</button>\`;
 return \`<div class="ksT"><p class="note" style="margin:0 0 6px">🔎 Đã soát: <b>\${du.toLocaleString('vi-VN')}</b> / \${n.toLocaleString('vi-VN')} từ. 🔎✓ = soát 1 lượt, 🔎✓✓ = 2 lượt, 🔎✓✓✓ = 3 lượt, 🔎✓✓✓✓ = 4 lượt, 🔎✓✓✓✓✓ = 5 lượt.</p><div class="row" role="group" aria-label="Lọc theo dấu soát" style="gap:6px;flex-wrap:nowrap">\${b('','Tất cả')}\${b('co','Đã soát')}\${b('chua','Chưa soát')}</div></div>\`}
async function tdTra(){`);
one(`.tdx-c{`, `.ksB{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:8px;background:var(--okbg);color:var(--ok);font-size:13px;font-weight:700;vertical-align:1px}.ksD{margin:0 0 8px;padding:6px 10px;border-radius:10px;background:var(--card);color:var(--mut);font-size:14px}.ksD b{color:var(--ink)}.ksT{margin:0 0 10px}.ksT .tdx-b{flex:1}.tdx-c{`);

fs.writeFileSync(f, s); console.log('🔎KS xong');
