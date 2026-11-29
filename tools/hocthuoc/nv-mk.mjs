// node tools/hocthuoc/nv-mk.mjs content/hocthuoc/nv-src/bNNNN.mjs  → content/hocthuoc/baiN.js + baiN.in.json (chạy ở gốc repo)
import fs from 'node:fs';
const D = (await import(new URL(process.argv[2], 'file://' + process.cwd() + '/').href)).default, n = D.n, L = D.L;
const B = { meta: D.meta, L, IPA: D.IPA.map(x => x.split('|')), STR: D.STR, LK: D.LK, INT: D.INT, PAU: D.PAU, EL: D.EL, VNK: D.VNK, VNY: D.VNY, CUM: D.CUM, EXQ: D.EXQ, NEWQ2: D.NEWQ2, MU: D.MU };
fs.writeFileSync(`content/hocthuoc/bai${n}.js`, `// 🎤 TOEIC Nói – Viết · ${D.meta.de} (đặc tả 023, v226): đề + bài mẫu tự soạn, không chép đề ETS\nconst BAI${n} = ${JSON.stringify(B, null, 1)};\n`);
fs.writeFileSync(`content/hocthuoc/bai${n}.in.json`, JSON.stringify({ n, nguon: '🎤 TOEIC Nói – Viết · bài tự soạn', id: D.id, muc: 'nv', chu: D.meta.nv.chu, dang: D.meta.dang, kind: D.kind, title: D.title || '', ...((D.p2 || D.meta.p2) ? { p2: D.p2 || D.meta.p2 } : {}), g: null, L: L.map(l => [l[0], l[1], '', l[3]]), exq: [] }, null, 1));
console.log('ghi bài', n);
