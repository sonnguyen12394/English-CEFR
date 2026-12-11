// node thu-ba-cau.cjs <so-luyen/v2> : thử "đúng 3 câu khác nhau liền" ở Từ điển và đề (Chromium, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={tdGr,djGr,djLoad,ltLoad,get LT(){return LT},get S(){return S},save};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  // trả lời: dung=true chọn đáp án đúng (tra câu trong LT), false chọn sai
  const tra = async dung => p.evaluate(dung => {
    const q = document.querySelector('.q').textContent.replace(/\s+/g, ' ').trim(); const all = __t.LT.L.flatMap(l => l.items);
    const it = all.find(it => q === it.s.replace('___', '______').replace(/\s+/g, ' ').trim()) || all.find(it => q.startsWith(it.s.split('___')[0].trim()));
    const bs = [...document.querySelectorAll('.opt[data-k]')]; const btn = bs.find(x => (x.textContent.slice(1).trim() === it.a) === dung); btn.click();
    return { q: q.slice(0, 50), mode: [...document.querySelectorAll('.mode')].map(m => m.textContent).find(t => t.includes('/3')), fb: document.querySelector('#fb').textContent.replace(/\s+/g, ' ').slice(0, 90), nut: document.getElementById('nx').textContent };
  }, dung);
  await p.evaluate(async () => { await __t.ltLoad(); __t.S.tdg = {}; __t.S.tdh = {}; __t.S.tdr = {}; __t.S.lwk = {}; __t.S.lwu = {}; __t.tdGr('g:tn') }); await p.waitForTimeout(300);
  const qs = [];
  for (const d of [true, true, false, true, true, true]) { const r = await tra(d); qs.push(r.q); console.log(d ? 'đúng' : 'SAI ', '|', r.mode, '|', r.fb, '| nút:', r.nut); await p.click('#nx'); await p.waitForTimeout(300); if (!d) await p.evaluate(() => __t.tdGr('g:tn')); await p.waitForTimeout(200); }
  console.log('câu khác nhau trong chuỗi cuối:', new Set(qs.slice(3)).size === 3, '| tdg g:tn:', await p.evaluate(() => JSON.stringify([__t.S.tdg['g:tn'], __t.S.tdh['g:tn'], __t.S.tdr['g:tn']])));
  // Đề 26
  await p.evaluate(async () => { __t.S.lwk = {}; __t.S.lwu = {}; await __t.djGr(26) }); await p.waitForTimeout(500);
  for (const d of [true, true, true]) { const r = await tra(d); console.log('Đề', d ? 'đúng' : 'SAI', '|', r.mode, '|', r.fb, '| nút:', r.nut); await p.click('#nx'); await p.waitForTimeout(500) }
  console.log('Đề 26 gd:', await p.evaluate(async () => { const x = await __t.djLoad(26); return x.gd + '/' + x.G.length }));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
