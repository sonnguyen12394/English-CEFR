# Bàn câu: thử bằng bot (18/12/2026)

Khung "Bàn câu": một câu có sẵn, nhiều núm (N9 chọn công thức · N1 chọn mảnh công thức · N2 dạng từ · N5 xếp câu có bẫy · N6 nghe rồi xếp; ngữ pháp N1g / N5g). Không soạn câu mới.

## 1. Máy sinh câu hỏi (`sinh.py <thư mục Sổ luyện> bc.json`)
- Mục: 5.117 từ · 11.289 cách dùng · 71 luật. Mọi mục có ít nhất 1 núm dựng câu (N5/N6).
- Câu hỏi: N6 16.406 · N5 11.289 · N9 11.140 · N1 4.408 (39% cách dùng) · N2 1.723 từ (cần ≥ 2 từ cùng họ) · ngữ pháp 1.170 × 2.

## 2. Giải mù 100 câu ngẫu nhiên (thợ giai-mu, Sonnet medium, không xem đáp án)
| Núm | Câu | Có ≥ 2 đáp án đúng / cách xếp khác | Lệch khoá |
|---|---|---|---|
| N1 chọn mảnh | 25 | 3 (12%): hope of/for, involved in/with, beneficial for/to | 0 |
| N9 chọn công thức | 25 | 1 (nhãn gần trùng) | 1 (nhãn "N minus N" vs "A minus B") |
| N2 dạng từ | 25 | 0 | 0 |
| N5 xếp câu | 15 | 5 (33%): trạng ngữ đổi chỗ, bỏ mảnh vẫn đúng, "A and B" đảo | 0 |
| Ngữ pháp N1g (đối chứng, đã soát 6 lượt) | 10 | 0 | 0 |

## 3. Người học máy (mô hình trí nhớ GIẢ ĐỊNH: "khắt" và "vừa")
- Thiết kế 1 (mỗi cách dùng một mục, núm khó lặp mỗi lần ôn): 900 ngày, 60 phút/ngày, cả hai mô hình: KHÔNG học tới hết mục, nắm ≤ 31%. Nghẽn ở tải ôn (16.479 mục × núm 25–30 giây).
- Thiết kế 2 (`GOP=1 mo-phong3.py`): cách dùng gộp vào từ (mỗi lần ôn xoay công thức), núm khó làm chốt 1 lần ở bậc 2–3, duy trì bằng núm nhanh, sai lùi 2 bậc:
  | Trí nhớ | Phút/ngày · từ mới | Học tới hết | Nắm 98% | Đã nắm còn nhớ |
  |---|---|---|---|---|
  | vừa | 60 · 25 | ngày 381 | ngày 518 (~17 tháng) | 75% |
  | vừa | 40 · 25 | ngày 601 | ngày 718 (~24 tháng) | 75% |
  | vừa | 30 · 15 | ngày 876 | ngày 961 | 76% |
  | khắt | 40–60 | chưa hết sau 720 ngày | — (39% ở ngày 720) | ~69% |
- "Mục khó dai" (sai ≥ 5 lần): 1.300–2.400 mục.

## Kết luận / cần chỉnh
1. Gộp cách dùng vào từ, núm khó làm chốt, duy trì bằng núm nhanh (thiết kế 2). Bắt buộc.
2. Kết quả phụ thuộc trí nhớ thật: đo K1 ở lượt ôn +7 ngày sau 14 ngày học. Nếu thấp (kiểu "khắt") thì thu phạm vi (cách dùng hay gặp trước).
3. "Đã nắm còn nhớ" 75% < đích 90%: siết điều kiện nắm (chốt dựng câu + lần ôn cuối cách ≥ 30 ngày), giảm đoán mò (nút "Chưa biết").
4. Mục khó dai: sau 4 lần sai thì tạm dừng, hiện thẻ + mẹo, không ôn vòng vô ích.
5. N1: bỏ giới từ người ta vẫn dùng được với từ đó (12% câu có 2 đáp án) — cần bot giải mù hết 4.408 câu hoặc danh sách kết hợp cho phép.
6. N5: không chấm cả trật tự câu (33% có cách xếp khác). Chấm cụm công thức + bẫy, chấp nhận trạng ngữ đổi chỗ.
7. N9: gộp nhãn công thức gần trùng.
Mô hình trí nhớ là ý kiến của Claude, chưa có dữ liệu người thật.
