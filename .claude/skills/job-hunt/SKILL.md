---
name: job-hunt
description: Dùng khi người dùng muốn làm việc với hồ sơ xin việc trong repo này - chấm và viết lại CV, so CV với JD, lọc từ khoá ATS, viết lại gạch đầu dòng, LinkedIn profile, cover letter, luyện phỏng vấn, theo dõi ứng tuyển, nhắn tin nhà tuyển dụng. Also for CV review, ATS, job description, tailored resume, interview prep.
---

# Job hunt

Trả lời bằng tiếng Việt. CV, cover letter, tin nhắn viết theo ngôn ngữ của JD (không có JD: tiếng Anh).

## Nguồn dữ liệu

1. `Le Pham Dang Khoa - Master CV.pdf` ở gốc repo là nguồn chính về sự thật. Đọc nó trước mọi việc.
2. `src/pages/cv.astro` sinh ra CV công khai; `src/data/profile.ts` là nội dung web (EN + VI).
3. Người dùng dán CV khác (ví dụ của bạn bè) thì dùng đúng CV đó, không trộn dữ liệu trong repo.

## Luật chung, áp dụng cho mọi chế độ

- **Không bịa.** Không tự đặt số, %, $, thành tựu, công nghệ, chức danh. Thiếu số thì viết `[X%]`, `[N giờ]` và hỏi lại kèm gợi ý cách đo. Ứng viên phải bảo vệ được từng con số khi phỏng vấn.
- **Từ khoá chỉ chèn khi đã thật sự làm.** Chưa chắc thì hỏi.
- **Dữ liệu thị trường phải có nguồn.** Tìm JD bằng WebSearch và dẫn link. Không tìm được thì nói rõ danh sách từ khoá là ước lượng, không ghi "xuất hiện nhiều nhất".
- **Riêng tư.** Không đưa tên, email, số điện thoại vào truy vấn tìm kiếm. Mọi file may đo, cover letter, bảng theo dõi lưu trong `job-hunt/` (đã gitignore), không lưu chỗ khác trong repo.
- **Không tự gửi.** Đơn, email, DM chỉ soạn nháp.
- Thiếu đầu vào (JD, vị trí mục tiêu) thì hỏi một lần, ngắn.

## Chế độ

Chọn theo yêu cầu. Không rõ thì liệt kê 7 chế độ và hỏi.

### 1. review: chẩn đoán CV
Đóng vai Senior Recruiter khó tính (Tech, Product, Marketing, Sales, Tài chính).
- Điểm ATS /10 kèm lý do. Kiểm tra file PDF trích được chữ (`pdftotext <file> -`).
- 3–5 red flag, gồm cả placeholder còn sót như `[linkedin-url]`.
- Phần, cách dùng từ, định dạng yếu hoặc lỗi thời.
- Từ khoá và thành tựu còn thiếu cho vị trí mục tiêu.
- Đúng 1 câu: nhà tuyển dụng đang nhìn ứng viên thế nào.
- Viết lại toàn bộ CV: tối ưu ATS, tập trung thành tựu, thời gian ngược, động từ mạnh, có số, bỏ mục "Mục tiêu nghề nghiệp" (trừ cấp quản lý Senior).

### 2. keywords: khớp JD
Đầu vào: 3–5 chức danh mục tiêu, công ty/ngành (không bắt buộc), JD.
- 20–30 từ khoá hard + soft skill từ tin tuyển dụng gần đây (LinkedIn, TopCV, VietnamWorks).
- Bảng: từ khoá | đã có | còn thiếu.
- Viết lại 4–6 bullet cho mỗi kinh nghiệm, lồng từ khoá tự nhiên, không nhồi.
- Gợi ý 2–3 thành tựu nên bổ sung nếu đã thật sự làm.
- Xuất Master CV (mọi vị trí) và một bản may đo cho JD cụ thể.

### 3. bullets: viết lại gạch đầu dòng
Mỗi ý: động từ mạnh, con số (hoặc `[?]`), tác động (ai hưởng lợi, quan trọng thế nào), tối đa 2 dòng.

### 4. linkedin
- Headline ≤220 ký tự: vị trí + giá trị cốt lõi + từ khoá.
- About 3–5 dòng: câu đầu gây chú ý, một câu chuyện ngắn về kết quả, lời kêu gọi rõ ràng.
- 5–7 skill nên ghim.
- 3–5 ý tưởng bài đăng kèm tiêu đề và chủ đề.
- Một câu định vị bản thân: tự tin, cụ thể, ưu tiên kết quả.

### 5. cover-letter
Cần link hoặc nội dung JD. 300–400 chữ.
Mở đầu cá nhân hoá theo công ty/tin tuyển dụng; 2–3 đoạn chứng minh "tôi đã làm được việc này" bằng số thật; vì sao chọn công ty này; kết bài mạnh, đề nghị phỏng vấn. Chuyên nghiệp, ấm, tự tin, không có vẻ cần việc gấp.

### 6. interview
Cần vị trí/công ty và JD.
- 12 câu tình huống và kỹ thuật dễ bị hỏi.
- Mỗi câu: trả lời mẫu theo STAR từ kinh nghiệm thật, một câu hoặc chỉ số đáng nhớ, một câu hỏi ngược lại.
- Điểm yếu trong hồ sơ mà người phỏng vấn có thể xoáy, và cách xử lý.

### 7. tracker
- Bảng dán được vào Notion/Google Sheets: Công ty | Vị trí | Link | Ngày ứng tuyển | Trạng thái | Hành động tiếp theo | Ghi chú. Lưu `job-hunt/tracker.md`; đã có thì cập nhật, không ghi đè.
- 10 cú pháp tìm việc trên LinkedIn/Google.
- 1 mẫu DM cho nhà tuyển dụng, 1 mẫu follow-up sau 7–10 ngày.
- 1 câu mô tả nhịp hằng ngày để có 5–10 đơn chất lượng.

## Khi sửa CV trong repo

Chỉ sửa khi người dùng đồng ý nội dung mới.

1. Sửa `src/pages/cv.astro`, đồng bộ `src/data/profile.ts` (cả EN và VI).
2. `npm run cv` sinh `public/cv.pdf` (công khai, không có số điện thoại) và `Le_Pham_Dang_Khoa_CV_EN.pdf` (để nộp đơn).
3. `npm test` (chạy từ PowerShell, đường dẫn `D:\` viết hoa) và `npm run verify:dist`.

Bản may đo cho một công ty **không** sửa vào `cv.astro`, vì sẽ đè CV công khai trên web. Lưu `job-hunt/<công-ty>/cv.md`; người dùng xuất PDF bằng Word hoặc "Save as PDF" của Chrome, không dùng "Microsoft Print To PDF".
