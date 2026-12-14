/*☁️DB*/const SL_PJ='eojrfoormaqboxwvdqhr',SL_ID='toeic';let SL_MCP=null,SL_BAN=false;
// 14/12/2026 (người sáng lập "lằng nhằng giữa tải về và úp lên"): chỉ bấm tay, không tự đồng bộ. Bấm ☁️ → bảng ⬆️ Úp lên / ⬇️ Tải về.
function slHen(){}
function slDoc(x,d){if(d>4||x==null)return undefined;if(Array.isArray(x))return x;if(typeof x==='object'){for(const k of ['result','text','data','rows'])if(k in x){const v=slDoc(x[k],d+1);if(v!==undefined)return v}return undefined}
 if(typeof x!=='string')return undefined;const m=/<untrusted-data-[^>]*>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(x);if(m){try{return JSON.parse(m[1])}catch(e){}}
 try{return slDoc(JSON.parse(x),d+1)}catch(e){}const a=x.indexOf('['),b=x.lastIndexOf(']');if(a>=0&&b>a){try{const v=JSON.parse(x.slice(a,b+1));if(Array.isArray(v))return v}catch(e){}}return undefined}
function slSql(q){return SL_MCP.callTool('Supabase','execute_sql',{project_id:SL_PJ,query:q},{cache:false}).then(r=>{for(const x of [r&&r.structuredContent,r&&r.payload,...((r&&r.content)||[]).map(c=>c&&c.text)]){const v=slDoc(x,0);if(v!==undefined)return v}
 const t=[typeof (r&&r.payload)==='string'?r.payload:'',...((r&&r.content)||[]).map(c=>c&&c.text||'')].join(' ').replace(/\s+/g,' ').trim();throw {code:'Supabase trả: '+(t.slice(0,90)||'rỗng')}})}
const slGio=t=>t?new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}):'chưa có';
function slMa(e){const c=e&&(e.code||e.message)||String(e);return /not_granted|approval_required|upstream_error|permission/.test(c)?'Chưa cho phép dùng Supabase. Bấm lại nút, rồi chọn Cho phép. ('+c+')':/server_not_connected|needs_reauth/.test(c)?'Chưa nối Supabase trong claude.ai, hoặc kết nối hết hạn. ('+c+')':String(c).slice(0,120)}
async function slNoi(){if(SL_MCP)return true;for(let i=0;i<20&&!(window.claude&&typeof window.claude.use==='function');i++)await new Promise(r=>setTimeout(r,250));
 const c=window.claude;if(!c||typeof c.use!=='function')return false;try{const pm=await c.use('permissions');if(pm&&pm.request)await pm.request(['mcp:Supabase']).catch(()=>{})}catch(e){}try{SL_MCP=await c.use('mcp')}catch(e){}return !!SL_MCP}
function slNut(){if(document.getElementById('slMay'))return;const st=document.createElement('style');st.textContent='#slMay{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;width:44px;height:44px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-size:20px;padding:0}#slBang{position:fixed;left:12px;right:12px;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:51;max-width:420px;padding:16px;border-radius:16px;border:1px solid var(--line);background:var(--bg);color:var(--ink);box-shadow:0 8px 24px rgba(0,0,0,.18);display:flex;flex-direction:column;gap:10px}#slBang[hidden]{display:none}#slBang .h{font-weight:700}#slBang .s{color:var(--mut);font-size:.9rem;line-height:1.5}#slBang .tb{font-size:.9rem;min-height:1.2em}#slBang .tb.loi{color:var(--no)}#slBang .tb.ok{color:var(--ok)}#slBang .tb.canh{color:var(--gs);background:var(--gsbg);padding:8px 10px;border-radius:10px}#slBang .r{display:flex;gap:8px;flex-wrap:wrap}#slBang button{min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;flex:1}#slBang button.chinh{background:var(--band);color:#fff;border-color:var(--band)}#slBang button:disabled{opacity:.5}';document.head.appendChild(st);
 const b=document.createElement('button');b.type='button';b.id='slMay';b.textContent='☁️';b.setAttribute('aria-label','Lưu tiến độ lên Supabase hoặc tải về');b.setAttribute('aria-expanded','false');
 const g=document.createElement('div');g.id='slBang';g.hidden=true;g.setAttribute('role','dialog');g.setAttribute('aria-label','Đồng bộ tiến độ');
 g.innerHTML='<div class="h">☁️ Tiến độ trên Supabase</div><div class="s" id="slSo"></div><div class="tb" id="slTb" role="status"></div><div class="r"><button type="button" class="chinh" data-sl="len">⬆️ Úp lên</button><button type="button" data-sl="ve">⬇️ Tải về</button></div><div class="r"><button type="button" data-sl="dong">Đóng</button></div>';
 document.body.append(b,g);b.onclick=()=>{g.hidden?slMo():(g.hidden=true,b.setAttribute('aria-expanded','false'))};g.addEventListener('click',e=>{const x=e.target.closest('[data-sl]');if(x)slLam(x.dataset.sl,x)});
 let da='';try{da=sessionStorage.getItem('sl-vua-ve')||'';sessionStorage.removeItem('sl-vua-ve')}catch(e){}if(da){slGhiDau();slMo();slTb('Đã tải về bản Supabase lúc '+slGio(+da)+'.','ok')}}
function slTb(t,k){const e=document.getElementById('slTb');if(e){e.textContent=t;e.className='tb'+(k?' '+k:'')}}
let SL_XAC=0;
// Dấu tiến độ lúc úp lên / tải về gần nhất (bỏ _t): khác dấu = có phần làm thêm chưa úp lên (người sáng lập 14/12/2026).
function slDau(){const j=JSON.stringify(Object.assign({},S,{_t:0}));let h=0x811c9dc5;for(let i=0;i<j.length;i++){h^=j.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16)+':'+j.length}
function slGhiDau(){try{localStorage.setItem('sl-dau',slDau())}catch(e){}}
function slCoTD(){return Object.keys(S.done||{}).length||(S.log||[]).length||(S.rev||[]).length||Object.keys(S.dk||{}).length}
function slChuaUp(){let d=null;try{d=localStorage.getItem('sl-dau')}catch(e){}return !!slCoTD()&&d!==slDau()}
function slSo(mang){const e=document.getElementById('slSo');if(e)e.textContent='Trên máy này: lưu lúc '+slGio(+S._t||0)+(slChuaUp()?' (có phần chưa úp lên)':'')+'. Trên Supabase: '+(mang===undefined?'đang xem…':mang===null?'chưa có bản nào':'lưu lúc '+slGio(mang))+'.'}
async function slMo(){const g=document.getElementById('slBang');g.hidden=false;document.getElementById('slMay').setAttribute('aria-expanded','true');SL_XAC=0;slTb('');slSo(undefined);
 if(!await slNoi()){slSo(null);return slTb('Ở đây trang chưa dùng được Supabase (mcp null). Mở bằng app Claude, hoặc đăng nhập claude.ai trên trình duyệt.','loi')}
 try{const r=await slSql("select (data->>'_t')::bigint as t from public.soluyen_state where id='"+SL_ID+"'");slSo(r&&r[0]?+r[0].t||0:null)}catch(e){slSo(null);slTb(slMa(e),'loi')}}
async function slLam(k,x){if(k==='dong'){document.getElementById('slBang').hidden=true;document.getElementById('slMay').setAttribute('aria-expanded','false');return}if(SL_BAN)return;
 if(k==='ve'&&SL_XAC!==1){SL_XAC=1;return slChuaUp()?slTb('⚠️ Máy này có tiến độ làm thêm CHƯA úp lên (lưu lúc '+slGio(+S._t||0)+'). Tải về sẽ mất phần đó. Nên bấm ⬆️ Úp lên trước. Vẫn muốn tải về thì bấm ⬇️ Tải về lần nữa.','canh'):slTb('Tiến độ trên máy này sẽ bị thay bằng bản trên Supabase. Bấm ⬇️ Tải về lần nữa để chắc chắn.','')}
 SL_XAC=0;SL_BAN=true;document.querySelectorAll('#slBang button').forEach(b=>b.disabled=true);slTb(k==='len'?'Đang úp lên…':'Đang tải về…','');
 try{if(!await slNoi())throw {code:'mcp null: ở đây trang chưa dùng được Supabase'};
  if(k==='len'){if(!S._t)S._t=Date.now();const j=JSON.stringify(S);let g='sl';while(j.includes('$'+g+'$'))g+='x';
   await slSql("insert into public.soluyen_state(id,data,updated_at) values('"+SL_ID+"',$"+g+"$"+j+"$"+g+"$::jsonb,now()) on conflict(id) do update set data=excluded.data,updated_at=now() returning 1");
   slGhiDau();slSo(+S._t);slTb('Đã úp lên Supabase ('+Math.round(j.length/1024)+' KB).','ok')}
  else{const r=await slSql("select data from public.soluyen_state where id='"+SL_ID+"'");const d=r&&r[0]&&r[0].data;if(!d||!d.dg)throw {code:'Trên Supabase chưa có bản nào để tải về.'};
   try{localStorage.setItem(KEY,JSON.stringify(d));sessionStorage.setItem('sl-vua-ve',String(+d._t||Date.now()))}catch(e){throw {code:'Máy không ghi được: '+e.message}}location.reload();return}}
 catch(e){slTb(slMa(e),'loi')}SL_BAN=false;SL_XAC=0;document.querySelectorAll('#slBang button').forEach(b=>b.disabled=false)}
slNut();
