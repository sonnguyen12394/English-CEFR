# 🎓 Giao diện bài học thống nhất (Sổ luyện v92, 12/12/2026)

Người sáng lập: "thiết kế lại lúc học giống như của Duolingo cho thống nhất UI UX". Chốt: mọi màn học một lần; giữ "chạm là chấm" (không thêm nút Kiểm tra).
Lấy tinh thần app học ngôn ngữ dạng bài ngắn, KHÔNG chép hình / tiếng / tên.

## Soát trước khi sửa (chụp Chromium 375×667: Học từ, Cụm, Ngữ pháp, Luyện, Loại từ, Xếp loại từ)
1. Thanh trên nặng và mỗi màn một kiểu: dải xanh to (Thoát / Tiếng / Nhạc + dòng 🎯 + bước đề + thanh), chiếm ~1/4 màn.
2. Kết quả chỗ ở khung đáy, chỗ nằm trong thẻ (Luyện Part 5, Xếp loại từ); mỗi màn có nút "‹ …" riêng ở cuối.
3. Nút phẳng, viền mảnh, khó thấy là bấm được; chú chó che câu hỏi / phương án.

## Đã làm (`gan-bai-hoc.cjs`, dấu 🎓BH, gắn sau cùng, chỉ tác động chế độ bài học = có `.fbar`)
- Thanh trên 1 hàng nền sáng: ✕ · thanh tiến độ hôm nay (ẩn khi màn có thanh tiến độ riêng) · 🎯 · 🔥 · 🔊 · 🎵 (nút 44 px). Thanh tiến độ dày 14 px, bo tròn.
- ✕ = quay lại màn trước (bấm hộ nút ‹ cũ, nút ‹ ẩn đi); không có màn trước thì về trang chính như cũ.
- Nền phẳng, bỏ khung thẻ; nhãn màn chữ hoa nhỏ; câu hỏi Loại từ / Xếp loại từ chữ to đậm.
- Nút, phương án, nút loại từ: viền 2 px + gờ đáy 4 px, nhấn thì lún xuống (tắt khi máy bật giảm chuyển động). Đúng / sai đổi màu cả viền lẫn gờ.
- Kết quả luôn ở khung đáy (thêm Luyện Part 5 và tổng kết Xếp loại từ), tiêu đề 22 px đậm, nút TIẾP chữ hoa, chữ nút dùng màu nền để đủ tương phản ở nền tối (sáng 5,1–5,4 : 1; tối 7,6–9,4 : 1).
- Chú chó đứng trên mép khung đáy, ẩn bong bóng chữ khi khung hiện (khung đã có lời).
- Bước đề (Từ · Cụm · Ngữ pháp…) ẩn trong bài học; vẫn thấy ở màn Đề.

## Kiểm
Chạy lại toàn bộ `thu-*.cjs` (sáng + tối): không lỗi JS, không tràn ngang. Sửa 3 bài thử bấm `#bk` (nay ẩn) sang `#fx0`. Ảnh: `chup-man-hoc.cjs <thư mục> <html> <thư mục ảnh>`. Chưa kiểm trên iPhone.

## Tiếng ngay khi chọn (v93, 12/12/2026)
- Người sáng lập: "khi tôi chọn đúng thì tôi muốn có âm thanh chứ không chỉ khi qua câu mới".
- Gốc lỗi: tiếng đúng / sai của mọi nút đáp án (.opt) được gọi trong setTimeout, tức là ngoài lượt chạm. Safari iPhone treo âm thanh đó tới lần chạm sau, nên tiếng chỉ kêu khi bấm Tiếp.
- Sửa (phần 4 của `gan-bai-hoc.cjs`): gọi tiếng ngay trong lượt chạm; mở khoá âm thanh ở mỗi lần chạm (pointerdown / touchend); nếu âm thanh đang tạm dừng thì chờ mở lại rồi mới phát, không xếp hàng tiếng cũ.
- `thu-tieng.cjs`: bản cũ 0 tiếng trong lượt chạm; bản mới có tiếng ngay. Chưa kiểm trên iPhone.
