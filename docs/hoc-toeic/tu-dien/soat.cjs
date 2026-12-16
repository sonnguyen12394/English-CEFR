// Sổ "đã soát" của từ điển Sổ luyện TOEIC (16/12/2026).
// Một từ được tích ✓ lượt k khi đã soát đủ 3 việc ở lượt k:
//   v  = ví dụ của MỌI loại từ (đúng loại, nghĩa khớp câu, dịch đúng, câu tự nhiên)
//   o  = nghĩa tiếng Việt đủ nghĩa chính + không thiếu loại từ hay gặp trong TOEIC
//   n  = các nghĩa phụ ng (chỉ khi từ có ng)
// Dấu gắn với mã băm nội dung (pos, vi, ex, exVi, lt, ng): nội dung đổi thì dấu cũ mất, phải soát lại.
//
//   node soat.cjs ghi <v2> <ds.json> [lượt]   ds = [{w, v:["noun",...]|true, o:1, n:1}]
//   node soat.cjs ap  <v2>                     ghi trường ks vào <v2>/tuvung.json, in thống kê
//   node soat.cjs chua <v2> <ra.json> [số] [v|o|n] [lượt]  xuất từ chưa soát (tần suất cao trước) để giao thợ
const fs = require('fs'), path = require('path');
const SO = path.join(__dirname, 'da-soat.json');
const [, , lenh, V, a3, a4, a5] = process.argv;
const T = JSON.parse(fs.readFileSync(V + '/tuvung.json', 'utf8'));
const M = new Map(T.W.map(x => [x.w, x]));
const D = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {};
const bam = x => { const s = JSON.stringify([x.pos, x.vi, x.ex, x.exVi, x.lt || null, x.ng || null]); let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0 } return h.toString(36) };
const loai = x => x.lt && x.lt.length ? x.lt.map(l => l.p) : [x.pos];
const homnay = new Date().toISOString().slice(0, 10);
// Lượt đã xong của từng việc và của cả từ (0 nếu dấu cũ hết hạn)
function luot(x, r) {
  if (!r || r.h !== bam(x)) return { l: 0, v: 0, o: 0, n: x.ng && x.ng.length ? 0 : -1 };
  const v = Math.min(...loai(x).map(p => (r.v || {})[p] || 0)), o = r.o || 0, n = x.ng && x.ng.length ? (r.n || 0) : -1;
  return { l: Math.min(v, o, n < 0 ? Infinity : n), v, o, n };
}
const luu = () => fs.writeFileSync(SO, '{\n' + Object.keys(D).sort().map(w => JSON.stringify(w) + ':' + JSON.stringify(D[w])).join(',\n') + '\n}\n');

if (lenh === 'ghi') {
  const ds = JSON.parse(fs.readFileSync(a3, 'utf8')), k = +(a4 || 1); let n = 0, miss = [];
  for (const it of ds) {
    const x = M.get(it.w); if (!x) { miss.push(it.w); continue }
    let r = D[it.w]; const h = bam(x);
    if (!r || r.h !== h) r = D[it.w] = { h, v: {}, o: 0, n: 0 };
    const ps = it.v === true ? loai(x) : (it.v || []);
    for (const p of ps) if (loai(x).includes(p)) r.v[p] = Math.max(r.v[p] || 0, k);
    if (it.o) r.o = Math.max(r.o || 0, k);
    if (it.n) r.n = Math.max(r.n || 0, k);
    r.d = homnay; n++;
  }
  luu(); console.log('ghi', n, 'từ; không thấy:', miss.join(', ') || '0');
} else if (lenh === 'ap') {
  let tk = { 0: 0, 1: 0, 2: 0 }, het = 0, mp = 0;
  for (const x of T.W) {
    const r = D[x.w]; delete x.ks;
    if (!r) { tk[0]++; continue }
    if (r.h !== bam(x)) het++;
    const s = luot(x, r); tk[Math.min(s.l, 2)]++;
    if (s.l || s.v || s.o || s.n > 0) { x.ks = [s.l, s.v, s.o, s.n]; mp++ }
  }
  fs.writeFileSync(V + '/tuvung.json', JSON.stringify(T));
  console.log('tổng', T.W.length, '· ✓ lượt 1:', tk[1], '· ✓✓ lượt 2+:', tk[2], '· chưa đủ:', tk[0], '· có ghi một phần:', mp, '· dấu hết hạn (nội dung đã đổi):', het);
} else if (lenh === 'chua') {
  const so = +(a4 || 200), viec = a5 || '', k = +(process.argv[7] || 1);
  const L = T.W.map(x => ({ x, s: luot(x, D[x.w]) })).filter(({ s }) => viec ? (viec === 'n' ? s.n >= 0 && s.n < k : s[viec] < k) : s.l < k)
    .sort((a, b) => (b.x.f || 0) - (a.x.f || 0)).slice(0, so);
  fs.writeFileSync(a3, JSON.stringify(L.map(({ x, s }) => ({ w: x.w, pos: x.pos, vi: x.vi, ex: x.ex, exVi: x.exVi, lt: x.lt, ng: x.ng, con: { v: s.v < k, o: s.o < k, n: s.n >= 0 && s.n < k } }))));
  console.log('ghi', L.length, 'từ chưa soát vào', a3);
} else console.log('lệnh: ghi | ap | chua');
