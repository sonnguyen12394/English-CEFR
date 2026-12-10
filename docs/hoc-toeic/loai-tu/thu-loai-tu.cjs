// node thu-loai-tu.cjs <so-luyen/v2> <thư mục ảnh> : Học từ Đề 26, chọn đúng loại từ của 1 từ, mở "Xem thêm", chụp (Chromium, không thay iPhone)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={djVoc,save,posFam,get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.evaluate(() => { __t.S.de = 26; __t.save(); __t.djVoc(26) }); await p.waitForTimeout(800);
  for (let i = 0; i < 6; i++) {
    const el = await p.$(`[data-l="${i}"]`); if (!el) break; await el.click();
    for (const m of await p.$$('[data-m]:not([disabled])')) { await m.click(); if (await p.evaluate(() => !!document.querySelector('#tvi .pmore'))) break }
    if (await p.evaluate(() => !!document.querySelector('#tvi .pmore'))) break;
  }
  const n = await p.evaluate(() => document.querySelectorAll('#tvi .pmore').length); console.log('số mục Xem thêm:', n);
  await p.evaluate(() => { const d = document.querySelector('#tvi .pmore'); d.open = true; d.scrollIntoView() }); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => document.querySelector('#tvi').innerText.slice(0, 900)));
  await p.screenshot({ path: O + '/loai-tu.png' });
  console.log('cùng gốc thử:', ['negotiation', 'manager', 'approval', 'effective', 'reliable'].map(w => w + '→' + 0).join(' '), JSON.stringify(await p.evaluate(() => ['negotiation', 'manager', 'approval', 'effective', 'reliable', 'car'].map(w => [w, __t.posFam(w)]))));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
