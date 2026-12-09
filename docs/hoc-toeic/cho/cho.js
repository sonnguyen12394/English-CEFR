/* 🐶 Bạn chó: thấy đúng 1 khung .box.ok / .box.no mới hiện ra (phản hồi một câu) thì phản ứng. Tắt ở 📋 Tình trạng (S.dog=0). */
const DOG_SVG=`<svg viewBox="0 0 120 120" role="img" aria-hidden="true"><g class="spark" fill="#FFC83D"><path d="M14 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M104 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M108 62l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g>
<g class="tail"><path d="M86 96q20-4 18-26" stroke="#B9783F" stroke-width="9" fill="none" stroke-linecap="round"/></g>
<ellipse cx="60" cy="100" rx="30" ry="17" fill="#E3A866"/><ellipse cx="60" cy="104" rx="15" ry="9" fill="#FFF1DE"/><ellipse cx="44" cy="114" rx="8" ry="5" fill="#FFF1DE"/><ellipse cx="76" cy="114" rx="8" ry="5" fill="#FFF1DE"/>
<g class="head"><g class="earL"><ellipse cx="31" cy="42" rx="11" ry="22" fill="#7E4F2C" transform="rotate(14 31 42)"/></g><g class="earR"><ellipse cx="89" cy="42" rx="11" ry="22" fill="#7E4F2C" transform="rotate(-14 89 42)"/></g>
<circle cx="60" cy="56" r="31" fill="#E3A866"/><path d="M60 26q-9 10-2 20" fill="#FFF1DE"/><ellipse cx="60" cy="69" rx="18" ry="13" fill="#FFF1DE"/>
<ellipse class="blush" cx="38" cy="63" rx="6" ry="3.5" fill="#F59A8B" opacity=".75"/><ellipse class="blush" cx="82" cy="63" rx="6" ry="3.5" fill="#F59A8B" opacity=".75"/>
<g class="e-open" fill="#3A281D"><circle cx="47" cy="49" r="4.6"/><circle cx="73" cy="49" r="4.6"/><circle cx="48.6" cy="47.4" r="1.5" fill="#fff"/><circle cx="74.6" cy="47.4" r="1.5" fill="#fff"/></g>
<g class="e-happy" stroke="#3A281D" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M41.5 51q5.5-7 11 0"/><path d="M67.5 51q5.5-7 11 0"/></g>
<g class="e-sad"><g fill="#3A281D"><circle cx="47" cy="51" r="4"/><circle cx="73" cy="51" r="4"/></g><g stroke="#3A281D" stroke-width="2.6" stroke-linecap="round"><path d="M40 43l11-4"/><path d="M80 43l-11-4"/></g></g>
<g class="e-star" fill="#FFC83D" stroke="#B57F00" stroke-width="1"><path d="M47 42l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8z"/><path d="M73 42l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3-3.8-3.7 5.3-.8z"/></g>
<ellipse cx="60" cy="61" rx="6.5" ry="4.6" fill="#3A281D"/>
<g class="m-open"><path d="M50 70q10 13 20 0z" fill="#6E2B2B"/><path d="M55 74.5q5 7 10 0z" fill="#F27C8E"/></g>
<path class="m-smile" d="M52 70q8 6 16 0" stroke="#3A281D" stroke-width="2.8" fill="none" stroke-linecap="round"/>
<path class="m-sad" d="M52 76q8-6 16 0" stroke="#3A281D" stroke-width="2.8" fill="none" stroke-linecap="round"/>
<path class="tear" d="M77 56q3.5 6 0 8.5q-3.5-2.5 0-8.5z" fill="#62B8F5"/></g></svg>`;
const DOG_TXT={ok:['Đúng rồi!','Giỏi lắm!','Chuẩn luôn!','Tuyệt!','Hay quá!'],great:['Đang vào phong độ!','Không cản nổi!','Quá đỉnh!'],oops:['Không sao, xem lời giải nhé','Sai để nhớ lâu hơn!','Câu này sẽ quay lại trong Ôn'],sad:['Chậm lại một chút nhé','Mình cùng đọc kỹ lời giải','Cố lên, sắp quen rồi!']};
let dogRun=0,dogBad=0,dogT=null,dogLast=0;
function dogSay(ok){if(S.dog===0)return;let el=document.getElementById('dog');if(!el){document.body.insertAdjacentHTML('beforeend',`<div id="dog" aria-hidden="true"><div class="dog-bub"></div>${DOG_SVG}</div>`);el=document.getElementById('dog')}
if(ok){dogRun++;dogBad=0}else{dogBad++;dogRun=0}const mood=ok?([3,5,10].includes(dogRun)||dogRun>10&&dogRun%5===0?'great':'ok'):(dogBad>=3?'sad':'oops');
const L=DOG_TXT[mood],t=mood==='great'?dogRun+' câu đúng liền! '+L[Math.floor(Math.random()*L.length)]:L[Math.floor(Math.random()*L.length)];
const fb=document.getElementById('fb'),fh=fb&&fb.childElementCount&&getComputedStyle(fb).position==='fixed'?fb.getBoundingClientRect().height:0;el.style.bottom=fh?(fh+4)+'px':'';el.classList.remove('on');void el.offsetWidth;el.dataset.mood=mood;el.querySelector('.dog-bub').textContent=t;el.classList.add('on');
try{navigator.vibrate&&navigator.vibrate(ok?15:[25,40,25])}catch(e){}clearTimeout(dogT);dogT=setTimeout(()=>el.classList.remove('on'),mood==='great'?2300:1800)}
new MutationObserver(ms=>{const B=[];for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1||n.closest&&n.closest('#dog'))continue;if(n.matches('.box.ok,.box.no'))B.push(n);n.querySelectorAll&&n.querySelectorAll('.box.ok,.box.no').forEach(x=>B.push(x))}
if(B.length!==1||Date.now()-dogLast<600)return;dogLast=Date.now();dogSay(B[0].classList.contains('ok'))}).observe(document.body,{childList:true,subtree:true});
