// node gan-giong.cjs <so-luyen-toeic.html> : 🔊 Giọng đọc sẵn kiểu Duolingo (v110, người sáng lập 12/12/2026: "Vậy duolingo thiết kế ra sao" → "Ok làm đi").
// Duolingo: giọng tạo sẵn thành tệp (Amazon Polly, giọng riêng), lưu sẵn, phát như âm thanh thường — không dùng giọng máy của điện thoại.
// Ở đây: từ / cụm có tệp mp3 tạo sẵn (lam-giong.py, Kokoro af_heart) gói trong va0.json… (base64), chỉ mục va.json (khoá clipKey → số gói).
// Phát bằng Web Audio, CHUNG bộ âm với ting + nhạc → không giành kênh âm thanh iPhone (nguyên nhân giọng kẹt / bỏ câu, nhật ký 🩺 v106–v108).
// Chưa có tệp (gói đang tải, chữ lạ) → giọng máy như cũ (tvSpeak). Gắn SAU gan-kiem-am.cjs (hoặc sau gan-cai-dat.cjs khi đã bỏ khung 🩺). Dấu 🔊VA.
const fs=require('fs'),F=process.argv[2];let h=fs.readFileSync(F,'utf8');
if(h.includes('/*🔊VA*/')){console.log('đã gắn sẵn');process.exit(0)}
if(!h.includes('/*⚙️CD*/'))throw new Error('chưa gắn gan-cai-dat');
const rep=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error((n?'trùng ':'không thấy: ')+a.slice(0,70));h=h.replace(a,()=>b)};
rep("function tvSayQuiet(w){","function tvSayQuiet(w){if(vaPlay(w))return;");
rep("const tvSay=w=>{hush();tts(w,'A')};","const tvSay=w=>{hush();if(!vaPlay(w))tts(w,'A')};");
rep("function hush(){TOK++;","function hush(){TOK++;vaStop();");
rep("function themView(){",`/*🔊VA*/let VAI=null,VAS=null,VAW=0;const VAR={},VAB={},VAP={},VAG={};
const vaLog=t=>{try{if(typeof kaL==='function')kaL(t)}catch(e){}};
function vaIdx(){if(VAI)return Promise.resolve(VAI);return VAP.i||(VAP.i=getJ('va.json').then(j=>VAI=j).catch(()=>{VAP.i=null;return null}))}
function vaGoi(n){return VAG[n]||(VAG[n]=getJ('va'+n+'.json').then(j=>{Object.assign(VAR,j);return j}).catch(()=>{VAG[n]=null;return null}))}
function vaDec(k){if(VAB[k])return Promise.resolve(VAB[k]);if(VAP[k])return VAP[k];const b=VAR[k],c=ac();if(!b||!c)return Promise.resolve(null);
  const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  return VAP[k]=new Promise(res=>{try{const p=c.decodeAudioData(u.buffer,x=>{VAB[k]=x;res(x)},()=>res(null));if(p&&p.then)p.then(x=>{if(x){VAB[k]=x;res(x)}},()=>res(null))}catch(e){res(null)}})}
function vaStop(){try{if(VAS){const s=VAS;VAS=null;s.stop()}}catch(e){}}
function vaGo(k,t){const c=ac();if(!c||!VAB[k])return false;if(c.state!=='running')c.resume();vaStop();try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=VAB[k];g.gain.value=Math.min(1.5,cdV('tv'));s.connect(g);g.connect(c.__dst||c.destination);s.start();VAS=s;
  TVON=performance.now()+s.buffer.duration*1000+100;tvMu();s.onended=()=>{if(VAS===s)VAS=null;if(!VAS){TVON=0;tvMu()}};
  vaLog('🔊 tệp "'+String(t).slice(0,24)+'" phát ('+Math.round(s.buffer.duration*1000)+' ms · bộ âm '+c.state+')');return true}
/* Phát từ t: có tệp đã giải mã → kêu ngay; tệp đã tải chưa giải mã → giải mã (vài ms) rồi kêu; chưa có → giọng máy lần này + tải gói. */
function vaPlay(t){try{const k=clipKey(t),w=++VAW;if(VAB[k])return vaGo(k,t);
  if(VAR[k]){ac();vaDec(k).then(x=>{if(x&&w===VAW)vaGo(k,t)});return true}
  if(VAI&&VAI[k]!=null){vaGoi(VAI[k]);vaLog('↪ gói giọng đang tải, tạm dùng giọng máy')}else if(!VAI)vaIdx();
  return false}catch(e){return false}}
/* Tải trước: mỗi khi màn đổi, lấy chữ của nút từ (data-l), nút đọc (data-say) → tải gói chứa chúng, giải mã sẵn. */
function vaPre(){try{const T=[...document.querySelectorAll('[data-say]')].map(b=>b.dataset.say).concat([...document.querySelectorAll('.opt[data-l]')].map(b=>b.textContent.trim())).concat([...document.querySelectorAll('[data-ka^="w:"]')].map(b=>b.dataset.ka.slice(2)));if(!T.length)return;
  vaIdx().then(I=>{if(!I)return;const ks=T.map(clipKey).filter(k=>I[k]!=null),gs=[...new Set(ks.map(k=>I[k]))];
    gs.forEach(n=>vaGoi(n).then(()=>{if(WA)ks.forEach(k=>{if(VAR[k])vaDec(k)})}))})}catch(e){}}
let VAT=0;new MutationObserver(()=>{clearTimeout(VAT);VAT=setTimeout(vaPre,60)}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
document.addEventListener('pointerdown',()=>{if(WA&&WA.state==='running'&&Object.keys(VAR).length>Object.keys(VAB).length)setTimeout(vaPre,0)},{capture:true,passive:true});
setTimeout(vaIdx,1500);
function themView(){`);
fs.writeFileSync(F,h);console.log('ok 🔊VA');
