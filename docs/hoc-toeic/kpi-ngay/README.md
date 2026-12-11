# Thanh KPI mỗi ngày (Sổ luyện v86, 11/12/2026)

Người sáng lập: "bị ngộp vì phải học nhiều" → một thanh đích nhỏ mỗi ngày thay cho 7 chỉ số tuần.

- Đo: số câu ĐÚNG hôm nay (mọi lần bấm đáp án đúng: từ, cụm, ngữ pháp, đề, ôn; một nút chỉ tính 1 lần; câu sai không tính).
- Mốc: 🥉 20 (giữ chuỗi ngày) · 🥈 40 · 🥇 60. Đạt mốc: thông báo + tiếng (nếu bật tiếng). Chuỗi 🔥 = số ngày liền đạt ≥ 20; hôm nay chưa đạt thì chưa gãy.
- Ngày tính theo giờ máy (không theo UTC). Lưu `S.dk` {ngày: số câu}, giữ 120 ngày.
- Hiện ở dải trên (to) và thanh tập trung khi làm bài (nhỏ). Dải K1–K6 cũ gập vào "Số liệu 7 ngày".
- Không đổi luật đo 📘 / 🔁 / Thi chuyển cấp (chỉ là động lực).

Tệp: `gan-kpi.cjs` (gắn vào trang, dấu 🎯NGAY), `thu-kpi.cjs` (thử Chromium 375×667). Chưa kiểm trên iPhone.

Tiêu chí (ý kiến của Claude, dựa trên nguyên lý mục tiêu nhỏ + phản hồi tức thì của GameFlow 2005):
| Mã | Tiêu chí | Ngưỡng | Kết quả 11/12 |
|---|---|---|---|
| K1 | Thanh thấy được ở mọi màn, cả lúc làm bài | có | có |
| K2 | Tăng ngay sau mỗi câu đúng, câu sai không tính | có | có (thử) |
| K3 | Mốc tối thiểu ≤ 15 phút học | ≤ 15' | ~20 câu ≈ 10–15' (ước) |
| K4 | Có thưởng khi đạt mốc (chữ + tiếng) | có | có |
| K5 | Không tràn ngang khổ 375 px, vùng bấm ≥ 44 px | có | có |
| K6 | Tôn trọng giảm chuyển động | có | có |
| K7 | Người học thấy bớt ngộp, học đều hơn | ≥ 5/7 ngày đạt 🥉 sau 2 tuần | chưa đo được, cần dùng thật 2 tuần |
