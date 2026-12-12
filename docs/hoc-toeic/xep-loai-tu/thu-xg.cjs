// node thu-xg.cjs <so-luyen/v2> [thư mục ảnh] : thử 🏷️ giai đoạn 2 (Chromium 375×667, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? 'dark' : 'light' })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={xlHome,xgList,xgRun,xlLoad,xgLoad,xlIds,vtLoad,vtIds,get XG(){return XG},get S(){return S},save,dkN};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.evaluate(async () => { await __t.xlLoad(); __t.S.vtv = {}; __t.S.xg = {}; await __t.xlHome() }); await p.waitForTimeout(300);
  console.log('khoá:', await p.$eval('#xg2', e => e.textContent)); await p.click('#xg2'); await p.waitForTimeout(300); console.log('nút đề bị khoá:', await p.$eval('[data-xg]', e => e.disabled));
  await p.evaluate(async () => { const S = __t.S; await __t.vtLoad(); S.vtv = {}; __t.vtIds().forEach(i => S.vtv[i] = '2026-12-11'); await __t.xgList() }); await p.waitForTimeout(300);
  console.log('danh sách:', await p.$eval('#v .list', e => e.textContent.replace(/\s+/g, ' ')));
  const lam = async (sai) => { // sai: [vị trí chữ sai, vị trí cụm sai]
    const id = await p.evaluate(() => document.querySelector('#v .mode').textContent);
    const it = await p.evaluate(() => { const m = document.querySelector('#v .mode').textContent.match(/Đề (\d+) · câu (\d+)/); return __t.XG[m[1] + ':' + m[2]] });
    const G = x => ({ kk: 'dong', tu: 'dong', so: 'hd', than: 'trang' })[x] || x;
    for (let i = 0; i < it.t.length; i++) { const k = i === sai[0] ? (G(it.p[i]) === 'danh' ? 'dong' : 'danh') : G(it.p[i]); await p.click(`#xgk [data-k="${k}"]`); if (i === 2 && O && !sai.length) await p.screenshot({ path: O + '/xg-1.png' }) }
    if (sai.length) console.log('  gợi ý sai chữ:', await p.$eval('#xgh', e => e.textContent).catch(() => '')) ;
    for (let j = 0; j < it.c.length; j++) { const l = j === sai[1] ? (it.c[j][2] === 'cd' ? 'cg' : 'cd') : it.c[j][2]; await p.click(`#xgk [data-k="${l}"]`); if (j === 1 && O && !sai.length) await p.screenshot({ path: O + '/xg-2.png' }) }
    const kq = await p.$eval('#xgh', e => e.textContent.replace(/\s+/g, ' ')); console.log(id, '|', kq.slice(0, 140)); if (O && !sai.length) await p.screenshot({ path: O + '/xg-3.png' });
    await p.click('#nx'); await p.waitForTimeout(300) };
  await p.click('[data-xg="17"]'); await p.waitForTimeout(300);
  await lam([]); await lam([1, 2]); await lam([]);
  console.log('S.xg:', await p.evaluate(() => JSON.stringify(__t.S.xg)), '| 🎯', await p.evaluate(() => __t.dkN()));
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
