// node luat.mjs : gắn q.law (luật trong từ điển) vào de17/18/19.json; báo câu ngữ pháp chưa gắn / luật không có
import fs from 'node:fs';const V='so-luyen/v2/',M=JSON.parse(fs.readFileSync('tudien/luat-de.json')),L=JSON.parse(fs.readFileSync(V+'lotrinh.json'));const ids=new Set(L.L.map(l=>l.id));
const GR=new Set(['form','verb','det','prep','pron','conj','struct','p6tense','p6conn']);let err=0;
for(const k of Object.keys(M)){const f=V+'de'+k+'.json',D=JSON.parse(fs.readFileSync(f));D.u.forEach(u=>u.qs.forEach(q=>{const id=M[k][q.n];if(id){if(!ids.has(id)){console.log('LUẬT KHÔNG CÓ',k,q.n,id);err++}q.law=id}else{delete q.law;if(GR.has(q.ty)){console.log('CHƯA GẮN',k,q.n,q.ty);err++}}}));fs.writeFileSync(f,JSON.stringify(D))}
console.log(err?'LỖI '+err:'ổn: mọi câu ngữ pháp có luật trong từ điển');process.exit(err?1:0)
