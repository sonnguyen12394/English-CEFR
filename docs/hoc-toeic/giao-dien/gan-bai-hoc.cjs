// node gan-bai-hoc.cjs <so-luyen-toeic.html> : giao diện chung cho MỌI màn học (chế độ bài học = có thanh .fbar), theo tinh thần app học ngôn ngữ dạng bài ngắn
// (người sáng lập 12/12/2026: "thiết kế lại lúc học giống như của Duolingo cho thống nhất UI UX"; chốt: mọi màn học một lần, giữ "chạm là chấm").
// Không chép hình / tiếng / tên của app khác; chỉ lấy tinh thần: thanh trên gọn (✕ · tiến độ · âm thanh), nền phẳng, nút nổi khối có gờ đáy,
// kết quả luôn ở khung trượt từ đáy + 1 nút TIẾP TỤC to, ✕ = quay lại màn trước. Dấu 🎓BH. Gắn sau cùng (sau gan-vt.cjs).
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🎓BH*/')){console.log('đã gắn sẵn');process.exit(0)}
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
// 1) Luyện câu của đề, Part 5 (1 câu): kết quả + nút Tiếp vào khung đáy như các màn khác
rep("if(--left===0){const nx=document.getElementById('nx');nx.disabled=false;nx.onclick=()=>{st.lp.ui=ui+1;save();djLu(k)}}",
"if(--left===0){const nx=document.getElementById('nx');nx.disabled=false;nx.onclick=()=>{st.lp.ui=ui+1;save();djLu(k)};/*🎓BH*/if(u.p===5){const fq=A.querySelector('.fbq'),r0=nx.parentNode;let fb=document.getElementById('fb');if(!fb){fb=document.createElement('div');fb.id='fb';document.getElementById('v').appendChild(fb)}fb.innerHTML=fq.innerHTML+'<div class=\"row\"></div>';fq.innerHTML='';fb.lastChild.appendChild(nx);if(!r0.children.length)r0.remove()}}");
// 2) Xếp loại từ giai đoạn 2: tổng kết câu vào khung đáy (trước đây nằm dưới gợi ý)
rep("hint+=`<div class=\"box ${ok?'ok':'no'}\"><p><b>${ok?'✓ Đúng hết cả 2 bài':'Câu này sẽ gặp lại'}</b></p>",
"document.getElementById('fb').innerHTML=`<div class=\"box ${ok?'ok':'no'}\"><p><b>${ok?'✓ Đúng hết cả 2 bài':'✗ Câu này sẽ gặp lại'}</b></p>");
// 3) Hành vi chung: ✕ = quay lại màn trước (nút ‹ cũ ẩn đi); chú chó đứng trên khung đáy, không che câu hỏi
rep("function themView(){",`/*🎓BH*/document.addEventListener('click',e=>{const x=e.target.closest('#fx0');if(!x)return;const b=document.getElementById('bk');if(b){e.stopImmediatePropagation();e.preventDefault();try{hush();stopT()}catch(_){}b.click()}},true);
const bhH=()=>{const f=document.getElementById('fb');const v=f&&f.childElementCount?Math.max(0,innerHeight-f.getBoundingClientRect().top):0;document.documentElement.style.setProperty('--fbh',v+'px')};
new MutationObserver(()=>requestAnimationFrame(bhH)).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',bhH);
function themView(){`);
rep("</style>",`/*🎓BH · chế độ bài học*/:root{--edge:light-dark(#b8cbc2,#24413a);--band-d:light-dark(#094a38,#05281f);--ok-d:color-mix(in srgb,var(--ok) 72%,#000);--no-d:color-mix(in srgb,var(--no) 72%,#000)}
body:has(.fbar){background:var(--bg)}
body:has(.fbar) .fbar{background:var(--bg);color:var(--ink);padding-bottom:0}
body:has(.fbar) .fbar .wrap{gap:4px}
body:has(.fbar) .fbar button{font-size:0;width:44px;min-width:44px;height:44px;padding:0;border:0;border-radius:12px;color:var(--mut);background:transparent;opacity:1}
body:has(.fbar) .fbar button::before{font-size:24px;line-height:44px}
body:has(.fbar) #fx0::before{content:"✕";font-weight:700;color:var(--mut)}
body:has(.fbar) #fx1[aria-pressed=true]::before{content:"🔊"}body:has(.fbar) #fx1[aria-pressed=false]::before{content:"🔈";opacity:.5}
body:has(.fbar) #fx2[aria-pressed=true]::before{content:"🎵"}body:has(.fbar) #fx2[aria-pressed=false]::before{content:"🎵";opacity:.35}
body:has(.fbar) .fbar :is(.dkr,.dkt,small){color:var(--mut)}
body:has(.fbar) .fbar .hbar,body:has(.fbar) .pbar .hbar{height:14px!important;border-radius:99px;background:var(--line)!important;overflow:hidden}
body:has(.fbar) .fbar .hbar i,body:has(.fbar) .pbar .hbar i{background:var(--ok)!important;border-radius:99px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.14),inset 0 3px 0 rgba(255,255,255,.28)}
body:has(.fbar) .pbar{background:var(--bg);color:var(--ink);padding-top:4px;padding-bottom:8px;margin-bottom:8px}
body:has(.fbar) .pbar .wrap>div:first-child{font-size:15px!important;color:var(--mut)}
body:has(.fbar) .pbar :is(button,a):not(.nxtop){color:var(--ink);border-color:var(--line);background:var(--card)}
body:has(.fbar) .pbar .nxtop{background:var(--band);color:#fff;box-shadow:0 4px 0 var(--band-d);border-radius:16px}
body:has(.fbar) #v>.card{background:transparent;border:0;padding:4px 0}
body:has(.fbar) #v>.card>.mode:first-child{text-transform:uppercase;letter-spacing:.4px;font-size:13px;font-weight:800;color:var(--mut)}
body:has(.fbar) #v #bk{display:none}body:has(.fbar) #v .row:has(>#bk):not(:has(>:not(#bk))){display:none}
body:has(.fbar) :is(.opt,.vto,.btn.ghost,.xgbt){border:2px solid var(--line);border-radius:16px;box-shadow:0 4px 0 var(--edge);margin-bottom:4px;transition:transform .08s,box-shadow .08s}
body:has(.fbar) .xgbt{border-color:var(--p,var(--line));box-shadow:0 4px 0 color-mix(in srgb,var(--p,var(--line)) 55%,var(--edge))}
body:has(.fbar) :is(.opt,.vto,.btn,.xgbt):active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 var(--edge)}
body:has(.fbar) :is(.opt,.vto)[aria-pressed=true]{border-color:var(--band);box-shadow:0 4px 0 var(--band-d)}
body:has(.fbar) :is(.opt,.vto).ok{border-color:var(--ok);box-shadow:0 4px 0 var(--ok-d)}
body:has(.fbar) :is(.opt,.vto).no{border-color:var(--no);box-shadow:0 4px 0 var(--no-d)}
body:has(.fbar) :is(.opt,.vto):disabled:not(.ok):not(.no){opacity:.6}
body:has(.fbar) .btn:not(.ghost){border-radius:16px;font-weight:800;box-shadow:0 4px 0 var(--band-d);margin-bottom:4px}
body:has(.fbar) .btn:not(.ghost):disabled{box-shadow:none;opacity:.45}
body:has(.fbar) .vtk{border-radius:12px}
body:has(.fbar) #fb .box>p:first-child{font-size:22px;font-weight:800}
body:has(.fbar) #fb .row:last-child .btn:not(.ghost){text-transform:uppercase;letter-spacing:.6px}
body:has(.fbar) #fb .row:last-child .btn:not(.ghost){color:var(--bg)!important}body:has(.fbar) #fb:has(.box.ok):not(:has(.box.no)) .row:last-child .btn:not(.ghost){box-shadow:0 4px 0 var(--ok-d)}
body:has(.fbar) #fb:has(.box.no) .row:last-child .btn:not(.ghost){box-shadow:0 4px 0 var(--no-d)}
body:has(.fbar) #dog{bottom:calc(var(--fbh,0px) + 2px);width:72px;transition:transform .38s cubic-bezier(.3,1.5,.5,1),bottom .2s}
body:has(.fbar):has(#fb .box) #dog{bottom:calc(var(--fbh,0px) - 34px);z-index:60}body:has(.fbar):has(#fb .box) #dog .dog-bub{display:none}
body:has(.fbar) .fbar{display:flex;align-items:center;gap:6px;padding-left:max(10px,env(safe-area-inset-left,0px));padding-right:max(10px,env(safe-area-inset-right,0px))}
body:has(.fbar) .fbar>.wrap{display:contents}body:has(.fbar) .fbar>.wrap>span{display:none}
body:has(.fbar) #fx0{order:0}body:has(.fbar) #fx1,body:has(.fbar) #fx2{order:2}
body:has(.fbar) .fbar #dk{order:1;flex:1;display:flex;align-items:center;gap:8px;margin:0;min-width:0}
body:has(.fbar) .fbar #dk .dkt{display:contents}body:has(.fbar) .fbar #dk .dkm{display:none}
body:has(.fbar) .fbar #dk .dkt b,body:has(.fbar) .fbar #dk .dks{order:2;font-size:16px;font-weight:800;color:var(--ink);white-space:nowrap}
body:has(.fbar) .fbar #dk .dkb{order:1;flex:1;height:14px;border-radius:99px;background:var(--line);overflow:hidden;margin:0}
body:has(.fbar) .fbar #dk .dkb i{display:block;height:100%;background:var(--ok);border-radius:99px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.14),inset 0 3px 0 rgba(255,255,255,.28)}
body:has(.fbar):has(.pbar) .fbar #dk .dkb{visibility:hidden}
body:has(.fbar) .pbar .dbuoc{display:none}
body:has(.fbar) :is(#vtm,#xgm){font-size:20px;line-height:1.4;font-weight:800;color:var(--ink);text-transform:none;letter-spacing:0}
@media (prefers-reduced-motion:reduce){body:has(.fbar) :is(.opt,.vto,.btn,.xgbt){transition:none}body:has(.fbar) :is(.opt,.vto,.btn,.xgbt):active{transform:none}}
</style>`);
// 4) Tiếng khi chọn đúng / sai phát NGAY trong lượt chạm (người sáng lập 12/12/2026: "khi tôi chọn đúng thì tôi muốn có âm thanh chứ không chỉ khi qua câu mới").
// Gốc lỗi: tiếng được gọi trong setTimeout (ngoài lượt chạm); Safari iPhone giữ âm thanh bị treo tới lần chạm sau → chỉ kêu khi bấm Tiếp.
rep("addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;setTimeout(()=>{if(b.classList.contains('ok')){sfx('ok');if(!b.dataset.dk){b.dataset.dk=1;dkHit()}}else if(b.classList.contains('no')){sfx('no');if(!b.dataset.dk){b.dataset.dk=1;CB=0}}},0)},true);",
"addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;if(b.classList.contains('ok')){sfx('ok');if(!b.dataset.dk){b.dataset.dk=1;dkHit()}}else if(b.classList.contains('no')){sfx('no');if(!b.dataset.dk){b.dataset.dk=1;CB=0}}});");
rep("function sfx(k){if(!snd().fx)return;const c=ac();if(!c)return;const t=c.currentTime;",
"function sfx(k){if(!snd().fx)return;const c=ac();if(!c)return;if(c.state!=='running'){c.resume().then(()=>sfx2(k,c)).catch(()=>{});return}sfx2(k,c)}\nfunction sfx2(k,c){const t=c.currentTime+.01;");
rep("function themView(){",`/*🎓BH tiếng*/['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const s=snd();if(!s.fx&&!s.mu)return;try{const c=ac();if(c&&!c.__u){const b=c.createBuffer(1,1,22050),x=c.createBufferSource();x.buffer=b;x.connect(c.destination);x.start(0);c.__u=1}}catch(e){}},{capture:true,passive:true}));
function themView(){`);
fs.writeFileSync(F,h);console.log('ok 🎓BH');
