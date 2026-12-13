// node kiem.cjs ra-100.json : kiểm khuôn nh / dn / ex của đợt bổ sung.
const fs=require('fs');const R=JSON.parse(fs.readFileSync(process.argv[2]||'ra-100.json'));const V=JSON.parse(fs.readFileSync(__dirname+'/vao-100.json'));const K=['âm','chữ','nghĩa','ngữ pháp'];
let loi=[],canh=[];const vd=/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;
for(const v of V){const r=R[v.w];if(!r){loi.push(v.w+': thiếu');continue}
 if(!Array.isArray(r.nh))loi.push(v.w+': nh không phải mảng');else{if(r.nh.length>3)loi.push(v.w+': nh > 3');for(const n of r.nh){if(!Array.isArray(n)||n.length!==3)loi.push(v.w+': nh sai dạng');else{if(!K.includes(n[1]))loi.push(v.w+': kiểu lạ '+n[1]);if(!vd.test(n[2]))loi.push(v.w+': phân biệt không dấu');if(n[2].split(/\s+/).length>30)canh.push(v.w+': phân biệt dài');if(n[0].toLowerCase()===v.w.toLowerCase())loi.push(v.w+': nhầm với chính nó')}}}
 if(r.dn){const d=r.dn;if(!Array.isArray(d.s)||!d.s.length||d.s.length>3||!d.g||!d.d||!d.vi)loi.push(v.w+': dn sai dạng');else if(new RegExp('\\b'+v.w+'\\b','i').test(d.d))loi.push(v.w+': d chứa từ gốc')}
 const ex=r.ex||v.ex,g=(r.dn||v.dn||{}).g;if(r.ex&&(!r.exVi||!new RegExp('\\b'+v.w.slice(0,Math.max(3,v.w.length-2)),'i').test(r.ex)))loi.push(v.w+': ex mới thiếu dịch / thiếu từ');if(g&&ex&&ex.trim()===g.trim())loi.push(v.w+': ví dụ trùng câu dn');}
console.log(V.length+' từ · '+loi.length+' lỗi · '+canh.length+' cảnh báo');loi.forEach(x=>console.log(' - '+x));if(process.env.CANH)canh.forEach(x=>console.log(' ~ '+x));process.exitCode=loi.length?1:0;
