import fs from 'node:fs';
const V='so-luyen/v2/';const T=JSON.parse(fs.readFileSync(V+'tuvung.json'));
const LT=fs.existsSync('deNN/ltNN.json')?JSON.parse(fs.readFileSync('deNN/ltNN.json')):{};
let add=0,upd=0,bad=[];
for(const l of fs.readFileSync('deNN/dataNN.txt','utf8').trim().split('\n')){
 const p=l.split('|');if(p.length!==9){bad.push(l.slice(0,40));continue}
 const [w,toks,pos,ipa,vi,lv,ex,exVi,form]=p;
 const ex0=T.W.find(x=>x.w===w);
 if(ex0){(ex0.de=ex0.de||[]);if(!ex0.de.includes(NN))ex0.de.push(NN);upd++;continue}
 if(!ex.includes(form))bad.push(w+' form');
 const e={w,b:7,f:1,lv,pos,ipa,vi,ex,exVi,cz:ex.replace(form,'___'),de:[NN]};
 if(LT[w])e.lt=LT[w].map(([p,v,x,xv])=>({p,vi:v,ex:x,exVi:xv}));
 else if(pos.includes(' / '))bad.push('THIẾU lt '+w);
 T.W.push(e);add++;
}
T.B[7]='Từ bổ sung theo Đề 17–NN';
if(bad.length)console.log('LỖI',bad);
fs.writeFileSync(V+'tuvung.json',JSON.stringify(T));console.log('thêm',add,'cập nhật',upd,'tổng',T.W.length);
