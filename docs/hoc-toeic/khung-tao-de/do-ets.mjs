// node do-ets.mjs <thư mục có de9…de16.json (khuôn Sổ luyện)> [nhan.jsonl …]
// Chạy trên máy có đề ETS (riêng tư, KHÔNG có trong repo). Ghi thiet-ke-ets.json: CHỈ số liệu và chuỗi nhãn (loại câu hỏi, vị trí câu chứa đáp án,
// kiểu sai của phương án nhiễu) — không chép câu chữ ETS. thiet-ke.mjs dùng tệp này để bốc bản thiết kế cho đề mới.
import fs from 'node:fs';
const [, , dir, ...nf] = process.argv; const NH = {};
for (const f of nf) for (const l of fs.readFileSync(f, 'utf8').trim().split('\n')) { const x = JSON.parse(l); NH[x.de + ':' + x.n] = x }
const T = s => String(s || '').replace(/^p[67]/, '') || 'detail';
const out = { nguon: '8 đề ETS (Đề 9–16), đo ' + new Date().toISOString().slice(0, 10), p5: {}, p6: {}, p7ty: {}, bo: {}, evVt: [0, 0, 0], sai: {}, saiTheoTy: {}, dl: { DL: 0, NV: 0 }, ghep: { 1: 0, 2: 0 }, p5DoDai: 0 };
let nP5 = 0, wP5 = 0;
out.moiDe = [];
for (let k = 9; k <= 16; k++) { const md = {}; out.moiDe.push(md); const D = JSON.parse(fs.readFileSync(dir + '/de' + k + '.json', 'utf8'));
  for (const u of D.u) {
    if (u.p === 5) for (const q of u.qs) { out.p5[q.ty || '?'] = (out.p5[q.ty || '?'] || 0) + 1; nP5++; wP5 += String(q.s).split(/\s+/).length }
    if (u.p === 6) for (const q of u.qs) out.p6[q.ty] = (out.p6[q.ty] || 0) + 1;
    if (u.p !== 7) continue;
    const key = u.docs.length + ':' + u.qs.length; const Tx = u.docs.map(d => d.text).join('\n');
    const bp = u.qs.map(q => { const t = T(q.ty); out.p7ty[t] = (out.p7ty[t] || 0) + 1; md[t] = (md[t] || 0) + 1; let vt = null; if (q.ev) { const p = Tx.indexOf(q.ev); if (p >= 0) { vt = p / Tx.length < 0.33 ? 0 : p / Tx.length < 0.66 ? 1 : 2; out.evVt[vt]++ } }
      const nh = NH[k + ':' + q.n]; if (nh) { (nh.sai || []).forEach(c => { out.sai[c] = (out.sai[c] || 0) + 1; const s = out.saiTheoTy[t] = out.saiTheoTy[t] || {}; s[c] = (s[c] || 0) + 1 }); if (nh.dl) out.dl[nh.dl]++; if (nh.ghep) out.ghep[nh.ghep]++ }
      return { ty: t, vt, sai: nh ? nh.sai : null, ghep: nh ? nh.ghep : null } });
    (out.bo[key] = out.bo[key] || []).push({ kind: u.kind || '', qs: bp }) } }
out.p5DoDai = +(wP5 / nP5).toFixed(1);
fs.writeFileSync(new URL('./thiet-ke-ets.json', import.meta.url), JSON.stringify(out));
console.log('P5', JSON.stringify(out.p5), '\nP7', JSON.stringify(out.p7ty), '\nvị trí ev', out.evVt, '\nkiểu sai', JSON.stringify(out.sai), '\nbộ', Object.fromEntries(Object.entries(out.bo).map(([k, v]) => [k, v.length])));
