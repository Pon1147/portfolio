---
name: job-hunt
description: Bộ công cụ tìm việc cho repo portfolio này - chấm và viết lại CV (ATS), tối ưu từ khoá theo JD, định lượng thành tựu, LinkedIn, cover letter, luyện phỏng vấn, theo dõi ứng tuyển. Dùng khi user nhắc tới CV, JD, ứng tuyển, offer việc mới, LinkedIn, cover letter, phỏng vấn, hoặc gõ /job-hunt.
---

# job-hunt

Gọi: `/job-hunt <việc> [JD | link | vị trí]`. Không nêu việc thì hỏi một câu để chọn.

| Việc | Nội dung |
|---|---|
| `review` | Chấm CV và viết lại |
| `keywords` | Từ khoá theo vị trí/JD, Master CV và CV may đo |
| `bullets` | Định lượng thành tựu |
| `linkedin` | Headline, About, skills, ý tưởng bài đăng |
| `cover` | Cover letter theo JD |
| `interview` | Câu hỏi và câu trả lời STAR |
| `track` | Bảng theo dõi, cú pháp tìm việc, mẫu tin nhắn |

## Nguồn dữ liệu

- `src/pages/cv.astro`: nội dung CV tiếng Anh (bản đang dùng để tạo PDF).
- `src/data/profile.ts`: nội dung trang portfolio. Số liệu ở hai file phải khớp nhau.
- `npm run cv`: tạo `public/cv.pdf` (công khai) và `Le_Pham_Dang_Khoa_CV_EN.pdf` (có số điện thoại, để ứng tuyển). Script yêu cầu một số từ khoá phải còn trong PDF, xem `scripts/make-cv.mjs`.

Đọc các file này trước, không bắt user dán lại CV.

## Luật chung

1. **Không bịa số liệu, kỹ năng hay kinh nghiệm.** Con số chưa kiểm chứng được thì viết `[CẦN XÁC NHẬN: ...]` và hỏi user. Không để dấu này lọt vào CV/PDF.
2. **Đối chiếu trước khi khẳng định.** Mốc thời gian, số commit, số test kiểm bằng git của repo dự án nếu có trên máy. Thấy lệch thì báo user.
3. **Repo này công khai.** Mọi đầu ra cá nhân (CV may đo, cover letter, ghi chú phỏng vấn, bảng theo dõi, tin nhắn) ghi vào `career/` (đã gitignore). Không commit số điện thoại, địa chỉ, ngày sinh, mức lương.
4. **Chỉ sửa `cv.astro` / `profile.ts` khi user đã duyệt nội dung.** Sửa xong chạy `npm run cv`, `npm run build`, `npm run verify:dist`.
5. **Không tự gửi gì ra ngoài** (ứng tuyển, DM, đăng bài). Soạn sẵn để user tự gửi.
6. Trả lời user bằng tiếng Việt. Nội dung gửi nhà tuyển dụng theo ngôn ngữ của JD.

## review

Đóng vai senior recruiter khó tính, đã đọc rất nhiều CV tech.

- Điểm ATS trên 10, nêu lý do. Kiểm tra thật bằng `pdftotext` trên PDF, không đoán.
- 3–5 red flag khiến bị loại ngay vòng đầu.
- Phần, câu chữ, định dạng đang yếu hoặc lỗi thời.
- Từ khoá và thành tựu còn thiếu cho vị trí mục tiêu.
- Đúng một câu: nhà tuyển dụng đang nhìn ứng viên này thế nào.

Sau đó viết lại: thời gian ngược, động từ mạnh, có số, ATS đọc được, bỏ "Mục tiêu nghề nghiệp" (trừ cấp quản lý senior).

## keywords

Cần 3–5 chức danh mục tiêu; công ty/ngành tuỳ chọn.

- Tìm tin tuyển dụng gần đây (LinkedIn, TopCV, VietnamWorks, ITviec) và lọc 20–30 hard/soft skill xuất hiện nhiều nhất. Ghi nguồn và ngày. Không truy cập được thì nói rõ danh sách là suy đoán.
- Bảng: từ khoá, đã có, còn thiếu.
- 4–6 bullet mỗi kinh nghiệm, lồng từ khoá thiếu một cách tự nhiên, chỉ với việc user đã làm thật.
- Gợi ý 2–3 thành tựu nên bổ sung nếu đã làm qua (hỏi, đừng tự thêm).
- Xuất `career/master-cv.md` và `career/cv-<cong-ty>.md` cho một JD cụ thể.

## bullets

Mỗi bullet: động từ mạnh + việc đã làm + con số (%, tiền, giờ, quy mô) + tác động (ai hưởng lợi, quan trọng thế nào). Tối đa 2 dòng. Trình bày dạng trước/sau. Số giả định theo luật 1.

## linkedin

- Headline tối đa 220 ký tự: vị trí + giá trị cốt lõi + từ khoá chuyên môn.
- About 3–5 dòng: mở đầu gây chú ý, một câu chuyện ngắn về kết quả, kết bằng lời kêu gọi rõ ràng.
- 5–7 skill nên ghim.
- 3–5 ý tưởng bài đăng kèm tiêu đề.
- Một câu định vị bản thân: tự tin, cụ thể, ưu tiên kết quả.

## cover

Cần JD hoặc link. Tối đa 300–400 chữ.

- Mở đầu có chi tiết riêng về công ty hoặc tin tuyển dụng.
- 2–3 đoạn chứng minh "đã làm được việc này" bằng số thật.
- Vì sao là công ty này (hợp văn hoá, dựa trên thông tin đã tìm).
- Kết bằng đề nghị phỏng vấn.
- Giọng chuyên nghiệp, ấm áp, tự tin, không có vẻ đang cần việc gấp.

## interview

Cần vị trí/công ty và JD.

- 12 câu hỏi tình huống và kỹ thuật khả năng cao.
- Mỗi câu: trả lời mẫu theo STAR từ kinh nghiệm thật, một câu hoặc chỉ số dễ nhớ, một câu hỏi ngược.
- Điểm yếu trong hồ sơ mà người phỏng vấn có thể xoáy vào và cách xử lý trung thực.

## track

- `career/tracker.csv` với cột: `Công ty,Vị trí,Link,Ngày ứng tuyển,Trạng thái,Hành động tiếp theo,Ghi chú`. File đã có thì chỉ thêm/cập nhật dòng.
- 10 cú pháp tìm việc trên LinkedIn/Google.
- 1 mẫu DM cho nhà tuyển dụng, 1 mẫu follow-up sau 7–10 ngày.
- Lộ trình hằng ngày để có 5–10 lượt ứng tuyển chất lượng mà không tốn nhiều thời gian.
