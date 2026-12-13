// node do-phu.cjs <so-luyen/v2> : đo D1 (phủ TSL), D2 (phủ NGSL) theo TIEU-CHI-DU-TU.md.
const fs=require('fs'),path=require('path');const T=JSON.parse(fs.readFileSync(process.argv[2]+'/tuvung.json','utf8'));const C=require('./them-chon.json');
const have=new Set([...T.W.map(x=>x.w.toLowerCase().trim()),...(T.pre||[]).map(s=>s.toLowerCase())]);const R=path.join(__dirname,'../../../content/ref/ngsl/');
const fam=n=>fs.readFileSync(R+n,'utf8').split('\n').filter(l=>l&&!l.startsWith('#')).map(l=>l.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)).filter(f=>f.length);
for(const [k,n,bo] of [['D1 TSL','TSL_12_lemmatized_for_teaching.csv',C.boTSL],['D2 NGSL','NGSL_12_lemmatized_for_teaching.csv',C.boNGSL]]){
 const F=fam(n).filter(f=>!bo.includes(f[0])&&!f[0].includes('�'));const co=F.filter(f=>f.some(x=>have.has(x)));const thieu=F.filter(f=>!f.some(x=>have.has(x))).map(f=>f[0]);
 console.log(k,co.length+'/'+F.length,(100*co.length/F.length).toFixed(1)+'%',thieu.length?'thiếu: '+thieu.slice(0,30).join(', '):'')}
