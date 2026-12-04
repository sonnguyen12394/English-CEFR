import fs from 'node:fs';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'$1');
export function md(src,id){const L=src.split('\n');let h='',i=0,toc=[];const sl=t=>id+'-'+toc.length;
while(i<L.length){let l=L[i];
 if(/^```/.test(l)){const b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;h+=`<pre><code>${esc(b.join('\n'))}</code></pre>`;continue}
 let m=l.match(/^(#{1,4}) (.*)/);if(m){const lv=m[1].length;if(lv===1){h+=`<h2>${inl(m[2])}</h2>`}else{const a=sl();toc.push([lv,m[2],a]);h+=`<h${lv+1} id="${a}">${inl(m[2])}</h${lv+1}>`}i++;continue}
 if(/^\|/.test(l)){const r=[];while(i<L.length&&/^\|/.test(L[i]))r.push(L[i++]);const cells=x=>x.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());const hd=cells(r[0]),body=r.slice(2).map(cells);
  h+=`<div class="scroll"><table class="stack"><thead><tr>${hd.map(c=>`<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${body.map(b=>`<tr>${b.map((c,j)=>`<td data-l="${esc(hd[j]||'')}">${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
 if(/^\s*([-*]|\d+\.) /.test(l)){const ol=/^\s*\d+\./.test(l);const it=[];while(i<L.length&&/^\s*([-*]|\d+\.) /.test(L[i])){const d=L[i].match(/^(\s*)/)[1].length;it.push([d,L[i].replace(/^\s*([-*]|\d+\.) /,'')]);i++;while(i<L.length&&/^\s{2,}\S/.test(L[i])&&!/^\s*([-*]|\d+\.) /.test(L[i])){it[it.length-1][1]+=' '+L[i].trim();i++}}
  let o='',st=[];for(const [d,t] of it){while(st.length&&st.at(-1)>d){o+='</li></ul>';st.pop()}if(!st.length||d>st.at(-1)){o+=st.length?'<ul>':(ol?'<ol>':'<ul>');st.push(d)}else o+='</li>';o+='<li>'+inl(t)}
  while(st.length>1){o+='</li></ul>';st.pop()}o+='</li>'+(ol?'</ol>':'</ul>');h+=o;continue}
 if(/^---\s*$/.test(l)){i++;continue}
 if(!l.trim()){i++;continue}
 const p=[];while(i<L.length&&L[i].trim()&&!/^(#|\||```|\s*([-*]|\d+\.) |---)/.test(L[i]))p.push(L[i++]);h+=`<p>${inl(p.join(' '))}</p>`}
return {h,toc}}
