// node gan-cho.cjs <so-luyen-toeic.html> : gắn 🐶 Bạn chó (cho.css + cho.js) và nút bật / tắt ở 📋 Tình trạng. Chạy lại được (bỏ bản cũ trước).
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🐶 BẠN CHÓ CSS \*\/[\s\S]*?\/\* hết 🐶 \*\//,'').replace(/\/\* 🐶 BẠN CHÓ JS \*\/[\s\S]*?\/\* hết 🐶 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,50));h=h.replace(a,b)};
rep('</style>','/* 🐶 BẠN CHÓ CSS */'+fs.readFileSync(D+'/cho.css','utf8')+'/* hết 🐶 */</style>');
rep('revQBu();(async()=>{','/* 🐶 BẠN CHÓ JS */'+fs.readFileSync(D+'/cho.js','utf8')+'/* hết 🐶 */\nrevQBu();(async()=>{');
if(!h.includes('id="dg"')){rep('<button class="btn ghost" id="rs">Xoá dữ liệu</button>','<button class="btn ghost" id="dg">🐶 Bạn chó: ${S.dog===0?\'đang tắt\':\'đang bật\'}</button><button class="btn ghost" id="rs">Xoá dữ liệu</button>');
 rep("document.getElementById('d1').onclick=","document.getElementById('dg').onclick=()=>{S.dog=S.dog===0?1:0;save();tt()};document.getElementById('d1').onclick=")}
fs.writeFileSync(F,h);console.log('đã gắn Bạn chó');
