// 🇬🇧GA: giọng Anh cho từ (vb*.json, lam-giong-anh.py). Mục Từ điển có 🔊 riêng UK / US; ⚙️ chọn giọng đọc từ Mỹ / Anh / Xen kẽ (S.gi).
// node gan-giong-anh.cjs <trang>. Chạy sau gan-giong (🔊VA), gan-tu-dien (📕TD).
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
if(s.includes('/*🇬🇧GA*/')){console.log('đã có 🇬🇧GA');process.exit(0)}
const one=(a,b)=>{const c=s.split(a).length-1;if(c!==1)throw new Error('cần 1 lần, thấy '+c+': '+a.slice(0,70));s=s.replace(a,()=>b)};
one("VAP.i=getJ('va.json').then(j=>VAI=j)","VAP.i=getJ('va.json').then(j=>getJ('vb.json').then(b=>{for(const k in b)j[k]='b'+b[k];return j},()=>j)).then(j=>VAI=j)");
one("VAG[n]=getJ('va'+n+'.json')","VAG[n]=getJ((String(n)[0]==='b'?'vb'+String(n).slice(1):'va'+n)+'.json')");
one("tvSay=w=>{hush();if(!vaPlay(w))tts(w,'A')};","tvSay=w=>{hush();const k=giW(w);if(!vaPlay(k)&&!(k!==w&&vaPlay(w)))tts(w,'A')};");
one("function tvSayQuiet(w){if(vaPlay(w))return;","function tvSayQuiet(w){const k=giW(w);if(vaPlay(k)||(k!==w&&vaPlay(w)))return;");
one("const ks=T.map(clipKey).filter(k=>I[k]!=null)","const ks=T.flatMap(t=>S.gi&&S.gi!=='us'?[clipKey(t),clipKey('uk:'+t)]:[clipKey(t)]).filter(k=>I[k]!=null)");
one("/*🔊VA*/","/*🔊VA*//*🇬🇧GA*/function giW(w){const m=(typeof S!=='undefined'&&S.gi)||'us';return m==='uk'||(m==='xen'&&Math.random()<.5)?'uk:'+w:w}\n");
one("function tdAm(x){const b=`<button class=\"btn ghost td-sp\" data-tds=\"${esc(x.w)}\" aria-label=\"Nghe ${esc(x.w)}\">🔊</button>`;\n if(!x.ipa)return `<p>${b}</p>`;return `<p class=\"td-am\"><span><small>UK</small> ${esc(x.ipa)}</span>${x.us?`<span><small>US</small> ${esc(x.us)}</span>`:''}${b}</p>`}",
"function tdAm(x){const g=(k,t)=>`<button class=\"btn ghost td-sp\" data-tdg=\"${esc(k)}\" aria-label=\"Nghe giọng ${t}: ${esc(x.w)}\">🔊</button>`;return `<p class=\"td-am\"><span><small>UK</small> ${esc(x.ipa||'')} ${g('uk:'+x.w,'Anh')}</span><span><small>US</small> ${esc(x.us||'')} ${g(x.w,'Mỹ')}</span></p>`}");
one("A.querySelectorAll('[data-tds]').forEach(b=>b.onclick=()=>tvSay(b.dataset.tds));","A.querySelectorAll('[data-tds]').forEach(b=>b.onclick=()=>tvSay(b.dataset.tds));A.querySelectorAll('[data-tdg]').forEach(b=>b.onclick=()=>{const k=b.dataset.tdg;hush();if(!vaPlay(k)){const u=new SpeechSynthesisUtterance(k.replace(/^uk:/,''));u.lang=k.startsWith('uk:')?'en-GB':'en-US';u.rate=.95;try{speechSynthesis.cancel();tvSpeak(u)}catch(e){}}});");
one("${sl('tv','Giọng đọc',100,'▶ Thử')}","${sl('tv','Giọng đọc',100,'▶ Thử')}<p class=\"cdlb\">Giọng đọc từ</p><div class=\"cdz gi-z\" role=\"radiogroup\" aria-label=\"Giọng đọc từ\">${[['us','🇺🇸 Mỹ'],['uk','🇬🇧 Anh'],['xen','Xen kẽ']].map(([v,n])=>`<button type=\"button\" role=\"radio\" aria-checked=\"${(S.gi||'us')===v}\" data-gi=\"${v}\"><small>${n}</small></button>`).join('')}</div><p class=\"note\">TOEIC có cả giọng Mỹ, Anh, Úc, Canada. Xen kẽ giúp tai quen cả hai.</p>");
one("P.querySelectorAll('[data-thu]')","P.querySelectorAll('[data-gi]').forEach(b=>b.onclick=()=>{S.gi=b.dataset.gi;save();P.querySelectorAll('[data-gi]').forEach(x=>x.setAttribute('aria-checked',String(x===b)));tvSay('schedule')});P.querySelectorAll('[data-thu]')");
fs.writeFileSync(f,s);console.log('ok 🇬🇧GA');
