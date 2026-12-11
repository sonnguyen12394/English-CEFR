# Khuôn giai đoạn 2: gắn loại từ + gom cụm cho câu Part 5 trong đề (11/12/2026)

Câu Part 5 đã điền đáp án, máy tách sẵn chữ (`t`, tách theo dấu cách, dấu câu dính chữ, không có dấu cuối). Người học làm 2 bài trên cùng câu:
1. chọn loại từ cho TỪNG chữ (8 nút: Danh · Động · Tính · Trạng · Giới · Liên · Đại · Hạn định);
2. chọn vai trò cho TỪNG cụm (5 nút: Cụm danh · Cụm động · Cụm giới · Cụm tính/trạng · Từ nối).
Nhãn sai = dạy sai. Câu đề (nhất là Đề 9–16 của ETS) KHÔNG đưa vào repo.

## Định dạng ra: { "<đề>:<số câu>": { "p": [mã cho từng chữ], "c": [[đầu, cuối, nhãn cụm], ...] } }
- `p` dài đúng bằng `t`. Mã: danh · dong · kk (can, will, must, should, may, might, would, could) · tu (tiểu từ cụm động từ) · tinh · trang (cả not, never) · gioi · lien · dai · hd · so · than. Máy gộp kk, tu → Động; so → Hạn định khi hiện nút.
- `c`: cụm PHẲNG, liền nhau, phủ HẾT các chữ từ 0 tới cuối, không chồng nhau; `đầu`, `cuối` là vị trí chữ (tính cả hai đầu). Nhãn: cd (Cụm danh) · cdg (Cụm động) · cg (Cụm giới) · ct (Cụm tính/trạng) · nt (Từ nối).

## Luật loại từ
1. Danh từ đứng trước danh từ làm định ngữ (sales team, train schedule, training program) = danh.
2. -ing / V3 đứng trước danh từ: chỉ loại / mục đích (publishing team, meeting room, training session, parking lot) = danh; tả tính chất (growing demand, revised schedule, exciting news) = tinh.
3. Sở hữu cách (Lee's, year's, company's) = danh. my / your / its / their / our / his / her (trước danh từ) = hd. Đại từ đứng một mình (it, they, everyone, someone, each other, theirs) = dai.
4. a / an / the / this / that / these / those / each / every / all / some / any / no / several / many / much / few / both (trước danh từ) / such = hd. Số đếm, số thứ tự (first, 15, 2024) = so. last / next (last year, next month) = tinh.
5. who / whom / whose / which / that (đại từ quan hệ) = dai. that nối mệnh đề sau động từ (said that…) = lien. how / when / where / why / whether, if = lien khi mở một vế câu; how trong "how well / how many" = trang.
6. to + động từ nguyên mẫu = dong. to + danh từ / V-ing = gioi. Giới từ dạng -ing (including, following, regarding, concerning, beginning, starting khi đứng trước mốc thời gian / danh từ như giới từ) = gioi.
7. be / have / do (trợ động từ và động từ chính) = dong. not / never / also / only / even / already / still = trang.
8. Tên riêng, chức danh (Ms., Mr., Dr., Monday, Tokyo, ABC Corp.) = danh. so / as / than: theo vai trò thật (than + danh từ = gioi, than + vế câu = lien; as … as: as đầu = trang, as sau = gioi / lien).

## Luật cụm (phẳng)
9. cd: cụm có lõi là danh từ / đại từ / số, gồm cả hd, tính từ, trạng từ bổ nghĩa tính từ đứng trước (the very first draft). Sở hữu cách gộp với danh từ sau nó ([Ms. Lee's report]).
10. cdg: trợ động từ / kk / be / have + trạng từ chen giữa + động từ chính + tiểu từ ([were deeply impressed]; "will take effect": effect là danh từ tân ngữ → [will take] cdg + [effect] cd). Động từ + to + động từ gộp một cụm ([wishes to enroll]). be + tính từ: [is] cdg + [available] ct.
11. cg: giới từ + cụm danh ngay sau nó ([of the new catalog], [by Friday]). Giới từ đứng trước V-ing hay một vế câu thì cg chỉ gồm giới từ ([by] + [how well] …; [before] + [signing] cdg + [the form] cd).
12. ct: tính từ / trạng từ đứng riêng, không nằm trong cd / cdg (sau be / seem / become; trạng từ đầu câu; trạng từ cuối câu sau tân ngữ).
13. nt: liên từ, đại từ quan hệ, từ hỏi mở vế câu, kèm trạng từ đi liền với nó ([how well], [so that]). Cặp both / either / neither … and / or / nor: tách riêng [both] nt … [and] nt, không gộp vào cụm sau.
14. Dấu phẩy không ảnh hưởng cụm.

## Mẫu đã duyệt: `mau-gd2.json` (3 câu Đề 17, chỉ để trong scratchpad, không commit).

## Luật chốt sau lô thử (Đề 9 + 17, 11/12/2026)
15. Liên từ nhiều chữ (so that, as long as, as soon as, by the time, rather than, even though, as well as nối vế, in order that, now that): MỌI chữ = lien, cả khối là một cụm nt.
16. Giới từ nhiều chữ (according to, because of, as part of, along with, in addition to, due to, prior to, instead of, in front of): MỌI chữ = gioi, gộp với cụm danh sau nó thành một cg.
17. "at least / more than / less than / up to / over" đứng trước số: = hd, nằm trong cd cùng số và danh từ ([at least two years] cd; [for] cg chỉ khi có giới từ đứng trước: [for more than twenty years] = cg).
18. "There" trong There is / There are = dai, cụm cd riêng. "Please" = trang, cụm ct riêng (không gộp vào cdg).
19. both / all / each / neither đứng một mình hoặc sau chủ ngữ (were both qualified, all of the…) = dai, cụm cd riêng.
20. "what" mở vế câu = dai (nt); what + danh từ (what repairs) = hd, nằm trong cd.
21. "to + động từ" chỉ mục đích (to reduce costs) = cdg riêng; động từ + to + động từ (wishes to enroll, intended to absorb, would help stimulate) = một cdg.
22. downtown, set (a set amount), same, ongoing, remaining trước danh từ = tinh.
23. Lỗi tách chữ của đề (vd "Thelast"): máy tách sửa trước, không gắn nhãn chữ dính.
24. Luật 16 áp cho MỌI cụm giới từ cố định (as a result of, in spite of, on behalf of, in charge of, with regard to, in response to, as part of…): mọi chữ, kể cả mạo từ / danh từ nằm giữa, = gioi.
25. little / a little / a few / few / most / much / many / several + danh từ = hd. Tính từ chỉ lượng thường (numerous, various) = tinh.
26. about / around / nearly / almost / approximately / roughly đứng trước số = hd (như luật 17).
27. Sở hữu cách có cụm of đi trước (The City of X's rules): cả khối là MỘT cd, không tách cg.
28. "The + so sánh hơn …, the + so sánh hơn …": the, so sánh hơn = trang; khối đầu = nt, khối sau = ct.
29. "please" ở BẤT KỲ chỗ nào trong câu = trang, cụm ct riêng.
30. Giới từ + đại từ quan hệ (after which, in which): [giới từ] cg + [which] nt.
31. "so" nối hai vế (nên / để) = lien, cụm nt; "so" trước tính từ / trạng từ (so good) = trang.
Lô thử Đề 9 + 17: Opus soát 60/60 câu, lần 1 KHÔNG ĐẠT (sai 14/917 chữ, đều ở luật 15–18 chốt sau khi gắn); đã áp hết sửa.
