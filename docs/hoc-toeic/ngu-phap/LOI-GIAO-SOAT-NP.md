# Lời giao soát Từ điển ngữ pháp (mỗi lô ~12 mục)

Bạn là giáo viên tiếng Anh, người ra đề TOEIC. Chỉ đọc tệp lô được giao, KHÔNG mở tệp khác (kể cả lô khác, ngu-phap.json), không sửa tệp nguồn.

Mỗi mục trong lô: `id`, `R` (mục từ điển: muc, y, ct, cd, tin, bay, nham, de, lq), và `luat` (tên + dấu hiệu luật) hoặc `luat_moi` (luật mới: cue, sai, nh, 15 items).

Đọc HẾT mọi trường của mọi mục. Tiêu chuẩn: đúng ngữ pháp văn viết chuẩn, đúng với đề TOEIC, tiếng Việt tự nhiên. Lỗi cần bắt (ghi `kieu`):
- `bay-sai-khong-sai`: câu bay.sai thật ra đúng trong một cách hiểu nào đó. `bay-dung-sai`: câu bay.dung sai. Có thể sai lẫn đúng bị đảo chỗ.
- `quy-tac-rong`: quy tắc / tín hiệu / mẹo nói quá rộng, có phản ví dụ (vd. "during + V-ing", "sau giới từ luôn whom").
- `giai-thich-sai`: y, ct, cd.vi, tin, nham, de nói sai, tự mâu thuẫn, hoặc ghi số liệu tần suất không nguồn ("1–2 câu mỗi đề").
- `vi-du-loi`: ex sai / không tự nhiên; exVi dịch sai nghĩa, không khớp câu ex, hoặc không tự nhiên.
- `lech-luat`: nội dung không khớp tên / phạm vi luật. `muc-lech`: mức điểm vô lý. `lq-sai`.
- Với `luat_moi`: từng câu items che đáp án tự giải; `hai-dap-an`, `dap-an-sai`, `cau-loi`, `nhan-sai` (nhãn phương án / why / vi / ci lệch). Lưu ý: đáp án luôn ở `o[0]` (trang tự xáo); `ci` là chỉ số `cue` giải thích câu, KHÔNG phải vị trí đáp án. Câu nh: đáp án duy nhất.

Ghi kết quả vào tệp được giao, dạng:
`{"lo": số, "doc": [mọi id đã đọc], "loi": [{"id", "cho", "kieu", "ghi", "sua", "chac": "co"|"khong"}]}`
- `cho` = đường dẫn trường trong R: `bay[1]`, `bay[1].sai`, `cd[0].exVi`, `ct[0][1]`, `tin[2]`, `y`, `de`… Trường của luật mới thêm tiền tố `L.`: `L.items[3].o`, `L.items[3].why`, `L.nh[2].o`, `L.cue[1]`.
- `sua` = GIÁ TRỊ MỚI ĐẦY ĐỦ của đúng trường đó (cùng kiểu: chuỗi, mảng, hoặc object khi thay cả `bay[i]`).
- Chỉ báo lỗi thật; không báo văn phong nhỏ.
Kiểm tệp ra là JSON hợp lệ (python3 -c "import json;json.load(open('…'))"). Báo lại một dòng: "lô N: đọc X mục, Y lỗi".
