---
title: TinyPNG và cutbg, một so sánh thẳng thắn
updated: 2026-11-13
---

### Tóm tắt nhanh

TinyPNG là một công cụ nén rất tốt, và với một số việc nó vượt hẳn cutbg. Hai công cụ khác nhau ở ba điểm quyết định phần lớn trường hợp:

1. **Công việc diễn ra ở đâu.** TinyPNG tải ảnh của bạn lên máy chủ của họ. cutbg nén ảnh ngay trong tab trình duyệt của bạn.
2. **Bạn kiểm soát được gì.** TinyPNG không có cài đặt nào: bạn thả tệp vào và nhận lại kết quả. cutbg cho bạn chọn mức chất lượng, cạnh tối đa tính bằng điểm ảnh, hoặc một dung lượng chính xác như 200 KB.
3. **Cách ép PNG.** TinyPNG chuyển PNG thành ảnh bảng màu 8-bit. cutbg giữ lại nhiều màu hơn hẳn, nên PNG của nó an toàn hơn cho dải chuyển màu và ảnh chụp, nhưng thường nặng hơn với logo và đồ họa phẳng.

### Giới hạn và giá, kiểm tra ngày 13 tháng 11 năm 2026

| | TinyPNG | cutbg |
|---|---|---|
| Công cụ web miễn phí | 20 ảnh mỗi lần, mỗi ảnh 5 MB | Không giới hạn số lượng hay dung lượng, chỉ phụ thuộc bộ nhớ thiết bị |
| Chuyển đổi định dạng miễn phí | 3 ảnh | Không giới hạn, trong [Trình chuyển đổi ảnh](/convert-image) |
| Gói web trả phí | Web Pro $3,25/tháng tính theo năm (75 MB mỗi ảnh), Web Ultra $12,42/tháng tính theo năm (150 MB, tải lên cả thư mục) | Không có |
| API | 500 lượt nén miễn phí mỗi tháng, sau đó $0,009 mỗi lượt đến 10.000, rồi $0,002 | Không có |
| Định dạng đầu ra | AVIF, JPEG XL, WebP, JPG, PNG, cùng tối ưu SVG và PNG động | JPG, PNG và WebP (WebP nếu trình duyệt của bạn mã hóa được) |
| Tải lên | Có. Ảnh bị xóa trong vòng 48 giờ, nhật ký yêu cầu trong vòng 31 ngày | Không tải lên |

### Khi nào TinyPNG là lựa chọn tốt hơn

- **Logo, biểu tượng và hình minh họa phẳng dạng PNG.** Cách dùng bảng màu của TinyPNG được tạo ra đúng cho việc này, và nó giữ độ trong suốt. Chế độ PNG của cutbg, ở mức mặc định 70%, giữ tối đa khoảng 2.900 màu. Cách đó nhẹ tay hơn với dải chuyển màu nhưng để lại nhiều byte hơn trong một logo đơn giản. Nếu PNG không nhất thiết phải là PNG, [PNG sang WebP](/convert-image) trên cutbg thường cho kết quả nhỏ hơn.
- **AVIF, JPEG XL, SVG hoặc PNG động.** Bộ nén của cutbg không xuất AVIF, cutbg hoàn toàn không xuất JPEG XL, không tối ưu mã SVG, và biến ảnh động thành một khung hình tĩnh duy nhất.
- **Quy trình build website hoặc trang WordPress.** API của TinyPNG (nó cũng đổi kích thước được) và plugin WordPress chính thức, với 500 lượt nén miễn phí mỗi tháng, chạy mà không cần ai mở tab trình duyệt. cutbg là công cụ thủ công.
- **Tệp cực lớn.** API nhận tệp đến 500 MB và 256 megapixel. Trình duyệt điện thoại chạy cutbg có thể hết bộ nhớ từ lâu trước mức đó.

### Khi nào cutbg là lựa chọn tốt hơn

- **Biểu mẫu tải lên có giới hạn cứng.** Cổng tuyển dụng, đơn xin visa và hệ thống của trường học ghi "tối đa 200 KB" hay "dưới 1 MB". TinyPNG không nhắm được đến một con số. Chế độ mục tiêu của cutbg thử các mức chất lượng từ 92% xuống 40% và giữ mức cao nhất vừa giới hạn. Nếu 40% vẫn quá lớn, nó giảm kích thước điểm ảnh thay vì để ảnh bị vỡ khối. Có sẵn các trang cho những giới hạn phổ biến, như [nén xuống 100 KB](/compress-image-to-100kb), [200 KB](/compress-image) và [1 MB](/compress-image-to-1mb).
- **Hơn 20 ảnh, hoặc tệp trên 5 MB.** Sáu mươi tấm ảnh điện thoại 8 MB hoàn toàn không đi qua được công cụ miễn phí của TinyPNG, vì mỗi tấm đều vượt giới hạn 5 MB. Trên cutbg, chỉ cần chọn một lần và nhận một tệp ZIP.
- **Ảnh bạn không muốn tải lên.** Bản scan hộ chiếu, ảnh y tế, ảnh con bạn hay ngôi nhà của bạn.

### So sánh từng tính năng

**Kiểm soát chất lượng.** TinyPNG quyết định thay bạn. Điều đó tiện và thường đúng, nhưng bạn không thể đổi thêm chút chất lượng lấy dung lượng hoặc ngược lại. cutbg mặc định chất lượng 70%, và bạn kéo đến mức nào cũng được. **Cạnh tối đa** giới hạn cạnh dài nhất, ví dụ 1.600 px cho blog.

**Đặt tên tệp.** cutbg thêm `-min` vào mọi tên tệp (`IMG_2041-min.jpg`), nên bản gốc không bao giờ bị ghi đè. Từ hai tệp trở lên sẽ được tải về chung trong một tệp ZIP.

**Siêu dữ liệu.** TinyPNG nói họ loại bỏ siêu dữ liệu không cần thiết. cutbg mã hóa lại ảnh, nên khối EXIF gốc, kể cả vị trí GPS, không được giữ lại. Để kiểm tra trước xem tệp chứa gì, hãy dùng [Trình xem EXIF](/exif-viewer).

**Định dạng vào, định dạng ra.** Ở chế độ chất lượng, JPG vẫn là JPG, PNG vẫn là PNG, và WebP vẫn là WebP nếu trình duyệt mã hóa được. Ở chế độ mục tiêu, PNG không có vùng trong suốt sẽ thành JPG, vì đó là cách giúp ảnh chụp vừa một giới hạn nhỏ. Với ảnh iPhone, hãy chuyển bằng [Chuyển đổi HEIC sang JPG](/heic-to-jpg) trước.

### Công việc nào dùng công cụ nào

| Công việc | Lựa chọn tốt hơn |
|---|---|
| Đưa một ảnh xuống dưới giới hạn 200 KB của cổng thông tin | cutbg, dung lượng mục tiêu |
| Nén 50 ảnh du lịch để gửi email | cutbg, chế độ chất lượng với cạnh tối đa 2.000 px |
| Thu nhỏ logo PNG trong suốt cho website | TinyPNG |
| Phục vụ ảnh AVIF trên website | TinyPNG |
| Tự động nén mọi ảnh tải lên trang WordPress | Plugin hoặc API của TinyPNG |
| Nén bản scan giấy tờ tùy thân | cutbg, không tải lên |

### Chuyển từ TinyPNG sang

- **Bắt đầu với chế độ chất lượng ở 70%** để có trải nghiệm "cứ làm nhỏ đi là được" tương tự, và so sánh dung lượng trước/sau trong danh sách kết quả.
- **Đặt cạnh tối đa.** Công cụ web của TinyPNG giữ nguyên kích thước điểm ảnh. Nếu ảnh của bạn chỉ hiển thị trên màn hình, cạnh tối đa từ 1.600 đến 2.000 px thường tiết kiệm nhiều hơn bất kỳ mức chất lượng nào.
- **Giữ TinyPNG cho các tệp PNG** nếu website của bạn có nhiều đồ họa phẳng. Dùng cả hai là hợp lý.

### Khác biệt về quyền riêng tư, cụ thể

Điều khoản của TinyPNG nói ảnh tải lên được "temporarily stored, optimized and deleted within 48 hours" (lưu tạm, tối ưu và xóa trong vòng 48 giờ). Nhật ký yêu cầu, chứa địa chỉ IP của bạn, API key nếu bạn dùng, và dấu vân tay của tệp, được giữ tối đa 31 ngày. Bạn giữ quyền đối với ảnh của mình, còn Tinify chỉ có quyền lưu trữ và chỉnh sửa chúng tạm thời để cung cấp dịch vụ. Đó là một chính sách rõ ràng, hợp lý. Nhưng nó vẫn có nghĩa là một bản sao nằm trên máy chủ của người khác tới hai ngày.

cutbg không bao giờ gửi ảnh đi đâu cả. Việc nén chạy trên thiết bị của bạn, nên chẳng có thời hạn lưu trữ nào để phải đọc.
