# Luật soạn bài học thuộc TOEIC (khuôn đã duyệt, rút kinh nghiệm 2 lần soát)

Thư mục: `content/hocthuoc/` (chạy lệnh ở gốc repo). Máy kiểm: `node tools/hocthuoc/check.mjs content/hocthuoc/baiN.js`.

- Đầu vào: `baiN.in.json` có L = câu [người nói, câu tiếng Anh, '', mã giọng], exq = câu hỏi đề thật, dang, kind, title, nguon, g (bảng của đề nếu có).
- Khuôn mẫu, đọc kỹ trước khi soạn:
  - bai2.js: bài nói.
  - bai7.js: hội thoại 3 người.
  - bai9.js, bai12.js: văn bản Part 6.
  - bai19.js, bai23.js: văn bản Part 7.
  - bai24.js: bộ hỏi – đáp Part 2.
- Đầu ra: `baiN.js` chứa `const BAIN = { meta, L, IPA, STR, LK, INT, PAU, EL, VNK, CUM, VNY, EXQ, NEWQ2, MU };`. Chỉ tạo tệp của mình, không sửa tệp khác.

## Luật

0. **Chọn mục:** 7 cụm từ + 5 điểm ngữ pháp có TRONG bài, ưu tiên thứ hay ra trong TOEIC: cụm công sở, collocation, loại từ Part 5, thì, bị động, mệnh đề quan hệ, giới từ / liên từ, to V / V-ing, so sánh. Không chọn tên riêng, không chọn từ quá dễ. Bài ngắn, ít điểm ngữ pháp thì chọn cả cấu trúc câu (câu hỏi Wh-, đề nghị "Would you like…", mệnh lệnh lịch sự…).
1. **L:** giữ NGUYÊN người nói, câu tiếng Anh, mã giọng. Chỉ điền bản dịch tiếng Việt tự nhiên. Dòng tiêu đề, dòng giờ trong lịch cũng dịch, giữ tên riêng.
2. **meta** = { de, dang, t, sub, who }:
   - de: 'Đề X · Part Y · <loại>'.
   - dang: đúng chuỗi `dang` của đầu vào.
   - t: tên bài tiếng Việt ngắn.
   - sub: 1 câu, kết thúc "Chạm một câu để nghe và xem dịch.".
   - who: { <mỗi người nói>: [vai tiếng Việt, nhãn ngắn ≤ 4 ký tự] }.
     - Hội thoại: A nữ, B nam, C nữ thứ hai (giọng của app), ví dụ A: ['Khách', 'Nữ'].
     - Bài nói N: [vai đúng bài, '📢'].
     - Văn bản W: ['E-mail' | 'Thư' | 'Thông báo' | 'Tin nhắn' | 'Hoá đơn' …, '✉️'].
     - Part 2: A: ['Người hỏi', 'Nữ'], B: ['Người đáp', 'Nam'].
3. **IPA** Anh–Mỹ, mỗi câu một chuỗi các từ cách nhau bằng "|".
   - SỐ TỪ = số từ của câu tách theo dấu cách. Ký hiệu đứng riêng ("—", "(1)", "·") chép nguyên.
   - Từ chức năng đọc dạng nhẹ (of /əv/, to /tə/, can /kən/, the /ðə/ hoặc /ði/ trước nguyên âm).
   - Ngày tháng đọc số thứ tự. Giờ "9:00" đọc "naɪn".
   - Viết theo dạng `[...].map(x => x.split('|'))`.
4. **STR / LK / EL / INT / PAU** như mẫu. Chỉ ghi nối âm, nuốt âm có thật; không có thì để mảng rỗng. "thank you" là nối âm, không phải nuốt âm.
5. **VNK:** mỗi câu 1–5 cụm (câu > 4 từ thì ≥ 2 cụm). Ghép các cụm bằng dấu cách PHẢI ra đúng y bản dịch.
6. **VNY:** mỗi câu 0–5 ý chính, mỗi ý vài cách nói. Không dùng từ quá chung (được, để, có, là, và, của, cho, đi, rồi).
7. **EXQ** lấy từ exq:
   - Thường: { q, o: [a, ...w], a: 0, vi: lời giải tiếng Việt ngắn trích câu chứa đáp án }.
   - Part 6: q = 'Chỗ trống k: ' + câu chứa chỗ đó, đáp án thay bằng ___. Câu chèn thì q = "Câu nào điền vào chỗ trống k hợp nhất?".
   - exq < 3 câu thì tự thêm câu hỏi đúng sự thật trong bài. Câu Part 2 chỉ có 3 phương án thì thêm 1 nhiễu.
8. **NEWQ2:** 7 câu MỚI có ___, 4 phương án, a: 0 (đáp án luôn ở vị trí ĐẦU, app tự xáo).
9. **CUM:** 7 [cụm, nghĩa].
10. **MU:** 12 mục, 7 từ vựng (v1..v7, g:'v', có vi) rồi 5 ngữ pháp (g1..g5, g:'g'). Mỗi mục có t, line, hl (chép NGUYÊN VĂN trong câu đó) và 4 bậc:
    - b1: s chép nguyên văn từ câu của bài, phần đang hỏi bọc [[ ]]. Ngữ pháp: vi kết thúc bằng " · 🧱 Bài Nền liên quan: <tên> · <cấp>".
    - b2: 'Câu mới: “…” — …', kiểm tra hiểu.
    - b3: từ vựng 1 câu, ngữ pháp 2 câu; có ___.
    - b4: tự gõ: q có ___, hint, ans: [MỌI đáp án chấp nhận], vi.
    - Câu trắc nghiệm luôn a: 0.
11. **Mỗi câu trắc nghiệm CHỈ MỘT đáp án đúng.**

## Lỗi nặng đã gặp: phải tự kiểm từng câu

- **Nhiễu thì quá khứ, to V, V-ing, từ nối gần nghĩa vẫn hợp câu.** Ví dụ "The bus ___ at the station every ten minutes": "stopped" cũng đúng. "We had not received your payment yet": "had" cũng đúng. "Meanwhile, the company cut its costs" cũng hợp lý. Câu chia thì PHẢI có mốc khoá (tomorrow, next week, every day + chủ ngữ số ít, already, since…), hoặc nhiễu phải sai ngữ pháp thật. Đặt từng phương án nhiễu vào chỗ trống, đọc lên, nếu thành câu đúng thì thay nhiễu khác.
- **b4 thiếu đáp án hợp lý.** Gợi ý "vì" thì phải nhận because / as / since. "người tham dự" thì nhận participants / attendees. "bao gồm" thì nhận cover / include. Nhận cả dạng viết tắt ('ll, n't) và nháy cong ’.
- **Câu mới sai collocation:** "register to the conference" sai, phải là "register for". Đọc lại mọi câu tiếng Anh tự soạn.
- **b3 chép nguyên câu b2 hoặc NEWQ2** thì lộ đáp án. Câu luyện trong một bài không được trùng nhau.
- **Dịch và VNK phải khớp:** sửa bản dịch thì sửa luôn VNK.

## Kiểm

Sau mỗi bài chạy: `node /tmp/claude-0/-home-user-English-CEFR/48c67d5c-dc08-58ba-be65-4b058158838d/scratchpad/bai/check.mjs /tmp/claude-0/-home-user-English-CEFR/48c67d5c-dc08-58ba-be65-4b058158838d/scratchpad/bai/baiN.js`, sửa tới khi in "OK bài N". Rồi tự đọc lại đáp án, nhiễu, dịch.

## Bài 💬 Giao tiếp hằng ngày (đặc tả 022, v211; mẫu đã làm: bai1001 hội thoại · bai1002 chat nhóm ✉️ · bai1003 hỏi – đáp)

Khác bài TOEIC ở chỗ bài gốc do Claude TỰ SOẠN, không lấy từ đề. Mọi luật ở trên vẫn áp dụng (máy kiểm `check.mjs` như nhau).

- **Số bài** từ 1001 (bài TOEIC < 1000). Mỗi chủ đề 10 bài: 🗣 Hội thoại 4 · 💬 Hỏi – đáp 2 bộ (10 câu mỗi bộ) · 📢 Bài nói 2 · ✉️ Tin nhắn / chat 1 · 📄 Đọc hiểu 1 (kế hoạch mục 2.2).
- **Chủ đề** (mã `chu`, mục 2.2 của `docs/KE-HOACH-HOC-THUOC.md`): gt-bt · gt-bb · gt-st · gt-cx · gt-kc · gt-hn · gt-hd · gt-kh. KHÔNG soạn tình huống TOEIC đã có (mua sắm, nhà hàng, đặt vé, khách sạn, bác sĩ, thuê nhà, sửa đồ, gọi điện đặt lịch).
- **baiN.in.json viết tay** (không chạy prep2): `{ n, nguon: '💬 Giao tiếp · <chủ đề> · bài tự soạn', id: 'gt-<chủ đề>-NN', muc: 'gt', chu, dang, kind, title, g: null, L: [[người nói, câu tiếng Anh, '', '']], exq: [{ q, a, w: [3 sai], why }] }`; dạng 💬 Hỏi – đáp thêm `p2: [{ q, o: [3 lời đáp], a: chỉ số đúng }]` (bộ ⚡ Phản xạ, xoay vị trí đúng 0 / 1 / 2). Cách nhanh: soạn baiN.js trước rồi sinh in.json từ L + EXQ (như đã làm cho bai1001–1003).
- **meta.de** = '💬 Giao tiếp · <biểu tượng> <chủ đề> · <loại>' (không ghi "Đề N"). `who`: tên riêng tiếng Anh + 'Nữ' / 'Nam'; chat nhóm W: ['Chat nhóm', '✉️'].
- **Độ dài, cấp**: A2–B1. Hội thoại 2–3 người 80–140 từ; bài nói (một người kể / tin nhắn thoại / vlog) 70–120 từ; ✉️ tin nhắn / chat nhóm / bài mạng xã hội 4 chỗ trống (q = 'Chỗ trống k: <câu chứa chỗ đó với ___>', câu phải có nguyên văn trong một dòng của L); 📄 blog / diễn đàn ngắn + ≥ 3 câu hỏi hiểu; 💬 10 câu nói thường ngày + lời đáp tự nhiên.
- **Lối nói thân mật** (bắt buộc, test C104): trong 7 cụm CUM có ≥ 2 cụm dạng `[cụm, nghĩa, '💬 … khi nào dùng / không dùng (thi, e-mail công việc)']` (gonna, kinda, No way!, Sounds good, Count me in, Got it…).
- **EXQ** tự soạn ≥ 3 câu, đáp án chỉ một (đặt từng phương án sai vào chỗ trống / câu hỏi để thử). Phương án sai của 💬 Hỏi – đáp không được là lời đáp gián tiếp hợp lý.
- **Giọng**: chưa có Kokoro thì để mã giọng rỗng '' (trang đọc bằng giọng máy); khi dựng Kokoro thì thêm nguồn `content/hocthuoc` vào `tools/build-audio.py`.
- **Tên bài Nền** trong MU g: chép đúng `title` trong `np.json` (máy đo được; v210 sai 20 / 195 chỗ).
- Không sinh VNY / IPA / STR / LK bằng script (v210: một nhóm bài bị trả lại vì việc này).

## Bài 🎤 TOEIC Nói – Viết (đặc tả 023, v226; mẫu đã làm: bai2001 Đọc to · bai2061 Trả lời email)

**Bài mẫu mức điểm tối đa (v228; thang công khai của ETS diễn giải bằng lời của Claude, số từ là ý kiến của Claude theo tốc độ nói ~130 từ / phút):**

| Câu | Thang | Bài mẫu mức tối đa cần | Số từ |
|---|---|---|---|
| Nói Q1–2 đọc to | 0–3 | đoạn đọc tự nhiên, có liệt kê, câu hỏi, số | 55–80 |
| Nói Q3–4 tả ảnh | 0–3 | mở bằng bối cảnh → người / vật chính (vị trí) → việc đang làm → chi tiết phụ → cảm nhận; đúng ảnh | 60–75 |
| Nói Q5–6 (15 giây) | 0–3 | trả lời thẳng + 1 lý do / chi tiết, câu trọn | 30–40 |
| Nói Q7 (30 giây) | 0–3 | ý kiến / câu trả lời + 2 lý do + 1 ví dụ, có từ nối | 65–80 |
| Nói Q8–9 (15 giây) | 0–3 | thông tin ĐÚNG bảng, câu trọn, không thêm điều bảng không có | 20–35 |
| Nói Q10 (30 giây) | 0–3 | tóm tắt ≥ 2 mục của bảng theo thứ tự, có từ nối (first, then, also) | 60–75 |
| Nói Q11 (60 giây) | 0–5 | ý kiến rõ → 2 lý do → ví dụ cụ thể → kết luận; câu đa dạng | 120–140 |
| Viết Q1–5 | 0–3 | MỘT câu đúng ngữ pháp, đủ 2 từ, hợp ảnh; nên có mệnh đề phụ | 8–15 |
| Viết Q6–7 email | 0–4 | chào → làm ĐỦ mọi việc đề yêu cầu, mỗi việc ≥ 1–2 câu → kết; giọng đúng người nhận; từ nối | 110–140 |
| Viết Q8 luận | 0–5 | mở bài nêu ý kiến → 2–3 đoạn thân (lý do + ví dụ) → kết luận; cấu trúc câu đa dạng | 300–330 |

Bài mẫu là để HỌC THUỘC: câu rõ, tự nhiên, cấp B1–B2, không chen từ hiếm để "nghe cao"; điểm tối đa của TOEIC đến từ đủ ý + mạch lạc + đúng, không từ từ khó.

**Đề trọn (v227):** bài thuộc một ĐỀ 19 câu (`NV_DE` ở tools/hocthuoc/base.html: 11 bài theo thứ tự đọc to, đọc to, tả ảnh, tả ảnh, trả lời câu hỏi, theo thông tin, ý kiến, câu tả ảnh (5 câu), email, email, luận). Đề mới = 11 bài mới, mỗi bài chỉ ở 1 đề; chủ đề không trùng bài cùng dạng ở đề khác (kể cả đề tương tự `tl`). Số bài: đề N dùng 20N1… hoặc tiếp số trống của dạng. Thêm đề thì thêm một dòng vào `NV_DE`; test C106 kiểm thứ tự dạng và 11 Nói + 8 Viết.

Bài theo DẠNG câu của đề TOEIC Speaking & Writing (bản ETS 2018). Đề + bài mẫu do Claude TỰ SOẠN, KHÔNG chép đề ETS. Mọi luật ở trên vẫn áp dụng (check.mjs như nhau, thêm phần kiểm `meta.nv`).

- **Soạn ở nguồn** `content/hocthuoc/nv-src/bNNNN.mjs` (khuôn: b2001.mjs, b2061.mjs), rồi `node tools/hocthuoc/nv-mk.mjs content/hocthuoc/nv-src/bNNNN.mjs` → ghi `baiN.js` + `baiN.in.json`; rồi `node tools/hocthuoc/check.mjs content/hocthuoc/baiN.js`. Không sửa tay baiN.js.
- **Số bài và dạng** (`chu`; dạng `dang` để chọn cách hiện):
  | Số | chu | Dạng đề thật | dang | L (bài mẫu để học thuộc) | đề `de` của bài mẫu | `tl.items` (đề tự làm) |
  |---|---|---|---|---|---|---|
  | 2001–2009 | nv-doc | Nói Q1–2 Đọc to | 📢 Bài nói | chính đoạn đọc (60–80 từ, thông báo / quảng cáo / bản tin / giới thiệu; có 1 câu liệt kê 3 thứ, có tên riêng, số) | `{ vi }` hướng dẫn | 1 câu `{ txt: đoạn khác cùng kiểu, vi, mau: = txt }` |
  | 2011–2019 | nv-anh | Nói Q3–4 Tả ảnh | 📢 Bài nói | bài tả 30 giây (~60–75 từ: nơi chốn → người / vật chính → việc đang làm → chi tiết phụ → cảm nhận) | `{ pic, vi }` | 1 câu `{ pic, vi, kw, mau }` |
  | 2021–2029 | nv-hoi | Nói Q5–7 Trả lời câu hỏi | 💬 Hỏi – đáp | 3 cặp A hỏi / B đáp mẫu (đáp 15 / 15 / 30 giây ≈ 25 / 25 / 55 từ); nguồn BẮT BUỘC có `p2: [{ q, o: [3 lời đáp], a }]` (⚡ Phản xạ, như bài 💬 Giao tiếp) | `{ ctx: tình huống khảo sát, items: [{ q }×3] }` | 3 câu `{ q, kw, mau }`, `tl.ctx` |
  | 2031–2039 | nv-tt | Nói Q8–10 Trả lời theo thông tin | 💬 Hỏi – đáp | 3 cặp: người gọi hỏi / bạn trả lời theo bảng (Q10 tóm tắt ≥ 2 mục) | `{ info: { t, r: [[cột1, cột2]…] }, items: [{ q }×3] }` | 3 câu; câu 1 có `info`; nguồn có `p2` như nv-hoi |
  | 2041–2049 | nv-yk | Nói Q11 Nêu ý kiến | 📢 Bài nói | bài nói 60 giây (~110–130 từ: ý kiến → lý do 1 + ví dụ → lý do 2 → kết) | `{ q, vi }` | 1 câu `{ q, vi, kw, mau }` |
  | 2051–2059 | nv-cau | Viết Q1–5 Câu tả ảnh | ✉️ Văn bản | 5 câu, mỗi câu dùng đủ 2 từ cho sẵn | `{ items: [{ pic, words: [a, b] }×5] }` | 5 câu `{ pic, words, mau }` |
  | 2061–2069 | nv-mail | Viết Q6–7 Trả lời email | ✉️ Văn bản | email trả lời 6–8 câu (chào · cảm ơn · làm đủ 2–3 việc đề yêu cầu · kết) | `{ mail: { h: [From, To, Subject], txt }, vi }` | 1 câu `{ mail, vi, kw, mau }` |
  | 2071–2079 | nv-luan | Viết Q8 Bài luận | ✉️ Văn bản | bài luận ~300 từ, 4–5 đoạn (mở + ý kiến · lý do 1 + ví dụ · lý do 2 + ví dụ · kết) | `{ q, vi }` | 1 câu `{ q, vi, kw, mau }` |
- **Ảnh** `pic` = khuôn tranh Part 1 của app: `{ bg: 'in' | 'out' | 'sea', r: [[x, y, w, h, màu]…], e: [[emoji, x, y, cỡ]…], alt: 'mô tả ngắn tiếng Anh' }` (khung 320 × 200). Bài mẫu chỉ tả điều THẤY trong ảnh.
- **kw** = 3–5 nhóm từ khoá ý chính, mỗi nhóm vài từ thay nhau (máy đếm "Ý chính a/b"); viết thường, không ký hiệu.
- **Viết**: L là bài mẫu chia câu, speaker `W`, `who: { W: ['E-mail' | 'Bài viết', '✉️'] }`, `title` dòng đầu thư (chỉ email). EXQ nên có 4 câu "Chỗ trống k: <câu của L có ___>" (cho 🧩 Điền lại ô trống) + ≥ 2 câu hiểu bài.
- **Giờ** cố định trong trang (`NV_GIO`), không ghi vào bài: Đọc to 45 / 45 · Tả ảnh 45 / 30 · Hỏi đáp 3 / 15–15–30 · Theo bảng 45 đọc + 3 / 15–15–30 · Ý kiến 45 / 60 · Câu tả ảnh 8 phút · Email 10 phút · Luận 30 phút.
- **Cấp**: B1–B2, lối nói / viết công sở như đề thật. Người, công ty, nơi chốn hư cấu.
