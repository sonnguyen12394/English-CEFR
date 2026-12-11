# Phiếu soạn gọn: đề TOEIC Phần Đọc (từ Đề 24)

Thợ soạn chỉ đọc tệp này + `thiet-ke-NN.json` + `phieuNN.json`. Không đọc `docs/KHUON-SOAN-DE-DOC.md`: tệp này đã rút các luật cần cho việc viết. Những gì máy tự đo (`kiem.mjs`) chỉ ghi một dòng ở cuối.
Bản đầy đủ, ví dụ thật, lịch sử lỗi: `docs/KHUON-SOAN-DE-DOC.md` §1–7 (chỉ phiên chính hoặc thợ soát đọc khi cần).

## 0. Chung
- Người, công ty, nơi chốn hư cấu; không tên hãng, thành phố, công viên có thật. Tiếng Anh Mỹ, văn phong công sở. KHÔNG chép câu ETS hay sách luyện thi.
- Chỉ dùng tên trong nhóm tên của bạn ở phiếu (`ten.A` / `ten.B`). Ghi Mr. / Ms. đúng giới tính trong phiếu; câu hỏi, phương án dùng he / she khớp.
- **Mỗi tên người, công ty, số hiệu (hoá đơn, đơn hàng) chỉ dùng trong MỘT đoạn / bộ.** Nhóm tên có 10–14 tên cho cả phần của bạn: chia trước tên nào cho bộ nào (Đề 24: 11 tên + 1 số hoá đơn lặp ở 2–3 bộ). Cần thêm tên thì tự đặt tên hư cấu mới, họ hiếm, rồi chạy kiem.
- Một năm lịch cho cả đề (phiếu ghi năm). Mọi "thứ + ngày" phải khớp năm đó.
- Cụm thời gian tương đối (this week, the rest of the week, next month, tomorrow) phải khớp ngày gửi văn bản (Đề 23: thư thứ Năm 6/3 viết "bận cả phần còn lại của tuần" mà buổi họp ở tuần sau).
- Viết `sai` (bảng sự thật) cho Part 7 TRƯỚC khi viết bài cho xong; KHÔNG viết `why` / `lg` (phiên sau làm).

## 1. Part 5 (30 câu)
- 13–16 từ / câu, có mệnh đề phụ hoặc cụm giới từ. Phân bố theo thiết kế (`t`).
- Từ vựng: 4 từ cùng loại, thường cùng hình; chọn bằng cụm cố định hoặc nghĩa cả câu; nhiễu là từ công sở thật.
- Dạng từ: 4 dạng của MỘT gốc. Động từ: câu hoặc câu kề có mốc (by the time, since, next week).
- Giới từ / liên từ: trộn loại từ trong 4 phương án. Đổi bộ nhiễu quen tay (despite, although, whereas, unless): dùng provided that, as long as, given, in case, notwithstanding…
- Đặt TỪNG phương án sai vào câu: có cách đọc nào làm nó đúng không (receives / received; "capable of" đi được với danh từ)? Có thì đổi.
- Mỗi từ xuất hiện một lần trong mọi phương án Part 5 + 6 (không vừa là nhiễu vừa là đáp án); không 2 nhiễu cùng nghĩa (hardly / barely).
- Đáp án Part 5 không nằm trong danh sách đã dùng mà `dan-de.mjs` in ra (≤ 6 / 30 trùng).

## 2. Part 6 (4 đoạn × 4 chỗ)
- 90–110 từ / đoạn. Vị trí câu chèn theo thiết kế (rải {1}–{4}). Mỗi đoạn một khuôn thì khác nhau; ≤ 1 chỗ trạng từ nối cả đề.
- Ít nhất 1 chỗ phải đọc câu KHÁC của đoạn mới chọn được.
- Câu chèn: 3 câu sai cùng chủ đề, đúng ngữ pháp, sai vì MẠCH. Làm 2 phép thử, ghi kết quả vào báo cáo:
  1. Đặt câu đúng vào mọi chỗ trống khác: chỉ hợp đúng 1 chỗ.
  2. Đặt từng câu sai vào chỗ chèn, đọc câu trước + câu đó + câu sau: phải gãy mạch RÕ (mâu thuẫn chi tiết, nhắc điều chưa có), không chỉ "hơi lệch ý" (Đề 23 câu 144: "6 trạm này thay trạm cũ" vẫn nối được với "Each of the six…").
- Tiêu đề không chứa chữ / gốc của đáp án; trong đoạn không có chữ của đáp án ở chỗ khác.
- Văn bản mô tả quy trình: nhiễu thì không dùng hiện tại đơn (vì cũng đúng). Không dùng nhiễu nội động từ đọc được nghĩa bị động (are printing).

## 3. Part 7 (15 bộ, 54 câu)
- Độ dài: văn bản đơn 130–170 từ; bộ nhiều văn bản 330–400 từ; cả Part ≥ 3.000.
- Theo thiết kế từng bộ: loại văn bản, chuỗi loại câu hỏi (`qt`), vị trí câu chứa đáp án (đầu / giữa / cuối), mã kiểu sai của 3 nhiễu:
  - **KN** (ETS ~54%): bài không nhắc tới; hợp lẽ thường. Câu từ gần nghĩa: 3 nhiễu là nghĩa khác của từ.
  - **NG** (~22%): bài có nhắc nhưng nói khác (số, ngày, người, mức độ).
  - **LC** (~21%): có thật trong bài nhưng không trả lời câu hỏi (sai chỗ, sai thời gian / người). Câu NOT: 3 phương án có trong bài.
  - **VK** (~3%): chi tiết của văn bản khác trong bộ (chỉ bộ nhiều văn bản).
  - Không dùng "từ tuyệt đối" (all, only, always) làm lý do sai: ETS gần như không dùng.
- **Chỉ tiêu cả đề** (máy đo khi gộp; Đề 25 thiếu cả hai, phải sửa thêm 90k token): ≥ 10 câu "What is indicated / stated about …?" (thợ A ≥ 4, thợ B ≥ 6); vốn từ ≥ 1.060 từ khác nhau, ≥ 200 từ B2+, ≥ 120 từ TOEIC: dùng từ công sở đa dạng NGAY khi viết, đừng lặp một từ (Đề 25 thêm câu sau khi soạn làm lệch 2 đáp án).
- Câu hỏi theo thứ tự bài. Bài nói thẳng thì hỏi "indicated / according to"; "suggested / most likely / concluded" phải ghép 2 chỗ của bài.
- Đáp án diễn đạt lại, không chép chữ của bài nhiều hơn nhiễu. 4 phương án song song (cùng khuôn, cùng chủ ngữ), dài lệch ≤ 2 từ; đáp án dài nhất ≤ 1 lần mỗi bộ.
- Từ gần nghĩa: 3 nhiễu là nghĩa KHÁC có thật của chính từ đó, cùng dạng.
- NOT: 3 phương án có trong bài, rải ở các đoạn khác nhau; đáp án cùng loại với 3 phương án kia.
- Ý định trong tin nhắn: nhiễu là cách hiểu theo nghĩa đen; không trùng cách hiểu của nhân vật khác trong chuỗi.
- Câu chèn [1]–[4]: móc vào chi tiết chỉ có ở câu ngay trước; thử mọi vị trí khác. Câu chèn không được vênh với bài (Đề 23: "hire eight workers" + câu chèn "một nửa là nhân viên chuyển lên toàn thời gian").
- Bộ nhiều văn bản: ≥ 1 câu đối chiếu (`x: 1`). Che lần lượt TỪNG văn bản: câu x: 1 phải KHÔNG trả lời được. Bảng / lịch không ghi sẵn tên người được hỏi; văn bản sau không nói lại sự kiện hay số của văn bản trước, chỉ để hệ quả.
- Mỗi quy định ghi rõ khung giờ / điều kiện; đọc lại cả bộ xem có tự mâu thuẫn không.
- Lời giải sẽ dịch theo bài, nên dùng cụm rõ chiều nghĩa: "no later than" = chậm nhất, "at the earliest" = sớm nhất.

### Chống đoán khi che bài (lỗi lớn nhất: Đề 21–23 lần đầu 81–88%, đích ≤ 70%)
Với mỗi câu, hỏi: người CHƯA đọc bài, chỉ thấy câu hỏi + loại văn bản, sẽ đoán gì? Rồi:
- hoặc đáp án là chi tiết riêng của bài, khác lẽ thường;
- hoặc một nhiễu chính là lẽ thường đó.
Cả 3 nhiễu cũng phải là câu trả lời ĐIỂN HÌNH cho câu hỏi đó. Không để từ tuyệt đối (every, all, only, never) chỉ nằm ở nhiễu.

Ví dụ trước → sau (tự soạn để minh hoạ, không thuộc đề nào):
1. "Why was the e-mail sent?" — trước: **To confirm a reservation** / To complain about noise / To sell a car / To apply for a loan → ai cũng đoán. Sau: 4 lý do đặt chỗ đều điển hình: To confirm a reservation / To change the number of guests / **To request a later check-in time** / To ask about parking; bài là e-mail xin nhận phòng muộn vì chuyến bay đổi giờ.
2. "What is indicated about the workshop?" — trước: **It requires registration** (lẽ thường). Sau: đáp án là chi tiết riêng "**It will be held in two languages**"; nhiễu "It requires advance registration" (KN: bài nói đến thẳng là được).
3. "What will Ms. Ortiz most likely do next?" — trước: **Call the supplier** (bước tự nhiên). Sau: bài nói nhà cung cấp đã gọi lại; đáp án "**Update the order form**"; nhiễu "Call the supplier" (LC: việc đã xong).
4. "What is suggested about the store?" — trước: **It is popular with customers**. Sau: đáp án ghép 2 chỗ (mở cửa từ 1998 + "our third location") → "**It has expanded over the years**"; nhiễu "It is popular with local residents" (KN).
5. NOT — trước: đáp án khác loại ("hire warehouse staff" giữa 3 việc đào tạo). Sau: cả 4 là việc đào tạo, 3 cái có trong bài.

## 4. Định dạng nộp (JSON)
```json
{"moi": true,
 "p5": [{"id":"dX-p5-01","t":"voc|form|verb|prep|conj|pron|det|struct","s":"Câu có ------- ở chỗ trống.","o":["4 phương án, đáp án ở vị trí xáo"],"a":"đáp án"}],
 "p6": [{"id":"dX-p6-01","tinh":"nhãn tình huống như phiếu","kind":"E-mail","title":"To: … · From: … · Subject: …","text":"Đoạn có {1} {2} {3} {4}.","gaps":[{"o":["4"],"a":"…","t":"word|tense|conn|insert"}]}],
 "p7": [{"id":"dX-p7-01","tinh":"…","kind":"Text message chain","docs":[{"title":"…","text":"…"}],
   "qs":[{"q":"Câu hỏi?","a":"đáp án","w":["3 nhiễu"],"qt":"purpose|detail|infer|not|syn|insert","sai":{"nhiễu":"KN|NG|LC|VK: vì sao sai, dựa vào bài"},"ev":"câu chứa đáp án, NGUYÊN VĂN từ bài (trống với NOT / chèn câu)","x":1}]}]}
```
- Part 7 tách `a` và `w` (máy tự xáo). Câu chèn Part 7: [1]–[4] nằm trong `text`, `a` = "[2]", `w` = 3 vị trí còn lại, câu cần chèn ghi trong `q`. `x: 1` chỉ ở câu đối chiếu.

## 5. Tự kiểm trước khi nộp
1. Chạy `node docs/hoc-toeic/khung-tao-de/kiem.mjs <tệp> --de NN --tk S/deNN/thiet-ke-NN.json`: 0 lỗi cho phần của bạn (bỏ qua lỗi chỉ vì thiếu phần của thợ kia). Mọi `M-TEN-TRUNG` phải đổi tên.
2. Máy đã đo (không cần tự đếm): số câu, độ dài, phân bố A–D, đáp án dài nhất, chép bài, câu indicated / suggested, tên trùng đề trước, khuôn so thiết kế.
3. Tự làm (máy không bắt): phép thử câu chèn, đặt từng nhiễu vào câu / bài, che từng văn bản cho câu x: 1, chống đoán, thứ + ngày, cụm thời gian tương đối.
4. Báo cáo ≤ 15 dòng: tệp đã ghi, kết quả kiem, kết quả 2 phép thử câu chèn, câu nào còn lo.
