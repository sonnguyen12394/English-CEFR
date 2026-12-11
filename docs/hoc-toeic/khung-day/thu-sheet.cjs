// chụp khung đáy: 1 câu đúng, 1 câu sai, thu gọn
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 375, height: 667 } }); const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={CML,colLoad};revQBu();(async()=>{'); r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1000); await p.click('[data-tab="td"]'); await p.waitForTimeout(600); await p.click('[data-tdm="cm"]'); await p.waitForTimeout(700); await p.click('#go1'); await p.waitForTimeout(400); await p.click('#st'); await p.waitForTimeout(300);
  for (let i = 0; i < 5; i++) { await p.click(`[data-l="${i}"]`); await p.click(`[data-r="${i}"]`) } await p.waitForTimeout(700);
  const ans = async () => { const s = await p.evaluate(() => document.querySelector('.qq').innerText); return p.evaluate(s => { const c = Object.values(__t.CML).find(c => c.s2 && c.s2.replace('___', '______') === s); return c.w2 }, s) };
  let w = await ans(), t = await p.evaluate(() => [...document.querySelectorAll('.opt[data-k]')].map(x => x.innerText)); await p.click(`.opt[data-k="${t.findIndex(x => x.endsWith(w))}"]`); await p.waitForTimeout(600); await p.screenshot({ path: O + '/s-dung.png' });
  const vis = await p.evaluate(() => { const r = document.querySelector('#fb .row:last-child .btn').getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0 }); await p.click('#nx'); await p.waitForTimeout(400);
  w = await ans(); t = await p.evaluate(() => [...document.querySelectorAll('.opt[data-k]')].map(x => x.innerText)); await p.click(`.opt[data-k="${t.findIndex(x => !x.endsWith(w))}"]`); await p.waitForTimeout(600); await p.screenshot({ path: O + '/s-sai.png' });
  await p.click('.fb-tg'); await p.waitForTimeout(300); await p.screenshot({ path: O + '/s-thu.png' });
  console.log('nút Tiếp trong tầm nhìn:', vis, '· lỗi JS:', er.join(' | ') || 'không'); await b.close() })();
