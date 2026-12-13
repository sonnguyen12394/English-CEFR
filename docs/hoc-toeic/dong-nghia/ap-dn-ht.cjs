// node ap-dn-ht.cjs <tuvung.json> : thêm dn (ra-dn-1..8) và ht (ra-ht-1..10, ra-ht-11 ghi đè mảng rỗng) vào từng từ.
const fs=require('fs'),p=require('path');const f=process.argv[2];const T=JSON.parse(fs.readFileSync(f));
const doc=g=>fs.readdirSync(__dirname).filter(x=>g.test(x)).sort((a,b)=>parseInt(a.match(/\d+/))-parseInt(b.match(/\d+/))).map(x=>JSON.parse(fs.readFileSync(p.join(__dirname,x))));
const DN=Object.assign({},...doc(/^ra-dn-\d+\.json$/)),HT=Object.assign({},...doc(/^ra-ht-\d+\.json$/));
let dn=0,ht=0;for(const it of T.W){const d=DN[it.w];if(d){it.dn=d;dn++}else delete it.dn;const h=HT[it.w];if(h&&h.length){it.ht=h;ht++}else delete it.ht}
fs.writeFileSync(f,JSON.stringify(T));console.log('dn',dn,'ht',ht,'/',T.W.length);
