// node ap-100.cjs <tuvung.json> [ra-100.json] : gắn nh (dễ nhầm), dn bổ sung, ex công sở vào từ điển.
const fs=require('fs');const f=process.argv[2];const T=JSON.parse(fs.readFileSync(f));const R=JSON.parse(fs.readFileSync(process.argv[3]||__dirname+'/ra-100.json'));
let a=0,b=0,c=0;for(const it of T.W){const r=R[it.w];if(!r)continue;if(r.nh&&r.nh.length){it.nh=r.nh;a++}if(r.dn){it.dn=r.dn;b++}if(r.ex){it.ex=r.ex;it.exVi=r.exVi;c++}}
fs.writeFileSync(f,JSON.stringify(T));console.log('nh',a,'dn',b,'ex',c);
