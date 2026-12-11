// node thu-kpi.cjs <so-luyen/v2> [thư mục ảnh] : thử thanh KPI ngày (Chromium khổ iPhone SE, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 375, height: 667 } }); const p = await ctx.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={tdGr,ltLoad,go,get LT(){return LT},get S(){return S},save,dkN,dkStreak,bdList,bdView,get CB(){return CB}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  // giả lập 3 ngày trước đã đạt, hôm nay 18 câu
  await p.evaluate(() => { const S = __t.S, d = t => new Date(t).toLocaleDateString('sv'), n = Date.now(); S.dk = { [d(n - 864e5)]: 25, [d(n - 2 * 864e5)]: 41, [d(n - 3 * 864e5)]: 62, [d(n)]: 18 }; S.tdg = { 'g:tn': 1, 'g:mao': 1, 'cn:doi': 1, 'dt:bd': 1, 'g:x': 1 }; delete S.bd; delete S.dkx; __t.save(); __t.go() }); await p.waitForTimeout(400);
  console.log('dải trên:', await p.$eval('#dk', e => e.textContent.replace(/\s+/g, ' ')), '| chuỗi', await p.evaluate(() => __t.dkStreak()));
  if (O) await p.screenshot({ path: O + '/kpi-tren.png' });
  // vào ngữ pháp Từ điển, trả lời đúng 2 câu → 20 → mốc đồng
  await p.evaluate(async () => { await __t.ltLoad(); __t.tdGr('g:tn') }); await p.waitForTimeout(300);
  const tra = d => p.evaluate(d => {
    const q = document.querySelector('.q').textContent.replace(/\s+/g, ' ').trim(); const all = __t.LT.L.flatMap(l => l.items);
    const it = all.find(it => q === it.s.replace('___', '______').replace(/\s+/g, ' ').trim()) || all.find(it => q.startsWith(it.s.split('___')[0].trim()));
    const bs = [...document.querySelectorAll('.opt[data-k]')]; bs.find(x => (x.textContent.slice(1).trim() === it.a) === d).click() }, d);
  for (const [i, d] of [[1, false], [2, true], [3, true]]) {
    await tra(d); await p.waitForTimeout(150);
    await p.evaluate(() => document.querySelector('.opt.ok').click()); await p.waitForTimeout(80);
    console.log('câu', i, d ? 'đúng' : 'SAI', ':', await p.evaluate(() => __t.dkN()), '| thanh:', await p.$eval('#dk', e => e.textContent.replace(/\s+/g, ' ')));
    if (i < 3) { await p.click('#nx'); await p.waitForTimeout(300) }
  }
  console.log('toast:', await p.evaluate(() => { const t = document.getElementById('dkw'); return t ? t.className + ' | ' + t.textContent : 'không' }));
  if (O) { await p.waitForTimeout(400); await p.screenshot({ path: O + '/kpi-lam.png' }); await p.waitForTimeout(3400); await p.screenshot({ path: O + '/kpi-lam2.png' }) }
  console.log('combo CB:', await p.evaluate(() => __t.CB), '| tổng:', await p.evaluate(() => __t.S.dkx.tot), '| huy hiệu:', await p.evaluate(() => Object.keys(__t.S.bd).join(',')), '/', await p.evaluate(() => __t.bdList().length));
  await p.evaluate(() => __t.go()); await p.waitForTimeout(3500); console.log('dải:', await p.$eval('#dk', e => e.textContent.replace(/\s+/g, ' ')));
  if (O) await p.screenshot({ path: O + '/kpi-tren2.png' });
  await p.click('#bdo'); await p.waitForTimeout(800); console.log('trang huy hiệu:', await p.$eval('#v .mode', e => e.textContent));
  if (O) { await p.screenshot({ path: O + '/bd1.png' }); await p.evaluate(() => scrollTo(0, 1400)); await p.screenshot({ path: O + '/bd2.png' }) }
  const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); console.log('tràn ngang:', ov);
  await p.emulateMedia({ colorScheme: 'dark' }); await p.evaluate(() => __t.go()); await p.waitForTimeout(300); if (O) await p.screenshot({ path: O + '/kpi-toi.png' });
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
