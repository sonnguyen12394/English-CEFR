// node gan-loai-tu.cjs <so-luyen-toeic.html> : gắn "Xem thêm về loại từ" (loai-tu.css + loai-tu.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🧩 LOẠI TỪ CSS \*\/[\s\S]*?\/\* hết 🧩 \*\//,'').replace(/\/\* 🧩 LOẠI TỪ JS \*\/[\s\S]*?\/\* hết 🧩 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,()=>b)};
rep('</style>','/* 🧩 LOẠI TỪ CSS */'+fs.readFileSync(D+'/loai-tu.css','utf8')+'/* hết 🧩 */</style>');
rep('revQBu();(async()=>{','/* 🧩 LOẠI TỪ JS */'+fs.readFileSync(D+'/loai-tu.js','utf8')+'/* hết 🧩 */\nrevQBu();(async()=>{');
fs.writeFileSync(F,h);console.log('đã gắn xem thêm loại từ');
