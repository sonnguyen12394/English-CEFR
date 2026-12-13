// node sua-them.cjs them-N.json sua.json : áp sửa của thợ soát [{w, sua:{trường: giá trị}}] vào them-N.json.
const fs=require('fs');const [f,s]=process.argv.slice(2);const A=JSON.parse(fs.readFileSync(f));const S=JSON.parse(fs.readFileSync(s));
let n=0;for(const e of S){const x=A.find(y=>y.w===e.w);if(!x){console.log('không thấy',e.w);continue}Object.assign(x,e.sua);for(const k in e.sua)if(e.sua[k]===null)delete x[k];n++}
fs.writeFileSync(f,JSON.stringify(A,null,1));console.log('sửa',n);
