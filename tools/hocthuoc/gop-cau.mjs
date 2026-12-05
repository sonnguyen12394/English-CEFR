// node tools/hocthuoc/gop-cau.mjs N "1,2;3,4;6,7"  — gộp các dòng L bị cắt sau Dr./Mr.
// v225: bộ tách câu của tệp giọng (build-audio.py) cắt sau "Dr." / "Mr." → gộp dòng L, nối các trường theo dòng, ghép tệp giọng bằng ffmpeg. Sau đó chép L mới vào baiN.in.json.
import fs from 'node:fs'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process';
const n = +process.argv[2], groups = process.argv[3].split(';').map(g => g.split(',').map(Number));
const f = `content/hocthuoc/bai${n}.js`, src = fs.readFileSync(f, 'utf8');
const m = src.match(/const (BAI\d+)\s*=/); const ctx = {}; vm.runInNewContext(src.replace(m[0], 'globalThis.X ='), ctx); const B = ctx.X;
const norm = t => String(t).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().replace(/[.,;:]+$/, '').toLowerCase();
const key = t => { let h = 0x811c9dc5; for (const ch of norm(t)) for (let i = 0; i < ch.length; i++) { h ^= ch.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return 'a' + h.toString(16).padStart(8, '0'); };
const N = B.L.length, map = []; const plan = []; let k = 0;
for (let i = 0; i < N; i++) { const g = groups.find(g => g[0] === i); if (g) { plan.push(g); g.forEach(j => map[j] = k); k++; i = g[g.length - 1]; } else { plan.push([i]); map[i] = k++; } }
const wc = i => B.IPA[i].length;
const shiftIdx = (arr, off) => arr.map(e => Array.isArray(e) ? [e[0] + off, ...e.slice(1)] : e + off);
const out = { ...B };
out.L = plan.map(g => { if (g.length === 1) return B.L[g[0]];
  const t = g.map(j => B.L[j][1]).join(' '), vi = g.map(j => B.L[j][2]).join(' ');
  const clips = g.map(j => B.L[j][3]).filter(Boolean); let c = '';
  if (clips.length === g.length) { c = key(t); const lst = `/tmp/cc${n}.txt`; fs.writeFileSync(lst, clips.map(x => `file '${process.cwd()}/n/${x}.mp3'`).join('\n'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-codec:a', 'libmp3lame', '-b:a', '48k', '-ac', '1', `n/${c}.mp3`]); }
  return [B.L[g[0]][0], t, vi, c]; });
for (const K of ['IPA', 'VNK', 'VNY']) if (B[K]) out[K] = plan.map(g => g.flatMap(j => B[K][j]));
for (const K of ['STR', 'LK', 'INT', 'PAU', 'EL']) if (B[K]) out[K] = plan.map(g => { let off = 0; return g.flatMap(j => { const r = shiftIdx(B[K][j], off); off += wc(j); return r; }); });
out.MU = B.MU.map(x => ({ ...x, line: map[x.line] }));
fs.writeFileSync(f, src.slice(0, src.indexOf(m[0])) + `const ${m[1]} = ` + JSON.stringify(out, null, 1) + ';\n');
console.log('L', N, '→', out.L.length, out.L.map(l => l[3] ? '✓' : '·').join(''));
