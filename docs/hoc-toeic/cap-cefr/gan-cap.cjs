// node gan-cap.cjs <so-luyen-toeic.html> : gắn nhãn cấp CEFR (cap.css + cap.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🏷 CEFR CSS \*\/[\s\S]*?\/\* hết 🏷 \*\//,'').replace(/\/\* 🏷 CEFR JS \*\/[\s\S]*?\/\* hết 🏷 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,b)};
rep('</style>','/* 🏷 CEFR CSS */'+fs.readFileSync(D+'/cap.css','utf8')+'/* hết 🏷 */</style>');
rep('revQBu();(async()=>{','/* 🏷 CEFR JS */'+fs.readFileSync(D+'/cap.js','utf8')+'/* hết 🏷 */\nrevQBu();(async()=>{');
fs.writeFileSync(F,h);console.log('đã gắn nhãn CEFR');
