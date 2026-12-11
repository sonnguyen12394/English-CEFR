# Khung học chung (dùng cho mọi chủ đề)

Chốt 1/12/2026, rút từ cách học TOEIC. Ví dụ áp dụng: `docs/hoc-toeic/`. Các con số (tỉ lệ tầng, ngưỡng 80%, lịch ôn) là ý kiến của Claude; chủ đề mới giữ nguyên 2 chặng đầu rồi chỉnh theo kết quả thật.

**Chuỗi:** Phiếu khởi tạo → Mục tiêu → Lộ trình → Bộ tiêu chí từng mốc → KPI từng chặng → học bằng HỌC · LUYỆN · THI THỬ theo tầng trình độ → hết chặng quay lại đánh giá → cuối mốc làm THI trọn đề → chỉnh KPI / tầng / lộ trình.

**THI THỬ ≠ THI:** THI THỬ = vài bài kiểu thi rút ra trong lượt học, chỉ để xem khả năng (ước lượng). THI = làm TRỌN một đề trong một lần, đúng giờ, đúng quy chế; chỉ THI cho điểm thật để kết luận và qua mốc.

**Đơn vị:** "bài" = một câu hỏi (kỹ năng trắc nghiệm được) hoặc một lượt làm việc thật (nói, viết, đàn, code…). Khung dưới đây đếm theo "bài".

## 0. Phiếu khởi tạo (Claude hỏi trước khi bắt đầu, mỗi câu có phương án gợi ý)
1. Chủ đề, đích cuối, hạn (nếu có).
2. Nguồn chuẩn để đo: đề / bài kiểm tra chính thức, hoặc người chấm bên ngoài. Không có thì điểm thật chỉ là ước lượng, ghi rõ.
3. Một bài trông thế nào: câu hỏi có đáp án, hay việc làm thật.
4. Cách chấm: đúng / sai, hay bảng chấm (vd. 4 tiêu chí × 0–3 điểm, "đạt" khi ≥ 2 mỗi tiêu chí).
5. Bằng chứng: Claude thấy được bài làm (chữ, ảnh, ghi âm) hay người học tự báo theo bảng chấm (độ chắc thấp, ghi rõ).
6. Thời gian mỗi ngày; có rảnh tay để gõ không.
7. **Khối lượng:** đích cần khoảng bao nhiêu giờ (ước từ chuẩn bên ngoài, mục 5c) và mỗi tuần người học có bao nhiêu giờ ngồi yên. Không đủ → nói thẳng đích / hạn chưa khả thi, đề xuất bậc vừa sức.

## 1. Mục tiêu
- **Là gì:** đích cuối đo được bằng con số (+ hạn) và điểm xuất phát.
- **Vì sao:** không có con số thì không biết mình đang ở đâu, còn cách bao xa.
- **Cách làm:** ghi đích cuối (điểm thi, mức thành thạo, sản phẩm làm được) → chia bậc thang trung gian → đo đầu vào bằng một lần THI trọn đề nếu có đề, không có thì 10–20 bài THI THỬ; ghi độ chắc của con số.

## 2. Lộ trình (các mốc)
- Mỗi giai đoạn ghi **học gì** và **điều kiện qua mốc**.
- Thứ tự thường gặp: GĐ1 nạp nền → GĐ2 mở rộng phần khó → GĐ3 kết hợp, làm bài trọn → GĐ4 tốc độ / điều kiện thật, đo bằng nguồn chuẩn định kỳ.
- Điều kiện qua mốc lấy từ bộ tiêu chí (mục 3): KPI xét gộp 2 chặng liền **và** một lần THI trọn đề đạt ngưỡng của mốc **và** đủ giờ tối thiểu của mốc (K6).

## 3. Bộ tiêu chí từng mốc
- Bảng `Mã · Tiêu chí · Cách đo · Ngưỡng qua mốc · Bắt buộc?`, 5–10 tiêu chí, đủ 5 loại:
  1. **Kết quả:** điểm THI trọn đề (cuối mốc); giữa mốc theo dõi điểm THI THỬ để thấy xu hướng.
  2. **Chống ảo:** điểm có hỗ trợ (LUYỆN) trừ điểm thật; càng nhỏ càng hiểu thật.
  3. **Nhớ lâu:** lỗi cũ làm lại sau ≥ 3 ngày (kiểu THI THỬ) đạt ≥ 80%.
  4. **Quá trình:** học đều, lỗi lặp giảm dần.
  5. **Đối chiếu ngoài:** nguồn chuẩn bên ngoài; chỉ nó cho kết luận "đang ở mức nào".
- Mốc sau ngưỡng cao hơn. Chưa đo được thì ghi "chưa đo được, còn thiếu …".

## 4. KPI để quay lại đánh giá
Mỗi mốc chia thành **chặng ngắn** (vd. 30 bài / 1 tuần):

| KPI | Phục vụ | Đích mỗi chặng |
|---|---|---|
| K1 · bài THI THỬ đạt (chỉ nguồn chuẩn; bài "đoán" tính là chưa chắc) | Kết quả (ước lượng) | ≥ 2/3 |
| K2 · tổng đạt (LUYỆN + THI THỬ + ôn) | Chống ảo | ≥ 80–85% |
| K3 · bài ôn lỗi đạt (ôn ≥ 3 ngày, kiểu THI THỬ) | Nhớ lâu | ≥ 80% |
| K4 · luật / lỗi sai tới lần 3 | Quá trình | 0 |
| K5 · số ngày học | Quá trình | ≥ 4 / tuần |
| K6 · khối lượng có hiệu quả (giờ / số bài có giờ + đề trọn) | Quá trình | theo kế hoạch tuần (mục 5c) |

- **K6 là KPI chính:** tuần không đủ khối lượng thì không xét tiến bộ tuần đó. Số liệu K6 lấy từ app / sổ ghi, không để Claude tự đếm trong chat.
- K1 chỉ là ước lượng giữa mốc; kết luận "đang ở mức nào" và qua mốc dùng điểm THI trọn đề (mục 5b).
- K2 để tạo động lực, không một mình chứng minh tiến bộ: K2 đạt mà K1 thấp hơn K2 > 15 điểm % thì chặng sau **bớt hỗ trợ** ở LUYỆN.
- **Hết chặng:** ① chấm KPI → ② **cổng**: chữa hết lỗi của chặng theo cặp (mục 6) rồi mới sang chặng mới → ③ cập nhật bảng tiêu chí, thêm một dòng lịch sử → ④ quyết định theo luật (xét gộp 2 chặng): đạt 2 chặng liền → nâng KPI; trượt 2 chặng liền → đổi cách học; tiêu chí đạt ngưỡng → sang mốc sau, đặt tiêu chí + KPI mới → ⑤ báo ngắn: đạt / trượt, chỗ yếu nhất, việc chặng sau, độ chắc.

## 5. Ba chế độ trong lượt học: HỌC · LUYỆN · THI THỬ

| | 📘 HỌC | 🏋️ LUYỆN | 🎯 THI THỬ |
|---|---|---|---|
| Mục đích | Nạp kiến thức mới | Áp dụng điều vừa học | Xem khả năng (ước lượng) |
| Nội dung | Tên luật + 📊 độ khó + **Luật · Khi nào dùng · Vì sao** + 1–2 ví dụ + 1 bài nhẹ | 📊 + bài + giải thích ngữ cảnh + 💡 gợi ý (chỉ khi vừa sai luật đó) | Vài bài lẻ rút từ đề, đúng quy cách bài thi / việc thật |
| Trả lời | Chọn nhiều hoặc tách 2 bước | Có hỗ trợ (nghĩa, gợi ý, khung) | Không hỗ trợ |
| Chấm | Không (sai thì nhắc lại ngay) | Tính K2; sai chữa ngắn ngay | Tính K1, K3 |
| Nguồn | Claude soạn | Nguồn chuẩn + Claude soạn | K1: chỉ nguồn chuẩn · K3: được Claude soạn, vẫn làm như THI THỬ |

- **THI THỬ không bắt buộc (người học 2/12/2026):** khi đã có THI trọn đề, bỏ phần THI THỬ riêng (trùng với THI, chỉ ít câu hơn). Giữa mốc, K1 đo bằng câu ở nấc 3 (không hỗ trợ) trong lúc học; K3 đo bằng ôn ≥ 3 ngày. Chỉ giữ THI THỬ riêng khi không có đề trọn, hoặc đề trọn quá dài để làm định kỳ. Trên giao diện người học, phần học có hỗ trợ gọi là "Học".
- **HỌC gộp vào LUYỆN (mặc định, người học chọn 2/12/2026):** không bắt buộc thẻ HỌC riêng. Dạng / luật mới vào thẳng LUYỆN ở nấc 1; sau mỗi câu (đúng hay sai) hiện Luật · Khi nào · Vì sao + lời giải; thẻ luật mở được trước khi làm nhưng không bắt buộc. Tách HỌC riêng chỉ khi người học muốn, hoặc khi nấc 1 vẫn sai ≥ 3 câu liền (lúc đó cần ví dụ có lời giải trước).
- **Thử trước khi dạy:** lần đầu gặp một luật → 1 bài thử trước; đúng và không đoán → bỏ thẻ HỌC, đưa luật thẳng vào LUYỆN; sai / đoán → mở thẻ HỌC.
- **HỌC dạy gì** (ưu tiên): ① luật đang yếu sẽ gặp trong đợt → ② luật mới có trong bài sắp làm → ③ kiến thức hay gặp trong bài sắp làm.
- **Xen kẽ:** bài LUYỆN của luật vừa HỌC không đứng liền sau thẻ HỌC; xen với luật khác (tránh đạt nhờ nhớ tạm).
- **3 nấc hỗ trợ ở LUYỆN:** nấc 1 = nghĩa từng phương án + nghĩa cả câu · nấc 2 = chỉ nghĩa cả câu · nấc 3 = không hỗ trợ (như THI THỬ). Luật đúng 2 lần ở 2 ngày khác nhau → xuống 1 nấc; sai → lên lại 1 nấc. Luật mới bắt đầu ở nấc 1.
- **Tự nhớ ra, không chỉ nhận ra:** khi người học rảnh tay, mỗi đợt 1 bài tự gõ / tự nói đáp án (không có phương án); bận tay thì bỏ.
- **Bài ôn đổi chế độ theo ngày:** sau 1 ngày = kiểu LUYỆN; sau ≥ 3 ngày = kiểu THI THỬ (đo K3).
- **Kỹ năng việc thật:** THI THỬ = làm một phần việc thật, chấm bằng bảng chấm; LUYỆN = làm có khung / mẫu / gợi ý.

## 5b. 🏁 THI trọn đề (riêng, ngoài lượt học)
- **Là gì:** làm hết MỘT đề / bài kiểm tra chuẩn trong một lần, đúng giờ, đúng quy chế thật; không gợi ý, không chấm giữa chừng, nộp hết mới chấm.
- **Khi nào:** cuối mỗi mốc (trước khi xét qua mốc), và đầu vào nếu có đề; không làm giữa chặng.
- **Chấm:** điểm thật duy nhất của khung; ghi riêng một dòng, KHÔNG gộp vào K1 / K2 / chặng.
- **Sau khi thi:** lỗi vào chữa theo cặp + lịch ôn như mọi lỗi; so điểm THI với K1 cùng mốc: lệch > 15 điểm % thì THI THỬ đang không đại diện cho đề (chỉnh cách rút bài).
- **Đề đã làm** coi như đã lộ: lần THI sau dùng đề khác.
- **Kỹ năng việc thật:** THI = làm trọn một việc thật hoàn chỉnh (vd. một bài nói / bài viết đủ phần), có người chấm hoặc bảng chấm đủ tiêu chí.

## 5c. Khối lượng: luyện ở đâu, bao nhiêu
**Hai luồng:**
- **Luồng luyện (~80% thời gian):** ở nơi có nhiều bài (app, sách, đề), làm theo bộ có giờ, tự chấm. Đây là nơi tạo khối lượng.
- **Luồng chữa (~20%):** trong chat. Chỉ nhận bài sai + bài đoán từ luồng luyện, chữa theo cặp, xếp lịch ôn. Chat không phải nơi luyện (≤ 4 bài / lượt không bao giờ đủ).

**Bước 1 · Kho kiến thức cần cho đích:** bảng `Mảng · Cần có · Đang có · Thiếu` (vd. vốn từ / thuật ngữ, luật / quy tắc, dạng bài, kỹ năng nhận / tạo, tốc độ, sức bền). Ghi nguồn hoặc "ước lượng". Thiếu nguồn bài / đề thì ghi rõ cần mua / tìm thêm bao nhiêu.

**Bước 2 · Giờ cần:** ước từ chuẩn bên ngoài (giờ học chuẩn của cấp độ / chứng chỉ; nhiều người đạt đích làm bao nhiêu bài / đề) → giờ / tuần = giờ cần ÷ số tuần tới hạn → so với giờ có. Độ chắc thấp cho tới khi có tốc độ thật (bước 5).

**Bước 3 · Tốc độ nạp tối đa mỗi ngày** (giới hạn là trí nhớ, không phải giờ):
- Mục mới (từ, thuật ngữ, sự kiện): ~30–40 / ngày; lượng ôn ≈ 10 lần số mục mới.
- Luật / kỹ năng mới: 2–3 / ngày, mỗi cái qua đủ HỌC → LUYỆN → THI THỬ.
- Sau ~3 giờ / ngày hiệu quả giảm: chia buổi, nghỉ; mới bắt đầu thì ~½ mức dự định rồi tăng dần (lịch quá nặng dễ đứt sau 2–3 tuần).

**Bước 4 · Phân bổ một ngày** (tỉ lệ, chỉnh theo giờ có): ôn đến hạn ~15% · học mới ~15% · luyện có giờ ~35% · tiếp xúc rộng (đọc / nghe / xem / làm thật bên ngoài, chỉ ghi phút) ~15% · chữa lỗi ~20%.

**Bước 5 · Lịch theo giai đoạn + chỉnh theo tốc độ thật:**

| Giai đoạn | Trọng tâm | Bài trọn / đề trọn |
|---|---|---|
| Nền | Lấp kiến thức cốt lõi | ít (1 / 2 tuần) |
| Tăng tốc | Mở rộng, luyện theo phần có giờ | 1–2 / tuần |
| Về đích | Tốc độ, sức bền, chữa lỗi sót | nhiều (3–7 / tuần) |

Sau mỗi mốc: tốc độ = điểm THI tăng ÷ giờ đã học → tính lại giờ cần và lịch. Sau ~2 mốc con số riêng đáng tin hơn chuẩn bên ngoài.

**Giờ chỉ tính khi có hiệu quả:** có giờ + có chấm + có chữa; tỉ lệ đạt ở luồng luyện nên ~60–85% (trên 85% → tăng độ khó, không tăng giờ; dưới 60% → quay lại HỌC). Tiếp xúc thụ động ghi riêng, không tính vào K6.

**Vòng một đề / bài trọn** (giai đoạn Tăng tốc, Về đích):
1. Làm trọn, đúng giờ thật (luồng luyện).
2. Chấm.
3. Báo về chat bài sai + bài đoán (ảnh / danh sách, không phải gõ dài).
4. Claude phân loại lỗi: thiếu kiến thức · thiếu từ / mục · sót khi đọc / nghe / quan sát · hết giờ · nhầm do giác quan / thao tác · đoán.
5. Chữa: kiến thức / mục → cặp + lịch ôn; lỗi sót / nhầm → làm lại đoạn đó chậm rồi có giờ; hết giờ → tập tốc độ phần đó.
6. Sổ lỗi: đếm từng loại mỗi đề; đề sau phải giảm. Chữa 100% bài sai trước khi làm đề sau.
- Thước tiến bộ giữa mốc: **trung bình 3 đề gần nhất** (một đề lẻ dao động nhiều). Đề đã làm làm lại sau ≥ 3 tháng chỉ tính là luyện.

## 6. Nhịp đợt, tầng trình độ, chữa lỗi, nhớ lâu
Tầng xét theo điểm THI THỬ 2 chặng gần nhất (có THI trọn đề mới hơn thì theo nó); phần mới luôn tầng A.

| Tầng | Dấu hiệu | HỌC · LUYỆN · THI THỬ · ôn |
|---|---|---|
| A · chưa có kiến thức | < 50% hoặc phần mới | 4 · 4 · 2 · 2 |
| B · nắm chưa vững | 50–75% | 3 · 4 · 3 · 3 |
| C · đã có kiến thức | ≥ 75% | 1 · 3 · 5 · 3 |

- **Xếp lượt:** HỌC đầu đợt; LUYỆN + THI THỬ trộn, bài THI THỬ có dấu 🎯; sau lượt có bài 🎯 hỏi "bài 🎯 nào bạn đoán?".
- Chặng chỉ đếm LUYỆN + THI THỬ + ôn (HỌC và THI trọn đề không đếm).
- **Chữa lỗi = cặp:** ① bài có lời giải (Luật · Khi nào · Vì sao + ví dụ KHÁC bài vừa sai) → ② bài làm lại mới, bỏ lời giải, giữ hỗ trợ cơ bản. Sai thì lặp cặp mới tới khi đạt. Không liệt kê lỗi thành đoạn chữ dài.
- **Nhớ lâu:** lỗi vào lịch ôn 1 → 3 → 7 ngày; đạt trong ngày chưa tính là nhớ; bỏ dần hỗ trợ ở luật đã vững; lỗi cứng hỏi mọi đợt.

## 7. Cách hỏi (người học chỉ bấm)
Mọi lượt: dòng đầu `🏁 K1 x/y · K2 a/b (còn được sai c) · K3 m/n`, dòng hai ghi chế độ + loại.

| # | Loại | Kiểu chọn | Nội dung |
|---|---|---|---|
| 1 | Thẻ HỌC · chọn mọi đáp án đúng | Chọn nhiều | Luật + 📊 + Khi nào · Vì sao + ví dụ + "Chọn MỌI … đúng" |
| 2 | Thẻ HỌC · tách 2 bước | 2 câu nối | Bước 1 nhận dạng → bước 2 chọn đáp án |
| 3 | Bài LUYỆN | Chọn một | 📊 + bài + giải thích (+ 💡 khi vừa sai) |
| 4 | Bài THI THỬ (cả ôn ≥ 3 ngày) | Chọn một / làm việc thật | Chỉ đề bài, dấu 🎯 |
| 5 | Cặp chữa lỗi | 2 bài liền | Lời giải → bài làm lại |
| 6 | Bài nào đoán | Chọn nhiều | Liệt kê bài 🎯 vừa làm + "Không bài nào"; đoán mà đạt vẫn đưa vào ôn |
| 7 | Góp ý / quyết định | Một hoặc nhiều | Phương án + vì sao; nên chọn ghi "(Khuyên dùng)", đặt đầu |
| 8 | 🏁 THI trọn đề | Chọn một, liên tiếp tới hết đề | Dòng đầu `🏁 THI · đề N · câu a/b · còn m phút`; không 📊, không gợi ý, không báo đúng / sai tới khi nộp; tốt nhất làm trên app / giấy có đồng hồ, rồi báo kết quả |

**Báo kết quả sau mỗi lượt** (chữ thường trong chat, không phải cửa sổ): mỗi bài một dòng ✓ / ✗; chỉ bài sai có lời giải ≤ 2 dòng; cuối cùng dòng 🏁 mới. THI trọn đề chỉ báo khi nộp hết.

**Luật hiển thị:**
- Có cửa sổ bấm thì dùng cửa sổ; **không có thì ghi phương án A / B / C / D, người học gõ một chữ cái** (chọn nhiều: gõ "AC").
- ≤ 4 bài mỗi lượt; gọn vừa một màn điện thoại.
- **Bài có đoạn văn dài:** in đoạn trong chat trước, cửa sổ chỉ chứa câu hỏi + "đọc đoạn phía trên".
- **Chấm bài chọn nhiều:** đạt khi chọn đủ mọi đáp án đúng và không thừa; thiếu / thừa tính sai, ghi rõ mục thiếu / thừa.
- **Vị trí đáp án:** xáo vị trí; một lượt không quá 2 bài cùng chữ cái đúng.
- 📊 chỉ ghi mức, không ghi tên kiến thức; nhãn, gợi ý, ví dụ không lộ đáp án; mỗi bài đúng một đáp án (bài trắc nghiệm).
- Cần gõ dài / thu âm / chụp ảnh → hỏi trước có rảnh tay không; không thì đổi sang dạng bấm.
- Người học đóng / từ chối → dừng, hỏi ngắn muốn đổi gì, không gửi lại y nguyên.
- Bài giới thiệu ghi "(mẫu)", không tính điểm.
- Cuối mỗi câu trả lời: gợi ý model lượt sau.

## 8. Nhật ký cách học
Mỗi góp ý / từ chối / kết quả lạ: 1 dòng `ngày · việc · bằng chứng · rút ra`, chia Hợp · Không hợp · Chưa rõ. Mỗi chặng đọc lại; chỉ đổi cách học khi đủ bằng chứng, không đổi vì một lần.

## 9. Lưu trữ
**Có repo / thư mục** (`docs/hoc-<chủ đề>/`):

| Tệp | Chứa |
|---|---|
| `MUC-TIEU-KPI.md` | Mục 0–4 + lịch sử chặng |
| `TIEU-CHI-TIEN-BO.md` | Bảng tiêu chí + mỗi lần đo một dòng |
| `CACH-HOC.md` | Mục 5–8 áp vào chủ đề + nhật ký |
| `TIEN-DO.md` | Từng đợt / chặng, lỗi, lịch ôn |
| `HO-SO-NANG-LUC.md` | Mạnh / yếu, hướng học tiếp |

**Chat thường (không có tệp):** cuối mỗi buổi Claude in **khối Tình trạng**; người học lưu (vd. vào Project) và dán lại đầu buổi sau:
```
TÌNH TRẠNG · <chủ đề> · <ngày>
Mục tiêu: … · Mốc: … · Tầng: …
Chặng: a/30 bài · K1 x/y · K2 a/b · K3 m/n · K5 n ngày · K6 giờ tuần này / kế hoạch
THI trọn đề gần nhất: điểm (ngày) · trung bình 3 đề: …
Lỗi đang ôn (hạn): luật 1 (ngày) · luật 2 (ngày) · …
Lỗi cứng: …
Nhật ký mới: …
Việc buổi sau: …
```
