/* BẢNG NÊU: hàng = tín hiệu quanh chỗ trống · cột = kiểu 4 phương án · ô = điền gì */
const KBN=[
['N','___ , S + V (đầu câu)',{B:['Ving · V3 (rút gọn)',['n7:rgt']],D:['+N: Despite · +S V: Although',['n7:gl','cn:doi','cn:vi']]}],
['N','___ + trợ ĐT / S (đầu câu, đảo)',{D:['Had · Should · Were · Never',['ct:dk','ct:dao']]}],
['N','S V ___ S V (giữa 2 vế)',{D:['because · although · unless · so that · once',['cn:vi','cn:doi','cn:dk','cn:md','cn:tg']]}],
['N','S V ___ N / Ving',{D:['because of · despite · during · via',['n7:gl','cn:tg','cn:vt']]}],
['N','Câu trước. ___, câu sau',{B:['thì theo cả đoạn',['n7:p6']],D:['However · Therefore · In addition',['cn:doi','cn:kq','cn:them']]}],
['N','both / not only / so … ___',{D:['and · but also · that · too…to',['ct:cap','ct:sothat']]}],
['N','V ___ S V (làm tân ngữ)',{D:['that · what · whether',['n7:dn']]}],
['C','the / a / his ___ (+ of · V · .)',{A:['N (người: -er -ee -ant)',['g:mao','nh:nguoi']]}],
['C','each / many / these ___',{A:['N số ít / số nhiều',['g:chu','nh:so']]}],
['C','___ + N',{A:['Adj (-ed/-ing · five-year)',['g:truocN','nh:edng','n7:ng']],C:['his · each · many · much · another',['dl:ss','dl:l1','dl:ln','dl:lk','n7:oth']]}],
['C','___ + Adj / V3',{A:['Adv',['g:truocA']]}],
['C','giới từ ___',{A:['N',['g:gioi']],B:['Ving',['dt:ing']],C:['him · whom · which',['dl:tn','n7:qh']]}],
['C','N người / vật ___ + V',{B:['Ving · V3 (rút gọn)',['n7:rgq']],C:['who · which · whose',['dl:qn','dl:qv','dl:qs']]}],
['C','___ (đứng một mình · ___ of the N)',{C:['mine · none of · the others',['dl:ds','dl:lo','n7:oth']]}],
['V','___ + V (làm chủ ngữ)',{C:['he · they · anyone',['dl:cn']]}],
['V','S ___ (câu chưa có động từ)',{A:['V chia',['g:thi']],B:['xem tín hiệu thời gian ↓',['g:thi']]}],
['V','… every / usually',{B:['V(s)',['dt:hd']]}],
['V','… yesterday / ago / last',{B:['V2',['dt:qd']]}],
['V','… now / currently',{B:['am / is Ving',['dt:td']]}],
['V','… next / tomorrow / soon',{B:['will V0',['dt:tl']]}],
['V','… since / for / so far',{B:['has V3',['dt:htht']]}],
['V','by the time … / by + mốc',{B:['had V3 · will have V3',['dt:hth','n7:thn']]}],
['V','If …, S ___',{B:['will · would · would have V3',['dt:dk']]}],
['V','The N1 of N2 ___',{B:['chia theo N1',['n7:hh']]}],
['V','will / can / to / let sb ___',{A:['V0',['g:modal']],B:['V0',['dt:goc','nh:vdang']]}],
['V','be ___',{A:['Adj',['g:sauBe']],B:['V3 (được làm) · Ving',['dt:bd','nh:vdang']]}],
['V','be expected / required ___',{B:['to V',['n7:bdn']]}],
['V','suggest / require that S ___',{B:['V0',['n7:gd']]}],
['V','have / get + vật ___',{B:['V3 (make / let sb V0)',['n7:sk']]}],
['S','plan / want / ask sb ___',{B:['to V',['dt:to']]}],
['S','enjoy / avoid / consider ___',{B:['Ving',['dt:ing']]}],
['S','need / provide ___ (thiếu tân ngữ)',{A:['N',['g:tn']],C:['him · itself',['dl:tn','dl:pt']]}],
['S','S V (đủ) ___ · S ___ V',{A:['Adv',['g:sauV']],E:['almost · hardly',['n7:tr']]}],
['S','feel / seem ___',{A:['Adj (-ed: người thấy)',['nh:edng','g:sauBe']]}],
['S','___ than · the ___ of all · as ___ as',{A:['-er · -est · nguyên',['ct:shon','ct:snhat','ct:sbang']]}],
['S','The more …, the ___',{A:['-er',['ct:kep']]}],
['Y','___ + giới từ · ___ + từ đi kèm',{E:['responsible for · meet a deadline',['ch:F','ch:E']]}],
['Y','không có tín hiệu ngữ pháp',{E:['nghĩa cả câu · nghĩa thứ hai',['ch:J','ch:NN']]}]];
let KBV={col:'',che:false,mo:{}};
const kbnLens=()=>`<div class="row" role="group" aria-label="Xếp theo">${[['bn','Bảng nêu'],['cau','Theo câu'],['mt','Ma trận']].map(([m,t])=>`<button class="btn ${KCV.lk===m?'':'ghost'}" data-kcl="${m}" aria-pressed="${KCV.lk===m}" style="flex:1">${t}</button>`).join('')}</div>`;
function kbnView(seg){const B=b=>KC.find(x=>x.id===b);let last='';
  const head=`<div class="kb-c kb-h0">Tín hiệu quanh ___</div>${KCC.map(c=>`<button type="button" class="kb-c kb-h${KBV.col===c[0]?' on':''}" data-kbc="${c[0]}" aria-pressed="${KBV.col===c[0]}">${c[1]}</button>`).join('')}`;
  const body=KBN.map((r,i)=>{const b=B(r[0]);let s='';if(r[0]!==last){last=r[0];s=`<div class="kb-band" style="--c:var(${b.c})">${b.t}</div>`}
    return s+`<div class="kb-c kb-r" style="--c:var(${b.c})">${esc(r[1])}</div>`+KCC.map(c=>{const x=r[2][c[0]];if(!x)return `<div class="kb-c kb-e${KBV.col&&KBV.col!==c[0]?' dim':''}"></div>`;
      const shut=KBV.che&&!KBV.mo[i+c[0]];return `<button type="button" class="kb-c kb-x${KBV.col&&KBV.col!==c[0]?' dim':''}${shut?' che':''}" data-kbx="${i}${c[0]}" aria-label="${esc(r[1])} · ${c[1]}">${shut?'?':esc(x[0])}</button>`}).join('')}).join('');
  shell(`<div class="card"><p class="mode">🧠 HỌC TỪ · từ, cụm từ, ngữ pháp, cách dùng</p>${tdSeg()}<p style="margin:6px 0 0">🧩 Khung câu · 71 luật trong 1 bảng nêu</p>${seg}${kbnLens()}
<p class="note">Hàng = chữ đứng quanh chỗ trống. Cột = kiểu 4 phương án. Ô = điền gì. Bấm ô để xem công thức, bấm tên cột để chỉ sáng cột đó.</p>
<div class="row"><button class="btn ${KBV.che?'':'ghost'}" id="kbche" aria-pressed="${KBV.che}" style="flex:1">${KBV.che?'👁 Mở hết ô':'🙈 Che ô để tự nhớ'}</button><button class="btn" id="kbthu" style="flex:1">🎯 Thử 10 ô</button></div></div>
<div class="card kb-w"><div class="kb">${head}${body}</div><p class="note">38 hàng · 49 ô · đủ 71 luật. Kéo ngang để xem hết cột.</p></div><div id="kcsh"></div>`);
  tdSegBind();kcBind();
  A.querySelectorAll('[data-kbc]').forEach(b=>b.onclick=()=>{KBV.col=KBV.col===b.dataset.kbc?'':b.dataset.kbc;kcView()});
  A.querySelectorAll('[data-kbx]').forEach(b=>b.onclick=()=>{const k=b.dataset.kbx,i=+k.slice(0,-1),c=k.slice(-1);if(KBV.che&&!KBV.mo[k]){KBV.mo[k]=1;b.classList.remove('che');b.textContent=KBN[i][2][c][0];return}kbnSheet(i,c)});
  document.getElementById('kbche').onclick=()=>{KBV.che=!KBV.che;KBV.mo={};kcView()};document.getElementById('kbthu').onclick=()=>kbnThu()}
function kbnSheet(i,c){const r=KBN[i],x=r[2][c],C=KCC.find(z=>z[0]===c),b=KC.find(z=>z.id===r[0]);const el=document.getElementById('kcsh');
  el.innerHTML=`<div class="card kc-b" style="--c:var(${b.c})"><p class="mode">${b.t} · cột ${C[1]}</p><p class="note">Tín hiệu: <b>${esc(r[1])}</b></p><p class="q" style="font-size:20px">→ ${esc(x[0])}</p>
${x[1].map(id=>{const l=LT.L.find(y=>y.id===id),ct=((NPD||{})[id]||{}).ct||[],it=(l.items||[])[0];return `<div class="kb-lu"><p><b>${esc(l.n)}</b></p>${ct.slice(0,3).map(f=>`<p class="kb-f">${esc(f[0])}</p>`).join('')}${it?`<p class="note">vd: ${esc(it.s).replace('___','<b>'+esc(it.a)+'</b>')}</p>`:''}<button class="btn ghost" data-kbl="${id}">🎯 Luyện luật này</button></div>`}).join('')}
<div class="row"><button class="btn ghost" id="kcx">Đóng</button></div></div>`;
  el.scrollIntoView({block:'start'});el.querySelectorAll('[data-kbl]').forEach(z=>z.onclick=()=>kcRun({chi:z.dataset.kbl}));
  document.getElementById('kcx').onclick=()=>{el.innerHTML='';const z=A.querySelector(`[data-kbx="${i}${c}"]`);if(z)z.scrollIntoView({block:'center'})}}
function kbnThu(){const all=[];KBN.forEach((r,i)=>Object.keys(r[2]).forEach(c=>all.push([i,c])));const Q=all.sort(()=>Math.random()-.5).slice(0,10);let j=0,ok=0;
  const nx=()=>{if(j>=Q.length){shell(`<div class="card"><p class="mode">🧩 BẢNG NÊU</p><p class="q">✓ Xong · đúng ${ok} / ${Q.length}</p><div class="row"><button class="btn" id="kbl">Thử tiếp</button><button class="btn ghost" id="kbb">Về bảng</button></div></div>`);document.getElementById('kbl').onclick=kbnThu;document.getElementById('kbb').onclick=()=>kcView();return}
    const [i,c]=Q[j],r=KBN[i],x=r[2][c],C=KCC.find(z=>z[0]===c);
    const pool=[...new Set(all.filter(([a,d])=>(a!==i||d!==c)).map(([a,d])=>KBN[a][2][d][0]).filter(t=>t!==x[0]))];const same=pool.filter(t=>all.some(([a,d])=>d===c&&KBN[a][2][d][0]===t)).sort(()=>Math.random()-.5);
    const op=[x[0],...[...same,...pool.sort(()=>Math.random()-.5)].filter((t,k,a)=>a.indexOf(t)===k).slice(0,3)].sort(()=>Math.random()-.5);
    shell(`<div class="card"><p class="mode">🧩 BẢNG NÊU · ${j+1}/${Q.length} <button class="btn ghost" id="kcstop" style="float:right;min-height:44px;padding:4px 14px;font-size:15px">Dừng</button><span class="hbar" style="display:block;clear:both;margin-top:8px" role="progressbar" aria-label="Tiến độ lượt" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${j}"><i style="width:${j*10}%"></i></span></p>
<p class="note">Ô giao của hàng và cột này là gì?</p><p class="q" style="font-size:19px">${esc(r[1])}</p><p>Cột: <b>${C[1]}</b> <span class="note">(${esc(C[2])})</span></p>
<div class="opts">${op.map((t,k)=>`<button class="opt" data-k="${k}"><span class="L">${'ABCD'[k]}</span><span>${esc(t)}</span></button>`).join('')}</div><div id="fb"></div></div>`);
    document.getElementById('kcstop').onclick=()=>kcView();
    A.querySelectorAll('.opt').forEach(z=>z.onclick=()=>{const g=op[+z.dataset.k]===x[0];if(g)ok++;A.querySelectorAll('.opt').forEach(y=>{y.disabled=true;if(op[+y.dataset.k]===x[0])y.classList.add('ok');else if(y===z)y.classList.add('no')});
      const s=kcS();x[1].forEach(id=>s.lg.push([nmTd(),'bn',id,g?1:0]));save();
      const l=LT.L.find(y=>y.id===x[1][0]),f=(((NPD||{})[x[1][0]]||{}).ct||[])[0];
      document.getElementById('fb').innerHTML=`<div class="box ${g?'ok':'no'}"><p><b>→ ${esc(x[0])}</b></p><p>${esc(l.n)}</p>${f?`<p class="kb-f">${esc(f[0])}</p>`:''}</div><div class="row"><button class="btn" id="nx">Tiếp</button></div>`;
      document.getElementById('nx').onclick=()=>{j++;nx()}})};nx()}
