# Khuôn bổ sung cho khung từ vựng TOEIC (đợt thử 100 từ hay gặp nhất, 13/12/2026)

Khung 6 điều cần nắm của một từ: xem `../tu-dien/KHUNG-MUC-TU.md`. Đợt này bổ sung 3 thứ cho 100 từ (`vao-100.json`), ghi ra `ra-100.json` dạng `{từ: {nh, dn?, ex?}}`.

## `nh`: từ dễ nhầm (điều 6, mục MỚI)
Dạng: `[[từ nhầm, kiểu, cách phân biệt], …]`, 0–3 mục, hoặc `[]`.
- `kiểu`: `âm` (nghe giống, Part 2 hay gài), `chữ` (viết giống), `nghĩa` (nghĩa gần, Part 5 hỏi chọn từ), `ngữ pháp` (cùng nghĩa, khác cách dùng: ago / before, each / every).
- `cách phân biệt`: tiếng Việt có dấu, ≤ 25 chữ, có ví dụ tiếng Anh ngắn trong ngoặc.
1. CHỈ ghi cặp TOEIC thật sự gài: Part 2 âm giống (copy / coffee, by / buy), Part 5 chọn từ (rise / raise, affect / effect, by / until, most / almost), giới từ thời gian. Không ghi cặp xa vời người học không ai nhầm.
2. Không ghi đồng nghĩa (đó là `dn`), không ghi họ từ (đó là `ht`), trừ khi họ từ khác NGHĨA dễ nhầm (receipt / reception).
3. Từ nhầm phải là từ có thật, hay gặp.

## `dn`: bổ sung cho từ nội dung còn thiếu
Theo đúng `../dong-nghia/KHUON.md` (luật 1–10). Từ chức năng, thứ, tháng: không cần (bỏ trống, không ghi khoá `dn`).

## `ex`: câu ví dụ bối cảnh công sở (điều 2)
Câu ví dụ hiện có không thuộc bối cảnh TOEIC (đời thường, gia đình, trường học) thì viết câu mới: `ex` (≤ 14 chữ, A2–B1, chứa đúng từ) + `exVi`. Câu đã ổn thì không ghi khoá `ex`. Câu ví dụ không được trùng câu `dn.g`.

## Mẫu
```json
{
 "by": {"nh": [["until","nghĩa","by = trước hoặc đúng hạn (submit it by Friday); until = kéo dài đến lúc đó (open until 9)"],["buy","âm","Part 2: by / buy cùng âm /baɪ/; nghe cả câu để chọn"]]},
 "before": {"nh": [["ago","ngữ pháp","ago tính từ bây giờ, đứng sau (two days ago); before tính từ một mốc khác (two days before the meeting)"]]},
 "receive": {"nh": [["receipt","nghĩa","receipt (n) = hóa đơn, biên nhận (keep your receipt); receive (v) = nhận"],["reception","nghĩa","reception = quầy lễ tân / tiệc chiêu đãi (ask at reception)"]]}
}
```
