---
title: Cách tách file PDF thành từng trang hoặc theo khoảng
updated: 2026-10-07
---

### Hai cách tách file PDF

Khi bạn thả file PDF vào ô phía trên, công cụ hiển thị số trang và cho chọn hai chế độ:

- **Tách từng trang** — mỗi trang thành một file PDF một trang. Bạn nhận tất cả trong một file ZIP, đặt tên theo file gốc: `baocao-page-1.pdf`, `baocao-page-2.pdf`, v.v.
- **Trích xuất trang** — bạn nhập những trang cần lấy, và chúng được sao chép vào **một file PDF mới duy nhất**.

Mọi thứ diễn ra trong trình duyệt. File được đọc trên thiết bị của bạn và không bao giờ bị tải lên — điều quan trọng khi PDF là hợp đồng, sao kê ngân hàng hay kết quả khám bệnh.

### Cách nhập khoảng trang

Ô nhập nhận số trang và khoảng trang, cách nhau bằng dấu phẩy. Dấu cách không ảnh hưởng.

| Bạn nhập | Kết quả |
|---|---|
| `3` | Chỉ trang 3 |
| `1-5` | Trang 1 đến 5 |
| `1-3,7` | Trang 1, 2, 3 và 7 |
| `2,4,6,8` | Chỉ bốn trang đó |
| `10-12, 15-20` | Hai đoạn gộp trong một file |

Vài quy tắc giúp bạn không phải làm lại:

- Trang được đếm từ **1**, giống ô số trang trong trình đọc PDF — không theo số in ở chân trang tài liệu, vốn có thể bắt đầu muộn hơn (bìa, mục lục).
- Các trang luôn ra **theo thứ tự gốc**. Nhập `5,1` sẽ được trang 1 rồi trang 5. Nhập trùng một trang không tạo bản sao.
- Số lớn hơn trang cuối sẽ báo lỗi rõ ràng kèm khoảng hợp lệ, thay vì tạo file hỏng.

### Chế độ nào cho việc gì

- **Chỉ gửi phần cần thiết.** Cắt trang `4-6` từ hợp đồng 40 trang và đính kèm file nhỏ thay cho cả tài liệu.
- **Biểu mẫu yêu cầu mỗi giấy tờ một file.** Hồ sơ trực tuyến thường bắt tải riêng CCCD, bằng cấp và giấy xác nhận. Nếu bạn đã scan tất cả vào một PDF, chọn *Tách từng trang* rồi lấy file cần thiết trong ZIP.
- **In một phần tài liệu.** Khoảng trang trích ra là một file bạn gửi thẳng cho tiệm photo hay đồng nghiệp mà không cần dặn "chỉ in trang 12 đến 18".
- **Gửi email không vượt dung lượng.** Tách thành hai khoảng (`1-50` và `51-100`) rồi gửi riêng. Nếu các trang là bản scan nặng, có khi chỉ cần [nén PDF](/compress-pdf) là đủ.

### File sau khi tách giữ lại những gì

Các trang được sao chép nguyên trạng: chữ vẫn bôi đen được, ảnh giữ nguyên độ phân giải, khổ giấy và hướng trang không đổi. Liên kết sang trang khác, dấu trang (bookmark) và trường biểu mẫu phụ thuộc vào phần còn lại của tài liệu có thể mất, vì các trang mà chúng trỏ tới không còn trong file.

### PDF có mật khẩu

Nếu PDF bị mã hóa, công cụ báo ngay thay vì tạo ra trang trắng. Hãy mở file bằng trình đọc PDF với mật khẩu, chọn **In → Lưu dưới dạng PDF** (hoặc "Microsoft Print to PDF" trên Windows) để tạo bản sao không khóa, rồi tách bản sao đó.

### Trên điện thoại

Công cụ chạy được trên trình duyệt điện thoại. Trên iPhone, file ZIP các trang lẻ nằm trong ứng dụng Tệp (Tải về) — chạm vào để giải nén. Trên Android, file vào thư mục Download và hầu hết trình quản lý file mở ZIP trực tiếp. Nếu chỉ cần một hai trang, *Trích xuất trang* tiện hơn trên điện thoại vì bạn nhận một file PDF thay vì ZIP.

### Công cụ PDF khác

- Ghép lại các trang hoặc gộp nhiều file: [Ghép PDF](/merge-pdf).
- Xóa vài trang thừa và giữ phần còn lại trong một file: [Xóa trang PDF](/delete-pdf-pages).
- Xoay thẳng bản scan bị nghiêng trước khi tách: [Xoay PDF](/rotate-pdf).
- Cần các trang dưới dạng ảnh? [PDF sang JPG](/pdf-to-jpg).
