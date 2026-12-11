// node thu-xep.cjs <so-luyen/v2> [thư mục ảnh] : thử 🧩 Xếp loại từ (Chromium 375×667, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 }, colorScheme: process.env.TOI ? "dark" : "light" })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={xlHome,xlRun,xlLoad,get XL(){return XL},get S(){return S},save,dkN};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  await p.evaluate(async () => { const S = __t.S; S.xlk = {}; S.xlu = {}; S.xlv = {}; await __t.xlHome() }); await p.waitForTimeout(400);
  console.log('hub:', await p.$eval('#v .big', e => e.textContent), '|', await p.$eval('[data-xl]', e => e.textContent));
  if (O) await p.screenshot({ path: O + '/xl-hub.png', fullPage: false });
  // xếp: dung=true theo câu gốc; false đảo 2 ô đầu
  const xep = async dung => {
    const r = await p.evaluate(dung => {
      const mode = document.querySelectorAll('#v .mode')[1].textContent; const it = (() => { const sl = [...document.querySelectorAll('.xt')].map(t => t.querySelector('.xw').textContent.toLowerCase()); const all = Object.values(__t.XL).flat(); return all.find(x => x.t.map(w => w[0].toLowerCase()).sort().join(' ') === sl.slice().sort().join(' ')) })();
      return { mode, words: it.t.map(w => w[0].toLowerCase()) } }, dung);
    let w = r.words.slice(); if (!dung) [w[0], w[1]] = [w[1], w[0]];
    for (const x of w) { await p.evaluate(x => { const t = [...document.querySelectorAll('.xt')].find(t => t.querySelector('.xw').textContent.toLowerCase() === x); t.click() }, x) }
    if (O && dung) await p.screenshot({ path: O + '/xl-' + (r.mode.includes('khuôn:') ? '4' : '3') + '.png' });
    await p.click('#xlk'); await p.waitForTimeout(200);
    const fb = await p.$eval('#fb', e => e.textContent.replace(/\s+/g, ' ').slice(0, 110)); console.log(dung ? 'đúng' : 'SAI ', '|', r.mode.slice(0, 30), '|', fb);
    if (O && dung) await p.screenshot({ path: O + '/xl-fb.png' });
    await p.click('#nx'); await p.waitForTimeout(300);
  };
  await p.evaluate(() => __t.xlRun('noun:0')); await p.waitForTimeout(300);
  for (const d of [true, false, true, true, true]) await xep(d);
  console.log('đã nắm:', await p.evaluate(() => JSON.stringify(__t.S.xlv)), '| 🎯', await p.evaluate(() => __t.dkN()));
  console.log('tràn ngang:', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), '| lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
