// node bang-chung.mjs 17=deA.json 18=deB.json ... → bang-chung.json: tên, tình huống, đáp án Part 5, vị trí câu chèn của các đề Claude đã soạn.
// Chỉ ghi tóm tắt (tên, tiêu đề, từ khoá), không ghi nội dung đề. Đề mới đọc bảng này trước khi dàn đề; kiem.mjs dùng để so.
import fs from 'node:fs';import { names, ho, hos, laTen, allText, units, keyw } from './luat-moi.mjs';
let NHAN = {}; try { NHAN = JSON.parse(fs.readFileSync(new URL('./nhan-cu.json', import.meta.url))) } catch (e) {}
let out = { ten: [], tinh: [], p5: [], chen: [], ghi: 'Bảng dùng chung các đề Claude soạn (tóm tắt). Dựng lại: node bang-chung.mjs N=de.json ... · thêm một đề vào bảng cũ: node bang-chung.mjs --them N=de.json' };
const AR = process.argv.slice(2), THEM = AR[0] === '--them'; if (THEM) { AR.shift(); const o = JSON.parse(fs.readFileSync(new URL('./bang-chung.json', import.meta.url))); const bo = AR.map(a => 'Đề ' + a.split('=')[0]); const keep = (o.p5de || []).map(t => !bo.includes(t)); const ci = []; let k = 0; (o.p5de || []).forEach((t, i) => { if (i % 30 === 0) ci.push(t) }); out = { ...o, ten: o.ten.filter(x => !bo.includes(x.de)), tinh: o.tinh.filter(x => !bo.includes(x.de)), p5: o.p5.filter((x, i) => keep[i]), p5de: o.p5de.filter((x, i) => keep[i]), chen: o.chen.filter((x, i) => !bo.includes(ci[Math.floor(i / 4)])) } }
for (const a of AR) { const [de, f] = a.split('='); const d = JSON.parse(fs.readFileSync(f, 'utf8')); const tag = 'Đề ' + de;
  const seen = new Set(); for (const n of names(allText(d))) for (const h of hos(n)) { if (!seen.has(h)) { seen.add(h); out.ten.push({ ho: h, ten: n, de: tag }) } }
  for (const u of units(d)) { const src = [...d.p6, ...d.p7].find(x => x.id === u.id) || {}; out.tinh.push({ de: tag, id: u.id, part: u.part, kind: u.kind, title: u.title.slice(0, 80), dau: u.text.split(/(?<=[.!?])\s/)[0].slice(0, 140), nhan: src.tinh || NHAN[u.id] || '' }) }
  d.p5.forEach(q => { out.p5.push(q.a); (out.p5de = out.p5de || []).push(tag) }); d.p6.forEach(x => out.chen.push(x.gaps.findIndex(g => g.t === 'insert') + 1)); }
fs.writeFileSync(new URL('./bang-chung.json', import.meta.url), JSON.stringify(out));
console.log('tên', out.ten.length, '· tình huống', out.tinh.length, '· đáp án P5', out.p5.length);
