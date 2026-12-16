// node gan-bonho.cjs <trang> : 🧠BN giới hạn bộ nhớ (người sáng lập 16/12/2026: trong app Claude đang làm bài thì báo lỗi phải tải lại; web không bị).
// Nghi: bộ nhớ phình theo thời gian học. Gói giọng (va*/vb*.json ~2,5 MB chữ mỗi gói) nạp thêm mãi vào VAR; mỗi từ đã đọc giữ AudioBuffer đã giải mã (VAB) mãi.
// Sửa: giữ tối đa 4 gói giọng (bỏ gói cũ nhất khỏi VAR) và 80 AudioBuffer gần nhất; NH_MANG (⚡NH) bỏ bản chữ khi đã lưu IndexedDB.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');if(s.includes('/*🧠BN*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-bn',s);function one(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy đúng 1 chỗ ('+n+'): '+a.slice(0,80));s=s.replace(a,()=>b)}
function all(a,b,n0){const n=s.split(a).length-1;if(n!==n0)throw new Error('cần '+n0+' chỗ, thấy '+n+': '+a.slice(0,60));s=s.split(a).join(b)}
one("function vaGoi(n){return VAG[n]||(VAG[n]=getJ((String(n)[0]==='b'?'vb'+String(n).slice(1):'va'+n)+'.json').then(j=>{Object.assign(VAR,j);return j})",
"/*🧠BN*/const BN_GOI=[],BN_BUF=[],BN_MAXG=4,BN_MAXB=80;\nfunction vaGiu(k,x){VAB[k]=x;const i=BN_BUF.indexOf(k);if(i>=0)BN_BUF.splice(i,1);BN_BUF.push(k);while(BN_BUF.length>BN_MAXB){const o=BN_BUF.shift();delete VAB[o];delete VAP[o]}}\n"+
"function vaGoi(n){return VAG[n]||(VAG[n]=getJ((String(n)[0]==='b'?'vb'+String(n).slice(1):'va'+n)+'.json').then(j=>{Object.assign(VAR,j);BN_GOI.push([n,Object.keys(j)]);while(BN_GOI.length>BN_MAXG){const [o,ks]=BN_GOI.shift();for(const k of ks)if(!(k in j))delete VAR[k];delete VAG[o]}return j})");
all("VAB[k]=x;res(x)","vaGiu(k,x);res(x)",2);
one("then(t=>{nhPut(f,t);return t})","then(t=>{nhPut(f,t);setTimeout(()=>{delete NH_MANG[f]},0);return t})");
one("da[f]=sz;ve();nhPut(f,t);return t})()","da[f]=sz;ve();nhPut(f,t);setTimeout(()=>{delete NH_MANG[f]},0);return t})()");
fs.writeFileSync(f,s);console.log('đã gắn 🧠BN');
