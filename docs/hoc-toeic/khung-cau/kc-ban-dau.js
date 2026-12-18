/* 🧩 KHUNG CÂU (18/12/2026): "bảng nêu" cho ngữ pháp. Ngữ pháp = dựng một câu: ô nào · dạng gì · thứ tự / nối.
   71 luật gắn vào 18 ô theo thứ tự câu. Một bảng, nhiều cách dùng: xem · tô theo nắm / lỗi · luyện (luật → ô, ô → luật, chỗ trống → ô → đáp án).
   Tiêu chí: docs/hoc-toeic/khung-cau/TIEU-CHI.md */
const KC=[
 {id:'N',t:'NỐI & MỆNH ĐỀ',g:'đầu câu hoặc giữa hai vế',c:'--p-lien',o:[
  {id:'N1',t:'Liên từ · giới từ nối',r:[['cn:them','Thêm ý (and, moreover)'],['cn:vi','Nguyên nhân (because, due to)'],['cn:tg','Thời gian (when, until)'],['cn:doi','Đối lập (although, despite)'],['cn:kq','Kết quả (so, therefore)'],['cn:dk','Điều kiện (unless, as long as)'],['cn:md','Mục đích (so that)'],['n7:gl','Giới từ hay liên từ?'],['ct:cap','Cặp (both … and)']]},
  {id:'N2',t:'Mệnh đề đặc biệt',r:[['dt:dk','Câu điều kiện if'],['ct:dk','Điều kiện đảo (Had / Should)'],['ct:dao','Đảo ngữ (Rarely …)'],['ct:kep','Càng … càng'],['n7:rgt','Rút gọn (When + V-ing)']]},
  {id:'N3',t:'Nối cả đoạn',r:[['n7:p6','Thì và từ nối theo đoạn (Part 6)']]}]},
 {id:'C',t:'CỤM DANH TỪ',g:'làm chủ ngữ hoặc tân ngữ',c:'--p-danh',o:[
  {id:'C1',t:'Hạn định · lượng từ',r:[['dl:ss','his / their + danh từ'],['dl:l1','each / every + số ít'],['dl:ln','many / few + số nhiều'],['dl:lk','much / little + không đếm được'],['dl:lo','none of / most of'],['n7:oth','other / another']]},
  {id:'C2',t:'Trước danh từ',r:[['g:truocN','Tính từ trước danh từ'],['g:truocA','Trạng từ trước tính từ'],['nh:edng','-ed hay -ing'],['n7:ng','Danh từ ghép, tính từ ghép'],['ct:snhat','So sánh nhất (the most)']]},
  {id:'C3',t:'Danh từ chính',r:[['g:mao','Danh từ sau the / a'],['g:chu','Danh từ sau all / each'],['g:gioi','Danh từ sau giới từ'],['g:tn','Danh từ làm tân ngữ'],['nh:nguoi','Người hay việc (-ee / -ment)'],['nh:so','Số ít hay số nhiều']]},
  {id:'C4',t:'Đại từ thay cả cụm',r:[['dl:cn','Chủ ngữ (he, they)'],['dl:tn','Tân ngữ (him, them)'],['dl:ds','Đứng một mình (hers)'],['dl:pt','Tự mình (himself)']]},
  {id:'C5',t:'Sau danh từ',r:[['dl:qn','who (người)'],['dl:qv','which / that (vật)'],['dl:qs','whose + danh từ'],['n7:qh','giới từ + which, whoever'],['n7:rgq','Danh từ + V-ing / V3']]}]},
 {id:'V',t:'CỤM ĐỘNG TỪ',g:'trợ động từ + động từ chính',c:'--p-dong',o:[
  {id:'V1',t:'Có động từ · hòa hợp',r:[['g:thi','Câu còn thiếu động từ chính'],['n7:hh','Hòa hợp chủ ngữ – động từ']]},
  {id:'V2',t:'Thì',r:[['dt:hd','Hiện tại đơn'],['dt:qd','Quá khứ đơn'],['dt:td','Đang diễn ra'],['dt:tl','Tương lai'],['dt:htht','Từ trước tới nay (have V3)'],['dt:hth','Xong trước một mốc (had V3)'],['n7:thn','Thì nâng cao (will have V3)']]},
  {id:'V3',t:'Sau trợ động từ',r:[['g:modal','will / can + V gốc'],['dt:goc','V gốc (make / let sb)']]},
  {id:'V4',t:'Bị động · dạng động từ',r:[['dt:bd','Bị động (be + V3)'],['n7:bdn','Bị động nâng cao'],['nh:vdang','V gốc, V3 hay V-ing']]},
  {id:'V5',t:'Giả định · sai khiến',r:[['n7:gd','Giả định (that + V gốc)'],['n7:sk','Sai khiến (have sth done)']]}]},
 {id:'S',t:'SAU ĐỘNG TỪ',g:'tân ngữ · bổ ngữ',c:'--p-tinh',o:[
  {id:'S1',t:'Khung động từ',r:[['dt:to','Động từ + to V'],['dt:ing','Động từ + V-ing']]},
  {id:'S2',t:'Sau be / seem',r:[['g:sauBe','Tính từ sau be / seem'],['ct:shon','So sánh hơn (than)'],['ct:sbang','So sánh bằng (as … as)'],['ct:sothat','so / such … that']]},
  {id:'S3',t:'Mệnh đề làm tân ngữ',r:[['n7:dn','what / whether / that + câu']]},
  {id:'S4',t:'Từ đi kèm',r:[['ch:E','Cụm cố định (meet a deadline)'],['ch:F','Từ + giới từ (comply with)']]}]},
 {id:'T',t:'TRẠNG NGỮ',g:'cách · nơi · thời gian (đầu, giữa, cuối)',c:'--p-trang',o:[
  {id:'T1',t:'Giới từ · trạng từ',r:[['cn:vt','Giới từ nơi chốn, cách thức'],['g:sauV','Trạng từ sau động từ'],['n7:tr','Trạng từ dễ nhầm (hardly, yet)']]}]},
 {id:'Y',t:'NGHĨA',g:'ô nào cũng gặp: chọn theo ý cả câu',c:'--p-hd',o:[
  {id:'Y1',t:'Chọn theo nghĩa',r:[['ch:J','Nghĩa cả câu'],['ch:NN','Từ nhiều nghĩa']]}]}];
const KCO=KC.flatMap(b=>b.o.map(o=>Object.assign(o,{b}))),KCR={};KCO.forEach(o=>o.r.forEach(([id,t])=>KCR[id]={id,t,o}));
const KC_MAU=[['N','Because of the storm,'],['C','the new assistant'],['T','carefully'],['V','checked'],['S','all the orders that customers sent'],['T','yesterday.']];
let KCV={m:'bang',to:'nam',q:''};
const kcS=()=>{S.kc=S.kc||{lg:[]};return S.kc};
function kcLoi(id){const lg=((S.nm||{}).lg||[]).filter(x=>x[1]==='np:'+id).map(x=>x[3]).concat(kcS().lg.filter(x=>x[2]===id).map(x=>x[3]));const sai=lg.filter(x=>!x).length;return {n:lg.length,sai}}
function kcChip(id){const R=KCR[id],l=LT.L.find(y=>y.id===id);const s=((S.nm||{}).i||{})['np:'+id];let cls='kc-r',tip='';
  if(KCV.to==='nam'){if(s&&s.r>=NM_NAM){cls+=' nam';tip='✓ '}else if(s)cls+=' hoc'}
  else{const e=kcLoi(id);if(e.sai>=2&&e.sai/e.n>=.4){cls+=' loi';tip='⚠ '}else if(e.n)cls+=' hoc'}
  const q=KCV.q.trim().toLowerCase(),hit=q&&(R.t.toLowerCase().includes(q)||(l&&(l.n+' '+(l.sig||'')).toLowerCase().includes(q)));
  return `<button type="button" class="${cls}${hit?' hit':''}${q&&!hit?' mo':''}" data-kc="${id}" ${l?'':'disabled'}>${tip}${esc(R.t)}</button>`}
async function kcView(){shell('<div class="card"><p>Đang tải…</p></div>');await ltLoad();
  const seg=`<div class="row" role="tablist">${[['bang','🗺 Bảng'],['luyen','🎯 Luyện']].map(([m,t])=>`<button class="btn ${KCV.m===m?'':'ghost'}" data-kcm="${m}" aria-pressed="${KCV.m===m}" style="flex:1">${t}</button>`).join('')}</div>`;
  if(KCV.m==='luyen')return kcLuyenHome(seg);
  const nam=Object.keys(KCR).filter(id=>(((S.nm||{}).i||{})['np:'+id]||{}).r>=NM_NAM).length;
  shell(`<div class="card"><p class="mode">🧠 HỌC TỪ · từ, cụm từ, ngữ pháp, cách dùng</p>${tdSeg()}
<p style="margin:6px 0 0">🧩 Khung câu · 71 luật ngữ pháp xếp theo chỗ đứng trong câu</p>${seg}
<p class="kc-mau" aria-label="Câu mẫu chia theo ô">${KC_MAU.map(([b,t])=>{const B=KC.find(x=>x.id===b);return `<span style="--c:var(${B.c})" data-kcb="${b}">${esc(t)}<small>${esc(B.t.split(' ')[0]==='CỤM'?B.t.replace('CỤM ',''):B.t.split(' &')[0])}</small></span>`}).join(' ')}</p>
<div class="row" style="align-items:center"><span class="note" style="flex:1">Tô màu theo</span>${[['nam','Đã nắm'],['loi','Lỗi của tôi']].map(([m,t])=>`<button class="btn ${KCV.to===m?'':'ghost'}" data-kct="${m}" aria-pressed="${KCV.to===m}">${t}</button>`).join('')}</div>
<label class="xc-q" for="kcq"><span>Tìm luật</span><input id="kcq" type="search" value="${esc(KCV.q)}" placeholder="vd: since, bị động, which" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
<p class="note">${KCV.to==='nam'?`✓ đã nắm ${nam} / 71 · nền nhạt = đang học · viền = chưa học`:'⚠ đỏ = sai từ 2 lần và ≥ 40% · nền nhạt = đã làm'}</p></div>
${KC.map(B=>`<div class="card kc-b" style="--c:var(${B.c})" id="kcb-${B.id}"><p class="kc-h"><b>${B.t}</b> <span class="note">(${B.o.reduce((a,o)=>a+o.r.length,0)}) · ${esc(B.g)}</span></p>
${B.o.map(o=>`<div class="kc-o"><p class="kc-ot">${o.id} · ${esc(o.t)} <span class="note">(${o.r.length})</span></p><div class="kc-rs">${o.r.map(([id])=>kcChip(id)).join('')}</div></div>`).join('')}</div>`).join('')}
<div id="kcsh"></div>`);
  tdSegBind();kcBind()}
function kcBind(){A.querySelectorAll('[data-kcm]').forEach(b=>b.onclick=()=>{KCV.m=b.dataset.kcm;kcView()});
  A.querySelectorAll('[data-kct]').forEach(b=>b.onclick=()=>{KCV.to=b.dataset.kct;kcView()});
  A.querySelectorAll('[data-kcb]').forEach(b=>b.onclick=()=>{const e=document.getElementById('kcb-'+b.dataset.kcb);if(e)e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});
  A.querySelectorAll('[data-kc]').forEach(b=>b.onclick=()=>kcSheet(b.dataset.kc));
  const q=document.getElementById('kcq');if(q){let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{KCV.q=q.value;A.querySelectorAll('[data-kc]').forEach(b=>{const t=document.createElement('div');t.innerHTML=kcChip(b.dataset.kc);b.replaceWith(t.firstChild)});A.querySelectorAll('[data-kc]').forEach(b=>b.onclick=()=>kcSheet(b.dataset.kc))},200)}}}
function kcSheet(id){const R=KCR[id],l=LT.L.find(y=>y.id===id);if(!l)return;const e=kcLoi(id);
  const el=document.getElementById('kcsh');el.innerHTML=`<div class="card kc-b" style="--c:var(${R.o.b.c})"><p class="mode">${R.o.b.t} · ${R.o.id} ${esc(R.o.t)}</p><p class="q" style="font-size:19px">${esc(l.n)}</p>${nmChip('np:'+id)?`<p>${nmChip('np:'+id)}</p>`:''}<p class="note">${e.n?`Đã làm ${e.n} câu · sai ${e.sai}`:'Chưa làm câu nào'}</p>${npHtml(l)||`<p>${esc(l.rule||'')}</p>`}<div class="row"><button class="btn" id="kcl1">🎯 Luyện chỗ trống của luật này</button><button class="btn ghost" id="kcx">Đóng</button></div></div>`;
  el.scrollIntoView({block:'start'});document.getElementById('kcx').onclick=()=>{el.innerHTML='';const b=A.querySelector(`[data-kc="${id}"]`);if(b)b.scrollIntoView({block:'center'})};
  document.getElementById('kcl1').onclick=()=>kcRun({chi:id})}
/* LUYỆN: 3 kiểu hỏi trên cùng một bảng */
function kcLuyenHome(seg){const lg=kcS().lg,d7=lg.filter(x=>dd(x[0],nmTd())<7);const ok=d7.filter(x=>x[3]).length;
  shell(`<div class="card"><p class="mode">🧠 HỌC TỪ · từ, cụm từ, ngữ pháp, cách dùng</p>${tdSeg()}<p style="margin:6px 0 0">🧩 Khung câu</p>${seg}
<p>Mỗi lượt 10 câu, trộn 3 kiểu:</p><ul style="padding-left:18px;margin:4px 0"><li><b>Chỗ trống → ô → đáp án</b>: nhìn câu, đoán chỗ trống thuộc ô nào, rồi chọn đáp án. Đây là cách nghĩ khi làm Part 5.</li><li><b>Luật → ô</b>: luật này nằm ở ô nào của câu?</li><li><b>Ô → luật</b>: chọn đủ các luật của một ô.</li></ul>
<p class="note">7 ngày qua: ${d7.length} câu · đúng ${d7.length?Math.round(ok/d7.length*100):0}%</p>
<div class="row"><button class="btn" id="kcgo">▶ Luyện 10 câu</button></div></div>`);
  tdSegBind();kcBind();document.getElementById('kcgo').onclick=()=>kcRun({})}
let KCQ=null;
function kcRun(o){const ids=Object.keys(KCR).filter(id=>LT.L.find(y=>y.id===id)),Q=[];const rid=()=>o.chi||ids[Math.floor(Math.random()*ids.length)];
  for(let i=0;i<10;i++){const t=o.chi?'c':['c','c','c','c','o','o','o','r','r','c'][i];Q.push({t,id:t==='r'?null:rid(),oi:t==='r'?KCO[Math.floor(Math.random()*KCO.length)].id:null})}
  KCQ={Q,j:0,ok:0,chi:o.chi};kcNext()}
function kcHead(){return `🧩 KHUNG CÂU · ${KCQ.j+1}/${KCQ.Q.length} <button class="btn ghost" id="kcstop" style="float:right;min-height:44px;padding:4px 14px;font-size:15px">Dừng</button><span class="hbar" style="display:block;clear:both;margin-top:8px" role="progressbar" aria-label="Tiến độ lượt" aria-valuemin="0" aria-valuemax="${KCQ.Q.length}" aria-valuenow="${KCQ.j}"><i style="width:${KCQ.j/KCQ.Q.length*100}%"></i></span>`}
function kcLog(t,id,ok){const s=kcS();s.lg.push([nmTd(),t,id,ok?1:0]);if(s.lg.length>4000)s.lg=s.lg.slice(-4000);if(ok)KCQ.ok++;save()}
function kcOpts(oid){const me=KCO.find(o=>o.id===oid),same=KCO.filter(o=>o.id!==oid&&o.b===me.b),oth=KCO.filter(o=>o.b!==me.b).sort(()=>Math.random()-.5);
  return [me,...same.sort(()=>Math.random()-.5).slice(0,1),...oth].slice(0,4).sort(()=>Math.random()-.5)}
const kcOB=o=>`<span style="color:var(${o.b.c});font-weight:700">${o.b.t.split(' &')[0]}</span> · ${esc(o.t)}`;
function kcNext(){if(KCQ.j>=KCQ.Q.length){shell(`<div class="card"><p class="mode">🧩 KHUNG CÂU</p><p class="q">✓ Xong lượt.</p><p>Đúng ${KCQ.ok} / ${KCQ.Q.length}</p><div class="row"><button class="btn" id="kcl">Luyện tiếp</button><button class="btn ghost" id="kcb">Về bảng</button></div></div>`);
    document.getElementById('kcl').onclick=()=>kcRun({chi:KCQ.chi});document.getElementById('kcb').onclick=()=>{KCV.m='bang';kcView()};return}
  const q=KCQ.Q[KCQ.j],nx=()=>{KCQ.j++;kcNext()};
  const fbBtn=(html,ok)=>{document.getElementById('fb').innerHTML=`<div class="box ${ok?'ok':'no'}">${html}</div><div class="row"><button class="btn" id="nx">Tiếp</button></div>`;document.getElementById('nx').onclick=nx};
  const one=(stem,opts,isOk,after)=>{shell(`<div class="card"><p class="mode">${kcHead()}</p>${stem}<div class="opts">${opts.map((y,i)=>`<button class="opt" data-k="${i}"><span class="L">${'ABCD'[i]}</span><span>${y.h}</span></button>`).join('')}</div><div id="fb"></div></div>`);
    document.getElementById('kcstop').onclick=()=>kcView();
    A.querySelectorAll('.opt[data-k]').forEach(z=>z.onclick=()=>{const k=+z.dataset.k,ok=isOk(opts[k]);A.querySelectorAll('.opt[data-k]').forEach(y=>{y.disabled=true;const i=+y.dataset.k;if(isOk(opts[i]))y.classList.add('ok');else if(i===k)y.classList.add('no')});after(ok)})};
  if(q.t==='o'){const R=KCR[q.id],l=LT.L.find(y=>y.id===q.id);const op=kcOpts(R.o.id).map(o=>({o,h:kcOB(o)}));
    return one(`<p class="note">Luật này nằm ở ô nào của câu?</p><p class="q" style="font-size:20px">${esc(l.n)}</p><p class="note">${esc(l.sig||'')}</p>`,op,y=>y.o===R.o,ok=>{kcLog('o',q.id,ok);fbBtn(`<p><b>${R.o.b.t} · ${esc(R.o.t)}</b></p><p class="note">${esc(R.o.b.g)}</p>`,ok)})}
  if(q.t==='c'){const l=LT.L.find(y=>y.id===q.id),R=KCR[q.id],it=(l.items||[])[Math.floor(Math.random()*(l.items||[]).length)];if(!it){KCQ.j++;return kcNext()}
    const op=kcOpts(R.o.id).map(o=>({o,h:kcOB(o)}));const sent=`<p class="q">${esc(it.s).replace('___','<span class="gapn">______</span>')}</p>`;
    return one(`<p class="note">Bước 1 · Chỗ trống thuộc ô nào?</p>${sent}`,op,y=>y.o===R.o,ok1=>{kcLog('c1',q.id,ok1);
      const fo=it.o.map(z=>({a:z[0],h:esc(z[0])})).sort(()=>Math.random()-.5);
      document.getElementById('fb').innerHTML=`<div class="box ${ok1?'ok':'no'}"><p>${ok1?'✓':'✗'} Ô <b>${R.o.b.t.split(' &')[0]} · ${esc(R.o.t)}</b> · luật: ${esc(l.n)}</p></div><p class="note" style="margin-top:12px">Bước 2 · Chọn đáp án</p><div class="opts" id="kc2">${fo.map((y,i)=>`<button class="opt" data-f="${i}"><span class="L">${'ABCD'[i]}</span><span>${y.h}</span></button>`).join('')}</div><div id="fb2"></div>`;
      A.querySelectorAll('.opt[data-f]').forEach(z=>z.onclick=()=>{const k=+z.dataset.f,ok=fo[k].a===it.a;A.querySelectorAll('.opt[data-f]').forEach(y=>{y.disabled=true;const i=+y.dataset.f;if(fo[i].a===it.a)y.classList.add('ok');else if(i===k)y.classList.add('no')});
        kcLog('c2',q.id,ok);document.getElementById('fb2').innerHTML=`<div class="box ${ok?'ok':'no'}"><p><b>${esc(it.a)}</b></p><p>${esc(it.why||'')}</p><p class="note">${esc(it.vi||'')}</p></div><div class="row"><button class="btn" id="nx">Tiếp</button></div>`;document.getElementById('nx').onclick=nx})})}
  /* ô → luật: chọn đủ luật của ô, lẫn luật ô khác cùng khối / khối khác */
  const O=KCO.find(o=>o.id===q.oi),mine=O.r.map(r=>r[0]),others=Object.keys(KCR).filter(id=>!mine.includes(id)).sort(()=>Math.random()-.5).slice(0,Math.max(3,6-mine.length));
  const all=[...mine,...others].sort(()=>Math.random()-.5),pick=new Set();
  shell(`<div class="card"><p class="mode">${kcHead()}</p><p class="note">Chọn đủ các luật thuộc ô này (${mine.length} luật)</p><p class="q" style="font-size:20px">${kcOB(O)}</p><div class="kc-rs">${all.map(id=>`<button type="button" class="kc-r" data-p="${id}" aria-pressed="false">${esc(KCR[id].t)}</button>`).join('')}</div><div id="fb"><div class="row"><button class="btn" id="kck">Kiểm tra · <span id="kcn">0</span> đã chọn</button></div></div></div>`);
  document.getElementById('kcstop').onclick=()=>kcView();
  A.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(b.disabled)return;const id=b.dataset.p;pick.has(id)?pick.delete(id):pick.add(id);b.classList.toggle('chon',pick.has(id));b.setAttribute('aria-pressed',pick.has(id));document.getElementById('kcn').textContent=pick.size});
  document.getElementById('kck').onclick=()=>{const ok=mine.every(id=>pick.has(id))&&pick.size===mine.length;A.querySelectorAll('[data-p]').forEach(b=>{b.disabled=true;const id=b.dataset.p;if(mine.includes(id))b.classList.add(pick.has(id)?'dung':'thieu');else if(pick.has(id))b.classList.add('thua')});
    kcLog('r',O.id,ok);fbBtn(`<p><b>${ok?'✓ Đủ và đúng':'✗ Chưa đúng'}</b></p><p class="note">Viền xanh = đúng · vàng = còn thiếu · đỏ = chọn thừa</p>`,ok)}}
