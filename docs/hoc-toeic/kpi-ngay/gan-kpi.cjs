// node gan-kpi.cjs <so-luyen-toeic.html> : thanh KPI mỗi ngày = số câu ĐÚNG hôm nay, 5 mốc 🥉20 · 🥈40 · 🥇60 · 💎100 · 👑150 (v87), chuỗi ngày 🔥 (đạt ≥ 20 câu).
// Người sáng lập 11/12/2026: "bị ngộp vì phải học nhiều". Đếm mọi lần bấm đáp án .opt đúng (từ, cụm, ngữ pháp, đề, ôn). Lưu S.dk {ngày giờ máy: số câu}.
// Dải 7 chỉ số K1–K6 cũ gập vào "Số liệu 7 ngày". Dấu 🎯NGAY. Chạy lại thì bỏ qua.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🎯NGAY*/')){console.log('đã gắn sẵn');process.exit(0)}
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
// —— lõi
rep("let STREAK=0;",`let STREAK=0;/*🎯NGAY*/const DK=[20,40,60,100,150],DKM=['🥉','🥈','🥇','💎','👑'],DKT=['đồng','bạc','vàng','kim cương','vương miện'],dkD=t=>new Date(t).toLocaleDateString('sv');
function dkN(d){return (S.dk||{})[d||dkD(now())]||0}
function dkStreak(){let n=0,t=now();if(dkN(dkD(t))<DK[0])t-=864e5;while(n<999&&dkN(dkD(t))>=DK[0]){n++;t-=864e5}return n}
function dkBar(sm){const n=dkN(),lv=DK.filter(x=>n>=x).length,st=dkStreak(),top=lv>=DK.length,lo=lv?DK[lv-1]:0,hi=DK[Math.min(lv,DK.length-1)],pct=top?100:(n-lo)/(hi-lo)*100;
const msg=top?'Vượt 👑! Làm thêm là lời.':lv?\`còn \${hi-n} câu tới \${DKM[lv]}\`:\`còn \${DK[0]-n} câu là giữ chuỗi\`;
return \`<div class="dk\${sm?' sm':''}" id="dk"><div class="dkt"><b>🎯 \${n}</b><span class="dkm">\${sm?'':'câu đúng hôm nay · '}\${msg}</span><span class="dks" title="Số ngày liền đạt ≥ \${DK[0]} câu">🔥 \${st}</span></div>
<div class="dkb" role="progressbar" aria-label="Câu đúng tới mốc kế tiếp" aria-valuemin="\${lo}" aria-valuemax="\${hi}" aria-valuenow="\${Math.min(n,hi)}"><i style="width:\${pct}%"></i></div>\${sm?'':\`<div class="dkr">\${DK.map((x,i)=>\`<em class="\${n>=x?'on':''}">\${n>=x?DKM[i]:'○'} \${x}</em>\`).join('')}</div>\`}\${sm?'':(typeof bdLine==='function'?bdLine():'')}</div>\`}
function dkHit(){S.dk=S.dk||{};const d=dkD(now()),b=dkN(d);S.dk[d]=b+1;const ks=Object.keys(S.dk).sort();if(ks.length>120)ks.slice(0,ks.length-120).forEach(k=>delete S.dk[k]);
if(typeof bdHit==='function')bdHit();save();const m=DK.indexOf(b+1);if(m>=0)dkWin(m);if(typeof bdCheck==='function')bdCheck();
const e=document.getElementById('dk');if(e)e.outerHTML=dkBar(e.classList.contains('sm'))}
const DKQ=[];function dkToast(a,b,fan){DKQ.push([a,b,fan]);if(DKQ.length===1)dkShow()}
function dkShow(){const x=DKQ[0];if(!x)return;let t=document.getElementById('dkw');if(!t){t=document.createElement('div');t.id='dkw';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
t.innerHTML=\`<b>\${x[0]}</b><span>\${x[1]}</span>\`;t.className='';void t.offsetWidth;t.className='show';
if(snd().fx){const c=ac();if(c){const s=c.currentTime+.3;[523.25,659.25,783.99,1046.5].concat(x[2]?[1318.5,1568]:[]).forEach((f,i)=>tone(f,s+i*.09,.5,.1,'triangle'))}}
setTimeout(()=>{t.className='';setTimeout(()=>{DKQ.shift();dkShow()},400)},2800)}
function dkWin(m){dkToast(\`\${DKM[m]} Mốc \${DKT[m]}: \${DK[m]} câu đúng!\`,[\`Hôm nay đã giữ chuỗi 🔥 \${dkStreak()} ngày. Dừng ở đây cũng được.\`,'Gấp đôi mức tối thiểu. Giỏi lắm.','Mốc vàng! Hôm nay học rất đều.','Kim cương: 100 câu đúng trong một ngày.','Vương miện: mốc cao nhất hôm nay. Nghỉ ngơi nhé!'][m],m>0)}`);
// —— đếm: mỗi lần bấm đáp án đúng (một nút chỉ tính 1 lần)
rep("if(b.classList.contains('ok'))sfx('ok');","if(b.classList.contains('ok')){sfx('ok');if(!b.dataset.dk){b.dataset.dk=1;dkHit()}}");
// —— chỗ hiện: dải trên (thay 7 ô KPI, gập chúng lại) + thanh tập trung (khi làm bài)
rep('<div class="kpi">${[','${dkBar()}<details class="kpd"><summary>Số liệu 7 ngày</summary><div class="kpi">${[');
rep("].map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')}</div></div></div>","].map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')}</div></details></div></div>");
rep('${sd.mu?\'🎵\':\'🎵̸\'} Nhạc</button></div></div><main','${sd.mu?\'🎵\':\'🎵̸\'} Nhạc</button></div><div class="wrap">${dkBar(1)}</div></div><main');
// —— CSS (biến chung, không màu lẻ ngoài trắng trên dải xanh như .kpi)
rep("</style>",`/*🎯NGAY*/.dk{margin:8px 0 4px}.dk.sm{margin:4px 0 0}
.dkt{display:flex;align-items:baseline;gap:8px;font-size:15px;line-height:1.3}.dkt b{font-size:22px;font-variant-numeric:tabular-nums;white-space:nowrap}.dk.sm .dkt b{font-size:17px}
.dkm{flex:1;opacity:.92}.dks{font-weight:700;white-space:nowrap}
.dkb{height:10px;border-radius:99px;background:rgba(255,255,255,.22);margin:6px 0 4px;overflow:hidden}.dk.sm .dkb{height:6px;margin:4px 0 2px}
.dkb i{display:block;height:100%;border-radius:99px;background:#fff;transition:width .4s ease}
.dkr{display:flex;justify-content:space-between;gap:4px;font-size:13px;line-height:1.3;white-space:nowrap;font-variant-numeric:tabular-nums}.dkr em{font-style:normal;opacity:.85}.dkr em.on{opacity:1;font-weight:700}
.kpd summary{font-size:14px;opacity:.9;min-height:44px;display:flex;align-items:center;cursor:pointer}
#dkw{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translate(-50%,-160%);width:min(92vw,420px);background:var(--card);color:var(--ink);border:2px solid var(--ok);border-radius:14px;padding:10px 14px;box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:50;transition:transform .35s ease;pointer-events:none}
#dkw.show{transform:translate(-50%,0)}#dkw b{display:block;font-size:17px}#dkw span{font-size:15px;color:var(--mut)}
@media (prefers-reduced-motion:reduce){.dkb i,#dkw{transition:none}}
</style>`);
fs.writeFileSync(F,h);console.log('đã gắn 🎯NGAY');
