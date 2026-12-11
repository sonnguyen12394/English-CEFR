# Lời giao việc mẫu cho thợ khi soạn đề Đọc mới (từ Đề 24, rút từ Đề 21–23)

Chép nguyên, thay `NN` (số đề), `X` (chữ của tệp nguồn: Đề 23 = G, Đề 24 = H, Đề 25 = I…), `S` (thư mục scratchpad của phiên, đường dẫn đầy đủ).
Máy: `node docs/hoc-toeic/khung-tao-de/lam-de.mjs <bước> NN S [X]` (gọi tắt `LD`). Mỗi bước 1 lệnh, chỉ in kết luận.

## Tiết kiệm token (đích Đề 24: ≤ 1/2 Đề 23)
Đề 23: thợ ~800 nghìn token (soạn 292, che bài + giải mù 41, soát 214, thử lại 34, lời giải 111, soát cuối 108); phiên chính 138 lượt × ~150 nghìn ngữ cảnh (phiên đã dài) mới là phần tốn nhất.
1. **Làm mỗi đề trong một phiên MỚI**, chỉ nói "Làm Đề NN". Không làm việc khác trong phiên đó.
2. Phiên chính KHÔNG đọc tệp đề, phiếu, đầu ra thợ; chỉ đọc kết luận của `LD` và báo cáo thợ. Đọc câu cụ thể chỉ khi thợ báo lỗi.
3. Thợ soạn đọc `PHIEU-SOAN.md` (~1.500 chữ) thay cho `docs/KHUON-SOAN-DE-DOC.md` (64 KB).
4. Một lượt soát duy nhất, đặt SAU lời giải (Đề 23: soát cuối sau lời giải bắt 3 lỗi nặng mà lượt soát trước lời giải để lọt).
5. Đích: ≤ 45 lượt phiên chính; thợ ≤ 620 nghìn. Ghi số thật vào `docs/KHUON-SOAN-DE-DOC.md` §4b.

| Bước | Ai | Model · effort |
|---|---|---|
| 0 Chuẩn bị, phiếu dàn đề | phiên chính + `LD khoi` | Opus medium |
| 1–2 Soạn A, B (song song) | soan-theo-khuon | Sonnet medium |
| 3 Che bài + giải mù | giai-mu | Sonnet medium |
| 4 Lời giải + từ điển | soan-theo-khuon | Sonnet medium |
| 5 Soát (một lượt) | soat-lai | Opus high |
| 6 Thử lại câu đã sửa | giai-mu | Sonnet medium |
| 7 Luật, đăng, ghi số, commit | phiên chính + `LD chot / luat / dang` | Opus medium |

## 0. Chuẩn bị (phiên chính)
1. `LD khoi NN S` → in danh sách tệp Sổ luyện còn thiếu. Artifact `list` → trang "Sổ luyện TOEIC" (KHÔNG ghi link trang vào repo: trang có đề ETS) → Artifact `read` với `paths` theo danh sách rồi chép vào `S/so-luyen/v2/` (`index.html` → `so-luyen-toeic.html`). Đề 9–16 là đề ETS riêng: chỉ để trong scratchpad, KHÔNG chép vào repo. Chạy lại `LD khoi NN S` đến khi báo đủ.
2. Viết `S/deNN/phieuNN.json` (19 nhãn tình huống, `ten.A` 14 tên + `ten.B` 10 tên có Mr. / Ms., vị trí câu chèn Part 6, năm lịch) theo `S/deNN/thiet-ke-NN.json` và `S/deNN/da-dung.txt`. Kiểm: `node docs/hoc-toeic/khung-tao-de/dan-de.mjs S/deNN/phieuNN.json` 0 lỗi.

## 1. Thợ soạn A (Sonnet medium): Part 5 + 6 + Part 7 bộ 1–8, một phiên
Soạn Part 5 (30 câu), Part 6 (4 đoạn), Part 7 bộ 1–8 của đề TOEIC Reading "Đề NN". KHÔNG viết why / lg.
Đọc ĐÚNG 3 tệp: `docs/hoc-toeic/khung-tao-de/PHIEU-SOAN.md`, `S/deNN/thiet-ke-NN.json`, `S/deNN/phieuNN.json` (chỉ dùng tên nhóm `ten.A`). Không đọc `docs/KHUON-SOAN-DE-DOC.md`, không đọc đề cũ.
Ghi `S/de-moi/deX.phanA.json` (ghi tệp sau mỗi Part). Kiểm: `cd docs/hoc-toeic/khung-tao-de && node kiem.mjs S/de-moi/deX.phanA.json --de NN --tk S/deNN/thiet-ke-NN.json`; bỏ qua lỗi chỉ do thiếu bộ 9–15. Báo cáo theo mục 5 của phiếu.

## 2. Thợ soạn B (Sonnet medium, song song A): Part 7 bộ 9–15
Như A nhưng chỉ bộ 9–15 (câu đánh số tiếp sau bộ 8), tên nhóm `ten.B`, ghi `S/de-moi/deX-p7b.json` dạng `{"p7":[…7 bộ]}`. Câu đối chiếu x: 1 phải KHÔNG trả lời được khi chỉ đọc một văn bản.
→ Phiên chính: `LD gop NN S X` (gộp, kiem, phiếu, đo lặp + vốn từ). Còn lỗi kiem thì gửi lại đúng thợ đó (SendMessage), không mở phiên mới.

## 3. Thợ thử (Sonnet medium, giai-mu): CHE BÀI trước rồi GIẢI MÙ, một phiên
Bước 1: chỉ đọc S/deNN/phieu-kb.txt, đoán, ghi S/deNN/tra-kb.json {"chon":{…},"ly":{…}}. GHI XONG mới sang bước 2.
Bước 2: đọc S/deNN/phieu-gm.txt, giải như thí sinh, ghi S/deNN/tra-gm.json {"chon":{…},"hai":{…},"ghi":{…}}.
Không đọc tệp nào khác. Báo: số câu mỗi tệp.
→ Phiên chính: `LD cham NN S` (giải mù, câu "hai" / "ghi", che bài % + danh sách câu đoán đúng: chuyển nguyên cho thợ soát).

## 4. Thợ lời giải + từ điển (Sonnet medium), một phiên, TRƯỚC soát
Bước 1: why + lg cho 100 câu trong `S/de-moi/deX.json`, theo khuôn đề đã chốt `S/de-moi/de<chữ trước>.json` (đọc vài câu mỗi Part). Ghi tệp sau mỗi Part; sao lưu trước. lg = {og: đủ 4 khoá đúng chuỗi phương án, ly, ct (Part 5–6), dich}. Ông / bà theo Mr. / Ms. Part 7: giữ `sai`, chỉ sửa khoá lệch / lý do mơ hồ. Dịch đúng chiều nghĩa ("no later than" = chậm nhất). Không đổi câu hỏi / phương án / đáp án / bài; thấy lỗi thì BÁO.
Bước 2: `LD chot NN S X` (kiem --chot, chuyển sang Sổ luyện, đếm từ thiếu) → soạn `S/deNN/dataNN.txt` (+ `ltNN.json` nếu từ nhiều loại) theo dòng mẫu dưới → `cd S && node tudien/nhapNN.mjs && node tudien/thieu.mjs` → Đề NN về 0.
Báo: kiem --chot, số từ thêm, câu nghi có lỗi.

Dòng mẫu từ điển (`w|toks|pos|ipa|vi|lv|ex|exVi|form`; ex là câu công sở tự soạn, chứa đúng chuỗi form; từ nhiều loại ghi "verb / adjective" và thêm mục ltNN.json `{"từ":[[pos, nghĩa, câu, dịch], …]}`):
```
noticeably|noticeably|adverb|/ˈnəʊtɪsəbli/|một cách rõ rệt|C1|Sales were noticeably higher in the second quarter than in the first.|Doanh số quý hai cao hơn quý một một cách rõ rệt.|noticeably
machinist|machinists|noun|/məˈʃiːnɪst/|thợ vận hành máy|C2|The factory is hiring two experienced machinists for the night shift.|Nhà máy đang tuyển hai thợ vận hành máy có kinh nghiệm cho ca đêm.|machinists
```

## 5. Thợ soát (Opus high, soat-lai): MỘT lượt, đọc đề + lời giải
Đọc `S/de-moi/deX.json` (đề + `sai` + lời giải), số câu xem `S/so-luyen/v2/deNN.json` (u[].qs[].n). Chỉ đọc, không sửa tệp. Kèm vào lời giao: kết quả `LD cham` (câu đoán đúng khi che bài, câu "hai" / "ghi").
Tìm:
1. Đáp án sai / ≥ 2 phương án được / không phương án nào đúng. Tự tính mọi phép tính tiền, ngày, giờ; thứ + ngày khớp năm lịch; cụm thời gian tương đối (rest of the week, next month) khớp ngày gửi văn bản.
2. Part 6 câu chèn: đặt câu đúng vào mọi chỗ khác; đặt từng câu sai vào chỗ chèn, đọc câu trước + câu đó + câu sau: phải gãy mạch RÕ.
3. Part 7 câu chèn [1]–[4] chỉ 1 chỗ; câu chèn không vênh với bài.
4. MỌI câu x: 1: che lần lượt từng văn bản, câu phải không trả lời được (bảng ghi sẵn tên, văn bản sau nói lại sự kiện).
5. Chống đoán: ≥ 12 câu bị đoán đúng khi che bài: viết lại nhiễu cho điển hình, có khi đổi chi tiết bài (PHIEU-SOAN.md mục "Chống đoán").
6. Part 5 từ vựng (phiếu giải mù bỏ qua): đặt từng nhiễu vào câu.
7. Lời giải: why / ly nói sai bài, og dịch sai, `sai` không khớp phương án / câu hỏi, dich sai chiều nghĩa, ông / bà lệch, tên không có trong bài.
8. Tiếng Anh sai; mâu thuẫn trong bộ; tên trùng (chạy `kiem.mjs` trước: mọi `M-TEN-TRUNG` phải đổi).
Trả: bảng lỗi nặng ≤ 1 trang + JSON cho `ap-sua.mjs`, ghi vào `S/soatNN/sua-soat.json` qua báo cáo (phiên chính ghi tệp): `[{"cau":147,"truong":"w|o|a|q|s|ev|text|title|why|sai|lg","cu":"chuỗi cũ, đúng 1 lần trong trường","moi":"…","ly":"…"}]`. **Mỗi lần đổi phương án hay chữ trong bài: kèm dòng sửa why, lg (ly, og nghĩa, dich) và `sai` tương ứng** (Đề 23 câu 181: đổi nhiễu mà `sai` còn lý do cũ). Khoá og tự đổi theo phương án, không cần dòng sửa khoá.
→ Phiên chính: `LD sua NN S X S/soatNN/sua-soat.json` (áp, kiem --cu, dựng phiếu thử lại chỉ gồm bài có câu đã sửa ở S/deNN/r2). Từ mới do sửa: `LD chot` rồi thêm vài dòng vào dataNN.txt, `nhapNN.mjs`.

## 6. Thợ thử lại (Sonnet medium, giai-mu)
Như bước 3 với thư mục `S/deNN/r2/`. → `LD cham NN S r2`. Che bài chỉ đo lại MỘT lần (sai số ±6%): ≤ 75% thì dừng.

## 7. Đưa lên Sổ luyện (phiên chính)
1. `LD chot NN S X` → xem bảng gợi ý luật (máy gợi ý theo đáp án + chữ quanh chỗ trống; Đề 23 khớp 21/23 câu gắn tay). Duyệt, sửa dòng "?", ghi `S/deNN/luat-NN.json` (13–16 luật khác nhau) → `LD luat NN S ghi`.
2. `LD dang NN S X`: thêm NN vào danh sách các trang, dựng khung, thử trang (Chromium, KHÔNG thay iPhone), chép luat-de.json, thieu.mjs, build.mjs, tpl.html về repo, cập nhật bang-chung.json.
2b. Cụm của đề (bước ② Cụm): `node docs/hoc-toeic/cum/do-de.cjs S/so-luyen/v2 ghi && cp docs/hoc-toeic/cum/col.json S/so-luyen/v2/` → đề mới có số cụm > 0.
3. Artifact publish: url Sổ luyện, `root` S/so-luyen/v2, `files` deNN.json, tuvung.json, khung-tao-de.html, col.json (tệp đăng chưa đọc trong phiên thì `read` trước, so: bản mới chỉ thêm, không mất).
4. Ghi số token từng thợ + số lượt phiên chính vào `docs/KHUON-SOAN-DE-DOC.md` §4b, bài học mới vào sổ lỗi (§5) và `PHIEU-SOAN.md` nếu là luật viết; commit, push.

## Số phiên thợ: 6 (A, B, thử, lời giải, soát, thử lại). Đề 21: 11 · Đề 22–23: 6–7.
