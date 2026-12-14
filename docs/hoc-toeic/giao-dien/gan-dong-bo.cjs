// node gan-dong-bo.cjs <trang> : ☁️DB lưu tiến độ Sổ luyện (gói S) lên Supabase (người sáng lập 14/12/2026).
// Trang gọi Supabase qua kết nối Supabase của chính người xem trên claude.ai (năng lực mcp, công cụ execute_sql): người có link mà không có
// kết nối thì không đọc / ghi được. Bảng public.soluyen_state bật RLS, không có luật cho anon / authenticated (khoá công khai của app không chạm được).
// Mở trang: đọc dòng 'toeic'; máy mới (chưa có tiến độ) hoặc bản mạng mới hơn (S._t) thì lấy về rồi tải lại trang. Mỗi lần save(): 4 giây sau đẩy lên
// (ẩn trang thì đẩy ngay); chỉ ghi đè khi bản trên mạng không mới hơn. Nút xoá tiến độ xoá cả dòng trên mạng.
const fs=require('fs'),p=require('path');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');if(s.includes('/*☁️DB*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-db',s);function one(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy đúng 1 chỗ ('+n+'): '+a.slice(0,80));s=s.replace(a,()=>b)}
one("let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}","const SL_MOI=(()=>{try{return !localStorage.getItem(KEY)}catch(e){return true}})();\nlet S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}");
one("const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};","const save=()=>{S._t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}slHen()};\n"+fs.readFileSync(p.join(__dirname,'dong-bo.js'),'utf8').trim());
one("try{localStorage.removeItem(KEY)}catch(e){}location.reload()","try{localStorage.removeItem(KEY)}catch(e){}SL_KEO=false;(SL_MCP?slSql(\"delete from public.soluyen_state where id='\"+SL_ID+\"' returning 1\").catch(()=>{}):Promise.resolve()).then(()=>location.reload())");
fs.writeFileSync(f,s);console.log('đã gắn ☁️DB');
