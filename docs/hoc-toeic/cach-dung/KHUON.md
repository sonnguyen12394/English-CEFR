# Khuôn "Xem thêm cách dùng" (10/12/2026)

Người sáng lập: khi chọn đúng nghĩa, bấm mở rộng để biết thêm cách dùng từ. Áp cả 4.452 từ.

## Dữ liệu `cach-dung.json` (Sổ luyện tải khi mở lần đầu)
`{"<từ>":{"m":[[mẫu, câu ví dụ EN, dịch VN], …], "b":[lưu ý, …]}}`
- `m` mẫu câu: 1–3 mẫu, thứ tự hay gặp trước. Ký hiệu: N, V, V-ing, V3, sb, sth, mệnh đề, số. Từ nhiều loại từ: mỗi loại chính một mẫu.
- Câu ví dụ: MỚI (không chép câu đề), ≤ 16 từ, ngữ cảnh công sở / TOEIC nếu tự nhiên, có chính từ đó (hoặc dạng chia).
- Dịch: tiếng Việt có dấu, tự nhiên, ngắn.
- `b` lưu ý: 1–2 ý, mỗi ý ≤ 220 ký tự, có ích thật: giới từ đi kèm, đếm được / không, bẫy Part 5 (loại từ, giới từ), họ từ, dễ nhầm với từ khác. Không viết câu chung chung ("từ này rất hay gặp").
- Mẫu đã duyệt: `mau.json` (10 từ).

## Máy gắn thêm (không soạn)
Họ từ (`posFam`), cụm trong Cụm từ có chứa từ (`col.json`), CEFR.

## Kiểm
`node kiem.cjs <thư mục lô>`: đủ từ, đúng khuôn, câu có từ, độ dài, có dấu tiếng Việt, không trùng câu đề.
Soát: `soat-lai` đọc ngẫu nhiên ≥ 10%; sai > 1/10 thì soạn lại lô đó.
