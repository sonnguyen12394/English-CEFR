// node ap2.cjs <v2> [sua2.json] : áp danh sách sửa từ vựng dạng {w, trường: giá trị | null (xoá), "lt.i": mục lt thay, lt:"dao" (đảo thứ tự)}.
const fs=require('fs'),V=process.argv[2],S=JSON.parse(fs.readFileSync(process.argv[3]||__dirname+'/sua2.json','utf8'));
const f=V+'/tuvung.json',T=JSON.parse(fs.readFileSync(f,'utf8'));const M=new Map(T.W.map(x=>[x.w,x]));let n=0,miss=[];
for(const s of S){const x=M.get(s.w);if(!x){miss.push(s.w);continue}
 for(const [k,v] of Object.entries(s)){if(k==='w'||k==='muc'||k==='loi')continue;
  if(k.startsWith('lt.')){x.lt[+k.slice(3)]=v}
  else if(k==='lt'&&v==='dao'){}
  else if(v===null)delete x[k];else x[k]=v}
 if(s.vi&&x.tv===undefined){}n++}
// Luật máy (bước 2 rà 12/12/2026): lt theo đúng thứ tự pos; bỏ tv = vi + "(Anh–Mỹ)".
const pl=p=>p.split(/\s*[\/,]\s*/).map(s=>s.replace(/\s*\(.*\)/,'').trim());let dao=0,btv=0;
for(const x of T.W){if(x.lt&&x.lt.length>1&&x.pos){const P=pl(x.pos),L=x.lt.slice().sort((u,v)=>P.indexOf(u.p)-P.indexOf(v.p));if(L.map(l=>l.p).join()!==x.lt.map(l=>l.p).join()){x.lt=L;dao++}}
 if(x.tv&&/\(Anh–Mỹ\)/.test(x.tv)&&x.tv.replace(/\s*\(Anh–Mỹ\)/,'')===x.vi){delete x.tv;btv++}}
console.log('đảo lt',dao,'· bỏ tv',btv);
fs.writeFileSync(f,JSON.stringify(T));console.log('sửa',n,'từ; không thấy:',miss.join(', ')||'0')
