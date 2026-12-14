/*☁️DB*/const SL_PJ='eojrfoormaqboxwvdqhr',SL_ID='toeic';let SL_MCP=null,SL_KEO=false,SL_HEN=0,SL_DANG=false,SL_LAI=false;
function slSql(q){return SL_MCP.callTool('Supabase','execute_sql',{project_id:SL_PJ,query:q},{cache:false}).then(r=>{let t=r.payload;if(t&&typeof t==='object'&&typeof t.result==='string')t=t.result;if(typeof t!=='string')t=(r.content||[]).map(c=>c.text||'').join('');const m=/<untrusted-data-[^>]*>\s*([\s\S]*?)\s*<\/untrusted-data/.exec(t);return JSON.parse(m?m[1]:t)})}
function slTrang(k){let b=document.getElementById('slMay');if(k==='ok'){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='slMay';b.setAttribute('role','status');b.style.cssText='position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;padding:8px 12px;border-radius:12px;background:var(--nobg);color:var(--no);border:1px solid var(--line);font-size:.85rem';document.body.appendChild(b)}b.textContent='☁️ Chưa lưu lên Supabase. Tiến độ vẫn giữ trên máy, sẽ thử lại.';clearTimeout(b._h);b._h=setTimeout(()=>b.remove(),5000)}
function slHen(){if(!SL_KEO)return;clearTimeout(SL_HEN);SL_HEN=setTimeout(slDay,4000)}
async function slDay(){if(!SL_KEO||!SL_MCP)return;clearTimeout(SL_HEN);if(SL_DANG){SL_LAI=true;return}SL_DANG=true;
 try{const j=JSON.stringify(S);let g='sl';while(j.includes('$'+g+'$'))g+='x';const t=Math.floor(+S._t||0);
  await slSql("insert into public.soluyen_state(id,data,updated_at) values('"+SL_ID+"',$"+g+"$"+j+"$"+g+"$::jsonb,now()) on conflict(id) do update set data=excluded.data,updated_at=now() where coalesce((public.soluyen_state.data->>'_t')::bigint,0)<="+t+" returning 1");slTrang('ok')}
 catch(e){slTrang('loi');setTimeout(slHen,30000)}SL_DANG=false;if(SL_LAI){SL_LAI=false;slDay()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SL_HEN)slDay()});
(async()=>{try{const c=window.claude;if(!c||typeof c.use!=='function')return;SL_MCP=await c.use('mcp');if(!SL_MCP)return;
 const r=await slSql("select data from public.soluyen_state where id='"+SL_ID+"'");const d=r&&r[0]&&r[0].data,dt=d?Math.floor(+d._t||0):0;
 if(d&&d.dg&&(SL_MOI||dt>(+S._t||0))){let da='';try{da=sessionStorage.getItem('sl-keo')||''}catch(e){}
  if(da!==String(dt)){try{sessionStorage.setItem('sl-keo',String(dt));localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}location.reload();return}}
 SL_KEO=true;if(!d||(+S._t||0)>dt)slDay()}catch(e){if(SL_MCP)slTrang('loi')}})();
