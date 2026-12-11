/* Khung đáy: thêm nút Thu gọn / Xem giải thích mỗi khi #fb có nội dung mới */
new MutationObserver(()=>{const f=document.getElementById('fb');if(!f||!f.childElementCount||f.querySelector('.fb-tg'))return;f.classList.remove('thu');f.scrollTop=0;
f.insertAdjacentHTML('afterbegin','<button class="fb-tg" type="button" aria-expanded="true">Thu gọn để xem câu hỏi</button>');const b=f.querySelector('.fb-tg');
b.onclick=()=>{const t=f.classList.toggle('thu');b.textContent=t?'Mở giải thích':'Thu gọn để xem câu hỏi';b.setAttribute('aria-expanded',!t)};
const nx=f.querySelector('.row:last-child .btn:not(.ghost)');if(nx)setTimeout(()=>{try{nx.focus({preventScroll:true})}catch(e){}},300)}).observe(document.body,{childList:true,subtree:true});
