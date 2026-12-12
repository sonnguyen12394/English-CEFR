// node gan-xep-cau.cjs <so-luyen-toeic.html> : ✍️ Cách dùng trong 📖 Từ điển — xếp chữ thành câu kiểu Duolingo (người sáng lập 12/12/2026).
// Mã: xep-cau.js, xep-cau.css. Cần gắn sau gan-vt.cjs (tdSeg 4 mục) và gan-cach-dung (CD, cdLoad). Dấu ✍️XC.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*✍️XC')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🧩VT*/'))throw new Error('chưa gắn gan-vt');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("[['tv','Từ vựng'],['cm','Cụm từ'],['np','Ngữ pháp'],['lt','Loại từ']].map(([m,n])=>`<button class=\"btn ${TD.m===m?'':'ghost'}\" data-tdm=\"${m}\" aria-pressed=\"${TD.m===m}\" style=\"",
"[['tv','Từ vựng'],['cm','Cụm từ'],['np','Ngữ pháp'],['lt','Loại từ'],['xc','✍️ Cách dùng']].map(([m,n])=>`<button class=\"btn ${TD.m===m?'':'ghost'}\" data-tdm=\"${m}\" aria-pressed=\"${TD.m===m}\" style=\"${m==='xc'?'grid-column:1/-1;':''}");
rep("async function tdView(){if(TD.m==='cm')return cmView();","async function tdView(){if(TD.m==='cm')return cmView();if(TD.m==='xc')return xcView();");
rep("function themView(){",fs.readFileSync(__dirname+'/xep-cau.js','utf8')+"\nfunction themView(){");
rep("</style>",fs.readFileSync(__dirname+'/xep-cau.css','utf8')+"\n</style>");
fs.writeFileSync(F,h);console.log('ok ✍️XC');
