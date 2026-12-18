# Thử bot học Khung câu (bản 159, 18/12/2026)

Dữ liệu: 71 luật, 19 ô, 1.170 câu (lotrinh.json, không commit). Script: `thu-bot-trich.cjs` (trích từ trang), `thu-bot-phieu.py` (phiếu mù 71 câu, mỗi luật 1 câu, seed 7), `thu-bot-mo-phong.py`.

## 1. Giải mù (thợ giai-mu, Sonnet medium; không xem đáp án)
| Bước | Lệch máy | Luật lệch | Nguyên nhân |
|---|---|---|---|
| 0 kiểu câu | 7/71 (10%) | g:gioi, nh:vdang, ct:sothat, ct:dk, ct:dao, n7:dn, n7:ng | Máy chấm theo cột của LUẬT; bộ 4 phương án lại thuộc cột khác (vd. 4 dạng động từ nhưng luật ở cột Loại từ; Should/Were/Unless/Had xếp B) |
| 1 ô | 9/71 (13%) | g:gioi, g:truocA, dt:ing, nh:edng, cn:them, ct:sothat, ch:J, ch:NN, n7:p6 | Ô gán theo LUẬT, nhưng chỗ trống của từng câu nằm chỗ khác (vd. luật Part 6 nhưng chỗ trống là thì; "felt ___" không phải trước danh từ) |
| 2 đáp án | 0/71 | – | Câu đã soát 6 lượt |

14/71 câu (20%) có ít nhất 1 bước người giỏi chọn khác máy → nguy cơ "sai oan".

## 2. Mô phỏng người học (mô hình nhớ, không phải người thật)
Mỗi lượt 10 câu (~6 phút). "Nhớ bền" = độ bền ≥ 30 ngày, nhớ ≥ 80%.

| Cách chọn luật | Mô hình nhớ | Lượt/ngày | 80% luật nhớ bền | 95% | Gặp hết 1.170 câu |
|---|---|---|---|---|---|
| Ngẫu nhiên (hiện tại) | nhẹ | 1 | ngày 167 | 402 | không (2 năm) |
| Ngẫu nhiên | khắt | 1 | – | – (50% ở ngày 393) | không |
| Ưu tiên chưa học → đến hạn | nhẹ | 1 | 66 | 78 | 532 |
| Ưu tiên | khắt | 1 | 151 | 172 | 534 |
| Ưu tiên | khắt | 2 | 72 | 93 | 251 |

## 3. Kết luận
- Khung câu làm tốt bước 2; bước 0 / 1 cần chấm theo TỪNG CÂU, không theo luật.
- Chọn luật ngẫu nhiên chậm gấp 2–5 lần so với ưu tiên đến hạn.
- Luyện Khung câu không ghi vào "Đã nắm" (chỉ Nắm từ điển đổi r) → không tính tiến độ.
- Khung câu chỉ phủ 71 luật ngữ pháp; từ vựng vẫn do Nắm từ điển.
