// node ap-nh.cjs <tuvung.json> : gắn mọi ra-100.json + ra-lNN.json (nh, dn bổ sung, ex công sở) vào từ điển.
const fs=require('fs'),p=require('path');const f=process.argv[2];const T=JSON.parse(fs.readFileSync(f));
const R=Object.assign({},...fs.readdirSync(__dirname).filter(x=>/^ra-(100|l\d+)\.json$/.test(x)&&(!process.env.CHI||process.env.CHI.split(',').includes(x.slice(3,-5)))).sort().map(x=>JSON.parse(fs.readFileSync(p.join(__dirname,x)))));
let a=0,b=0,c=0;for(const it of T.W){const r=R[it.w];if(!r)continue;if(r.nh&&r.nh.length){it.nh=r.nh;a++}if(r.dn&&!it.dn){it.dn=r.dn;b++}else if(r.dn){it.dn=r.dn}if(r.ex){it.ex=r.ex;it.exVi=r.exVi;c++}}
fs.writeFileSync(f,JSON.stringify(T));console.log('từ có dữ liệu',Object.keys(R).length,'· nh',a,'· dn mới',b,'· ex',c);
