// node sua-cd.cjs <thư mục them> sua.json : áp sửa của thợ soát [{w, sua:{m?, b?}}] vào tệp ra-* có từ đó.
const fs=require('fs'),path=require('path');const [D,s]=process.argv.slice(2);const S=JSON.parse(fs.readFileSync(s));
const F=fs.readdirSync(D).filter(f=>/^ra-/.test(f)).map(f=>[path.join(D,f),JSON.parse(fs.readFileSync(path.join(D,f)))]);
let n=0;for(const e of S){const t=F.find(([,R])=>e.w in R);if(!t){console.log('không thấy',e.w);continue}Object.assign(t[1][e.w],e.sua);n++}
for(const [f,R] of F)fs.writeFileSync(f,JSON.stringify(R,null,1));console.log('sửa',n);
