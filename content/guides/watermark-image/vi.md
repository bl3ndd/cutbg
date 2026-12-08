---
title: "Cách chèn watermark vào ảnh: hướng dẫn thực tế"
updated: 2026-10-07
---

### Watermark làm được gì và không làm được gì

Watermark (hình mờ) là dòng chữ được in thẳng vào pixel. Nó cho biết ai chụp ảnh, khiến người khác ngại lấy dùng tùy tiện và ghi rõ mục đích của ảnh: "BẢN XEM TRƯỚC", "BẢN NHÁP", hoặc trên bản sao CCCD là "Chỉ dùng để làm hồ sơ thuê nhà, 10/2026".

Nó không ngăn được việc sao chép. Watermark ở góc có thể bị cắt trong vài giây, còn dấu mờ trên nền trơn có thể bị xóa bằng chỉnh sửa, ngày càng hay bằng công cụ tự động. Hãy coi watermark là thứ răn đe và nhãn đánh dấu, không phải biện pháp bảo vệ. Càng khó xóa thì càng che nhiều ảnh — đó là sự đánh đổi bạn chọn.

### Chữ ở góc hay hoa văn lặp lại

- **Một watermark duy nhất** đặt ở một trong chín vị trí: các góc, giữa các cạnh hoặc chính giữa. Góc dưới bên phải là chỗ ký tên kinh điển — kín đáo, nhưng cũng dễ cắt nhất.
- **Ở giữa** thì khó xóa mà không làm hỏng ảnh, nhưng lại đè lên chủ thể.
- **Lặp khắp ảnh** rải chữ chéo trên toàn bộ ảnh. Đây là lựa chọn đúng cho ảnh duyệt gửi khách, ảnh sản phẩm gửi trước khi thanh toán và bản sao giấy tờ: không còn vùng sạch nào để cắt.

### Thiết lập hiệu quả

- **Chữ.** Ngắn gọn: tên, @tài khoản, website hoặc "© 2026 Tên". Tối đa 60 ký tự.
- **Kích thước** tính theo phần trăm cạnh ngắn của ảnh (2–16%), nên cùng một thiết lập trông cân đối trên ảnh 1000 px lẫn 6000 px. Khoảng 4–6% hợp với chữ ký ở góc, 8–12% cho dấu ở giữa. Ở chế độ lặp, kích thước nhỏ hơn cho hoa văn dày hơn.
- **Độ mờ** từ 10 đến 100%. 30–50% đủ thấy mà không làm hỏng ảnh; với hoa văn lặp, 15–25% vẫn giữ ảnh dễ xem; với ảnh duyệt và giấy tờ thì tăng cao hơn.
- **Màu.** Trắng hợp với hầu hết ảnh; chữ tối tốt hơn với cảnh rất sáng như tuyết hay sản phẩm trên nền trắng. Chữ có bóng đổ nhẹ giúp màu trắng vẫn đọc được trên vùng sáng.

### Chèn watermark hàng loạt

Thả nhiều ảnh cùng lúc. Bản xem trước hiển thị ảnh đầu tiên; cùng một thiết lập được áp cho tất cả, và bạn tải về một file ZIP với các file tên `…-watermarked`. Vì kích thước là tương đối và vị trí bám theo mép ảnh, ảnh dọc và ngang lẫn lộn vẫn ra kết quả đồng đều.

Khi xem trước, hãy nghĩ tới ảnh sáng nhất và tối nhất của bạn: dấu trắng rõ nét trên ảnh đêm có thể biến mất trên ảnh bãi biển. Nếu loạt ảnh quá khác nhau, hãy chia làm hai lượt với màu khác nhau.

### Định dạng và chất lượng

Kết quả giữ định dạng của từng file: JPG vẫn là JPG (lưu chất lượng 92%), PNG vẫn là PNG kèm nền trong suốt, WebP vẫn là WebP nếu trình duyệt mã hóa được. File gốc của bạn không bị thay đổi, hãy giữ lại — trên bản mới, watermark là vĩnh viễn.

Giới hạn hiện tại: watermark chỉ là chữ, dùng phông hệ thống in đậm; chưa hỗ trợ logo dạng ảnh. Ảnh lớn hơn khoảng 16,7 megapixel sẽ được thu nhỏ về kích thước đó trước, đây là giới hạn canvas của Safari trên iPhone.

### Thứ tự các bước nên làm

1. [Đổi kích thước](/resize-image) về cỡ cuối cùng trước. Thu nhỏ ảnh sau khi chèn watermark sẽ làm chữ mảnh bị nhòe.
2. Che thông tin riêng tư — khuôn mặt, biển số xe, địa chỉ — bằng [Làm mờ pixel](/pixelate-image).
3. Chèn watermark tại đây.
4. Nếu có giới hạn tải lên, [nén ảnh](/compress-image) ở bước cuối.

Khi chèn watermark, ảnh cũng được lưu lại mà không có dữ liệu EXIF, kể cả vị trí GPS. Để kiểm tra file trước khi đăng, hãy dùng [trình xem EXIF](/exif-viewer). Mọi thứ chạy trong trình duyệt; ảnh không bao giờ được tải lên.
