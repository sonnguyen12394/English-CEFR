// node gan-sheet.cjs <so-luyen-toeic.html> : gắn khung phản hồi đáy màn (sheet.css + sheet.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 📥 KHUNG ĐÁY CSS \*\/[\s\S]*?\/\* hết 📥 \*\//,'').replace(/\/\* 📥 KHUNG ĐÁY JS \*\/[\s\S]*?\/\* hết 📥 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,b)};
rep('</style>','/* 📥 KHUNG ĐÁY CSS */'+fs.readFileSync(D+'/sheet.css','utf8')+'/* hết 📥 */</style>');
rep('revQBu();(async()=>{','/* 📥 KHUNG ĐÁY JS */'+fs.readFileSync(D+'/sheet.js','utf8')+'/* hết 📥 */\nrevQBu();(async()=>{');
fs.writeFileSync(F,h);console.log('đã gắn khung đáy');
