// node gan-cai-dat.cjs <so-luyen-toeic.html> : ⚙️ Chữ và âm thanh (người sáng lập 12/12/2026: "khi tôi thoát ra trang khác mở lại thì bị mất âm thanh,
// đồng thời tôi muốn chỉnh được âm lượng và cỡ chữ"). Gắn sau gan-bai-hoc.cjs. Dấu ⚙️CD.
// 1) Mất tiếng: iPhone treo / ngắt bộ âm thanh khi trang bị ẩn; mở lại thì bộ cũ không chạy nữa. Sửa: ẩn trang → tắt nhạc, đóng bộ cũ;
//    lần chạm kế tiếp tạo bộ mới, mở khoá, bật lại nhạc nếu đang ở bài học. Bộ bị "interrupted" (cuộc gọi…) cũng làm mới.
// 2) Âm lượng: 3 thanh trượt (tiếng đúng / sai · nhạc nền · giọng đọc), lưu S.snd.vol / mv / tv. 3) Cỡ chữ: 5 mức, phóng cả trang (zoom), lưu S.cz.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*⚙️CD*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🎓BH tiếng*/'))throw new Error('chưa gắn gan-bai-hoc');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("WA=new(window.AudioContext||window.webkitAudioContext)();","WA=new(window.AudioContext||window.webkitAudioContext)();cdBus(WA);tvAlive(WA);");
rep("out.gain.linearRampToValueAtTime(.5,c.currentTime+2)","out.gain.linearRampToValueAtTime(.5*cdV('mv'),c.currentTime+2)");
rep("lp.connect(out);out.connect(c.destination);","lp.connect(out);out.connect(c.__dst||c.destination);");
rep("function shell(inner){try{bdCheck()}catch(e){}","function shell(inner){try{bdCheck()}catch(e){}cdApply();");
rep('<div class="band pad"><div class="wrap"><h1>Sổ luyện TOEIC</h1>${dkBar()}','<div class="band pad"><div class="wrap"><div class="cdh"><h1>Sổ luyện TOEIC</h1><button type="button" class="cdg" data-cdg aria-label="Chỉnh cỡ chữ và âm lượng">Aa · 🔊</button></div>${dkBar()}');
rep('<button id="fx1"','<button id="cdg2" data-cdg aria-label="Chỉnh cỡ chữ và âm lượng">Aa</button><button id="fx1"');
rep("function themView(){",`/*⚙️CD*/const CDZ=[[.9,'Nhỏ'],[1,'Vừa'],[1.12,'Lớn'],[1.25,'Rất lớn'],[1.4,'Lớn nhất']];
function cdV(k){const s=snd(),v=s[k];return typeof v==='number'?v:1}
function cdApply(){try{document.body.style.zoom=S.cz&&S.cz!==1?S.cz:''}catch(e){}}
function cdBus(c){try{const real=c.destination,g=c.createGain();g.gain.value=cdV('vol');g.connect(real);c.__dst=real;c.__g=g;Object.defineProperty(c,'destination',{value:g,configurable:true})}catch(e){}}
let TVON=0;const tvOn=()=>performance.now()<TVON;const tvMu=()=>{try{if(MU&&WA){const g=MU.out.gain,t=WA.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.setTargetAtTime(.5*cdV('mv')*(tvOn()?.3:1),t,tvOn()?.03:.3)}}catch(e){}};
/*⚙️CD giọng đọc (v104): KHÔNG chặn gì — không đổi giọng, không chờ, không đọc lại, không mồi câu câm; cancel() gốc giữ nguyên. Chỉ: âm lượng giọng, giữ tham chiếu câu (tránh mất sự kiện), đo ms, hạ nhạc 30% lúc đọc.*/
try{const sp=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{try{u.volume=Math.min(1,cdV('tv'));window.__tvU=u;const t0=performance.now();u.addEventListener('start',()=>{window.__tvLat=Math.round(performance.now()-t0)});TVON=t0+1500+80*String(u.text||'').length;tvMu();const fin=()=>{if(window.__tvU===u){TVON=0;tvMu()}};u.addEventListener('end',fin);u.addEventListener('error',fin);setTimeout(tvMu,TVON-t0+50)}catch(e){}try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}sp(u)}}catch(e){}
/*⚙️CD tvSpeak (v107): iPhone KHÔNG cho bọc speechSynthesis.speak (nhật ký 🩺: "Bộ ghi giọng: KHÔNG gắn được") → làm việc ngay trong hàm đọc từ.
  Nhật ký iPhone: chạm hello → cancel() câu cũ → câu mới "xong (0 ms)" không hề bắt đầu = iPhone BỎ câu nói ngay sau cancel().
  Sửa không chờ: thấy câu kết thúc < 250 ms mà chưa bắt đầu → đọc lại NGAY trong sự kiện kết thúc (máy đọc đã rảnh), tối đa 2 lần.*/
function tvSpeak(u,n){n=n||0;try{u.volume=Math.min(1,cdV('tv'))}catch(e){}window.__tvU=u;const t0=performance.now();let st=0;
u.addEventListener('start',()=>{st=1;window.__tvLat=Math.round(performance.now()-t0)});
TVON=t0+1500+80*String(u.text||'').length;tvMu();setTimeout(tvMu,TVON-t0+50);
let en=0;const lai=(why,ms)=>{const r=new SpeechSynthesisUtterance(u.text);r.lang=u.lang;r.rate=u.rate;r.pitch=u.pitch;try{if(typeof kaL==='function')kaL('🔁 '+why+', đọc lại "'+String(u.text).slice(0,24)+'"'+(ms?' sau '+ms+' ms':''))}catch(e){}const go=()=>{try{if(typeof kaU==='function')kaU(r)}catch(e){}tvSpeak(r,n+1)};if(ms)setTimeout(()=>{if(window.__tvU===u)go()},ms);else go()};
const bo=()=>{en=1;if(st||window.__tvU!==u)return false;if(n<3&&performance.now()-t0<250){lai('iPhone bỏ câu',n?150*n:0);return true}return false};
setTimeout(()=>{if(st||en||window.__tvU!==u||n>=3)return;window.__tvU=null;try{speechSynthesis.cancel()}catch(e){}window.__tvU=u;lai('giọng kẹt',200)},700);
u.addEventListener('end',()=>{if(bo())return;if(window.__tvU===u){TVON=0;tvMu()}});
u.addEventListener('error',e=>{if(bo())return;if(window.__tvU===u){TVON=0;tvMu()}});
try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}speechSynthesis.speak(u)}
try{const _muS=muStart;muStart=function(){_muS();if(tvOn())tvMu()}}catch(e){}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;try{muStop()}catch(e){}const w=WA;WA=null;MU=null;if(w)setTimeout(()=>{try{w.close()}catch(e){}},900)});
addEventListener('pageshow',e=>{if(e.persisted&&WA){try{WA.close()}catch(_){}WA=null;MU=null}});
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const s=snd();if(!s.fx&&!s.mu)return;if(tvOn())return;try{if(WA&&WA.state!=='running'&&WA.state!=='closed'){try{WA.resume()}catch(_){}}const c=ac();if(c&&!c.__u){const b=c.createBuffer(1,1,22050),x=c.createBufferSource();x.buffer=b;x.connect(c.destination);x.start(0);c.__u=1}
if(c&&!MU&&s.mu&&document.querySelector('.fbar')&&!document.getElementById('pl')&&!document.getElementById('lt'))muStart()}catch(e){}},{capture:true,passive:true}));
function caiDat(){if(document.getElementById('cdp'))return;const s=snd(),z=S.cz||1,pc=v=>Math.round(v*100);
const sl=(k,t,mx,thu)=>\`<div class="cdr"><label for="cd-\${k}"><b>\${t}</b><span id="cdv-\${k}">\${pc(cdV(k))}%</span></label><div class="cdl"><input type="range" id="cd-\${k}" data-k="\${k}" min="0" max="\${mx}" step="5" value="\${pc(cdV(k))}"><button type="button" class="btn ghost cdt" data-thu="\${k}">\${thu}</button></div></div>\`;
document.body.insertAdjacentHTML('beforeend',\`<div id="cdp" role="dialog" aria-modal="true" aria-labelledby="cdh"><div class="cdbg" data-x></div><div class="cds" tabindex="-1"><p class="cdtt" id="cdh">Chữ và âm thanh</p>
<p class="cdlb">Cỡ chữ</p><div class="cdz" role="radiogroup" aria-label="Cỡ chữ">\${CDZ.map(([v,n])=>\`<button type="button" role="radio" aria-checked="\${v===z}" data-z="\${v}"><span style="font-size:\${Math.round(15*v)}px">Aa</span><small>\${n}</small></button>\`).join('')}</div>
<label class="cdsw">Tiếng đúng / sai<input type="checkbox" role="switch" data-sw="fx" \${s.fx?'checked':''}></label>\${sl('vol','Âm lượng tiếng đúng / sai',150,'▶ Thử')}<label class="cdsw">Nhạc nền khi học<input type="checkbox" role="switch" data-sw="mu" \${s.mu?'checked':''}></label>\${sl('mv','Âm lượng nhạc nền',100,'▶ Thử')}\${sl('tv','Giọng đọc',100,'▶ Thử')}<p class="note" id="cdtvk" aria-live="polite"></p>
<p class="note">Âm lượng chung vẫn chỉnh bằng nút bên hông iPhone. Không nghe gì thì xem công tắc im lặng và nút 🔊 / 🎵 ở thanh trên bài học.</p>
<div class="row"><button type="button" class="btn" data-x>Xong</button></div></div></div>\`);
const P=document.getElementById('cdp'),close=()=>{P.remove();document.removeEventListener('keydown',esc1)},esc1=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc1);P.querySelector('.cds').focus();
P.querySelectorAll('[data-x]').forEach(b=>b.onclick=close);
P.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{S.cz=+b.dataset.z;save();cdApply();P.querySelectorAll('[data-z]').forEach(x=>x.setAttribute('aria-checked',x===b))});
P.querySelectorAll('input[type=range]').forEach(r=>r.oninput=()=>{const k=r.dataset.k,v=+r.value/100;s[k]=v;save();document.getElementById('cdv-'+k).textContent=r.value+'%';
if(k==='vol'&&WA&&WA.__g)WA.__g.gain.setTargetAtTime(v,WA.currentTime,.05);if(k==='mv'&&MU&&WA)MU.out.gain.setTargetAtTime(.5*v,WA.currentTime,.1)});
P.querySelectorAll('[data-sw]').forEach(x=>x.onchange=()=>{const k=x.dataset.sw;s[k]=x.checked?1:0;save();if(k==='mu'){if(s.mu&&document.querySelector('.fbar'))muStart();else muStop()}if(k==='fx'&&s.fx)sfx('ok')});P.querySelectorAll('[data-thu]').forEach(b=>b.onclick=()=>{const k=b.dataset.thu;if(k==='vol'){const f=s.fx;s.fx=1;sfx('ok');s.fx=f}else if(k==='mv'){if(MU)return;const m=s.mu;s.mu=1;muStart();s.mu=m;setTimeout(()=>{if(!document.querySelector('.fbar'))muStop()},4000)}else{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Good morning. This is your practice.');u.lang='en-US';window.__tvLat=null;tvSpeak(u);const st=performance.now(),iv=setInterval(()=>{const el=document.getElementById('cdtvk');if(!el){clearInterval(iv);return}if(window.__tvLat!=null){el.textContent='Giọng đọc bắt đầu sau '+window.__tvLat+' ms';clearInterval(iv)}else if(performance.now()-st>4000){el.textContent='Giọng đọc chưa phát sau 4 giây';clearInterval(iv)}},100)}catch(e){}}})}
document.addEventListener('click',e=>{if(e.target.closest('[data-cdg]')){e.preventDefault();caiDat()}});
function themView(){`);
rep("</style>",`/*⚙️CD*/.cdh{display:flex;align-items:center;justify-content:space-between;gap:8px}.cdh h1{margin:0}
.cdg{min-height:44px;min-width:44px;padding:6px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.55);background:transparent;color:#fff;font:700 16px/1 "Be Vietnam Pro",system-ui,sans-serif;white-space:nowrap;cursor:pointer}
body:has(.fbar) #cdg2{order:2}body:has(.fbar) #cdg2::before{content:"Aa";font-size:19px;font-weight:800;color:var(--mut)}
#cdp{position:fixed;inset:0;z-index:200;display:flex;align-items:flex-end;justify-content:center}.cdbg{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.cds{position:relative;width:100%;max-width:640px;max-height:88vh;overflow:auto;background:var(--bg);color:var(--ink);border-radius:20px 20px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 24px rgba(0,0,0,.2);animation:cdUp .25s ease-out}
@keyframes cdUp{from{transform:translateY(40px);opacity:0}}@media (prefers-reduced-motion:reduce){.cds{animation:none}}
.cdtt{font-size:22px;font-weight:800;margin:0 0 12px}.cdlb{font-weight:700;margin:0 0 6px}
.cdz{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-bottom:16px}
.cdz button{min-height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font-weight:800;cursor:pointer;box-shadow:0 3px 0 var(--edge,var(--line))}
.cdz button small{font-size:12px;font-weight:600;color:var(--mut)}.cdz button[aria-checked=true]{border-color:var(--band);box-shadow:0 3px 0 var(--band-d,var(--band));background:var(--okbg)}
.cdr{margin:0 0 14px}.cdr label{display:flex;justify-content:space-between;margin-bottom:4px}.cdl{display:flex;gap:10px;align-items:center}
.cdl input{flex:1;min-width:0;height:44px;accent-color:var(--band)}.cdt{flex:0 0 auto;min-height:44px;padding:6px 12px}
</style>`);
// 4) (v95) Tiếng đúng / sai phát bằng thẻ <audio> (cùng đường với giọng đọc): Safari iPhone tắt Web Audio khi gạt công tắc im lặng, còn <audio> và giọng đọc vẫn kêu.
//    Âm tổng hợp sẵn thành tệp WAV trong máy (không tải mạng), âm lượng "nướng" vào mẫu (iPhone không cho chỉnh volume của <audio>).
rep("function sfx(k){if(!snd().fx)return;const c=ac();if(!c)return;if(c.state!=='running'){c.resume().then(()=>sfx2(k,c)).catch(()=>{});return}sfx2(k,c)}",
"function sfx(k){if(!snd().fx)return;if(k==='ok')STREAK++;else STREAK=0;const kk=k==='ok'&&STREAK%5===0?'great':k;if((snd().tm||'wa')==='wa')sfxW(kk);else sfxA(kk)}");
// (v98) giọng đọc: chọn sẵn giọng en-US có trong máy, giữ tham chiếu câu đọc, chờ 120 ms sau cancel() (iPhone bỏ câu đọc gọi ngay sau cancel), mở lại nếu bị treo, hạ nhạc khi đọc, đo ms trong bảng.
// (v97) đang đọc từ thì "ting" đi đường Web Audio (trộn được với giọng đọc); thẻ <audio> trên iPhone cắt ngang giọng đọc khi bấm nhanh.
rep("function themView(){",`/*⚙️CD am*/const SFXT={ok:[[523.25,0,.35,.12,1],[659.25,.07,.35,.12,1],[783.99,.14,.35,.12,1]],no:[[392,0,.25,.08,1],[330,.14,.35,.07,1]]};SFXT.great=SFXT.ok.concat([1046.5,1318.5,1568,2093].map((f,i)=>[f,.25+i*.06,.4,.08,0]));
const SFXC={};function sfxWav(k,vol){const R=22050,T=SFXT[k],L=Math.ceil(R*Math.max(...T.map(x=>x[1]+x[2]))+R*.05),d=new Float32Array(L);
T.forEach(([f,t0,du,v,tri])=>{const a=Math.floor(t0*R),n=Math.floor(du*R);for(let i=0;i<n&&a+i<L;i++){const t=i/R,env=t<.02?v*t/.02:v*Math.exp(Math.log(.0001/v)*(t-.02)/(du-.02)),ph=2*Math.PI*f*t;d[a+i]+=env*(tri?2/Math.PI*Math.asin(Math.sin(ph)):Math.sin(ph))}});
const g=2.6*vol,b=new DataView(new ArrayBuffer(44+L*2)),w=(o,x)=>[...x].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+L*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,L*2,true);
for(let i=0;i<L;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]*g))*32767,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
/*⚙️CD v108: nhật ký iPhone — ting phát bằng <audio> ngay trước khi đọc làm giọng kẹt (bắt đầu mà không bao giờ xong, câu sau bị bỏ). Mặc định ting đi Web Audio (không mở thẻ media); S.snd.tm='au' quay về <audio>.*/
/*⚙️CD v109 (người sáng lập: "nhạc nền với giọng đọc đâu có xung đột, cho ting giống nhạc nền"): nhạc nền = bộ âm chạy LIÊN TỤC nên không mở lại kênh âm thanh của iPhone. Ting trước đây mở kênh từ im lặng ngay lúc giọng bắt đầu → giọng kẹt.
  Sửa: bộ âm có 1 dòng âm gần như câm (0,0001) chạy suốt như nhạc nền → ting chỉ trộn vào kênh đang mở. Chạm không còn đóng / dựng bộ âm mới khi bị 'interrupted' (chỉ resume).*/
function tvAlive(c){try{if(!c||c.__alive)return;const o=c.createOscillator(),g=c.createGain();o.frequency.value=440;g.gain.value=.0001;o.connect(g);g.connect(c.__dst||c.destination);o.start();c.__alive=1}catch(e){}}
function sfxW(k){try{const c=ac();if(!c)return;if(c.state!=='running')c.resume();const t=c.currentTime+.01;SFXT[k].forEach(x=>tone(x[0],t+x[1],x[2],x[3],x[4]?'triangle':'sine'));try{if(typeof kaL==='function')kaL('🔔 ting '+k+' (Web Audio · '+c.state+')')}catch(e){}}catch(e){}}
function sfxA(k){try{const v=cdV('vol');if(v<=0)return;const key=k+':'+v;let a=SFXC[key];if(!a){a=SFXC[key]=new Audio(sfxWav(k,v));a.preload='auto'}a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function themView(){`);
// (v96) giọng đọc bị chậm sau v95: bỏ đặt audioSession lúc tải + tệp câm lúc chạm đầu; ac() chỉ đặt audioSession khi khác 'playback'; không gọi cancel() khi giọng đọc đang rảnh.
rep("if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}return WA}","if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}return WA}");
// 5) Gộp 3 nút (Aa · 🔊 · 🎵) trên thanh bài học thành 1 nút ⚙️; bật / tắt tiếng và nhạc chuyển vào bảng.
rep("</style>",`/*⚙️CD gộp*/body:has(.fbar) #fx1,body:has(.fbar) #fx2{display:none}body:has(.fbar) #cdg2::before{content:"⚙️";font-size:24px;font-weight:400;color:inherit}
.cdsw{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;margin:0 0 4px;font-weight:700;cursor:pointer}
.cdsw input{appearance:none;-webkit-appearance:none;flex:0 0 auto;width:52px;height:32px;border-radius:99px;background:var(--line);position:relative;cursor:pointer;margin:0;transition:background .2s}
.cdsw input::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .2s}
.cdsw input:checked{background:var(--ok)}.cdsw input:checked::after{transform:translateX(20px)}.cdsw input:focus-visible{outline:3px solid var(--band);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cdsw input,.cdsw input::after{transition:none}}
</style>`);
// (v102) Giọng đọc ưu tiên: lúc đang đọc, tiếng đúng / sai chờ đọc xong mới kêu (không chen); chạm không đánh thức bộ âm thanh khi đang đọc.
rep("/*🎓BH tiếng*/['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const s=snd();if(!s.fx&&!s.mu)return;","/*🎓BH tiếng*/['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const s=snd();if(!s.fx&&!s.mu)return;if(tvOn())return;");
// (v107) Đọc từ đi qua tvSpeak (âm lượng giọng, hạ nhạc, đọc lại khi iPhone bỏ câu).
rep("function tvSayQuiet(w){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.95;speechSynthesis.speak(u)}","function tvSayQuiet(w){try{window.__tvU=null;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.95;tvSpeak(u)}");
fs.writeFileSync(F,h);console.log('ok ⚙️CD');
