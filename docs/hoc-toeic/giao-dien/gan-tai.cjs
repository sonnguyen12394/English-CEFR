// node gan-tai.cjs <trang> : ⚡TB màn tải lần đầu có % (người sáng lập 13/12/2026). Cần ⚡NH (gan-nhanh.cjs) gắn trước.
// Danh sách tệp + cỡ lấy từ thư mục của trang lúc gắn (tệp khớp NH_LUU). Chỉ hiện khi máy có IndexedDB mà chưa lưu tuvung.json.
const fs=require('fs'),p=require('path');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(!s.includes('/*⚡NH*/'))throw new Error('chưa gắn ⚡NH');if(s.includes('/*⚡TB*/')){console.log('đã gắn');process.exit(0)}
fs.writeFileSync(f+'.truoc-tb',s);const dir=p.dirname(f),RE=/^(tuvung|cach-dung|lotrinh|col|meo|vt|xep|xg|dekho|de\d+)\.json$/,dau=['tuvung.json','cach-dung.json','col.json','lotrinh.json'];
const ds=fs.readdirSync(dir).filter(x=>RE.test(x)).sort((a,b)=>((dau.indexOf(a)+1)||99)-((dau.indexOf(b)+1)||99)||a.localeCompare(b,'en',{numeric:true})).map(x=>[x,fs.statSync(p.join(dir,x)).size]);
const code=fs.readFileSync(p.join(__dirname,'tai-lan-dau.js'),'utf8').trim().replace('__DS__',JSON.stringify(ds));
const a='/*⚡NH*/setTimeout(';const n=s.split(a).length-1;if(n!==1)throw new Error('không thấy chỗ gắn '+n);s=s.replace(a,()=>code+'\n'+a);
fs.writeFileSync(f,s);console.log('đã gắn ⚡TB,',ds.length,'tệp,',(ds.reduce((a,x)=>a+x[1],0)/1e6).toFixed(1),'MB');
