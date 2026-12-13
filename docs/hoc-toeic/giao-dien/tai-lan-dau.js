/*⚡TB*/(async()=>{const DS=__DS__;let db;try{db=await nhDb()}catch(e){}if(!db||await nhGet('tuvung.json'))return;
const tong=DS.reduce((a,x)=>a+x[1],0),da={};
const st=document.createElement('style');st.textContent='#nhTai{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:var(--bg);color:var(--ink);text-align:center;transition:opacity .3s}#nhTai.xong{opacity:0;pointer-events:none}#nhTai .t{font-size:1.25rem;font-weight:700}#nhTai .m{color:var(--mut);font-size:.95rem;max-width:22rem}#nhTai .nhB{width:min(80vw,320px);height:10px;border-radius:99px;background:var(--card);border:1px solid var(--line);overflow:hidden}#nhTai .nhB i{display:block;height:100%;width:0;background:var(--ok);transition:width .2s}#nhTai .p{font-size:2rem;font-weight:800;font-variant-numeric:tabular-nums}#nhTai button{min-height:44px;padding:0 18px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit}#nhTai .bt{display:none;gap:10px}#nhTai.loi .bt{display:flex}@media (prefers-reduced-motion:reduce){#nhTai,#nhTai .nhB i{transition:none}}';
document.head.appendChild(st);
const o=document.createElement('div');o.id='nhTai';o.setAttribute('role','progressbar');o.setAttribute('aria-valuemin','0');o.setAttribute('aria-valuemax','100');o.setAttribute('aria-label','Đang tải dữ liệu');
o.innerHTML='<div class="t">📗 Sổ luyện TOEIC</div><div class="p">0%</div><div class="nhB"><i></i></div><div class="m">Lần đầu mở: đang tải từ điển và đề về máy. Lần sau mở ngay.</div><div class="bt"><button type="button" data-l="thu">Thử lại</button><button type="button" data-l="vao">Vào luôn</button></div>';
document.body.appendChild(o);const pe=o.querySelector('.p'),bi=o.querySelector('.nhB i'),me=o.querySelector('.m');
let pc=-1;function ve(){let s=0;for(const x of DS)s+=Math.min(da[x[0]]||0,x[1]);const p=Math.min(99,Math.floor(s/tong*100));if(p!==pc){pc=p;pe.textContent=p+'%';bi.style.width=p+'%';o.setAttribute('aria-valuenow',p)}}
function tai1(f,sz){if(NH_MANG[f])return NH_MANG[f].then(()=>{da[f]=sz;ve()});
 return NH_MANG[f]=(async()=>{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error('Không tải được '+f);let t;
  if(r.body&&r.body.getReader&&window.TextDecoder){const rd=r.body.getReader(),dc=new TextDecoder();let n=0,a=[];for(;;){const {done,value}=await rd.read();if(done)break;a.push(dc.decode(value,{stream:true}));n+=value.length;da[f]=n;ve()}a.push(dc.decode());t=a.join('')}
  else t=await r.text();da[f]=sz;ve();nhPut(f,t);return t})().catch(e=>{delete NH_MANG[f];throw e})}
async function chay(){o.classList.remove('loi');me.textContent='Lần đầu mở: đang tải từ điển và đề về máy. Lần sau mở ngay.';const q=DS.slice();let loi=0;
 await Promise.all([0,1,2,3].map(async()=>{while(q.length){const [f,sz]=q.shift();try{await tai1(f,sz)}catch(e){if(f==='tuvung.json'||f==='cach-dung.json')loi++;else{da[f]=sz;ve()}}}}));
 if(loi){o.classList.add('loi');me.textContent='Mạng chập chờn, chưa tải xong. Thử lại, hoặc vào luôn (mở từ điển sẽ chậm hơn).';return}
 pe.textContent='100%';bi.style.width='100%';o.setAttribute('aria-valuenow',100);setTimeout(dong,250)}
function dong(){o.classList.add('xong');setTimeout(()=>{o.remove();st.remove()},350)}
o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.dataset.l==='thu'?chay():dong()});chay()})();
