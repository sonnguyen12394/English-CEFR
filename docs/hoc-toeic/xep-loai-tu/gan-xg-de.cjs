// node gan-xg-de.cjs <so-luyen-toeic.html> : đưa 🏷️ giai đoạn 2 vào màn Đề, thành bước ngay sau "Học ngữ pháp của đề" (người sáng lập 12/12/2026).
// Bước xong khi mọi câu Part 5 của đề đã làm đúng cả 2 bài (S.xg). Trong đề KHÔNG đòi nắm 39 dạng giai đoạn 1 (để không chặn đề).
// Đề đã qua bước Luyện / Thi trước khi có bước này: đánh dấu st.xgCu, bước không chặn (giống bước Cụm). Cần gắn sau gan-xg.cjs (🏷️XG). Dấu 🏷️XGDE.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🏷️XGDE*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*🏷️XG*/'))throw new Error('chưa gắn gan-xg');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
// 1) xgRun nhận nơi quay về: từ đề thì về màn Đề
rep("async function xgList(){await xgLoad();","/*🏷️XGDE*/let XGBK=null;async function xgList(){XGBK=null;await xgLoad();");
rep("if(!id)return xgList();","if(!id)return XGBK?XGBK():xgList();");
rep("b.onclick=()=>L2.length?xgRun(d,id):xgList()},0)}","b.onclick=()=>L2.length?xgRun(d,id):XGBK?XGBK():xgList()},0)}");
rep("<div class=\"row\"><button class=\"btn\" id=\"nx\">${L2.length?'Câu tiếp ›':'‹ Danh sách đề'}</button></div>","<div class=\"row\"><button class=\"btn\" id=\"nx\">${L2.length?'Câu tiếp ›':XGBK?'‹ Về Đề '+d:'‹ Danh sách đề'}</button></div>");
rep("<div class=\"row\"><button class=\"btn ghost\" id=\"bk\">‹ Danh sách đề</button></div>`);\ndocument.getElementById('bk').onclick=()=>xgList();draw()}",
"<div class=\"row\"><button class=\"btn ghost\" id=\"bk\">${XGBK?'‹ Đề '+d:'‹ Danh sách đề'}</button></div>`);\ndocument.getElementById('bk').onclick=()=>XGBK?XGBK():xgList();draw()}");
// 2) Bước mới trong deView
rep("const st=ltSet(),M=st.m||30,today=day(now())",
"let xgL=[];try{await xgLoad();xgL=xgDe()[String(k)]||[]}catch(e){}const xgD=xgL.filter(id=>(S.xg||{})[id]).length;if(!x.st.xgCu&&(x.ld>0||x.st.pass)&&xgD<xgL.length){x.st.xgCu=1;save()}\nconst st=ltSet(),M=st.m||30,today=day(now())");
rep("go:()=>djGr(k),btn:`Học ngữ pháp · còn ${x.G.length-x.gd} điểm`},",
"go:()=>djGr(k),btn:`Học ngữ pháp · còn ${x.G.length-x.gd} điểm`},\n...(xgL.length?[{t:'Xếp loại từ câu Part 5',sub:`${xgD}/${xgL.length} câu · mỗi câu: chọn loại từ từng chữ, rồi vai trò từng cụm`+(x.st.xgCu&&xgD<xgL.length?' · bạn đã qua bước này trước khi có nó, làm thêm lúc nào cũng được':''),done:xgD===xgL.length||!!x.st.xgCu,a:xgD,b:xgL.length,u:'câu',go:()=>{XGBK=deView;xgRun(String(k))},btn:`Xếp loại từ · còn ${xgL.length-xgD} câu`}]:[]),");
rep("còn <b>${tot}</b> mục (từ + cụm + điểm ngữ pháp + câu luyện + câu thi)","còn <b>${tot}</b> mục (từ + cụm + điểm ngữ pháp + câu xếp loại từ + câu luyện + câu thi)");
fs.writeFileSync(F,h);console.log('ok 🏷️XGDE');
