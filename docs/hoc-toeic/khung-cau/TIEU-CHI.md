# Khung câu: "bảng nêu" cho ngữ pháp (Sổ luyện bản 158, 18/12/2026)

Ý tưởng (người sáng lập): giống Bảng nêu chi pháp — một bảng thấy cả hệ thống, dùng được nhiều cách. Ngữ pháp = cách dựng một câu: **ô nào · dạng gì · thứ tự / nối**.

## Cấu trúc
6 khối theo thứ tự câu, 18 ô, 71 luật (mỗi luật đúng 1 ô). Màu khối = màu loại từ có sẵn của app.
- NỐI & MỆNH ĐỀ (15): N1 liên từ · giới từ nối (9) · N2 mệnh đề đặc biệt (5) · N3 nối cả đoạn (1)
- CỤM DANH TỪ (26): C1 hạn định · lượng từ (6) · C2 trước danh từ (5) · C3 danh từ chính (6) · C4 đại từ (4) · C5 sau danh từ (5)
- CỤM ĐỘNG TỪ (16): V1 có động từ · hòa hợp (2) · V2 thì (7) · V3 sau trợ động từ (2) · V4 bị động · dạng (3) · V5 giả định · sai khiến (2)
- SAU ĐỘNG TỪ (9): S1 khung động từ (2) · S2 sau be / seem, so sánh (4) · S3 mệnh đề tân ngữ (1) · S4 từ đi kèm (2)
- TRẠNG NGỮ (3): T1 giới từ · trạng từ
- NGHĨA (2): ô nào cũng gặp (giống Níp-bàn đứng riêng trên bảng chi pháp)
Bảng xếp trong `kc-ban-dau.js` (bản đầu; bản đang chạy có thêm nhãn ngắn KCS và bản đồ gọn).

## Cách dùng (một bảng, nhiều cách)
Bản đồ gọn (mỗi luật 1 chấm nhãn ngắn) · danh sách chi tiết · bấm luật xem giải thích · tìm luật · tô theo Đã nắm / Lỗi của tôi (từ Nắm từ điển + Khung câu) · Luyện 10 câu: chỗ trống → ô → đáp án (cách nghĩ Part 5), luật → ô, ô → luật (chọn đủ). Từ một luật: luyện riêng chỗ trống của luật đó.

## Bộ tiêu chí (ý kiến của Claude; bản đồ khái niệm: Nesbit & Adesope 2006)
| Mã | Tiêu chí | Cách đo | Ngưỡng | Bắt buộc? | Bản 158 |
|---|---|---|---|---|---|
| KC1 | Mỗi luật gắn đúng 1 ô | Máy đếm 71/71; người soát chỗ xếp | 100%, soát độc lập ≥ 95% hợp lý | Có | 71/71 · chưa soát độc lập |
| KC2 | Thứ tự khối theo trật tự câu | Có / không | Có | Có | Có (Trạng ngữ đặt cuối vì đứng nhiều chỗ) |
| KC3 | Câu mẫu đúng ngữ pháp, tô đúng khối | Đọc | Đúng | Có | Đạt |
| KC4 | ≥ 3 cách dùng trên cùng bảng | Đếm | ≥ 3 | Có | 6 |
| KC5 | Tô theo trạng thái nắm / lỗi | Có / không | Có | Có | Có |
| KC6 | iPhone: không tràn ngang, vùng bấm ≥ 44 px, sáng / tối | Playwright 375 px | Đạt | Có | Đạt (Chromium; chưa kiểm trên iPhone) |
| KC7 | Bản đồ gọn thấy cả 71 luật trong ≤ 2 màn hình | Đo px | ≤ 1.400 px | | ~1.650 px: gần đạt |
| KC8 | Không soạn câu mới (ngoài 1 câu mẫu) | Đếm | 0 | Có | Đạt (câu luyện lấy từ 1.170 câu đã soát 6 lượt) |
| KC9 | Đúng bước 1 (chỗ trống → ô) tăng sau 2 tuần | Số liệu `S.kc.lg` | +20 điểm % | | Chưa đo được: cần người dùng thật |

Chỗ xếp còn bàn được: g:sauV (trạng từ sau động từ / giữa trợ động từ) để ở Trạng ngữ; so sánh hơn / bằng ở S2 nhưng so sánh nhất ở C2; cn:tg (when / during) ở N1 dù "during + N" là giới từ.
