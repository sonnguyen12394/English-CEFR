const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/';
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.click('[data-tab="them"]'); await p.waitForTimeout(300); await p.click('[data-th="xl"]'); await p.waitForTimeout(600);
  console.log('từ ➕ Thêm:', await p.$eval('#v .mode', e => e.textContent));
  const h = await p.evaluate(() => posMore({ w: 'manager', ex: 'The manager left.' }, 'adverb')); console.log('nút trong ô lý thuyết:', /data-xl="adverb:0"/.test(h));
  await p.evaluate(h => { document.getElementById('v').insertAdjacentHTML('beforeend', h) }, h); await p.click('#v [data-xl="adverb:0"]'); await p.waitForTimeout(600);
  console.log('bấm nút →', await p.$eval('#v .mode', e => e.textContent)); console.log('lỗi JS:', er.join('|') || 'không'); await b.close() })();
