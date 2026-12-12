// node gan-kiem-am.cjs <so-luyen-toeic.html> : 🩺 Kiểm âm thanh TẠM ở màn "chạm từ → loại từ → nghĩa" (người sáng lập 12/12/2026:
// "tạo các nút chức năng để tôi bấm xem nó đang lỗi chỗ nào: 2 nút 2 từ test, 3 nút 3 kiểu âm thanh"). Gắn sau gan-cai-dat.cjs. Dấu 🩺KA.
// Nút: 🗣 hello · 🗣 information (đi đúng đường đọc từ thật: tvSayQuiet) · ✓ Ting đúng · ✗ Ting sai · 🎵 Nhạc bật/tắt (bỏ qua công tắc trong ⚙️).
// Nhật ký: ghi MỌI lần gọi đọc / dừng / bắt đầu (ms) / xong / lỗi, ting kêu hay bị chặn, nhạc bật / tắt — cả khi chạm từ thật trong bài.
// Bỏ tính năng: dựng lại từ bản trước (không chạy script này).
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🩺KA*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*⚙️CD*/'))throw new Error('chưa gắn gan-cai-dat');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep('id="hint" style="font-size:17px">Chọn một từ ở cột trái.</p><div id="tvi" style="margin-top:12px"></div>',
'id="hint" style="font-size:17px">Chọn một từ ở cột trái.</p><div id="tvi" style="margin-top:12px"></div>${kaBox()}');
rep("a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}",
"a.currentTime=0;const p=a.play();if(p&&p.then)p.then(()=>kaL('🔔 ting '+k+' kêu'+(tvOn()?' (đè lên giọng)':'')),er=>kaL('⚠ ting '+k+' bị chặn: '+(er&&er.name)))}catch(e){kaL('⚠ ting lỗi: '+e.message)}}");
rep("function tvSayQuiet(w){try{window.__tvU=null;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.95;tvSpeak(u)}",`function tvSayQuiet(w){try{window.__tvU=null;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.95;try{kaL('↪ hàm đọc từ "'+w+'"');kaU(u)}catch(_){}tvSpeak(u)}`);
rep("function themView(){",`/*🩺KA*/const KA=[];
function kaL(t){try{const d=new Date();KA.unshift(String(d.getSeconds()).padStart(2,'0')+'.'+String(d.getMilliseconds()).padStart(3,'0')+'  '+t);if(KA.length>30)KA.length=30;const e=document.getElementById('kalog');if(e)e.textContent=KA.join('\\n')}catch(e){}}
function kaBox(){return '<section class="ka" aria-label="Kiểm âm thanh"><p class="ka-h">🩺 Kiểm âm thanh <span>(tạm)</span></p><p class="ka-s">Bộ ghi giọng: '+(kaGan()?'gắn được':'KHÔNG gắn được')+' · Bộ âm: '+(WA?WA.state+(WA.__alive?', luôn mở':''):'chưa có')+'</p><div class="ka-r ka-2"><button type="button" class="btn ghost" data-ka="w:hello">🗣 hello</button><button type="button" class="btn ghost" data-ka="w:information">🗣 information</button></div><div class="ka-r ka-3"><button type="button" class="btn ghost" data-ka="ok">🔔 Đúng</button><button type="button" class="btn ghost" data-ka="no">🔕 Sai</button><button type="button" class="btn ghost" data-ka="mu" aria-pressed="'+!!MU+'">🎵 Nhạc</button></div><div class="ka-r ka-2"><button type="button" class="btn ghost" data-ka="tm" aria-pressed="'+((snd().tm||'wa')==='wa')+'">Ting: Web Audio</button><button type="button" class="btn ghost" data-ka="tm2" aria-pressed="'+(snd().tm==='au')+'">Ting: thẻ audio</button></div><pre id="kalog" class="ka-log">'+(KA.length?esc(KA.join('\\n')):'Bấm nút hoặc chạm từ, nhật ký hiện ở đây.')+'</pre><div class="ka-r ka-2"><button type="button" class="btn ghost" data-ka="cp">📋 Sao chép</button><button type="button" class="btn ghost" data-ka="x">🧹 Xoá</button></div></section>'}
try{const sp0=speechSynthesis.speak.bind(speechSynthesis),cc0=speechSynthesis.cancel.bind(speechSynthesis);
speechSynthesis.cancel=()=>{try{if(speechSynthesis.speaking||speechSynthesis.pending)kaL('⏹ dừng giọng cũ')}catch(e){}cc0()};
speechSynthesis.speak=u=>{try{kaL('🗣 gọi đọc "'+String(u.text||'').slice(0,24)+'"'+(speechSynthesis.speaking?' · máy báo đang nói':'')+(speechSynthesis.pending?' · còn hàng chờ':''));kaU(u)}catch(e){}sp0(u)};speechSynthesis.speak.__ka=1}catch(e){}
const kaGan=()=>{try{return speechSynthesis.speak.__ka===1}catch(e){return false}};
function kaU(u){if(u.__ka)return;u.__ka=1;const t0=performance.now(),w=String(u.text||'').slice(0,24);let st=0;
u.addEventListener('start',()=>{st=1;kaL('▶ "'+w+'" bắt đầu sau '+Math.round(performance.now()-t0)+' ms')});
u.addEventListener('end',()=>kaL('■ "'+w+'" xong ('+Math.round(performance.now()-t0)+' ms)'));
u.addEventListener('error',e=>kaL('⚠ "'+w+'" lỗi: '+(e&&e.error)));
let en=0;u.addEventListener('end',()=>{en=1});u.addEventListener('error',()=>{en=1});setTimeout(()=>{if(!st&&!en)kaL('⚠ "'+w+'" sau 1,5 s chưa bắt đầu')},1500)}
const kaTen=b=>b.dataset.ka?(b.dataset.ka.startsWith('w:')?b.dataset.ka.slice(2):b.textContent.trim()):'ô "'+b.textContent.trim().slice(0,14)+'"';
const KASEL='[data-ka],[data-l],[data-m],[data-r]';
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest(KASEL);if(b&&!/cp|x/.test(b.dataset.ka||''))kaL('👇 chạm '+kaTen(b))},{capture:true,passive:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(KASEL);if(b&&!/cp|x/.test(b.dataset.ka||''))kaL('👆 nhận bấm '+kaTen(b)+(b.disabled?' (nút đang khoá)':''))},true);
try{const m1=muStart,m0=muStop;muStart=function(){const a=!!MU;m1();if(!a&&MU)kaL('🎵 nhạc bật · bộ âm: '+(WA?WA.state:'chưa có'))};muStop=function(){const a=!!MU;m0();if(a)kaL('🎵 nhạc tắt')}}catch(e){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ka]');if(!b)return;const k=b.dataset.ka;
if(k.startsWith('w:'))tvSayQuiet(k.slice(2));
else if(k==='ok'||k==='no'){if(cdV('vol')<=0)kaL('⚠ âm lượng tiếng đúng / sai đang 0');if((snd().tm||'wa')==='wa')sfxW(k);else sfxA(k)}
else if(k==='tm'||k==='tm2'){snd().tm=k==='tm'?'wa':'au';save();document.querySelector('[data-ka="tm"]').setAttribute('aria-pressed',k==='tm');document.querySelector('[data-ka="tm2"]').setAttribute('aria-pressed',k==='tm2');kaL('⚙ ting đi '+(k==='tm'?'Web Audio':'thẻ audio'))}
else if(k==='mu'){if(MU)muStop();else{const s=snd(),m=s.mu;s.mu=1;muStart();s.mu=m}b.setAttribute('aria-pressed',!!MU)}
else if(k==='cp'){const s=snd(),t='Sổ luyện · '+navigator.userAgent+'\\nting '+(s.tm||'wa')+' · hiệu ứng '+(s.fx?'bật':'tắt')+' · nhạc '+(s.mu?'bật':'tắt')+' · âm lượng '+cdV('vol')+'/'+cdV('mv')+'/'+cdV('tv')+'\\n'+KA.join('\\n');try{navigator.clipboard.writeText(t).then(()=>kaL('📋 đã chép, dán gửi Claude'),()=>kaL('⚠ không chép được'))}catch(_){kaL('⚠ không chép được')}}
else if(k==='x'){KA.length=0;const l=document.getElementById('kalog');if(l)l.textContent=''}});
function themView(){`);
rep("</style>",`/*🩺KA*/.ka{margin-top:16px;padding:12px;border:2px dashed var(--edge);border-radius:16px}
.ka-h{margin:0 0 4px;font-weight:800}.ka-s{margin:0 0 8px;font-size:14px;color:var(--mut)}.ka-h span{font-weight:400;color:var(--mut)}
.ka-r{display:grid;gap:8px;margin:8px 0}.ka-2{grid-template-columns:1fr 1fr}.ka-3{grid-template-columns:1fr 1fr 1fr}
.ka-r .btn[aria-pressed="true"]{background:var(--okbg);border-color:var(--ok)}
.ka-r .btn{min-height:44px;padding:8px 4px;font-size:15px;margin:0}
.ka-log{margin:8px 0 0;min-height:88px;max-height:420px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-size:14px;line-height:1.45;font-family:inherit;background:var(--bg);border-radius:12px;padding:8px}
</style>`);
fs.writeFileSync(F,h);console.log('ok 🩺KA');
