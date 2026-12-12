// node kiem.cjs : kiểm sua.json theo KHUON.md (luật máy kiểm được: đủ từ, đủ trường, số mục = số loại từ, p đúng, từ có trong câu, độ dài).
const fs=require('fs'),C=JSON.parse(fs.readFileSync(__dirname+'/can-sua.json')),S=JSON.parse(fs.readFileSync(__dirname+'/sua.json'));const E=[];
const has=(w,ex)=>{const b=w.toLowerCase().replace(/e$/,'').replace(/y$/,'');return ex.toLowerCase().includes(b.length>3?b:w.toLowerCase())};
for(const x of C.dich){const t=(S.dich||{})[x.w];if(!t||t.length<4)E.push('thiếu dịch: '+x.w);else if(/[a-z]{4,} [a-z]{4,} [a-z]{4,}/.test(t)&&!/[à-ỹ]/i.test(t))E.push('dịch chưa ra tiếng Việt: '+x.w)}
for(const x of C.lt){const L=(S.lt||{})[x.w],P=x.pos.split(/\s*[\/,]\s*/);if(!Array.isArray(L)){E.push('thiếu lt: '+x.w);continue}
  if(L.length!==P.length)E.push(`số mục ${L.length} ≠ ${P.length} loại từ: ${x.w}`);
  L.forEach((e,i)=>{if(e.p!==P[i])E.push(`p "${e.p}" ≠ "${P[i]}": ${x.w}`);for(const k of['vi','ex','exVi'])if(!e[k])E.push(`thiếu ${k}: ${x.w} #${i}`);
    if(e.ex&&!has(x.w,e.ex))E.push(`câu không có từ: ${x.w} #${i}`);const n=(e.ex||'').split(/\s+/).length;if(n>16)E.push(`câu dài ${n} chữ: ${x.w} #${i}`)});
  if(!L.some(e=>e.ex===x.ex))E.push('không giữ câu ví dụ cũ: '+x.w)}
console.log(E.length?E.join('\n'):'0 lỗi',`\n(dịch ${Object.keys(S.dich||{}).length}/${C.dich.length} · lt ${Object.keys(S.lt||{}).length}/${C.lt.length})`);process.exit(E.length?1:0);
