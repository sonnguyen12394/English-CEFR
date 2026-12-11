// node gan-huy-hieu.cjs <so-luyen-toeic.html> : 🏅 huy hiệu (người sáng lập 11/12/2026: "3 mốc rất nhanh hoàn thành, cho thêm các loại thưởng khác").
// Cần gắn sau gan-kpi.cjs (🎯NGAY). Dấu 🏅BD. Lưu S.bd {id: ngày đạt}, S.dkx {tot, cb, st, wk{}, os{}}.
// Huy hiệu chỉ là động lực, KHÔNG đổi luật đo. Lần đầu: trao lặng lẽ huy hiệu đã đủ điều kiện từ trước, báo 1 lần.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🏅BD*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🎯NGAY*/'))throw new Error('chưa gắn gan-kpi');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("function dkWin(m){",`/*🏅BD*/let CB=0;const dkX=()=>{S.dkx=S.dkx||{};const x=S.dkx;if(x.tot==null)x.tot=Object.values(S.dk||{}).reduce((a,b)=>a+b,0);x.wk=x.wk||{};x.os=x.os||{};return x};
const wkK=t=>{const d=new Date(t);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
function bdHit(){const x=dkX();x.tot++;CB++;x.cb=Math.max(x.cb||0,CB);x.st=Math.max(x.st||0,dkStreak());
const m=wkK(now());let k=0;for(let i=0;i<7;i++)if(dkN(dkD(m.getTime()+i*864e5))>=DK[0])k++;if(k>=5)x.wk[dkD(m)]=1;
try{if(tab==='on'&&!dueList().length)x.os[dkD(now())]=1}catch(e){}}
const LAD=[['cb','⚡','Combo',[10,25,50],()=>dkX().cb||0,n=>\`Đúng \${n} câu liền\`],
['ch','🔥','Chuỗi ngày',[3,7,14,30,60,100],()=>Math.max(dkX().st||0,dkStreak()),n=>\`\${n} ngày liền đạt 🥉\`],
['wk','🗓️','Tuần vàng',[1,4,12,26],()=>Object.keys(dkX().wk).length,n=>\`\${n} tuần đạt 🥉 ≥ 5/7 ngày\`],
['to','🏅','Tổng câu đúng',[500,1000,2000,5000,10000],()=>dkX().tot,n=>\`\${n.toLocaleString('vi')} câu đúng\`],
['tu','📖','Từ vựng',()=>[100,250,500,1000,2000,3000,TVD?TVD.W.length:4452],()=>{const w=new Set([...Object.keys(S.tv||{}),...Object.keys(S.tdv||{})]);let c=0;w.forEach(x=>{if(tdK(x))c++});return c},n=>\`Biết \${n.toLocaleString('vi')} từ\`],
['cm','🧩','Cụm từ',()=>[50,100,200,300,COL?COL.G.reduce((a,g)=>a+g.C.length,0):476],()=>{const w=new Set([...Object.keys(S.cm||{}),...Object.keys(S.tdc||{})]);let c=0;w.forEach(x=>{if(cmOk(x))c++});return c},n=>\`Biết \${n} cụm từ\`],
['lu','🧱','Luật ngữ pháp',()=>[5,10,20,30,45,LT?LT.L.length:57],()=>LT?LT.L.filter(l=>tdgOk(l.id)).length:null,n=>\`Nắm \${n} luật (3 câu liền)\`],
['xl','🧩','Xếp loại từ',[5,10,20,39],()=>Object.keys(S.xlv||{}).length,n=>\`Nắm \${n} dạng vị trí loại từ\`],
['os','🧹','Ôn sạch',[1,7,30],()=>Object.keys(dkX().os).length,n=>\`\${n} ngày ôn hết bài đến hạn\`]];
const CAP=[['Pre-A1',['Pre-A1']],['A1',['A1']],['A2',['A2']],['B1',['B1']],['B2–C2',['B2','C1','C2']]];
function bdList(){const R=[];LAD.forEach(([g,ic,nm,th,v,t])=>{const T=typeof th==='function'?th():th,cur=v();T.forEach(n=>R.push({id:g+n,g:nm,ic,t:t(n),v:cur,n}))});
CAP.forEach(([nm,lv])=>{const L=LT?LT.L.filter(l=>lv.includes(l.lv)):null;R.push({id:'cap:'+nm,g:'Cấp CEFR',ic:'🎓',t:'Nắm hết luật '+nm,v:L?L.filter(l=>tdgOk(l.id)).length:null,n:L?L.length:1})});
if(LT)Object.keys(LT.ch).filter(c=>LT.ch[c]).forEach(c=>{const L=LT.L.filter(l=>String(l.ch)===String(c));R.push({id:'chg:'+c,g:'Chặng ngữ pháp',ic:'🚩',t:'Xong chặng '+c+' · '+LT.ch[c],v:L.filter(l=>tdgOk(l.id)).length,n:L.length})});
DJ.forEach(d=>R.push({id:'de:'+d,g:'Chinh phục đề',ic:'🏆',t:'Chinh phục Đề '+d,v:((S.dj||{})[d]||{}).pass?1:0,n:1}));return R}
function bdCheck(){const first=!S.bd;S.bd=S.bd||{};const nw=bdList().filter(b=>b.v!=null&&b.n>0&&b.v>=b.n&&!S.bd[b.id]);if(!nw.length){if(first)save();return}
nw.forEach(b=>S.bd[b.id]=dkD(now()));save();
if(first){dkToast(\`🏅 Bạn đã có \${nw.length} huy hiệu\`,'Từ những gì đã học trước đây. Xem ở nút 🏅 Huy hiệu.',1);return}
nw.slice(0,2).forEach(b=>dkToast(\`\${b.ic} Huy hiệu mới: \${b.t}\`,b.g,1));if(nw.length>2)dkToast(\`🏅 Thêm \${nw.length-2} huy hiệu nữa\`,'Xem ở nút 🏅 Huy hiệu.')}
function bdLine(){const L=bdList().filter(b=>b.v!=null&&!(S.bd||{})[b.id]&&b.v<b.n),c=Object.keys(S.bd||{}).length,all=bdList().length;
const nx=L.filter(b=>b.v>0).sort((a,b)=>b.v/b.n-a.v/a.n)[0];
return \`<div class="bdl">\${nx?\`<span>Sắp đạt: \${nx.ic} \${esc(nx.t)} · <b>\${nx.v.toLocaleString('vi')}/\${nx.n.toLocaleString('vi')}</b></span>\`:'<span></span>'}<button id="bdo" type="button">🏅 \${c}/\${all}</button></div>\`}
async function bdView(){try{await ltLoad();await tvLoad();await colLoad()}catch(e){}bdCheck();const R=bdList(),G=[...new Set(R.map(b=>b.g))],c=R.filter(b=>(S.bd||{})[b.id]).length;
shell(\`<div class="card"><p class="mode">🏅 HUY HIỆU · \${c}/\${R.length}</p><p class="note">Huy hiệu chỉ để vui, không thay luật học. Mốc ngày 🥉 → 👑 làm lại mỗi ngày.</p><div class="row"><button class="btn ghost" id="bdb">‹ Quay lại</button></div></div>\`+G.map(g=>{const B=R.filter(b=>b.g===g),k=B.filter(b=>(S.bd||{})[b.id]).length;return \`<div class="card"><p class="mode">\${B[0].ic} \${esc(g)} · \${k}/\${B.length}</p><div class="bdg">\${B.map(b=>{const on=(S.bd||{})[b.id];return \`<div class="bd\${on?' on':''}"><span class="bi" aria-hidden="true">\${on?b.ic:'🔒'}</span><span><b>\${esc(b.t)}</b><br><span class="note">\${on?'Đạt '+on.split('-').reverse().join('/'):b.v==null?'Chưa tính':Math.min(b.v,b.n).toLocaleString('vi')+'/'+b.n.toLocaleString('vi')}</span></span></div>\`}).join('')}</div></div>\`}).join(''));
document.getElementById('bdb').onclick=()=>go()}
document.addEventListener('click',e=>{if(e.target.closest('#bdo'))bdView()});
function dkWin(m){`);
rep("else if(b.classList.contains('no'))sfx('no')","else if(b.classList.contains('no')){sfx('no');if(!b.dataset.dk){b.dataset.dk=1;CB=0}}");
rep("function shell(inner){","function shell(inner){try{bdCheck()}catch(e){}");
rep("/*🎯NGAY*/.dk{",`/*🏅BD*/.bdl{display:flex;align-items:center;gap:8px;font-size:14px;line-height:1.3;margin-top:6px}.bdl>span{flex:1;opacity:.95}
#bdo{min-height:44px;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;border-radius:10px;font:600 15px/1.1 "Be Vietnam Pro",system-ui,sans-serif;padding:6px 12px;white-space:nowrap;font-variant-numeric:tabular-nums}
.bdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px}.bd{display:flex;gap:6px;align-items:center;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--bg);font-size:15px;line-height:1.3}
.bd .bi{font-size:22px;width:26px;flex:none;text-align:center;opacity:.55}.bd.on{border-color:var(--ok);background:var(--okbg)}.bd.on .bi{opacity:1}
/*🎯NGAY*/.dk{`);
fs.writeFileSync(F,h);console.log('đã gắn 🏅BD');
