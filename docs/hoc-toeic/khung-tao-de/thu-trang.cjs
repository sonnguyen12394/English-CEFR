// node thu-trang.cjs <thư mục so-luyen/v2> NN : mở Sổ luyện + Khung trong Chromium (không cần máy chủ), kiểm Đề NN có 100 câu, lời giải, luật,
// tab Thi có Đề NN, Học từ chạy, Khung có Đề NN, không lỗi JS. KHÔNG thay kiểm trên iPhone.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || '.') + '/', NN = +process.argv[3];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 375, height: 740 } }); const p = await c.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
  await p.route('http://sl.test/**', r => { const f = R + decodeURIComponent(new URL(r.request().url()).pathname.slice(1)).split('?')[0]; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    let bd = fs.readFileSync(f); if (f.endsWith('so-luyen-toeic.html')) bd = bd.toString().replace('revQBu();(async()=>{', 'window.__t={loadD,allQ,djVoc};revQBu();(async()=>{');
    r.fulfill({ body: bd, contentType: f.endsWith('.json') ? 'application/json' : f.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' }) });
  const ok = []; await p.goto('http://sl.test/so-luyen-toeic.html'); await p.waitForTimeout(1500);
  ok.push(await p.evaluate(async n => { if (!window.__t) return 'không gắn được móc thử (trang đổi?)'; const d = await __t.loadD(n), Q = __t.allQ(d); return Q.length + ' câu · có luật ' + Q.filter(q => q.law).length + ' · thiếu lời giải ' + Q.filter(q => !q.lg).length }, NN));
  await p.click('[data-tab="thi"]').catch(() => {}); await p.waitForTimeout(700); ok.push('tab Thi có Đề ' + NN + ': ' + (await p.evaluate(n => document.body.innerText.includes('Đề ' + n), NN) ? 'có' : 'KHÔNG'));
  await p.evaluate(n => window.__t && __t.djVoc(n), NN); await p.waitForTimeout(800); ok.push('Học từ: ' + (await p.evaluate(() => document.body.innerText.slice(0, 80).replace(/\n/g, ' '))));
  await p.goto('http://sl.test/khung-tao-de.html'); await p.waitForTimeout(1500); ok.push('Khung có Đề ' + NN + ': ' + (await p.evaluate(n => document.body.innerText.includes('Đề ' + n), NN) ? 'có' : 'KHÔNG'));
  console.log(ok.join('\n') + '\nlỗi JS: ' + (er.length ? er.join(' | ') : 'không')); await b.close() })();
