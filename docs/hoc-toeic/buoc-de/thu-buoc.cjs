// node thu-buoc.cjs <thư mục so-luyen/v2> <thư mục ảnh> [tiền tố] : chụp màn từng bước của Đề 26 (Học từ, Ngữ pháp, Luyện, Thi) ở khổ iPhone SE
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3], P = process.argv[4] || 'b';
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 375, height: 667 } }); const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={deView,djS,djLoad,save,get S(){return S}};revQBu();(async()=>{'); r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  const k = 26, go = async (n, prep) => { await p.evaluate(prep, k); await p.evaluate(async k => { __t.S.de = k; __t.save(); await __t.deView(); document.querySelector('#go1').click() }, k); await p.waitForTimeout(900);
    const info = await p.evaluate(() => { const s = document.querySelector('.dbuoc'); return s ? s.innerText.replace(/\n/g, ' ') : '(không có thanh bước)' }); console.log(n, '→', info); await p.screenshot({ path: `${O}/${P}-${n}.png` }) };
  await go('1tu', () => {});
  await go('2np', async k => { const x = await __t.djLoad(k); x.V.forEach(w => x.st.hv[w] = 1); __t.save() });
  await go('3lu', async k => { const x = await __t.djLoad(k); x.G.forEach(q => x.st.hg[q.n] = 1); for (let n = 101; n <= 140; n++) x.st.lu[n] = 1; __t.save() });
  await go('4thi', async k => { const x = await __t.djLoad(k); x.st.luDone = 1; __t.save() });
  await p.click('#go').catch(() => {}); await p.waitForTimeout(700); const t4 = await p.evaluate(() => { const s = document.querySelector('.dbuoc'); return s ? s.innerText.replace(/\n/g, ' ') : '(không có thanh bước)' }); console.log('4thi đang làm →', t4); await p.screenshot({ path: `${O}/${P}-5thi.png` });
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
