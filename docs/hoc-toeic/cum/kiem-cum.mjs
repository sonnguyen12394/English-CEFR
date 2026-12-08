// node kiem-cum.mjs <tệp.json> [--de thư-mục-so-luyen] : kiểm khuôn cụm từ. In lỗi; 0 lỗi = đạt.
import fs from 'fs';
const f=process.argv[2],d=JSON.parse(fs.readFileSync(f,'utf8')),K=['VN','AN','NN','RA','GT'],E=[],seen=new Map();
const di=process.argv.indexOf('--de'),grams=new Set();
if(di>0){const dir=process.argv[di+1];for(const x of fs.readdirSync(dir).filter(x=>/^de\d+\.json$/.test(x))){const t=JSON.stringify(JSON.parse(fs.readFileSync(dir+'/'+x,'utf8')).u).toLowerCase().replace(/[^a-z' ]+/g,' ').split(/\s+/);for(let i=0;i+7<t.length;i++)grams.add(t.slice(i,i+7).join(' '))}}
let n=0;const ids=new Set();
for(const g of d.G){if(ids.has(g.id))E.push('trùng id nhóm '+g.id);ids.add(g.id);if(!K.includes(g.k))E.push(g.id+': k sai '+g.k);if(!g.t)E.push(g.id+': thiếu t');
 if(g.C.length<6||g.C.length>14)E.push(g.id+': nhóm có '+g.C.length+' cụm (6–14)');
 for(const c of g.C){n++;const id=g.id+' · '+c.p;for(const k of ['p','vi','w','s','sVi'])if(!c[k])E.push(id+': thiếu '+k);if(!c.p)continue;
  const key=c.p.toLowerCase();if(seen.has(key))E.push(id+': trùng cụm với nhóm '+seen.get(key));seen.set(key,g.id);
  if((c.s.match(/___/g)||[]).length!==1)E.push(id+': s phải có đúng 1 chỗ ___');
  if(!new RegExp('\\b'+c.w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(c.p))E.push(id+': w không nằm trong p');
  if(!Array.isArray(c.o)||c.o.length!==3)E.push(id+': o phải 3 nhiễu');else{const a=[c.w,...c.o].map(x=>x.toLowerCase());if(new Set(a).size!==4)E.push(id+': nhiễu trùng nhau / trùng w')}
  const nw=c.s.split(/\s+/).length;if(nw<7||nw>24)E.push(id+': s dài '+nw+' từ (7–24)');
  if(c.s.toLowerCase().includes(c.p.toLowerCase()))E.push(id+': s lộ nguyên cụm');
  if(grams.size){const t=c.s.toLowerCase().replace(/[^a-z' ]+/g,' ').split(/\s+/).filter(Boolean);for(let i=0;i+7<=t.length;i++)if(grams.has(t.slice(i,i+7).join(' '))){E.push(id+': s chép ≥7 từ liền của đề');break}}
  if(!Array.isArray(c.de))E.push(id+': de phải là mảng');}}
const by={};d.G.forEach(g=>by[g.k]=(by[g.k]||0)+g.C.length);
console.log(f+': '+d.G.length+' nhóm · '+n+' cụm · '+JSON.stringify(by)+'\n'+(E.length?E.length+' lỗi:\n'+E.slice(0,60).join('\n'):'0 lỗi'));process.exit(E.length?1:0);
