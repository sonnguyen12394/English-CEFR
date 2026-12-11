// node kiem.cjs <thư mục có vao-N.json + ra-N*.json> [thư mục đề de*.json] : kiểm khuôn "cách dùng". In lỗi, số từ đạt.
const fs=require('fs'),D=process.argv[2],DE=process.argv[3];
const OK=(()=>{try{return JSON.parse(fs.readFileSync(__dirname+'/kiem-ok.json','utf8'))}catch(e){return {}}})();const VN=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const lo=n=>fs.readdirSync(D).filter(f=>new RegExp('^ra-'+n+'[a-z]?\\.json$').test(f)).reduce((o,f)=>{try{return Object.assign(o,JSON.parse(fs.readFileSync(D+'/'+f,'utf8')))}catch(e){console.log('JSON hỏng:',f,e.message);return o}},{});
const de=new Set();if(DE)for(const f of fs.readdirSync(DE).filter(f=>/^de\d+\.json$/.test(f))){const walk=v=>{if(typeof v==='string'){for(const s of v.split(/(?<=[.?!])\s+/))if(s.length>25)de.add(s.trim().toLowerCase())}else if(v&&typeof v==='object')Object.values(v).forEach(walk)};walk(JSON.parse(fs.readFileSync(DE+'/'+f,'utf8')))}
const stem=w=>{w=w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[ /]/)[0].replace(/[^a-z-]/g,'');return w.length>4?w.replace(/(e|y|ie)$/,'').slice(0,Math.max(3,w.length-2)):w};
let tong=0,dat=0;const loi=[];
for(const f of fs.readdirSync(D).filter(f=>/^vao-\d+\.json$/.test(f)).sort()){const n=f.match(/\d+/)[0],V=JSON.parse(fs.readFileSync(D+'/'+f,'utf8')),R=lo(n);
 for(const x of V){tong++;const e=R[x.w],L=[];if(!e){loi.push(`[${n}] ${x.w}: thiếu`);continue}
  if(!Array.isArray(e.m)||e.m.length<1||e.m.length>3)L.push('m 1–3');else for(const m of e.m){if(!Array.isArray(m)||m.length!==3||m.some(s=>typeof s!=='string'||!s.trim())){L.push('mẫu sai khuôn');continue}
   const s2=new Set();if(s2.has(m[0]))L.push('mẫu trùng');const wc=m[1].split(/\s+/).length;if(wc>18)L.push('câu dài '+wc+' từ');if(!OK[x.w]&&!m[1].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/'/g,'').includes(stem(x.w)))L.push('câu không có từ: '+m[1]);if(!VN.test(m[2])&&m[2].split(' ').length>2)L.push('dịch không dấu');if(de.has(m[1].trim().toLowerCase()))L.push('TRÙNG CÂU ĐỀ: '+m[1])}
  if(!Array.isArray(e.b)||e.b.length<1||e.b.length>2)L.push('b 1–2');else for(const b of e.b){if(typeof b!=='string'||b.length>240)L.push('lưu ý dài '+(b&&b.length));else if(!VN.test(b)&&b.split(/\s+/).length>8)L.push('lưu ý không dấu');else if(/\/[^/\s]*[àáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ][^/\s]*\//i.test(b))L.push('phiên âm kiểu Việt: '+b.slice(0,60))}
  const thua=Object.keys(e).filter(k=>!['m','b'].includes(k));if(thua.length)L.push('khóa thừa '+thua);
  if(L.length)loi.push(`[${n}] ${x.w}: ${L.join('; ')}`);else dat++}
 for(const k of Object.keys(R))if(!V.some(x=>x.w===k))loi.push(`[${n}] thừa từ ngoài lô: ${k}`)}
console.log(loi.slice(0,80).join('\n'));console.log(`đạt ${dat}/${tong}, lỗi ${loi.length}`);
