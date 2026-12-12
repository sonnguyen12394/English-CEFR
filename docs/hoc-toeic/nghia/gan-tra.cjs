// node gan-tra.cjs <so-luyen-toeic.html> : 🔍 Tra cứu từ hiện đủ như thẻ trong bài (loại từ "Xem thêm", mẫu câu / lưu ý / cùng gốc / cụm từ), bỏ dòng "Có trong Đề …" (người sáng lập 12/12/2026). Dấu 🔍TR. Gắn sau gan-nghia.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🔍TR*/')){console.log('đã gắn sẵn');process.exit(0)}
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("<p class=\"note\">Cấp ${esc(x.lv||'–')} · ${de?'Có trong '+de:'Chưa gặp trong đề đang có'}</p>",
"${posL(x.pos).map(p=>posMore(x,p)).join('')}${cdHtml(x)}<p class=\"note\">Cấp ${esc(x.lv||'–')}</p>");
rep("async function tdTra(){await tvLoad();await ltLoad();","async function tdTra(){/*🔍TR*/await tvLoad();await ltLoad();await cdLoad();");
fs.writeFileSync(F,h);console.log('ok 🔍TR');
