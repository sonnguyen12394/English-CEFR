# Khuôn dữ liệu 🧩 Loại từ trong Từ điển (giai đoạn 1 mới, 12/12/2026)

Người sáng lập: "chọn mục trạng từ thì sẽ có các chỗ đứng khác nhau và mỗi chỗ đứng ý nghĩa ra sao". Mỗi loại từ có các CHỖ ĐỨNG (dạng `id` trong `dang.json`, vd. adverb:0…3). Luyện chỉ loại từ đó, mỗi câu 2 bài:
- **Bài 1 · đặt chỗ:** câu bị rút mất từ đích, người học chạm khe đúng để đặt nó vào.
- **Bài 2 · chỗ đứng + ý nghĩa:** câu đầy đủ, từ đích tô sáng; chọn từ đích đang ở chỗ đứng nào (các dạng cùng loại từ).

## Một mục (`vt.json`, mảng)
`{"id":"adverb:0","i":0,"w":[2,2],"s":[2,4],"d":["adverb:0"]}` (+ `"bo":"lý do"` nếu bỏ mục)
- `id`, `i`: câu số `i` của dạng `id` trong `xep.json` (câu `t` = mảng [chữ, loại]; `e` = dấu cuối).
- `w`: [đầu, cuối] chỉ số chữ của TỪ ĐÍCH (thường 1 chữ). Nó bị rút ra ở bài 1, tô sáng ở bài 2.
- `s`: mọi KHE đặt từ đích mà câu vẫn đúng ngữ pháp, tự nhiên, nghĩa gần như cũ. Rút `w` khỏi `t` còn mảng R; khe k = chèn TRƯỚC R[k]; k = R.length = cuối câu (trước dấu `e`). Khe gốc = `w[0]`, luôn có.
- `d`: mọi dạng CÙNG LOẠI TỪ (cùng phần trước dấu ":" của id) mà từ đích khớp trong câu này. Luôn có `id`.

## Luật
1. Từ đích là từ của loại từ đang luyện đứng ở đúng chỗ đứng của dạng. Nếu `tg` cũ lệch (vd. modal verb:2 "She must have left": đích phải là `must`, không phải `have`) thì sửa `w`.
2. Phrasal verb: từ đích là TIỂU TỪ (up, back, off…), vì bài học là chỗ đứng của tiểu từ: "set up the booth" / "set the booth up" đều đúng (s có 2 khe); "called them back" chỉ đúng sau tân ngữ đại từ (khe sau `them`, không có khe trước `them`).
3. Phrase (cụm cố định nhiều chữ, vd. in charge of): `w` là cả cụm.
4. `s` chỉ ghi khe người bản ngữ thật sự nói / viết (TOEIC, công sở). Ngữ pháp được nhưng gượng thì KHÔNG ghi. Trạng từ cách thức thường có 2–3 khe (trước động từ, sau tân ngữ, đôi khi cuối câu); trạng từ đầu câu có dấu phẩy chỉ đầu câu (chữ mang dấu phẩy theo nó).
5. Đổi chỗ làm đổi nghĩa rõ (only, even, also đổi phạm vi) thì KHÔNG ghi khe đó.
6. `d`: xét từng dạng cùng loại từ trong `dang.json` (`vt` = mẫu, `y` = ý nghĩa). Vd. noun:0 "The manager signed…": manager sau `the` (noun:0) VÀ là chủ ngữ đầu câu (noun:4) → `d` = ["noun:0","noun:4"]. Chỉ ghi khi khớp RÕ mẫu `vt`.
7. Cụm "chủ ngữ đầu câu" (noun:4) chỉ khi danh từ là đầu cụm chủ ngữ (The manager… → manager là chủ ngữ: có tính); danh từ sau giới từ trong chủ ngữ thì là noun:2.
8. adverb:0 (bổ nghĩa động từ) và adverb:2 (be + ___ + V3/V-ing): trạng từ nằm giữa be và V3 khớp CẢ HAI → d có cả hai.
9. Mục không dùng được (từ đích không thuộc loại từ, rút ra rồi câu vô nghĩa không đoán được, trùng mục khác) → thêm `"bo"`.
10. Không đổi `xep.json`. Chỉ ghi `vt.json`.

## Mẫu (phiên chính)
- adverb:0 #0 "Ms. Park [carefully] reviewed the budget." → `"w":[2,2],"s":[2,5],"d":["adverb:0"]` (R = Ms. Park reviewed the budget; khe 2 = trước reviewed, khe 5 = cuối câu: "reviewed the budget carefully").
- phrasal verb:1 #0 "Ms. Kim called them back." → `"w":[4,4],"s":[4],"d":["phrasal verb:1"]` (R = Ms. Kim called them; chỉ khe 4 cuối câu; "called back them" sai).
- modal verb:2 #1 "She must have left early." → `"w":[1,1],"s":[1],"d":["modal verb:2"]`.

## Luật thêm sau soát Opus (12/12/2026: 244/244 mục, 0 lỗi nặng, ĐẠT)
11. (thêm cho luật 8) Chỉ trạng từ cách thức (carefully, quickly…) giữa be và V3 mới ghi thêm adverb:0. already / still / recently / just giữa be và V3 chỉ ghi adverb:2.
12. Dạng con loại trừ dạng mẹ: modal verb:1 (modal + be + V3) và modal verb:2 (modal + have + V3) không ghi thêm modal verb:0.
13. (thêm cho luật 4) already / yet cuối câu là khe tự nhiên; ghi nhất quán (had left already, were paid already).
14. Ý nghĩa adverb:0 trong bài hiện rộng hơn ô Xem thêm: "cách thức, tần suất" (vì có câu always / usually).
