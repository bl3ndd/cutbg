---
title: "Nén ảnh xuống 5 MB: khi nào cần và làm thế nào"
updated: 2026-10-07
---

### Phần lớn ảnh điện thoại đã vừa sẵn

Trước hết hãy xem file bạn đang có. Một ảnh điện thoại 12 megapixel thông thường ở dạng JPG thường nặng 2–5 MB, nên có thể đã dưới 5 MB — khi đó trang này trả lại nguyên vẹn thay vì nén lại vô ích.

Giới hạn 5 MB bắt đầu có ý nghĩa với:

- **Ảnh từ máy ảnh**: JPG 24–45 MP từ máy mirrorless hay DSLR thường nặng 8–20 MB
- **Chế độ độ phân giải cao trên điện thoại**: ảnh 48, 50 hoặc 200 MP có thể nặng 10–30 MB
- **File PNG lớn**: ảnh chụp màn hình 4K, file xuất từ phần mềm thiết kế, poster hoặc bản đồ đã scan
- **Ảnh đã chỉnh sửa** được lưu ở chất lượng tối đa từ phần mềm chỉnh ảnh

### 5 MB chứa được gì

5 MB khá rộng rãi. Một ảnh JPG chất lượng cao (khoảng 85–90%) chứa được chừng **12–20 megapixel** của một bức ảnh thông thường — và đó cũng gần bằng giới hạn mà trình duyệt xử lý được. Vì vậy nén ảnh xuống 5 MB thường chỉ là giảm chất lượng một chút, chứ không làm ảnh nhỏ đi.

Có một giới hạn kỹ thuật trên mọi thiết bị: ảnh lớn hơn khoảng **16,7 megapixel** sẽ được thu nhỏ cho vừa canvas của trình duyệt trước khi nén. Ảnh 24 MP (6.000 × 4.000) ra khoảng 5.000 × 3.350; ảnh 4:3 khoảng 4.700 × 3.500. Như vậy vẫn dư sức để in cả trang hoặc xem trên màn hình 4K.

### Giới hạn 5 MB thường gặp ở đâu

Đây là giới hạn phổ biến cho mỗi file trong biểu mẫu tải lên và khi nộp portfolio hay bài dự thi, là mức trần thường thấy với file đính kèm trong ứng dụng chat và cộng đồng, và là cỡ tiện lợi cho email: nhiều dịch vụ cho phép tổng cộng 20–25 MB mỗi thư, nên với ảnh 5 MB bạn gửi được khoảng bốn tấm mà không cần link tải. Đây là xu hướng chung — hãy luôn kiểm tra giới hạn chính xác mà trang web ghi.

### Trang này nén ảnh xuống 5 MB thế nào

- Mục tiêu là **5.000.000 byte**, tức 5 MB tính theo đơn vị thập phân. File vừa cả với trang tính 1 MB đúng bằng 1.000.000 byte, và càng dư với trang tính 1.048.576 byte. Bảng kết quả dùng đơn vị 1.024 byte, nên file như vậy hiện khoảng **4,77 MB** — điều đó là bình thường.
- Công cụ thử chất lượng từ 92% xuống 40% và giữ mức cao nhất còn vừa. Chiều rộng và chiều cao chỉ giảm khi 40% vẫn chưa đủ — ở mức 5 MB gần như không bao giờ xảy ra.
- Thả cả thư mục ảnh từ máy ảnh; mỗi ảnh được nén riêng và bạn tải về một file ZIP.

### PNG lớn: trường hợp duy nhất cần lưu ý

PNG là định dạng không mất dữ liệu, nên chỉnh chất lượng không làm nó nhỏ đi. Kết quả phụ thuộc vào nền trong suốt:

- **Không trong suốt** (ảnh chụp màn hình, bản scan, phần lớn file xuất): file được lưu thành JPG, thường giảm từ vài chục MB xuống còn vài MB. Với ảnh chụp màn hình có chữ nhỏ, hãy xem lại kết quả — JPG có thể để lại viền nhòe mờ quanh chữ. Nếu điều đó quan trọng và trang chấp nhận WebP, hãy thử [PNG sang WebP](/convert-image).
- **Có trong suốt** (logo, ảnh tách nền, sticker): vẫn là PNG và chỉ giảm kích thước cho đến khi vừa. [PNG sang WebP](/convert-image) giữ nền trong suốt với dung lượng nhỏ hơn nhiều.

### "Chuyển ảnh thành 5 MB" — tức là làm to hơn?

Có người tìm "ảnh 5 MB" vì biểu mẫu yêu cầu dung lượng tối thiểu hoặc file độ phân giải cao. Nén không thể thêm dữ liệu: file dưới 5 MB vẫn giữ nguyên. Nếu thật sự cần file lớn hơn:

- Tăng kích thước pixel bằng [Thay đổi kích thước ảnh](/resize-image) — nhiều pixel hơn cho file nặng hơn, dù không thêm chi tiết.
- Lưu thành PNG bằng [JPG sang PNG](/convert-image); ảnh chụp ở dạng PNG thường nặng gấp vài lần JPG.

Nếu biểu mẫu thật sự cần độ phân giải cao, hãy dùng ảnh gốc từ máy ảnh hoặc điện thoại, đừng dùng bản lưu từ ứng dụng nhắn tin — bản đó thường đã bị nén.

### Các mức gần đó

Với quy định chặt hơn, dùng [3 MB](/compress-image), [2 MB](/compress-image-to-2mb) hoặc [1 MB](/compress-image-to-1mb). Nếu cần gửi nhiều ảnh cùng lúc, hãy xem thêm [Ảnh sang PDF](/image-to-pdf) để gộp chúng vào một tài liệu. Không có gì được tải lên vào bất kỳ lúc nào — mọi thao tác nén đều diễn ra trong trình duyệt.
