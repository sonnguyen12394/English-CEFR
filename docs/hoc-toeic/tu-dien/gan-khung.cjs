// node gan-khung.cjs <trang> : 🧱KT khung chuẩn mục từ điển (người sáng lập 13/12/2026: "mục nào không có thì để không có").
// 1) "Xem thêm: …" chỉ kể đúng các phần từ đó có; 2) thứ tự cố định: Mẫu câu → Lưu ý → Đồng nghĩa TOEIC → Họ từ / Cùng gốc → Cụm hay gặp;
// 3) bỏ "Cùng gốc có trong từ điển" trong "Xem thêm về <loại từ>" (trùng với Họ từ); 4) không có IPA Mỹ thì không in chỗ trống.
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');if(s.includes('/*🧱KT*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-kt',s);
function one(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy đúng 1 chỗ ('+n+'): '+a.slice(0,80));s=s.replace(a,()=>b)}
const i=s.indexOf('function cdHtml(it)'),j=s.indexOf('</details>`}',i)+'</details>`}'.length;if(i<0||j<i)throw new Error('không thấy cdHtml');
const cu=s.slice(i,j);
const ve=x=>cu.match(x)[0];
const dnB=ve(/\$\{dn\?`<p class="pm-h">Đồng nghĩa TOEIC<\/p>[\s\S]*?<\/div>`:''\}/),mB=ve(/\$\{e&&e\.m&&e\.m\.length\?[\s\S]*?:''\}/),bB=ve(/\$\{e&&e\.b&&e\.b\.length\?[\s\S]*?:''\}/),
 hB=ve(/\$\{ht&&ht\.length\?`<p class="pm-h">Họ từ[\s\S]*?:''\}\$\{!\(ht&&ht\.length\)&&fam\.length\?[\s\S]*?:''\}/),cB=ve(/\$\{cum\.length\?[\s\S]*?:''\}/);
const nhB='${nh.length?`<p class="pm-h">Dễ nhầm · Part 2, 5 hay gài</p><ul class="ht-l">${nh.map(n=>`<li><b>${esc(n[0])}</b> <span class="note">(${esc(({"âm":"nghe giống","chữ":"viết giống","nghĩa":"gần nghĩa","ngữ pháp":"khác cách dùng"})[n[1]]||n[1])})</span> · ${esc(n[2])}</li>`).join(\'\')}</ul>`:\'\'}';
const dau=cu.slice(0,cu.indexOf('return `'));
// dựng lại thân bằng cách ghép các khối gốc theo thứ tự mới (giữ nguyên mã từng khối)
const than='return `<details class="pmore cdung"${cdOpen?\' open\':\'\'}><summary>Xem thêm: ${ten.join(\', \')}</summary>'+dnB+'\n'+hB+'\n'+nhB+'\n'+cB+'\n'+mB+'\n'+bB+'</details>`}';
const moi2=dau+'/*🧱KT*/const cdM=!!(e&&e.m&&e.m.length),cdB=!!(e&&e.b&&e.b.length),hasH=!!(ht&&ht.length)||fam.length>0;\n const nh=Array.isArray(X.nh)?X.nh:[];const ten=[dn?\'đồng nghĩa\':\'\',hasH?\'họ từ\':\'\',nh.length?\'dễ nhầm\':\'\',cum.length?\'cụm từ\':\'\',cdM?\'mẫu câu\':\'\',cdB?\'lưu ý\':\'\'].filter(Boolean);if(!ten.length)return \'\';\n '+than;
s=s.slice(0,i)+moi2+s.slice(j);
// 5) Từ điển: "Xem thêm về loại từ" (vị trí, bẫy Part 5) xuống sau phần Xem thêm
one("${posL(x.pos).map(p=>posMore(x,p)).join('')}${cdHtml(x)}","${cdHtml(x)}${posL(x.pos).map(p=>posMore(x,p)).join('')}");
// 3) bỏ Cùng gốc trong posMore
one("${fam.length?`<p class=\"pm-h\">Cùng gốc có trong từ điển</p>","${false&&fam.length?`<p class=\"pm-h\">Cùng gốc có trong từ điển</p>");
// 4) IPA Mỹ trống
one("<small>US</small> ${esc(x.us||'')} ","<small>US</small> ${x.us?esc(x.us)+' ':''}");
one("<small>UK</small> ${esc(x.ipa||'')} ","<small>UK</small> ${x.ipa?esc(x.ipa)+' ':''}");
fs.writeFileSync(f,s);console.log('đã gắn 🧱KT');
