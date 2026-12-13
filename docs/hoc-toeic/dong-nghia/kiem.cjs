// node kiem.cjs <ra-dn-N.json | ra-ht-N.json> … : kiểm khuôn dn / ht (KHUON.md). Đầu vào tương ứng vao-dn-N / vao-ht-N cùng thư mục.
const fs=require('fs'),path=require('path');const S=process.env.CMU||'/tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/cmu-tu.json';
let CMU=null;try{CMU=new Set(JSON.parse(fs.readFileSync(S)))}catch(e){}
const VN=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i,P=new Set(['noun','verb','adjective','adverb']);
const stems=w=>{w=w.toLowerCase();const a=[w];if(w.length>4){a.push(w.replace(/e$/,''),w.replace(/y$/,'i'))}return a};
let tong=0,loi=[],canh=[];
for(const f of process.argv.slice(2)){const loai=/ra-dn/.test(f)?'dn':'ht';const R=JSON.parse(fs.readFileSync(f));const V=JSON.parse(fs.readFileSync(f.replace(/ra-(dn|ht)-(\d+)[a-z]?\.json$/,'vao-$1-$2.json')));
 const ws=new Set(V.map(x=>x.w));for(const k in R)if(!ws.has(k))loi.push(k+': thừa');
 for(const x of V){if(!(x.w in R)){if(!/[a-z]\.json$/.test(f))loi.push(x.w+': thiếu');continue}tong++;const e=R[x.w],E=m=>loi.push(x.w+': '+m);
  if(loai==='dn'){if(e===null)continue;if(!e||!Array.isArray(e.s)||e.s.length<1||e.s.length>3)E('s 1–3');for(const k of ['g','d','vi'])if(!e||typeof e[k]!=='string'||!e[k].trim())E('thiếu '+k);if(!e)continue;
   const gw=String(e.g).split(/\s+/).length;if(gw<6||gw>18)E('g '+gw+' chữ');
   const lw=x.w.toLowerCase();if(!stems(lw).some(s=>e.g.toLowerCase().includes(s)))E('g không có từ');
   if(new RegExp('\\b'+lw.replace(/e$/,'').replace(/y$/,'')+'(e|es|s|ed|d|ing|ies|ied|y)?\\b','i').test(e.d))E('d còn chứa từ gốc');
   if(!VN.test(e.vi))E('vi không dấu');if((e.s||[]).some(s=>s.toLowerCase()===lw))E('s trùng từ gốc');for(const it of e.s||[]){{const n=String(it).split(/\s+/).length;if(n>4)E('s là câu mô tả: '+it);else if(n>3)canh.push(x.w+': s 4 chữ, xem có phải cụm cố định: '+it)}if(/\b(tongue|mailing cover|one of two)\b/i.test(it))E('s cấm: '+it)}}
  else{if(!Array.isArray(e))E('ht phải là mảng');else{if(e.length>5)E('ht > 5');for(const m of e){if(!Array.isArray(m)||m.length!==3){E('mục sai khuôn');continue}
   const [w,p,v]=m;if(w.toLowerCase()===x.w.toLowerCase())E('ghi lại chính từ');if(!P.has(p))E('loại lạ '+p);if(!VN.test(v)&&v.split(' ').length>1)canh.push(x.w+': nghĩa không dấu: '+v);if(v.split(/\s+/).length>8)E('nghĩa dài: '+v);
   if(CMU&&!/[ -]/.test(w)&&!CMU.has(w.toLowerCase()))canh.push(x.w+': "'+w+'" không có trong CMUdict (xem có thật không)')}}}}}
console.log(tong+' mục · '+loi.length+' lỗi · '+canh.length+' cảnh báo');loi.slice(0,60).forEach(l=>console.log(' - '+l));if(process.env.CANH)canh.forEach(l=>console.log(' ? '+l));process.exit(loi.length?1:0);
