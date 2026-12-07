// Luật máy thêm sau soát lần 2 Đề 17–20 (4/12/2026). Đọc đề nguồn {p5,p6,p7} và bảng chung (bang-chung.json).
// Mỗi luật trả { ma, muc: 'loi'|'nhac', tin }. Lỗi = phải sửa; nhắc = người soát xem.
export const BRAND = ['starling','harbor freight','cedar point','fairlane','walmart','fedex','amazon','costco','home depot','ikea','marriott','hilton','starbucks','hertz','staples','office depot','kinko'];
export const CUM_CU = ['my only complaint','consider it done','cannot be combined with','to apply, submit a r','fee equal to','10:02 a.m.','three years of experience'];
import fs from 'node:fs';
let DICT=null;const dict=()=>{if(DICT)return DICT;DICT=new Set();for(const f of ['a1','a2','b'])try{const j=JSON.parse(fs.readFileSync(new URL('../../../'+f+'.json',import.meta.url)));for(const u of j.units)for(const w of u.words)DICT.add(String(w.w).toLowerCase())}catch(e){}['street','avenue','road','lane','hotel','center','centre','tower','room','office','market','museum','library','station','press','park','hall','services','service','group','company','inc','department','program','team','coordinator','manager','management','foundation','association','institute','college','university','clinic','hospital','bank','cafe','café','bakery','works','supplies','solutions','systems','logistics','partners','studio','gallery','theater','festival','fair','expo','weekly','daily','times','news','menu','blend'].forEach(x=>DICT.add(x));return DICT};
const low = s => String(s || '').toLowerCase();
const words = s => low(s).match(/[a-z][a-z'-]+/g) || [];
const STOP = new Set('the a an and or of to in on for with at by from as is are was were be been this that these those it its our your their we you they he she his her them will would can could may might must should has have had not no do does did all any each one two three new next last more most very also than then there here which who whom whose what when where why how about into over after before during until while if so but because such per please'.split(' '));
const KIND = new Set('article email e-mail text messages message online chat review notice memo advertisement press release letter page sign instructions posting listing form brochure newsletter agenda schedule invoice receipt announcement information report itinerary minutes survey checklist warranty card coupon policy invitation description sheet'.split(' '));
export const tagKw = s => new Set([...keyw(s)].filter(w => !KIND.has(w)));
export const keyw = s => new Set(words(s).filter(w => w.length > 3 && !STOP.has(w)));
const J = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1) };
// tên: chuỗi viết hoa liền nhau (bỏ từ đầu câu đơn lẻ)
export function names(text) {
  const out = new Set(); const re = /\b(?:Mr\.|Ms\.|Mrs\.|Dr\.)?\s?((?!(?:Mr|Ms|Mrs|Dr)\b)[A-Z][a-z]+(?:[ -](?:&\s)?(?!(?:Mr|Ms|Mrs|Dr)\b)[A-Z][a-z]+)+)\b|\b(?:Mr\.|Ms\.|Mrs\.|Dr\.)\s([A-Z][a-z]+)/g; let m;
  while ((m = re.exec(String(text)))) out.add((m[1] || m[2]).trim());
  return [...out];
}
// họ = từ cuối không phải từ thường ("Calloway Park" → Calloway, Đề 21 lọt vì lấy "Park")
// hos: mọi từ không phải từ thường trong tên ("Rosewood Dental Group" → Rosewood, Dental; Đề 22 lọt Rosewood vì chỉ lấy một từ)
export const hos = n => n.split(/[ -]/).filter(x => laTen(x));
export const ho = n => { const w = n.split(/[ -]/); return w.filter(x => laTen(x)).pop() || w.pop() };
export const laTen = h => h.length > 3 && !dict().has(h.toLowerCase()) && !dict().has(h.toLowerCase().replace(/s$/,''));
export function allText(d) { const t = []; d.p5.forEach(q => t.push(q.s)); d.p6.forEach(x => t.push(x.title || '', x.text)); d.p7.forEach(s => { s.docs.forEach(y => t.push(y.title || '', y.text)); s.qs.forEach(q => t.push(q.q, q.a, ...q.w)) }); return t.join('\n') }
export function units(d) { const u = []; d.p6.forEach(x => u.push({ id: x.id, part: 6, kind: x.kind, title: x.title || '', text: x.text })); d.p7.forEach(s => u.push({ id: s.id, part: 7, kind: s.kind, title: s.docs.map(y => y.title || '').join(' / '), text: s.docs.map(y => y.text).join('\n') })); return u }

export function luatMoi(d, bang = null, cu = null, o = {}) {
  const R = []; const add = (ma, muc, tin) => R.push({ ma, muc, tin });
  // 1. Vị trí câu chèn Part 6 rải đều
  const pos = d.p6.map(x => x.gaps.findIndex(g => g.t === 'insert') + 1);
  const cnt = {}; pos.forEach(p => cnt[p] = (cnt[p] || 0) + 1);
  if (Math.max(...Object.values(cnt)) > 2) add('M-CHEN-VT', 'loi', 'câu chèn Part 6 ở chỗ ' + pos.join(',') + ' (cần rải, tối đa 2 đoạn cùng vị trí)');
  if (bang && bang.chen) { const all = [...bang.chen, ...pos]; const c2 = {}; all.forEach(p => c2[p] = (c2[p] || 0) + 1); const top = Math.max(...Object.values(c2)); if (top / all.length > 0.5) add('M-CHEN-VT-CHEO', 'nhac', 'tính cả các đề trước, câu chèn dồn một vị trí ' + top + '/' + all.length) }
  // 2. Chỗ thì Part 6 cùng khuôn
  const tense = d.p6.flatMap(x => x.gaps.filter(g => g.t === 'tense').map(g => low(g.a).split(' ')[0]));
  const tc = {}; tense.forEach(w => tc[w] = (tc[w] || 0) + 1);
  if (tense.length >= 3 && Math.max(...Object.values(tc)) >= 3) add('M-THI-KHUON', 'loi', 'chỗ thì Part 6 cùng mở đầu "' + Object.keys(tc).find(k => tc[k] >= 3) + '" ' + Math.max(...Object.values(tc)) + '/' + tense.length);
  // 3. Nhiễu / đáp án lặp trong Part 5 + Part 6
  const opt = {}; const ans = {};
  const reg = (id, o, a) => o.forEach(x => { const k = low(x).trim(); (opt[k] = opt[k] || []).push(id); if (x === a) (ans[k] = ans[k] || []).push(id) });
  d.p5.forEach((q, i) => reg(101 + i, q.o, q.a));
  d.p6.forEach((x, j) => x.gaps.forEach((g, i) => { if (g.t !== 'insert') reg(131 + j * 4 + i, g.o, g.a) }));
  for (const [k, ids] of Object.entries(opt)) { if (k.split(' ').length > 3) continue; if (ids.length > 1) add(ans[k] && ans[k].length && ids.length > ans[k].length ? 'M-NHIEU-DAP' : 'M-NHIEU-LAP', ans[k] && ans[k].length && ids.length > ans[k].length ? 'loi' : 'nhac', '"' + k + '" ở câu ' + ids.join(', ') + (ans[k] ? ' (đáp án câu ' + ans[k].join(',') + ')' : '')) }
  // 4. Chữ của đáp án Part 6 xuất hiện trong đoạn / tiêu đề
  d.p6.forEach((x, j) => x.gaps.forEach((g, i) => { if (g.t === 'insert') return; const a = low(g.a); const w = a.split(' ').filter(z => z.length > 4); const body = low((x.title || '') + ' ' + x.text.replace('{' + (i + 1) + '}', '')); const stem = s => s.slice(0, Math.max(5, s.length - 3)); for (const z of w) if (body.includes(stem(z))) add('M-P6-LO', 'nhac', 'câu ' + (131 + j * 4 + i) + ': gốc "' + stem(z) + '" của đáp án có trong đoạn / tiêu đề') }));
  // 5. og khớp phương án (bắt sửa phương án quên sửa lời giải)
  d.p5.forEach((q, i) => { if (!q.lg && !o.chot) return; const k = Object.keys((q.lg || {}).og || {}); if (k.sort().join('|') !== [...q.o].sort().join('|')) add('M-OG', 'loi', 'câu ' + (101 + i) + ' og không khớp 4 phương án') });
  d.p6.forEach((x, j) => x.gaps.forEach((g, i) => { if (g.t === 'insert' || (!g.lg && !o.chot)) return; const k = Object.keys((g.lg || {}).og || {}); if (k.sort().join('|') !== [...g.o].sort().join('|')) add('M-OG', 'loi', 'câu ' + (131 + j * 4 + i) + ' og không khớp') }));
  let n = 147; d.p7.forEach(s => s.qs.forEach(q => { const k = Object.keys((q.lg || {}).og || {}); const o = [q.a, ...q.w]; if ((q.lg || o.chot) && !/\[\d\]/.test(q.a) && k.sort().join('|') !== o.sort().join('|')) add('M-OG', 'loi', 'câu ' + n + ' og không khớp phương án'); n++ }));
  // 5b. Bảng sự thật: mỗi câu Part 7 (trừ câu chèn) ghi `sai` = { phương án sai: vì sao sai, dựa vào bài } TRƯỚC khi viết lời giải.
  n = 147; let thieuSai = 0; d.p7.forEach(s => s.qs.forEach(q => { if (!/^\[\d\]$/.test(q.a)) { const S = q.sai || {}; const ok = q.w.every(w => String(S[w] || '').trim().length >= 8); if (!ok) thieuSai++; else if (q.w.some(w => /^(sai|không đúng|không phải)\.?$/i.test(String(S[w]).trim()))) add('M-SAI', 'nhac', 'câu ' + n + ': lý do sai quá chung') } n++ }));
  if (thieuSai) add('M-SAI', d.moi ? 'loi' : 'nhac', thieuSai + ' câu Part 7 chưa có bảng sự thật `sai` (lý do từng phương án sai)');
  if (o.chot) { const thieuLg = [...d.p5.map(q => q.lg), ...d.p6.flatMap(x => x.gaps.map(g => g.lg)), ...d.p7.flatMap(s => s.qs.map(q => q.lg))].filter(x => !x).length; if (thieuLg) add('M-LG', 'loi', thieuLg + ' câu chưa có lời giải lg (đề đã chốt)') }
  // 5c. So với bản thiết kế (thiet-ke.mjs): Part 5 số câu mỗi dạng, Part 6 vị trí câu chèn, Part 7 loại văn bản / chuỗi loại câu hỏi / kiểu sai.
  if (o.tk) { const tk = o.tk; const c5 = {}; d.p5.forEach(q => c5[q.t] = (c5[q.t] || 0) + 1);
    for (const [k, v] of Object.entries(tk.p5)) if (Math.abs((c5[k] || 0) - v) > 1) add('M-TK-P5', 'loi', 'Part 5 dạng ' + k + ': ' + (c5[k] || 0) + ' câu, thiết kế ' + v);
    d.p6.forEach((x, i) => { const p = x.gaps.findIndex(g => g.t === 'insert') + 1; if (tk.p6[i] && p !== tk.p6[i].chen) add('M-TK-P6', 'loi', 'đoạn ' + (i + 1) + ' câu chèn ở {' + p + '}, thiết kế {' + tk.p6[i].chen + '}') });
    d.p7.forEach((s, i) => { const b = tk.p7[i]; if (!b) return; const qt = s.qs.map(q => q.qt || '?'); const want = b.cau.map(q => q.qt);
      // Thứ tự loại câu trong bộ đi theo vị trí câu chứa đáp án nên không so; đổi qua lại detail ↔ infer chỉ nhắc (ETS ~14 infer / đề, Đề 21 học được); khác loại khác (insert, not, syn, purpose) là lỗi.
      const srt = a => [...a].sort().join(','), ky = a => srt(a.filter(x => x !== 'detail' && x !== 'infer'));
      if (srt(qt) !== srt(want)) add('M-TK-P7', ky(qt) === ky(want) ? 'nhac' : 'loi', 'bộ ' + (i + 1) + ' loại câu hỏi ' + qt.join(',') + ' ≠ thiết kế ' + want.join(','));
      const code = s.qs.flatMap(q => Object.values(q.sai || {}).map(v => String(v).slice(0, 2))).sort().join(','); const wc = b.cau.flatMap(q => q.sai || []).sort().join(',');
      if (wc && code !== wc) add('M-TK-SAI', 'nhac', 'bộ ' + (i + 1) + ' kiểu sai ' + (code || 'chưa ghi mã') + ' ≠ thiết kế ' + wc) }) }
  // 5d. Phương án sai tuyệt đối: ETS: sai vì tuyệt đối ~0,2%, có từ tuyệt đối ~2,3% = ~4 / đề (đo 8 đề); Claude hay dùng nên đề bị đoán khi che bài.
  { const cd = d.p7.flatMap(s => s.qs.flatMap(q => q.w.filter(w => /\b(all|always|never|only|every|entirely|completely|any)\b/i.test(w)))); if (cd.length > 5) add('M-CD', 'nhac', cd.length + ' phương án sai Part 7 có từ tuyệt đối (ETS ~4 / đề): ' + cd.slice(0, 4).join(' | ')) }
  // 6. Chữ cũ còn sót trong lời giải (cần bản cũ)
  if (cu) { const oldT = new Set(words(allText(cu))); const newT = new Set(words(allText(d))); const gone = [...oldT].filter(w => w.length > 4 && !newT.has(w));
    const lgText = JSON.stringify([d.p5.map(q => [q.why, q.lg]), d.p6.map(x => x.gaps.map(g => [g.why, g.lg])), d.p7.map(s => s.qs.map(q => [q.why, q.lg]))]).toLowerCase();
    const sot = gone.filter(w => new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '') + '([^a-z]|$)').test(lgText)); /* nguyên từ: 'reserved' trong 'preserved' không tính */ if (sot.length) add('M-SOT', 'loi', 'chữ đã bỏ khỏi đề nhưng còn trong lời giải: ' + sot.slice(0, 15).join(', ')) }
  // 7. Bộ nhiều văn bản phải có câu đối chiếu x:1
  d.p7.forEach(s => { if (s.docs.length > 1 && !s.qs.some(q => q.x)) add('M-X', 'loi', s.id + ': bộ nhiều văn bản không có câu đối chiếu x:1') });
  // 8. Số câu suy luận / indicated
  const qs = d.p7.flatMap(s => s.qs.map(q => low(q.q)));
  const sug = qs.filter(q => /suggested|most likely|concluded|implied|inferred/.test(q)).length; const ind = qs.filter(q => /indicated|stated|true about|according to/.test(q)).length;
  if (sug > 14) add('M-SUY', 'nhac', 'câu suggested / most likely: ' + sug + ' (ETS ~12)');
  if (ind < 8) add('M-IND', 'nhac', 'câu indicated / according to: ' + ind + ' (cần ≥ 8)');
  // 9. Thứ tự câu hỏi theo ev trong bộ một văn bản
  n = 147; const tt = []; d.p7.forEach(s => { const T = s.docs.map(y => y.text).join('\n'); let last = -1; s.qs.forEach(q => { if (s.docs.length === 1 && q.ev && !/\[\d\]/.test(q.a) && !/purpose|mainly|why .* (written|sent)/i.test(q.q)) { const p = T.indexOf(q.ev); if (p >= 0 && p < last) tt.push(n); if (p >= 0) last = Math.max(last, p) } n++ }) });
  if (tt.length > 3) add('M-THU-TU', 'nhac', tt.length + ' câu không theo thứ tự bài (ETS 0–2 / đề): ' + tt.join(', '));
  // 10. Tên: gần giống trong đề và với đề trước
  // tên riêng đầu (Carla, Martin) và từ địa danh chung (Harbor, Riverside) lặp giữa các đề là bình thường: không tính TRÙNG HẲN
  const GEN = new Set(['harbor', 'riverside', 'dental', 'quarry', 'lakeside', 'hillside', 'downtown', 'northside', 'southside', 'eastside', 'westside', 'midtown', 'uptown', 'bayside', 'parkside', 'seaside']);
  const laTen1 = (ten, h) => { const w = String(ten).replace(/^(Mr|Ms|Mrs|Dr)\. /, '').split(' '); return w.length >= 2 && w[0] === h && laTen(w[1]) && !GEN.has(w[1].toLowerCase()) && !/^Caf/.test(w[1]) };
  const TEN1 = new Set(names(allText(d)).filter(n => { const w = n.split(' '); return w.length >= 2 && laTen(w[1]) && !GEN.has(w[1].toLowerCase()) && !/^Caf/.test(w[1]) }).map(n => n.split(' ')[0]));
  const T = allText(d); const ns = names(T); const H = [...new Set(ns.flatMap(hos))];
  for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) if (H[i].slice(0, 4) === H[j].slice(0, 4)) add('M-TEN-GAN', 'nhac', 'tên gần giống trong đề: ' + H[i] + ' / ' + H[j]);
  if (bang) { const B = new Map(bang.ten.map(x => [x.ho.slice(0, 4).toLowerCase(), x])); for (const h of H) { const b = B.get(h.slice(0, 4).toLowerCase()); if (b) { const hn = !GEN.has(h.toLowerCase()) && !TEN1.has(h) && bang.ten.find(x => x.ho.toLowerCase() === h.toLowerCase() && !laTen1(x.ten, h)); if (hn) add('M-TEN-TRUNG', 'nhac', 'TRÙNG HẲN "' + h + '" = "' + hn.ten + '" (' + hn.de + '): đổi tên (Đề 21: Westbrook, Fenwick, Pike, Marlowe… lọt qua lượt soát)'); else add('M-TEN-CU', 'nhac', '"' + h + '" gần "' + b.ho + '" (' + b.de + ')') } } }
  // 10b. Tên Part 5 dùng lại ở Part 6–7 (sổ 5.4; Đề 21: 8 tên, do thợ Part 5 và Part 7 chạy song song cùng danh sách)
  { const h5 = new Set(names(d.p5.map(q => q.s).join('\n')).map(ho).filter(laTen)); const r = allText({ p5: [], p6: d.p6, p7: d.p7 }); const lap = [...h5].filter(h => new RegExp('\\b' + h + '\\b').test(r)); if (lap.length) add('M-TEN-LAP', 'nhac', 'tên Part 5 dùng lại ở Part 6–7: ' + lap.join(', ')) }
  // 10c. Giới tính lệch: câu hỏi / phương án nói Mr. X mà dùng she / her (hoặc Ms. X với he / his) (Đề 21 câu 183, 185)
  n = 147; d.p7.forEach(s => s.qs.forEach(q => { /* chỉ câu hỏi + từ đầu phương án: "the only place she visited" có thể nói người khác */ const t = [q.q, ...[q.a, ...q.w].map(x => String(x).split(' ')[0])].join(' '); const m = /\b(Mr|Ms|Mrs)\.\s[A-Z]/.exec(q.q); if (m) { const nam = m[1] === 'Mr'; if (nam ? /\b(she|her|hers|herself)\b/i.test(t) : /\b(he|him|his|himself)\b/i.test(t)) add('M-GIOI', 'loi', 'câu ' + n + ': ' + m[0] + '… nhưng dùng đại từ giới tính khác') } n++ }));
  // 11. Hãng thật, e-mail không khớp
  const tl = low(T); BRAND.forEach(b => { if (new RegExp('\\b' + b + '\\b').test(tl)) add('M-HANG', 'loi', 'tên có thật: ' + b) });
  for (const m of T.matchAll(/[\w.]+@([\w-]+)\./g)) { const dom = m[1].toLowerCase(); if (!tl.replace(/[^a-z]/g, '').includes(dom.replace(/[^a-z]/g, '').slice(0, 6))) add('M-MAIL', 'nhac', 'e-mail @' + dom + ' không khớp tên nào trong đề') }
  // 12. Cụm quen tay
  CUM_CU.forEach(c => { if (tl.includes(c)) add('M-CUM', 'nhac', 'cụm quen tay: "' + c + '"') });
  // 13. Nhãn tình huống: đề mới ghi `tinh` ở mỗi đoạn Part 6 / bộ Part 7 ("loại việc · chủ đề · chi tiết phụ").
  // Máy KHÔNG so được nội dung bài (đo 4/12/2026: cặp lặp thật giống 0,13–0,15, lẫn cặp không lặp 0,10–0,16), nên so nhãn.
  const UT = [...d.p6, ...d.p7]; const thieuTinh = UT.filter(x => !x.tinh).length;
  if (thieuTinh) add('M-TINH-THIEU', bang && bang.moi ? 'loi' : 'nhac', thieuTinh + ' đoạn / bộ chưa có nhãn tình huống `tinh`');
  const tags = UT.filter(x => x.tinh).map(x => ({ id: x.id, k: tagKw(x.tinh), t: x.tinh }));
  const mt = v => v >= 0.34 ? 'loi' : 'nhac';
  for (let i = 0; i < tags.length; i++) for (let j = i + 1; j < tags.length; j++) { const v = J(tags[i].k, tags[j].k); if (v >= 0.2) add('M-TINH', mt(v), '(' + v.toFixed(2) + ') ' + 'trong đề: ' + tags[i].id + ' "' + tags[i].t + '" ≈ ' + tags[j].id + ' "' + tags[j].t + '"') }
  if (bang) for (const a of tags) for (const b of bang.tinh.filter(b => b.nhan)) { const v = J(a.k, tagKw(b.nhan)); if (v >= 0.2) add('M-TINH', mt(v), '(' + v.toFixed(2) + ') ' + a.id + ' "' + a.t + '" ≈ ' + b.de + ' ' + b.id + ' "' + b.nhan + '"') }
  // 14. Đáp án Part 5 trùng đề trước
  if (bang) { const S = new Set(bang.p5.map(low)); const tr = d.p5.filter(q => S.has(low(q.a))).map(q => q.a); if (tr.length > 6) add('M-P5-CU', 'loi', 'đáp án Part 5 trùng đề trước ' + tr.length + '/30'); else if (tr.length) add('M-P5-CU', 'nhac', 'đáp án Part 5 trùng đề trước: ' + tr.join(', ')) }
  return R;
}
