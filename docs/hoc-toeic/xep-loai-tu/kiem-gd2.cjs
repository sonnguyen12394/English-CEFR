// node kiem-gd2.cjs <cau-<đề>.json…> -- <nhãn.json…> : kiểm nhãn giai đoạn 2 theo KHUON-GD2.md. 0 lỗi thì in "ĐẠT".
const fs=require('fs'),a=process.argv.slice(2),k=a.indexOf('--'),C={},N={};
a.slice(0,k).forEach(f=>JSON.parse(fs.readFileSync(f,'utf8')).forEach(x=>C[x.id]=x));a.slice(k+1).forEach(f=>Object.assign(N,JSON.parse(fs.readFileSync(f,'utf8'))));
const MA=new Set(['danh','dong','kk','tu','tinh','trang','gioi','lien','dai','hd','so','than']),CU=new Set(['cd','cdg','cg','ct','nt']);
let loi=0,n=0;const L=(id,m)=>{loi++;console.log(id,'|',m)};
for(const id in N){const x=C[id],y=N[id];if(!x){L(id,'không có câu');continue}n++;const t=x.t,p=y.p||[],c=y.c||[];
if(p.length!==t.length){L(id,`p dài ${p.length} ≠ ${t.length} chữ`);continue}
p.forEach((m,i)=>{if(!MA.has(m))L(id,'mã lạ '+m+' ở '+t[i])});
let nx=0;for(const [s,e,l] of c){if(s!==nx)L(id,`cụm hở / chồng ở chữ ${nx} (${t[nx]})`);if(e<s||e>=t.length)L(id,'cụm ngoài câu');if(!CU.has(l))L(id,'nhãn cụm lạ '+l);nx=e+1;
const P=p.slice(s,e+1),w=t.slice(s,e+1).join(' ');
if(l==='cg'&&P[0]!=='gioi')L(id,`cg không mở bằng giới từ: [${w}]`);
if(l==='cd'&&!P.some(m=>['danh','dai','so'].includes(m)))L(id,`cd không có lõi danh / đại / số: [${w}]`);
if(l==='cdg'&&!P.some(m=>['dong','kk'].includes(m)))L(id,`cdg không có động từ: [${w}]`);
if(l==='cdg'&&P.some(m=>['danh','hd'].includes(m)))L(id,`cdg chứa danh / hạn định (tách cd ra): [${w}]`);
if(l==='ct'&&P.some(m=>!['tinh','trang'].includes(m)))L(id,`ct chứa chữ không phải tính / trạng: [${w}]`);
if(l==='nt'&&!['lien','dai','trang'].includes(P[0]))L(id,`nt không mở bằng liên / đại / trạng: [${w}]`);}
if(nx!==t.length)L(id,'cụm chưa phủ hết câu')}
console.log(loi?`${loi} lỗi / ${n} câu`:`ĐẠT · ${n} câu`);
