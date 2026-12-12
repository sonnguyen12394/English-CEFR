/*✍️XC Cách dùng: xếp chữ thành câu kiểu Duolingo (người sáng lập 12/12/2026: "chỉ cần nhớ từ đó có mấy cách dùng, luyện đi luyện lại theo mẫu";
  "phần nghĩa từ có ví dụ rồi cứ lấy đó ra mà sắp xếp"). Câu = ví dụ của nghĩa (theo từng loại từ nếu có lt) + ví dụ của từng mẫu trong cach-dung.json.
  Chạm mảnh để đưa lên / gỡ xuống, kéo trong dòng trả lời để đổi chỗ. Đủ mảnh là chấm. Xếp khác câu mẫu mà dùng đúng các mảnh → hỏi "Tôi xếp đúng".
  Sai → câu quay lại cuối lượt. Xếp đúng hết các câu của một từ = nắm cách dùng (S.xcv[từ] = ngày). */
const XCN=9,XCF=['to','in','on','at','for','with','of','by','from','about','into','over'];let XCQ=null,XCLS=null;
const xcV=w=>!!(S.xcv||{})[w];
function xcLow(){if(!XCLS){XCLS=new Set(['a','an','the','this','that','these','those','there','it','we','you','he','she','they','my','our','your','his','her','their','please','if','when','all','some','most','many','each','every','our','what','where','how','why','who']);(TVD?TVD.W:[]).forEach(x=>XCLS.add(String(x.w).toLowerCase()))}return XCLS}
function xcSents(w){const x=TVL&&TVL[w],out=[],seen=new Set();const add=(lab,en,vi)=>{en=String(en||'').trim();if(!en||!vi||seen.has(en))return;seen.add(en);out.push({lab,en,vi})};
  const pl=p=>(POSV(p).split(' · ')[0]||p);
  if(x){if(x.lt&&x.lt.length)x.lt.forEach(e=>add(pl(e.p)+' · '+e.vi,e.ex,e.exVi));else add(pl(x.pos)+' · '+x.vi,x.ex,x.exVi)}
  const c=CD&&CD[w];if(c&&c.m)c.m.forEach(m=>add(m[0],m[1],m[2]));return out}
function xcTok(en){let s=String(en).trim(),end='';const m=s.match(/[.!?]+["'”]?$/);if(m){end=m[0];s=s.slice(0,-end.length)}
  const t=s.split(/\s+/).filter(Boolean);if(!t.length)return{t,end};const f=t[0],fl=f.toLowerCase().replace(/[,;:]$/,'');
  if(f!=='I'&&!/^I'/.test(f)&&xcLow().has(fl))t[0]=f[0].toLowerCase()+f.slice(1);
  const DET=/^(a|an|the|my|your|his|her|its|our|their|this|that|these|those)$/i;
  for(let i=0;t.length>XCN&&i<t.length-1;){if(DET.test(t[i])){t.splice(i,2,t[i]+' '+t[i+1])}else i++}
  while(t.length>XCN){let b=0;for(let j=1;j<t.length-1;j++)if(t[j].length+t[j+1].length<t[b].length+t[b+1].length)b=j;t.splice(b,2,t[b]+' '+t[b+1])}
  return{t,end}}
function xcNhieu(w,t,all){const T=new Set(t.join(' ').toLowerCase().split(' ')),c=[];
  all.forEach(s=>s.en.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).forEach(l=>{if(XCF.includes(l)&&!T.has(l)&&!c.includes(l))c.push(l)}));
  const r=XCF.filter(l=>!T.has(l)&&!c.includes(l));const o=c.slice(0,1);if(r.length)o.push(r[Math.floor(Math.random()*r.length)]);return o.slice(0,2)}
const xcMix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const xcCap=(t,end)=>{const s=t.join(' ');return (s?s[0].toUpperCase()+s.slice(1):'')+end};

async function xcView(){shell('<div class="card"><p>Đang tải…</p></div>');await tvLoad();await cdLoad();
  const all=TVD.W.filter(x=>xcSents(x.w).length),hoc=all.filter(x=>tvS(x.w)),L=hoc.length?hoc:all,k=L.filter(x=>xcV(x.w)).length,todo=L.filter(x=>!xcV(x.w));
  const row=x=>{const n=xcSents(x.w).length,ok=xcV(x.w);return `<div><button class="btn ghost" data-xcw="${esc(x.w)}" style="flex:1;text-align:left;min-height:48px;padding:6px 12px"><b>${esc(x.w)}</b> · ${n} câu</button><span class="tag ${ok?'ok':''}">${ok?'✓':n}</span></div>`};
  shell(`<div class="card"><p class="mode">📖 HỌC TỪ ĐIỂN · từ và luật dùng cho mọi đề</p>${tdSeg()}<p style="margin:6px 0 0">Cách dùng ${hoc.length?'của từ đã học':'của từ'} · đã nắm</p><div class="big">${k}/${L.length}</div><div class="hbar"><i style="width:${L.length?k/L.length*100:0}%"></i></div>
<p class="note">Xếp chữ thành câu theo từng cách dùng của từ. Xếp đúng hết các câu của một từ là nắm.</p>
<div class="row"><button class="btn" id="xcgo">${todo.length?'▶ Luyện 3 từ':'🔁 Luyện lại 3 từ'}</button></div>
<label class="xc-q" for="xcs"><span>Tìm từ</span><input id="xcs" type="search" placeholder="vd: belong" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
<div class="list" id="xcl">${(todo.length?todo:L).slice(0,40).map(row).join('')}</div></div>`);
  tdSegBind();const bind=()=>A.querySelectorAll('[data-xcw]').forEach(b=>b.onclick=()=>xcRun([b.dataset.xcw]));bind();
  document.getElementById('xcgo').onclick=()=>xcRun((todo.length?todo:L.slice().sort(()=>Math.random()-.5)).slice(0,3).map(x=>x.w));
  const q=document.getElementById('xcs');q.oninput=()=>{const v=q.value.trim().toLowerCase();document.getElementById('xcl').innerHTML=(v?all.filter(x=>x.w.toLowerCase().startsWith(v)).slice(0,30):(todo.length?todo:L).slice(0,40)).map(row).join('')||'<p class="note">Không thấy từ này.</p>';bind()}}

async function xcRun(ws){await tvLoad();await cdLoad();const Q=[];ws.forEach(w=>xcSents(w).forEach(s=>Q.push({w,...s})));if(!Q.length)return xcView();
  XCQ={Q,n:Q.length,done:0,ws,sai:0};xcOne()}
function xcOne(){const st=XCQ;if(!st.Q.length)return xcFin();const q=st.Q[0],{t,end}=xcTok(q.en),all=xcSents(q.w),ds=xcNhieu(q.w,t,all);
  const C=xcMix([...t.map((s,i)=>({k:'t'+i,s})),...ds.map((s,i)=>({k:'d'+i,s}))]);if(C.length>2&&C.filter(c=>c.k[0]==='t').map(c=>c.s).join(' ')===t.join(' '))C.push(C.shift());
  const S0=k=>C.find(c=>c.k===k).s;let ans=[],chk=false;
  shell(`<div class="card"><p class="mode">✍️ CÁCH DÙNG · ${esc(q.w)} · câu ${st.done+1}/${st.n}</p><p class="xc-lab">${esc(q.lab)}</p><p class="xc-vi">${esc(q.vi)}</p>
<div class="xc-z" id="xcz" role="list" aria-label="Câu bạn xếp, kéo để đổi chỗ"></div><div class="xc-b" id="xcb" role="list" aria-label="Mảnh chữ"></div><div id="fb"></div></div>
<div class="row"><button class="btn ghost" id="bk">‹ Cách dùng</button></div>`);
  document.getElementById('bk').onclick=()=>xcView();
  const Z=document.getElementById('xcz'),B=document.getElementById('xcb');
  const draw=()=>{Z.innerHTML=ans.map(k=>`<button type="button" class="xc-c" data-k="${k}" role="listitem">${esc(S0(k))}</button>`).join('');
    B.innerHTML=C.map(c=>`<button type="button" class="xc-c${ans.includes(c.k)?' u':''}" data-k="${c.k}" role="listitem" data-say="${esc(c.s)}" ${ans.includes(c.k)?'aria-hidden="true" tabindex="-1"':''}>${esc(c.s)}</button>`).join('')};
  const check=()=>{if(chk||ans.length!==t.length)return;chk=true;const g=ans.map(S0),ok=g.join(' ').toLowerCase()===t.join(' ').toLowerCase(),same=!ans.some(k=>k[0]==='d');
    const fb=document.getElementById('fb'),mau=xcCap(t,end);
    setTimeout(()=>{try{tvSayQuiet(mau)}catch(_){}},250);const tiep=dung=>{if(dung){st.Q.shift();st.done++}else{st.sai++;st.Q.push(st.Q.shift())}xcOne()};
    if(ok){sfx('ok');fb.innerHTML=`<div class="box ok"><p><b>✓ Đúng</b></p><p>${esc(mau)}</p></div><div class="row"><button class="btn" id="nx">Tiếp ›</button></div>`;document.getElementById('nx').onclick=()=>tiep(true)}
    else if(same){fb.innerHTML=`<div class="box"><p><b>Câu bạn xếp khác câu mẫu.</b></p><p>Bạn: ${esc(xcCap(g,end))}</p><p>Mẫu: ${esc(mau)}</p><p class="note">Nếu câu của bạn cũng đúng, bấm "Tôi xếp đúng".</p></div><div class="row"><button class="btn" id="xcok">Tôi xếp đúng</button><button class="btn ghost" id="xcre">Xếp lại</button></div>`;
      document.getElementById('xcok').onclick=()=>{sfx('ok');tiep(true)};document.getElementById('xcre').onclick=()=>{ans=[];chk=false;fb.innerHTML='';draw()}}
    else{sfx('no');fb.innerHTML=`<div class="box no"><p><b>✗ Câu đúng:</b></p><p>${esc(mau)}</p><p class="note">Câu này sẽ quay lại cuối lượt.</p></div><div class="row"><button class="btn" id="nx">Tiếp ›</button></div>`;document.getElementById('nx').onclick=()=>tiep(false)}};
  B.onclick=e=>{const b=e.target.closest('.xc-c');if(!b||chk||ans.includes(b.dataset.k))return;try{tvSayQuiet(b.dataset.say)}catch(_){}ans.push(b.dataset.k);draw();check()};
  let dr=null;
  Z.onclick=e=>{const b=e.target.closest('.xc-c');if(!b||chk||Z.__moved)return;ans=ans.filter(k=>k!==b.dataset.k);draw()};
  Z.addEventListener('pointerdown',e=>{const b=e.target.closest('.xc-c');if(!b||chk)return;dr={b,x:e.clientX,y:e.clientY,on:false};Z.__moved=false});
  Z.addEventListener('pointermove',e=>{if(!dr)return;if(!dr.on){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<8)return;dr.on=true;Z.__moved=true;dr.b.classList.add('drag');try{Z.setPointerCapture(e.pointerId)}catch(_){}}
    e.preventDefault();const o=[...Z.children].filter(c=>c!==dr.b);let at=null;for(const c of o){const r=c.getBoundingClientRect();if(e.clientY<r.top-4)  {at=c;break}if(e.clientY<=r.bottom+4&&e.clientX<r.left+r.width/2){at=c;break}}
    if(at)Z.insertBefore(dr.b,at);else Z.appendChild(dr.b)});
  const up=()=>{if(!dr)return;const on=dr.on;dr.b.classList.remove('drag');dr=null;if(on){ans=[...Z.children].map(c=>c.dataset.k);setTimeout(()=>{Z.__moved=false},0)}};
  Z.addEventListener('pointerup',up);Z.addEventListener('pointercancel',up);
  draw()}
function xcFin(){const st=XCQ,d=day(now());S.xcv=S.xcv||{};st.ws.forEach(w=>S.xcv[w]=d);save();sfx('ok');
  shell(`<div class="card"><p class="mode">✍️ CÁCH DÙNG · xong lượt</p><div id="fb"><div class="box ok"><p><b>✓ Xếp đúng ${st.n} câu</b>${st.sai?` · ${st.sai} lần sai phải làm lại`:' · không sai câu nào'}</p><p>Đã nắm cách dùng: ${st.ws.map(esc).join(', ')}</p></div>
<div class="row"><button class="btn" id="xcmore">▶ Luyện 3 từ nữa</button></div></div></div><div class="row"><button class="btn ghost" id="bk">‹ Cách dùng</button></div>`);
  document.getElementById('bk').onclick=()=>xcView();
  document.getElementById('xcmore').onclick=async()=>{await tvLoad();const all=TVD.W.filter(x=>xcSents(x.w).length),hoc=all.filter(x=>tvS(x.w)),L=hoc.length?hoc:all,todo=L.filter(x=>!xcV(x.w));xcRun((todo.length?todo:L).slice(0,3).map(x=>x.w))}}
