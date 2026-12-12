// node thu-tieng.cjs <so-luyen/v2> : kiểm tiếng đúng / sai phát NGAY trong lượt chạm (Chromium; iPhone thật mới nghe được)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); await p.addInitScript(() => { const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (this.src && this.src.startsWith('blob:')) (window.__am = window.__am || []).push('▶audio'); return pl.call(this) } }); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('function sfx(k){', 'function sfx(k){(window.__am=window.__am||[]).push(k);').replace('revQBu();(async()=>{', 'window.__t={djVoc,djGr,djLu,vtRun,vtLoad,xgRun};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  for (const [n, f] of [['ngữ pháp', 'djGr(9)'], ['luyện', 'djLu(9)'], ['ngữ pháp 2', 'djGr(10)']]) { await p.evaluate('__t.' + f); await p.waitForTimeout(700);
    const r = await p.evaluate(() => { const out = []; for (const o of [...document.querySelectorAll('.opt:not(:disabled)')].slice(0, 1)) { window.__am = []; o.click(); out.push((o.classList.contains('ok') ? 'đúng' : 'sai') + '→' + JSON.stringify(window.__am)) } return out });
    console.log(n, '| âm NGAY trong lượt chạm:', r.join(' ')) }
  await p.evaluate('__t.djVoc(9)'); await p.waitForTimeout(700);
  console.log('học từ:', await p.evaluate(() => { const w = document.querySelector('[data-l]'); w.click(); const out = []; for (const m of document.querySelectorAll('[data-m]')) { window.__am = []; m.click(); out.push((m.classList.contains('ok') ? 'đúng' : 'sai') + '→' + JSON.stringify(window.__am)); if (m.classList.contains('ok')) break } return out.join(' ') }));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
