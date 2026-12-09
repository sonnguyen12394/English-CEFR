const fs=require('fs');for(const F of process.argv.slice(2)){let h=fs.readFileSync(F,'utf8');const rep=(a,b)=>{if(!h.includes(a))throw new Error(F+' không thấy: '+a.slice(0,50));h=h.replace(a,b)};
rep("c.g=g.id;CML[c.p]=c","c.g=g.id;c.k=g.k;CML[c.p]=c");
rep("GT:'Cụm có giới từ'};","GT:'Cụm có giới từ'},CMW={VN:'động từ',AN:'tính từ',NN:'danh từ',RA:'trạng từ',GT:'giới từ'},cmLoai=c=>`<small class=\"note\" style=\"display:block;font-weight:400;margin-top:2px\">${esc(CMK[c.k].toLowerCase())}</small>`;");
// bước 1: nhãn dưới mỗi cụm
rep("style=\"justify-content:center;text-align:center;font-weight:700;font-size:18px;padding:10px 6px\">${esc(c.p)}</button>","style=\"flex-direction:column;justify-content:center;text-align:center;font-weight:700;font-size:18px;padding:8px 6px\">${esc(c.p)}${cmLoai(c)}</button>");
// bước 2 + Ôn: nói rõ chọn loại từ nào
rep("head:`🔗 Bước 2/2 · chọn từ đi kèm · ${j+1}/${pick.length}`","head:`🔗 Bước 2/2 · chọn ${CMW[c.k]} đi kèm · ${j+1}/${pick.length}`");
rep("${o.hint?`<p class=\"note\">Cụm cần dùng nghĩa là: <b>${esc(c.vi)}</b></p>`:''}","<p class=\"note\">Cụm <b>${esc(CMK[c.k].toLowerCase())}</b> · chọn <b>${CMW[c.k]}</b> điền chỗ trống${o.hint?` · nghĩa: <b>${esc(c.vi)}</b>`:''}</p>");
// phản hồi + danh sách xem lại
rep("<b>${esc(c.p)}</b> = ${esc(c.vi)}</p><p>${cmFill(c)}</p>","<b>${esc(c.p)}</b> (${esc(CMK[c.k].toLowerCase())}) = ${esc(c.vi)}</p><p>${cmFill(c)}</p>");
fs.writeFileSync(F,h);console.log('ok',F)}
