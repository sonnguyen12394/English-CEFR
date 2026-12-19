# Địa chỉ từ trên Bảng câu và từ: kết quả (19/12/2026)

Mục tiêu: mỗi từ trong từ điển từ vựng (5.117 từ) có một địa chỉ trên bảng:
- phím (①–⑨, cổng);
- lớp của từng mẫu cách dùng (thường · cổng X · nhà to V / sb to V / Ving / that / V0 · ① nối · ô Thì · ô So sánh · cụm cố định · nhãn rỗng);
- họ từ kèm phím.

Máy xếp: `dia-chi-tu.py`. Đầu ra `dia-chi.json` và phiếu mẫu `.tsv` không commit vì chứa nội dung từ điển.

## Phủ ≠ đúng
Lượt 1 báo "98% có địa chỉ". Con số đó chỉ đếm phủ, không đo đúng. Muốn biết đúng hay sai phải soát.

## Soát (thợ soat-lai, Opus medium; mỗi lượt 511 từ ngẫu nhiên = 10%, seed khác nhau)

| Lượt | Từ có lỗi | Mẫu sai lớp | Kết luận |
|---|---|---|---|
| 1 | 38% | 19% | Không đạt |
| 2 | 15,5% | 7,3% | Không đạt |
| 3 | 10,8% | 5,1% | Không đạt |
| 4 | **7,2%** (37/511) | **3,1%** | **Đạt** (ngưỡng ≤ 10%) |

Phủ cuối: 5.093/5.117 = 99,5% từ có địa chỉ đủ.

## Lỗi còn lại sau lượt 4 (biết, chưa sửa)
- Lớp "cụm cố định":
  - danh từ ghép (seat belt, amusement park) đôi khi còn để "thường";
  - "hold / run + N" đôi khi bị gán cụm cố định.
  - Máy đoán bằng luật thì không làm sạch được; cần danh sách danh từ ghép / thành ngữ hoặc chấm tay.
- Phím: nhãn cho thấy loại từ khác ("experiment with", "on patrol") mà không ghi tag thì máy không thêm phím.
- ① nối: either (hạn định), otherwise (đang ra nhà that), trạng từ đầu câu "Fortunately,".
- Nhà that: "+ N / that", "whether / why / how" sau tính từ.
- Giới từ: "on-site" bị tách ra cổng on; "regarding" của regard; "appear to be" bị gán cổng to.
- Bị động "be + V3" không xếp ô Thì; luật L6 "Ai làm?" lo phần này.

## Lỗi dữ liệu từ điển (họ từ không cùng gốc; sửa ở từ điển, không phải lỗi máy xếp)
counter → counterpart / counterclaim · aware → beware · affection → affect · ever → everyone · stockbroker ↔ stockholder · baggage → bag · sauce → saucer · respectable → respectfully · fitness → fit (phím ⑦, đúng ③) · confidence → confide · principle ↔ principal · movement → movie · debit → debtor / indebted · fixture → fixation · bench → benchmark · webinar → webpage · overdue → undue · incoming → outgoing · pickup → picky · deluxe → luxurious · strip → stripe · portable → port · capable → capacity · ventilate → vent · expedite → expedition · type (thiếu typical) · shook (dạng quá khứ đứng làm từ gốc).
