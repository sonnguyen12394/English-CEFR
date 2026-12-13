# Khuôn đồng nghĩa TOEIC (`dn`) và họ từ (`ht`) (13/12/2026)

Người sáng lập: "Làm hết đi" (sau khi Claude chỉ ra từ điển thiếu: đồng nghĩa để nhận ra câu diễn đạt lại ở Part 3, 4, 7; họ từ cho Part 5).
Khung "biết một từ": Nation, *Learning Vocabulary in Another Language* (2013): hình thức, nghĩa, cách dùng. TOEIC L&R chỉ cần hiểu.
Ghi vào tuvung.json của Sổ luyện (không commit tuvung). Đầu ra thợ commit ở thư mục này.

## `dn` — đồng nghĩa TOEIC (1.500 từ nội dung hay gặp nhất, `vao-dn-N.json`)
Mỗi từ: `{"s":[…], "g":"…", "d":"…", "vi":"…"}` hoặc `null`.
1. `s`: 2–3 từ / cụm thay được từ đang học theo NGHĨA CHÍNH (nghĩa đầu của `vi`), cùng loại từ, hay gặp trong TOEIC. Được dùng từ khái quát hơn mà đáp án TOEIC hay dùng (laptop → computer, device). Không từ hiếm, văn chương, lóng.
2. `g`: câu "bài nói / bài đọc" 8–16 chữ, bối cảnh TOEIC, có từ đang học (được chia).
3. `d`: câu "đáp án" diễn đạt lại `g`: KHÔNG chứa từ đang học (kể cả dạng chia), dùng một mục trong `s` hoặc cách nói khác cùng nghĩa; `g` đúng thì `d` đúng. Như đáp án Part 3, 4, 7.
4. `vi`: dịch `g` sang tiếng Việt tự nhiên (một câu).
5. `null` khi không có từ thay tự nhiên (tên riêng, chữ số, vật rất cụ thể không có tên khác) — ít dùng.
6. (thêm sau lô dn 3–4) CẤM tự ghép cụm diễn giải không ai nói ("mailing cover" cho envelope, "tongue" cho language). Mỗi mục `s` phải là từ / cụm người bản ngữ thật sự dùng thay trong câu đó. Không có thì dùng từ khái quát có thật (pharmacy → drugstore) hoặc `null`.
8. (thêm sau soát dn 1–4: trượt 15% và 25%) Bắt buộc 3 phép thử cho mỗi mục: (a) THAY từng mục `s` vào chỗ từ gốc trong `g`, đọc lại cả câu (cả to / of, mạo từ, loại từ) — gượng thì bỏ; (b) đối chiếu từng chi tiết ai / cái gì / khi nào / số liệu giữa `g` và `d` — không thêm, bớt, đổi; (c) `d` chỉ thay từ đang học, giữ nguyên các chữ khác nếu thay vào thành gượng.
7. Từ nhiều nghĩa: chọn nghĩa TOEIC hay gặp nhất (minutes = biên bản họp → record, notes); ghi rõ nghĩa đã chọn ở `vi` của câu.

## `ht` — họ từ (mọi từ nội dung, `vao-ht-N.json`)
Mỗi từ: mảng `[[từ, loại, nghĩa], …]` 0–5 mục, hoặc `[]`.
1. Chỉ từ CÙNG GỐC có thật, hay gặp (require → requirement, required; KHÔNG request).
2. Không ghi dạng chia (requires, required khi là động từ quá khứ); tính từ đuôi -ed / -ing dùng như tính từ thật thì được (required, interesting).
3. Ưu tiên dạng Part 5 hay hỏi: danh từ / động từ / tính từ / trạng từ tương ứng, người làm (-er / -ee / -ant / -ist), dạng phủ định (un-, in-, dis-).
4. `loại`: noun, verb, adjective, adverb. `nghĩa`: tiếng Việt ≤ 6 chữ.
5. Không ghi lại chính từ đang học.
6. (thêm sau lô ht 1–2: 50% mảng rỗng, thiếu nhiều) Từ phái sinh thì ghi cả TỪ GỐC và anh em: employee → employ, employer, employment; schedule → reschedule; copy → copier, photocopy; review → reviewer; team → teammate, teamwork; charge → rechargeable. Mảng rỗng CHỈ khi thật sự không có: thứ, tháng, số, từ chức năng (up, also, just), cụm nhiều chữ, danh từ đơn lẻ không có dạng khác hay gặp (coffee, hotel).
7. (thêm sau lô ht 11) Không ghi số nhiều thường (dishes); chỉ ghi số nhiều có nghĩa riêng TOEIC hay dùng (minutes = biên bản, terms = điều khoản, grounds = khuôn viên). Không ghi từ chỉ giống chữ mà khác gốc / khác họ trong cách dùng (memo ≠ memory, quality ≠ qualify).

## Mẫu đã duyệt: `mau.json`. Kiểm: `node kiem.cjs <tệp ra…>`.

### Thêm sau soát dn 5–8 (trượt 30% và 42,5%: lỗi ở mục `s` thứ 2–3)
9. Với MỖI mục `s` (không chỉ mục dùng trong `d`): viết ra câu `g` đã thay (ghi nháp), đọc to. Gượng, sai kết hợp (boost prices, made its conclusion), sai giới từ (come first the …), hẹp hơn (concert cho performance), mạnh hơn (scorching cho hot), khác chức (chairperson cho president), văn chương (victor) → bỏ. Thà còn 2 mục chắc chắn còn hơn 3 mục có 1 mục gượng; chỉ còn 1 mục tự nhiên thì được giữ 1.
10. Null chỉ cho đồ vật / món ăn cụ thể không có từ thay hay khái quát tự nhiên (salad, kettle, ladder). Người, chỗ, thời gian, giấy tờ, đồ vật Part 1 có từ khái quát (waiter → server, basement → lower level, plate → dish, autumn → fall) KHÔNG để null.

## Kết quả (13/12/2026)
- dn: Sonnet medium trượt cả 4 đợt (15–42%), Sonnet high trượt tiếp (12,5–27,5%) → chuyển Opus rà từng mục (luật thợ: trượt ≥ 2 đợt liền thì đổi). Sau Opus: phiên chính đọc 56 mục ngẫu nhiên, 3 lỗi nhẹ. **Lần sau soạn dn: giao Opus ngay.**
- ht: soát 18% sai (giống chữ khác họ) → `lech-ht.cjs` tìm cặp lệch (1.014 → 168) + Sonnet high sửa. Gắn: `node ap-dn-ht.cjs <tuvung.json>` → dn 1.360, ht 3.500 / 5.117.
