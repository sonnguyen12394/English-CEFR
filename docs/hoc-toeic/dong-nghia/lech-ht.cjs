// node lech-ht.cjs : liệt kê chỗ họ từ lệch nhau giữa các từ (A ghi B, B có trong kho mà không ghi A / B rỗng).
const fs=require('fs');const H=Object.create(null);for(const f of fs.readdirSync(__dirname).filter(x=>/^ra-ht-\d+\.json$/.test(x)).sort((a,b)=>parseInt(a.match(/\d+/))-parseInt(b.match(/\d+/))))Object.assign(H,JSON.parse(fs.readFileSync(__dirname+'/'+f)));
const out=[];for(const a in H)for(const [b] of H[a]||[])if(Array.isArray(H[b])&&!(H[b]||[]).some(x=>x[0]===a))out.push([a,b,(H[b]||[]).length?'B có họ khác':'B rỗng']);
fs.writeFileSync(__dirname+'/lech-ht.json',JSON.stringify(out));console.log(out.length,'cặp lệch;',out.filter(x=>x[2]=='B rỗng').length,'B rỗng');console.log(out.slice(0,15).map(x=>x.join(' → ')).join('\n'));
