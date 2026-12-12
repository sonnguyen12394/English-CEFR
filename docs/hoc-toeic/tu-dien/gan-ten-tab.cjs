// node gan-ten-tab.cjs <so-luyen-toeic.html> : tên nút khớp chức năng (người sáng lập 12/12/2026: "nhấn vào thấy ra khác nội dung chức năng").
// Trước: "📖 Từ điển" mở khu HỌC từ, "🔍 Tra cứu" mới là từ điển. Sau: "🧠 Học từ" và "📖 Từ điển". Lọc theo đề: 18 nút → 1 ô chọn. Dấu 🏷TT. Gắn cuối chuỗi.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🏷TT*/')){console.log('đã gắn sẵn');process.exit(0)}
const all=(a,b,n)=>{const k=h.split(a).length-1;if(n!=null&&k!==n)throw new Error('thấy '+k+'/'+n+': '+a.slice(0,60));h=h.split(a).join(b)};
all("['td','📖 Từ điển'],['tra','🔍 Tra cứu']","['td','🧠 Học từ'],['tra','📖 Từ điển']",1);
all("📖 HỌC TỪ ĐIỂN · từ và luật dùng cho mọi đề","🧠 HỌC TỪ · từ, cụm từ, ngữ pháp, cách dùng",4);
all("🔍 TRA CỨU · dò từ vựng và ngữ pháp","📖 TỪ ĐIỂN · tra từ và ngữ pháp",1);
all(">‹ Từ điển</button>",">‹ Học từ</button>",2);
all("const chips=`<div class=\"row\" style=\"gap:6px;flex-wrap:wrap;margin:6px 0\">${[0,...DJ].map(k=>`<button class=\"btn ${TD.de===k?'':'ghost'}\" style=\"min-height:44px;padding:6px 12px\" data-tdde=\"${k}\">${k?'Đề '+k:'Tất cả'}</button>`).join('')}</div>`;",
"/*🏷TT*/const chips=`<label class=\"td-loc\"><span>Lọc theo đề</span><select id=\"tdde\">${[0,...DJ].map(k=>`<option value=\"${k}\"${TD.de===k?' selected':''}>${k?'Từ của Đề '+k:'Tất cả từ'}</option>`).join('')}</select></label>`;",1);
all("A.querySelectorAll('[data-tdde]').forEach(b=>b.onclick=()=>{TD.de=+b.dataset.tdde;TD.n=40;TD.open=null;tdTra()});",
"{const sl=document.getElementById('tdde');if(sl)sl.onchange=()=>{TD.de=+sl.value;TD.n=40;TD.open=null;tdTra()}}",1);
all("</style>",".td-loc{display:flex;align-items:center;gap:10px;margin:8px 0;font-weight:600}.td-loc select{flex:1;min-height:44px;padding:6px 10px;border:2px solid var(--edge);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;font-size:17px}\n</style>",1);
fs.writeFileSync(F,h);console.log('ok 🏷TT');
