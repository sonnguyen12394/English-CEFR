const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/', O = process.argv[3];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 375, height: 740 }, deviceScaleFactor: 1 }); const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + decodeURIComponent(new URL(r.request().url()).pathname.slice(1)).split('?')[0]; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    let bd = fs.readFileSync(f); if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={cmIn,colLoad,CML,revQ,get S(){return S}};revQBu();(async()=>{'); r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }) });
  const L = []; await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  L.push('cmIn: ' + JSON.stringify(await p.evaluate(() => [__t.cmIn('hold a meeting', 'we will hold the monthly meeting'), __t.cmIn('submit a proposal', 'please submitted proposals'), __t.cmIn('meet a deadline', 'meeting the client')])));
  await p.click('[data-tab="td"]'); await p.waitForTimeout(800); await p.click('[data-tdm="cm"]'); await p.waitForTimeout(800); await p.screenshot({ path: O + '/1-ds.png', fullPage: true });
  await p.click('#go1'); await p.waitForTimeout(500); await p.screenshot({ path: O + '/2a-the.png', fullPage: true }); await p.click('#st'); await p.waitForTimeout(400); await p.screenshot({ path: O + '/2-noi.png' });
  // nối: cụm 0 chọn sai 1 lần, rồi đúng hết
  for (let i = 0; i < 5; i++) { await p.click(`[data-l="${i}"]`); if (i === 0) { const w = await p.$(`[data-r="1"]`); await w.click(); } await p.click(`[data-r="${i}"]`); }
  await p.waitForTimeout(700); await p.screenshot({ path: O + '/3-dien.png' });
  for (let j = 0; j < 5; j++) { const t = await p.evaluate(() => [...document.querySelectorAll('.opt[data-k]')].map(x => x.innerText)); const s = await p.evaluate(() => document.querySelector('.qq').innerText);
    // câu 2 cố chọn sai
    const ans = await p.evaluate(s => { const c = Object.values(__t.CML).find(c => c.s.replace('___', '______') === s || (c.s2 && c.s2.replace('___', '______') === s)); return c && (c.s2 && c.s2.replace('___', '______') === s ? c.w2 : c.w) }, s);
    const k = j === 1 ? t.findIndex(x => !x.endsWith(ans)) : t.findIndex(x => x.endsWith(ans)); await p.click(`.opt[data-k="${k}"]`); if (j === 1) await p.screenshot({ path: O + '/4-sai.png' }); await p.click('#nx'); await p.waitForTimeout(300); }
  await p.waitForTimeout(400); await p.screenshot({ path: O + '/5b-nk.png' }); for (let i = 0; i < 5; i++) { await p.click(`[data-l="${i}"]`); await p.click(`[data-r="${i}"]`); } await p.waitForTimeout(700); await p.screenshot({ path: O + '/5-kq.png', fullPage: true });
  L.push('S.cm: ' + Object.keys(await p.evaluate(() => __t.S.cm)).length + ' · rev cm: ' + (await p.evaluate(() => __t.S.rev.filter(x => x.k.startsWith('cm:')).map(x => x.k).join(' | '))));
  await p.evaluate(async () => { await __t.revQ({ s: 'Ms. Lee will ------- a conference in Lyon next week.', a: 'attend', o: ['attend', 'join', 'go', 'visit'] }) }); L.push('sau revQ: ' + (await p.evaluate(() => __t.S.rev.filter(x => x.k.startsWith('cm:')).length)));
  await p.click('#fx0'); await p.waitForTimeout(500); await p.evaluate(() => { __t.S.off = (__t.S.off || 0) + 1 }); await p.click('[data-tab="on"]'); await p.waitForTimeout(800); await p.screenshot({ path: O + '/6-on.png' }); L.push('Ôn: ' + (await p.evaluate(() => document.querySelector('.mode') && document.querySelector('.mode').innerText)));
  await p.click('.opt[data-k="0"]'); await p.waitForTimeout(300); L.push('Ôn sau trả lời có nút Tiếp: ' + !!(await p.$('#nx')));
  console.log(L.join('\n') + '\nlỗi JS: ' + (er.join(' | ') || 'không')); await b.close() })();
