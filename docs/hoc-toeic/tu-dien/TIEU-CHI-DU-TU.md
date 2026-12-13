# Bộ tiêu chí: đủ từ vựng cho TOEIC 990 (13/12/2026)

Cơ sở: NGSL 1.2 (2.800 từ) + TSL 1.2 (1.200 từ) phủ 98,5% chữ trong đề TOEIC (Browne & Culligan, newgeneralservicelist.com); 98% phủ chữ là ngưỡng đọc hiểu tốt (Laufer & Ravenhorst-Kalovski 2010). Đo bằng `node do-phu.cjs <so-luyen/v2>`.

| Mã | Tiêu chí | Cách đo | Ngưỡng | Bắt buộc? |
|---|---|---|---|---|
| D1 | Phủ TSL 1.2 (trừ 10 từ sách luyện thi) | họ từ có trong kho hoặc danh sách từ cơ bản | ≥ 98% | Có |
| D2 | Phủ NGSL 1.2 (trừ từ bỏ có lý do) | như trên | ≥ 95% | Có |
| D3 | Khuôn mục từ | kiem-them.cjs | 0 lỗi | Có |
| D4 | Đúng nội dung | Opus soát ≥ 10% mỗi đợt | sai ≤ 1/10 | Có |
| D5 | Ghi nguồn TSL / NGSL (CC BY-SA 4.0) trên trang | có / không | Có | Có |

| Lần đo | D1 | D2 | D3 | D4 | D5 |
|---|---|---|---|---|---|
| 13/12/2026 trước (do-phu.cjs) | 68,2% (844/1237) | 89,5% (2300/2570) | – | – | Không |
| 13/12/2026 sau (+665 từ, nhóm b=8) | 100% (1237/1237) | 100% (2570/2570) | 0 lỗi (665 mục) | Đạt: đợt 1 2/22, đợt 2 0/30, đợt 3 0/20, đợt 4 0/22 | Có (cuối màn Từ điển) |

Ghi chú: D1, D2 tính trên danh sách đã trừ 10 từ sách luyện thi (TSL) và 239 từ chủ đề tránh (NGSL); từ bỏ ở `them-chon.json`. Phủ ≠ biết: còn phải học và nhớ (KPI ở MUC-TIEU-KPI.md).
