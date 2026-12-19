# Lời giao: tính từ có so sánh được không + dạng so sánh (tiếng Anh Mỹ, TOEIC)

Tệp vào (TSV 5 cột): từ · nghĩa Việt · câu ví dụ · dạng máy gợi ý "hơn | nhất" · ghi chú máy (vd. "là dạng so sánh của good").
Tệp ra (TSV 4 cột, đủ và đúng thứ tự như tệp vào): từ <TAB> nhãn <TAB> hơn | nhất <TAB> ghi chú

Nhãn (1 trong 3):
- Y = so sánh được. Cột 3 ghi dạng đúng, phổ biến nhất ở Mỹ: 1 âm tiết → -er/-est (bigger | biggest); 2 âm tiết tận cùng -y → -ier (busier | busiest); tính từ dài → more X | most X. Tính từ 2 âm tiết -ow / -er / -le / -et: chọn dạng phổ biến (narrower, cleverer hoặc more clever, simpler, quieter). Bất quy tắc: good better | best; bad worse | worst; far farther | farthest (hoặc further); ill worse | worst; little less | least. KHÔNG dùng dạng hiếm (stabler, abler, loyaller, funner): ghi more X.
- N = không so sánh được theo nghĩa thường dùng: chỉ loại / ngành (financial, mental, chemical), nơi chốn / hướng (northern, indoor, downtown), thứ tự (next, last, second, final, previous), tần suất (daily, annual, monthly), chất liệu (wooden, metal), trạng thái có / không (dead, married, missing, pending, online), tuyệt đối (entire, unique, impossible: ghi N), danh từ dùng như tính từ (key, front, top). Cột 3 để trống.
- S = bản thân đã là dạng so sánh (better, worse, upper, inner, former, latter, elder). senior / junior ghi N. Cột 3 trống, cột 4 ghi "dạng so sánh của X" hoặc "không so sánh".

Ghi chú (cột 4, tiếng Việt có dấu, ≤ 60 ký tự, có thể trống): chỉ ghi khi cần, vd. "dry → drier (dryer = máy sấy)", "further = thêm nữa (nghĩa trừu tượng)".

Mẫu đã duyệt:
big	Y	bigger | biggest	
busy	Y	busier | busiest	
narrow	Y	narrower | narrowest	
beautiful	Y	more beautiful | most beautiful	
stable	Y	more stable | most stable	
loyal	Y	more loyal | most loyal	
good	Y	better | best	
wrong	N		thường không so sánh; nếu cần: more wrong
next	N		
annual	N		
financial	N		
better	S		dạng so sánh của good
former	S		không so sánh

Kiểm khi xong (thay VAO, RA):
python3 -c "import sys;a=open(sys.argv[1]).read().splitlines();b=open(sys.argv[2]).read().splitlines();assert len(a)==len(b),(len(a),len(b));bad=[i for i,(x,y) in enumerate(zip(a,b)) if x.split('\t')[0]!=y.split('\t')[0] or (y.split('\t')+['',''])[1] not in('Y','N','S') or ((y.split('\t')+['',''])[1]=='Y' and '|' not in (y.split('\t')+['','',''])[2])];print('OK' if not bad else bad[:20])" VAO RA

Tệp tạm: CHỈ dùng tên có tiền tố riêng được giao (nhiều thợ chạy cùng thư mục). Chỉ ghi tệp ra + tệp tạm của mình. Không commit.
