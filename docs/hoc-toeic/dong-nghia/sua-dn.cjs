// node sua-dn.cjs sua.json ra-dn-N.json … : áp sửa của thợ soát [{w, sua: dn mới | null}] vào tệp ra có từ đó.
const fs=require('fs');const [s,...fs_]=process.argv.slice(2);const S=JSON.parse(fs.readFileSync(s));const F=fs_.map(f=>[f,JSON.parse(fs.readFileSync(f))]);
let n=0;for(const e of S){const t=F.find(([,R])=>e.w in R);if(!t){console.log('không thấy',e.w);continue}t[1][e.w]=e.sua===null?null:Object.assign({},t[1][e.w]||{},e.sua);n++}
for(const [f,R] of F)fs.writeFileSync(f,JSON.stringify(R,null,1));console.log('sửa',n);
