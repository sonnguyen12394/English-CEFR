// 🔁DN: hiện đồng nghĩa TOEIC (x.dn) và họ từ (x.ht) trong khối "Xem thêm" (cdHtml) — dùng ở thẻ học và mục Từ điển.
// node gan-dn-ht.cjs <trang>. Chạy sau gan-cach-dung / gan-tra.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(s.includes('/*🔁DN*/')){console.log('đã có 🔁DN');process.exit(0)}
const one=(a,b)=>{const c=s.split(a).length-1;if(c!==1)throw new Error('cần 1 lần, thấy '+c+': '+a.slice(0,70));s=s.replace(a,()=>b)};
one("if(!e&&!fam.length&&!cum.length)return '';",
"/*🔁DN*/const X=(typeof TVL!=='undefined'&&TVL&&TVL[it.w])||it,ht=Array.isArray(X.ht)?X.ht:null,dn=X.dn&&X.dn.s?X.dn:null;if(!e&&!fam.length&&!cum.length&&!(ht&&ht.length)&&!dn)return '';");
one("<summary>Xem thêm cách dùng</summary>",
"<summary>${dn||(ht&&ht.length)?'Xem thêm: cách dùng, đồng nghĩa, họ từ':'Xem thêm cách dùng'}</summary>${dn?`<p class=\"pm-h\">Đồng nghĩa TOEIC</p><p class=\"dn-s\">${dn.s.map(esc).join(' · ')}</p><div class=\"dn-p\"><p><small>Bài nói / bài đọc</small><br><i>${cdBold(dn.g,it.w)}</i></p><p><small>Đáp án nói lại</small><br><i>${dnBold(dn.d,dn.s)}</i></p><p class=\"note\">${esc(dn.vi)}</p></div>`:''}");
one("${fam.length?`<p class=\"pm-h\">Cùng gốc</p>",
"${ht&&ht.length?`<p class=\"pm-h\">Họ từ · Part 5 hay hỏi</p><ul class=\"ht-l\">${ht.map(h=>`<li><b>${esc(h[0])}</b> <span class=\"note\">${esc((POSV(h[1])||h[1]).split(' · ')[0])}</span> · ${esc(h[2])}</li>`).join('')}</ul>`:''}${!(ht&&ht.length)&&fam.length?`<p class=\"pm-h\">Cùng gốc</p>");
one("function cdHtml(it){","function dnBold(d,s){let o=esc(d);for(const w of (s||[]).slice().sort((a,b)=>b.length-a.length)){const e=esc(w).replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&');o=o.replace(new RegExp('\\\\b('+e+')','i'),'<b>$1</b>')}return o}\nfunction cdHtml(it){");
one("</style>","/*🔁DN*/.dn-s{font-weight:700;color:var(--ok)}.dn-p{border-left:3px solid var(--ok);padding:2px 0 2px 10px;margin:6px 0}.dn-p p{margin:4px 0}.dn-p small{color:var(--mut);font-weight:600}.ht-l{margin:4px 0;padding-left:18px}.ht-l li{margin:4px 0}\n</style>");
fs.writeFileSync(f,s);console.log('ok 🔁DN');
