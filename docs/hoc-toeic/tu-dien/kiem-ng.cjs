// node kiem-ng.cjs <ng-x.json> <ng-can-x.json> : máy kiểm khuôn `ng` (KHUON-NG.md).
const fs=require('fs'),A=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),C=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));const M=new Map(C.map(x=>[x.w,x]));const L=[];
const pl=p=>p.split(/\s*[\/,]\s*/).map(s=>s.replace(/\s*\(.*\)/,'').trim());
const cu=x=>new Set([x.ex,...(x.lt||[]).map(l=>l.ex)].filter(Boolean));
for(const e of A){const x=M.get(e.w);if(!x){L.push(e.w+': không có trong danh sách');continue}const P=pl(x.pos||'');const g=e.ng||[];
 if(g.length<2||g.length>6)L.push(e.w+': số nghĩa '+g.length);const nh=new Set();let hetT=false;
 g.forEach((n,i)=>{const k=e.w+' #'+(i+1)+': ';
  for(const f of ['p','nh','vi','ex','exVi'])if(!n[f])L.push(k+'thiếu '+f);
  if(n.p&&!P.includes(n.p))L.push(k+'p "'+n.p+'" không có trong pos "'+x.pos+'"');
  if(n.nh){if(n.nh!==n.nh.toUpperCase())L.push(k+'nhãn chưa viết hoa');if(nh.has(n.nh))L.push(k+'nhãn trùng');nh.add(n.nh);if(n.nh.split(/\s+/).length>3)L.push(k+'nhãn dài')}
  if(n.t&&hetT)L.push(k+'nghĩa TOEIC đứng sau nghĩa thường');if(!n.t)hetT=true;
  if(n.ex){const st=e.w.toLowerCase().split(' ')[0].replace(/[^a-z-]/g,'');const k3=st.length>4?st.slice(0,st.length-2):st.slice(0,3);if(!n.ex.toLowerCase().includes(k3))L.push(k+'câu có thể không chứa từ: '+n.ex);
   const nw=n.ex.split(/\s+/).length;if(!cu(x).has(n.ex)&&(nw<6||nw>14))L.push(k+'câu mới '+nw+' chữ')}});
 if(!g.some(n=>n.t))L.push(e.w+': không có nghĩa ⭐ TOEIC nào (xem lại)')}
const miss=C.filter(x=>!A.some(e=>e.w===x.w)).map(x=>x.w);if(miss.length)L.push('chưa soạn: '+miss.join(', '));
console.log(L.length?L.join('\n'):'0 lỗi');console.log('('+A.length+'/'+C.length+' từ)')
