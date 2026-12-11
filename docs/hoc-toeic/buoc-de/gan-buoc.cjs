// node gan-buoc.cjs <so-luyen-toeic.html> : gắn thanh 4 bước của đề (buoc.css + buoc.js). Chạy lại được.
const fs=require('fs'),F=process.argv[2],D=__dirname;let h=fs.readFileSync(F,'utf8');
h=h.replace(/\/\* 🪜 BƯỚC ĐỀ CSS \*\/[\s\S]*?\/\* hết 🪜 \*\//,'').replace(/\/\* 🪜 BƯỚC ĐỀ JS \*\/[\s\S]*?\/\* hết 🪜 \*\//,'');
const rep=(a,b)=>{if(!h.includes(a))throw new Error('không thấy: '+a.slice(0,40));h=h.replace(a,b)};
rep('</style>','/* 🪜 BƯỚC ĐỀ CSS */'+fs.readFileSync(D+'/buoc.css','utf8')+'/* hết 🪜 */</style>');
rep('revQBu();(async()=>{','/* 🪜 BƯỚC ĐỀ JS */'+fs.readFileSync(D+'/buoc.js','utf8')+'/* hết 🪜 */\nrevQBu();(async()=>{');
/* Bước ② Cụm của đề: sửa thẳng deView (một lần; dấu 🪜CỤM) */
if(!h.includes('/*🪜CỤM*/')){
rep("const x=await djLoad(k);\nconst st=ltSet()","const x=await djLoad(k);/*🪜CỤM*/let cmL=[];try{await colLoad();cmL=cmDeL(k)}catch(e){}const cmD=cmL.filter(c=>cmOk(c.p)).length;if(!x.st.cmCu&&(x.gd>0||x.ld>0||x.st.pass)&&cmD<cmL.length){x.st.cmCu=1;save()}\nconst st=ltSet()");
rep("{t:'Học ngữ pháp của đề'","{t:'Học cụm từ của đề',sub:`${cmD}/${cmL.length} cụm · thẻ học → nối nghĩa → điền câu → cách nói khác`+(x.st.cmCu&&cmD<cmL.length?' · bạn đã qua bước này trước khi có bước Cụm, học thêm lúc nào cũng được':''),done:cmD===cmL.length||!!x.st.cmCu,a:cmL.length?cmD:1,b:cmL.length||1,u:'cụm',go:()=>cmDe(k),btn:`Học cụm từ của đề · còn ${cmL.length-cmD}`},\n{t:'Học ngữ pháp của đề'");
rep("/4*100)","/steps.length*100)");
rep("còn <b>${tot}</b> mục (từ + điểm ngữ pháp + câu luyện + câu thi)","còn <b>${tot}</b> mục (từ + cụm + điểm ngữ pháp + câu luyện + câu thi)");
rep("s.done&&i<3?","s.done&&i<steps.length-1?");
}
fs.writeFileSync(F,h);console.log('đã gắn thanh bước');
