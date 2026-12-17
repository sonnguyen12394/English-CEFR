# Khuôn Từ điển ngữ pháp (Sổ luyện, 17/12/2026)

Mục tiêu: mỗi luật ngữ pháp trong Từ điển có đủ thông tin như một mục từ vựng. Nhắm TOEIC 990: đủ rộng (thêm chặng 7 "Ngữ pháp nâng cao (990)") và đủ sâu (bẫy, dễ nhầm, tín hiệu trong đề).

Dữ liệu: `ngu-phap.json` (cạnh trang Sổ luyện, không commit) = `{ "R": { id luật: mục }, "L": [luật mới chặng 7] }`.
Mẫu đã duyệt: `dt:bd` (bị động), `dl:qn` (who / whom), `n7:gd` (giả định, luật mới có đủ 15 câu).

## Mục từ điển (R[id])
| Trường | Nội dung | Số lượng |
|---|---|---|
| `muc` | Mức điểm cần nắm: 450 / 650 / 850 / 990. Mặc định theo cấp: Pre-A1, A1 → 450; A2 → 650; B1 → 850; B2, C1, C2 → 990. Được lệch 1 bậc nếu luật hay gặp hơn / hiếm hơn trong đề. | 1 |
| `y` | Dùng để làm gì, 1–2 câu ngắn. | 1 |
| `ct` | Công thức `[["S + be + V3", "giải thích ngắn"], …]`. Ký hiệu: S, V gốc, V-s, V3, V-ing, to V, N, adj, adv, modal. | 2–5 |
| `cd` | Cách dùng đánh số `{nh, vi, ex, exVi}`: tên cách dùng, giải thích, câu ví dụ công sở / TOEIC (≤ 16 chữ), câu dịch tự nhiên. | 2–5 |
| `tin` | Tín hiệu nhận ra trong đề Part 5–6: nhìn chữ nào, ở đâu. | 2–4 |
| `bay` | Bẫy `{sai, dung, vi}`: câu sai người học hay chọn, câu đúng, vì sao. Câu sai PHẢI thật sự sai, câu đúng PHẢI đúng. | 2–4 |
| `nham` | Dễ nhầm `{a, b, vi}`: hai dạng / từ hay lẫn, khác nhau thế nào. | 1–3 |
| `de` | Trong đề TOEIC: Part nào, kiểu 4 đáp án ra sao, mẹo nhìn nhanh. Không bịa số liệu tần suất; nói "hay gặp / ít gặp" là đủ. | 1 |
| `lq` | id luật liên quan (chỉ id có thật trong danh sách). | 1–4 |

## Luật mới chặng 7 (L[])
Giống luật cũ trong `lotrinh.json`: `ch:7, id:"n7:…", n, lv, sig, rule, cue (3–4), sai (4), nh (5 câu {q,o,a,why}), items (15 câu)`.
Câu `items`: `{s (có "___"), a, o:[[đáp án đúng, nghĩa / nhãn], 3 phương án sai], why, vi, ci}`; `a` = `o[0][0]`; `ci` = chỉ số `cue` giải thích câu đó. Đúng DUY NHẤT một đáp án; 3 phương án sai phải sai rõ về ngữ pháp, không phải "cũng được".

## Luật soạn
- Tiếng Việt có dấu, câu ngắn. Ví dụ là câu công sở, không lấy câu từ đề ETS.
- Mỗi câu tiếng Anh tự đọc lại một lần: đúng ngữ pháp, tự nhiên.
- Không chép đoạn từ sách / web.

## Kiểm
`python3 docs/hoc-toeic/ngu-phap/kiem-np.py <tệp.json>`: 0 lỗi mới xong.
