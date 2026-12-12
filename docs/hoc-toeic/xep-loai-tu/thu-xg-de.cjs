// node thu-xg-de.cjs <so-luyen/v2> [thư mục ảnh] : thử bước 🏷️ Xếp loại từ trong màn Đề (Chromium 375×667, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? 'dark' : 'light' })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={deView,djS,djLoad,xgLoad,get XG(){return XG},get S(){return S},save};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  const buoc = () => p.$$eval('#v .list > div b', a => a.map(e => e.textContent.trim()));
  // Đề 17: giả như đã xong từ / cụm / ngữ pháp, chưa luyện
  await p.evaluate(async () => { const S = __t.S; S.xg = {}; S.xlv = {}; S.de = 17; const s = __t.djS(17); s.cmCu = 1; s.luDone = 0; s.lu = {}; s.pass = 0; s.xgCu = 0; const x = await __t.djLoad(17); x.V.forEach(w => s.hv[w] = 1); x.G.forEach(q => s.hg[q.n] = 1); await __t.deView() }); await p.waitForTimeout(500);
  console.log('các bước:', (await buoc()).join(' | '));
  if (O) await p.screenshot({ path: O + '/de-1.png', fullPage: true });
  await p.click('[data-st="3"]'); await p.waitForTimeout(400);
  console.log('vào:', await p.$eval('#v .mode', e => e.textContent), '| nút về:', await p.$eval('#bk', e => e.textContent));
  const it = await p.evaluate(() => { const m = document.querySelector('#v .mode').textContent.match(/Đề (\d+) · câu (\d+)/); return __t.XG[m[1] + ':' + m[2]] });
  const G = x => ({ kk: 'dong', tu: 'dong', so: 'hd', than: 'trang' })[x] || x;
  for (let i = 0; i < it.t.length; i++) await p.click(`#xgk [data-k="${G(it.p[i])}"]`);
  for (let j = 0; j < it.c.length; j++) await p.click(`#xgk [data-k="${it.c[j][2]}"]`);
  console.log('xong câu:', await p.$eval('#fb', e => e.textContent.replace(/\s+/g, ' ').slice(0, 90)));
  await p.click('#fx0'); await p.waitForTimeout(500);
  console.log('về màn đề:', (await buoc())[3], '|', await p.$eval('#v .list > div:nth-child(4) .note', e => e.textContent));
  // Đã làm hết câu của đề → nút cuối về Đề
  await p.evaluate(async () => { const S = __t.S; await __t.xgLoad(); Object.keys(__t.XG).filter(i => i.startsWith('17:')).slice(1).forEach(i => S.xg[i] = '2026-12-12'); delete S.xg[Object.keys(__t.XG).find(i => i.startsWith('17:'))]; await __t.deView() }); await p.waitForTimeout(400);
  await p.click('[data-st="3"]'); await p.waitForTimeout(400);
  const it2 = await p.evaluate(() => { const m = document.querySelector('#v .mode').textContent.match(/Đề (\d+) · câu (\d+)/); return __t.XG[m[1] + ':' + m[2]] });
  for (let i = 0; i < it2.t.length; i++) await p.click(`#xgk [data-k="${G(it2.p[i])}"]`);
  for (let j = 0; j < it2.c.length; j++) await p.click(`#xgk [data-k="${it2.c[j][2]}"]`);
  console.log('nút cuối:', await p.$eval('#nx', e => e.textContent)); await p.click('#nx'); await p.waitForTimeout(500);
  console.log('sau đề xong:', (await buoc()).join(' | '));
  // Đề 18 đã luyện dở → bước không chặn
  await p.evaluate(async () => { const S = __t.S; S.de = 18; const s = __t.djS(18); s.lu = { 101: 1 }; s.xgCu = 0; await __t.deView() }); await p.waitForTimeout(500);
  console.log('đề 18 (đã luyện dở):', (await buoc())[3], '| xgCu', await p.evaluate(() => __t.djS(18).xgCu));
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
