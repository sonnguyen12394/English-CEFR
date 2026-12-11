// node thu-vong.cjs <so-luyen/v2> <thư mục ảnh> : thử làm theo vòng ở Học từ, Ngữ pháp, Cụm của Đề 26 (Chromium, không thay iPhone)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={deView,djLoad,djVoc,djGr,cmDe,djS,save,get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  const words = () => p.evaluate(() => [...document.querySelectorAll('[data-l]')].map(x => x.textContent.trim()).join(','));
  const mode = () => p.evaluate(() => document.querySelector('.card .mode').textContent);

  // 1. Học từ: lượt 1 cố tình nối sai 1 lần mỗi từ → lượt 2 phải là từ khác (không lặp từ sai ngay)
  await p.evaluate(() => { __t.S.de = 26; __t.save(); __t.djVoc(26) }); await p.waitForTimeout(800); const w1 = await words();
  for (let i = 0; i < 6; i++) {
    const el = await p.$(`[data-l="${i}"]`); if (!el) break; await el.click();
    for (const m of await p.$$('[data-m]:not([disabled])')) { await m.click(); if (await p.evaluate(() => !!document.querySelector('#tvi .box'))) break }
    await p.click(`[data-r="${(i + 1) % 6}"]`).catch(() => {}); await p.click(`[data-l="${i}"]`).catch(() => {}); await p.click(`[data-r="${i}"]`).catch(() => {}); await p.waitForTimeout(150);
  }
  await p.waitForTimeout(600); const nx = await p.$('#fb .btn'); if (nx) await nx.click(); await p.waitForTimeout(800); const w2 = await words();
  const st = await p.evaluate(() => { const s = __t.djS(26); return { n: s.vgT.n, da: Object.keys(s.vgT.s).length } });
  console.log('Học từ · lượt 1:', w1, '| lượt 2:', w2, '| lặp từ sai ngay:', w1.split(',').some(x => w2.split(',').includes(x)), '| vòng', st.n, '· đã làm', st.da);

  // 2. Ép hết vòng 1 (mọi từ chưa làm coi như thuộc) → lượt sau phải là Vòng 2, chỉ gồm từ sai
  await p.evaluate(async () => { const x = await __t.djLoad(26); x.V.forEach(w => { if (!x.st.hv[w] && !x.st.vgT.s[w]) x.st.hv[w] = 1 }); __t.save(); __t.djVoc(26) }); await p.waitForTimeout(900);
  console.log('Học từ sau khi hết vòng 1 →', await mode(), '|', await words()); await p.screenshot({ path: O + '/vong-tu.png' });

  // 3. Ngữ pháp: trả lời 1 điểm → điểm kế phải khác
  await p.evaluate(() => __t.djGr(26)); await p.waitForTimeout(800); const g1 = await mode();
  await p.evaluate(() => document.querySelector('.opt[data-k]').click()); await p.waitForTimeout(300);
  const ok1 = await p.evaluate(() => /Đúng/.test(document.getElementById('fb').textContent));
  await p.click('#nx'); await p.waitForTimeout(800); const g2 = await mode();
  console.log('Ngữ pháp:', ok1 ? 'đúng' : 'sai', '|', g1.slice(0, 70), '→', g2.slice(0, 70), '| vgG', await p.evaluate(() => JSON.stringify(__t.djS(26).vgG).slice(0, 60)));

  // 4. Cụm: mở bước, có nhãn đúng
  await p.evaluate(() => __t.cmDe(26)); await p.waitForTimeout(800); console.log('Cụm:', await mode());
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
