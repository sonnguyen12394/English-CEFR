/* Làm theo vòng (người sáng lập 10/12/2026): trong Học từ, Cụm, Ngữ pháp của đề, mục làm sai KHÔNG quay lại ngay; đi hết mọi mục của vòng rồi mới làm lại nhóm sai (vòng 2), nhóm sai của vòng 2 làm ở vòng 3… Luyện 100 câu đã chạy theo vòng từ trước (st.lp). Thi không áp dụng.
   v = {n: số vòng, s: {khoá đã làm trong vòng này: 1}, t: số mục của vòng (từ vòng 2)} lưu trong djS(đề).vgT / vgC / vgG. */
function vgL(v,L,key){let R=L.filter(x=>!v.s[key(x)]);if(!R.length){v.n=(v.n||1)+1;v.s={};v.t=L.length;R=L}return R}
const vgTag=(v,u)=>v&&v.n>1?`Vòng ${v.n} · làm lại ${v.t} ${u} sai · `:'';
