// node thu-cach-dung.cjs <so-luyen/v2> <thư mục ảnh> : hiện nghĩa của vài từ, mở "Xem thêm cách dùng", chụp (Chromium khổ iPhone, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, deviceScaleFactor: 2 })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={get tvInfo(){return tvInfo},djVoc,save,tvLoad,get TVL(){return TVL},get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.evaluate(() => { __t.S.de = 26; __t.save(); __t.djVoc(26) }); await p.waitForTimeout(800);
  // Học từ Đề 26: chọn loại từ rồi nghĩa đến khi hiện box nghĩa
  let ok = false;
  for (let i = 0; i < 6 && !ok; i++) {
    const el = await p.$(`[data-l="${i}"]`); if (!el) break; await el.click();
    for (const m of await p.$$('[data-m]:not([disabled])')) { await m.click(); await p.waitForTimeout(80) }
    for (const r of await p.$$('[data-r]:not([disabled])')) { await r.click(); await p.waitForTimeout(200); if (await p.evaluate(() => !!document.querySelector('#tvi .cdung'))) { ok = true; break } }
  }
  console.log('Học từ đề: có mục cách dùng:', ok, '|', await p.evaluate(() => (document.querySelector('#tvi .box b') || {}).textContent));
  // Gọi thẳng cho từ có mẫu
  for (const w of ['require', 'available', 'despite', 'in charge of']) {
    await p.evaluate(async w => { await __t.tvLoad(); if (!document.getElementById('tvi')) document.querySelector('main,#app,body').insertAdjacentHTML('afterbegin', '<div id="tvi" class="card"></div>'); const it = __t.TVL[w]; __t.tvInfo(it, 'nghia') }, w); await p.waitForTimeout(400);
    console.log(w, '→', await p.evaluate(() => { const d = document.querySelector('#tvi .cdung'); return d ? d.innerText.replace(/\s+/g, ' ').slice(0, 220) : 'KHÔNG CÓ' }));
  }
  await p.evaluate(() => { const d = document.querySelector('#tvi .cdung'); if (!d) return; d.open = true; d.dispatchEvent(new Event('toggle')) });
  await p.evaluate(async () => { __t.tvInfo(__t.TVL['require'], 'nghia') }); await p.waitForTimeout(300);
  console.log('nhớ mở:', await p.evaluate(() => document.querySelector('#tvi .cdung').open), '| cao summary:', await p.evaluate(() => document.querySelector('#tvi .cdung summary').getBoundingClientRect().height));
  await p.evaluate(() => document.querySelector('#tvi').scrollIntoView()); await p.waitForTimeout(200);
  if (O) await p.screenshot({ path: O + '/cach-dung.png', fullPage: true });
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
