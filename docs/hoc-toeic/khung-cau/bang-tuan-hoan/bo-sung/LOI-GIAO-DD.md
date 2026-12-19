# Lời giao: đánh dấu danh từ đếm được / không đếm được (TOEIC)

Mục tiêu: với MỖI dòng của tệp vào, ghi một dòng ra cho biết danh từ đó đếm được hay không, theo cách dùng phổ biến trong tiếng Anh công sở / TOEIC (Mỹ).

Tệp vào (TSV, 4 cột): từ · nghĩa Việt · câu ví dụ · gợi ý máy ("U?" = thư viện lemminflect nghĩ số nhiều trùng chính nó; CHỈ là gợi ý, hay sai).

Tệp ra (TSV, 3 cột, đúng thứ tự, đủ số dòng như tệp vào):
từ <TAB> nhãn <TAB> ghi chú

Nhãn (chỉ 1 trong 4):
- C  = đếm được (a / an được, có số nhiều thường gặp). Ghi chú để TRỐNG, trừ khi số nhiều đặc biệt (vd. criteria, analyses) thì ghi "số nhiều: criteria".
- U  = không đếm được (không a / an, không -s, đi với much / little). Ghi chú: một cụm ngắn tiếng Việt chỉ cách đếm nếu có, vd. "a piece of furniture".
- CU = cả hai, NGHĨA KHÁC NHAU hoặc cả hai đều rất hay gặp. Ghi chú bắt buộc dạng: "C: … (ví dụ ngắn) / U: … (ví dụ ngắn)".
- P  = chỉ dùng số nhiều hoặc đã là số nhiều (vd. goods, headquarters, minutes = biên bản). Ghi chú: động từ số ít hay nhiều, vd. "goods + are".

Luật:
1. Theo NGHĨA ở cột 2 là chính. Nếu nghĩa đó đếm được thì C dù nghĩa khác không đếm được (khi đó cân nhắc CU nếu nghĩa kia cũng hay gặp trong TOEIC).
2. Từ chỉ tên hoạt động -ing (shopping, advertising), chất liệu (steel, wool), khái niệm trừu tượng (patience, expertise) thường là U.
3. Những từ hay bẫy TOEIC BẮT BUỘC đúng: information, advice, equipment, furniture, luggage/baggage, feedback, research, news, merchandise, machinery, staff (nhóm), personnel (P), software, knowledge, access, permission, evidence, homework, traffic, work (U: công việc) / job (C).
4. Không chắc giữa C và CU thì chọn cái phổ biến hơn trong văn bản công sở; KHÔNG bịa nghĩa mới.
5. Ghi chú tiếng Việt có dấu, ngắn (≤ 80 ký tự).

Mẫu (đã duyệt):
information	U	không -s: some information, a piece of information
equipment	U	a piece of equipment
experience	CU	C: một trải nghiệm (a great experience) / U: kinh nghiệm (work experience)
room	CU	C: căn phòng (a meeting room) / U: chỗ trống (no room for)
goods	P	goods + are
criterion	C	số nhiều: criteria
desk	C	
staff	U	nhóm nhân viên: the staff are / staff members

Kiểm trước khi xong (chạy):
python3 -c "import sys;a=open(sys.argv[1]).read().splitlines();b=open(sys.argv[2]).read().splitlines();assert len(a)==len(b),(len(a),len(b));bad=[i for i,(x,y) in enumerate(zip(a,b)) if x.split('\t')[0]!=y.split('\t')[0] or y.split('\t')[1] not in('C','U','CU','P') or (y.split('\t')[1]=='CU' and 'C:' not in y)];print('OK' if not bad else bad[:20])" VAO RA

Chỉ được ghi tệp ra đã chỉ định. Không sửa tệp khác, không commit.
