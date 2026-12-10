# Làm theo vòng (10/12/2026)

Người sáng lập: "từ sai làm ở cuối, sau khi đi hết cả nhóm; 1000 từ sai 200 thì làm lại 200, sai 50 thì làm lại 50…". Áp cho Học từ, Cụm, Ngữ pháp của đề; Luyện 100 câu đã chạy theo vòng từ trước (`st.lp`); Thi không áp.

- Mỗi đề lưu `vgT` (từ), `vgC` (cụm), `vgG` (ngữ pháp) = {n vòng, s mục đã làm trong vòng, t số mục của vòng}. `vgL` chọn mục chưa thuộc và chưa làm trong vòng; hết thì sang vòng n+1 với đúng các mục còn sai. Đầu màn ghi "Vòng 2 · làm lại N từ sai".
- Mục sai vẫn vào 🔁 Ôn như cũ. Ngữ pháp bỏ "làm thêm 1 câu khác ngay".
- `vong.js` + `gan-vong.cjs <so-luyen-toeic.html>` (Học từ, Ngữ pháp sửa thẳng trang, dấu 🔄); Cụm sửa trong `cum/khoi-cum.js`. `thu-vong.cjs <so-luyen/v2> <thư mục ảnh>` thử bằng Chromium (không thay iPhone).
- Từ điển (Học từ chung, Cụm theo nhóm) vẫn như cũ: chỉ áp trong Chinh phục đề.
