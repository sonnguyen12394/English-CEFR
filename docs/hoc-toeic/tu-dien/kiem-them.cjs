// Kiểm khuôn mục từ thêm (KHUON-THEM.md). node kiem-them.cjs them-1.json [them-2.json …]
const fs=require('fs'),path=require('path');const C=JSON.parse(fs.readFileSync(path.join(__dirname,'them-chon.json')));const ok=new Set([...C.tsl,...C.ngsl]);
const P=new Set(['noun','verb','adjective','adverb','preposition','conjunction','pronoun','determiner','phrase']);
let loi=[],n=0;const seen=new Set();
for(const f of process.argv.slice(2)){for(const x of JSON.parse(fs.readFileSync(f))){n++;const e=m=>loi.push(x.w+': '+m);
 if(!ok.has(x.w))e('không có trong them-chon');if(seen.has(x.w))e('trùng');seen.add(x.w);
 for(const k of ['w','pos','ipa','vi','ex','exVi','form'])if(!x[k]||typeof x[k]!=='string')e('thiếu '+k);
 const ps=String(x.pos||'').split(' / ');ps.forEach(p=>{if(!P.has(p))e('pos lạ '+p)});
 if(!/^\/[^/]+\/( \([a-z]+\), \/[^/]+\/ \([a-z]+\))?$/.test(x.ipa||''))e('ipa sai dạng');
 if(x.ex&&x.form&&!x.ex.includes(x.form))e('form không có trong ex');
 const nw=String(x.ex||'').split(/\s+/).length;if(nw<6||nw>17)e('ex '+nw+' chữ');
 if(/[a-z]{4,} [a-z]{4,} [a-z]{4,}/i.test(x.exVi||'')&&!/[ăâđêôơưáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵ]/i.test(x.exVi||''))e('exVi chưa dịch');
 if(ps.length>1){if(!Array.isArray(x.lt)||x.lt.length!==ps.length)e('lt phải có '+ps.length+' mục');else{x.lt.forEach((l,i)=>{if(l.p!==ps[i])e('lt['+i+'].p '+l.p+' ≠ '+ps[i]);for(const k of ['vi','ex','exVi'])if(!l[k])e('lt['+i+'] thiếu '+k)});if(x.lt[0].ex!==x.ex)e('lt[0].ex phải = ex')}}
 else if(x.lt)e('một loại từ thì không có lt');
}}
console.log(n+' mục · '+loi.length+' lỗi');loi.forEach(l=>console.log(' - '+l));process.exit(loi.length?1:0);
