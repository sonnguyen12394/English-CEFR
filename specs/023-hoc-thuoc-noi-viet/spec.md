# Feature Specification: Học thuộc TOEIC Nói – Viết

**Feature Branch**: `claude/next-learning-session-fb1x79`

**Created**: 2026-11-29

**Status**: Draft (chờ người sáng lập duyệt kế hoạch)

**Input**: Người sáng lập (29/11/2026): "Đáng ra thiết kế toeic theo cấu trúc này [TOEIC Speaking & Writing] mới phải để tôi có thể luyện nói và gõ như bạn đã tạo lúc trước" → "ý tôi là phần game gõ chữ tính giờ theo các bài đã tạo ấy, tôi muốn tạo bài theo cấu trúc đề toeic". Chọn: thêm mục mới, giữ bài cũ · mỗi bài = đề + bài mẫu để học thuộc + tự làm đề tương tự có giờ · đợt đầu mỗi dạng 2 bài, duyệt rồi làm tiếp.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Học thuộc bài mẫu theo dạng câu đề Nói – Viết (Priority: P1)

Người học mở 📖 Học thuộc → Đổi bài → chọn mục tiêu "🎤 TOEIC Nói – Viết" → chọn dạng (vd. "Tả ảnh · Speaking Q3–4") → mở bài: thấy đề (ảnh / đoạn đọc / câu hỏi / email) và bài mẫu tốt; học như bài Học thuộc hiện nay (nghe, 💡 Hiểu, ✍️ Dùng được, ⚡ Đua giờ nói / gõ lại bài mẫu).

**Why this priority**: Đây là việc người sáng lập hỏi: luyện nói và gõ bằng trò đua giờ, nhưng nội dung đúng dạng đề Nói – Viết.

**Independent Test**: Mở một bài mỗi dạng, chạy ⚡ Đua giờ nói / gõ hết bài mẫu, không lỗi trang.

**Acceptance Scenarios**:
1. **Given** ô Đổi bài, **When** chọn "🎤 TOEIC Nói – Viết", **Then** thấy các dạng theo thứ tự đề thật (Nói: đọc to, tả ảnh, trả lời câu hỏi, trả lời theo thông tin, nêu ý kiến; Viết: câu tả ảnh, trả lời email, bài luận), mỗi dạng ghi số bài.
2. **Given** bài dạng "Đọc to", **When** đua giờ, **Then** chữ để nói chính là đoạn đọc của đề.
3. **Given** bài dạng "Tả ảnh", **When** mở bài, **Then** thấy ảnh vẽ phía trên bài mẫu.
4. 193 bài cũ (🎯 TOEIC, 💬 Giao tiếp) vẫn mở và đếm như trước.

### User Story 2 - Tự làm đề tương tự có đồng hồ thi (Priority: P1)

Sau khi học bài mẫu, người học bấm "🎤 Tự làm đề như thi": thấy một đề khác cùng dạng (không có bài mẫu), đồng hồ chuẩn bị rồi đồng hồ nói (hoặc đồng hồ viết) đúng giờ đề thật; nói vào micro hoặc gõ; hết giờ thì máy đo và hiện bài mẫu của đề đó để so.

**Why this priority**: Học thuộc bài mẫu chưa đủ; phải tự tạo câu trả lời trong giờ thi.

**Independent Test**: Làm 1 đề mỗi dạng; đồng hồ đúng bảng giờ; hết giờ ra kết quả đo + bài mẫu.

**Acceptance Scenarios**:
1. **Given** dạng "Nêu ý kiến", **When** bấm tự làm, **Then** chuẩn bị 45 giây rồi nói 60 giây, tự dừng khi hết giờ.
2. **Given** dạng "Viết câu tả ảnh", **When** làm, **Then** có ảnh + 2 từ bắt buộc; câu thiếu 1 trong 2 từ thì máy báo.
3. **Given** máy không chép được lời nói, **When** làm dạng Nói, **Then** có ô gõ thay (như bài Nói hiện có của app), ghi rõ không chấm phát âm.
4. **Given** xong một đề, **When** bấm 📋, **Then** chép được đề + bài làm + thang chấm sang AI của người học.

### User Story 3 - Khuôn duyệt được trước khi soạn nhiều (Priority: P2)

Đợt đầu mỗi dạng 2 bài; người sáng lập thử trên iPhone rồi mới soạn thêm.

**Acceptance Scenarios**:
1. Đợt đầu có đủ 8 dạng, mỗi dạng 2 bài, mỗi bài 1 đề tự làm.

### Edge Cases

- Đề "Trả lời theo thông tin" có bảng (lịch trình): bảng hiện gọn ở khổ 320 px, không tràn ngang.
- Bài luận ~300 từ: đua giờ gõ dài; khung chữ kéo to được (v224) phải dùng được.
- Người học thoát giữa chừng đề có giờ: không lưu điểm, không lỗi.
- Từ số / giờ / tiền trong đề đọc to: chấm nhận nhiều cách nói như bài cũ.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Ô Đổi bài có mục tiêu thứ ba "🎤 TOEIC Nói – Viết"; chọn mục tiêu này thì cấp dưới là DẠNG câu (8 dạng), không phải chủ đề.
- **FR-002**: 8 dạng theo đề thật: Nói Q1–2 đọc to · Q3–4 tả ảnh · Q5–7 trả lời câu hỏi · Q8–10 trả lời theo thông tin cho sẵn · Q11 nêu ý kiến; Viết Q1–5 viết câu tả ảnh với 2 từ · Q6–7 trả lời email · Q8 bài luận ý kiến.
- **FR-003**: Mỗi bài có đề + bài mẫu; bài mẫu dùng đủ các phần học của bài Học thuộc hiện nay (nghe, hiểu, dùng được, đua giờ nói / gõ, dịch).
- **FR-004**: Mỗi bài có một đề tự làm cùng dạng, chạy đồng hồ đúng giờ đề thật (bảng ở Assumptions); hết giờ tự dừng.
- **FR-005**: Máy đo gián tiếp sau khi tự làm: số từ / thời lượng nói, có đủ ý chính (từ khoá), có 2 từ bắt buộc (câu tả ảnh), có từ nối, đọc to đúng chữ (tỉ lệ từ đúng); ghi rõ "máy đo gián tiếp, chưa phải điểm thật".
- **FR-006**: Nút 📋 chép đề + bài làm + thang chấm TOEIC Nói / Viết (tiếng Việt) để dán sang AI của người học; không gọi AI của app.
- **FR-007**: Ảnh của đề vẽ bằng hình đơn giản như tranh Part 1 của app; không dùng ảnh chụp.
- **FR-008**: Không đổi luật đo (📘 Học / 🔁 Nhớ / Thi chuyển cấp); tiến độ lưu chung chỗ tiến độ Học thuộc hiện có.
- **FR-009**: Nội dung tự soạn, không chép đề ETS; ghi "AI soạn, chưa giáo viên kiểm".
- **FR-010**: Đợt đầu 16 bài (8 dạng × 2), qua máy kiểm khuôn và thợ Opus soát trước khi lên web.

### Key Entities

- **Bài Nói – Viết**: dạng, đề (chữ / ảnh / bảng / email), bài mẫu (các câu để học thuộc), đề tự làm (cùng dạng, có bài mẫu riêng để so), từ khoá ý chính, 2 từ bắt buộc (câu tả ảnh).
- **Lần tự làm**: bài, thời điểm, số từ / thời lượng, kết quả đo; lưu tối đa vài lần gần nhất.

## Success Criteria *(mandatory)*

- **SC-001**: 100% bài đợt đầu mở được và chạy hết ⚡ Đua giờ trên khổ iPhone SE, 0 lỗi trang, 0 tràn ngang.
- **SC-002**: Đồng hồ 8 dạng đúng bảng giờ đề thật (sai ≤ 1 giây).
- **SC-003**: Soát Opus ≥ 5 bài: lỗi nặng ≤ 1 / 10 bài.
- **SC-004**: 193 bài cũ không đổi (đếm trước / sau bằng nhau).
- **SC-005**: Người sáng lập thử trên iPhone ≥ 1 bài Nói + 1 bài Viết, nói "đúng ý" trước khi soạn thêm (chưa đo được, cần iPhone).

## Assumptions

- Cấu trúc đề theo bản ETS 2018 (hiểu biết của Claude, chưa tra lại bản mới nhất).
- Giờ: đọc to chuẩn bị 45 / nói 45 giây · tả ảnh 45 / 30 · trả lời câu hỏi 3 / 15–15–30 · theo thông tin đọc 45, chuẩn bị 3 / 15–15–30 · ý kiến 45 / 60 · câu tả ảnh 8 phút cho 5 câu · email 10 phút · bài luận 30 phút.
- Dùng lại máy chép lời, đồng hồ, khung chữ kéo to, bảng cấp từ, tô màu từ trên cấp đã có ở trang Học thuộc và phần Nói / Viết IELTS.
- Giọng đọc bài mẫu: giọng máy trình duyệt như bài Giao tiếp (máy soạn chưa có giọng tự nhiên).
- Chưa có người học thật dùng; đây là bản thử khuôn.

## Bổ sung v227 (30/11/2026): đề trọn 19 câu

Người sáng lập sau v226: "cái này chưa đúng ý lắm. Ví dụ bạn đưa cho tôi cấu trúc 1 đề bao nhiêu dạng bao nhiêu câu thì tôi cần bạn làm ra bài mẫu luôn cho nguyên 1 đề". Chọn: trang đề trọn 19 câu, đợt đầu 2 đề, có làm cả đề liền mạch như thi.

- **FR-V1**: mục 🎤 trong ô Đổi bài chọn theo ĐỀ (Đề 1, Đề 2), không theo dạng; mỗi đề liệt kê câu theo đúng thứ tự đề thật: 🗣 Nói Q1–2 đọc to · Q3–4 tả ảnh · Q5–7 trả lời câu hỏi · Q8–10 theo thông tin · Q11 ý kiến; ✍️ Viết Q1–5 câu tả ảnh · Q6–7 email · Q8 luận.
- **FR-V2**: trang đề: mỗi câu có đề + bài mẫu (gập) + 🔊 + "📖 Học thuộc câu này" (mở bài để ⚡ đua giờ như cũ).
- **FR-V3**: ▶ Làm cả đề như thi: Nói 11 câu tự chạy giờ chuẩn bị / nói từng câu, rồi Viết 8 câu chung 60 phút; hoặc chỉ phần Nói / chỉ phần Viết; chọn "Đề vừa học" (nói / viết lại bài mẫu, đo % chữ đúng) hoặc "Đề tương tự" (đề khác cùng dạng, đo số từ / ý / từ bắt buộc). Kết quả mỗi phần + 📋 chép lời nhắc chấm cả phần (thang từng câu, ước 0–200) sang AI của người học.
- **FR-V4**: Đề 1 ghép từ 11 bài đã có; Đề 2 dùng 5 bài còn lại + 6 bài mới (2003, 2004 đọc to; 2013, 2014 tả ảnh; 2063, 2064 email). Mỗi bài chỉ thuộc 1 đề.
- Không đổi luật đo; không gọi AI của app.
