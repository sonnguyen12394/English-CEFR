import fs from 'node:fs';const R='/home/user/English-CEFR/';
const A={};for(const f of ['a1','a2','b']){const d=JSON.parse(fs.readFileSync(R+f+'.json'));d.units.forEach(u=>(u.words||[]).forEach(w=>{if(!A[w.w])A[w.w]={...w,lv:u.lv,f}}))}
const T=JSON.parse(fs.readFileSync('so-luyen/v2/tuvung.json'));
const ps=p=>new Set(String(p||'').split('/').map(x=>x.trim()).filter(Boolean));
const vtok=s=>new Set(String(s||'').toLowerCase().normalize('NFC').split(/[^\p{L}]+/u).filter(x=>x.length>1));
const LVM={pre:'A1',a1:'A1',a2:'A2',a2p:'A2+',b1:'B1',b1p:'B1+',b2:'B2',b2p:'B2+',c1:'C1',c2:'C2'};const lvN=l=>LVM[l]||l;
const out={lv:[],ipa:[],pos:[],vi:[]};let both=0;
for(const e of T.W){const a=A[e.w];if(!a)continue;both++;const moi=e.b===7;
 if(lvN(a.lv)!==lvN(e.lv))out.lv.push([e.w,e.b,e.lv,a.lv]);
 if(a.ipa&&e.ipa&&a.ipa.replace(/[ˌ.]/g,'')!==e.ipa.replace(/[ˌ.]/g,''))out.ipa.push([e.w,e.b,e.ipa,a.ipa]);
 const p1=ps(e.pos),p2=ps(a.pos);if([...p2].some(x=>!p1.has(x)))out.pos.push([e.w,e.b,e.pos,a.pos]);
 const v1=vtok(e.vi),v2=vtok(a.vi);if(![...v1].some(x=>v2.has(x)))out.vi.push([e.w,e.b,e.vi,a.vi]);}
console.log('app',Object.keys(A).length,'artifact',T.W.length,'chung',both);for(const k in out)console.log(k,out[k].length,'| b7:',out[k].filter(x=>x[1]===7).length);
fs.writeFileSync('tudien/so-app.json',JSON.stringify(out,null,0));
