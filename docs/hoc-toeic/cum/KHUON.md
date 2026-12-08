# Khuôn soạn CỤM TỪ (collocation) cho Sổ luyện TOEIC

Mục tiêu: người Việt học TOEIC (đích 600–750) thuộc các cụm từ đi kèm hay gặp trong Part 5–7. Mỗi cụm học 2 bước: nối cụm ↔ nghĩa, rồi điền "chọn từ đi kèm" (4 từ cùng loại, kiểu Part 5).

## Thư mục: S = /tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/cum
- `mau.json`: 10 cụm mẫu ĐÃ DUYỆT. Đọc kỹ, làm đúng như vậy.
- `ung-vien.json`: 315 cụm rút từ lời giải Đề 7–24 `{p, vi, de:[số đề], s}`. Có rác (A or B, last spring, be submitted, between A and B, cụm tự do không phải collocation): bỏ. Trường `s` là câu của đề: KHÔNG chép, chỉ để hiểu ngữ cảnh.
- `kiem-cum.mjs`: máy kiểm.

## Loại (k) và từ được che (w)
| k | Tên | w = từ che | Ví dụ |
|---|---|---|---|
| VN | Động từ + danh từ | động từ | hold a meeting, place an order |
| AN | Tính từ + danh từ | tính từ | competitive salary, prompt reply |
| NN | Danh từ ghép | danh từ ĐẦU | expense report, board of directors (che board) |
| RA | Trạng từ + tính từ / động từ | trạng từ | highly recommended, widely available |
| GT | Cụm có giới từ (từ + giới từ, giới từ + danh từ) | giới từ | free of charge (che of), in writing (che in), comply with (che with) |

## Định dạng một nhóm
`{"id":"vn-hop","k":"VN","t":"Họp & báo cáo","C":[ ...8–12 cụm... ]}`
Một cụm: `{"p","vi","w","o":[3 nhiễu],"s":"câu có đúng một ___ thay cho w","sVi","de":[số đề trong ung-vien, không có thì []]}`
- `id` nhóm: `<k thường>-<chủ đề ngắn không dấu>`, duy nhất. Mỗi nhóm 8–12 cụm, cùng k, cùng chủ đề.
- Chủ đề (t) dùng bộ này: Họp & báo cáo · Nhân sự & tuyển dụng · Mua bán & đơn hàng · Tài chính & kế toán · Đi lại & khách sạn · Sự kiện & hội nghị · Khách hàng & dịch vụ · Sản phẩm & tiếp thị · Văn phòng & thiết bị · Xây dựng, bảo trì & sản xuất · Thường dùng (cụm chung không thuộc chủ đề nào). Thiếu cụm cho một chủ đề thì gộp, không độn.
- Trong nhóm: cụm có trong ung-vien (de không rỗng) đứng trước.

## Luật nội dung (quan trọng nhất)
1. **Chỉ chọn collocation thật, hay gặp trong TOEIC / văn công sở** (người bản xứ nói tự nhiên, từ điển collocation Oxford có). Không chọn cụm tự do (last spring, new office).
2. `p` ở dạng từ điển: động từ nguyên thể, có mạo từ khi cần (submit a proposal).
3. `vi`: nghĩa ngắn tiếng Việt có dấu, 2–6 chữ, đúng nghĩa trong công sở.
4. `s`: câu MỚI tự viết, 9–20 từ, văn công sở, người / công ty hư cấu. Đặt w vào phải đúng ngữ pháp NGUYÊN DẠNG (không chia): dùng sau will / can / must / to / please, hoặc chủ ngữ số nhiều thì hiện tại. Câu không chứa nguyên cụm `p` ở chỗ khác.
5. `o` (3 nhiễu): CÙNG loại từ với w, đúng ngữ pháp khi đặt vào câu, nhưng KHÔNG đi kèm được với từ còn lại của cụm. Ưu tiên bẫy thật của người Việt:
   - cùng nghĩa tiếng Việt: làm → make / do; nói → speak / talk / tell / say; mượn → borrow / lend.
   - nội / ngoại động từ: raise / rise, lay / lie; động từ cần giới từ (participate, reply, apply) đặt vào chỗ cần ngoại động từ.
   - giới từ: in / on / at / for / of / with lẫn nhau.
   **Đặt TỪNG nhiễu vào câu và tự hỏi: người bản xứ có nói được không (kể cả Anh-Anh)?** Được thì đổi nhiễu. Mẫu: "set a meeting", "make notes", "achieve an agreement", "discuss an issue" đều dùng được → không dùng làm nhiễu.
6. Mỗi chỗ trống chỉ một đáp án. Không dùng w của cụm này làm nhiễu của cụm khác trong cùng nhóm nếu nó cũng đúng ở câu đó.
7. `sVi`: dịch tự nhiên cả câu (có cụm đã dịch theo `vi`).
8. Không trùng `p` trong toàn tệp (kể cả biến thể: "place an order" / "place orders" coi là trùng).

## Tự kiểm
`node S/kiem-cum.mjs <tệp> --de /tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/so-luyen/v2` → 0 lỗi. Sau đó đọc lại từng cụm theo luật 5 (máy không bắt được).
