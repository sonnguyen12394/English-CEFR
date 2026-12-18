# 🎓 Giao diện bài học thống nhất (Sổ luyện v92, 12/12/2026)

Người sáng lập: "thiết kế lại lúc học giống như của Duolingo cho thống nhất UI UX". Chốt: mọi màn học một lần; giữ "chạm là chấm" (không thêm nút Kiểm tra).
Lấy tinh thần app học ngôn ngữ dạng bài ngắn, KHÔNG chép hình / tiếng / tên.

## Soát trước khi sửa (chụp Chromium 375×667: Học từ, Cụm, Ngữ pháp, Luyện, Loại từ, Xếp loại từ)
1. Thanh trên nặng và mỗi màn một kiểu: dải xanh to (Thoát / Tiếng / Nhạc + dòng 🎯 + bước đề + thanh), chiếm ~1/4 màn.
2. Kết quả chỗ ở khung đáy, chỗ nằm trong thẻ (Luyện Part 5, Xếp loại từ); mỗi màn có nút "‹ …" riêng ở cuối.
3. Nút phẳng, viền mảnh, khó thấy là bấm được; chú chó che câu hỏi / phương án.

## Đã làm (`gan-bai-hoc.cjs`, dấu 🎓BH, gắn sau cùng, chỉ tác động chế độ bài học = có `.fbar`)
- Thanh trên 1 hàng nền sáng: ✕ · thanh tiến độ hôm nay (ẩn khi màn có thanh tiến độ riêng) · 🎯 · 🔥 · 🔊 · 🎵 (nút 44 px). Thanh tiến độ dày 14 px, bo tròn.
- ✕ = quay lại màn trước (bấm hộ nút ‹ cũ, nút ‹ ẩn đi); không có màn trước thì về trang chính như cũ.
- Nền phẳng, bỏ khung thẻ; nhãn màn chữ hoa nhỏ; câu hỏi Loại từ / Xếp loại từ chữ to đậm.
- Nút, phương án, nút loại từ: viền 2 px + gờ đáy 4 px, nhấn thì lún xuống (tắt khi máy bật giảm chuyển động). Đúng / sai đổi màu cả viền lẫn gờ.
- Kết quả luôn ở khung đáy (thêm Luyện Part 5 và tổng kết Xếp loại từ), tiêu đề 22 px đậm, nút TIẾP chữ hoa, chữ nút dùng màu nền để đủ tương phản ở nền tối (sáng 5,1–5,4 : 1; tối 7,6–9,4 : 1).
- Chú chó đứng trên mép khung đáy, ẩn bong bóng chữ khi khung hiện (khung đã có lời).
- Bước đề (Từ · Cụm · Ngữ pháp…) ẩn trong bài học; vẫn thấy ở màn Đề.

## Kiểm
Chạy lại toàn bộ `thu-*.cjs` (sáng + tối): không lỗi JS, không tràn ngang. Sửa 3 bài thử bấm `#bk` (nay ẩn) sang `#fx0`. Ảnh: `chup-man-hoc.cjs <thư mục> <html> <thư mục ảnh>`. Chưa kiểm trên iPhone.

## Tiếng ngay khi chọn (v93, 12/12/2026)
- Người sáng lập: "khi tôi chọn đúng thì tôi muốn có âm thanh chứ không chỉ khi qua câu mới".
- Gốc lỗi: tiếng đúng / sai của mọi nút đáp án (.opt) được gọi trong setTimeout, tức là ngoài lượt chạm. Safari iPhone treo âm thanh đó tới lần chạm sau, nên tiếng chỉ kêu khi bấm Tiếp.
- Sửa (phần 4 của `gan-bai-hoc.cjs`): gọi tiếng ngay trong lượt chạm; mở khoá âm thanh ở mỗi lần chạm (pointerdown / touchend); nếu âm thanh đang tạm dừng thì chờ mở lại rồi mới phát, không xếp hàng tiếng cũ.
- `thu-tieng.cjs`: bản cũ 0 tiếng trong lượt chạm; bản mới có tiếng ngay. Chưa kiểm trên iPhone.

## Chữ và âm thanh · giữ tiếng khi quay lại (v94, 12/12/2026)
- Người sáng lập: "khi tôi thoát ra trang khác mở lại thì bị mất âm thanh, đồng thời tôi muốn chỉnh được âm lượng và cỡ chữ".
- Mất tiếng: iPhone ngắt bộ âm thanh khi trang bị ẩn; quay lại thì bộ cũ không chạy nữa. Sửa: ẩn trang → tắt nhạc, đóng bộ cũ; lần chạm kế tiếp tạo bộ mới, mở khoá, bật lại nhạc nếu đang trong bài học. Bộ âm thanh bị ngắt (vd. có cuộc gọi) cũng được làm mới.
- Nút **Aa · 🔊** (đầu trang chính) và **Aa** (thanh trên bài học) mở bảng "Chữ và âm thanh":
  - Cỡ chữ 5 mức (Nhỏ 90% · Vừa · Lớn 112% · Rất lớn 125% · Lớn nhất 140%), phóng cả trang, lưu S.cz.
  - 3 thanh trượt, mỗi thanh có nút ▶ Thử: tiếng đúng / sai (0–150%), nhạc nền (0–100%), giọng đọc (0–100%). Lưu S.snd.vol / mv / tv.
- Tệp: `gan-cai-dat.cjs` (dấu ⚙️CD, gắn sau gan-bai-hoc.cjs), `thu-cai-dat.cjs` (giả lập ẩn / hiện trang). Chưa kiểm trên iPhone.

## Gộp nút · tiếng đúng / sai qua thẻ âm thanh thường (v95, 12/12/2026)
- Người sáng lập: "3 nút đó gộp lại làm 1 cho gọn, nhưng vẫn bị lỗi âm thanh bấm không nghe tiếng khi đúng trong khi chọn từ vẫn phát ra âm thanh đọc từ".
- Gốc lỗi (suy luận, chưa thử máy thật): tiếng đúng / sai tạo bằng Web Audio. Safari iPhone tắt Web Audio khi gạt công tắc im lặng; giọng đọc (speechSynthesis) và thẻ <audio> thì vẫn kêu.
- Sửa: tiếng đúng / sai tổng hợp sẵn thành tệp WAV trong máy, phát bằng thẻ <audio> ngay trong lượt chạm. Âm lượng nướng vào mẫu, vì iPhone không cho chỉnh volume của <audio>. Đặt `navigator.audioSession.type='playback'` (iOS 17+). Chạm lần đầu phát 1 tệp câm để chuyển trang sang chế độ phát nhạc.
- Thanh trên bài học chỉ còn ✕ · tiến độ · 🎯 🔥 · ⚙️. Nút ⚙️ mở bảng "Chữ và âm thanh". Bảng có thêm 2 công tắc: Tiếng đúng / sai, Nhạc nền khi học.
- `thu-tieng.cjs` đếm cả lần phát <audio>: có ở Ngữ pháp, Luyện, Học từ. Chưa kiểm trên iPhone.

## Giọng đọc không phải chờ (v96, 12/12/2026)
- Người sáng lập: "bấm vào từ thì phản hồi đọc từ đó bị chậm" (sau v95).
- Nghi vấn (chưa đo được trên iPhone): v95 đặt chế độ âm thanh "playback" ngay lúc tải trang và phát 1 tệp câm ở lần chạm đầu. iOS phải đổi chế độ âm thanh, nên giọng đọc phải chờ. Thêm nữa, mỗi lần chạm đều đặt lại chế độ âm thanh, và mỗi lần đọc đều gọi cancel() kể cả khi giọng đọc đang rảnh.
- Sửa: bỏ đặt chế độ lúc tải và bỏ tệp câm; chỉ đặt chế độ khi nó khác "playback"; chỉ gọi cancel() khi đang đọc dở. Trên Chromium, lệnh đọc chạy < 1 ms sau khi chạm. Chưa kiểm trên iPhone.

## "Ting" không cắt giọng đọc khi bấm nhanh (v97, 12/12/2026)
- Người sáng lập: "khi tôi nhấn nhanh quá ví dụ chọn từ xong bấm chọn loại từ và nghĩa từ liền nên bị lỗi không phát đọc chữ".
- Gốc lỗi (suy luận): trên iPhone, tiếng "ting" phát bằng thẻ <audio> (từ v95) cắt ngang giọng đọc đang nói.
- Sửa: lúc giọng đọc đang nói thì "ting" đi đường Web Audio, kêu chồng lên được; lúc rảnh thì vẫn dùng <audio> (kêu cả khi gạt im lặng). Một trường hợp còn hạn chế: vừa gạt im lặng vừa bấm nhanh thì "ting" lúc đó có thể không kêu, nhưng giọng đọc vẫn nghe đủ.
- Đã thử trên Chromium, có giả lập giọng đọc đang nói: bấm nhanh thì "ting" đi đường Web Audio, không có thẻ <audio> nào phát chồng. Chưa kiểm trên iPhone.

## Giọng đọc ổn định hơn + đo thời gian chờ (v98, 12/12/2026)
- Người sáng lập: "giọng đọc vẫn bị delay khoảng 1s hoặc không nói".
- Sửa theo các lỗi giọng đọc trên iPhone đã được nhiều người ghi nhận (không đo được ở máy soạn):
  - iPhone hay bỏ câu đọc gọi ngay sau cancel() → chờ 120 ms rồi mới đọc. Chỉ áp dụng khi vừa phải ngắt câu đang đọc.
  - Chọn sẵn giọng en-US có trong máy (ưu tiên Samantha), để iPhone không phải tìm giọng mỗi lần.
  - Giữ tham chiếu tới câu đọc, để câu không bị dọn mất giữa chừng.
  - Bộ đọc bị treo (paused) thì mở lại.
  - Hạ nhạc nền còn 25% trong lúc đọc.
- Bảng ⚙️ → Giọng đọc → ▶ Thử: hiện "Giọng đọc bắt đầu sau X ms", hoặc "chưa phát sau 4 giây". Dùng để lấy số thật trên iPhone.

## v99 (12/12/2026) — đọc từ NGAY khi chạm
- Bỏ chờ 0,12 s của v98: chạm từ mới → cắt từ cũ, đọc từ mới liền.
- Chống iPhone "nuốt" câu: nếu sau 0,35 s giọng chưa bắt đầu (không có sự kiện `start`) và vẫn là câu mới nhất → cắt và đọc lại 1 lần (`window.__tvRetry` đếm số lần).
- Thử: dòng thời gian giả lập (Chromium) — 3 chạm liền đều gọi đọc ở ~1 ms; câu bị nuốt đọc lại ở 351 ms. Chưa kiểm trên iPhone.

## v100 (12/12/2026) — các âm khác nhường giọng đọc
- Cờ riêng `TVON` (không tin `speechSynthesis.speaking` của iPhone): bật khi gọi đọc, tắt khi `end` / `error` / hết thời gian ước (1,5 s + 80 ms/ký tự).
- Trong lúc đọc: nhạc nền im hẳn (trước chỉ giảm còn 25%), kể cả nhạc vừa bật lại do chạm; tiếng ting đi WebAudio, không mở `<audio>` (dễ cắt giọng trên iPhone).
- Chó / rung / hình động không phát âm thanh → không liên quan.
- Thử Chromium giả lập: nhạc 0 trong lúc đọc, ting không mở `<audio>`. Chưa kiểm trên iPhone.

## v101 (12/12/2026) — bỏ trễ ~1 s ở lần đọc đầu
- Nguyên nhân (suy luận): iPhone nạp bộ đọc / giọng ở lần nói đầu; lần sau đã nạp nên nhanh.
- Mồi giọng: chạm đầu tiên (hoặc chạm sau ≥ 20 s im) nói 1 dấu "." âm lượng 0 bằng giọng đã chọn; câu mồi không bị huỷ bởi câu thật ngay sau (xếp hàng sau nó).
- Nạp danh sách giọng ngay khi mở trang + khi `voiceschanged` để lần đầu và lần sau dùng cùng một giọng.
- Thử Chromium giả lập: mồi 1 lần, từ đầu tiên đọc ngay không bị huỷ. Chưa kiểm trên iPhone.

## v102 (12/12/2026) — giọng đọc ưu tiên, tiếng đúng / sai không chen
- Người sáng lập: trước khi có tiếng khi chọn đúng (v93) thì giọng đọc không lỗi → nghi tiếng ting + việc đánh thức bộ âm thanh ở mỗi chạm chen vào giọng.
- Đang đọc thì tiếng đúng / sai xếp hàng, kêu ngay khi đọc xong; chạm từ mới thì bỏ tiếng đang chờ. Không đọc thì kêu ngay như cũ.
- Gọi đọc thì dừng tiếng ting đang kêu dở.
- Chạm trong lúc đọc không đánh thức / dựng lại bộ âm thanh (2 bộ nghe chạm 🎓BH và ⚙️CD).
- Thử Chromium giả lập: apple đọc xong → ting; chạm pear rồi plum → bỏ ting; không đọc → ting liền. Chưa kiểm trên iPhone.

## v103 (12/12/2026) — tiếng đúng / sai kêu ĐÈ lên giọng đọc
- Người sáng lập: không cần dừng cái này để phát cái kia, cho kêu đè. Bỏ hàng chờ và bỏ dừng ting của v102; ting luôn kêu ngay bằng `<audio>`, giọng vẫn đọc tiếp.
- Nhạc nền khi đọc giảm còn 30% (không im hẳn như v100).
- Giữ: chạm trong lúc đọc không đánh thức bộ âm thanh. Có kêu đè được hay không do iPhone quyết; chưa kiểm trên iPhone.

## v104 (12/12/2026) — rà âm thanh, bỏ mọi lớp chặn giọng đọc
Người sáng lập: "không muốn có gì cản lại khi phát âm thanh". Rà các lớp đã thêm v98–v103 quanh `speechSynthesis`; bỏ các lớp có thể làm chậm / mất giọng:
- Bỏ "chỉ huỷ khi iPhone báo đang nói" (iPhone báo sai → câu cũ không bị huỷ, câu mới phải xếp hàng chờ). `cancel()` gốc chạy luôn.
- Bỏ đọc lại sau 0,35 s (nếu iPhone báo `start` trễ thì lại tự huỷ câu đang sắp nói).
- Bỏ câu mồi câm "." (câu thật phải xếp hàng sau nó).
- Bỏ ép giọng Samantha (giọng khác mặc định có thể phải nạp → trễ lần đầu).
- Giữ: âm lượng giọng, giữ tham chiếu câu, đo ms trong ⚙️, nhạc hạ 30% lúc đọc, tiếng ting kêu đè (v103), chạm lúc đang đọc không dựng lại bộ âm thanh.
- Chưa kiểm trên iPhone.

## v105 (12/12/2026) — 🩺 khung kiểm âm thanh TẠM (gan-kiem-am.cjs, dấu 🩺KA)
- Ở màn "chạm từ → loại từ → nghĩa", dưới dòng gợi ý: 2 nút từ thử (hello, information; đi đúng đường đọc từ thật), 3 nút âm (🔔 Đúng, 🔕 Sai, 🎵 Nhạc bật / tắt, bỏ qua công tắc ⚙️).
- Nhật ký 14 dòng mới nhất: gọi đọc / dừng giọng cũ / bắt đầu sau X ms / xong / lỗi (mã iPhone) / 1,5 s chưa bắt đầu; ting kêu hay bị chặn; nhạc bật / tắt. Ghi cả khi chạm từ thật.
- 📋 Sao chép: kèm loại máy, công tắc, âm lượng để gửi Claude. Bỏ khung: dựng lại từ `so-luyen-toeic.truoc-ka.html`.
- Thử Chromium 375 px sáng / tối: không tràn, nút cao 44 px, không lỗi JS. Chưa kiểm trên iPhone.

## v106 (12/12/2026) — nhật ký 🩺 ghi cả chạm / bấm
- Ảnh iPhone v105: sau tiếng ting, bấm hello "không nhận", và nhật ký KHÔNG có dòng "gọi đọc" nào, kể cả lần đọc được → chưa biết do chạm không thành bấm hay do lớp ghi giọng không gắn được trên iPhone.
- Thêm: 👇 chạm (pointerdown) và 👆 nhận bấm (click) cho nút 🩺 và các ô từ / loại từ / nghĩa; ↪ ghi ngay trong hàm đọc từ (không phụ thuộc lớp bọc speak); dòng "Bộ ghi giọng: gắn được / KHÔNG"; nhật ký 30 dòng.
- Đọc nhật ký: có 👇 mà không có 👆 → chạm không thành bấm; có 👆 ↪ mà không ▶ → iPhone không đọc.

## v107 (12/12/2026) — đọc lại NGAY khi iPhone bỏ câu (từ nhật ký 🩺 thật)
Nhật ký iPhone người sáng lập gửi:
- "Bộ ghi giọng: KHÔNG gắn được" → iPhone không cho bọc `speechSynthesis.speak`: mọi lớp bọc v98–v104 (âm lượng giọng, hạ nhạc, đo ms) KHÔNG chạy trên iPhone.
- Câu hello trước có "bắt đầu" nhưng không bao giờ "xong" (iPhone kẹt trạng thái đang nói). Bấm hello lần sau: `cancel()` → câu cũ "lỗi: canceled" → câu mới "xong (0 ms)" không hề bắt đầu → 1,5 s vẫn im. Đây là lỗi "không nhận, bấm nhiều lần mới nhận".
Sửa: hàm `tvSpeak(u)` gọi thẳng trong hàm đọc từ (không cần bọc): âm lượng giọng, hạ nhạc; câu kết thúc < 250 ms mà chưa bắt đầu → đọc lại ngay trong sự kiện kết thúc (máy đã rảnh), tối đa 2 lần. Nút ▶ Thử giọng trong ⚙️ cũng đi qua tvSpeak. Nhật ký ghi "🔁 iPhone bỏ câu, đọc lại".
Thử Chromium giả lập lỗi bỏ câu: đọc lại sau ~10 ms. Chưa kiểm trên iPhone.

## v108 (12/12/2026) — ting đi Web Audio + chữa giọng kẹt (nhật ký 🩺 lần 2)
Nhật ký iPhone (Chrome iOS, iOS 27.3): hello KHÔNG có ting trước → bắt đầu, xong sau ~1,6 s (bình thường). Hello bấm ~150 ms sau ting `<audio>` → bắt đầu nhưng KHÔNG BAO GIỜ xong (giọng kẹt); lần bấm sau: câu cũ bị huỷ, câu mới "xong 0 ms", đọc lại ngay cũng bị bỏ.
→ Kết luận (từ dữ liệu 2 lần, cùng mẫu): ting phát bằng thẻ `<audio>` đè lúc giọng bắt đầu làm bộ đọc iPhone kẹt.
Sửa:
- Ting mặc định đi Web Audio (không mở thẻ media), vẫn kêu đè. Khung 🩺 có 2 nút đổi "Ting: Web Audio / thẻ audio" (`S.snd.tm`) để so.
- Đọc lại khi bị bỏ: lần 1 ngay, lần 2 sau 150 ms, lần 3 sau 300 ms. Câu im 0,7 s không bắt đầu cũng không kết thúc → coi là kẹt: huỷ, đọc lại sau 200 ms.
- `tvSayQuiet` đặt `__tvU=null` trước cancel để câu cũ bị huỷ không kích đọc lại.
- Nhật ký: ting ghi trạng thái bộ âm; bỏ cảnh báo 1,5 s cho câu đã kết thúc.
Thử Chromium giả lập (bỏ câu sau cancel < 100 ms + kẹt câu đầu): đọc được sau ~160 ms. Chưa kiểm trên iPhone.

## v109 (12/12/2026) — ting chạy "như nhạc nền"
- Người sáng lập: "nhạc nền với giọng đọc đâu có xung đột, cho ting giống nhạc nền". Nhạc = bộ âm chạy liên tục → không mở lại kênh âm thanh iPhone; ting mở kênh từ im lặng đúng lúc giọng bắt đầu → giọng kẹt (suy luận, khớp nhật ký v106–v107).
- `tvAlive(c)`: bộ âm vừa tạo có 1 dòng âm gần như câm (gain 0,0001) chạy suốt → kênh luôn mở; ting chỉ trộn vào.
- Chạm không còn đóng / dựng bộ âm mới khi `interrupted` (dựng mới = mở kênh mới), chỉ `resume()`. Rời trang / quay lại vẫn dựng mới như v94.
- Khung 🩺 hiện "Bộ âm: running, luôn mở". Giữ đọc lại khi bị bỏ / kẹt của v108. Chưa kiểm trên iPhone.

## v110 (12/12/2026) — 🔊 giọng đọc sẵn kiểu Duolingo (gan-giong.cjs, lam-giong.py, dấu 🔊VA)
- Duolingo (tra 12/12/2026): giọng tạo sẵn thành tệp bằng Amazon Polly + giọng nhân vật riêng (Microsoft), lưu sẵn và phát như âm thanh thường; không dùng giọng máy của điện thoại.
- Làm: `lam-giong.py` tạo mp3 cho ~5.350 từ / cụm (tuvung.json W + pre, col.json cụm, 2 từ thử) bằng Kokoro af_heart, cắt im lặng đầu, gói base64 ~2,5 MB / tệp `va0.json…` + chỉ mục `va.json` (khoá clipKey → số gói). Tệp âm thanh ở scratchpad / artifact, không commit.
- Trang: `vaPlay(t)` phát bằng Web Audio, CHUNG bộ âm với ting + nhạc (không giành kênh iPhone); chạm từ mới thì dừng từ cũ; nhạc hạ khi đọc. Màn đổi → tải gói chứa các từ trên màn và giải mã sẵn → chạm là kêu. Chưa có tệp → giọng máy như cũ (tvSpeak có đọc lại).
- Áp cho: hàm đọc từ (`tvSayQuiet`: màn nối loại từ, cụm, 🔊 trong ô giải thích), `tvSay` (màn học từ); `hush()` dừng cả tệp.
- Dựng: … gan-cai-dat → gan-kiem-am (tạm) → gan-giong. Thử Chromium: "will" phát từ tệp 6 ms sau chạm, không gọi giọng máy. Chưa kiểm trên iPhone.
- Phát hành v110 (bản 110 của Sổ luyện): 5.350 tệp (4.544 Kokoro af_heart + 806 lấy lại từ `a/` của repo, giọng af_bella, đã cắt im đầu), 12 gói ~2,5 MB (~28 MB tổng). Khung 🩺 tải sẵn cả 2 từ thử. Thử Chromium: will / hello phát từ tệp, 0 lần gọi giọng máy.

## 🔎KS dấu đã soát (16/12/2026, artifact Version 139–140)
- `docs/hoc-toeic/tu-dien/soat.cjs` + sổ `da-soat.json` (chỉ tên từ + mã băm, không chứa nội dung). Một từ được ✓ lượt k khi soát đủ: ví dụ mọi loại từ (v), nghĩa + đủ loại từ hay gặp (o), nghĩa phụ ng nếu có (n). Nội dung đổi thì dấu tự mất.
- `node soat.cjs ap <v2>` ghi trường `ks` vào tuvung.json; `node soat.cjs chua <v2> <ra.json> 300` xuất lô từ chưa soát (tần suất cao trước) để giao thợ `soat-lai`.
- `gan-soat.cjs` gắn vào trang (sau 🧩NC; bản trước: `.truoc-ks`): huy hiệu 🔎✓ ở dòng từ, dòng chi tiết khi mở từ, thanh "Đã soát X / 5.117" + lọc Tất cả / Đã soát / Chưa soát.
- Lượt 1 hiện có: 175 từ đủ; 58 từ có lỗi đã sửa qua `docs/hoc-toeic/nghia/sua8-soat.json` (áp bằng `ap2.cjs`).
- Lượt 1 xong 17/12/2026: 22 đợt thợ `soat-lai` (Opus, effort high) theo `docs/hoc-toeic/tu-dien/LOI-GIAO-SOAT.md`; máy lọc trước bằng `nghi.py` (câu dịch không chứa nghĩa nào trong vi → thợ phải kết luận từng mục; bắt ~23% là lỗi). Sửa 239 từ (`docs/hoc-toeic/nghia/sua9-soat-l1.json`, áp bằng `ap-ket.py`). Bài học: lô đầu thợ đọc lướt (0,6–2,8% lỗi) → soát lại lô 1–5 với lời dặn đọc kỹ + mục nghi (thêm 9–18 lỗi mỗi lô).
- Lượt 2 xong 17/12/2026 (artifact Version 142): 20 lô + 1 lô "moi" (thợ `soat-lai` Opus high, `docs/hoc-toeic/tu-dien/LOI-GIAO-SOAT-2.md`: đoán nghĩa TOEIC trước khi đọc vi, soát từ ghép). Cách mới:
  - `chia-lo.cjs`: cờ máy (dich / loai bằng compromise / ngvi / ngan) + cài 4 lỗi mồi mỗi lô (đổi câu dịch, sai loại từ, mất nghĩa, thêm "không"); `cham-moi.py`: lô ĐẠT khi bắt ≥ n−1 mồi. Cả 20 lô ĐẠT (74/80 mồi; mồi "mất nghĩa" mà vẫn đúng thì ghi `khong_tinh`).
  - Từ mồi soát lại ở lô riêng (bản gốc chưa cài lỗi); `ap-ket.py` bỏ lỗi trên từ mồi trừ tệp `ket-moi.json`.
  - Tệp đáp án (tat.json, moi.json) phải để ngoài thư mục lô: thợ lô 1 đã mở trộm khi để chung.
  - Sửa 78 từ (`docs/hoc-toeic/nghia/sua10-soat-l2.json`), chủ yếu thiếu nghĩa TOEIC (take, notice, deal, effective, collect, effect…). Bỏ 2 đề xuất (serial, benefits).
  - Lỗi đã gỡ: `ap-ket.py` từng chép ex mới của lt sang ng cùng câu cũ (làm hỏng release ng:1) → bỏ đoạn đồng bộ ng.
- Lượt 3 xong 17/12/2026 (artifact Version 143, huy hiệu 🔎✓✓✓): xáo thứ tự từ + mồi mới (`SEED=33`), lời giao `LOI-GIAO-SOAT-3.md` nhấn lỗi lượt 2 hay sót (thiếu nghĩa TOEIC chính, từ ghép ở ng / lt, nghĩa lệch sắc thái). 20 lô ĐẠT (76/80 mồi). Sửa 153 từ (`docs/hoc-toeic/nghia/sua11-soat-l3.json`), gần hết là thiếu nghĩa TOEIC (turn on/off, transfer, extend, fill an order, report to…); vẫn còn câu ví dụ dùng từ ghép (public relations, shooting star, joint venture ở ng:0, In fact). Bỏ: serial.
  - Bài học: lượt 3 tìm GẤP ĐÔI lượt 2 → lỗi "thiếu nghĩa" không cạn theo lượt mà tuỳ lời giao nhấn vào đâu; thợ cũng hay đề xuất nghĩa phụ ít quan trọng (chac "khong"). Lô từ mồi tự dựng phải có trường `can` (ap-ket cần). `ap-ket.py` nay áp đủ pos / vi / ex / exVi khi cho = vi hoặc pos.
- Lượt 4 xong 17/12/2026 (artifact Version 144, huy hiệu 🔎✓✓✓✓): cùng lời giao lượt 3 (để so được), xáo + mồi mới (`SEED=44`). 20 lô ĐẠT (79/80 mồi). Sửa 62 từ (`docs/hoc-toeic/nghia/sua12-soat-l4.json`). Chạm hạn mức 5 giờ giữa lượt: lô nào đã ghi `ket-*.json` đủ `da_doc` thì giữ, còn lại chạy lại.
  - Tỷ lệ lỗi thật mỗi lượt (`tu-dien/ty-le-loi.py`, trên 5.117 từ, không tính mồi): lượt 1 4,7% (sai rõ 1,0%) → lượt 2 1,6% (0,1%) → lượt 3 3,0% (0,1%, lời giao mới nhấn "thiếu nghĩa") → lượt 4 1,2% (0,02%). Cùng lời giao: lượt 3 → 4 giảm 60%; lỗi "chắc" chỉ còn 22 từ (0,4%), phần còn lại là nghĩa phụ "chưa chắc".

### Soát lượt 5 (17/12/2026)
- Cùng lời giao `LOI-GIAO-SOAT-3.md`, 20 lô + lô mồi gốc, thợ soat-lai (Opus, effort high), seed 55.
- Mồi: 76/76 mồi tính được bắt đủ, 20/20 lô ĐẠT.
- Sửa 40 từ (`docs/hoc-toeic/nghia/sua13-soat-l5.json`), bỏ 0. Huy hiệu thêm 🔎✓✓✓✓✓ = 5 lượt.
- Tỷ lệ lỗi (5.117 từ, trừ mồi): L1 4,7% → L2 1,6% → L3 3,0% → L4 1,2% → L5 0,8%. Sai chắc: 51 → 6 → 5 → 1 → 1. Thiếu nghĩa chắc: 110 → 41 → 75 → 21 → 9.

### Học từ theo Từ điển (17/12/2026, bản 146)
- Sau 5 lượt soát, nghĩa `vi` dài hơn ("gọi (điện); cuộc gọi; gọi là…") làm cột nghĩa ở màn nối từ cao gấp đôi. Các ô đáp án (nối từ, Học, Lọc nhanh) giờ chỉ hiện nghĩa đầu (`viN`: phần trước dấu ";"), bỏ cặp từ trùng nghĩa đầu.
- Thẻ hiện ra khi nối đúng dùng chung khung Từ điển: huy hiệu đã soát, UK/US hai giọng, nghĩa đánh số ⭐ TOEIC; thêm nút "📖 Xem đủ trong Từ điển".
- Khung 🩺 Kiểm âm thanh (tạm) gập lại, chạm mới mở; vẫn giữ tới khi người sáng lập báo giọng đọc trên iPhone ổn.
- Chụp Chromium khổ 375 px (máy soạn không có WebKit); chưa kiểm trên iPhone.

### Cách dùng lấy đủ nghĩa (17/12/2026, bản 147)
- Lỗi: `xcSents` chỉ lấy câu từ `lt` (theo loại từ), bỏ qua nghĩa đánh số `ng` mà Từ điển hiện. 215 từ mất 295 câu (vd. take mất cả 5 nghĩa, call mất 2/4).
- Sửa: từ có `ng` thì lấy câu của từng nghĩa `ng` (thay cho `lt`; đã kiểm `ng` phủ đủ mọi loại từ của `lt`), sau đó tới mẫu trong `cach-dung.json`.
- "Đã nắm" lưu `{d, n}` (n = số câu lúc nắm). Từ thêm câu mới thì cần luyện lại; dấu cũ dạng ngày chỉ giữ cho từ không có `ng`.
- Danh sách: nhãn bên phải ghi "N câu" hoặc "✓ nắm", bỏ số lặp trong nút.
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp (17/12/2026, bản 148)
- Khuôn: `docs/hoc-toeic/ngu-phap/KHUON-TU-DIEN-NP.md`, máy kiểm `kiem-np.py`. Dữ liệu `ngu-phap.json` (cạnh trang, không commit): 71 mục (57 luật cũ + 14 luật mới) + chặng 7 "Ngữ pháp nâng cao (990)" 14 luật × 15 câu.
- Mỗi mục: mức điểm cần nắm (450/650/850/990), dùng để làm gì, công thức, cách dùng đánh số có ví dụ, nhận ra trong đề, bẫy ✗/✓, dễ nhầm, trong đề TOEIC, luật liên quan (chạm để mở). Lọc theo mức điểm; tìm kiếm cả trong nội dung mục.
- Luật mới: giả định, mệnh đề danh từ, quan hệ nâng cao, rút gọn mệnh đề quan hệ, rút gọn trạng ngữ, giới từ / liên từ / trạng từ nối, hoà hợp chủ ngữ – động từ, sai khiến, thì nâng cao, other / another, trạng từ dễ nhầm, danh từ / tính từ ghép, bị động nâng cao, Part 6 theo cả đoạn.
- Thợ: mẫu 3 mục do phiên chính làm; Sonnet medium soạn 68 mục + 13 luật mới. Soát: câu luyện 260 câu lỗi 5,7% và 9,2% (đạt, sửa 19); mục từ điển trượt (33–39% mục có lỗi chắc) → 3 thợ Opus đọc hết 68 mục, sửa 57 + 15 chỗ. Bài học ghi vào bảng chọn thợ (.claude/CLAUDE.md).
- Chụp Chromium 375 px sáng / tối; chưa kiểm trên iPhone. Nội dung do AI soạn, chưa có giáo viên người thật kiểm.

### Từ điển ngữ pháp: dấu soát + lượt 1 (17/12/2026, bản 149)
- Công cụ `docs/hoc-toeic/ngu-phap/np-soat.py` (chia lô ~12 mục, 2 mồi / lô: đảo câu bẫy sai ↔ đúng, câu dịch lấy nhầm; cham; ap), lời giao `LOI-GIAO-SOAT-NP.md`, sổ dấu `da-soat-np.json` (mã băm nội dung, đổi nội dung → dấu về 0).
- Trang: huy hiệu 🔎✓ ở từng luật, thanh "Đã soát X / 71 luật", lọc Tất cả / Đã soát / Chưa soát, dòng "Đã soát N lượt" khi mở luật.
- Lượt 1: 6 thợ soat-lai (Opus high). Mồi 12/12 bắt đủ. 45 lỗi thật ở 32/71 mục (45%): quy tắc nói quá rộng 30, giải thích sai 7, ví dụ / câu dịch 4, hai đáp án 3, bẫy 1. Áp cả 45 (1 sửa vào `lotrinh.json`: nh:vdang). 71/71 mục 🔎✓.
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp: soát lượt 2 (17/12/2026, bản 150)
- 6 thợ soat-lai (Opus high), chia lô xáo lại. Mồi 12/12 bắt đủ.
- 47 lỗi thật ở 28/71 mục (39%; lượt 1: 45 lỗi / 32 mục = 45%): quy tắc nói quá rộng 31, giải thích sai 8, hai đáp án 4, câu dịch 3, mức 1. 38 chắc, 9 chưa chắc. Áp cả 47 (vài sửa vào `lotrinh.json`). 71/71 mục 🔎✓✓.
- Tỷ lệ giảm chậm: lỗi chủ yếu là mẹo "thấy X chọn Y" thiếu điều kiện; mỗi lượt soát tìm thêm phản ví dụ mới. Lời giao thêm ghi chú `ci` = chỉ số cue.
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp: lượt 3 rà riêng mẹo (17/12/2026, bản 151)
- Lời giao mới `docs/hoc-toeic/ngu-phap/LOI-GIAO-RA-MEO.md`: mỗi câu mẹo / quy tắc (y, ct, cd.vi, tin, bay.vi, nham.vi, de, luật cue / rule / why) viết lại "nếu … thì …", thử ~12 hướng phản ví dụ (người ↔ vật, 2 tân ngữ, danh từ ghép, bị động…), chỉ báo khi phản ví dụ gặp được ở TOEIC; sửa thêm điều kiện ngắn.
- 6 thợ soat-lai (Opus high). Mồi 12/12. Rà 1.814 câu mẹo: 156 lỗi thật (8,6% số mẹo) ở 61/71 mục; quy tắc rộng 142, giải thích sai / tự mâu thuẫn 11, hai đáp án 2, câu bẫy 1. 122 chắc, 34 chưa chắc. Áp cả 156 (một số vào `lotrinh.json`). 71/71 mục 🔎✓✓✓.
- So lượt 1–2 (45 và 47 lỗi): rà có phương pháp bắt gấp ~3 lần. Lỗi loại này không lộ khi đọc lướt.
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp: lượt 4 rà mẹo + xem lại sửa "chưa chắc" (17/12/2026, bản 152)
- Lời giao `LOI-GIAO-RA-MEO.md` thêm mục 2b: lô có `xem_lai_sua_l3` (34 sửa "chưa chắc" của lượt 3) thì đọc lại; mẹo quá dài được rút gọn.
- 6 thợ soat-lai (Opus high), chia lô mới. Mồi 12/12. Rà 1.814 mẹo: 89 lỗi thật (4,9%; lượt 3: 156 = 8,6%) ở 51/71 mục; quy tắc rộng 79, giải thích sai 9, hai đáp án 1. 68 chắc, 21 chưa chắc. Xem lại 34 sửa lượt 3: 26 ổn, 8 sửa lại. Áp cả 89; phiên chính sửa thêm luật cũ dt:qd, dt:td (`lotrinh.json`). 71/71 mục 🔎✓✓✓✓.
- Nhiều lỗi lượt này là cùng một mẹo lặp ở trường khác của mục (tin đã sửa, de / L.rule chưa) → lượt sau soát "đồng bộ trong mục".
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp: lượt 5 rà mẹo + đồng bộ trong mục (18/12/2026, bản 153)
- Lời giao thêm mục 2c (đồng bộ: mỗi "ý luật" phải cùng điều kiện ở mọi trường của mục) và 2b dùng khóa `xem_lai_sua`.
- 6 thợ soat-lai (Opus high). Mồi 12/12. Rà 1.814 mẹo: 109 lỗi ở 48/71 mục; trong đó 77 lỗi đồng bộ (trường khác chưa theo kịp điều kiện đã sửa), 32 lỗi mới độc lập (1,8% số mẹo). Xem lại 21 sửa chưa chắc lượt 4: 16 ổn, 5 sửa lại. Áp cả 109. 71/71 mục 🔎✓✓✓✓✓.
- Tỷ lệ mẹo có lỗi theo lượt: 8,6% → 4,9% → 6,0% (gồm đồng bộ) / 1,8% (chỉ lỗi mới).
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

### Từ điển ngữ pháp: lượt 6 (18/12/2026, bản 154)
- Cùng cách lượt 5 (rà mẹo + đồng bộ + xem lại 36 sửa chưa chắc). Mồi 12/12. 85 lỗi ở 45/71 mục: 51 đồng bộ, 34 lỗi mới (1,9% số mẹo, lượt 5: 1,8%). Xem lại: 34/36 ổn. Áp cả 85. 71/71 mục 🔎✓6.
- Phát hiện lượt 5 áp nhầm một object vào `bay[1].vi` (ch:NN). Thêm chặn: `kiem-np.py` kiểm mọi trường chữ là chuỗi; `np-soat.py ap` tự bóc object khi thợ ghi cả object cho trường lá.
- Huy hiệu: từ 6 lượt hiện "🔎✓6" thay vì 5 dấu ✓.
- Tỷ lệ lỗi mới chững ở ~1,8–1,9% hai lượt liền: soát máy đã tới đáy; cần người dùng thật.
- Chụp Chromium 375 px; chưa kiểm trên iPhone.

## Bản 155 (18/12/2026): 🎯 Nắm từ điển hôm nay
- Mục tiêu (người sáng lập): nhớ hết từ điển từ vựng (5.117 từ) + ngữ pháp (71 luật). Dùng câu ví dụ có sẵn, không soạn câu mới (chấp nhận lặp câu).
- Nút đầu tiên trong 🧠 Học từ. Mỗi ngày: ôn đến hạn trước (từ + luật trộn), rồi từ mới (mặc định 25 / ngày, đổi 10 / 15 / 25 / 40) và 1 luật mới mỗi 2 ngày (đổi 1–3 ngày). Từ mới chỉ thêm khi đến hạn ≤ 120.
- Từ mới: hỏi nghĩa trước. Đúng ngay = đi tắt (ôn sau 14 ngày). Sai / chưa biết = xem thẻ từ + câu điền, rồi hỏi lại không có thẻ.
- Lịch ôn: +1, +7, +14, +30, +60, +120, +240 ngày. Đã nắm = đúng 4 lần ôn liền. Sai = về đầu lịch. Mỗi lần ôn đổi kiểu hỏi (nghĩa / từ / nghe / câu / họ từ); luật đổi câu khác mỗi lần.
- Từ điển hiện chip "🎯 Đang học · ôn dd/mm" hoặc "✓ Đã nắm" ở từ và luật.
- Theo dõi 14 ngày theo `TIEU-CHI-NHO-TU-DIEN.md` (K1, K6, K5, K3, B1, B2) + nút "📋 Chép số liệu gửi Claude" (JSON) để Claude tính lại.
- Thử Playwright 2 ngày giả lập: 0 lỗi trang; vùng bấm ≥ 44 px (sửa nút Dừng 36 → 44). Chụp Chromium 375 px; chưa kiểm trên iPhone.

## Bản 156 (18/12/2026): thanh tiến độ buổi Nắm từ điển
- Dưới dòng "🎯 HỌC · 9/34": "Hôm nay xong 24% · còn 26 câu" + thanh `.hbar` (có role="progressbar"). Câu sai quay lại cuối hàng nên tổng có thể tăng.
- Thanh trên cùng (dkBar) vẫn là mục tiêu câu đúng / ngày của cả Sổ luyện, khác nghĩa.
- Chụp Chromium 375 px, 0 lỗi trang, vùng bấm ≥ 44 px; chưa kiểm trên iPhone.

## Bản 157 (18/12/2026): Bàn câu trong Nắm từ điển
Theo `docs/hoc-toeic/ban-cau/KET-QUA-THU-BOT.md` (bot giải mù + người học máy):
- Cách dùng gộp vào từ: mỗi lần ôn hỏi một công thức khác của từ (núm nhanh `cd1` chọn giới từ / to, `cd9` chọn công thức).
- 🔒 Chốt dựng câu: lần ôn bậc 1 (sau 7 ngày) = xếp câu có nghĩa tiếng Việt; bậc 3 (sau 30 ngày) = nghe rồi xếp. Có 1 mảnh bẫy (giới từ sai / từ cùng họ / phương án sai của câu ngữ pháp). Qua chốt bậc 3 mới ✓ Đã nắm. Ngữ pháp cũng có chốt (câu đã điền đúng).
- Xếp khác mẫu mà không dùng mảnh bẫy: người học tự xác nhận ("Câu tôi cũng đúng" / "Tôi xếp sai"), vì 33% câu có cách xếp khác vẫn đúng.
- Sai: lùi 2 bậc (không về đầu lịch). Sai ≥ 4 lần = 🐢 khó dai: hiện thẻ (kèm các công thức) trước câu hỏi; > 40 mục khó dai thì tạm dừng từ mới.
- Bẫy giới từ bỏ mọi giới từ có trong công thức khác của chính từ đó. Nút "Tôi chọn cũng đúng" ghi phương án vào `nm.bao`, lần sau không dùng.
- Câu hỏi ôn có "Chưa biết" để bớt đoán mò. Số liệu xuất thêm: theo_kieu (đúng / gặp theo kiểu, kể cả lý do sai xep:bay / trat_tu), kho_dai, bao_dap_an.
- Thử Playwright (đặt sẵn mục ở bậc 1, 3, khó dai): 0 lỗi trang, vùng bấm ≥ 44 px; 4 bài thử cũ 0 lỗi. Chụp Chromium 375 px; chưa kiểm trên iPhone.

## Bản 158 (18/12/2026): 🧩 Khung câu
- Tab mới trong 🧠 Học từ (cạnh ✍️ Cách dùng). Tiêu chí, cấu trúc: `docs/hoc-toeic/khung-cau/TIEU-CHI.md`.
- Bản đồ gọn 71 chấm (nhãn ngắn kiểu "Xúc / Thọ"), danh sách chi tiết ẩn mặc định; câu mẫu tô màu theo khối, bấm để nhảy tới khối.
- Luyện bước 2 đặt ngoài #fb (#fb bật tấm phủ che câu hỏi). Chụp Chromium 375 px sáng / tối; chưa kiểm trên iPhone.
