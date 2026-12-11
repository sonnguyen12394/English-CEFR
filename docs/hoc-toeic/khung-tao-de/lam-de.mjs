// node docs/hoc-toeic/khung-tao-de/lam-de.mjs <bước> NN S [X] [thêm]
// Gom mọi việc MÁY của một đề Đọc mới vào vài lệnh, chỉ in kết luận (để phiên chính ít lượt, ít token). Từ Đề 24 (7/12/2026).
//   NN = số đề, S = thư mục scratchpad của phiên, X = chữ tệp nguồn (S/de-moi/deX.json; Đề 23 = G, Đề 24 = H…).
// Bước (theo thứ tự LOI-GIAO.md):
//   khoi NN S            dựng thư mục S (tudien, kt, deNN, soatNN), chép script từ repo, thiết kế đề, liệt kê tệp Sổ luyện còn thiếu
//   gop  NN S X          gộp phần A + B → deX.json, kiem, chuyển + phiếu giải mù / che bài, đo lặp + vốn từ
//   cham NN S [r2]       chấm tra-gm.json / tra-kb.json (thư mục S/deNN hoặc S/deNN/r2)
//   sua  NN S X tệp.json áp danh sách sửa của thợ soát, kiem --cu, dựng phiếu thử lại (chỉ bài có câu đã sửa) ở S/deNN/r2
//   chot NN S X          kiem --chot, chuyển sang Sổ luyện, gợi ý luật Part 5–6, từ còn thiếu, đo lặp + vốn từ
//   luat NN S [ghi]      in gợi ý luật (S/deNN/luat-goi-y.json); "ghi": nạp S/deNN/luat-NN.json (đã duyệt) vào luat-de.json + gắn
//   dang NN S X          thêm NN vào danh sách các trang, dựng khung, thử trang, chép luật + script về repo, cập nhật bảng chung
// Không ghi nội dung đề vào repo (Đề 9–16 là đề ETS riêng; Đề 17+ chỉ ở Sổ luyện / scratchpad).
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const K = path.dirname(new URL(import.meta.url).pathname), R = path.resolve(K, '../../..'), TD = path.join(K, '../tudien');
const [, , B, NNs, S0, X, extra] = process.argv; const NN = +NNs;
if (!B || !NN || !S0) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).join('\n')); process.exit(1) }
const S = path.resolve(S0), V = path.join(S, 'so-luyen/v2'), DN = path.join(S, 'de' + NN);
const run = (cmd, args, cwd = S, ok = false) => { try { return execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64e6 }) } catch (e) { if (ok) return (e.stdout || '') + (e.stderr || ''); console.log('✗', cmd, args.join(' '), '\n', ((e.stdout || '') + (e.stderr || '')).slice(-2000)); process.exit(1) } };
const node = (f, a, cwd, ok) => run('node', [f, ...a], cwd, ok);
const J = f => JSON.parse(fs.readFileSync(f, 'utf8')), W = (f, o) => fs.writeFileSync(f, typeof o === 'string' ? o : JSON.stringify(o, null, 1));
const src = () => { if (!X) { console.log('cần X (chữ tệp nguồn)'); process.exit(1) } return path.join(S, 'de-moi', 'de' + X + '.json') };
const tail = (s, n) => s.trim().split('\n').slice(-n).join('\n');
const pick = (s, re) => s.split('\n').filter(l => re.test(l)).join('\n');
const kiem = (f, more = []) => { const o = node(path.join(K, 'kiem.mjs'), [f, '--de', '' + NN, '--tk', path.join(DN, 'thiet-ke-' + NN + '.json'), ...more], K, true);
  const loi = o.split('\n').filter(l => /✗|LỖI|lỗi:|^\s*· [A-Z]-[A-Z-]+.*(lỗi)/.test(l) && !/0 lỗi/.test(l)); console.log('kiem:', pick(o, /Khuôn lệch|Luật mới|✗/) || tail(o, 3)); return { o, loi } };
const do2 = f => { // đo lặp + vốn từ một tệp Sổ luyện deNN.json
  const a = node('tudien/lap2.mjs', [f], S, true), b = node('tudien/vontu.mjs', [f], S, true);
  console.log(pick(a, /ngưỡng/).replace(/ · ngưỡng/g, ' ·'), '\n' + tail(b, 1)) };
const quanh = (q, u) => { // chữ trước / sau chỗ trống
  let t = q.s || ''; if (u && u.p === 6) { const i = u.qs.indexOf(q) + 1; t = (u.text || '').replace('{' + i + '}', '-------').replace(/\{\d\}/g, '___') }
  const i = t.indexOf('-------'); const tr = t.slice(0, i).trim().split(/\s+/), sa = t.slice(i + 7).trim().split(/\s+/);
  return { p: (tr[tr.length - 1] || '').toLowerCase().replace(/[^a-z']/g, ''), p2: (tr[tr.length - 2] || '').toLowerCase(), n: (sa[0] || '').toLowerCase().replace(/[^a-z]/g, '') } };
const GR = new Set(['form', 'verb', 'det', 'prep', 'pron', 'conj', 'struct', 'p6tense', 'p6conn']);
const CONJ = { 'cn:tg': ['as soon as', 'before', 'after', 'when', 'whenever', 'until', 'once', 'by the time', 'while', 'as of'], 'cn:dk': ['if', 'unless', 'provided that', 'providing that', 'on condition that', 'as long as', 'in case', 'only if', 'in the event that'],
  'cn:doi': ['although', 'though', 'even though', 'whereas', 'despite', 'in spite of', 'however', 'nevertheless', 'nonetheless', 'instead', 'even so', 'on the other hand', 'yet'], 'cn:vi': ['because', 'since', 'because of', 'due to', 'owing to', 'as', 'given that', 'now that'],
  'cn:md': ['so that', 'in order to', 'in order that', 'so as to'], 'cn:kq': ['therefore', 'as a result', 'consequently', 'thus', 'accordingly', 'hence'], 'cn:them': ['in addition', 'moreover', 'furthermore', 'besides', 'additionally', 'also', 'likewise', 'similarly'], 'cn:vt': ['where', 'wherever', 'as if', 'as though'] };
const PRON = { 'dl:pt': /^(him|her|them|it|our|your|my)sel(f|ves)$/, 'dl:qn': /^(who|whom)$/, 'dl:qv': /^(which|that)$/, 'dl:qs': /^whose$/, 'dl:ds': /^(mine|hers|theirs|ours|yours)$/, 'dl:ss': /^(his|her|their|its|our|your|my)$/, 'dl:tn': /^(him|them|us|me)$/, 'dl:cn': /^(he|she|they|we|i)$/,
  'dl:lo': /^(neither|either|both|none|most|several|all|some|any|each)$/, 'dl:l1': /^(every|each|another|either|neither)$/, 'dl:ln': /^(many|few|a few|several|both|a number of)$/, 'dl:lk': /^(much|little|a little|an amount of)$/ };
const DET = /^(the|a|an|his|her|their|its|our|your|my|this|that)$/, PREP = /^(of|in|on|for|to|with|by|at|from|about|without|after|before|during|under|over|among|between|through)$/, CHU = /^(all|each|many|these|those|several|some|any|every|few|no)$/, BE = /^(is|are|was|were|be|been|being|am|seem|seems|seemed|become|became|becomes|remain|remains|remained|appear|appears|feel|look|looks)$/;
const goiY = (q, u) => { const a = String(q.a).toLowerCase().trim(), { p, p2, n } = quanh(q, u), ty = q.ty;
  if (ty === 'conj' || ty === 'p6conn') { for (const [k, v] of Object.entries(CONJ)) if (v.includes(a)) return k; return '?' }
  if (ty === 'pron' || ty === 'det') { if (n === 'of' && PRON['dl:lo'].test(a)) return 'dl:lo'; for (const [k, re] of Object.entries(PRON)) if (re.test(a)) return k; return '?' }
  if (ty === 'prep') return /^(ahead of|under|on behalf of|in charge of|in advance|according to|regardless of)$/.test(a) ? 'ch:E' : 'ch:F?';
  if (ty === 'struct') return /\b(more|less|-er)\b|er than/.test(a) ? 'ct:shon' : /most|est$/.test(a) ? 'ct:snhat' : 'ct:?';
  if (ty === 'verb' || ty === 'p6tense') { if (/^will have|^had \w+/.test(a)) return 'dt:hth'; if (/\b(be|been|being|is|are|was|were)\s+\w+(ed|en|wn|lt|nt)$/.test(a) || /\b(be|been)\s+\w+$/.test(a) && !/able to$/.test(a)) return 'dt:bd';
    if (/^(has|have)\s/.test(a)) return 'dt:htht'; if (/^(will|shall)\s/.test(a)) return 'dt:tl'; if (/^to\s/.test(a)) return 'dt:to'; if (/ing$/.test(a)) return /^(is|are|am|was|were)$/.test(p) ? 'dt:td' : 'dt:ing';
    if (/^(will|can|must|should|may|might|could|would|to)$/.test(p)) return 'g:modal'; if (/ed$/.test(a)) return 'dt:qd'; return 'dt:hd' }
  if (ty === 'form') { const ly = /ly$/.test(a) && !/(ly|ily)$/.test(a.replace(/ly$/, '')) || /ly$/.test(a);
    if (ly) return /(ed|en|able|ive|ful|ous|al|ent|ant|ic|ible|ing)$/.test(n) && !PREP.test(n) ? 'g:truocA' : 'g:sauV';
    const nn = /(tion|sion|ment|ness|ity|ance|ence|ship|ure|ism|age|ery|ry|cy|th|sis)$/.test(a) || /(er|or|ist|ant|ee)s?$/.test(a) && !/(ent|ant)$/.test(a);
    if (/(ed|ing)$/.test(a) && BE.test(p)) return 'nh:edng';
    if (nn) return /(er|or|ist|ee)s?$/.test(a) ? 'nh:nguoi?' : DET.test(p) || p.endsWith("'s") || p2.endsWith("'s") ? 'g:mao' : PREP.test(p) ? 'g:gioi' : CHU.test(p) ? 'g:chu' : 'g:tn';
    if (BE.test(p)) return 'g:sauBe'; return 'g:truocN' }
  return '' };
const scramble = (deF, qs, out) => { // phiếu giải mù chỉ gồm bài có câu trong qs
  const d = J(deF); let t = 'PHIẾU GIẢI MÙ (thử lại) · Đọc như thí sinh. Chọn phương án đúng; thấy 2 phương án đều được hoặc không có phương án đúng thì ghi vào "hai" / "ghi".\n', k = 0;
  for (const u of d.u) { if (!u.qs.some(q => qs.has(q.n))) continue; t += '\n';
    if (u.p === 6) t += '--- Part 6 · ' + (u.kind || '') + ' · ' + (u.title || '') + '\n' + u.text.replace(/\{(\d)\}/g, (m, i) => '(' + u.qs[i - 1].n + ')') + '\n';
    if (u.p === 7) t += '--- Part 7 · ' + (u.kind || '') + '\n' + u.docs.map(x => (x.title ? x.title + '\n' : '') + x.text).join('\n\n---\n\n') + '\n';
    for (const q of u.qs) { t += '\n' + q.n + '. ' + (q.q || q.s || '') + '\n' + q.o.map((x, i) => '  (' + 'ABCD'[i] + ') ' + x).join('\n') + '\n'; k++ } }
  W(out, t); return k };
const doiDS = (f, re, rep) => { if (!fs.existsSync(f)) return 'thiếu ' + path.basename(f); const s = fs.readFileSync(f, 'utf8'), t = s.replace(re, rep); if (t !== s) W(f, t); return t !== s ? 'đã thêm' : 'đã có / không khớp' };

if (B === 'khoi') {
  for (const d of ['tudien', 'kt', 'de-moi', 'de' + NN, 'soat' + NN, 'so-luyen/v2']) fs.mkdirSync(path.join(S, d), { recursive: true });
  for (const f of fs.readdirSync(TD)) if (/\.(mjs|json)$/.test(f) && f !== 'nhap-mau.mjs') fs.copyFileSync(path.join(TD, f), path.join(S, 'tudien', f));
  W(path.join(S, 'tudien', 'nhap' + NN + '.mjs'), fs.readFileSync(path.join(TD, 'nhap-mau.mjs'), 'utf8').replace(/NN/g, NN));
  for (const f of ['tpl.html', 'build.mjs', 'wrap.py', 'md.mjs']) fs.copyFileSync(path.join(K, f), path.join(S, 'kt', f));
  W(path.join(S, 'kt/wrap.py'), fs.readFileSync(path.join(S, 'kt/wrap.py'), 'utf8').replace(/^D=.*$/m, "D='" + S + "/'"));
  node(path.join(K, 'thiet-ke.mjs'), ['' + NN], DN); W(path.join(DN, 'da-dung.txt'), node(path.join(K, 'dan-de.mjs'), [], K, true));
  const can = ['index.html', 'tuvung.json', 'lotrinh.json', 'khung-tao-de.html', 'tu-loi.json', 'so-loi.json', ...Array.from({ length: NN - 3 }, (_, i) => 'de' + (i + 3) + '.json')];
  const ten = f => f === 'index.html' ? 'so-luyen-toeic.html' : f, thieu = can.filter(f => !fs.existsSync(path.join(V, ten(f))));
  console.log('✓ S/tudien, S/kt, S/de' + NN + ' (thiet-ke-' + NN + '.json, da-dung.txt: tình huống / tên / đáp án các đề trước).');
  if (thieu.length) console.log('Còn thiếu ở S/so-luyen/v2 → Artifact read (url Sổ luyện, paths ' + JSON.stringify(thieu) + ') vào thư mục mặc định, rồi chép cả thư mục vào', V, '; index.html đổi tên thành so-luyen-toeic.html. Xong chạy lại bước khoi.');
  else console.log('✓ Sổ luyện đủ tệp. Bước sau: viết S/de' + NN + '/phieu' + NN + '.json rồi `node', path.join(K, 'dan-de.mjs'), 'phieu.json`.');
}
else if (B === 'gop') { const f = src(), A = path.join(S, 'de-moi', 'de' + X + '.phanA.json'), Bf = path.join(S, 'de-moi', 'de' + X + '-p7b.json');
  if (fs.existsSync(A) && fs.existsSync(Bf)) { const a = J(A), b = J(Bf); a.p7 = [...a.p7.filter(s => !b.p7.some(t => t.id === s.id)), ...b.p7]; a.moi = true; W(f, a); console.log('gộp:', a.p5.length, 'câu P5 ·', a.p6.length, 'đoạn P6 ·', a.p7.length, 'bộ P7') }
  const k = kiem(f); const out = path.join(DN, 'de' + NN + '.json'); node(path.join(K, 'chuyen.mjs'), [f, '' + NN, out, path.join(DN, 'phieu-gm.txt'), 'chon'], K); node(path.join(K, 'kb.mjs'), [out, path.join(DN, 'phieu-kb.txt')], K);
  console.log('phiếu: S/de' + NN + '/phieu-gm.txt (bỏ P5 từ vựng), phieu-kb.txt'); do2(out); if (k.loi.length) console.log('⚠️ còn lỗi kiem: sửa trước khi giao thử.') }
else if (B === 'cham') { const dir = path.join(DN, X || ''), d = J(fs.existsSync(path.join(dir, 'de' + NN + '.json')) ? path.join(dir, 'de' + NN + '.json') : path.join(DN, 'de' + NN + '.json')), A = {};
  d.u.forEach(u => u.qs.forEach(q => A[q.n] = 'ABCD'[q.o.indexOf(q.a)]));
  const gm = path.join(dir, 'tra-gm.json'), kb = path.join(dir, 'tra-kb.json');
  if (fs.existsSync(gm)) { const g = J(gm), sai = Object.keys(g.chon).filter(n => g.chon[n] !== A[n]); console.log('giải mù', Object.keys(g.chon).length - sai.length + '/' + Object.keys(g.chon).length, sai.length ? '· sai: ' + sai.map(n => n + '(' + g.chon[n] + '≠' + A[n] + ')').join(' ') : '');
    for (const k of ['hai', 'ghi']) if (g[k] && Object.keys(g[k]).length) console.log(k + ':', Object.entries(g[k]).map(([n, v]) => n + ': ' + String(v).slice(0, 160)).join('\n  ')) }
  if (fs.existsSync(kb)) { const c = J(kb).chon, ok = Object.keys(c).filter(n => c[n] === A[n]); console.log('che bài', ok.length + '/' + Object.keys(c).length, Math.round(ok.length / Object.keys(c).length * 100) + '% (đích ≤ 70%; đo lại tối đa 1 lần, sai số ±6%) · đoán đúng:', ok.join(',')) } }
else if (B === 'sua') { const f = src(), L = extra; if (!L) { console.log('cần tệp sửa'); process.exit(1) }
  fs.copyFileSync(f, f.replace(/\.json$/, '.truoc-' + path.basename(L, '.json') + '.json'));
  console.log(tail(node(path.join(K, 'ap-sua.mjs'), [f, path.resolve(L)], K, true), 4));
  kiem(f, ['--cu', f.replace(/\.json$/, '.truoc-sua.json')]); const r2 = path.join(DN, 'r2'); fs.mkdirSync(r2, { recursive: true });
  const out = path.join(r2, 'de' + NN + '.json'); node(path.join(K, 'chuyen.mjs'), [f, '' + NN, out, path.join(r2, 'phieu-full.txt')], K); node(path.join(K, 'kb.mjs'), [out, path.join(r2, 'phieu-kb.txt')], K);
  const qs = new Set(J(path.resolve(L)).map(x => +x.cau)); const k = scramble(out, qs, path.join(r2, 'phieu-gm.txt'));
  console.log('phiếu thử lại: S/de' + NN + '/r2/phieu-gm.txt (' + k + ' câu, ' + qs.size + ' câu đã sửa) + phieu-kb.txt'); do2(out) }
else if (B === 'chot') { const f = src(); kiem(f, ['--chot']); const out = path.join(V, 'de' + NN + '.json');
  node(path.join(K, 'chuyen.mjs'), [f, '' + NN, out, path.join(DN, 'phieu-cuoi.txt')], K); console.log('→ S/so-luyen/v2/de' + NN + '.json');
  const th = node('tudien/thieu.mjs', [], S, true); console.log(pick(th, new RegExp('Đề ' + NN + ' ')) || 'thieu.mjs chưa có Đề ' + NN + ' trong danh sách (chạy bước dang trước hoặc thêm tay)');
  B2(); do2(out) }
else if (B === 'luat') B2(X === 'ghi');
else if (B === 'dang') { const f = src(), p = NN - 1;
  const re = new RegExp('(\\b' + p + ')\\]', 'g');
  console.log('danh sách đề:', ['kt/build.mjs', 'kt/tpl.html', 'tudien/thieu.mjs', 'so-luyen/v2/so-luyen-toeic.html'].map(x => x + ' ' + doiDS(path.join(S, x), re, '$1,' + NN + ']')).join(' · '));
  console.log('chữ trên trang:', doiDS(path.join(V, 'so-luyen-toeic.html'), new RegExp('17–' + p + '\\b', 'g'), '17–' + NN), '·', doiDS(path.join(V, 'so-luyen-toeic.html'), new RegExp('Đề 9–' + p + ' \\(', 'g'), 'Đề 9–' + NN + ' ('));
  console.log(tail(node('build.mjs', [], path.join(S, 'kt')), 1), tail(run('python3', ['wrap.py'], path.join(S, 'kt'), true) || 'wrap ok', 1));
  console.log(tail(node(path.join(K, 'thu-trang.cjs'), [V, '' + NN], S, true), 5));
  fs.copyFileSync(path.join(S, 'tudien/luat-de.json'), path.join(TD, 'luat-de.json')); fs.copyFileSync(path.join(S, 'tudien/thieu.mjs'), path.join(TD, 'thieu.mjs'));
  for (const x of ['build.mjs', 'tpl.html']) fs.copyFileSync(path.join(S, 'kt', x), path.join(K, x));
  console.log(tail(node(path.join(K, 'bang-chung.mjs'), ['--them', NN + '=' + f], K), 1));
  console.log('Đã chép về repo: tudien/luat-de.json, tudien/thieu.mjs, khung build.mjs + tpl.html, bang-chung.json. Còn: Artifact publish (url Sổ luyện, root', V + ', files de' + NN + '.json, tuvung.json, khung-tao-de.html; tệp chưa đọc thì read trước), ghi §4b, commit.') }
else { console.log('bước không có:', B); process.exit(1) }

function B2(ghi) { // gợi ý / ghi luật Part 5–6
  const out = path.join(V, 'de' + NN + '.json'), d = J(fs.existsSync(out) ? out : path.join(DN, 'de' + NN + '.json')), G = {}, rows = [];
  for (const u of d.u) if (u.p !== 7) for (const q of u.qs) if (GR.has(q.ty)) { const g = goiY(q, u); G[q.n] = g; rows.push(q.n + ' ' + q.ty.padEnd(7) + ' ' + String(q.a).slice(0, 34).padEnd(34) + ' → ' + g) }
  W(path.join(DN, 'luat-goi-y.json'), G);
  if (!ghi) { console.log('Gợi ý luật (' + rows.length + ' câu ngữ pháp; "?" = cần chọn tay; luật ở so-luyen/v2/lotrinh.json):\n' + rows.join('\n'));
    console.log('Duyệt rồi ghi S/de' + NN + '/luat-' + NN + '.json {"101":"cn:tg",…} (13–16 luật khác nhau), chạy: lam-de.mjs luat', NN, S, 'ghi'); return }
  const f = path.join(DN, 'luat-' + NN + '.json'), M = J(fs.existsSync(f) ? f : path.join(DN, 'luat-goi-y.json'));
  const bad = Object.entries(M).filter(([, v]) => !v || v.includes('?')); if (bad.length) { console.log('còn luật chưa chọn:', bad.map(x => x[0]).join(',')); process.exit(1) }
  const LD = path.join(S, 'tudien/luat-de.json'), L = J(LD); L[NN] = M; fs.writeFileSync(LD, JSON.stringify(L));
  console.log('ghi', Object.keys(M).length, 'câu ·', new Set(Object.values(M)).size, 'luật khác nhau (13–16)'); console.log(pick(node('tudien/luat.mjs', [], S, true), new RegExp(' ' + NN + ' |^ổn|LUẬT KHÔNG')) || 'luat.mjs: Đề ' + NN + ' ổn') }
