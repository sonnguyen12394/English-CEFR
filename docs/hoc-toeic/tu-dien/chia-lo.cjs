// Chia lô soát từ điển + gắn cờ nghi bằng máy + cài lỗi mồi (lượt 2, 17/12/2026).
//   node chia-lo.cjs <tat.json (soat.cjs chua)> <v2> <thư mục ra> <đường dẫn node_modules có compromise> [kb mỗi lô=65]
// Ra: lo-NN.json (giao thợ, đã cài mồi), moi.json (danh sách mồi, KHÔNG giao thợ), thống kê cờ.
// Cờ nghi (trường "nghi" = [mã:chỗ]):
//   dich:<chỗ>  câu dịch không chứa nghĩa nào ghi trong vi (lượt 1: ~23% là lỗi thật)
//   loai:<chỗ>  máy đọc loại từ (compromise) thấy từ trong câu khác loại p
//   ngvi:<i>    nghĩa phụ ng[i] không có trong vi chính
//   ngan        từ hay gặp (f ≥ 6) mà vi chỉ 1–2 nghĩa → dễ thiếu nghĩa TOEIC
const fs = require('fs'), path = require('path');
const [, , TAT, V, RA, NM, KB] = process.argv;
let nlp = require(path.join(NM, 'compromise')); nlp = nlp.default || nlp;
const L = JSON.parse(fs.readFileSync(TAT, 'utf8'));
const F = new Map(JSON.parse(fs.readFileSync(V + '/tuvung.json', 'utf8')).W.map(x => [x.w, x.f || 0]));
const DEM = new Set(['sự', 'việc', 'cái', 'người', 'làm', 'được', 'có', 'một', 'các', 'những', 'của', 'cho']);
const chunks = vi => String(vi || '').replace(/\([^)]*\)/g, '').split(/[;,/]/).map(c => c.trim().toLowerCase()).filter(Boolean);
const khop = (vi, ev) => { const e = String(ev || '').toLowerCase(), ws = e.split(/\s+/); return chunks(vi).some(c => e.includes(c) || c.split(/\s+/).some(w => !DEM.has(w) && ws.includes(w))) };
const MAP = { noun: 'Noun', verb: 'Verb', adjective: 'Adjective', adverb: 'Adverb' };
function tag(ex, w) {
  const b = w.toLowerCase(); const t = nlp(ex).json().flatMap(s => s.terms).find(t => { const n = (t.normal || t.text || '').toLowerCase().replace(/[^a-z'-]/g, ''); return n === b || n.startsWith(b.replace(/(e|y)$/, '')) && n.length - b.length <= 3 });
  if (!t) return null; const g = t.tags; return g.includes('Adjective') ? 'Adjective' : g.includes('Adverb') ? 'Adverb' : g.includes('Verb') ? 'Verb' : g.includes('Noun') ? 'Noun' : g[0];
}
const cho = o => o.lt && o.lt.length ? o.lt.map(l => ['lt:' + l.p, l]) : [['ex', o]];
const out = []; const dem = {};
for (const x of L) {
  const o = { w: x.w, pos: x.pos, vi: x.vi };
  if (x.lt && x.lt.length) o.lt = x.lt.map(l => ({ p: l.p, vi: l.vi, ex: l.ex, exVi: l.exVi })); else { o.ex = x.ex; o.exVi = x.exVi }
  if (x.ng && x.ng.length) o.ng = x.ng.map(n => ({ p: n.p, vi: n.vi, ex: n.ex, exVi: n.exVi }));
  o.can = 'v' + 'o' + (o.ng ? 'n' : '');
  const ng = [];
  for (const [c, it] of cho(o)) {
    if (!khop(it.vi, it.exVi)) ng.push('dich:' + c);
    const want = MAP[String(c === 'ex' ? o.pos : it.p).replace(/ \(.*\)$/, '')];
    if (want && !/\s/.test(o.w)) { const g = tag(it.ex || '', o.w); if (g && g !== want) ng.push('loai:' + c) }
  }
  (o.ng || []).forEach((n, i) => { if (!khop(n.vi, n.exVi)) ng.push('dich:ng:' + i); if (!chunks(n.vi).some(c => String(o.vi).toLowerCase().includes(c))) ng.push('ngvi:' + i) });
  if ((F.get(o.w) || 0) >= 6 && chunks(o.vi).length <= 2) ng.push('ngan');
  if (ng.length) { o.nghi = ng; ng.forEach(k => { const m = k.split(':')[0]; dem[m] = (dem[m] || 0) + 1 }) }
  out.push(o);
}
// chia lô theo kích thước
const lots = []; let cur = [], sz = 0, gioi = (+KB || 65) * 1000;
for (const o of out) { const s = JSON.stringify(o).length; if (sz + s > gioi && cur.length) { lots.push(cur); cur = []; sz = 0 } cur.push(o); sz += s }
lots.push(cur);
// lỗi mồi: 4 mỗi lô, trên mục 1 loại từ, không có cờ nghi, không có ng
let seed = +(process.env.SEED || 7); const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n) };
const moi = [];
lots.forEach((lo, li) => {
  const ung = lo.filter(o => !o.lt && !o.ng && !o.nghi && o.ex && o.exVi);
  const lay = new Set(); while (lay.size < Math.min(4, ung.length)) lay.add(ung[rnd(ung.length)]);
  const ds = [...lay];
  ds.forEach((o, k) => {
    const goc = { vi: o.vi, pos: o.pos, ex: o.ex, exVi: o.exVi }; let kieu;
    if (k === 0) { const b = ds[(k + 1) % ds.length]; o.exVi = b === o ? o.exVi + ' Rất tiếc.' : goc.exVi === b.exVi ? o.exVi : (moi.find(m => m.w === b.w) ? moi.find(m => m.w === b.w).goc.exVi : b.exVi); kieu = 'doi-dich' }
    else if (k === 1) { o.pos = /noun/.test(o.pos) ? 'adverb' : 'noun'; kieu = 'sai-loai' }
    else if (k === 2 && chunks(o.vi).length >= 2) { o.vi = o.vi.split(/[;,]/).slice(-1)[0].trim(); kieu = 'mat-nghia' }
    else { const m = o.exVi.match(/\d+/); if (m) { o.exVi = o.exVi.replace(m[0], String(+m[0] * 3 + 7)); kieu = 'sai-so' } else { o.exVi = o.exVi.replace(/^(\S+\s+\S+)/, '$1 không'); kieu = 'dao-nghia' } }
    moi.push({ lo: li + 1, w: o.w, kieu, goc });
  });
  fs.writeFileSync(path.join(RA, 'lo-' + String(li + 1).padStart(2, '0') + '.json'), JSON.stringify(lo, null, 0).replace(/\},\{"w"/g, '},\n{"w"'));
});
fs.writeFileSync(path.join(RA, 'moi.json'), JSON.stringify(moi, null, 1));
console.log(out.length, 'từ ·', lots.length, 'lô', lots.map(l => l.length).join(','), '· có cờ', out.filter(o => o.nghi).length, dem, '· mồi', moi.length);
