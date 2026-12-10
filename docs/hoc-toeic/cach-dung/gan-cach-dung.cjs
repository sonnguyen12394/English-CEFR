// node gan-cach-dung.cjs <so-luyen-toeic.html> : gắn "Xem thêm cách dùng" (cach-dung.css + cach-dung.js; dữ liệu cach-dung.json chép cạnh trang). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 📝 CÁCH DÙNG CSS \*\/[\s\S]*?\/\* hết 📝 \*\//,'').replace(/\/\* 📝 CÁCH DÙNG JS \*\/[\s\S]*?\/\* hết 📝 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,()=>b)};
rep('</style>','/* 📝 CÁCH DÙNG CSS */'+fs.readFileSync(D+'/cach-dung.css','utf8')+'/* hết 📝 */</style>');
rep('revQBu();(async()=>{','/* 📝 CÁCH DÙNG JS */'+fs.readFileSync(D+'/cach-dung.js','utf8')+'/* hết 📝 */\nrevQBu();(async()=>{');
fs.writeFileSync(F,h);console.log('đã gắn xem thêm cách dùng');
