/*☁️DB*/const SL_PJ='eojrfoormaqboxwvdqhr',SL_ID='toeic';let SL_MCP=null,SL_KEO=false,SL_HEN=0,SL_DANG=false,SL_LAI=false,SL_TT='cho',SL_MA='',SL_LUC=0,SL_GON=0;
function slDoc(x,d){if(d>4||x==null)return undefined;if(Array.isArray(x))return x;if(typeof x==='object'){for(const k of ['result','text','data','rows'])if(k in x){const v=slDoc(x[k],d+1);if(v!==undefined)return v}return undefined}
 if(typeof x!=='string')return undefined;const m=/<untrusted-data-[^>]*>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(x);if(m){try{return JSON.parse(m[1])}catch(e){}}
 try{return slDoc(JSON.parse(x),d+1)}catch(e){}const a=x.indexOf('['),b=x.lastIndexOf(']');if(a>=0&&b>a){try{const v=JSON.parse(x.slice(a,b+1));if(Array.isArray(v))return v}catch(e){}}return undefined}
function slSql(q){return SL_MCP.callTool('Supabase','execute_sql',{project_id:SL_PJ,query:q},{cache:false}).then(r=>{for(const x of [r&&r.structuredContent,r&&r.payload,...((r&&r.content)||[]).map(c=>c&&c.text)]){const v=slDoc(x,0);if(v!==undefined)return v}
 const t=[typeof (r&&r.payload)==='string'?r.payload:'',...((r&&r.content)||[]).map(c=>c&&c.text||'')].join(' ').replace(/\s+/g,' ').trim();throw {code:'Supabase trả: '+(t.slice(0,90)||'rỗng')}})}
function slChip(){try{let b=document.getElementById('slMay');if(!b){const st=document.createElement('style');st.textContent='#slMay{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;min-height:44px;min-width:44px;max-width:calc(100vw - 24px);padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);color:var(--mut);font:inherit;font-size:.85rem;text-align:left}#slMay.sl-ok{color:var(--ok)}#slMay.sl-no{background:var(--nobg);color:var(--no)}#slMay.sl-gs{background:var(--gsbg);color:var(--gs)}#slMay.gon{padding:0}';document.head.appendChild(st);b=document.createElement('button');b.type='button';b.id='slMay';b.onclick=slBam;document.body.appendChild(b)}
 const gio=SL_LUC?new Date(SL_LUC).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}):'';
 const T={cho:['☁️ Đang nối Supabase…',''],dang:['☁️ Đang lưu…',''],ok:['☁️ Đã lưu lên Supabase '+gio,'sl-ok'],xin:['☁️ Bấm để cho phép lưu lên Supabase','sl-gs'],khong:['☁️ Ở đây chưa lưu lên mạng được. Bấm để thử lại','sl-no'],noi:['☁️ Chưa nối Supabase trong claude.ai. Bấm để thử lại','sl-no'],loi:['☁️ Chưa lưu được. Bấm để thử lại','sl-no']};
 const [t,c]=T[SL_TT]||T.loi,ma=SL_MA&&/xin|khong|noi|loi/.test(SL_TT)?' ('+SL_MA+')':'';b.className=c;b.textContent=t+ma;b.setAttribute('aria-label',t+ma);
 clearTimeout(SL_GON);if(SL_TT==='ok')SL_GON=setTimeout(()=>{b.textContent='☁️';b.classList.add('gon')},3000)}catch(e){}}
function slTT(t,e){SL_TT=t;SL_MA=e?String(e.code||e.message||e).slice(0,100):'';slChip()}
function slLoi(e){const c=e&&e.code;slTT(/not_granted|approval_required|upstream_error|permission/.test(c||'')?'xin':/server_not_connected|needs_reauth/.test(c||'')?'noi':'loi',e)}
function slHen(){if(!SL_KEO)return;clearTimeout(SL_HEN);SL_HEN=setTimeout(slDay,4000)}
async function slDay(){if(!SL_KEO||!SL_MCP)return;clearTimeout(SL_HEN);SL_HEN=0;if(SL_DANG){SL_LAI=true;return}SL_DANG=true;slTT('dang');
 try{const j=JSON.stringify(S);let g='sl';while(j.includes('$'+g+'$'))g+='x';const t=Math.floor(+S._t||0);
  await slSql("insert into public.soluyen_state(id,data,updated_at) values('"+SL_ID+"',$"+g+"$"+j+"$"+g+"$::jsonb,now()) on conflict(id) do update set data=excluded.data,updated_at=now() where coalesce((public.soluyen_state.data->>'_t')::bigint,0)<="+t+" returning 1");SL_LUC=Date.now();slTT('ok')}
 catch(e){slLoi(e);SL_HEN=setTimeout(slDay,30000)}SL_DANG=false;if(SL_LAI){SL_LAI=false;slDay()}}
async function slKeo(){if(!SL_MCP)return;slTT('cho');try{const r=await slSql("select data from public.soluyen_state where id='"+SL_ID+"'");const d=r&&r[0]&&r[0].data,dt=d?Math.floor(+d._t||0):0;
 if(d&&d.dg&&(SL_MOI||dt>(+S._t||0))){let da='';try{da=sessionStorage.getItem('sl-keo')||''}catch(e){}
  if(da!==String(dt)){try{sessionStorage.setItem('sl-keo',String(dt));localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}location.reload();return}}
 SL_KEO=true;if(!d||(+S._t||0)>dt)slDay();else{SL_LUC=Date.now();slTT('ok')}}catch(e){slLoi(e)}}
async function slNoi(){for(let i=0;i<30&&!(window.claude&&typeof window.claude.use==='function');i++)await new Promise(r=>setTimeout(r,500));
 const c=window.claude;if(!c||typeof c.use!=='function'){slTT('khong',{code:'không có claude'});return false}
 if(!SL_MCP){try{SL_MCP=await c.use('mcp')}catch(e){}}if(!SL_MCP){slTT('khong',{code:'mcp null'});return false}return true}
async function slBam(){if(SL_TT==='dang'||SL_TT==='cho')return;slTT('cho');try{const pm=window.claude&&await window.claude.use('permissions');if(pm&&pm.request)await pm.request(['mcp:Supabase']).catch(()=>{})}catch(e){}
 if(!await slNoi())return;SL_KEO?slDay():slKeo()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(SL_HEN)slDay()}else if(SL_MCP&&!SL_KEO&&SL_TT!=='cho')slKeo()});
(async()=>{slChip();if(await slNoi())slKeo()})();
