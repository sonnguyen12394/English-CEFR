// node sua-ht.cjs sua.json : áp [{w, tep, sua:[[…]]}] (sua là giá trị mới cả mục) vào tệp ra-ht.
const fs=require('fs'),p=require('path');const S=JSON.parse(fs.readFileSync(process.argv[2]));const C={};
for(const e of S){const f=p.join(__dirname,e.tep);C[f]=C[f]||JSON.parse(fs.readFileSync(f));if(!(e.w in C[f])){console.log('không thấy',e.w,e.tep);continue}C[f][e.w]=e.sua}
for(const f in C)fs.writeFileSync(f,JSON.stringify(C[f],null,1));console.log('sửa',S.length);
