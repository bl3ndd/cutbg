---
title: Cách xóa nền ảnh — hướng dẫn thực tế
updated: 2026-11-25
---

### Công cụ thực sự làm gì

Công cụ xóa nền chạy một mô hình phân vùng ảnh (IS-Net) ngay trong trình duyệt của bạn. Nó xem xét từng điểm ảnh, ước tính khả năng điểm ảnh đó thuộc về chủ thể chính — một người, một sản phẩm, thú cưng, logo — rồi làm trong suốt mọi phần còn lại. Các điểm ảnh ở viền được làm bán trong suốt, nhờ vậy tóc và đường viền mềm không bị trông như cắt bằng kéo.

Không có gì được gửi lên máy chủ. Thứ duy nhất được tải về là bộ máy xử lý: khoảng 56 MB (mô hình và môi trường chạy), chỉ tải một lần. Trên điện thoại, việc tải chỉ bắt đầu khi bạn chạm vào ô tải ảnh, kéo file vào đó hoặc thử ảnh mẫu. Trên máy tính, việc tải cũng có thể bắt đầu khi bạn rê chuột lên ô tải ảnh hoặc sau vài giây trên trang, để có kết quả đầu tiên nhanh hơn; điều này được bỏ qua nếu trình duyệt bật chế độ tiết kiệm dữ liệu hoặc mạng chậm. Những lần sau trên cùng trình duyệt thường khởi động nhanh hơn nhiều.

### Từng bước

1. Chạm **Chọn một ảnh** hoặc thả file vào. JPG, PNG và WebP được đưa thẳng vào mô hình; HEIC từ iPhone, AVIF và các định dạng khác mà trình duyệt đọc được sẽ tự động chuyển sang PNG trước.
2. Chờ tách nền. Trên laptop chỉ vài giây; trên điện thoại cũ có thể lâu hơn đáng kể. Thanh tiến trình vẫn chạy trong lúc mô hình làm việc.
3. Chọn nền: **trong suốt**, **trắng**, **đen** hoặc bất kỳ màu nào trong bảng chọn màu.
4. Tải về. File luôn là PNG, tên dạng `anhcuaban-nobg.png`.

Mỗi lần xử lý một ảnh: mô hình khá nặng, xử lý lần lượt giúp tab trên điện thoại không bị hết bộ nhớ.

### Ảnh nào cho kết quả sạch nhất

Mô hình làm tốt nhất với một chủ thể rõ ràng, tách biệt khỏi xung quanh. Viền sẽ sạch nhất khi:

- chủ thể nét và nền mờ hơn hoặc đơn giản hơn;
- có sự tương phản về màu hoặc độ sáng giữa chủ thể và nền (áo khoác tối trước bức tường tối là ca khó);
- chủ thể không bị cắt cụt kỳ cục ở mép khung hình.

Kết quả sẽ kém hơn với kính, khói, lông mảnh trên nền rối, vật rất mảnh như nan xe đạp và ảnh nhóm khi không rõ đâu là "chủ thể". Bóng đổ trên sàn thường cũng bị xóa, nên ảnh sản phẩm có thể trông như đang lơ lửng — nếu cần, hãy thêm bóng mờ sau.

### Nền trong suốt, trắng hay màu?

| Bạn cần cho | Chọn | Vì sao |
|---|---|---|
| Logo, sticker, thiết kế | Trong suốt | Đặt lên nền nào cũng được |
| Ảnh sản phẩm trên sàn thương mại, ảnh kiểu ảnh thẻ | Trắng | Nhiều cửa hàng và biểu mẫu yêu cầu nền trơn sáng màu |
| Màu thương hiệu, ảnh bìa hồ sơ | Màu tùy chọn | Khớp chính xác với thiết kế |

Nếu ứng dụng nào đó hiển thị PNG trong suốt của bạn trên nền **đen**, file vẫn ổn: một số ứng dụng nhắn tin và thư viện ảnh điện thoại hiển thị vùng trong suốt thành màu đen. Hãy chọn Trắng nếu ảnh sẽ được xem trong những ứng dụng như vậy.

### Ảnh thẻ nền trắng cho hộ chiếu Việt Nam

Các tờ khai cấp hộ chiếu phổ thông ban hành kèm Thông tư 69/2026/TT-BCA (bản PDF trên bocongan.gov.vn, kiểm tra tháng 11/2026) ghi ảnh cỡ **4cm x 6cm**, phông ảnh **nền trắng**, mặt nhìn thẳng, đầu để trần, rõ mặt, rõ hai tai, không đeo kính, trang phục lịch sự, chụp không quá 06 tháng.

Công cụ này có thể đặt nền trắng phía sau bạn. Nó không làm được những việc còn lại: không đổi tư thế, không làm lộ tai bị tóc che, không xóa kính. Báo CafeF (5/11/2026) đưa tin công an Khánh Hòa cảnh báo về ảnh hộ chiếu chỉnh sửa bằng AI; đó là nguồn báo chí, không phải văn bản quy định, nhưng là lý do để chỉ thay nền chứ không chỉnh khuôn mặt. Chụp trước một bức tường trắng thật vẫn cho viền tóc sạch nhất.

Thứ tự cho ảnh hộ chiếu: xóa nền và chọn **Trắng** ở đây (kết quả là PNG), đổi kích thước bằng [ảnh 4x6](/resize-image-4x6-cm) (PNG vẫn là PNG), rồi chuyển sang JPG bằng [Chuyển đổi ảnh](/convert-image) nếu cổng đòi JPG.

### Ảnh lớn và dung lượng file

Ảnh rất lớn sẽ được thu nhỏ trước khi xử lý: mọi ảnh có cạnh dài trên 4096 px hoặc trên khoảng 16 megapixel. Vì vậy ảnh 48 MP từ điện thoại sẽ trả về nhỏ hơn bản gốc — vẫn dư dả cho web, mạng xã hội và in ở kích thước thông thường.

PNG trong suốt nặng hơn JPG. Nếu bạn đã chọn nền màu trơn và cần file nhẹ để nộp biểu mẫu, hãy chuyển bằng [PNG sang JPG](/convert-image) rồi nén về mức như [200 KB](/compress-image). Logo trong suốt thì nên giữ PNG: JPG không lưu được độ trong suốt và sẽ tô kín phần đó.

### Sau khi tách nền

- Cắt bỏ khoảng trống quanh chủ thể bằng [Cắt ảnh](/crop-image).
- Muốn ảnh đại diện tròn, đưa kết quả qua [Cắt ảnh hình tròn](/circle-crop).
- Đặt kích thước chính xác bằng [Thay đổi kích thước ảnh](/resize-image) hoặc mẫu có sẵn như [Ảnh đại diện](/resize-image).
- Trước khi đăng ảnh của bạn hay nhà bạn, hãy xem file gốc chứa gì bằng [Trình xem EXIF](/exif-viewer). File PNG tải về ở đây được mã hóa lại từ đầu, nên thông tin máy ảnh và GPS của ảnh gốc không đi kèm.

### Khi gặp sự cố

- **"Không tải được bộ máy xử lý."** Quá trình tải 56 MB bị gián đoạn — thường do mạng di động yếu hoặc trình chặn nội dung. Chạm *Thử lại* khi kết nối ổn định.
- **Tab trên điện thoại tự tải lại hoặc bị treo.** Đóng bớt tab khác, hoặc thu nhỏ ảnh trước bằng [Thay đổi kích thước ảnh](/resize-image); mô hình cần nhiều bộ nhớ.
- **Một phần chủ thể bị mất.** Mô hình đoán sai phần cần giữ. Hãy cắt ảnh sát hơn quanh phần bạn muốn giữ rồi thử lại.
