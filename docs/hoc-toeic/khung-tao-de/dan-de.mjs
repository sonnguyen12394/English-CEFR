// node dan-de.mjs [phieu.json]
// Không đối số: in những gì các đề trước đã dùng (để dàn đề mới). Có phiếu: kiểm phiếu dàn đề TRƯỚC khi soạn chữ nào.
// Phiếu: {"de":21,"tinh":{"p6-1":"…",…,"p7-15":"…"},"ten":["Họ Tên",…],"chen":[3,1,4,2],"thi":["past","present perfect","passive",…],"p5":["đáp án dự kiến",…]}
import fs from 'node:fs';import { tagKw as keyw } from './luat-moi.mjs';
const B = JSON.parse(fs.readFileSync(new URL('./bang-chung.json', import.meta.url)));
const J = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1) };
const f = process.argv[2];
if (!f) {
  const k = {}; B.tinh.forEach(t => { const x = String(t.kind).split(/[ +,/]/)[0].toLowerCase(); k[x] = (k[x] || 0) + 1 });
  console.log('LOẠI VĂN BẢN ĐÃ DÙNG:', Object.entries(k).sort((a, b) => b[1] - a[1]).map(([a, b]) => a + ' ' + b).join(' · '));
  console.log('\nTÌNH HUỐNG ĐÃ DÙNG (không lặp):'); B.tinh.forEach(t => console.log(' ', t.de, t.id, '·', t.nhan || t.title));
  console.log('\nHỌ ĐÃ DÙNG (không dùng lại, không trùng 4 chữ đầu):', [...new Set(B.ten.map(t => t.ho))].sort().join(', '));
  console.log('\nVỊ TRÍ CÂU CHÈN PART 6 các đề trước:', B.chen.join(''), '→ đề mới rải {1}–{4}, ưu tiên chỗ ít dùng');
  console.log('\nĐÁP ÁN PART 5 ĐÃ DÙNG:', [...new Set(B.p5)].sort().join(', '));
  process.exit(0);
}
const P = JSON.parse(fs.readFileSync(f, 'utf8')); const E = [], N = [];
const tags = Object.entries(P.tinh || {}); if (tags.length !== 19) E.push('cần 19 nhãn tình huống (4 đoạn Part 6 + 15 bộ Part 7), có ' + tags.length);
for (let i = 0; i < tags.length; i++) for (let j = i + 1; j < tags.length; j++) { const v = J(keyw(tags[i][1]), keyw(tags[j][1])); if (v >= 0.2) (v >= 0.34 ? E : N).push('trong đề ' + tags[i][0] + ' ≈ ' + tags[j][0] + ' (' + v.toFixed(2) + ')') }
for (const [id, t] of tags) for (const b of B.tinh.filter(b => b.nhan)) { const v = J(keyw(t), keyw(b.nhan)); if (v >= 0.2) (v >= 0.34 ? E : N).push(id + ' "' + t + '" ≈ ' + b.de + ' "' + b.nhan + '" (' + v.toFixed(2) + ')') }
// ten: mảng, hoặc { A: [...], B: [...] } chia cho từng thợ soạn song song (Đề 21: thợ dùng chung danh sách nên 8 tên Part 5 trùng Part 7)
const TEN = Array.isArray(P.ten) ? P.ten : Object.values(P.ten || {}).flat();
if (P.ten && !Array.isArray(P.ten)) { const g = Object.values(P.ten); for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) for (const n of g[i]) if (g[j].includes(n)) console.log('✗ tên "' + n + '" có ở 2 nhóm thợ') }
const H = TEN.map(n => n.split(/[ -]/).pop()); const HB = B.ten.map(t => t.ho);
H.forEach((h, i) => { H.forEach((g, j) => { if (j > i && h.slice(0, 4) === g.slice(0, 4)) E.push('tên gần giống trong phiếu: ' + h + ' / ' + g) }); const b = HB.find(x => x.slice(0, 4).toLowerCase() === h.slice(0, 4).toLowerCase()); if (b) E.push('họ "' + h + '" gần / trùng "' + b + '" đã dùng') });
const c = P.chen || []; if (c.length !== 4 || new Set(c).size < 3) E.push('câu chèn Part 6 cần rải ít nhất 3 vị trí khác nhau: ' + c.join(','));
const th = P.thi || []; if (th.length && new Set(th).size < th.length) N.push('chỗ thì Part 6 lặp khuôn: ' + th.join(', '));
const tr = (P.p5 || []).filter(a => B.p5.map(x => x.toLowerCase()).includes(a.toLowerCase())); if (tr.length > 6) E.push('đáp án Part 5 trùng đề trước ' + tr.length); else if (tr.length) N.push('đáp án Part 5 trùng: ' + tr.join(', '));
console.log(E.length ? 'LỖI (sửa phiếu trước khi soạn):\n- ' + E.join('\n- ') : '✓ phiếu dàn đề ổn'); if (N.length) console.log('NHẮC:\n- ' + N.join('\n- '));
process.exit(E.length ? 1 : 0);
