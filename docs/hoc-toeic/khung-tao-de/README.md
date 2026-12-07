# Trang "Khung tạo đề TOEIC" (artifact riêng tư)

Dựng: chép thư mục này ra cạnh `so-luyen/v2/`, chạy `node build.mjs` (đọc 2 tệp khuôn trong docs, chép de9–19.json + tu-loi.json) → `khung-tao-de.html`, đăng kèm các tệp đề. Đề 9–16 là đề ETS riêng tư: KHÔNG đưa tệp đề vào repo, trang phải giữ riêng tư.

## Máy kiểm đề mới (thêm 5/12/2026, sau soát lần 2 Đề 17–20)
Chạy từ thư mục này. Đề nguồn là JSON {p5, p6, p7} theo mục 6 của `docs/KHUON-SOAN-DE-DOC.md`; mỗi đoạn Part 6 / bộ Part 7 có trường `tinh` (nhãn tình huống tiếng Anh: việc · chủ đề · chi tiết phụ).
1. `node dan-de.mjs` — in những gì Đề 17–20 đã dùng (tình huống, họ, vị trí câu chèn, đáp án Part 5).
2. `node dan-de.mjs phieu.json` — kiểm **phiếu dàn đề** trước khi soạn chữ nào (19 nhãn tình huống, tên, vị trí câu chèn, đáp án Part 5 dự kiến).
3. `node kiem.mjs de.json --de N [--cu ban-cu.json] [--so de-khac.json …]` — khuôn ETS + cơ cấu + gần trùng kho app + luật mới (`luat-moi.mjs`, mã `M-…`). Thoát 1 khi có lỗi. `--cu` bắt chữ đã bỏ khỏi đề mà còn trong lời giải.
4. `node chuyen.mjs de.json N out.json phieu.txt` — đổi sang khuôn Sổ luyện + phiếu giải mù; `node kb.mjs out.json kb.txt` — phiếu che bài.
5. Xong đề: `node bang-chung.mjs 17=deA.json … N=de-moi.json` dựng lại `bang-chung.json` (nhãn của đề cũ ở `nhan-cu.json`).
6. `node ap-sua.mjs de.json sua.json [--thu]` — áp danh sách sửa JSON của thợ soát (câu, trường, chữ cũ, chữ mới); báo chỗ không áp được; giữ bản cũ `de.truoc-sua.json` để chạy `kiem.mjs --cu`.
7. `kiem.mjs … --chot` khi đề đã chốt và đã viết lời giải; trước đó lời giải chưa cần, nhưng Part 7 cần bảng sự thật `sai`. `chuyen.mjs … chon` ra phiếu giải mù bỏ Part 5 từ vựng.
8. `node thiet-ke.mjs N` — bốc bản thiết kế đề mới theo 8 đề ETS (`thiet-ke-ets.json`, dựng lại bằng `node do-ets.mjs <thư mục đề ETS> nhan.jsonl…` trên máy có đề ETS riêng tư); `kiem.mjs … --tk thiet-ke-N.json` so đề với thiết kế.
Quy trình đầy đủ: mục 4b của `docs/KHUON-SOAN-DE-DOC.md`.
Bảng chung chỉ có tóm tắt (tên, tiêu đề, nhãn), không có nội dung đề.

## Từ Đề 24 (7/12/2026): làm đề bằng `lam-de.mjs`
- `lam-de.mjs <khoi|gop|cham|sua|chot|luat|dang> NN S [X]`: mọi việc máy của một đề mới, mỗi bước 1 lệnh, chỉ in kết luận (gợi ý luật Part 5–6 tự động, phiếu thử lại chỉ gồm bài có câu đã sửa, thử trang bằng `thu-trang.cjs`). Thứ tự và lời giao thợ: `LOI-GIAO.md`.
- `PHIEU-SOAN.md`: phiếu gọn cho thợ soạn (~1.500 chữ) thay việc đọc cả `docs/KHUON-SOAN-DE-DOC.md`.
- `bang-chung.mjs --them N=de.json`: thêm một đề vào bảng chung mà không cần đề nguồn các đề trước.

## Từ Đề 22
- `LOI-GIAO.md`: chuẩn bị phiên mới (tải Sổ luyện về scratchpad) + lời giao mẫu cho 5 thợ + bước đưa lên Sổ luyện.
- `srv.cjs`: máy chủ thử trang (`node srv.cjs <thư mục> `, cổng 8766). `tpl.html`, `build.mjs` đã có Đề 21.
- Script từ điển Sổ luyện ở `docs/hoc-toeic/tudien/` (bản mới nhất sau Đề 21; `nhap-mau.mjs` đổi NN).
