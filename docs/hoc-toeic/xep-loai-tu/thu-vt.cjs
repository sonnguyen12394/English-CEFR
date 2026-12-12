// node thu-vt.cjs <thư mục> <tệp html> [thư mục ảnh] : thử 🧩 Loại từ trong Từ điển (Chromium 375×667, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', H = process.argv[3], O = process.argv[4];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? 'dark' : 'light' })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={get TD(){return TD},tdView,vtLoad,vtIds,xgList,themView,get CUR(){return VTCUR},get S(){return S},dkN};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/' + H); await p.waitForTimeout(1200);
  const sc = n => O && p.screenshot({ path: O + '/' + n + '.png', fullPage: true });
  await p.evaluate(async () => { __t.S.vtv = {}; __t.S.vtk = {}; __t.TD.m = 'lt'; await __t.tdView() }); await p.waitForTimeout(400);
  console.log('nút mục:', await p.$$eval('[data-tdm]', a => a.map(e => e.textContent + (e.scrollWidth > e.clientWidth ? '(tràn)' : '')).join(' | ')));
  console.log('danh sách:', await p.$$eval('[data-vtp]', a => a.length), 'loại ·', await p.$eval('#v .big', e => e.textContent)); await sc('vt-0');
  await p.click('[data-vtp="adverb"]'); await p.waitForTimeout(300); await sc('vt-1');
  console.log('trang trạng từ:', await p.$$eval('.vti', a => a.length), 'chỗ đứng');
  await p.click('#vtgo'); await p.waitForTimeout(300); await sc('vt-2');
  const lam = async (sai1, sai2) => {
    const m = await p.evaluate(() => __t.CUR); const R1 = await p.$$eval('.vtk', a => a.length);
    let k = m.s[0]; if (sai1) { for (let j = 0; j < R1; j++) if (!m.s.includes(j)) { k = j; break } }
    await p.click(`.vtk[data-k="${k}"]`); const f1 = await p.$eval('#fb', e => e.textContent.replace(/\s+/g, ' ').slice(0, 120)); await p.click('#nx'); await p.waitForTimeout(150);
    let f2 = ''; if (await p.$('.vto')) { if (O && !sai1 && !sai2) await sc('vt-b2'); const o = await p.$$eval('.vto', a => a.map(e => e.dataset.o)); const c = sai2 ? o.find(x => !m.d.includes(x)) : m.d[0]; await p.click(`.vto[data-o="${c}"]`); f2 = await p.$eval('#fb', e => e.textContent.replace(/\s+/g, ' ').slice(0, 100)); await p.click('#nx'); await p.waitForTimeout(150) }
    const kq = await p.$eval('#v .box', e => e.textContent.replace(/\s+/g, ' ')); console.log(m.id, '#' + m.i, '|', f1, '|', f2, '|', kq); return kq };
  await lam(false, false); await sc('vt-3'); await p.click('#nx'); await p.waitForTimeout(150);
  await lam(true, false); await p.click('#nx'); await p.waitForTimeout(150);
  await lam(false, true); await p.click('#nx'); await p.waitForTimeout(150);
  for (let i = 0; i < 20; i++) { const t = await lam(false, false); if (/Xong|nắm/.test(t)) {} const nx = await p.$eval('#nx', e => e.textContent); await p.click('#nx'); await p.waitForTimeout(150); if (/Xong/.test(nx)) break }
  console.log('sau:', await p.$eval('#v .mode', e => e.textContent), '| S.vtv', await p.evaluate(() => JSON.stringify(__t.S.vtv)), '| 🎯', await p.evaluate(() => __t.dkN()));
  await sc('vt-4');
  await p.evaluate(async () => { await __t.themView() }); await p.waitForTimeout(200); console.log('➕ còn nút xl cũ:', !!(await p.$('[data-th="xl"]')));
  await p.evaluate(async () => { await __t.xgList() }); await p.waitForTimeout(200); console.log('GĐ2 khoá:', await p.$eval('[data-xg]', e => e.disabled));
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
