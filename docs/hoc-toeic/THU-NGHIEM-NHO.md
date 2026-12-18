# Thử nghiệm 30 ngày: cách học nắm Từ điển (Sổ luyện, thiết kế 18/12/2026)

Đo theo `TIEU-CHI-NHO-TU-DIEN.md`. Mục đích: so cách học MỚI (theo bộ tiêu chí) với cách HIỆN TẠI trên chính người học, rồi giữ cách thắng.

## 1. Dữ liệu hiện có (đếm 18/12/2026)
- Ngữ pháp: 71 luật, mỗi luật ≥ 15 câu luyện (57 luật cũ: 960 câu; 14 luật mới: 210 câu) → đủ câu mới cho mọi lần ôn.
- Từ vựng: 5.117 từ, nhưng 4.336 từ chỉ có 1 câu ví dụ; chỉ ~92 từ có ≥ 4 câu khác nhau. Có họ từ (`ht`) cho 3.500 từ, câu đồng nghĩa (`dn`) cho 2.462 từ.
- → Muốn đổi câu mỗi lần ôn (C5) thì phải soạn thêm câu: mỗi từ thử nghiệm cần 5 câu.

## 2. Thiết kế thử nghiệm
- Nhóm thử: 20 luật ngữ pháp + 80 từ người học CHƯA nắm (lọc bằng câu kiểm, không tự khai).
- Chia ngẫu nhiên, ghép cặp theo cấp / độ khó: một nửa nhánh A, một nửa nhánh B.

| | Nhánh A: cách hiện tại | Nhánh B: cách mới |
|---|---|---|
| Học lần đầu | Đọc thẻ từ điển + 1 câu hỏi | Đọc thẻ + hỏi tới khi đúng 1 lần (từ: 4 kiểu hỏi; luật: 3 câu xen luật khác) |
| Câu khi ôn | Lặp lại câu đã gặp | Câu MỚI mỗi lần |
| Lịch ôn | +1, +3, +7 ngày | +1, +7, +14, +28 ngày (học lại liên tiếp) |
| "Đã nắm" | Đúng lần ôn +7 | Đúng ≥ 3 lần ở các buổi cách nhau ≥ 7 ngày |
| Xen kẽ | Không | Ôn ngữ pháp trộn ≥ 3 luật dễ nhầm |

- Đo cuối (ngày 31–35): kiểm bất ngờ MỌI mục của cả 2 nhánh bằng câu CHƯA GẶP, không gợi ý, có ghi thời gian.

## 3. App phải ghi (mỗi lần trả lời)
`{ngày, giờ, mục, loại (từ / luật), nhánh, kiểu hỏi, câu mới?, đúng?, mili giây, có gợi ý?}` + phút mở thẻ đọc + phút trả lời mỗi buổi.

## 4. Bảng theo dõi (app tự tính, nút "📋 Chép số liệu" để gửi Claude)
| Chỉ số | Công thức | Mã tiêu chí |
|---|---|---|
| Nhớ lâu | % đúng ở đo cuối, mỗi nhánh | K1 |
| Dùng được trong đề | % đúng câu kiểu TOEIC ở đo cuối | K2 |
| Đủ mặt (từ) | % từ đúng cả 4 kiểu hỏi ở đo cuối | K3 |
| Hiệu suất | Số mục đúng ở đo cuối / giờ học của nhánh | K4 |
| Nhận nhanh | % câu đúng trong 3 giây (từ) / 20 giây (luật) | K5 |
| Nhãn đáng tin | % mục "đã nắm" đúng ở đo cuối | K6 |
| Tự kiểm tra | Phút trả lời / (phút trả lời + phút đọc) | C1 |
| Đổi câu | % lượt ôn dùng câu mới (nhánh B phải ≥ 80%) | C5 |
| Tải ôn | Phút ôn đến hạn mỗi ngày | B1 |
| Đều đặn | Số ngày học / 28 | B2 |

Mỗi tuần gửi Claude bản chép một lần (kiểm giữa chừng: tải ôn, đều đặn, dữ liệu có ghi đủ không).

## 5. Luật quyết định (định trước, không đổi giữa chừng)
- B thắng nếu K1 hơn A ≥ 10 điểm % HOẶC K4 hơn A ≥ 20%, và B1 vẫn trong giới hạn.
- Không chênh rõ → giữ cách rẻ hơn (A), sửa chỗ yếu rồi thử lại.
- Dừng sớm: học < 12 ngày trong 21 ngày đầu → thử nghiệm không đủ dữ liệu; hỏi người học điều chỉnh tải.
- Cỡ mẫu nhỏ (40 từ + 10 luật mỗi nhánh): chênh dưới ~15 điểm % có thể do may rủi; ghi rõ khi báo.

## 6. Việc cần làm để chạy thử
| Bước | Ai | Model · effort |
|---|---|---|
| Chọn 200 từ ứng viên (tần suất cao, có họ từ) + soạn khuôn câu + 3 mẫu | Phiên chính | Opus · high |
| Soạn 4 câu mới / từ (≈ 800 câu: câu, chỗ trống, dịch, kiểu hỏi) | soan-theo-khuon | Sonnet · medium |
| Soát ≥ 10% câu | soat-lai | Opus · medium |
| Dựng màn thử nghiệm, ghi số liệu, bảng theo dõi, nút chép | Phiên chính | Opus · high |
| Chạy kiểm tự động | tho-may | Haiku · low |
