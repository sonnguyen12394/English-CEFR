/* "Xem thêm cách dùng" khi chọn đúng nghĩa (người sáng lập 10/12/2026): mẫu câu + lưu ý (cach-dung.json, AI soạn theo KHUON.md, Opus soát mẫu ≥ 10%) + họ từ (posFam) + cụm có chứa từ (col.json). Tải khi cần, nhớ đóng / mở. */
let CD=null,CDP=null,cdOpen=false;
function cdLoad(){return CDP||(CDP=Promise.all([getJ('cach-dung.json').then(j=>CD=j).catch(()=>CD={}),typeof colLoad==='function'?colLoad().catch(()=>null):null]))}
function cdBold(s,w){const k=w.toLowerCase().split(/[ /]/)[0].replace(/[^a-z-]/g,'');const st=k.length>4?k.replace(/(e|y|ie)$/,'').slice(0,Math.max(3,k.length-2)):k;return st?esc(s).replace(new RegExp('\\b('+st+'[a-z]*)','i'),'<b>$1</b>'):esc(s)}
function cdHtml(it){if(!it||!it.w)return '';const e=CD&&CD[it.w],w=it.w.toLowerCase();
 const fam=typeof posFam==='function'&&!w.includes(' ')?posFam(w):[];
 const re=new RegExp('(^|\\s)'+w.replace(/[^a-z -]/g,'')+'(s|es|ed|d|ing)?(\\s|$)','i');
 const cum=typeof COL!=='undefined'&&COL?COL.G.flatMap(g=>g.C).filter(c=>c.p.toLowerCase()!==w&&re.test(c.p)).slice(0,4):[];
 if(!e&&!fam.length&&!cum.length)return '';
 return `<details class="pmore cdung"${cdOpen?' open':''}><summary>Xem thêm cách dùng</summary>
${e&&e.m&&e.m.length?`<p class="pm-h">Mẫu câu</p><ul>${e.m.map(m=>`<li><b>${esc(m[0])}</b><br><i>${cdBold(m[1],it.w)}</i><br><span class="note">${esc(m[2])}</span></li>`).join('')}</ul>`:''}
${e&&e.b&&e.b.length?`<p class="pm-h">Lưu ý</p><ul>${e.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}
${fam.length?`<p class="pm-h">Cùng gốc</p><p>${fam.map(k=>`${esc(k)} <span class="note">(${esc(POSV(posL(TVL[k].pos)[0]||'').split(' · ')[0]||'')})</span>`).join(' · ')}</p>`:''}
${cum.length?`<p class="pm-h">Cụm hay gặp</p><ul>${cum.map(c=>`<li><b>${esc(c.p)}</b> · ${esc(c.vi||'')}</li>`).join('')}</ul>`:''}</details>`}
tvInfo=(o=>(it,kind)=>{o(it,kind);if(kind==='pos'||!it||!it.w)return;const w=it.w;
 const put=()=>{const el=document.getElementById('tvi'),box=el&&el.querySelector('.box');if(!box||box.dataset.cd===w)return;const b=box.querySelector('b');if(!b||b.textContent.trim()!==w)return;box.dataset.cd=w;
  const h=cdHtml(it);if(!h)return;box.insertAdjacentHTML('beforeend',h);const d=box.querySelector('.cdung');d.addEventListener('toggle',()=>{cdOpen=d.open})};
 if(CD)put();else cdLoad().then(put)})(tvInfo);
