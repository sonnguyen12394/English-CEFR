// node do-de.cjs <so-luyen/v2> [ghi] : dò cụm của kho có mặt trong từng đề (khớp chặt: từ liền nhau, chỉ chen mạo từ / sở hữu / số; biến đổi đuôi s / ed / ing). In số cụm mỗi đề; "ghi" thì lưu vào col.json trường dm.
const fs=require('fs'),R=process.argv[2],W=process.argv[3]==='ghi',F=__dirname+'/col.json';
const col=JSON.parse(fs.readFileSync(F,'utf8')),C=col.G.flatMap(g=>g.C),KG={};col.G.forEach(g=>g.C.forEach(c=>KG[c.p]=g.k));
const BO=/^(a|an|the|someone|something|one's|sb|sth)$/,CHEN="(?:(?:a|an|the|our|your|their|its|his|her|this|these|those|any|new)\\s+){0,2}";
const VB=w=>/e$/.test(w)?w.slice(0,-1)+'(?:e|es|ed|ing)':/y$/.test(w)?w.slice(0,-1)+'(?:y|ies|ied|ying)':w+'(?:s|es|ed|ing|d)?';
/* chỉ động từ đầu cụm VN được chia; từ cuối cụm danh từ được thêm s; cụm giới từ / tính từ / trạng từ khớp đúng chữ (closed to ≠ close to) */
const tu=(w,i,n,k)=>{w=w.replace(/[^a-z-]/g,'');if(!w)return '';if(k==='VN'&&i===0)return VB(w);if(i===n-1&&/^(VN|AN|NN)$/.test(k))return w+'(?:s|es)?';return w};
const re=(p,k)=>{const t=p.toLowerCase().split(/\s+/).filter(w=>!BO.test(w));const n=t.length;const r=t.map((w,i)=>tu(w,i,n,k)).filter(Boolean);return r.length?new RegExp('\\b'+r.join('\\s+'+(k==='VN'?CHEN:''))+'\\b'):null};
const doan=d=>d.u.flatMap(u=>[u.text||'',...(u.docs||[]).map(x=>(x.title||'')+' \n '+(x.text||'')),...(u.qs||[]).flatMap(q=>[q.s||'',q.q||'',q.a||''])]).map(s=>s.toLowerCase().replace(/-{3,}/g,' ___ '));
const out={};C.forEach(c=>c.dm=[]);
for(let k=1;k<=60;k++){const f=R+'/de'+k+'.json';if(!fs.existsSync(f))continue;const P=doan(JSON.parse(fs.readFileSync(f,'utf8')));
 /* Part 5 / 6: đáp án điền vào chỗ trống để thấy cụm thật trong câu */
 const d=JSON.parse(fs.readFileSync(f,'utf8'));d.u.forEach(u=>{if(u.p===5)u.qs.forEach(q=>P.push(String(q.s).toLowerCase().replace(/-{3,}/,q.a.toLowerCase())));if(u.p===6){let t=String(u.text).toLowerCase();u.qs.forEach((q,i)=>{t=t.replace('{'+(i+1)+'}',String(q.a).toLowerCase())});P.push(t)}});
 out[k]=[];for(const c of C){const r=re(c.p,KG[c.p]);const s=r&&P.map(x=>x.match(r)).find(Boolean);if(s){out[k].push([c.p,s[0]]);c.dm.push(k)}}}
console.log(Object.entries(out).map(([k,a])=>'Đề '+k+': '+a.length).join(' · '));
if(process.argv[4])fs.writeFileSync(process.argv[4],JSON.stringify(out));
if(W){C.forEach(c=>{if(!c.dm.length)delete c.dm});const G=col.G.map(g=>({...g,C:g.C.map(({g:_g,k:_k,...c})=>c)}));fs.writeFileSync(F,JSON.stringify({...col,G}));console.log('đã ghi dm vào col.json')}
