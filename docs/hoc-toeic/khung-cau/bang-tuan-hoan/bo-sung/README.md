# Bổ sung từ điển cho 69 bài ngữ pháp (19/12/2026)

Vì sao: đo từ điển Sổ luyện (5.117 từ) theo nhu cầu của 69 bài thì thiếu 3 thứ:
- từ chức năng: thiếu 40 / 78 từ hay gặp nhất (I, the, which…);
- dạng biến đổi: chưa có ô V2 / V3, số nhiều, so sánh;
- thuộc tính: đếm được / không chỉ có ở 36% danh từ.

Từ nền Pre-A1 cũng thiếu 438 / 445 từ.

| Phần | Cách làm | Tệp ra (không commit, ở Sổ luyện) | Soát |
|---|---|---|---|
| 660 từ nền Pre-A1 → A2+ | `nen.py` lấy từ a1.json / a2.json của app | nen.json | nội dung app sẵn có |
| 136 từ chức năng, phủ 48 bài | phiên chính soạn `chuc.tsv` | chuc.json | `soat-lai` đọc hết: 4 / 112 lỗi nặng (3,6%), đã sửa |
| 47 động từ trạng thái | phiên chính soạn `tinh.tsv` | tinh.json | 1 / 47 lỗi nặng, đã sửa |
| Dạng động từ, số nhiều (5.099 từ) | `bien.py`: lemminflect (MIT) + luật chính tả, đối chiếu `content/irr.json` | bien.json | V 1 / 154, N 1 / 38 lỗi nặng, đã sửa |
| So sánh tính từ (1.165) | lần 1 sinh máy: 6% lỗi, KHÔNG ĐẠT → `soan-theo-khuon` ×2 theo `LOI-GIAO-SS.md` | bien.json | phiên chính đọc hết N (5 / 254 sai, đã sửa) và mọi dạng -er |
| Đếm được / không (3.290 danh từ) | `soan-theo-khuon` ×4 theo `LOI-GIAO-DD.md` | bien.json | `soat-lai` 360 mục: CU 3,3%, khác 1,7% lỗi nặng, ĐẠT; đã sửa 31 mục + luật lọc |

## Bộ tiêu chí (đo lại lần sau)
| Mã | Tiêu chí | Cách đo | Ngưỡng | Bắt buộc? |
|---|---|---|---|---|
| BS1 | Bài cần từ chức năng có đủ từ | đếm bài có từ trong chuc.json | ≥ 45 bài | Có (48, đạt) |
| BS2 | Lỗi nặng từ chức năng | soat-lai đọc hết | ≤ 5% | Có (3,6%, đạt) |
| BS3 | Động từ có V2 / V3 | đếm | 100% | Có (đạt) |
| BS4 | Danh từ có nhãn đếm được | đếm | ≥ 95% | Có (100%) |
| BS5 | Lỗi nặng nhãn đếm được | soat-lai ≥ 10% | ≤ 10% | Có (≤ 3,3%) |
| BS6 | Lỗi nặng so sánh tính từ | đọc N + -er | ≤ 5% | Có (~2%) |
| BS7 | Từ nền Pre-A1 có trong thẻ | đếm | ≥ 95% | Có (đạt) |
| BS8 | Từ của bài đúng ô bài dạy | script | ≥ 95% | Có (19/12/2026: 100%, chia xoắn ốc `tu-theo-bai-v4.py`, xem LO-TRINH-NGU-PHAP.md) |

Ý kiến của Claude; chưa người thật kiểm. Câu ví dụ của một số danh từ dùng nghĩa động từ (show, approach, rose = quá khứ rise): lỗi dữ liệu từ điển gốc, chưa sửa.

## Lượt 2 (19/12/2026): từ nền đủ trường như từ điển gốc
So 660 từ nền với từ điển gốc: thiếu phiên âm Mỹ, họ từ, cách dùng (mẫu + câu + bẫy), câu điền, mức. Đã bổ sung:
- Máy: câu điền (`cloze` của app), mức b theo cấp.
- `soan-theo-khuon` ×4 theo `LOI-GIAO-NB.md`: phiên âm Mỹ, họ từ, 1–2 mẫu dùng, bẫy.
- Soát `soat-lai` 104 mục: lỗi nặng 2,5% (ĐẠT); phiên âm Mỹ 0 lỗi. Hai kiểu lỗi lặp lại sửa hàng loạt:
  - mẫu lệch câu: máy dò 101 mục → Sonnet sửa 56 (phiên chính đọc 15, đạt);
  - bẫy bịa: `soat-lai` đọc hết 309 bẫy "không nói…" → xoá 48 (15,5%), sửa 37.
- Lọc máy 41 họ từ cùng loại / sai loại. 20 từ chức năng thêm phiên âm.

| Mã | Tiêu chí | Ngưỡng | Kết quả |
|---|---|---|---|
| BS9 | Từ nền có đủ us, ht, m, bẫy, cz, b | 100% | 660 / 660 |
| BS10 | Lỗi nặng mẫu ngẫu nhiên | ≤ 10% | 2,5% |
| BS11 | Mẫu có cụm xuất hiện trong câu (máy dò) | 0 mục lệch thật | đã sửa 56 / 101 (45 là mẫu cấu trúc, đúng) |

Bài học cho lời giao sau: thêm luật "bẫy chỉ ghi lỗi người Việt thật sự mắc; không có thì []" và "câu phải chứa cụm của mẫu" (Sonnet tự bịa bẫy ~15%).
