# Khuôn sửa nghĩa từ (Sổ luyện, 12/12/2026)

Người sáng lập: "nghĩa từ khi đưa ra ví dụ tiếng Anh thì chưa dịch tiếng Việt, và nếu có 2 loại từ thì chỉ đưa ra nghĩa / ví dụ 1 loại từ".
Đầu vào: `can-sua.json` (máy lọc từ tuvung.json): `dich` = 291 từ có câu ví dụ chưa dịch; `lt` = 36 từ có ≥ 2 loại từ mà chưa có nghĩa + ví dụ riêng cho từng loại.
Đầu ra: `sua.json` = `{"dich": {"<từ>": "<câu dịch>"}, "lt": {"<từ>": [{"p","vi","ex","exVi"}, …]}}`. Áp: `node ap.cjs <so-luyen/v2>`. Kiểm: `node kiem.cjs` (0 lỗi).

## Luật `dich` (dịch câu ví dụ)
1. Dịch trọn câu, tiếng Việt tự nhiên như người Việt nói ở công sở; không dịch word-by-word.
2. Giữ tên riêng, số, đơn vị (Ms. Park, carousel 4, $50).
3. Nghĩa của từ đang học trong câu phải khớp một nghĩa trong `vi`.

## Luật `lt` (mỗi loại từ một nghĩa + một ví dụ)
4. Đúng số mục = số loại từ trong `pos`, đúng thứ tự trong `pos`; `p` viết y như trong `pos` (verb, noun, adjective, adverb, preposition…).
5. `vi`: nghĩa của loại từ đó, lấy từ `vi` hiện có (tách ra); thiếu thì bổ sung nghĩa thông dụng nhất (ưu tiên nghĩa hay gặp trong TOEIC). Ngắn, ≤ 6 chữ mỗi nghĩa, nhiều nghĩa cách bằng dấu phẩy.
6. `ex`: câu ví dụ hiện có đặt vào đúng loại từ của nó (giữ nguyên câu + `exVi` đã có / đã dịch). Loại từ còn lại: câu mới 6–14 chữ, bối cảnh công sở / đời sống TOEIC, trình độ A2–B1, từ đang học xuất hiện (được chia: claims, claimed) và ĐÚNG loại từ đó.
7. `exVi`: dịch theo luật 1–3.
8. Không bịa nghĩa hiếm; không dùng câu có 2 cách hiểu loại từ.

## 3 mẫu (Claude soạn, đã duyệt làm khuôn)
```json
{"dich": {"renovation": "Sảnh đang được cải tạo."},
 "lt": {
  "tomorrow": [{"p":"adverb","vi":"vào ngày mai","ex":"See you tomorrow!","exVi":"Hẹn gặp bạn ngày mai!"},
               {"p":"noun","vi":"ngày mai, tương lai","ex":"Tomorrow is the last day to submit the report.","exVi":"Ngày mai là hạn cuối để nộp báo cáo."}],
  "claim": [{"p":"verb","vi":"nhận lại, đòi, khẳng định","ex":"You can claim your bags at carousel 4.","exVi":"Bạn có thể nhận lại hành lý ở băng chuyền số 4."},
            {"p":"noun","vi":"yêu cầu bồi thường, lời khẳng định","ex":"Please submit your expense claim by Friday.","exVi":"Vui lòng nộp yêu cầu thanh toán chi phí trước thứ Sáu."}]
 }}
```

## Kết quả (12/12/2026)
- Sonnet soạn sua.json: 291 dịch + 36 lt; kiem.cjs 0 lỗi. Opus soát 72 mục: sai 2 (freelance noun, off-site) → đã sửa, kèm 3 góp ý nhỏ.
- Áp: `node ap.cjs <v2>`; hiện lt trên thẻ: `node gan-nghia.cjs <trang>` (dấu 📗LT), sau gan-xep-cau.

## Rà nội dung từ vựng (12/12/2026, Sổ luyện v116)
- Mẫu ngẫu nhiên 450 từ (mau-ra-soat.json): 10,4% có lỗi, 1,3% nặng → sửa 48 từ (sua2.json).
- Luật máy trong ap2.cjs: lt theo thứ tự pos; bỏ tv = vi + "(Anh–Mỹ)". Đảo 31 từ.
- Rà có đích 557 từ (ra-1/2.json: mọi từ có lt + 157 từ thông dụng nghĩa TOEIC riêng), Opus high: 208 từ lỗi → sua4-ra1.json, sua4-ra2.json.
- Bù 350 IPA (sua3-ipa.json; Sonnet, kiem-ipa.py so CMUdict, Opus soát 45 đạt). 10 từ n/v hay gặp chỉ ghi 1 loại (sua5-nv.json).
- Thứ tự áp lại khi dựng từ đầu: ap.cjs → ap2.cjs sua2 → sua3-ipa → sua4-ra1 → sua4-ra2 → sua5-nv → sua6-pos → sua7-them-loai → ../tu-dien/ap-tu-dien.cjs.
- Dò 3.540 từ một loại (do-1loai-*.json, Opus high): 114 từ thiếu loại hay gặp → sua7-them-loai.json (Sonnet soạn, Opus soát 17 mục đạt). v119.
