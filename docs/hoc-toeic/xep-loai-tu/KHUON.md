# Khuôn câu "Xếp loại từ" · giai đoạn 1 (11/12/2026)

Mục tiêu: người học thuộc 39 dạng vị trí loại từ (`dang.json`, lấy từ ô "Xem thêm về …" trong Sổ luyện). Mỗi dạng có 6 câu ngắn. Người học xếp lại các chữ bị xáo:
- nấc ý 4: thấy khuôn loại từ (ô có nhãn), chữ KHÔNG tô màu;
- nấc ý 3: chữ tô màu theo loại từ, KHÔNG thấy khuôn.
Xếp thành chuỗi nào thì máy so với câu gốc + `alt`. Thiếu `alt` = chấm sai oan người học. Đây là lỗi nặng nhất.

## Định dạng (một tệp JSON: { "<id dạng>": [6 câu] })
```
{"t":[["The","hd"],["manager","danh"],["signed","dong"],["the","hd"],["contract","danh"]],
 "e":".", "tg":[1], "vi":"Người quản lý đã ký hợp đồng.", "alt":[]}
```
- `t`: các chữ theo thứ tự đúng. Mỗi chữ: [chữ, mã loại từ] hoặc [chữ, mã, 1] nếu là tên riêng / chữ luôn viết hoa (Ms., Park, Friday, I).
- Mã loại từ: `danh` danh từ · `dong` động từ (cả be, have, trợ động từ do) · `kk` động từ khiếm khuyết (can, will, must, should, may, would, could) · `tu` tiểu từ của cụm động từ (up trong set up) · `tinh` tính từ (cả V-ing / V3 làm tính từ đứng trước danh từ) · `trang` trạng từ (cả not) · `gioi` giới từ (cả "to" đứng trước danh từ) · `lien` liên từ · `dai` đại từ · `hd` từ hạn định (a, an, the, this, my, each, some, every…) · `so` số đếm / số thứ tự · `than` thán từ.
- "to" đứng trước động từ nguyên mẫu: mã `dong` (tính chung với động từ), không dùng `gioi`.
- `e`: dấu cuối câu: "." hoặc "?" hoặc "!". KHÔNG để dấu cuối trong chữ cuối.
- Dấu phẩy giữa câu dính vào chữ đứng trước nó ("Unfortunately," "rained,").
- `tg`: vị trí (số thứ tự, đếm từ 0) của chữ minh hoạ đúng dạng đang luyện.
- `vi`: dịch tự nhiên, có dấu.
- `alt`: MỌI thứ tự KHÁC cũng đúng ngữ pháp VÀ tự nhiên, cùng nghĩa (hoặc gần nghĩa), viết thường, các chữ cách nhau 1 dấu cách, không có dấu cuối câu. Không có thì để [].

## Luật soạn
1. 4–9 chữ mỗi câu (đếm theo `t`). Từ A2–B1, ngữ cảnh công sở / TOEIC (họp, đơn hàng, khách sạn, giao hàng, nhân sự…).
2. Chữ trong câu phải minh hoạ ĐÚNG dạng: vd `adjective:2` = make / keep / find + tân ngữ + tính từ → "The new chairs keep customers comfortable."
3. 6 câu của một dạng phải khác nhau về từ và khuôn (không chỉ thay 1 danh từ).
4. Tránh câu mà người học có thể xếp ra một thứ tự khác vẫn đúng mà khó liệt kê hết (nhiều trạng từ, nhiều cụm giới từ). Mỗi câu tối đa 1 trạng từ, tối đa 1 cụm giới từ chỉ thời gian / nơi chốn, TRỪ dạng trạng từ (cần trạng từ) và dạng giới từ.
5. Trạng từ đứng được nhiều chỗ (carefully, quickly, recently, usually…): ghi đủ trong `alt` (vd "ms. park reviewed the budget carefully").
6. Cụm giới từ chỉ thời gian / nơi chốn có thể ra đầu câu thì cần dấu phẩy → coi là KHÁC câu, không ghi vào `alt` (dấu phẩy không di chuyển được).
7. Không ghi vào `alt` thứ tự đúng ngữ pháp mà vô lý về nghĩa (The contract signed the manager). Câu hỏi đảo ngữ: tránh, trừ khi dạng cần.
8. Hai chữ giống hệt nhau (the … the) không sao: máy so chuỗi chữ.
9. Dạng khó xếp (exclamation:0 thán từ, phrase:0 cả cụm như một từ): vẫn 6 câu ngắn bình thường có chứa thán từ / cụm đó; `phrase:0` thì mỗi chữ của cụm vẫn tách riêng với mã của nó (in=gioi, charge=danh, of=gioi).
10. Không chép câu ví dụ trong `dang.json` hay `mau.json`. Không dùng tên công ty / người thật nổi tiếng.

## Mẫu đã duyệt: `mau.json` (5 câu).

## Luật thêm sau soát lô đầu (11/12/2026)
11. both / either / neither trong cặp both…and = `lien`; đứng trước danh từ (both offices) = `hd`. "because" trong "because of" = `gioi`, đứng một mình nối vế = `lien`.
12. "to" trong "subject to change", "look forward to" (sau là danh từ / V-ing) = `gioi`.
13. "I", chữ viết tắt luôn hoa (CEO) phải có cờ 1.
14. Trạng từ / cụm chỉ thời gian ngắn ra đầu câu không cần dấu phẩy (tomorrow, this year) thì ghi vào `alt`.
15. Hai vế ngang nhau (both A and B, A while B, A or B) đổi chỗ vẫn cùng nghĩa → ghi `alt`.
16. Không lặp câu gần giống ở dạng khác (every employee / each employee).
Máy chấm theo THỨ TỰ LOẠI TỪ: đổi chỗ hai chữ cùng loại vẫn tính đúng, nên `alt` chỉ cần cho thứ tự có chuỗi loại từ khác.
