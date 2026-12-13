// 📄NG: ghi nguồn TSL / NGSL (CC BY-SA 4.0) cuối màn 📖 Từ điển (TIEU-CHI-DU-TU.md D5). Chạy sau gan-xep-tu.cjs.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(s.includes('/*📄NG*/')){console.log('đã có 📄NG');process.exit(0)}
const a="shell(`<div class=\"card\"><p class=\"mode\">📖 TỪ ĐIỂN · tra từ và ngữ pháp</p>${seg}${body}</div>`);";
if(s.split(a).length!==2)throw new Error('không thấy chỗ chèn');
s=s.replace(a,"/*📄NG*/shell(`<div class=\"card\"><p class=\"mode\">📖 TỪ ĐIỂN · tra từ và ngữ pháp</p>${seg}${body}${TD.m==='tv'?'<p class=\"note\">Đối chiếu đủ từ theo TOEIC Service List 1.2 và New General Service List 1.2 (Browne &amp; Culligan, giấy phép CC BY-SA 4.0).</p>':''}</div>`);");
fs.writeFileSync(f,s);console.log('ok 📄NG');
