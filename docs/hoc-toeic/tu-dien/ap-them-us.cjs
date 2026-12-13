// node ap-them-us.cjs <ipa-my-moi.json> : lấy phiên âm Mỹ (ipa-my.py chạy trên tuvung.json mới) cho từ trong them-moi.json,
// lọc như đợt 12/12: bỏ từ có ipa Anh dạng "(n), (v)", bỏ khi nhấn chính khác âm tiết với ipa Anh, bỏ dấu ˌ; gộp vào ipa-my.json.
const fs=require('fs'),path=require('path');const N=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const moi=require('./them-moi.json');
const T=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));const W=new Map(T.W.map(x=>[x.w,x]));
const st=s=>{const i=s.indexOf('ˈ');if(i<0)return 0;return (s.slice(0,i).match(/[aeiouæɑɒɔəɛɜɝɚɪʊʌi]+/g)||[]).length};
const M=require('./ipa-my.json');let a=0;for(const w of moi){const u=N[w],x=W.get(w);if(!u||!x||(x.ipa||'').includes('('))continue;if(st(u)!==st(x.ipa))continue;M[w]=u.replace(/ˌ/g,'');a++}
fs.writeFileSync(path.join(__dirname,'ipa-my.json'),JSON.stringify(M));console.log('us mới',a,'/',moi.length);
