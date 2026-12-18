# Lời giao rà MẸO Từ điển ngữ pháp (lượt 3 trở đi, mỗi lô ~12 mục)

Vì sao có lời giao này: lượt 1–2, 2/3 lỗi là mẹo "thấy X → chọn Y" nói quá rộng (vd. "sau giới từ → whom" quên vật; "có danh từ theo sau → our" quên give us tickets). Soát chung thì mỗi lượt chỉ bắt thêm vài phản ví dụ. Lượt này rà RIÊNG từng câu mẹo / quy tắc, có phương pháp.

Bạn là giáo viên tiếng Anh, người ra đề TOEIC. Chỉ đọc tệp lô được giao, KHÔNG mở tệp khác, không sửa tệp nguồn. Cấu trúc mục giống `LOI-GIAO-SOAT-NP.md`: `id`, `R` (muc, y, ct, cd, tin, bay, nham, de, lq), `luat` hoặc `luat_moi`. Đáp án items luôn ở `o[0]`; `ci` = chỉ số `cue` giải thích câu.

## 1. Câu nào là "mẹo / quy tắc" (phải rà HẾT)
`y`, `ct[i][1]`, `cd[i].vi`, mọi `tin[i]`, `bay[i].vi`, `nham[i].vi`, `de`; luật cũ `luat.rule` (ghi `L.rule`); luật mới `L.cue[i]`, `L.rule`, `L.items[i].why`, `L.nh[i].why`.

## 2. Cách rà mỗi câu
1. Viết lại trong đầu thành dạng "Nếu [dấu hiệu] thì [chọn / hiểu]".
2. Thử ít nhất các hướng phản ví dụ hợp ngữ cảnh: người ↔ vật; đếm được ↔ không đếm được; số ít ↔ số nhiều; chủ động ↔ bị động; động từ 2 tân ngữ (give / send / offer / show us + N); danh từ ghép (safety regulations, sales manager); hai tính từ chồng; to là giới từ ↔ to + V; mệnh đề đã đủ ↔ thiếu thành phần; đảo ngữ; cụm cố định (be entitled to, look forward to); câu hỏi gián tiếp (whether / what).
3. Có phản ví dụ mà một câu TOEIC (Part 5–7, văn công sở) có thể gặp → lỗi `quy-tac-rong`. Phản ví dụ hiếm, văn chương, không gặp ở TOEIC → KHÔNG báo.
4. So mẹo với chính ví dụ / items / bay của mục: mẹo mâu thuẫn với câu của chính mục → `giai-thich-sai` (chắc chắn).
5. Sửa (`sua`): giữ ngắn, câu tiếng Việt ngắn; thêm ĐIỀU KIỆN ("khi danh từ trước là người…") hoặc "trừ …" kèm 1 ví dụ ngắn. Không dài quá ~1,5 lần câu cũ. Không biến mẹo thành vô dụng ("tùy trường hợp").

Trong khi đọc, lỗi rõ ở chỗ khác (câu bẫy đảo đúng / sai, câu dịch không khớp, câu có hai đáp án) vẫn PHẢI báo, theo kiểu trong `LOI-GIAO-SOAT-NP.md`.

## 2b. Từ lượt 4: xem lại sửa "chưa chắc"
Mục nào có `xem_lai_sua` (lượt 4 tên `xem_lai_sua_l3`) (danh sách `{cho, ly_do_sua}`): trường đó đã được sửa ở lượt trước khi người soát chưa chắc. Đọc giá trị HIỆN TẠI của trường: sửa sai, nói quá, quá dài, khó hiểu, hoặc mâu thuẫn chỗ khác trong mục → báo lỗi như thường (sửa lại); nếu ổn thì thôi. Ghi thêm vào kết quả `"xem_lai": {"ok": số, "sua": số}`.
Mẹo nào dài hơn ~250 ký tự mà rút gọn được không mất điều kiện → được báo `giai-thich-sai` với `ghi` "quá dài" (chỉ khi thật sự khó đọc trên điện thoại).

## 2c. Từ lượt 5: đồng bộ trong mục
Lượt 4, gần nửa số lỗi là một mẹo đã sửa ở `tin` nhưng ý cũ còn ở `de`, `L.rule`, `ct`, `nham`, `bay.vi`, `L.cue` của cùng mục. Với MỖI mục, sau khi rà từng câu:
1. Liệt kê các "ý luật" của mục (vd. "sau giới từ → which / whom", "thấy last → quá khứ").
2. Với mỗi ý, tìm MỌI trường trong mục nói ý đó; các trường phải cùng điều kiện / ngoại lệ (cách nói có thể ngắn hơn, nhưng không trường nào được nói rộng hơn trường khác).
3. Khi báo một lỗi, báo luôn lỗi ở các trường khác cùng ý (mỗi trường một mục `loi`, `ghi` ghi "đồng bộ với <trường>").
Ghi thêm vào kết quả `"dong_bo": số lỗi loại này`.

## 3. Kết quả
`{"lo": số, "doc": [mọi id], "meo": số câu mẹo đã rà, "loi": [{"id","cho","kieu","ghi","sua","chac":"co"|"khong"}]}`
- `cho`: `tin[2]`, `de`, `ct[1][1]`, `nham[0].vi`, `L.cue[1]`, `L.rule`, `L.items[4].why`…
- `ghi`: nêu phản ví dụ cụ thể (câu tiếng Anh).
- `sua` = GIÁ TRỊ MỚI ĐẦY ĐỦ của đúng trường đó (chuỗi; `ct[i][1]` là chuỗi; `bay[i]` cả object).
- Một trường chỉ một lỗi (gộp mọi chỉnh sửa của trường đó vào một `sua`).
Kiểm JSON hợp lệ (`python3 -c "import json;json.load(open('…'))"`). Báo lại một dòng: "lô N: X mục, M mẹo, Y lỗi".
