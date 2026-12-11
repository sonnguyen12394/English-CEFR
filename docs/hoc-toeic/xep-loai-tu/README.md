# 🧩 Xếp loại từ (Sổ luyện v88, 11/12/2026)

Người sáng lập: "hay nhầm việc sắp xếp các loại từ trong câu". Chốt: giai đoạn 1 = ý 4 (khuôn) + ý 3 (xếp câu tô màu) để thuộc lý thuyết; giai đoạn 2 (chưa làm) = câu Part 5 trong đề đã điền đáp án, mỗi câu 2 bài: gắn loại từ từng chữ rồi gom cụm (Cụm danh / động / giới / tính-trạng / Vế câu), mở khi nắm 39/39 dạng, thử 2 đề trước.

## Giai đoạn 1
- 39 dạng vị trí = `vt` trong POS_MORE (ô "Xem thêm về …"), `dang.json`. Kho `xep.json`: 239 câu (6–7 câu / dạng).
- Mỗi dạng: câu 1 có khuôn loại từ (chữ không màu), câu 2–3 chữ tô màu + nhãn (không khuôn). Đúng 3 câu khác nhau liền = nắm dạng; sai → chuỗi về 0, làm lại dạng đó.
- Chấm theo THỨ TỰ LOẠI TỪ (chữ cùng loại đổi chỗ vẫn đúng, kèm "câu gốc tự nhiên hơn"); nấc khuôn thì phải khớp đúng khuôn.
- Vào: ➕ Thêm → 🧩 Xếp loại từ; hoặc nút "🧩 Luyện xếp vị trí …" trong ô lý thuyết loại từ. Câu đúng đếm vào thanh 🎯; huy hiệu 🧩 5 / 10 / 20 / 39 dạng.
- Lưu: S.xlk (chuỗi), S.xlu, S.xlv (đã nắm), S.xlc.

## Quy trình đã chạy
Khuôn + 5 mẫu (phiên chính) → 3 thợ Sonnet medium soạn 234 câu (máy kiểm `kiem.cjs` đạt) → Sonnet giải mù 239 câu (222 xếp trùng thứ tự gốc; phần lệch chủ yếu đổi chữ cùng loại → đổi cách chấm) → Opus soát 239/239: ĐẠT (lỗi nặng 15/239), đã sửa hết A–G + 4 câu gần trùng; luật 11–16 thêm vào KHUON.md.

Tệp: `KHUON.md`, `mau.json`, `dang.json`, `xep.json`, `kiem.cjs`, `gan-xep.cjs` (dấu 🧩XL, gắn sau kpi-ngay), `thu-xep.cjs`, `thu-vao.cjs`. Chưa kiểm trên iPhone.
