# Lời giao việc mẫu cho thợ khi soạn đề Đọc mới (từ Đề 22, rút từ Đề 21)

Chép nguyên, thay `NN` (số đề), `X` (chữ của tệp nguồn, Đề 21 = E, Đề 22 = F…), `S` (thư mục scratchpad của phiên).
Mỗi phiên thợ tốn ~30–60 nghìn token khi khởi động (sau khi gọt CLAUDE.md 5/12/2026; trước đó ~190 nghìn), nên GỘP việc, ít phiên.

## 0. Chuẩn bị phiên mới (phiên chính, máy)
Thư mục làm việc giữ bố cục cũ để các script chạy được:
- `S/so-luyen/v2/`: tải từ Sổ luyện (Artifact `read` với `paths`: `so-luyen-toeic.html` là trang (path `index.html`), `tuvung.json`, `lotrinh.json`, `de9.json` … `deNN-1.json`, `khung-tao-de.html`, `tu-loi.json`, `so-loi.json`). Đề 9–16 là đề ETS riêng: chỉ để trong scratchpad, KHÔNG chép vào repo.
- `S/tudien/`: chép từ repo `docs/hoc-toeic/tudien/` (thieu, luat, lap2, vontu, luat-de.json, nhap-mau.mjs → đổi NN).
- `S/kt/`: chép `tpl.html`, `build.mjs`, `wrap.py`, `md.mjs` từ `docs/hoc-toeic/khung-tao-de/`; thêm NN vào danh sách `K` (tpl.html) và vòng lặp của build.mjs. `wrap.py` có đường dẫn scratchpad cũ ở dòng `D=`: sửa thành S.
- Máy chủ thử: `node docs/hoc-toeic/khung-tao-de/srv.cjs S/so-luyen/v2` (cổng 8766).

## 1. Thợ soạn A (Sonnet medium): Part 5 + 6 + Part 7 bộ 1–8 trong MỘT phiên
Soạn Part 5 (30 câu), Part 6 (4 đoạn), Part 7 bộ 1–8 của đề TOEIC Reading "Đề NN". KHÔNG viết why / lg.
Đọc: docs/KHUON-SOAN-DE-DOC.md (§2–4, §4b, §5, §6, §7), S/deNN/thiet-ke-NN.json, S/deNN/phieuNN.json (tình huống + TÊN CỦA THỢ A: chỉ dùng nhóm `ten.A`), mẫu cấu trúc JSON ở §6 của khung.
Ghi S/de-moi/deX.json = {"moi":true,"p5":[…],"p6":[…],"p7":[bộ 1–8]}; ghi tệp sau MỖI phần (Part 5 → 6 → 7) để bị dừng không mất bài.
Part 5: phân bố đúng thiết kế, ~14–15 từ / câu, đáp án không trong danh sách đã dùng (`node docs/hoc-toeic/khung-tao-de/dan-de.mjs` in ra). Part 6: câu chèn đúng vị trí thiết kế, 3 câu sai sai vì mạch (thử mọi chỗ). Part 7: theo thiết kế (qt, vị trí ev, mã nhiễu), `sai` + `ev` mỗi câu, giới tính đại từ khớp Mr. / Ms.
Kiểm: `cd docs/hoc-toeic/khung-tao-de && node kiem.mjs S/de-moi/deX.json --de NN --tk S/deNN/thiet-ke-NN.json`; bỏ qua lỗi chỉ do thiếu bộ 9–15 / lời giải.

## 2. Thợ soạn B (Sonnet medium, chạy song song A): Part 7 bộ 9–15
Như A nhưng chỉ bộ 9–15, tên nhóm `ten.B`, ghi S/de-moi/deX-p7b.json; câu đối chiếu (x: 1) phải KHÔNG trả lời được khi chỉ đọc một văn bản; câu chèn [1]–[4] chỉ đúng một chỗ; dùng nhiều mẫu "indicated / according to / suggested / most likely" (cả đề cần indicated ≥ 10, suggested ~12).

## 3. Thợ thử (Sonnet medium, giai-mu): CHE BÀI trước rồi GIẢI MÙ, một phiên
Bước 1: chỉ đọc S/deNN/phieu-kb.txt, đoán, ghi S/deNN/tra-kb.json {"chon":{…},"ly":{…}}. GHI XONG mới sang bước 2.
Bước 2: đọc S/deNN/phieu-gm.txt, giải như thí sinh, ghi S/deNN/tra-gm.json {"chon":{…},"hai":{…},"ghi":{…}}.
Không đọc tệp nào khác.

## 4. Thợ soát (Opus high, soat-lai): một lượt
Như lời giao soát Đề 21 (xem đoạn "Thử quy trình mới ở Đề 21" trong khung §4b): lỗi nặng + soát kỹ câu Part 5 từ vựng (phiếu giải mù bỏ qua) + chống đoán ≥ 12 câu bị đoán đúng khi che bài; trả JSON cho `ap-sua.mjs`, ghi ra tệp S/soatNN/sua-soat.json. Bắt buộc ghi trong lời giao: với MỌI câu x: 1, che lần lượt từng văn bản, câu phải không trả lời được (Đề 21: bảng ghi sẵn tên người, văn bản sau nói lại sự kiện, lọt qua soát lần 1). Chạy `kiem.mjs` trước: mọi `M-TEN-TRUNG` phải đổi tên trước khi soát.

## 5. Thợ sau chốt (Sonnet medium): lời giải + từ điển trong MỘT phiên
Bước 1: why + lg cho 100 câu, viết lại `sai` theo phương án hiện tại (lượt soát thay nhiều phương án), ông / bà theo Mr. / Ms. Ghi tệp sau mỗi Part. `kiem.mjs … --chot` 0 lỗi. Sau bước này: thợ soát (Opus medium) đọc ngẫu nhiên ≥ 10 câu lời giải (og dịch sai, lý do sai, `sai` lệch câu hỏi, tên cũ, ông / bà).
Bước 2: từ điển: `node tudien/thieu.mjs` → S/deNN/dataNN.txt (+ ltNN.json) theo khuôn dòng mẫu dưới đây → `node tudien/nhapNN.mjs` → thieu về 0 → báo `lap2` / `vontu`.

Dòng mẫu từ điển (`w|toks|pos|ipa|vi|lv|ex|exVi|form`; ex là câu công sở tự soạn, chứa đúng chuỗi form; từ nhiều loại ghi "verb / adjective" và thêm mục ltNN.json `{"từ":[[pos, nghĩa, câu, dịch], …]}`):
```
noticeably|noticeably|adverb|/ˈnəʊtɪsəbli/|một cách rõ rệt|C1|Sales were noticeably higher in the second quarter than in the first.|Doanh số quý hai cao hơn quý một một cách rõ rệt.|noticeably
machinist|machinists|noun|/məˈʃiːnɪst/|thợ vận hành máy|C2|The factory is hiring two experienced machinists for the night shift.|Nhà máy đang tuyển hai thợ vận hành máy có kinh nghiệm cho ca đêm.|machinists
```

## 6. Đưa lên Sổ luyện (phiên chính, máy)
`node docs/hoc-toeic/khung-tao-de/chuyen.mjs S/de-moi/deX.json NN S/so-luyen/v2/deNN.json S/deNN/phieu-cuoi.txt` → gắn luật: thêm khoá "NN" vào `tudien/luat-de.json` (13–16 luật Part 5, xem cách gắn Đề 21) rồi `node tudien/luat.mjs` → thêm NN vào `THI`, `RO`, `DJ` và chữ "Đề 7, 8, 17–NN" trong `so-luyen-toeic.html` → `cd S/kt && node build.mjs && python3 wrap.py` → thử bằng srv.cjs → Artifact publish (url Sổ luyện, `root` S/so-luyen/v2, `files` deNN.json, tuvung.json, khung-tao-de.html) → chép luat-de.json, thieu.mjs về repo `docs/hoc-toeic/tudien/` → `node docs/hoc-toeic/khung-tao-de/bang-chung.mjs …` (cần đề nguồn của các đề trước: lấy từ bang-chung.json cũ; chỉ thêm đề mới bằng cách sửa script nếu đề cũ không còn trong scratchpad).

## Số phiên mục tiêu: 5 (A, B, thử, soát, sau chốt) + 1 phiên thử lại câu đổi (phiếu nhỏ) = 6. Đề 21 dùng 11.
