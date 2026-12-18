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

## Bản 159: lăng kính Ma trận + bước 0
- Nút "Xếp theo: Theo câu | Ma trận". Ma trận: hàng = 6 khối câu, cột = kiểu 4 phương án (A loại từ 18 · B dạng động từ 22 · C đại từ / hạn định 14 · D nối / cấu trúc 12 · E nghĩa 5). Bảng cột `KCK` trong trang.
- 16 / 30 ô trống: hai trục liên quan chặt (nhìn phương án gần như biết ô) — đó là điều muốn dạy.
- Luyện chỗ trống: Bước 0 nhìn 4 phương án → chọn cột · Bước 1 chọn ô · Bước 2 chọn đáp án. Log `c0`, `c1`, `c2` trong `S.kc.lg`.
- Biết trước: câu có phương án lẫn loại từ và dạng động từ (implement / implementation / implemented / implementing) vẫn chấm theo cột của luật (B) — có thể gây tranh cãi; xem số liệu c0 sai theo luật để chỉnh.
- Ma trận dài ~2.100 px cả dọc lẫn ngang (khung app rộng tối đa ~688 px, mỗi ô 1 chấm / hàng). KC7 chưa đạt cho lăng kính này.
- Chụp Chromium 375 px dọc, 844 px ngang; 0 lỗi trang; vùng bấm ≥ 44 px. Chưa kiểm trên iPhone.

## Bản 160 (18/12/2026): Bảng nêu ngữ pháp
Người sáng lập: bảng phải giúp nhớ CÔNG THỨC để áp dụng nhanh, như bảng nêu chi pháp; bản đồ ô / ma trận chấm luật không làm được việc đó.
- 1 bảng: hàng = tín hiệu quanh chỗ trống (38 hàng, 5 dải), cột = kiểu 4 phương án (5 cột, như bước 0), ô = điền gì (49 ô). Xếp đủ 71 / 71 luật, 0 luật lọt (`bang-neu.js`, mảng KBN).
- Cách dùng: tra xuôi (bấm ô → công thức `ct` của từ điển ngữ pháp + 1 câu mẫu + luyện luật), tra ngược (bấm tên cột → chỉ còn cột đó), che ô để tự nhớ, "Thử 10 ô" (hàng × cột → chọn ô, ghi `bn` vào S.kc.lg).
- Màn < 700 px: mỗi hàng chỉ hiện ô có nội dung kèm nhãn cột (không kéo ngang); ≥ 700 px: lưới đủ 5 cột.
- Đo (Chromium, chưa kiểm trên iPhone): rộng 375 không tràn, mọi nút ≥ 44 px, bảng cao ~2.900 px dọc / ~2.100 px ngang; lọc 1 cột thì ngắn hơn nhiều.
- Chưa làm: tìm từ (gõ "avoid" → sáng hàng), tô màu nắm / lỗi trên ô, nối bước 0 / 1 của Luyện vào hàng × cột của bảng.
