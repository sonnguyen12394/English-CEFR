# Nhãn cấp CEFR khi chọn đúng ra nghĩa (10/12/2026)

- Từ: thẻ nghĩa hiện sau khi nối đúng (Học từ của đề, Từ điển) có nhãn cấp lấy từ `lv` trong tuvung.json (Oxford 3000/5000, không có thì CEFR-J; "+" = nửa khó của cấp; "TOEIC" = từ công sở ngoài danh sách).
- Cụm: thẻ cụm và dòng "✓ cụm · cấp B1" khi nối đúng nghĩa. Cấp cụm (`lv` trong `cum/col.json`, bảng `cum/cefr-cum.json`) là ƯỚC LƯỢNG, không phải số liệu English Vocabulary Profile: thợ Sonnet gán theo cách EVP xếp cụm, rồi máy nâng lên bằng cấp từ khó nhất trong cụm nếu thấp hơn (157 cụm được nâng). Phiên chính đọc 40 mục: bản thợ gán thấp ~15% (vd. ample parking B1, complimentary breakfast B1) nên dùng luật nâng. Còn 49 cụm thợ gán cao hơn cấp từ 2 bậc trở lên (vd. take minutes B1, chair a meeting B1: nghĩa công sở khó hơn từ), giữ cấp thợ.
- `cap.css`, `cap.js` (hàm `cefrChip`, bọc `tvInfo`), `gan-cap.cjs <so-luyen-toeic.html>`, `thu-cap.cjs <so-luyen/v2> <thư mục ảnh>` (Chromium, không thay iPhone).
