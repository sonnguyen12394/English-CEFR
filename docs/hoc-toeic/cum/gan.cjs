const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,60));h=h.replace(a,b)};
// 1. tdView: nút 🔗 Cụm từ + rẽ nhánh
rep("async function tdView(){shell(","async function tdView(){if(TD.m==='cm')return cmView();shell(");
rep("const seg=`<div class=\"row\" style=\"gap:8px;margin:0 0 10px\"><button class=\"btn ${tv?'':'ghost'}\" data-tdm=\"tv\" aria-pressed=\"${tv}\">📚 Từ vựng</button><button class=\"btn ${tv?'ghost':''}\" data-tdm=\"np\" aria-pressed=\"${!tv}\">🧱 Ngữ pháp</button></div>`;","const seg=tdSeg();");
rep("A.querySelectorAll('[data-tdm]').forEach(b=>b.onclick=()=>{TD.m=b.dataset.tdm;TD.q='';TD.n=40;TD.open=null;tdView()});","tdSegBind();");
// 2. Ôn
rep("if(it.k.startsWith('ty:')){await bank();","if(it.k.startsWith('cm:')){await colLoad();const c=CML[it.k.slice(3)];if(!c){S.rev=S.rev.filter(y=>y!==it);save();return on()}\ncmCloze(c,{head:`🔁 ÔN CỤM TỪ · ${thiK?'không gợi ý (đo K3)':'có gợi ý'}`,hint:!thiK,fin:ok=>{logA('on',{ty:'cm',ok,age});return done(ok)},next:on});return}\nif(it.k.startsWith('ty:')){await bank();");
// 3. revQ: câu sai có cụm chưa thuộc → Ôn (tối đa 2)
rep("W.slice(0,5).forEach(w=>addRev('tv:'+w));save()}catch(e){}}","W.slice(0,5).forEach(w=>addRev('tv:'+w));save();await colLoad();const T=((q.s||'').replace(/-{3,}/,q.a||'')+' '+(q.q||'')+' '+(q.a||'')).toLowerCase();let m=0;for(const c of Object.values(CML)){if(m>=2)break;if(!cmOk(c.p)&&cmIn(c.p,T)){addRev('cm:'+c.p);m++}}save()}catch(e){}}");
// 4. khối mới
const B=fs.readFileSync(__dirname+'/khoi-cum.js','utf8');rep("/* Câu đề làm sai → vào 🔁 Ôn",B+"\n/* Câu đề làm sai → vào 🔁 Ôn");
fs.writeFileSync(F,h);console.log('đã gắn');
