// node kiem-vt.cjs vt.json : kiểm máy dữ liệu 🧩 Loại từ (khuôn KHUON-VT.md)
const X=require('./xep.json'),D=new Set(require('./dang.json').map(d=>d.id)),V=require(require('path').resolve(process.argv[2]));let er=[],n=0;const seen=new Set();
V.forEach((m,k)=>{const e=t=>er.push(`#${k} ${m.id} ${m.i}: ${t}`);const s=(X[m.id]||[])[m.i];if(!s)return e('không có câu');if(m.bo)return;n++;
const [a,b]=m.w||[];if(!(a>=0&&b>=a&&b<s.t.length))return e('w sai');const R=s.t.length-(b-a+1);
if(!Array.isArray(m.s)||!m.s.length)e('thiếu s');else{if(!m.s.includes(a))e('s thiếu khe gốc '+a);m.s.forEach(x=>{if(!(Number.isInteger(x)&&x>=0&&x<=R))e('khe ngoài 0..'+R+': '+x)})}
const p=m.id.split(':')[0];if(!Array.isArray(m.d)||!m.d.includes(m.id))e('d thiếu id');(m.d||[]).forEach(x=>{if(!D.has(x))e('d lạ '+x);else if(x.split(':')[0]!==p)e('d khác loại '+x)});
const key=m.id+'|'+m.i+'|'+a;if(seen.has(key))e('trùng');seen.add(key)});
const c={};V.filter(m=>!m.bo).forEach(m=>c[m.id]=(c[m.id]||0)+1);const it=[...D].filter(id=>(c[id]||0)<3);
if(it.length)er.push('dạng < 3 mục: '+it.join(', '));
console.log(er.length?er.join('\n')+'\nKHÔNG ĐẠT':'ĐẠT · '+n+' mục dùng, '+(V.length-n)+' bỏ')
