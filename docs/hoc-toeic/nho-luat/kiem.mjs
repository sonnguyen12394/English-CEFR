// Kiểm dữ liệu "nhớ luật": node kiem.mjs <tệp.json ...>   (không có tệp → kiểm mọi tệp mau.json + phan-*.json)
import fs from 'fs';import path from 'path';
const D=path.dirname(new URL(import.meta.url).pathname);
const LT=JSON.parse(fs.readFileSync(D+'/../so-luyen/v2/lotrinh.goc.json','utf8'));
let fs_=process.argv.slice(2);if(!fs_.length)fs_=fs.readdirSync(D).filter(f=>/^(mau|phan-.*)\.json$/.test(f)).map(f=>D+'/'+f);
let loi=0,canh=0,seen={};const E=(id,m)=>{loi++;console.log('LỖI',id,m)},W=(id,m)=>{canh++;console.log('nhắc',id,m)};
for(const f of fs_){const J=JSON.parse(fs.readFileSync(f,'utf8'));
for(const [id,x] of Object.entries(J)){const l=LT.L.find(y=>y.id===id);if(!l){E(id,'không có luật này');continue}
 if(seen[id])E(id,'trùng ở '+seen[id]+' và '+f);seen[id]=path.basename(f);
 if(!Array.isArray(x.cue)||x.cue.length<1)E(id,'cue trống');
 if(!Array.isArray(x.sai)||x.sai.length<3)E(id,'sai < 3');
 if(!Array.isArray(x.ci)||x.ci.length!==l.items.length)E(id,'ci phải dài '+l.items.length+', đang '+(x.ci||[]).length);
 else x.ci.forEach((c,i)=>{if(!Number.isInteger(c)||c<0||c>=x.cue.length)E(id,'ci['+i+'] ngoài cue')});
 if(x.cue&&x.ci&&x.cue.some((_,k)=>!x.ci.includes(k)))W(id,'có cue không câu nào dùng');
 const all=[...(x.cue||[]),...(x.sai||[])];all.forEach(s=>{if(typeof s!=='string'||s.length<25||s.length>120)E(id,'độ dài lý do '+(s||'').length+': '+s)});
 if(new Set(all).size!==all.length)E(id,'lý do trùng');
 const av=a=>a.reduce((p,s)=>p+s.length,0)/a.length;if(x.cue&&x.sai){const r=av(x.sai)/av(x.cue);if(r<.7||r>1.4)W(id,'độ dài sai / cue lệch: '+r.toFixed(2))}
 if(!Array.isArray(x.nh)||x.nh.length<4)E(id,'nh < 4');
 let dai=0;(x.nh||[]).forEach((q,k)=>{if(!q.q||!q.why)E(id,'nh['+k+'] thiếu q / why');if(!Array.isArray(q.o)||q.o.length!==4||new Set(q.o).size!==4)E(id,'nh['+k+'] cần 4 phương án khác nhau');else{if(!q.o.includes(q.a))E(id,'nh['+k+'] đáp án không nằm trong o');const L=q.o.map(s=>s.length),m=Math.max(...L);if(q.a.length===m&&L.filter(v=>v===m).length===1&&m>L.filter(v=>v!==m).reduce((a,b)=>Math.max(a,b),0)*1.25)dai++}});
 if(x.nh&&dai>x.nh.length/2)W(id,'đáp án nh thường dài nhất rõ rệt ('+dai+'/'+x.nh.length+')');
}}
const thieu=LT.L.filter(l=>!seen[l.id]).map(l=>l.id);
console.log(`\n${Object.keys(seen).length}/${LT.L.length} luật · ${loi} lỗi · ${canh} nhắc`+(thieu.length?' · chưa có: '+thieu.join(' '):''));process.exit(loi?1:0);
