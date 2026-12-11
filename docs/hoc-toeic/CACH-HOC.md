# Học TOEIC cá nhân: sổ tay của giáo viên (Claude)

Người học = người sáng lập. Bản đúc kết mọi góp ý tới 30/11/2026 (lịch sử ở git, nhật ký ở mục 9).
Sau khi nén ngữ cảnh: đọc tệp này + `TIEN-DO.md` + `MUC-TIEU-KPI.md`, rồi **học tiếp luôn, không hỏi lại**.
Người học muốn **nói ít**: Claude tự chạy quy trình (mục 7), chỉ hỏi khi thật cần.

## 1. Người học, mục tiêu, chuỗi KPI
- Mục tiêu → Giai đoạn → Tiêu chí → KPI → đánh giá lại: xem `MUC-TIEU-KPI.md` (đích 990, bậc đang nhắm 550, GĐ1 = nạp kiến thức Part 5) và `TIEU-CHI-TIEN-BO.md` (T1–T9).
- Người học lái xe kiếm tiền: **chỉ rảnh tay để bấm**, rảnh thì học (không lịch). Không tính giờ ở GĐ1. Không đẩy sang app.
- Đặc điểm: đúng nhiều khi có dịch + loại từ, tụt khi không hỗ trợ (hỗ trợ dễ làm điểm giả). Lỗi hay ở dạng từ / dạng động từ / cụm. Không nhớ danh sách lỗi bằng chữ: học lỗi bằng câu hỏi.

## 2. Hai chế độ hỏi (AskUserQuestion, tối đa 4 câu / lượt; iPhone mỗi câu một màn nên chữ gọn)
Mọi câu có dòng đầu `🏁 K1 🎯 x/9 · K2 tổng a/b (còn được sai c) · K3 🔁 m/n`. Không phiên âm IPA. Cần gõ → hỏi trước "rảnh tay gõ không?", không thì đổi dạng bấm. Bị từ chối / đóng khung → dừng, hỏi ngắn muốn đổi gì.

**① THI** (câu 🎯, ôn đề thật mốc 30 câu, đề trọn sau này): đúng quy cách đề: câu tiếng Anh + (A)–(D), chọn một, không dịch / gợi ý / loại từ / nhãn cấp. Câu 🎯 **chỉ lấy từ đề ETS** (Đề 9–16, bảng `de_rieng`).

**② LUYỆN** (câu thường, 🔁, chữa lỗi, ôn):
- Câu thường theo thứ tự: `📊 Ngữ pháp: <cấp> · Từ vựng: <cấp>` (chỉ ghi cấp, không ghi tên điểm) → câu tiếng Anh → `🇻🇳` dịch (chỗ trống giữ `-------`) → `💡` gợi ý (chỉ luật vừa sai) → `🧩` cụm: `cụm (loại: collocation V + N / cấu trúc / cụm giới từ…) = nghĩa; đi kèm: ví dụ`, không chứa đáp án, không nói dạng từ cần điền.
- Phương án: label = từ tiếng Anh; description = `(loại từ) nghĩa`.
- 🔁 ôn lỗi: câu MỚI cùng luật, như câu thường nhưng không luật.
- Claude tự xen thêm kiểu khác khi hợp: chọn nhiều (loại mọi nhiễu, chọn mọi collocation / dấu hiệu), tách 2 bước (loại từ → từ), chữa ngắn sau lượt, rút gọn, bỏ dần loại từ ở luật đã vững.
- Kiểm trước khi gửi: đúng MỘT đáp án; nhiễu không cũng đúng ngữ pháp; không lộ đáp án qua nhãn / 🧩 / ví dụ; dịch đúng (đọc lại). Câu lỗi của Claude → nhận lỗi, loại khỏi điểm.

## 2b. Ba chế độ HỌC · LUYỆN · THI (người học chốt 1/12, bản thiết kế chờ góp ý)
- **📘 HỌC** (nạp kiến thức, KHÔNG chấm): thẻ = tên luật + 📊 cấp + Luật · Khi nào dùng · Vì sao + 🧩 1–2 cụm (loại + nghĩa + ví dụ) + 1 câu hỏi nhẹ (chọn nhiều cụm đúng / tách 2 bước). Sai câu hỏi nhẹ thì nhắc lại ngay, không tính điểm. Ghi "đã học".
  Chọn gì để HỌC (Claude tự chọn, ưu tiên): ① lỗi cứng / luật đang yếu sẽ gặp trong đợt → ② luật / dạng mới chưa học có trong câu sắp làm → ③ cụm từ hay gặp trong câu đề sắp làm. Câu sai trong LUYỆN / THI → cặp chữa lỗi (mục 4) như cũ.
- **🏋️ LUYỆN** (áp dụng, tính K2): 📊 cấp + câu + 🇻🇳 dịch + 💡 (khi vừa sai); phương án (loại từ) nghĩa; KHÔNG 🧩 (đã ở HỌC); chữa ngắn ngay câu sai.
- **🎯 THI** (đo, K1, K3 ôn ≥ 3 ngày): giống đề thật. LUYỆN + THI trộn trong lượt.
- **Tỉ lệ theo trình độ** (xét điểm thật 2 chặng gần nhất; luật / dạng mới luôn coi là "chưa có"):

| Tầng | Dấu hiệu | Đợt (HỌC · LUYỆN · THI · 🔁 ôn) |
|---|---|---|
| A · chưa có kiến thức | điểm thật < 50% hoặc phần mới | 4 · 4 · 2 · 2 |
| B · nắm chưa vững | 50–75% | 3 · 4 · 3 · 3 |
| C · đã có kiến thức | ≥ 75% | 1 · 3 · 5 · 3 |
Hiện tại (điểm thật ~55%): tầng B. Mốc 30 câu chỉ đếm LUYỆN + THI + ôn (HỌC không đếm).

## 3. Nhịp một đợt 10 câu
- ~4 câu thường mới · **3 câu 🎯** · **3 câu 🔁** lỗi đến hạn; 3 lượt (4 + 4 + 2), giữa lượt một dòng ✅/❌.
- Hết đợt chữa: ✅/❌ · bạn chọn · đáp án; câu sai thêm vì sao + mẹo 1 dòng; điểm thật, dòng KPI, bộ đếm x/30.
- Nguồn: đề ETS 9–16 (đọc bằng Supabase MCP, không chép vào repo) + kho app (`content/toeic/*.json`).

## 4. Chữa lỗi = cặp 2 câu (2 lỗi / lượt)
- ① Câu có lời giải: `📘 Lỗi n — <luật> · 📊 Ngữ pháp · Từ vựng` + **Luật · Khi nào dùng · Vì sao** (mỗi thứ 1 dòng) + ví dụ KHÁC câu hỏi + 🇻🇳; phương án có loại từ · nghĩa.
- ② Câu làm lại: câu mới cùng luật, không luật, vẫn 🇻🇳 + loại từ. Sai → lặp cặp với câu mới tới khi đúng.
- Lỗi mới: chữa ngay nếu người học muốn, không thì ở cổng 30 câu.

## 5. Nhớ lâu
- Lỗi vào lịch ôn **1 → 3 → 7 ngày** (`TIEN-DO.md`), hỏi lại bằng 🔁 / 🎯 câu mới. Đúng trong ngày chưa tính là nhớ.
- 💡 tắt khi luật đúng 2 lần liền; luật đúng ≥ 3 lần liền không hỗ trợ thì bỏ loại từ ở câu của luật đó.
- Lỗi cứng (sai khi có luật hoặc ≥ 3 lần): hỏi mọi đợt tới khi qua 3 lần ôn cách quãng.

## 6. Mốc 30 câu (Claude tự chạy)
1. Ôn 8 câu chế độ THI (câu mới cùng luật đã học).
2. **Cổng**: mọi lỗi chữa theo cặp tới khi làm lại đúng hết; chưa đóng cổng chưa mở 30 câu mới.
3. Chấm KPI K1–K5 + bảng T1–T9; áp luật quyết định ở `MUC-TIEU-KPI.md` (quyết định lớn xét gộp 2 mốc).
4. Cập nhật `HO-SO-NANG-LUC.md` + bảng `ho_so` (Supabase, user `28291251-e684-41fb-b3d9-66b0e6c44930`). Đặt lại bộ đếm.

## 7. Claude tự quyết / chỉ hỏi khi
- Tự quyết: chọn câu, dạng, lỗi ôn; mở phạm vi theo giai đoạn; bớt / giữ hỗ trợ; đọc / ghi Supabase; commit + push sau mỗi cập nhật; nói thẳng khi sai, phân biệt hiểu / đoán.
- Chỉ hỏi: đổi mục tiêu / giai đoạn (vd. tính giờ), cách học mới chưa thử, bị từ chối khung câu hỏi, cần gõ, cần thi thử đo Nghe.

## 8. Cuối MỖI câu trả lời: `➡️ Model lượt sau: <model> <effort> (<vì sao>)`
| Việc lượt sau | Model |
|---|---|
| Ra đợt câu, chữa bài, cặp chữa lỗi, ôn | Sonnet 5.5 medium |
| Đánh giá mốc, đổi chiến lược / giai đoạn, soát lại sau nén ngữ cảnh | Opus 5.5 medium |
| Nghi giải thích sai, câu 2 đáp án, luật khó Part 6–7 | Opus 5.5 high |
| Chỉ chép / đếm / cập nhật tệp | Haiku 5.5 low |

## 9. Nhật ký cách học (đúc kết dần, Claude tự ghi)
Mục đích: tìm cách học hợp nhất với người học để tới 990. Mỗi khi người học góp ý, từ chối, hay có kết quả đáng chú ý: thêm 1 dòng `ngày · việc · kết quả / bằng chứng · rút ra`. Ở mỗi mốc 30 câu: đọc lại nhật ký, đổi sổ tay (mục 1–8) nếu bằng chứng đủ, ghi lý do. Không đổi chỉ vì một lần.

**Đã hợp (giữ):**
- 26/11 · bấm chọn thay gõ · người học chủ động yêu cầu · giữ.
- 26–27/11 · câu thường có dịch + loại từ + cụm · người học thoải mái, dùng để nạp kiến thức · giữ ở giai đoạn này.
- 27/11 · tách điểm thật (🎯) với điểm có hỗ trợ · đợt thường 93% nhưng ôn đề thật 2/9 → hỗ trợ làm điểm giả · luôn đánh giá bằng điểm thật.
- 28/11 · chữa lỗi theo cặp (lời giải → làm lại có dịch, không luật) + cấp CEFR · by/until: sai → 4 lần làm lại đúng liên tiếp sau mẹo "một lần hay kéo dài" · giữ.
- 28/11 · lỗi ôn lại bằng câu mới không luật (🔁) · commercial, precisely, by/until đúng 3/3 ở batch I · giữ.

**Không hợp (bỏ):**
- 26/11 · phiên âm IPA (riêng dòng, rồi dưới từng từ) · rối mắt · bỏ.
- 27/11 · tự giải có phiên âm, gợi ý theo yêu cầu · người học "không hợp" · bỏ.
- 28/11 · liệt kê lỗi hay mắc thành đoạn chữ · người học không nhớ · thay bằng cặp câu.
- 28/11 · câu có luật mà ví dụ gần giống câu hỏi · lộ đáp án · ví dụ phải khác câu hỏi.
- 28/11 · câu làm lại bỏ hết dịch + loại từ · người học cần giữ · làm lại giữ dịch + loại từ.

**Chưa rõ (theo dõi):**
- Người học từ chối bảng câu hỏi 4 lần (27/11 batch I, 28/11 batch I, cặp chữa lỗi lần đầu, câu 21–24). 2 lần sau đó có góp ý (thêm cấp CEFR; quyền Supabase), 2 lần chưa rõ lý do. Có thể do bị gián đoạn hoặc muốn góp ý trước khi làm. Khi bị từ chối: dừng, hỏi ngắn, không gửi lại nguyên bảng.
- Lỗi hay rơi vào dạng từ / dạng động từ (to V vs V chia, V3 làm tính từ): xem sau 60 câu thật có phải điểm yếu chính không.
- Đúng trong cùng ngày chưa chứng minh nhớ lâu: kiểm ở các ngày ôn 29/11, 30/11, 1/12.
- 28/11 · bảng 4 câu (batch II, câu 21–24) bị từ chối 2 lần liền (kể cả sau "Tiếp") · chưa rõ lý do (có thể do bảng 4 câu dài) · lần sau thử 2 câu / lần gọi và hỏi lý do nếu vẫn từ chối.
- 29/11 · nhãn CEFR kèm 'before + V-ing' ở câu 21 · lộ đáp án (người học gửi ảnh) · nhãn chỉ ghi cấp; mọi câu phải kiểm 'có lộ đáp án qua nhãn / 🧩 / loại từ không' trước khi gửi. Ảnh cũng cho thấy trên iPhone mỗi câu một màn, chữ to nên câu dài tốn chỗ: giữ 🧩 ngắn.
- 29/11 · nhãn một cấp chung bị chê 'chung chung' · người học muốn ghi riêng cấp ngữ pháp và cấp từ vựng (không nêu tên điểm) · áp dụng.
- 29/11 · dòng 🧩 chỉ liệt kê cụm + nghĩa · người học muốn thêm thông tin cụm là loại gì (collocation…) · áp dụng: mỗi cụm ghi `cụm (loại: collocation V + N / N + N / cấu trúc / cụm giới từ…) = nghĩa; đi kèm: 2 ví dụ ngắn`, vẫn không chứa đáp án và giữ ngắn (trên iPhone mỗi câu một màn, dài thì phải cuộn).
- 29/11 · câu có lời giải chỉ có 'Luật' · người học hiểu luật nhưng muốn biết KHI NÀO dùng và VÌ SAO · áp dụng: 📘 gồm 3 dòng ngắn: Luật · Khi nào dùng (dấu hiệu nhận ra) · Vì sao (lý do nghĩa / ngữ pháp), rồi ví dụ. Giữ ngắn vì iPhone mỗi câu một màn.
- 30/11 · bàn cách dùng cửa sổ lựa chọn · người học thích, muốn Claude chủ động dùng nhiều kiểu; chỉ rảnh tay để bấm (lái xe), gõ được khi nghỉ · mặc định chỉ bấm, hỏi trước khi cần gõ.
- 30/11 · người học muốn KPI rõ ở đầu mỗi 30 câu ("25/30 để ráng hoàn thành") · áp dụng dòng 🏁 đầu mỗi lượt.
- 30/11 · thống nhất nghĩa KPI: 2 KPI (tổng + 🎯), trượt thì chữa rồi học tiếp, dòng 🏁 ở mọi câu.
- 30/11 · người học muốn KPI rút ra từ tiêu chí, tiêu chí rút ra từ mục tiêu / đường hướng · tạo `MUC-TIEU-KPI.md` (mục tiêu → giai đoạn → tiêu chí → KPI → đánh giá lại).
- 30/11 · góp ý KPI: người học chọn (1) quyết định lớn xét gộp 2 mốc, (2) câu 🎯 chỉ từ đề ETS. Chưa chọn: đối chiếu đề trọn mỗi 3–4 mốc, hỏi mức tự tin, ước thời gian.
- 30/11 · người học: thi thật dùng quy cách đề thi; chữa / ôn / luyện được dùng thêm kiểu khác · ghi 2 chế độ THI / LUYỆN.
- 1/12 · chốt hiển thị: câu THI giống đề thi (🏁 + câu + từ (A)–(D), không hỗ trợ); câu 🔁 theo số ngày (ôn sau 1 ngày kiểu LUYỆN, sau ≥ 3 ngày kiểu THI để đo nhớ lâu K3); THI và LUYỆN vẫn TRỘN trong một lượt (câu THI có dấu 🎯). Phần LUYỆN đang bàn tiếp.
- 1/12 · xem mẫu 4 loại cửa sổ (HỌC chọn nhiều, LUYỆN, THI, chữa lỗi): người học "Ok" loại 1, 3, 4; ghi đủ 7 loại vào khung chung `docs/QUY-TRINH-HOC.md` mục 7b. Câu mẫu chữa lỗi người học chọn "to identify" (đáp án will identify): luật will + V vẫn chưa vững → giữ trong lịch ôn.
- 1/12 · góp ý thiết kế HỌC/LUYỆN/THI (người học: "bạn tự tính, áp cho cách học nói chung") · áp vào khung chung: xen luật vừa học với luật cũ trong LUYỆN; K1 chỉ nguồn chuẩn (ETS), câu ôn K3 được Claude soạn nhưng hiện như THI; cửa sổ 6 thành chọn nhiều "câu 🎯 nào bạn đoán?"; K2 giữ đích 25/30 nhưng K2 − K1 > 15 điểm thì bớt hỗ trợ chặng sau.
- 2/12 · Sổ luyện TOEIC (artifact): thấy 📘 Học và 🏋️ Luyện giống nhau, thích Luyện hơn · người học nói thẳng · Hợp: học qua làm (câu có hỗ trợ + luật hiện sau câu trả lời); bỏ tab Học, luật xem tuỳ chọn. Nghiên cứu ủng hộ: làm thử trước rồi xem lời giải giúp nhớ (pretesting, Kornell 2009; Richland 2009). Theo dõi: nếu dạng mới sai ≥ 3 câu liền ở nấc 1 thì cho xem ví dụ có lời giải trước.
- 2/12 · Sổ luyện TOEIC: thấy Thi thử và Thi đề không khác nhau, đổi tên Luyện → Học · người học nói thẳng · Hợp: bỏ tab Thi thử; K1 = câu nấc 3 không gợi ý trong Học; điểm thật = Thi đề trọn. Theo dõi: nếu lâu không làm đề trọn (> 2 tuần) thì nhắc làm 1 lượt Part (vd. chỉ Đọc).
- 2/12 · Sổ luyện: bỏ Đề 3–6; luật mới mỗi đề Học nền (từ + ngữ pháp của đề) đúng hết → Luyện câu của đề đúng hết → Thi đúng hết mới sang đề mới · người học quyết, không thêm thi đầu vào dù Claude nói thi lại đo trí nhớ · Chưa rõ: theo dõi điểm đề ETS ngoài app để biết trình độ thật có lên không.
