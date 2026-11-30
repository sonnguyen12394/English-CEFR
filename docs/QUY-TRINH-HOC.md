# Quy trình học chung (rút từ cách học TOEIC, 30/11/2026)

Dùng cho mọi mong muốn học mới (ngoại ngữ, chứng chỉ, kỹ năng nghề…). Bản mẫu áp dụng: `docs/hoc-toeic/`.

## 0. Khởi tạo (một lần, đầu mỗi mục tiêu học)
1. **Mục tiêu**: đích cuối + bậc thang trung gian đo được (vd. 450 → 550 → … → 990).
2. **Đo đầu vào**: 10–20 câu chế độ THI để biết điểm xuất phát.
3. **Đường hướng**: chia giai đoạn (GĐ1 nạp kiến thức nền → GĐ2 mở rộng → … → luyện tốc độ / thi thử), mỗi giai đoạn có điều kiện sang giai đoạn sau.
4. **Bộ tiêu chí** (5–10, bảng Mã · Tiêu chí · Cách đo · Ngưỡng · Bắt buộc?), đủ 5 loại: kết quả · dấu hiệu sớm · quá trình · chi phí · chống ảo (đo không hỗ trợ).
5. **KPI mỗi mốc** rút từ tiêu chí (vd. K1 điểm thật, K2 tổng đúng, K3 ôn lỗi đúng ≥ 80%, K4 không sai lặp, K5 số ngày học).
6. **Nguồn câu**: nguồn chuẩn / đề thật để đo (cố định), nguồn soạn thêm để luyện.
7. Tạo thư mục `docs/hoc-<chủ đề>/` gồm: `CACH-HOC.md` (sổ tay, chép từ tệp này rồi chỉnh), `MUC-TIEU-KPI.md`, `TIEU-CHI-TIEN-BO.md`, `TIEN-DO.md`, `HO-SO-NANG-LUC.md`.

## 1. Hai chế độ hỏi (khung lựa chọn, người học chỉ bấm)
- **THI**: đúng quy cách bài thi / thực tế, không hỗ trợ, chỉ lấy từ nguồn chuẩn. Dùng để tính điểm thật.
- **LUYỆN**: có hỗ trợ (dịch, nhãn độ khó, gợi ý, cụm / ví dụ), được dùng nhiều kiểu: chọn một, chọn nhiều, tách bước, chữa ngắn sau lượt.
- Mọi câu có dòng 🏁 KPI. Kiểm trước khi gửi: đúng một đáp án, nhiễu không cũng đúng, không lộ đáp án, nội dung / dịch đúng.
- Cần gõ → hỏi trước có rảnh tay không. Bị từ chối / đóng khung → dừng, hỏi muốn đổi gì.

## 2. Nhịp học
- **Đợt 10 câu**: ~4 câu mới (LUYỆN) · 3 câu THI · 3 câu ôn lỗi đến hạn. Lượt ≤ 4 câu, giữa lượt báo ✅/❌, cuối đợt chữa.
- **Chữa lỗi theo cặp**: ① câu có lời giải (Luật · Khi nào dùng · Vì sao · ví dụ khác câu hỏi · nhãn độ khó) → ② câu làm lại mới, không luật. Sai thì lặp tới khi đúng. Không liệt kê lỗi thành chữ dài.
- **Nhớ lâu**: lỗi ôn lại sau 1 → 3 → 7 ngày bằng câu mới; đúng trong ngày chưa tính là nhớ; bỏ dần hỗ trợ ở phần đã vững; lỗi cứng hỏi mọi đợt.

## 3. Mốc (vd. 30 câu) và đánh giá lại
1. Ôn kiểu THI (câu mới cùng kiến thức).
2. **Cổng**: chữa hết lỗi theo cặp rồi mới sang mốc mới.
3. Chấm KPI + bảng tiêu chí (thêm dòng lịch sử).
4. Áp luật quyết định (quyết định lớn xét gộp 2 mốc): đạt 2 mốc liền → nâng KPI; trượt 2 mốc liền → đổi cách học; đủ điều kiện → sang giai đoạn sau, đặt tiêu chí + KPI mới.
5. Cập nhật hồ sơ năng lực (repo + app nếu có). Báo ngắn: đạt / trượt, chỗ yếu nhất, việc mốc sau, độ chắc.

## 4. Phân việc
- Claude tự quyết: chọn câu, ôn lỗi, mở phạm vi theo giai đoạn, bớt / giữ hỗ trợ, ghi tiến độ, commit.
- Chỉ hỏi người học: đổi mục tiêu / giai đoạn, cách học mới chưa thử, cần gõ, bị từ chối khung câu hỏi.
- Cuối mỗi câu trả lời: `➡️ Model lượt sau` (học / ra câu → Sonnet medium; đánh giá mốc, đổi chiến lược → Opus medium; nghi giải thích sai → Opus high).

## 5. Nhật ký cách học
Mỗi góp ý / từ chối / kết quả lạ: 1 dòng `ngày · việc · bằng chứng · rút ra` (Đã hợp / Không hợp / Chưa rõ). Mỗi mốc đọc lại, chỉ đổi cách học khi đủ bằng chứng.

## 6. Bài học đã rút từ TOEIC (áp sẵn cho chủ đề mới)
- Hỗ trợ làm điểm cao giả → luôn tách điểm THI với điểm có hỗ trợ.
- Không phiên âm / không văn dài trên điện thoại; giữ câu gọn (iPhone mỗi câu một màn).
- Nhãn độ khó chỉ ghi cấp, không ghi tên kiến thức (lộ đáp án).
- Ví dụ trong luật phải khác câu hỏi.
- Câu làm lại vẫn giữ hỗ trợ cơ bản (dịch, loại từ) trong giai đoạn nạp kiến thức.
