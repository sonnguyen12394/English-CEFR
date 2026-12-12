// node chup.cjs <dir> <html> <out> : chụp các màn học trước/sau khi trả lời
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', H = process.argv[3], O = process.argv[4];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? 'dark' : 'light' })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={djVoc,djGr,djLu,cmDe,vtRun,vtLoad,xgRun,go,setTab:t=>{tab=t},get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/' + H); await p.waitForTimeout(1200);
  const M = [['tu', 'djVoc(9)', '[data-l]'], ['cum', 'cmDe(9)', '.opt'], ['np', 'djGr(9)', '.opt'], ['luyen', 'djLu(9)', '.opt'], ['vt', "vtLoad().then(()=>__t.vtRun('adverb'))", '.vtk'], ['xg', "xgRun('9')", '#xgk button'], ['on', "(__t.setTab('on'),__t.go())", '.opt']];
  for (const [n, f, sel] of M) { try { await p.evaluate('__t.' + f); await p.waitForTimeout(700); await p.screenshot({ path: `${O}/${n}-a.png` });
    const el = await p.$(sel); if (el) { await el.click(); await p.waitForTimeout(500); if (n === 'tu') { const m = await p.$('[data-m]'); if (m) await m.click(); await p.waitForTimeout(200) } await p.screenshot({ path: `${O}/${n}-b.png` }) } console.log(n, 'ok', el ? '' : '(không có ' + sel + ')') } catch (e) { console.log(n, 'lỗi', e.message.slice(0, 100)) } }
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
