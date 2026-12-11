// node thiet-ke.mjs N  → thiet-ke-N.json + in bảng: BẢN THIẾT KẾ đề mới bốc theo phân bố 8 đề ETS (thiet-ke-ets.json) và tránh những gì Đề 17+ đã dùng (bang-chung.json).
// Thợ soạn viết chữ THEO thiết kế: Part 5 đúng số câu mỗi dạng; Part 6 đúng vị trí câu chèn + khuôn chỗ thì; Part 7 mỗi bộ đúng loại văn bản, chuỗi loại câu hỏi,
// vị trí câu chứa đáp án (đầu / giữa / cuối bài) và kiểu sai của 3 phương án nhiễu. kiem.mjs --tk thiet-ke-N.json so đề với thiết kế.
import fs from 'node:fs';
const N = +process.argv[2]; if (!N) { console.log('cần số đề'); process.exit(1) }
const E = JSON.parse(fs.readFileSync(new URL('./thiet-ke-ets.json', import.meta.url)));
const B = JSON.parse(fs.readFileSync(new URL('./bang-chung.json', import.meta.url)));
let seed = N * 7919 + 13; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647; const pick = a => a[Math.floor(r() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
// Part 5: chia 30 câu theo tỉ lệ ETS (phần dư lớn nhất)
const tot = Object.values(E.p5).reduce((a, b) => a + b, 0); const raw = Object.entries(E.p5).map(([k, v]) => [k, v / tot * 30]);
const p5 = Object.fromEntries(raw.map(([k, v]) => [k, Math.floor(v)])); let left = 30 - Object.values(p5).reduce((a, b) => a + b, 0);
raw.sort((a, b) => (b[1] % 1) - (a[1] % 1)).forEach(([k]) => { if (left > 0) { p5[k]++; left-- } });
const p5seq = shuffle(Object.entries(p5).flatMap(([k, v]) => Array(v).fill(k)));
// Part 6: vị trí câu chèn — hoán vị 1..4, ưu tiên chỗ các đề trước ít dùng
const dung = [0, 0, 0, 0, 0]; (B.chen || []).forEach(p => dung[p]++);
const chen = shuffle([1, 2, 3, 4]).sort((a, b) => dung[a] - dung[b]); const chenSeq = shuffle(chen);
const KHUON_THI = shuffle(['quá khứ đơn', 'hiện tại hoàn thành', 'bị động', 'tương lai (will / be going to)', 'hiện tại đơn (quy trình)', 'quá khứ hoàn thành']);
const p6 = chenSeq.map((c, i) => ({ doan: i + 1, chen: c, thi: i < 2 ? KHUON_THI[i] : null, noi: i === 2 ? 'có thể 1 chỗ từ nối (cả đề ≤ 1)' : null }));
// Part 7: cơ cấu cố định, mỗi bộ bốc một khuôn bộ ETS cùng cấu trúc (không lặp)
const CC = ['1:2', '1:2', '1:2', '1:2', '1:3', '1:3', '1:3', '1:4', '1:4', '1:4', '2:5', '2:5', '3:5', '3:5', '3:5'];
const VT = ['đầu', 'giữa', 'cuối'];
// khoảng số câu mỗi loại trong một đề ETS (min–max của 8 đề) để cả đề khớp tổng
const LO = {}, HI = {}; for (const md of E.moiDe) for (const t of Object.keys(E.p7ty)) { const v = md[t] || 0; LO[t] = Math.min(LO[t] ?? 99, v); HI[t] = Math.max(HI[t] ?? 0, v) }
let p7 = null;
for (let lan = 0; lan < 5000 && !p7; lan++) { const used = {}; const thu = CC.map((k, i) => { const pool = E.bo[k].map((b, j) => j).filter(j => !(used[k] || []).includes(j)); const j = pick(pool); (used[k] = used[k] || []).push(j); const b = E.bo[k][j];
    return { bo: i + 1, cau_truc: k, loai_vb: b.kind, cau: b.qs.map(q => ({ qt: q.ty, ev: q.vt == null ? null : VT[q.vt], sai: q.sai, ghep: q.ghep })) } });
  const c = {}; thu.forEach(b => b.cau.forEach(q => c[q.qt] = (c[q.qt] || 0) + 1));
  if (Object.keys(LO).every(t => (c[t] || 0) >= LO[t] && (c[t] || 0) <= HI[t])) p7 = thu }
if (!p7) { console.log('không bốc được bản thiết kế khớp khoảng ETS'); process.exit(1) }
const out = { de: N, nguon: E.nguon, p5: p5, p5_thu_tu: p5seq, p5_tranh_dap_an: [...new Set(B.p5)], p6, p7 };
fs.writeFileSync('thiet-ke-' + N + '.json', JSON.stringify(out, null, 1));
console.log('BẢN THIẾT KẾ ĐỀ ' + N + ' → thiet-ke-' + N + '.json');
const dem = {}; p7.forEach(b => b.cau.forEach(q => dem[q.qt] = (dem[q.qt] || 0) + 1));
console.log('Part 7 loại câu hỏi:', Object.entries(dem).map(([k, v]) => k + ' ' + v + ' (ETS ' + LO[k] + '–' + HI[k] + ')').join(' · '));
console.log('Part 5 (30 câu):', Object.entries(p5).map(([k, v]) => k + ' ' + v).join(' · '), '· độ dài ETS ~' + E.p5DoDai + ' từ / câu');
console.log('Part 6:', p6.map(x => 'đoạn ' + x.doan + ': chèn ở {' + x.chen + '}' + (x.thi ? ', chỗ thì: ' + x.thi : '') + (x.noi ? ', ' + x.noi : '')).join(' | '));
for (const b of p7) console.log('Bộ ' + b.bo + ' (' + b.cau_truc + ', ' + b.loai_vb + '): ' + b.cau.map(q => q.qt + (q.ev ? '@' + q.ev : '') + (q.sai && q.sai.length ? '[' + q.sai.join(',') + ']' : '') + (q.ghep === 2 ? '+ghép' : '')).join(' · '));
