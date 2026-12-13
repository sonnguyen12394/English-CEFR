// node ap-them.cjs <so-luyen/v2> : thêm mục từ them-*.json (KHUON-THEM.md) vào tuvung.json, nhóm b=8.
// Máy điền: lv (CEFR-J → Octanove → "TOEIC"), cz (ex, form → ___), f=0, b=8. Phiên âm Mỹ: chạy tiếp ap-them-us.sh.
const fs=require('fs'),path=require('path'),V=process.argv[2],f=V+'/tuvung.json',T=JSON.parse(fs.readFileSync(f,'utf8'));
const have=new Set(T.W.map(x=>x.w.toLowerCase()));const R=path.join(__dirname,'../../../content/ref/');
const lv={};for(const n of ['cefrj-vocabulary-profile-1.5.csv','octanove-vocabulary-profile-c1c2-1.0.csv'])for(const l of fs.readFileSync(R+n,'utf8').split('\n').slice(1)){const c=l.split(',');const w=(c[0]||'').toLowerCase().trim(),v=(c[2]||'').trim();if(w&&/^[ABC][12]$/.test(v)&&!lv[w])lv[w]=v}
let add=0,bo=0;const moi=[];
for(const g of fs.readdirSync(__dirname).filter(n=>/^them-\d+\.json$/.test(n)).sort())for(const e of JSON.parse(fs.readFileSync(path.join(__dirname,g),'utf8'))){
 if(have.has(e.w.toLowerCase())){bo++;continue}
 const x={w:e.w,b:8,f:0,lv:lv[e.w.toLowerCase()]||'TOEIC',pos:e.pos,ipa:e.ipa,vi:e.vi};if(e.tv)x.tv=e.tv;
 Object.assign(x,{ex:e.ex,exVi:e.exVi,cz:e.ex.replace(e.form,'___')});if(e.lt)x.lt=e.lt;
 T.W.push(x);have.add(e.w.toLowerCase());moi.push(e.w);add++}
T.B[8]='Từ chuẩn TOEIC bổ sung (TSL / NGSL)';
fs.writeFileSync(f,JSON.stringify(T));fs.writeFileSync(path.join(__dirname,'them-moi.json'),JSON.stringify(moi));
console.log('thêm',add,'· đã có',bo,'· tổng',T.W.length);
