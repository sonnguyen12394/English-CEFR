# Khuôn `ng`: nghĩa theo từng nghĩa, kiểu Longman (người sáng lập 12/12/2026)
Dùng cho từ có ≥ 3 nghĩa (hoặc từ thông dụng có nghĩa TOEIC riêng). Mục từ trong 🔍 Tra cứu hiện danh sách nghĩa thay cho dòng `vi` dài.
Mỗi từ: {"w", "ng":[{p, nh, t?, vi, ex, exVi}, …]}
1. `p`: loại từ của nghĩa đó, đúng tên trong `pos` của từ (noun, verb, adjective…).
2. `nh`: nhãn ngắn VIẾT HOA tiếng Việt, 1–2 chữ, để mắt lướt tìm nghĩa (PHÍ, TÍNH TIỀN, CHE, BÊN). Không trùng nhau trong một từ.
3. `t:1` khi nghĩa hay gặp trong TOEIC (công sở, mua bán, du lịch, hợp đồng, nhân sự). Nghĩa `t:1` xếp trước; trong nhóm, nghĩa hay gặp hơn đứng trước.
4. `vi`: nghĩa ngắn, rõ; ghi cụm cố định trong ngoặc nếu nghĩa chỉ dùng trong cụm (in charge of).
5. `ex`: 6–14 chữ, có chính từ (được chia dạng), đúng nghĩa và loại từ đó, ưu tiên tình huống công sở. Câu cũ của từ (ex, lt[].ex) dùng lại vào đúng nghĩa của nó.
6. `exVi`: dịch tự nhiên, không dịch từng chữ.
7. 2–6 nghĩa. Không thêm nghĩa hiếm, cổ, lóng. Mọi nghĩa trong `vi` / `lt` / `tv` cũ phải có mặt (trừ nghĩa sai).
8. Không đổi `w`, `pos`, `ipa`.
Mẫu đã duyệt: ng-mau.json (charge, cover, party).

## Kết quả (12/12/2026, Sổ luyện v118)
- 512 từ có `ng` (3 mẫu + ng-1 254 + ng-2 255). Sonnet soạn, máy kiem-ng.cjs 0 lỗi khuôn; Opus soát 32 + 32 từ, sai 2 + 2 (ĐẠT), đã sửa + áp góp ý.
- venue bỏ khỏi ng (chỉ 1 nghĩa). award / delay / decline thêm loại từ còn thiếu (../nghia/sua6-pos.json).
- Áp: `node ap-tu-dien.cjs <v2>` (ghép us + ng) sau chuỗi áp của ../nghia; trang: `node gan-tu-dien.cjs <trang>` sau gan-tra.

## Đổi tên tab (12/12/2026, `gan-ten-tab.cjs`, 🏷TT)
Người sáng lập: bấm tab thấy nội dung khác tên. Gốc: tab "📖 Từ điển" mở khu HỌC, tab "🔍 Tra cứu" mới là từ điển.
Sửa: 'td' → "🧠 Học từ", 'tra' → "📖 Từ điển"; 18 nút "Đề N" → 1 ô chọn "Lọc theo đề" (cao 44 px, biến CSS). Chạy sau gan-tu-dien.cjs.

## Xếp từ trong Từ điển (13/12/2026, `gan-xep-tu.cjs`, 🔤XT)
Chạy sau gan-ten-tab.cjs. Xếp theo: A–Z (mặc định, có hàng chữ cái lọc theo vần) · Hay gặp (thứ tự cũ) · Cấp CEFR (A1 → C2, TOEIC cuối). Lọc Tình trạng: Tất cả / Chưa học / Đang ôn / Đã thuộc. Nhớ lựa chọn ở S.tdX, S.tdSt. Không ẩn từ dễ (người sáng lập). Lọc theo đề vẫn xếp theo số lần gặp trong đề.
