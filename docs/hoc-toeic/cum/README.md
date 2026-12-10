# Cụm từ (collocation) trong Sổ luyện TOEIC (8/12/2026)

Mục 📖 Từ điển → **Cụm từ**: 476 cụm, 48 nhóm, 5 loại (VN động từ + danh từ 170 · AN tính từ + danh từ 102 · NN danh từ ghép 70 · RA trạng từ 49 · GT cụm giới từ 85).
Học mỗi lượt 5 cụm: (1) nối cụm ↔ nghĩa; (2) chọn từ đi kèm điền câu (4 phương án, kiểu Part 5). Đúng cả 2 ngay lần đầu = thuộc (`S.cm`). Sai → 🔁 Ôn `cm:<cụm>`. Câu đề làm sai có cụm chưa thuộc → tối đa 2 cụm vào Ôn (`revQ`, `cmIn`).

- `KHUON.md` khuôn soạn, `mau.json` 10 mẫu đã duyệt, `kiem-cum.mjs <tệp> --de <so-luyen/v2>` máy kiểm (khuôn, trùng cụm, chép ≥ 7 từ liền của đề).
- `col.json` dữ liệu (trang tải `col.json`). Nguồn: 315 ứng viên rút từ lời giải Đề 7–24 (chỉ giữ cụm + số đề, câu đều viết mới) + cụm công sở bổ sung. AI soạn, chưa người thật kiểm.
- `khoi-cum.js` mã gắn vào trang bằng `gan.cjs <so-luyen-toeic.html>`; `thu-cum.cjs <thư mục> <thư mục ảnh>` thử luồng bằng Chromium (không thay iPhone).
- Quy trình đã chạy: 2 thợ Sonnet medium soạn (VN+RA, AN+NN+GT) → máy kiểm 0 lỗi → thợ Opus đọc HẾT 483 cụm: lỗi nặng 30 (6,2%, đạt < 10%), 66 mục sửa (`sua.json`), bỏ 7 cụm trùng / tự do. Nhóm trạng từ yếu nhất: nhiễu trạng từ dễ thành 2 đáp án → dùng nhiễu cùng gốc khác loại từ (strong / strength).
- Lần sau thêm cụm: soạn theo khuôn, `kiem-cum.mjs`, soát, gộp vào `col.json`.

## 4 lớp (9/12/2026)
Mỗi cụm thêm `kh` khuôn, `dk` dạng khác, `nk` cách nói khác (Part 7), `tr` lỗi cần tránh, `s2/w2/o2/s2Vi` câu điền dạng khác. Lượt học: thẻ học → nối nghĩa → điền câu dạng khác → nối cách nói khác; thuộc = đúng cả 3 bước. Ôn có gợi ý dùng câu `s`, ≥ 3 ngày dùng `s2`.
Soạn: 2 thợ Sonnet medium → máy kiểm `--lop` 0 lỗi → thợ Opus soát 60/476 (13%): nặng 3/60 = 5% (đạt), 21 sửa (`sua-lop.json`). Nhược điểm đã biết: nhiễu nhóm danh từ ghép còn dễ loại; nhiều `tr` là nhầm chính tả hơn là lỗi dịch.

## Cụm của đề (10/12/2026)
Chinh phục đề có bước ② Cụm (Từ → Cụm → Ngữ pháp → Luyện → Thi). Cụm của đề k = `de` (gắn tay) ∪ `dm` (máy dò). `do-de.cjs <so-luyen/v2> ghi` dò chặt: từ liền nhau; chỉ động từ đầu cụm VN được chia và chen ≤ 2 mạo từ / sở hữu; danh từ cuối được thêm s; cụm giới từ / tính từ khớp đúng chữ (loại "closed to traffic", "takes 25 minutes", "closest in meaning to"). Mỗi đề 16–44 cụm (Đề 9: 23). Trước khi dò chặt, cách dò cũ (`cmIn`) báo nhầm ~8%.
Người học đã qua bước Ngữ pháp / Luyện trước khi có bước Cụm (`st.cmCu`) được tính là đã qua, vẫn học thêm được. Mã: `cmDeL`, `cmDe` cuối `khoi-cum.js`; sửa `deView` ở `buoc-de/gan-buoc.cjs` (dấu 🪜CỤM). Khối cụm trong trang không có dấu: thay bằng cách tìm nguyên văn bản cũ của `khoi-cum.js` rồi thay bản mới.
