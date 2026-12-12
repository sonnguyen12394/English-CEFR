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

## Giai đoạn 2 (Sổ luyện v89, 11/12/2026)
- 540 câu Part 5 của Đề 9–26 (đã điền đáp án). Mỗi câu 2 bài liền: (1) loại từ từng chữ, 8 nút; (2) vai trò từng cụm, 5 nút (Cụm danh · Cụm động · Cụm giới · Cụm tính/trạng · Từ nối). Sai thì hiện loại đúng + lý do ngắn, đi tiếp. Câu không sai chỗ nào mới tính xong (+1 🎯); câu sai sẽ gặp lại sau các câu khác.
- "Từ nối" thay cho "Vế câu" đã bàn: cụm phẳng không chứa được cả vế câu; từ nối đánh dấu chỗ mở vế (vẫn phân biệt Because of + cụm danh / Because + vế câu).
- Mở khi nắm 39/39 dạng giai đoạn 1 (vào từ màn 🧩 → nút 🏷️ Giai đoạn 2).
- Câu đề + nhãn (xg.json) CHỈ ở Sổ luyện, không vào repo. Repo có: KHUON-GD2.md (luật 1–44), kiem-gd2.cjs, gan-xg.cjs (dấu 🏷️XG), thu-xg.cjs.
- Quy trình: máy tách chữ → lô thử Đề 9 + 17 (Sonnet) → Opus soát 60/60: KHÔNG ĐẠT lần 1 (1,5% chữ sai, do luật chốt sau) → sửa + luật 15–31 → 4 thợ Sonnet gắn 480 câu → Opus soát (effort high) 4 đề mẫu + mọi chữ gắn lệch: 3/1830 chữ sai, ĐẠT → áp 36 sửa + luật 32–44.

## Giai đoạn 2 trong màn Đề (Sổ luyện v90, 12/12/2026)
- Người sáng lập: "Gd2 tôi muốn bỏ thêm vào đề sau phần ngữ pháp". Màn 🗺 Chinh phục đề có thêm bước 4 "Xếp loại từ câu Part 5" (sau Học ngữ pháp, trước Luyện 100 câu). Bước xong khi mọi câu Part 5 của đề (~30 câu) đúng cả 2 bài; nút quay về là "‹ Đề N".
- Trong đề KHÔNG đòi nắm 39 dạng giai đoạn 1 (để không chặn đề); lối vào cũ từ 🧩 vẫn giữ khoá 39 dạng.
- Đề đã luyện / thi trước khi có bước này: đánh dấu `st.xgCu`, bước tính qua, làm thêm lúc nào cũng được (giống bước Cụm).
- Tệp: `gan-xg-de.cjs` (dấu 🏷️XGDE, gắn sau gan-xg.cjs), `thu-xg-de.cjs`. Chưa kiểm trên iPhone.

## 🧩 Loại từ trong Từ điển — thay giai đoạn 1 cũ (Sổ luyện v91, 12/12/2026)
- Người sáng lập: "đầu tiên tôi muốn bỏ vào từ điển chức năng này. Thứ 2 là chỉ làm về loại từ đó thôi, ví dụ chọn mục trạng từ thì sẽ có các chỗ đứng khác nhau và mỗi chỗ đứng ý nghĩa ra sao". Chốt: cả 2 bài; thay hẳn bản xếp cả câu.
- 📖 Từ điển › mục "Loại từ": 13 loại, 39 chỗ đứng. Chọn 1 loại → xem các chỗ đứng (mẫu, ví dụ, ý nghĩa) → luyện chỉ loại đó, xen kẽ các chỗ đứng.
- Mỗi câu: bài 1 chạm khe ＋ đặt từ đích (chấm theo `s`, hiện "Cũng đúng" nếu có nhiều khe); bài 2 chọn từ đích đang ở chỗ đứng nào (chấm theo `d`). Đúng cả 2 bài ở 3 câu khác nhau liền = nắm chỗ đứng (S.vtv). Loại có 1 chỗ đứng chỉ có bài 1.
- Nắm 39/39 → mở giai đoạn 2 (vẫn vào từ màn Loại từ). Bước giai đoạn 2 trong màn Đề không đòi điều kiện này. Huy hiệu 🧩 đếm S.vtv. Lối vào cũ (➕ Thêm) đã bỏ; nút trong ô "Xem thêm" dẫn tới chỗ đứng của loại đó.
- Dữ liệu `vt.json` (244 mục, khuôn KHUON-VT.md, máy kiểm kiem-vt.cjs): Sonnet gắn → Opus soát 244/244: 0 lỗi nặng, ĐẠT; áp 4 sửa + luật 11–14.
- Tệp: `gan-vt.cjs` (dấu 🧩VT, gắn sau gan-xg-de.cjs), `thu-vt.cjs`. Chuỗi dựng: … gan-xg.cjs → gan-xg-de.cjs → gan-vt.cjs. Chưa kiểm trên iPhone.
