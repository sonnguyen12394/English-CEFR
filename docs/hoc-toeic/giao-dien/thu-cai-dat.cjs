// node thu-cai-dat.cjs <so-luyen/v2> [thư mục ảnh] : thử ⚙️ Chữ và âm thanh + làm mới âm thanh khi rời trang (Chromium; iPhone thật mới nghe được)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? 'dark' : 'light' })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={djGr,get WA(){return WA},get MU(){return MU},get S(){return S},go};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.click('.cdg'); await p.waitForTimeout(400); if (O) await p.screenshot({ path: O + '/cd-1.png' });
  console.log('bảng mở:', !!(await p.$('#cdp')), '| nút cỡ chữ:', await p.$$eval('[data-z]', a => a.length));
  await p.click('[data-z="1.25"]'); await p.fill('#cd-vol', '40'); await p.dispatchEvent('#cd-vol', 'input'); await p.click('[data-thu="vol"]');
  console.log('zoom:', await p.evaluate(() => document.body.style.zoom), '| vol lưu:', await p.evaluate(() => __t.S.snd.vol), '| gain bus:', await p.evaluate(() => __t.WA && __t.WA.__g && __t.WA.__g.gain.value.toFixed(2)));
  await p.click('#cdp .btn[data-x]'); await p.waitForTimeout(200); console.log('bảng đóng:', !(await p.$('#cdp')));
  if (O) await p.screenshot({ path: O + '/cd-2.png' });
  await p.evaluate(() => __t.djGr(9)); await p.waitForTimeout(600); await p.mouse.click(200, 400); await p.waitForTimeout(200);
  const w1 = await p.evaluate(() => { window.__w1 = __t.WA; return __t.WA && __t.WA.state });
  console.log('bài học: nút Aa:', !!(await p.$('#cdg2')), '| âm thanh:', w1, '| nhạc:', await p.evaluate(() => !!__t.MU));
  if (O) await p.screenshot({ path: O + '/cd-3.png' });
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) }); await p.waitForTimeout(1100);
  console.log('ẩn trang → bộ cũ:', await p.evaluate(() => window.__w1.state), '| WA:', await p.evaluate(() => __t.WA), '| nhạc:', await p.evaluate(() => !!__t.MU));
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) });
  await p.mouse.click(200, 300); await p.waitForTimeout(300);
  console.log('chạm lại → bộ mới:', await p.evaluate(() => __t.WA && __t.WA.state + (__t.WA !== window.__w1 ? ' (mới)' : ' (cũ)')), '| nhạc lại:', await p.evaluate(() => !!__t.MU), '| gain:', await p.evaluate(() => __t.WA.__g.gain.value.toFixed(2)));
  await p.click('#cdg2'); await p.waitForTimeout(300); console.log('Aa trong bài học mở bảng:', !!(await p.$('#cdp')));
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
