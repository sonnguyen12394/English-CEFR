# Soát lượt 1 từ điển Sổ luyện TOEIC (người học Việt, mục tiêu TOEIC)

Đọc tệp lô được giao (JSON mảng). Mỗi mục: w (từ), pos (loại từ), vi (nghĩa Việt), ex/exVi (ví dụ + dịch, khi chỉ 1 loại từ) hoặc lt (mỗi loại từ một ví dụ: p, vi, ex, exVi), ng (các nghĩa phụ, mỗi nghĩa một ví dụ), can = việc cần soát:
- v = ví dụ (ex hoặc từng mục lt): câu dùng ĐÚNG loại từ p (vd. mục p=verb mà câu dùng 'emerging companies' là tính từ → sai-loai); nghĩa trong câu khớp vi; exVi dịch đúng; câu tiếng Anh tự nhiên, đúng ngữ pháp.
- o = vi có đủ nghĩa chính hay gặp trong TOEIC (vd. quarter thiếu 'quý' là lỗi); và từ không thiếu LOẠI TỪ rất hay gặp trong TOEIC Part 5–7 (vd. track thiếu verb 'theo dõi đơn hàng'). Chỉ báo thiếu loại khi loại đó thật sự hay gặp trong đề, không báo loại hiếm.
- n = mỗi mục ng: ví dụ đúng loại p, khớp nghĩa vi, dịch đúng, câu tự nhiên.
Chỉ soát việc có trong can. Đọc HẾT mọi mục, không lấy mẫu.

Chỉ báo LỖI THẬT (sai rõ hoặc thiếu rõ). Không báo chuyện văn phong, cách dịch khác mà vẫn đúng, dấu câu nhỏ. Không chắc thì ghi chac "khong".

Ghi kết quả bằng Bash (heredoc) vào tệp kết quả được giao, đúng dạng JSON:
{"lo":<số lô>,"da_doc":<số mục đã đọc>,"loi":[
 {"w":"...","kieu":"sai-loai|sai-nghia|dich-sai|cau-loi|thieu-nghia|thieu-loai","cho":"ex" (ví dụ chính khi không có lt) | "lt:<p>" | "ng:<chỉ số từ 0>" | "vi","ghi":"lý do ngắn","sua":{"vi":"...","ex":"...","exVi":"..."},"chac":"co|khong"}
]}
- sua chỉ ghi trường cần đổi của đúng chỗ 'cho' (vd. cho "lt:noun", sua {"ex","exVi"}). Câu mới: ngữ cảnh công sở / TOEIC, 8–16 từ, tự nhiên; exVi tiếng Việt có dấu, tự nhiên.
- thiếu-nghia: cho "vi", sua {"vi": nghĩa đầy đủ mới (giữ nghĩa cũ đúng, thêm nghĩa thiếu, nghĩa TOEIC đặt trước)}.
- thieu-loai: cho "vi", thêm trường "them":{"p":"verb|noun|adjective|adverb|preposition|conjunction","vi":"...","ex":"...","exVi":"..."} (không cần sua).
Dùng python3 hoặc node để kiểm tệp ghi ra là JSON hợp lệ. Không sửa tệp nào khác. Cuối cùng chỉ trả lời 1 dòng: "lô N: đọc X mục, Y lỗi".

## Mục có trường "nghi" (bắt buộc kết luận)
Máy thấy ở các chỗ ghi trong "nghi" (ex, lt:<p>, ng:<i>), câu dịch exVi không chứa nghĩa nào ghi trong vi. Nhiều khi vẫn đúng (dịch thoáng, đồng nghĩa), nhưng hay là lỗi "nghĩa trong câu không khớp vi" (vd. push vi "đẩy" mà câu "Push the button" = bấm nút → vi thiếu nghĩa "nhấn, bấm" hoặc đổi câu). Với MỖI mục có nghi: đọc kỹ, tự hỏi "người học đọc vi rồi đọc câu có thấy khớp không?". Khớp thì bỏ qua; không khớp thì báo lỗi (thường là thieu-nghia cho "vi", hoặc sai-nghia đổi câu). Ghi thêm vào JSON kết quả trường "nghi_da_xet": <số mục có nghi đã xét>.
