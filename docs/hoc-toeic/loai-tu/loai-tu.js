/* Xem thêm về loại từ (người sáng lập 10/12/2026): chọn đúng loại từ → dưới giải thích ngắn có nút "Xem thêm" mở: vị trí trong câu, dấu hiệu nhận biết, bẫy hay gặp ở Part 5, câu ví dụ của chính từ đó, từ cùng gốc có trong từ điển. Nội dung: Claude soạn (giáo viên tiếng Anh), chưa người thật kiểm. */
const POS_MORE={
noun:{vt:['a / an / the / this / my + ___ : the <b>manager</b>','tính từ + ___ : a new <b>policy</b>','giới từ + ___ : for <b>approval</b>','___ + of : the <b>success</b> of the project','chủ ngữ đầu câu: <b>Attendance</b> was high.'],
 dh:'Đuôi hay gặp: -tion / -sion (decision), -ment (payment), -ness (awareness), -ity (quality), -ance / -ence (performance), -er / -or / -ist / -ant (employer, consultant), -ship (partnership), -al (approval, proposal).',
 bay:'Sau a / the / tính từ mà còn trống → chọn danh từ, không chọn động từ cùng gốc. Danh từ đếm được số ít cần a / the; số nhiều thêm -s. Người (applicant) khác việc (application): đọc nghĩa câu để chọn.'},
verb:{vt:['chủ ngữ + ___ : She <b>approved</b> the plan.','will / can / must / should + ___ nguyên mẫu : will <b>arrive</b>','to + ___ : plan to <b>expand</b>','have / has / had + V3 : has <b>completed</b>','be + V-ing / V3 : is <b>reviewing</b>, was <b>delayed</b>'],
 dh:'Đuôi hay gặp: -ize / -ise (organize), -ify (verify), -ate (negotiate), -en (widen, strengthen); tiền tố re- (renew), en- (ensure, enable).',
 bay:'Câu thiếu động từ chính thì chỗ trống phải là động từ đã chia. Nhìn chủ ngữ (số ít thêm -s), mốc thời gian (yesterday → quá khứ; since → hiện tại hoàn thành; by next month → tương lai hoàn thành) và bị động (be + V3 khi chủ ngữ bị tác động, thường có by).'},
adjective:{vt:['___ + danh từ : a <b>reliable</b> supplier','be / seem / become / remain + ___ : The room is <b>available</b>.','make / keep / find + tân ngữ + ___ : keep customers <b>satisfied</b>','trạng từ + ___ : extremely <b>popular</b>'],
 dh:'Đuôi hay gặp: -able / -ible (affordable), -ful (useful), -less (careless), -ous (various), -ive (effective), -al (annual), -ic (economic), -ent / -ant (efficient, relevant), -y (busy).',
 bay:'Giữa a / the và danh từ còn trống → tính từ (không phải trạng từ). -ed tả người cảm thấy (interested), -ing tả vật gây ra (interesting). Đuôi -ly không phải lúc nào cũng là trạng từ: friendly, timely, costly là tính từ.'},
adverb:{vt:['___ + động từ / động từ + ___ : <b>carefully</b> review, review <b>carefully</b>','___ + tính từ : <b>highly</b> recommended','be + ___ + V3 / V-ing : was <b>recently</b> renovated','đầu câu + dấu phẩy : <b>Unfortunately</b>, the event was canceled.'],
 dh:'Phần lớn = tính từ + -ly (quick → quickly). Trạng từ không đuôi -ly: soon, already, still, often, well, almost, yet, hardly.',
 bay:'Câu đã đủ chủ ngữ + động từ + tân ngữ mà vẫn còn trống → thường là trạng từ. Hard (chăm, nhiều) khác hardly (hầu như không); late khác lately (gần đây).'},
preposition:{vt:['___ + danh từ / cụm danh từ : <b>during</b> the meeting','___ + V-ing : <b>before</b> signing the form','động từ / tính từ + ___ : responsible <b>for</b>, comply <b>with</b>'],
 dh:'Nhóm hay gặp: thời gian (in, on, at, by, until, during, within), nơi chốn (at, in, near, across from), lý do / đối lập (due to, because of, despite, in spite of).',
 bay:'Sau chỗ trống là cụm danh từ (không có động từ chia) → chọn giới từ, không chọn liên từ: despite the rain (không phải although the rain). By = chậm nhất, until = kéo dài tới.'},
conjunction:{vt:['vế câu + ___ + vế câu : The store closed <b>because</b> sales dropped.','___ + vế câu, vế câu : <b>Although</b> it rained, the fair continued.','both / either / neither … ___ : both A <b>and</b> B'],
 dh:'Nhóm hay gặp: nối ngang (and, but, or, so), lý do (because, since), đối lập (although, while, whereas), điều kiện (if, unless, provided that, as long as), thời gian (when, once, until, as soon as).',
 bay:'Sau chỗ trống có chủ ngữ + động từ → liên từ, không chọn giới từ. Cặp đi đôi: both … and, either … or, neither … nor, not only … but also.'},
pronoun:{vt:['làm chủ ngữ : <b>They</b> will attend.','làm tân ngữ : Please contact <b>us</b>.','sở hữu đứng một mình : The idea was <b>hers</b>.','phản thân : the manager <b>herself</b>'],
 dh:'Chủ ngữ: I, you, he, she, it, we, they · tân ngữ: me, him, her, us, them · sở hữu đứng một mình: mine, yours, hers, ours, theirs · phản thân: -self / -selves.',
 bay:'Trước danh từ dùng tính từ sở hữu (their office), không dùng đại từ (theirs). Phản thân khi chủ ngữ và tân ngữ là một người, hoặc để nhấn mạnh (by himself = tự làm).'},
determiner:{vt:['___ + danh từ : <b>each</b> employee, <b>several</b> options','___ + of the + danh từ : <b>some</b> of the files'],
 dh:'Số ít đếm được: each, every, another, either · số nhiều: many, few, several, both · không đếm được: much, little, less · cả hai: some, any, all, most, no.',
 bay:'Nhìn danh từ sau: số ít (each item), số nhiều (several items), không đếm được (much information). Few / little = ít (ý tiêu cực); a few / a little = một vài (ý tích cực).'},
'modal verb':{vt:['chủ ngữ + ___ + động từ nguyên mẫu : You <b>must</b> sign here.','___ + be + V3 (bị động) : Forms <b>should</b> be submitted.','___ + have + V3 (quá khứ) : It <b>may</b> have been lost.'],
 dh:'can / could (có thể), may / might (có lẽ), must (phải), should (nên), will / would (sẽ). Không thêm -s, không có to phía sau.',
 bay:'Sau động từ khuyết thiếu luôn là động từ nguyên mẫu: will arrive (không phải will arrives / will arriving).'},
'phrasal verb':{vt:['chủ ngữ + ___ (+ tân ngữ) : They <b>set up</b> the booth.','tân ngữ ngắn chen giữa : <b>set</b> it <b>up</b>'],
 dh:'Động từ + giới từ / trạng từ (up, out, off, over, back): carry out, fill out, turn down, look into.',
 bay:'Nghĩa không cộng từng chữ: turn down = từ chối. Part 5 hay hỏi phần giới từ phía sau (fill ___ the form → out).'},
number:{vt:['___ + danh từ : <b>three</b> days','the + số thứ tự + danh từ : the <b>second</b> floor'],dh:'Số đếm (one, two) và số thứ tự (first, second, third, -th).',bay:'Số + danh từ ghép làm tính từ thì danh từ không thêm -s: a three-day conference.'},
exclamation:{vt:['đứng riêng đầu câu : <b>Hello</b>, …'],dh:'Từ chào hỏi, cảm thán.',bay:'Ít gặp trong đề Đọc; hay gặp ở tin nhắn Part 7.'},
phrase:{vt:['dùng cả cụm như một từ : <b>in charge of</b> the project'],dh:'Nhiều chữ đi liền thành một nghĩa; học cả cụm, đừng tách.',bay:'Part 5 hay bỏ trống một chữ trong cụm: in ___ of (charge).'}};
const POS_TEN={noun:'danh từ',verb:'động từ',adjective:'tính từ',adverb:'trạng từ',preposition:'giới từ',conjunction:'liên từ',pronoun:'đại từ',determiner:'từ hạn định','modal verb':'động từ khuyết thiếu','phrasal verb':'cụm động từ',number:'số từ',exclamation:'thán từ',phrase:'cụm từ'};
const POS_SUF=['tion','sion','ation','ment','ness','ity','ance','ence','er','or','ist','ant','ent','ship','al','able','ible','ful','less','ous','ive','ic','ly','ize','ise','ify','ate','en','ing','ed','y'];
function posFam(w){if(typeof TVL==='undefined'||!TVL||!w||w.length<4)return [];w=w.toLowerCase();const st=new Set([w]);for(const s of POS_SUF)if(w.endsWith(s)&&w.length-s.length>=4){const b=w.slice(0,-s.length);st.add(b);st.add(b+'e');if(b.endsWith('i'))st.add(b.slice(0,-1)+'y')}
const out=[];for(const k of Object.keys(TVL)){if(k===w||k.includes(' '))continue;for(const b of st){if(b.length<4)continue;if(k===b||POS_SUF.some(s=>k===b+s||k===b.replace(/e$/,'')+s)){out.push(k);break}}if(out.length>=6)break}return out}
function posMore(it,p){const m=POS_MORE[p];if(!m)return '';const ex=it.ex&&it.w?esc(it.ex).replace(new RegExp('\\b('+it.w.replace(/[^a-z-]/gi,'')+'\\w*)','i'),'<b>$1</b>'):'';const fam=/^(noun|verb|adjective|adverb)$/.test(p)?posFam(it.w):[];
return `<details class="pmore"><summary>Xem thêm về ${esc(POS_TEN[p]||p)}</summary>
<p class="pm-h">Vị trí trong câu</p><ul>${m.vt.map(x=>`<li>${x}</li>`).join('')}</ul>
<p class="pm-h">Dấu hiệu nhận biết</p><p>${esc(m.dh)}</p>
<p class="pm-h">Bẫy hay gặp ở Part 5</p><p>${esc(m.bay)}</p>
${ex?`<p class="pm-h">Trong câu ví dụ</p><p>${ex}</p>`:''}
${fam.length?`<p class="pm-h">Cùng gốc có trong từ điển</p><p>${fam.map(k=>`${esc(k)} <span class="note">(${esc(POSV(posL(TVL[k].pos)[0]||'').split(' · ')[0]||'')})</span>`).join(' · ')}</p>`:''}</details>`}
tvInfo=(o=>(it,kind)=>{o(it,kind);if(kind!=='pos'||!it)return;const el=document.getElementById('tvi');if(!el)return;const ps=posL(it.pos);
el.querySelectorAll('.box > div').forEach((d,i)=>{if(ps[i]&&!d.querySelector('.pmore'))d.insertAdjacentHTML('beforeend',posMore(it,ps[i]))})})(tvInfo);
