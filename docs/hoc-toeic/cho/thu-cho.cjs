const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 375, height: 740 } }); const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    let bd = fs.readFileSync(f); if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__d=dogSay;revQBu();(async()=>{'); r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1000);
  const seq = [['ok', [1]], ['great', [1, 1]], ['oops', [0]], ['sad', [0, 0]]];
  for (const [n, a] of seq) { for (const x of a) await p.evaluate(x => __d(!!x), x); await p.waitForTimeout(n === 'great' ? 330 : 900); await p.screenshot({ path: `${O}/cho-${n}.png`, clip: { x: 120, y: 520, width: 255, height: 220 } }); }
  // phản ứng thật: một câu Ôn / cụm từ có khung .box
  await p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = '<div class="box ok">x</div>'; document.body.appendChild(d) }); await p.waitForTimeout(300);
  console.log('tự phản ứng khi có .box.ok:', await p.evaluate(() => document.getElementById('dog').className + ' / ' + document.getElementById('dog').dataset.mood), '\nlỗi JS:', er.join(' | ') || 'không'); await b.close() })();
