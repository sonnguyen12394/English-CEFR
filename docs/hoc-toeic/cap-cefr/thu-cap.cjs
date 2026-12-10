// node thu-cap.cjs <so-luyen/v2> <thư mục ảnh> : chọn đúng 1 từ ở Học từ Đề 26 rồi chụp thẻ nghĩa có nhãn CEFR; mở bước Cụm, chụp thẻ cụm
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={deView,djLoad,save,get S(){return S}};revQBu();(async()=>{'); r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.evaluate(async () => { __t.S.de = 26; __t.save(); await __t.deView(); document.querySelector('#go1').click() }); await p.waitForTimeout(900);
  for (let i = 0; i < 3; i++) { await p.click(`[data-l="${i}"]`); const ms = await p.$$('[data-m]:not([disabled])'); for (const m of ms) { await m.click(); if (await p.evaluate(() => /Đúng loại từ|chạm nghĩa/.test(document.getElementById('hint')?.textContent || '') || !!document.querySelector('#tvi .box'))) break } await p.click(`[data-r="${i}"]`); await p.waitForTimeout(300);
    console.log('từ', i, '→', await p.evaluate(() => { const x = document.querySelector('#tvi'); return x ? x.innerText.split('\n')[0] : '' })) }
  await p.screenshot({ path: O + '/cap-tu.png' });
  await p.evaluate(async () => { const x = await __t.djLoad(26); x.V.forEach(w => x.st.hv[w] = 1); __t.save(); await __t.deView(); document.querySelector('#go1').click() }); await p.waitForTimeout(900); await p.screenshot({ path: O + '/cap-cum.png' });
  await p.click('#st'); await p.waitForTimeout(500); await p.click('[data-l="0"]'); const n = await p.evaluate(() => document.querySelector('[data-l="0"]').textContent); const rs = await p.$$('[data-r]'); for (const r of rs) { await r.click(); if (await p.evaluate(() => /✓/.test(document.getElementById('hint').textContent))) break }
  console.log('cụm', n, '→', await p.evaluate(() => document.getElementById('hint').textContent)); console.log('nút về:', await p.evaluate(() => document.getElementById('bk').textContent));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
