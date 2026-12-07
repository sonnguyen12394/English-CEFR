# Lời giao: soạn dữ liệu "nhớ luật" cho lộ trình ngữ pháp TOEIC

Thư mục làm việc: /tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/nho  (gọi là N)

## Mục tiêu
Người học (trình độ A2–B1, học TOEIC) đang làm câu điền chỗ trống theo từng luật ngữ pháp, nhưng chưa có gì kiểm họ NHỚ LUẬT. Ta thêm cho mỗi luật:
1. `cue`: các LÝ DO ĐÚNG ngắn (dấu hiệu trong câu → loại từ / dạng cần chọn). Mỗi câu luyện sẽ được hỏi "Vì sao?" với 3 phương án: lý do đúng của nó + 2 lý do sai.
2. `ci`: với MỖI câu luyện (theo thứ tự 0, 1, 2…), chỉ số của `cue` giải thích đúng câu đó.
3. `sai`: 3–4 LÝ DO SAI dùng làm phương án nhiễu.
4. `nh`: 4–5 câu hỏi "nhớ luật" hỏi thẳng vào lý thuyết (không phải chép lại câu luyện).

## Mẫu đã duyệt (đọc kỹ trước khi soạn, theo đúng giọng và độ dài)
`N/mau.json` — 3 luật cn:doi, g:mao, dt:bd. Xem câu luyện của luật mẫu bằng: `node N/in.mjs 1 2 4` không in luật mẫu, nên muốn đối chiếu thì đọc `N/../so-luyen/v2/lotrinh.goc.json` (chỉ đọc).

## Luật soạn
- Tiếng Việt có dấu, câu ngắn. Mỗi lý do (cue, sai) dài 25–120 ký tự, dạng "dấu hiệu → loại / dạng".
- `cue`:
  - Nêu DẤU HIỆU trong câu, không chỉ tên loại.
  - KHÔNG chép đáp án vào cue (không ghi "although" khi đáp án là Although), để người học phải nối dấu hiệu với luật.
  - Thường 2–5 cue mỗi luật.
  - Nếu một câu luyện không khớp cue nào thì thêm cue cho nó. Mỗi cue phải có ít nhất 1 câu dùng.
- `ci`:
  - Đọc từng câu (câu, phương án, đáp án, lời giải "why") rồi chọn cue thật sự giải thích câu đó.
  - Độ dài mảng `ci` = số câu của luật.
- `sai`:
  - Phải SAI với MỌI câu của luật. Không được có lý do nào đúng với một câu nào đó.
  - Cùng dạng và độ dài gần bằng cue, để không đoán được bằng mắt.
  - Có ít nhất 1 lý do "đúng loại từ nhưng sai lý do" (vd. "Ô trống đứng đầu câu → liên từ, không cần xem phía sau").
  - Có ít nhất 1 lý do "đúng dấu hiệu nhưng sai loại" (vd. "Sau ô trống là cả mệnh đề → giới từ").
  - Có thể thêm hiểu lầm hay gặp của người Việt.
  - KHÔNG dùng dạng "…, nhưng chỉ khi X" nếu X có thật trong một câu luyện nào đó (đợt 1, 7/12/2026: 5/6 lỗi nặng là kiểu này, vd. "V-ing chỉ khi giới từ đứng đầu câu" trong khi một câu có "Before ___" đầu câu).
  - Phần "vì…" của lý do sai phải sai như một luật chung, không phụ thuộc câu.
- `nh` (4–5 câu, mỗi câu 4 phương án khác nhau, đúng 1 đáp án, `a` chép y một phương án, `why` ≤ 2 câu ngắn). Trộn các kiểu:
  1. Dấu hiệu → chọn loại / dạng.
  2. Phân biệt hai từ / dạng dễ lẫn.
  3. "Câu nào đúng luật?": 4 câu tiếng Anh NGẮN, MỚI (không lấy từ câu luyện), ngữ cảnh công sở, đúng 1 câu đúng ngữ pháp. 3 câu kia phải sai rõ, không tranh cãi.
  4. Điền vào luật: câu luật có chỗ trống ___.
- Đáp án `nh` không được lúc nào cũng là phương án dài nhất.
- Luật nhóm ch:* (Từ vựng · Cụm cố định / Từ đi kèm giới từ / Nghĩa cả câu / Từ nhiều nghĩa):
  - cue = cách nhận ra (từ đứng sát ô trống tạo cụm, giới từ đi sau, nghĩa cả câu quyết định, nghĩa của từ trong ngữ cảnh này…).
  - nh = hỏi chính các cụm / giới từ / nghĩa đã gặp trong câu luyện của luật đó (vd. "meet a ___ " → deadline).
- Kiến thức phải đúng theo ngữ pháp chuẩn (Cambridge / Oxford). Không chắc thì bỏ câu đó, soạn câu khác.

## Đầu ra
- Chỉ tạo đúng 1 tệp: `N/phan-X.json` (X do lời giao ghi).
- Dạng giống `mau.json`: `{ "id luật": {"cue":[…],"ci":[…],"sai":[…],"nh":[{"q","o","a","why"}]} }`.
- KHÔNG sửa tệp nào khác.

## Lệnh kiểm (bắt buộc chạy trước khi báo xong)
`node N/kiem.mjs N/phan-X.json` → phải 0 lỗi. Có dòng "nhắc" thì sửa, hoặc giải thích trong báo cáo.
Sau đó tự đọc lại: với mỗi luật, thử từng câu luyện với từng lý do `sai`. Nếu lý do sai nào có thể đúng với câu đó thì viết lại.

## Báo cáo (ngắn)
Số luật, số nh, số cue; các câu khó gán ci; các nhắc còn lại. Không commit, không push.
