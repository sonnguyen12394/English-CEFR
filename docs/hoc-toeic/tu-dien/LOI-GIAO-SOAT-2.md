# Soát LƯỢT 2 từ điển Sổ luyện TOEIC (người học Việt, mục tiêu TOEIC)

Lượt 1 đã sửa 239 từ, nhưng thợ đọc lướt vẫn bỏ sót. Lượt 2 phải đọc kỹ TỪNG mục. Trong lô có cài sẵn vài lỗi mồi để đo độ kỹ; lô nào bắt sót lỗi mồi sẽ phải soát lại.

## Dữ liệu
Tệp lô là mảng JSON, mỗi mục: w (từ), pos (loại từ), vi (nghĩa Việt), ex/exVi (ví dụ + dịch, khi 1 loại từ) hoặc lt (mỗi loại từ: p, vi, ex, exVi), ng (nghĩa phụ, mỗi nghĩa một ví dụ), nghi (cờ máy, có thể không có).

## Cách đọc mỗi mục (theo đúng thứ tự)
1. **Đoán trước:** chỉ nhìn w + pos, tự nêu trong đầu 1–3 nghĩa / cách dùng hay gặp nhất trong TOEIC (Part 1–7: công sở, mua bán, du lịch, nhân sự). VD order → đặt hàng, đơn hàng, thứ tự, out of order = hỏng.
2. **So với vi:** vi có thiếu nghĩa TOEIC chính vừa đoán không? Thiếu loại từ rất hay gặp không (vd. track thiếu động từ "theo dõi")? Nghĩa trong vi có sai / lệch không (vd. biography "tiểu thuyết tiểu sử")?
3. **Từng câu ví dụ (ex, mỗi lt, mỗi ng):**
   - câu dùng đúng loại từ p không (special trong "lunch special" là danh từ, không phải tính từ);
   - từ có nằm trong TỪ GHÉP làm đổi nghĩa không (seat belt, battery life, swimming pool, air conditioner, press release) → không minh hoạ được nghĩa ghi trong vi là lỗi;
   - nghĩa của từ trong câu có nằm trong vi của chỗ đó không (push vi "đẩy" mà "Push the button" = bấm nút → lỗi);
   - exVi dịch đúng, đủ ý, không đổi nghĩa (số, phủ định, chủ thể), tiếng Việt tự nhiên;
   - câu tiếng Anh tự nhiên, đúng ngữ pháp.
4. **Cờ nghi** (nếu có) — phải kết luận từng cờ:
   - dich:<chỗ> câu dịch không chứa nghĩa nào trong vi; ~1/4 là lỗi thật.
   - loai:<chỗ> máy đọc loại từ thấy từ trong câu khác loại p (máy hay nhầm, tự xét).
   - ngvi:<i> nghĩa phụ ng[i] chưa có trong vi chính → nếu là nghĩa TOEIC quan trọng thì vi chính thiếu.
   - ngan từ hay gặp mà vi ngắn → xét kỹ bước 1–2.

Chỉ báo LỖI THẬT (sai rõ, thiếu rõ). Không báo văn phong, cách dịch khác mà vẫn đúng, dấu câu nhỏ. Không chắc thì chac "khong".

## Ghi kết quả
Ghi bằng Bash (heredoc) vào tệp kết quả được giao, JSON:
{"lo":<số lô>,"da_doc":<số mục>,"co_nghi_da_xet":<số mục có cờ đã xét>,"loi":[
 {"w":"...","kieu":"sai-loai|sai-nghia|dich-sai|cau-loi|thieu-nghia|thieu-loai","cho":"ex" | "lt:<p>" | "ng:<i>" | "vi" | "pos","ghi":"lý do ngắn","sua":{...},"chac":"co|khong"}
]}
- sua chỉ ghi trường cần đổi ở đúng chỗ (vd. cho "lt:noun" → {"ex","exVi"}). Câu mới: ngữ cảnh công sở / TOEIC, 8–16 từ, tự nhiên; exVi có dấu, tự nhiên.
- thieu-nghia: cho "vi", sua {"vi": vi mới đầy đủ (giữ nghĩa cũ đúng, nghĩa TOEIC đặt trước)}.
- thieu-loai: cho "vi", thêm "them":{"p","vi","ex","exVi"}.
- sai nhãn loại từ của cả mục: cho "pos", sua {"pos": nhãn đúng}.
Kiểm tệp là JSON hợp lệ (python3). Không sửa tệp nào khác. Trả lời 1 dòng: "lô N: đọc X mục, Y lỗi".
