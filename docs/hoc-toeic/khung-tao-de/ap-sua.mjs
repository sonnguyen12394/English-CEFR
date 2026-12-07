// node ap-sua.mjs de.json sua.json [--thu]
// Áp danh sách sửa do thợ soát trả (thay vì người đọc báo cáo rồi tự viết script). --thu: chỉ thử, không ghi.
// sua.json: [{"cau":147,"truong":"w","cu":"chữ cũ","moi":"chữ mới","ly":"lý do ngắn"}, …]
//   cau: 101–200 · truong: s | o | a | q | w | ev | text | title | why | sai | lg  (text / title = đoạn Part 6 hoặc văn bản Part 7 chứa câu; w, o: một phần tử chứa đúng chuỗi cu)
//   cu phải xuất hiện ĐÚNG 1 lần trong trường đó; không thì báo và bỏ qua. Đổi một phương án thì khoá của og / sai cũng đổi theo.
import fs from 'node:fs';
const [, , f, fs2, flag] = process.argv; const d = JSON.parse(fs.readFileSync(f, 'utf8')); const L = JSON.parse(fs.readFileSync(fs2, 'utf8'));
const find = n => { if (n <= 130) return { q: d.p5[n - 101], unit: null }; if (n <= 146) { const x = d.p6[Math.floor((n - 131) / 4)]; return { q: x.gaps[(n - 131) % 4], unit: x } } let k = 147; for (const s of d.p7) for (const q of s.qs) { if (k === n) return { q, unit: s }; k++ } return {} };
const once = (s, a) => s.split(a).length - 1;
const rekey = (o, a, b) => { if (!o) return o; const r = {}; for (const k of Object.keys(o)) r[k === a ? b : k] = o[k]; return r };
let ok = 0; const fail = [];
for (const x of L) { const { q, unit } = find(+x.cau); if (!q) { fail.push(x.cau + ': không có câu'); continue }
  const T = x.truong;
  if (T === 'o' || T === 'w') { const arr = q[T] || []; const i = arr.findIndex(v => v.includes(x.cu)); if (i < 0 || arr.filter(v => v.includes(x.cu)).length > 1) { fail.push(x.cau + ' ' + T + ': không thấy đúng 1 phương án chứa "' + x.cu + '"'); continue } const old = arr[i], nw = old.replace(x.cu, x.moi); arr[i] = nw; if (q.a === old) q.a = nw; if (q.lg) q.lg.og = rekey(q.lg.og, old, nw); q.sai = rekey(q.sai, old, nw); ok++; continue }
  if (T === 'text' || T === 'title') { const tg = unit && unit.docs ? unit.docs.find(y => (y[T] || '').includes(x.cu)) : unit; if (!tg || once(tg[T] || '', x.cu) !== 1) { fail.push(x.cau + ' ' + T + ': "' + x.cu + '" không xuất hiện đúng 1 lần'); continue } tg[T] = tg[T].replace(x.cu, x.moi); if (unit && unit.qs) for (const q of unit.qs) if (q.ev && q.ev.includes(x.cu)) q.ev = q.ev.replace(x.cu, x.moi); /* ev chép từ bài: đổi theo (Đề 22: đổi tên trong bài, ev còn tên cũ) */ ok++; continue }
  const holder = T === 'lg' || T === 'sai' ? q[T] : q; const key = T === 'lg' || T === 'sai' ? null : T;
  const str = key ? String(q[key] ?? '') : JSON.stringify(holder || {});
  if (once(str, x.cu) !== 1) { fail.push(x.cau + ' ' + T + ': "' + x.cu + '" không xuất hiện đúng 1 lần'); continue }
  if (key) { if (T === 'a') { const old = q.a; const i = q.o ? q.o.indexOf(q.a) : -1; q.a = q.a.replace(x.cu, x.moi); if (i >= 0) q.o[i] = q.a; if (q.lg && q.lg.og) q.lg.og = rekey(q.lg.og, old, q.a) /* Đề 21: đổi đáp án Part 7 mà khoá og không đổi theo */ } else q[key] = q[key].replace(x.cu, x.moi) } else q[T] = JSON.parse(str.replace(x.cu, x.moi.replace(/"/g, '\\"')));
  ok++ }
console.log('áp được', ok, '/', L.length); if (fail.length) console.log('KHÔNG áp được (phiên chính xem):\n- ' + fail.join('\n- '));
if (flag !== '--thu') { fs.copyFileSync(f, f.replace(/\.json$/, '.truoc-sua.json')); fs.writeFileSync(f, JSON.stringify(d, null, 1)); console.log('đã ghi; bản cũ:', f.replace(/\.json$/, '.truoc-sua.json'), '→ chạy kiem.mjs --cu với bản này') }
