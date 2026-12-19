# Bảng tuần hoàn câu: thử bằng bot (19/12/2026)

Ý tưởng (Claude): mọi chỗ trống Part 5 rơi vào 1 trong 9 "phím" có thứ tự cố định trong câu; phím cho biết LOẠI từ, 6 luật cho biết DẠNG. Phân tầng theo ý người sáng lập: tầng 0 Nối · Chủ ngữ · Vị ngữ → tầng 1 chín phím → tầng 2 luật / ô con → tầng 3 danh sách từ (chưa làm).

Thẻ: `THE.md` (9 phím + 6 luật + 4 ô con, 1 trang). Bản mẫu: `mau.html`.

## Cách thử
Thợ giai-mu (Sonnet medium) chỉ đọc thẻ, giải 71 câu (mỗi luật 1 câu), ghi "thẻ đủ" chỉ khi một dòng của thẻ quyết định được.

| Lượt | Thẻ | Bộ câu | Thẻ đủ | Đúng khi thẻ đủ |
|---|---|---|---|---|
| 1 | v1 (5 luật) | bộ A (seed 7) | 46 / 71 (65%) | 46 / 46 |
| 2 | v2 (+ L6 "Ai làm?" + vá ô con theo lượt 1) | bộ B, câu MỚI chưa dùng để sửa thẻ (seed 99) | 45 / 71 (63%) | 45 / 45 |

## Đọc kết quả
- Thẻ 1 trang quyết định ổn định khoảng 2/3 câu ngữ pháp, chưa sai câu nào khi nó quyết định (91 / 91).
- Vá theo lỗi lượt 1 KHÔNG tăng độ phủ trên câu mới (65% → 63%): phần còn lại là danh sách từ chức năng (a few, neither, now that, as a result, such … that, less / fewer, only after…) và từ vựng (cụm cố định, chọn theo nghĩa). Luật không thay được danh sách → cần tầng 3 "danh sách từ" sau mỗi ô con.
- Chỗ thẻ cần nói rõ: by the time + hiện tại (→ will have V3), cách chọn that / what / whether, hòa hợp với not only … but also.
