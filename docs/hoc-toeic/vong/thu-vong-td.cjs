// node thu-vong-td.cjs <so-luyen/v2> : thử làm theo vòng ở Từ điển (Học từ, Cụm, Ngữ pháp theo nhóm). Chromium, không thay iPhone.
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={tdGr,LTL:()=>LT,tdVoc,tdBai,tvLoad,cmLearn,colLoad,save,get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  const words = () => p.evaluate(() => [...document.querySelectorAll('[data-l]')].map(x => x.textContent.trim()).join(','));
  await p.evaluate(async () => { await __t.tvLoad(); const x = __t.tdBai()[0]; window.__b = x.b; __t.tdVoc(x.b, 0) }); await p.waitForTimeout(900); const w1 = await words();
  for (let i = 0; i < 6; i++) {
    const el = await p.$(`[data-l="${i}"]`); if (!el) break; await el.click();
    for (const m of await p.$$('[data-m]:not([disabled])')) { await m.click(); if (await p.evaluate(() => !!document.querySelector('#tvi .box'))) break }
    await p.click(`[data-r="${(i + 1) % 6}"]`).catch(() => {}); await p.click(`[data-l="${i}"]`).catch(() => {}); await p.click(`[data-r="${i}"]`).catch(() => {}); await p.waitForTimeout(150);
  }
  await p.waitForTimeout(600); const nx = await p.$('#fb .btn'); if (nx) await nx.click(); await p.waitForTimeout(800); const w2 = await words();
  console.log('Từ điển · Học từ · lượt 1:', w1, '| lượt 2:', w2, '| lặp từ sai ngay:', w1.split(',').some(x => x && w2.split(',').includes(x)), '| vg:', await p.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(__t.S.vg || {}).map(([k, v]) => [k, { n: v.n, da: Object.keys(v.s).length }])))));
  await p.evaluate(async () => { await __t.colLoad(); __t.cmLearn('vn-hop') }); await p.waitForTimeout(800);
  console.log('Từ điển · Cụm:', await p.evaluate(() => document.querySelector('.card .mode').textContent), '| có vg cm:vn-hop:', await p.evaluate(() => !!(__t.S.vg && __t.S.vg['cm:vn-hop'])));
  const g = await p.evaluate(async () => { if (typeof ltLoad === 'function') await ltLoad(); const L = __t.LTL(); if (!L || !L.L) return 'không có LT'; const id = L.L[0].id; __t.tdGr(id); await new Promise(r => setTimeout(r, 300));
    const o = [...document.querySelectorAll('[data-o],.opt,button')].find(b => /^[A-D]/.test(b.textContent.trim())); if (o) o.click(); await new Promise(r => setTimeout(r, 300));
    const fb = (document.querySelector('#fb') || document.body).textContent.replace(/\s+/g, ' ').slice(0, 160); const v = __t.S.vg || {}; return id + ' → ' + fb + ' | vg: ' + Object.keys(v).filter(k => k.startsWith('gr:')).map(k => k + ' n' + v[k].n + ' đã ' + Object.keys(v[k].s).length).join(',') });
  console.log('Từ điển · Ngữ pháp:', g);
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
