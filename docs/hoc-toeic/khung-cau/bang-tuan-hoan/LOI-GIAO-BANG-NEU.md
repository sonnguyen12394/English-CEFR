# Lời giao: làm bảng ngữ pháp như bảng nêu chi pháp (21/12/2026)
Dán nguyên khối dưới vào một phiên Claude mới (Opus, effort high).

```
Vai: nhà ngôn ngữ học tiếng Anh + giáo viên luyện TOEIC + nhà thiết kế thông tin.

MỤC TIÊU
Hoàn thiện "Bảng câu" (Khung câu) thành một bảng ngữ pháp tiếng Anh 0 → 990 TOEIC có tính chất như bảng nêu chi pháp:
- một hình chứa toàn bộ hệ thống;
- vị trí mang nghĩa;
- nhớ được bằng hình;
- luyện ngay trên bảng.
Đạt bộ tiêu chí BN1–BN11 trong docs/hoc-toeic/khung-cau/bang-tuan-hoan/TIEU-CHI-BANG-NEU.md.

ĐỌC TRƯỚC (theo thứ tự)
1. CLAUDE.md và .claude/CLAUDE.md (luật repo, bảng chọn thợ).
2. docs/hoc-toeic/khung-cau/bang-tuan-hoan/TIEU-CHI-BANG-NEU.md: tiêu chí và chấm hiện trạng.
3. docs/hoc-toeic/khung-cau/bang-tuan-hoan/LO-TRINH-NGU-PHAP.md: 69 bài, 8 tầng, 11 ô, câu xương sống, ngoặc, chế độ Sách.
4. Mã giao diện: scratchpad bct-app/ui.js, ui.css; dựng trang bằng bct-app/inject.py. Nếu scratchpad đã mất thì hỏi tôi trước khi dựng lại.

CÁC BƯỚC (dừng chờ tôi duyệt ở mỗi chỗ ghi DỪNG)
B1. Căn cứ (BN9, BN1)
  - Tra English Grammar Profile (Cambridge) và danh mục ngữ pháp TOEIC Part 5–6. Ghi nguồn, năm.
  - Lập bảng đối chiếu: điểm ngữ pháp có nguồn → bài nào trong 69 bài → ô nào → tầng nào.
  - Báo: điểm thiếu bài, bài không có nguồn, 10 bài "✚ chưa có luật".
  - DỪNG: đưa danh sách đề xuất thêm / gộp / bỏ bài và đề xuất có đổi 11 ô hay 8 tầng không.
    Ưu tiên KHÔNG đổi cấu trúc, trừ khi có nguồn và lý do rõ.
B2. Khoá cấu trúc
  - Áp các thay đổi đã duyệt.
  - Ghi nguồn cho từng ô và từng tầng vào LO-TRINH-NGU-PHAP.md.
  - Từ đây cấu trúc chỉ đổi khi có lý do ghi trong tài liệu.
B3. Lấp nội dung (BN1, BN10)
  - Soạn luật cho các bài "✚": phiên chính làm 2–3 mẫu, thợ soan-theo-khuon soạn phần còn lại, thợ soat-lai soát ≥ 10%.
  - Chạy lại tu-theo-bai-v4.py nếu số bài đổi.
B4. Luyện trên bảng (BN7). Thiết kế ≥ 3 dạng câu hỏi bắt CHẠM VỊ TRÍ trên hình Sách:
  (a) "Bài nào dạy …?" → chạm vòng bài;
  (b) "Từ X đứng ở ô nào?" → chạm hàng ô;
  (c) "Câu này thiếu phần nào?" → chạm ô thiếu trong câu xương sống;
  (d) "Tầng N mở thêm những ô nào?" → chạm nhiều hàng.
  - Chấm đúng / sai, lưu lỗi theo ô để biết ô yếu.
  - DỪNG: cho tôi xem bản mẫu 1 dạng trước khi làm đủ.
B5. Giao diện (BN5, BN11): theo luật thiết kế trong .claude/CLAUDE.md
  (design-critique → frontend-design / design-system → ux-copy → accessibility-review).
  - Chụp Chromium 375 px sáng / tối. Ghi "chưa kiểm trên iPhone".
B6. Kiểm và báo
  - Chấm lại BN1–BN11, bảng Trước → Sau.
  - Hướng dẫn tôi tự đo BN8: vẽ lại khung sau 1 tuần.
  - Commit tài liệu, đăng Artifact. Không commit nội dung Sổ luyện (từ điển, tu-bai*.json).

RÀNG BUỘC
- Trả lời tiếng Việt, câu ngắn. Phản biện thẳng nếu ý tôi sai.
- Không chép nội dung có bản quyền (Oxford, ETS) vào repo. English Grammar Profile chỉ dùng để đối chiếu danh mục, không chép nguyên văn.
- Đổi luật đo (📘 Học / 🔁 Nhớ / Thi chuyển cấp) phải hỏi tôi.
- Mỗi bước báo: việc nào giao thợ nào, model, effort, kết quả soát.
- Tiêu chí xong: BN1, BN2, BN3, BN5, BN6, BN7, BN9, BN10 đạt. BN8, BN11 ghi rõ "cần người / máy thật".
```

## Chọn thợ cho lời giao này
| Bước | Ai làm | Model | Effort |
|---|---|---|---|
| B1 tra cứu + đối chiếu | Phiên chính | Opus | high |
| B1 soát bảng đối chiếu | soat-lai | Opus | high |
| B2 khoá cấu trúc | Phiên chính | Opus | high |
| B3 soạn luật bài ✚ | Phiên chính (mẫu), soan-theo-khuon (phần còn lại) | Opus / Sonnet | high / medium |
| B3 soát | soat-lai | Opus | medium |
| B4–B5 luyện trên bảng, giao diện | Phiên chính | Opus | high |
| Chạy script, chụp màn | tho-may | Haiku | low |
