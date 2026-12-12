# Lời giao: rà từ vựng có đích (bước 3, 12/12/2026)
Đọc HẾT tệp được giao (ra-1.json hoặc ra-2.json, mỗi dòng 1 từ: w, pos, ipa, vi, tv nghĩa TOEIC nếu khác, ex, exVi, lt = nghĩa + ví dụ theo từng loại từ). Không sửa tệp.
Người học: người Việt luyện TOEIC. Luật nội dung: docs/hoc-toeic/nghia/KHUON.md.

Tìm lỗi:
1. vi sai, hoặc THIẾU nghĩa hay gặp trong TOEIC (vd. capital = vốn, quarter = quý, slip = phiếu, charge = phí / tính tiền, term = điều khoản / nhiệm kỳ, figure = số liệu, branch = chi nhánh, statement = bản sao kê). Từ có ≥ 2 loại: vi phải có nghĩa của mọi loại.
2. pos thiếu loại từ phổ biến trong TOEIC, hoặc thừa loại hiếm.
3. IPA sai từ; từ đổi trọng âm theo loại từ (record, present, graduate…) phải ghi cả hai: "/…/ (n), /…/ (v)".
4. ex sai ngữ pháp / không tự nhiên / dùng từ sai loại; exVi dịch sai, lủng củng.
5. lt: câu không dùng đúng loại từ ghi ở p; vi của p sai; thứ tự lt khác thứ tự pos; lt thiếu loại có trong pos.
6. Chính tả.
Không tính: cách dịch khác mà đúng; thiếu ipa.

Trả về JSON trong khối ```json (để máy áp), mỗi lỗi 1 mục theo định dạng ap2.cjs:
{"w":"từ","muc":"NẶNG|NHẸ","loi":"mô tả ngắn", ...các trường sửa: "vi":"…","pos":"…","ipa":"…","ex":"…","exVi":"…","lt":[…đủ mảng mới…] }
- Đổi pos thành ≥ 2 loại thì PHẢI kèm lt đủ mọi loại theo đúng thứ tự pos, mỗi mục {p,vi,ex,exVi}; câu 6–14 chữ, có chính từ đó, tình huống công sở / đời thường.
- Sửa ex thì sửa cả exVi cho khớp.
- Chỉ ghi trường cần đổi. Không có lỗi thì không ghi.
Cuối: số từ đọc, số từ lỗi (NẶNG / NHẸ).
