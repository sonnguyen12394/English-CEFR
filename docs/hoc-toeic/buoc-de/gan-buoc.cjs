// node gan-buoc.cjs <so-luyen-toeic.html> : gắn thanh 4 bước của đề (buoc.css + buoc.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🪜 BƯỚC ĐỀ CSS \*\/[\s\S]*?\/\* hết 🪜 \*\//,'').replace(/\/\* 🪜 BƯỚC ĐỀ JS \*\/[\s\S]*?\/\* hết 🪜 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,b)};
rep('</style>','/* 🪜 BƯỚC ĐỀ CSS */'+fs.readFileSync(D+'/buoc.css','utf8')+'/* hết 🪜 */</style>');
rep('revQBu();(async()=>{','/* 🪜 BƯỚC ĐỀ JS */'+fs.readFileSync(D+'/buoc.js','utf8')+'/* hết 🪜 */\nrevQBu();(async()=>{');
fs.writeFileSync(F,h);console.log('đã gắn thanh bước');
