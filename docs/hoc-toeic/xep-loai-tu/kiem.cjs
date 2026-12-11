// node kiem.cjs <tệp.json> [...] : kiểm khuôn câu Xếp loại từ (KHUON.md). In lỗi; 0 lỗi thì in "ĐẠT".
const fs=require('fs'),D=JSON.parse(fs.readFileSync(__dirname+'/dang.json','utf8')).map(x=>x.id);
const MA=new Set(['danh','dong','kk','tu','tinh','trang','gioi','lien','dai','hd','so','than']);
const lo=a=>a.map(x=>x[0].toLowerCase()).join(' ');const ms=s=>s.split(' ').sort().join(' ');
let loi=0,n=0;const thay=new Set();const L=(id,i,m)=>{loi++;console.log(id,'#'+i,m)};
for(const f of process.argv.slice(2)){const J=JSON.parse(fs.readFileSync(f,'utf8'));
for(const id in J){if(!D.includes(id))L(id,'-','id dạng không có trong dang.json');const A=J[id];if(!Array.isArray(A)){L(id,'-','không phải mảng');continue}
if(A.length<6)L(id,'-','ít hơn 6 câu: '+A.length);
A.forEach((x,i)=>{n++;if(!Array.isArray(x.t)||x.t.length<4||x.t.length>9)L(id,i,'số chữ ngoài 4–9');
(x.t||[]).forEach(w=>{if(!Array.isArray(w)||typeof w[0]!=='string'||!w[0].trim()||/\s/.test(w[0]))L(id,i,'chữ hỏng: '+JSON.stringify(w));else if(!MA.has(w[1]))L(id,i,'mã lạ: '+JSON.stringify(w));if(/[.?!]$/.test(w[0])&&!/^(Mr|Ms|Mrs|Dr|St)\.$/.test(w[0]))L(id,i,'dấu cuối dính chữ: '+w[0])});
if(!['.','?','!'].includes(x.e))L(id,i,'e lạ');if(!Array.isArray(x.tg)||!x.tg.length||x.tg.some(k=>k<0||k>=x.t.length))L(id,i,'tg sai');
if(!x.vi||!/[àáảãạăâđèéêìíòóôơùúưỳý]/i.test(x.vi))L(id,i,'vi thiếu / không dấu');
const s=lo(x.t);if(thay.has(s))L(id,i,'trùng câu');thay.add(s);
if(!Array.isArray(x.alt))L(id,i,'alt không phải mảng');else x.alt.forEach(a=>{if(a!==a.toLowerCase()||/[.?!]$/.test(a)&&!/(mr|ms|mrs|dr)\.$/.test(a))L(id,i,'alt phải viết thường, không dấu cuối: '+a);if(ms(a)!==ms(s))L(id,i,'alt khác bộ chữ: '+a);if(a===s)L(id,i,'alt trùng câu gốc')});
})}}
console.log(loi?`${loi} lỗi / ${n} câu`:`ĐẠT · ${n} câu`);
