// node thu-noi.cjs <so-luyen/v2> : thử nối Từ điển ↔ đề bằng trạng thái giả (Chromium, không thay iPhone thật)
const { chromium } = require('playwright'); const fs = require('fs'), R = process.argv[2] + '/';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 375, height: 667 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => {
    const f = R + new URL(r.request().url()).pathname.slice(1); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let bd = fs.readFileSync(f);
    if (f.endsWith('.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={djLoad,djVoc,djGr,cmDe,colLoad,cmDeL,ltLoad,get LT(){return LT},tdK,cmF,cmOk:p=>cmOk(p),tdgOk:i=>tdgOk(i),djGK,djLaws,save,get S(){return S}};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' });
  });
  await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1200);
  const r = await p.evaluate(async () => {
    const o = {}; const x = await __t.djLoad(26); await __t.colLoad(); await __t.ltLoad();
    const [w1, w2] = x.V; const S = __t.S;
    // Từ: w1 đúng ngay ở Từ điển; w2 sai ở Từ điển rồi làm lại đúng ở Từ điển
    S.tv = S.tv || {}; S.tv[w1] = { k: 'b' }; S.tv[w2] = { k: 'h', nac: 1, ok: 0, d3: [], v: 0 }; S.tdv = { [w2]: 1 };
    o.tu = { w1, w2, tdK_w2: __t.tdK(w2) };
    // Cụm
    const C = __t.cmDeL(26); const [c1, c2] = C.map(c => c.p); S.cm = { [c1]: 1, [c2]: 1 }; S.cmh = { [c2]: 1 }; S.tdc = { [c2]: 1 };
    o.cum = { c1, c2, tdOk_c2: __t.cmOk(c2), deF_c2: __t.cmF(c2), deF_c1: __t.cmF(c1) };
    // Ngữ pháp
    const q = x.G.find(q => __t.djLaws(q).length === 1), q2 = x.G.find(q => q !== q && 0) || x.G.find(z => z !== q && __t.djLaws(z).length === 1 && __t.djLaws(z)[0] !== __t.djLaws(q)[0]);
    const l1 = __t.djLaws(q)[0], l2 = __t.djLaws(q2)[0]; S.tdg = { [l1]: 1, [l2]: 1 }; S.tdh = { [l2]: 1 }; S.tdr = { [l2]: 1 };
    o.np = { l1, l2, deBoQua_l1: __t.djGK(q), deBoQua_l2: __t.djGK(q2), td_l2: __t.tdgOk(l2) };
    __t.save(); window.__o = { w1, w2, c1, c2, q: q.n, q2: q2.n }; return o;
  });
  console.log(JSON.stringify(r));
  await p.evaluate(() => __t.djVoc(26)); await p.waitForTimeout(700);
  const words = await p.evaluate(() => [...document.querySelectorAll('[data-l]')].map(b => b.textContent.trim()));
  console.log('Học từ Đề 26 lượt đầu:', words.join(','), '| có w1 (đúng ngay ở Từ điển):', words.includes(r.tu.w1), '| có w2 (từng sai):', words.includes(r.tu.w2));
  await p.evaluate(() => __t.cmDe(26)); await p.waitForTimeout(700);
  const cum = await p.evaluate(() => document.querySelector('#app,main,body').innerText);
  console.log('Cụm Đề 26: có c1:', cum.includes(r.cum.c1), '| có c2:', cum.includes(r.cum.c2));
  const gd = await p.evaluate(async () => { const x = await __t.djLoad(26); return [x.gd, x.G.length] });
  console.log('Ngữ pháp Đề 26 đã xong / tổng:', gd.join('/'));
  console.log('lỗi JS:', er.join(' | ') || 'không'); await b.close();
})();
