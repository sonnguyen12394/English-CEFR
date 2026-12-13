// node gan-nhanh.cjs <trang> : ⚡NH mở nhanh (người sáng lập 13/12/2026: bấm Từ điển / Chinh phục đề phải ngồi đợi).
// 1) Lưu dữ liệu JSON chính trên máy (IndexedDB 'sl-cache'); lần sau đọc từ máy ngay, đồng thời hỏi lại mạng (cache:'no-cache' → 304 nếu chưa đổi) để cập nhật cho lần sau.
// 2) Tải sẵn lúc rảnh: 2 giây sau khi trang hiện, tải từ điển + lộ trình, rồi cách dùng (bỏ qua khi máy bật Tiết kiệm dữ liệu).
// Gói giọng đọc (va*, vb*, am*) không lưu ở đây (để bộ nhớ đệm của trình duyệt lo). Mọi lỗi IndexedDB → quay về tải mạng như cũ.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');if(s.includes('/*⚡NH*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-nh',s);
function one(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy đúng 1 chỗ ('+n+'): '+a.slice(0,80));s=s.replace(a,()=>b)}
one("async function getJ(f){const r=await fetch(f);if(!r.ok)throw new Error('Không tải được '+f);return r.json()}",
`/*⚡NH*/const NH_LUU=/^(tuvung|cach-dung|lotrinh|col|meo|vt|xep|xg|dekho|de\\d+)\\.json$/;let NH_DB=null;
function nhDb(){return NH_DB||(NH_DB=new Promise(ok=>{try{const r=indexedDB.open('sl-cache',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('f')}catch(e){}};r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null);r.onblocked=()=>ok(null)}catch(e){ok(null)}}))}
function nhGet(k){return nhDb().then(db=>db?new Promise(ok=>{try{const q=db.transaction('f').objectStore('f').get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)}catch(e){ok(null)}}):null).catch(()=>null)}
function nhPut(k,v){nhDb().then(db=>{if(db)try{db.transaction('f','readwrite').objectStore('f').put(v,k)}catch(e){}}).catch(()=>{})}
const NH_MANG={};function nhMang(f){return NH_MANG[f]||(NH_MANG[f]=fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('Không tải được '+f);return r.text()}).then(t=>{nhPut(f,t);return t}).catch(e=>{delete NH_MANG[f];throw e}))}
async function getJ(f){if(!NH_LUU.test(f)){const r=await fetch(f);if(!r.ok)throw new Error('Không tải được '+f);return r.json()}
 const c=await nhGet(f);if(c){try{const j=JSON.parse(c);nhMang(f).catch(()=>{});return j}catch(e){}}return JSON.parse(await nhMang(f))}`);
one("revQBu();(async()=>{const at=S.at;",
`/*⚡NH*/setTimeout(()=>{if(navigator.connection&&navigator.connection.saveData)return;const go=()=>{tvLoad().then(()=>cdLoad()).catch(()=>{});ltLoad().catch(()=>{})};(window.requestIdleCallback||(f=>setTimeout(f,0)))(go)},2000);
revQBu();(async()=>{const at=S.at;`);
fs.writeFileSync(f,s);console.log('đã gắn ⚡NH');
