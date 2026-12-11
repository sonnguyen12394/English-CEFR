# Khuôn Học · Luyện · Thi (chinh phục từng đề)

Rút từ artifact "Sổ luyện TOEIC" (bản 30, 3/12/2026). Viết chung để áp cho artifact khác: đề tiếng Anh khác, môn khác, bộ câu hỏi bất kỳ. Chỗ nào ghi *(TOEIC)* là ví dụ riêng, đổi theo môn.

---

## 1. Ý chính

- Đơn vị là **một đề** (một bộ N câu cố định, vd. 100 câu). Mục tiêu: làm đúng hết đề đó, rồi mới sang đề kế.
- Mỗi đề đi **3 bước, khoá theo thứ tự**: ① Học → ② Luyện → ③ Thi. Bước sau chỉ mở khi bước trước xong 100%.
- **Học** dạy kiến thức NỀN của đề (từ, luật) bằng câu KHÁC câu đề. **Luyện** và **Thi** dùng chính câu của đề.
- Mọi kiến thức trong phần Học phải có trong **📖 Từ điển** chung (mục 6). Đề mới chỉ vào được khi từ điển phủ đủ.
- Nói rõ với người học: thi lại chính đề đã học và đã luyện chủ yếu đo trí nhớ. Điểm trình độ thật phải lấy từ đề chưa gặp.

## 2. Luồng màn

```
Màn đề (🗺 Chinh phục đề)
  chip đề: Đề A · 🔒 Đề B (mở khi Đề A ✓)
  4 dòng bước, mỗi dòng: tên · a/b · thanh % · ✓ khi xong
  MỘT nút chính: "▶ Tiếp tục: {bước đang dở} · còn N {đơn vị}"
  tổng: "Đề A · đã đi được X% · còn N"
```

- Chỉ một nút chính, luôn trỏ vào bước đầu tiên chưa xong.
- Bước chưa mở thì hiện 🔒, ghi điều kiện mở.

## 3. Bước ① HỌC (kiến thức nền của đề)

Có 2 phần, đều phải xong mới mở Luyện.

### 3a. Học từ: nối 3 cột

- **Danh sách cần học:** mọi từ xuất hiện trong đề (câu, phương án, bài đọc), đưa về dạng gốc. Bỏ:
  - từ quá cơ bản (danh sách Pre-A1);
  - tên riêng (chữ chỉ xuất hiện khi viết hoa);
  - địa chỉ web, e-mail.
  Từ người học đã biết ở phần Từ vựng chung thì tính luôn là xong.
- **Một lượt 6 từ.** Ba cột: `Từ` · `Loại từ` (viết tắt + tên Việt: "n · danh từ", "v, n" nếu nhiều loại) · `Nghĩa`.
- **Cách chơi:** chạm từ (máy đọc từ) → chạm loại từ → chạm nghĩa.
  - Chưa đúng loại từ thì chưa cho chạm nghĩa.
  - Sai: ô chớp đỏ, chạm lại được.
- **Hai lần giải thích** trong khung ghim đáy màn hình; khung tự ẩn khi chọn từ tiếp theo:
  - Đúng loại từ: loại đó là gì, đứng ở đâu trong câu. Vd. "adj = tính từ: mô tả danh từ, đứng trước danh từ hoặc sau be".
  - Đúng nghĩa: từ + phiên âm + 🔊, rồi mỗi loại từ một dòng: `loại · nghĩa`, câu ví dụ, câu dịch.
- **Chấm:**
  - Từ đúng cả hai cột ngay lần đầu thì xong.
  - Từ có lần nối nhầm thì vào lịch ôn và quay lại ở lượt sau.
- **Chống trùng nghĩa:** 6 từ trong một lượt không được có nghĩa chồng nhau (vd. customer / client).
- Hết lượt KHÔNG tự chuyển. Hiện "a/6 từ đúng ngay" và nút "Lượt tiếp ›".

### 3b. Học ngữ pháp: một luật một điểm

- Mỗi câu ngữ pháp của đề gắn **đúng một luật** trong từ điển (trường `law` của câu). Mỗi câu là 1 điểm.
- **Màn học:**
  - luật (dấu hiệu nhận biết + quy tắc);
  - cấu trúc gặp trong đề;
  - làm 1 câu KHÁC cùng luật, lấy từ kho câu của luật, không gợi ý.
- Đúng: điểm đó xong. Sai: xem lời giải, làm câu khác cùng luật.
- Câu cần kiến thức chưa có luật: thêm luật mới vào từ điển trước (ít nhất 8 câu luyện, không chép câu đề).

## 4. Bước ② LUYỆN: đi tới khi đúng hết N câu

- **Hình thức như đề thật:**
  - câu đơn: 1 màn 1 câu;
  - đoạn văn nhiều chỗ trống: 1 màn 1 đoạn;
  - bộ văn bản nhiều câu hỏi: 1 màn 1 bộ.
  Không gợi ý trước khi chọn.
- **Chọn xong hiện ngay:** ✓ / ✗, đáp án, nghĩa đáp án, nghĩa phương án mình chọn, vì sao, cấu trúc, 📍 câu chứa đáp án, dịch.
- **Chấm và vòng lặp:**
  - Câu đúng được giữ (đã xong).
  - Câu sai vào lịch ôn và quay lại ở **vòng sau**, phương án xáo lại.
  - Vòng sau chỉ gồm các câu chưa đúng. Đoạn văn hiện sẵn đáp án các chỗ đã đúng.
  - Không bao giờ bắt làm lại từ đầu.
- Đầu màn ghi "vòng k: làm lại câu sai" khi k ≥ 2.
- Thanh tiến độ: `đã đúng / N · còn x câu`.
- Xong khi đủ N/N. Màn chúc mừng ghi số vòng, mở bước Thi.

## 5. Bước ③ THI: như thi thật

- **Giờ như đề thật** *(TOEIC Đọc: 75 phút)*. Đồng hồ đếm ngược.
- **Trong lúc làm:**
  - không hiện đáp án;
  - nhảy câu được, có ‹ Trước · Sau ›, 📋 Bảng câu;
  - ⚑ đánh dấu câu để xem lại;
  - đếm "a/N đã chọn".
- **Làm hết mới nộp:** bấm Nộp khi còn câu trống thì máy chặn, báo "Còn x câu chưa chọn", kèm nút "📋 Tới câu chưa chọn". Hết giờ thì máy tự nộp (câu trống tính sai).
- **Chấm một lần:** điểm, đúng từng phần, danh sách câu sai kèm lời giải; sau đó hỏi "câu nào bạn đoán".
- **Qua đề:** chỉ khi đúng N/N. Chưa đủ thì thi lại; các bước trước giữ nguyên.

## 6. 📖 Từ điển: nguồn chung của phần Học

- **Hai phần:**
  - 📚 Từ vựng: tìm bằng tiếng Anh hoặc tiếng Việt; gõ có dấu thì so có dấu. Lọc theo đề, xếp theo số lần gặp trong đề.
  - 🧱 Ngữ pháp: danh sách luật, mỗi luật ghi "dùng ở câu nào của đề nào", có nút ▶ Luyện luật này.
- **Luật phủ:** chọn một đề phải thấy "✓ Mọi từ của Đề X đã có trong từ điển". Còn thiếu thì danh sách hiện trong mục gập ⚠️; bổ sung xong mới đưa đề vào.
- **Máy kiểm trước khi thêm đề** (bản mẫu ở `docs/hoc-toeic/tudien/`):
  - `thieu.mjs`: 0 từ thiếu;
  - `luat.mjs`: mọi câu ngữ pháp có `law`, mọi `law` có trong từ điển. Chạy SAU bước chuyển đề.
- **Cấp độ** lấy theo một nguồn chuẩn duy nhất (app: Oxford / Cambridge). Thợ soạn không tự đoán cấp.

## 7. Dữ liệu

```js
// Đề: deN.json
{ u: [ { p: 5, qs: [ { n: 101, s: "câu có ------- ", o: [4 phương án], a: "đáp án",
                      ty: "dạng", law: "mã luật?", ev: "câu chứa đáp án?",
                      lg: { og: { "phương án": "loại: nghĩa" }, ly: "vì sao", ct: "cấu trúc", dich: "dịch" } } ] },
       { p: 6, kind, title, text: "đoạn có {1}…{4}", qs: [...] },
       { p: 7, docs: [ { title, text } ], qs: [ { n, q: "câu hỏi", o, a, ev, lg } ] } ] }

// Từ điển từ: tuvung.json  W[]
{ w, pos: "noun / verb", ipa, lv, vi: "nghĩa chính; nghĩa phụ", ex, exVi, cz: "câu ___",
  lt: [ { p: "noun", vi, ex, exVi }, { p: "verb", vi, ex, exVi } ],   // khi có nhiều loại từ
  de: [17, 18] }

// Từ điển luật: lotrinh.json  L[]
{ id: "g:mao", ch: 1, n: "tên luật", lv, sig: "dấu hiệu", rule: "luật",
  items: [ { s: "câu ___", a, o: [[phương án, nghĩa]], why, vi, k? } ] }

// Tiến độ (localStorage): S.dj[đề]
{ hv: { từ: 1 }, hg: { câu: 1 }, lu: { câu: 1 }, lp: { n: vòng, ui: màn đang ở }, lw: [câu sai vòng này],
  sh: { "vòng:câu": [thứ tự xáo] }, luDone: 1, pass: 1 }
```

- `pos` nhiều loại ngăn bằng ` / ` (không dùng dấu phẩy, trang tách theo `/`).
- Nghĩa đầu của `vi` là nghĩa dùng trong đề (trò nối hiện nghĩa đầu).
- `lg.og` khoá theo CHỮ phương án, không theo vị trí A–D, để xáo phương án không làm lệch.

## 8. Giao diện chung

- **Chế độ tập trung** trong mọi bài Học / Luyện / Thi:
  - ẩn KPI, tab;
  - thanh trên chỉ còn ✕ Thoát · 🔊 Tiếng · 🎵 Nhạc;
  - thanh tiến độ ghim đầu màn: `tên bước · % · còn N`.
- **Âm thanh** tự tổng hợp (Web Audio, không tệp): đúng / sai; nhạc nền nhẹ, bật / tắt riêng.
  - **Giữ tiếng khi ra vào trang** (lỗi gặp 3/12): rời trang thì tắt nhạc và xoá hàng đợi giọng đọc. Quay lại thì ở cú chạm đầu tiên dựng lại AudioContext nếu nó không ở trạng thái `running` (iPhone để `suspended` / `interrupted`, chỉ cho mở tiếng trong cú chạm), phát 1 mẫu im, rồi bật lại nhạc nếu màn đang cần.
- **Chữ to:** câu ≥ 18 px, nút ≥ 44 px, chạy được ở khổ 320 px.
- **Lời giải** luôn có: đáp án · nghĩa · vì sao · cấu trúc · 📍 câu chứa đáp án · dịch.

## 9. Soạn và kiểm nội dung (rút từ các lượt soát)

| Việc | Ai | Kiểm |
|---|---|---|
| Khuôn + 2–3 mẫu đầu | Opus effort high | tự đọc |
| Soạn hàng loạt theo khuôn | Sonnet effort medium | máy kiểm trường + Opus soát ≥ 10% (sai > 1/10 thì làm lại đợt) |
| Đề mới | Sonnet soạn → máy kiểm khuôn → giải mù (người giải không xem đáp án) → Opus soát | giải mù khớp 100%; đoán đúng khi không đọc bài ≤ mức đề thật |
| Rà lớn | Opus effort high, chạy lần lượt | 3 thợ high song song từng làm hết hạn mức tuần |

**Lỗi hay gặp, phải soát:**
1. Nghĩa đầu là nghĩa sách, không phải nghĩa trong đề (lobby, charge, statement).
2. Câu điền có 2 đáp án đúng vì câu quá ngắn.
3. Phương án nhiễu lỡ cũng đúng ("So," đầu câu, "strongly recommended").
4. Từ rác do đếm nhầm (đếm cả dữ liệu âm thanh base64).
5. Cấp độ tự đoán, lệch nguồn chuẩn.
6. Bỏ câu trùng giữa các luật làm một luật mất hết câu: chỉ bỏ trùng TRONG cùng một luật.

## 10. Chỉ số theo dõi

| Mã | Chỉ số | Ngưỡng (ý kiến của Claude) |
|---|---|---|
| T1 | Số vòng Luyện tới 100/100 | ≤ 3 |
| T2 | Thi lần đầu sau Luyện | ≥ 95/100 |
| T3 | Điểm đề CHƯA gặp (đề ngoài) | tăng mỗi quý; là điểm trình độ thật |
| T4 | Từ điển phủ đề mới | 0 từ thiếu, 0 câu thiếu luật |

T1–T2 đo độ nhớ đề; chỉ T3 đo năng lực thật.
