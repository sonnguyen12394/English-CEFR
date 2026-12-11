// Áp sua-soat.json vào mau/phan-*.json: node ap.mjs [sua-soat.json]
import fs from 'fs';const D=new URL('.',import.meta.url).pathname;
const S=JSON.parse(fs.readFileSync(D+(process.argv[2]||'sua-soat.json'),'utf8'));
const F=['mau.json','phan-a.json','phan-b.json','phan-c.json'].map(f=>[f,JSON.parse(fs.readFileSync(D+f,'utf8'))]);
let n=0,bo=[];for(const s of S){const hit=F.find(([,J])=>J[s.id]);if(!hit){bo.push(s.id+' không có');continue}const x=hit[1][s.id];
 if(s.f==='ci'){if(typeof s.moi!=='number'||s.moi>=x.cue.length){bo.push(s.id+' ci '+s.i);continue}x.ci[s.i]=s.moi}
 else if(s.f==='sai'||s.f==='cue'){if(typeof s.moi!=='string'){bo.push(s.id+' '+s.f);continue}if(s.i>=x[s.f].length)x[s.f].push(s.moi);else x[s.f][s.i]=s.moi}
 else if(s.f==='nh'){if(!s.moi||!s.moi.o||!s.moi.o.includes(s.moi.a)){bo.push(s.id+' nh '+s.i);continue}if(s.i>=x.nh.length)x.nh.push(s.moi);else x.nh[s.i]=s.moi}
 else{bo.push(s.id+' f lạ '+s.f);continue}n++}
for(const [f,J] of F)fs.writeFileSync(D+f,JSON.stringify(J,null,1));console.log('áp',n,'/',S.length,bo.length?'· bỏ: '+bo.join('; '):'');
