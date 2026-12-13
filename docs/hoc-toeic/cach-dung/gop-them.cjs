// node gop-them.cjs : gộp them/ra-*.json (từ mới v122) vào cach-dung.json; không ghi đè từ đã có.
const fs=require('fs'),p=require('path');const C=JSON.parse(fs.readFileSync(p.join(__dirname,'cach-dung.json')));
let n=0,trung=0;for(const f of fs.readdirSync(p.join(__dirname,'them')).filter(f=>/^ra-.*\.json$/.test(f))){const R=JSON.parse(fs.readFileSync(p.join(__dirname,'them',f)));for(const w in R){if(C[w]){trung++;continue}C[w]=R[w];n++}}
fs.writeFileSync(p.join(__dirname,'cach-dung.json'),JSON.stringify(C));console.log('thêm',n,'trùng bỏ qua',trung,'tổng',Object.keys(C).length);
