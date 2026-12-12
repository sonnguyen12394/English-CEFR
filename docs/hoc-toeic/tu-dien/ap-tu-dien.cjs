// node ap-tu-dien.cjs <v2> : ghép phiên âm Mỹ (ipa-my.json → x.us) và nghĩa theo nhãn (ng-mau.json + ng-*.json → x.ng) vào tuvung.json.
const fs=require('fs'),V=process.argv[2],f=V+'/tuvung.json',T=JSON.parse(fs.readFileSync(f,'utf8')),M=new Map(T.W.map(x=>[x.w,x]));
const us=require('./ipa-my.json');let a=0,b=0;for(const x of T.W){if(us[x.w]&&!(x.ipa||'').includes('(')){x.us=us[x.w];a++}else delete x.us}
for(const g of fs.readdirSync(__dirname).filter(n=>/^ng-.*\.json$/.test(n)))for(const e of JSON.parse(fs.readFileSync(__dirname+'/'+g,'utf8'))){const x=M.get(e.w);if(x&&e.ng){x.ng=e.ng;b++}}
fs.writeFileSync(f,JSON.stringify(T));console.log('us',a,'· ng',b)
