# Lời giao: soạn phần còn thiếu cho từ nền Pre-A1 → A2+ (theo khuôn từ điển Sổ luyện TOEIC)

Mỗi dòng tệp vào (JSONL) là một từ: w, pos, ipa (phiên âm Anh), vi, ex, col ({ok: cụm đúng, bad: [cụm sai]}).
Ghi tệp ra JSONL, mỗi dòng đúng thứ tự, một đối tượng:
{"w": …, "us": "/…/", "ht": [[từ, loại, nghĩa Việt], …], "m": [[mẫu, câu Anh, câu Việt], …], "b": [bẫy, …]}

1. us: phiên âm Mỹ (General American) theo kiểu của từ điển (vd. /ˈskɛdʒʊl/, /wɝk/, /læst/, /ˈwɔtɚ/, /kɑr/). Có /r/ sau nguyên âm, ɑ thay ɒ, oʊ thay əʊ, æ ở bath/dance (/bæθ/, /dæns/). Cụm nhiều từ: ghép phiên âm từng từ.
2. ht: họ từ THẬT, hay gặp (0–3 từ), khác loại từ với w: teach → [["teacher","noun","giáo viên"]]; happy → [["happiness","noun","niềm vui"],["happily","adverb","một cách vui vẻ"],["unhappy","adjective","không vui"]]. Không có họ từ phổ biến thì []. KHÔNG bịa từ (không "tabler"). Loại: noun / verb / adjective / adverb.
3. m: 1–2 mẫu dùng, mỗi mẫu = [cách ghép có chứa w, câu Anh ngắn ≤ 12 từ ngữ cảnh đời thường / công sở, câu Việt tự nhiên]. Mẫu ghi theo khuôn: "be busy + V-ing", "deliver + N (+ to + nơi)", "a cup of + N", "go + by + bus". Nếu col.ok có thì mẫu đầu dựa vào nó. Câu phải đúng ngữ pháp, dùng w đúng loại từ ở cột pos.
4. b: 0–2 bẫy tiếng Việt có dấu, ngắn (≤ 120 ký tự): lỗi người Việt hay mắc, cụm sai (dựa col.bad: "Không nói catch by bus; nói catch the bus / go by bus"), số nhiều / đếm được, giới từ đi kèm. Không có gì đáng nói thì [].
5. Số đếm, lời chào, từ cảm thán (hello, yes, one…): m 1 mẫu, ht [], b [].
6. KHÔNG sửa vi, ex. KHÔNG bịa nghĩa mới.

Mẫu đã duyệt (khuôn từ điển gốc):
{"w":"busy","us":"/ˈbɪzi/","ht":[["busily","adverb","một cách bận rộn"]],"m":[["be busy + V-ing","She is busy preparing for the audit.","Cô ấy đang bận chuẩn bị cho đợt kiểm toán."],["be busy with + N","The staff are busy with the report.","Nhân viên đang bận với bản báo cáo."]],"b":["Sau busy dùng V-ing (busy working), không dùng to V."]}
{"w":"bus","us":"/bʌs/","ht":[],"m":[["catch / take the bus","I take the bus to work.","Tôi đi xe buýt đi làm."],["go by bus","We went by bus.","Chúng tôi đi bằng xe buýt."]],"b":["Không nói catch by bus / go on bus; nói catch the bus, go by bus (không có the)."]}
{"w":"teach","us":"/titʃ/","ht":[["teacher","noun","giáo viên"],["teaching","noun","việc dạy học"]],"m":[["teach + người + môn","She teaches children English.","Cô ấy dạy tiếng Anh cho trẻ em."],["teach + sb + how to V","He taught me how to use the printer.","Anh ấy chỉ tôi cách dùng máy in."]],"b":["Quá khứ: taught (không teached)."]}

Kiểm khi xong (thay VAO, RA):
python3 -c "import json,sys;a=[json.loads(l) for l in open(sys.argv[1]) if l.strip()];b=[json.loads(l) for l in open(sys.argv[2]) if l.strip()];assert len(a)==len(b),(len(a),len(b));bad=[x['w'] for x,y in zip(a,b) if x['w']!=y.get('w') or not str(y.get('us','')).startswith('/') or not y.get('m') or any(len(r)!=3 for r in y['m']) or any(len(h)!=3 for h in y.get('ht',[]))];print('OK' if not bad else bad[:20])" VAO RA

Tệp tạm chỉ dùng tên có tiền tố được giao. Không sửa tệp khác. Không commit. Không cần graphify (không chạm mã).
