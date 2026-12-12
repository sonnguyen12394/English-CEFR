// node ap.cjs <so-luyen/v2> : áp sua.json vào tuvung.json (exVi cho câu chưa dịch, lt cho từ nhiều loại từ). Chạy lại an toàn.
const fs=require('fs'),V=process.argv[2]+'/',F=V+'tuvung.json',T=JSON.parse(fs.readFileSync(F)),S=JSON.parse(fs.readFileSync(__dirname+'/sua.json'));let a=0,b=0;
for(const x of T.W){if(S.dich&&S.dich[x.w]&&!x.exVi){x.exVi=S.dich[x.w];a++}if(S.lt&&S.lt[x.w]){x.lt=S.lt[x.w];b++}}
fs.writeFileSync(F,JSON.stringify(T));console.log('exVi +'+a,'· lt +'+b);
