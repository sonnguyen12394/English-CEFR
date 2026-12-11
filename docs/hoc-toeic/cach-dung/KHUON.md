# Khuôn "Xem thêm cách dùng" (10/12/2026)

Người sáng lập: khi chọn đúng nghĩa, bấm mở rộng để biết thêm cách dùng từ. Áp cả 4.452 từ.

## Dữ liệu `cach-dung.json` (Sổ luyện tải khi mở lần đầu)
`{"<từ>":{"m":[[mẫu, câu ví dụ EN, dịch VN], …], "b":[lưu ý, …]}}`
- `m` mẫu câu: 1–3 mẫu, thứ tự hay gặp trước. Ký hiệu: N, V, V-ing, V3, sb, sth, mệnh đề, số. Từ nhiều loại từ: mỗi loại chính một mẫu.
- Câu ví dụ: MỚI (không chép câu đề), ≤ 16 từ, ngữ cảnh công sở / TOEIC nếu tự nhiên, có chính từ đó (hoặc dạng chia).
- Dịch: tiếng Việt có dấu, tự nhiên, ngắn.
- `b` lưu ý: 1–2 ý, mỗi ý ≤ 220 ký tự, có ích thật: giới từ đi kèm, đếm được / không, bẫy Part 5 (loại từ, giới từ), họ từ, dễ nhầm với từ khác. Không viết câu chung chung ("từ này rất hay gặp").
- Mẫu đã duyệt: `mau.json` (10 từ).

## Luật thêm sau soát lô 1 (6/55 sai, 10/12/2026)
1. Câu ví dụ phải chứa ĐÚNG cấu trúc ghi ở mẫu, kể cả giới từ (mẫu "supplies for + N" thì câu có "supplies for"). Mỗi mẫu một cấu trúc; không gộp N và V trong một mẫu; không có 2 mẫu trùng nhau.
2. "Họ từ:" chỉ gồm từ CÙNG GỐC có thật (design → designer, redesign; KHÔNG designation). Từ khác gốc cần phân biệt thì ghi "Phân biệt:" hoặc "Dễ nhầm:".
3. Chỉ viết "X khác Y" khi hai từ khác nghĩa thật. Đồng nghĩa thì ghi "= Y".
4. Lưu ý tối đa 4–5 cụm, chỉ cụm hay gặp trong TOEIC, cụm phải có thật (supply room, packed lunch, away from one's desk). Cấm ý sáo rỗng ("item khác items").
5. Dịch theo cảnh, đọc lại thành câu Việt tự nhiên; không dịch sát chữ, không thêm ý câu Anh không có.
6. Phát âm: CẤM phiên âm bằng chữ Việt có dấu thanh và IPA tự chế. Chỉ được: âm câm (receipt: chữ p không đọc), nhấn âm viết hoa trên chữ Anh khi đổi theo loại từ (CON-tract n / con-TRACT v), khác Anh / Mỹ chỉ khi chắc chắn. App đọc giọng Mỹ.
7. Đủ các nghĩa chính trong trường vi: mỗi nghĩa chính có ít nhất 1 mẫu.

## Máy gắn thêm (không soạn)
Họ từ (`posFam`), cụm trong Cụm từ có chứa từ (`col.json`), CEFR.

## Kiểm
`node kiem.cjs <thư mục lô>`: đủ từ, đúng khuôn, câu có từ, độ dài, có dấu tiếng Việt, không trùng câu đề.
Soát: `soat-lai` đọc ngẫu nhiên ≥ 10%; sai > 1/10 thì soạn lại lô đó.

## Kết quả (11/12/2026)
- 4.453 từ (10 mẫu + 9 lô Sonnet medium). Opus soát ngẫu nhiên 50 từ / lô: sai 4, 5, 2, 2, 1, 1, 3, 2, 2 trên 50 (đều ≤ 5, ĐẠT; lô 1 lần đầu 6/55 phải làm lại). Sửa hết lỗi soát + 530 câu chép câu ví dụ của từ điển.
- `cach-dung.json` ≈ 2 MB (≈ 650 KB nén), tải lần đầu khi chọn đúng nghĩa. AI soạn, chưa giáo viên thật kiểm.
- Gắn: `node gan-cach-dung.cjs <trang>`, chép `cach-dung.json` cạnh trang. Thử: `node thu-cach-dung.cjs <so-luyen/v2> [thư mục ảnh]`.
