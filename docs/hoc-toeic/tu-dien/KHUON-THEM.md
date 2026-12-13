# Khuôn thêm từ chuẩn TOEIC (13/12/2026)

Mục tiêu: đủ từ cho TOEIC 990 theo TSL 1.2 + NGSL 1.2 (Browne & Culligan, CC BY-SA 4.0, newgeneralservicelist.com). Bộ tiêu chí: `TIEU-CHI-DU-TU.md`.
Danh sách: `them-chon.json` (`tsl` 393, `ngsl` 272 từ cần thêm; `boTSL`, `boNGSL` = từ bỏ, có lý do bên dưới).
Đầu ra thợ: `them-N.json` = mảng mục như `them-mau.json`. Kiểm: `node kiem-them.cjs them-N.json`. Áp: `node ap-them.cjs <so-luyen/v2>` (máy thêm lv, us, b=8, f, cz).

## Luật mỗi mục
1. `w`: y như danh sách (chữ thường, giữ dấu gạch / khoảng trắng).
2. `pos`: một trong noun, verb, adjective, adverb, preposition, conjunction, pronoun, determiner, phrase; nhiều loại thì nối " / ", loại hay gặp nhất trong TOEIC đứng trước. Chỉ ghi loại thật sự thông dụng.
3. `ipa`: Anh–Anh, dạng /…/ như Oxford; khác nhau theo loại từ thì ghi "/…/ (v), /…/ (n)".
4. `vi`: nghĩa tiếng Việt thông dụng, ưu tiên nghĩa trong công sở / TOEIC; nhiều nghĩa cách "; " (khác loại) hoặc ", " (gần nhau). ≤ 12 chữ.
5. `tv` (chỉ khi TOEIC hay dùng nghĩa / cụm riêng khác `vi`): ngắn, có thể kèm cụm hay gặp trong ngoặc.
6. `ex`: câu 7–15 chữ, bối cảnh TOEIC (công sở, mua bán, đi lại, khách sạn, toà nhà…), trình độ B1, từ đang học đúng loại từ đầu tiên trong `pos`. Không chủ đề nhạy cảm (chính trị, tôn giáo, bạo lực, bệnh nặng).
7. `exVi`: dịch trọn câu, tự nhiên như người Việt nói ở công sở; giữ tên riêng, số.
8. `form`: đúng chuỗi của từ xuất hiện trong `ex` (có thể là dạng chia: layoffs, delayed); máy dùng để làm câu điền `cz`.
9. `lt` (bắt buộc khi `pos` có " / "): mỗi loại một mục {p, vi, ex, exVi}, đúng thứ tự `pos`; mục đầu dùng lại `ex` chính; câu mới theo luật 6–7.
10. Không bịa nghĩa hiếm; không câu có 2 cách hiểu loại từ.

## Từ bỏ
- TSL (10): từ của sách luyện thi, không có trong đề (distractor, paraphrase, inference…).
- NGSL (239): chủ đề đề TOEIC tránh (chiến tranh, tội phạm, tôn giáo, chính trị, tình dục, bệnh nặng, cái chết), từ quá khẩu ngữ / Anh–Anh (yeah, reckon, whilst), thuật ngữ học thuật xa TOEIC (hypothesis, phenomenon). Đây là ý kiến của Claude, không phải danh sách chính thức của ETS.

## Kết quả (13/12/2026)
- Sonnet soạn 4 đợt (them-1…4.json, 665 mục), kiem-them 0 lỗi. Opus soát ngẫu nhiên: đợt 1 sai 2/22 (concierge IPA, disgust câu động từ) + conditioner ngoài mẫu; đợt 2, 3, 4 không sai trong mẫu; mục tự báo sai: clinical, ray, mister. Sửa: sua-them-N.json (`node sua-them.cjs them-N.json sua-them-N.json`). "pant" (TSL, họ pants) đổi thành mục "pants".
- Áp: `node ap-them.cjs <v2>` → `python ipa-my.py <v2>/tuvung.json <tạm>` → `node ap-them-us.cjs <tạm> <v2>/tuvung.json` (580 phiên âm Mỹ) → `node ap-tu-dien.cjs <v2>` → `node gan-nguon.cjs <trang>`. Giọng: lam-giong.py xếp từ b=8 cuối (gói cũ giữ nguyên), THEM2 = mảnh chữ câu mới.
