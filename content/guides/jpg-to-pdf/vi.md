---
title: Gộp bản scan, hóa đơn và ảnh chụp giấy tờ thành một PDF
updated: 2026-11-13
---

### Công cụ này dùng để làm gì

Tình huống quen thuộc: bạn đã chụp hoặc scan vài trang, như một biểu mẫu đã ký, hóa đơn để thanh toán công tác phí, hay các trang của giấy tờ tùy thân hoặc chứng chỉ, và ai đó cần **một tệp PDF**. Chọn các tệp JPG hoặc PNG, mỗi tệp sẽ thành một trang trong một PDF duy nhất, tải về với tên `images.pdf`.

### Các bước

1. Nhấn **Chọn ảnh** và chọn tất cả các trang một lần (Ctrl/Cmd-click hoặc Shift-click), hoặc kéo chúng vào ô.
2. Xem dòng chữ dưới nút: nó cho biết đã chọn bao nhiêu ảnh, mỗi ảnh một trang.
3. Chọn khổ giấy (xem bên dưới). PDF được tạo lại mỗi khi bạn thay đổi.
4. Tải về, rồi mở PDF và lật qua một lượt trước khi gửi.

### Sắp đúng thứ tự trang

Các trang xuất hiện **theo thứ tự mà trình duyệt đưa tệp vào**. Không có màn hình kéo thả để sắp xếp lại, nên hãy chuẩn bị thứ tự trước khi chọn tệp:

- **Đặt tên tệp có số 0 ở đầu**, như `01.jpg`, `02.jpg` … `10.jpg`. Không có số 0, `10.jpg` có thể bị xếp trước `2.jpg`.
- **Chọn chúng trong thư mục sắp xếp theo tên**, rồi chọn tất cả cùng lúc.
- **Kiểm tra kết quả.** Nếu có một trang sai chỗ, sửa tên rồi chọn lại các tệp thường nhanh hơn là chỉnh PDF sau đó.
- **Quên một trang?** Chọn lại toàn bộ. Lần chọn mới sẽ thay thế lần cũ chứ không cộng thêm vào.

Để ghép PDF này với một PDF khác (ví dụ thư xin việc cộng với các tài liệu đính kèm đã scan), hãy tạo PDF này trước, rồi gộp hai tệp bằng [Gộp PDF](/merge-pdf).

### Khổ giấy: A4, Letter hay "Giống kích thước ảnh"

| Tùy chọn | Trang | Ảnh được đặt ở đâu |
|---|---|---|
| **A4** (mặc định) | 210 × 297 mm | Đặt vừa trong lề 0,5″ (12,7 mm), căn giữa, giữ tỉ lệ khung hình |
| **US Letter** | 8,5 × 11 inch | Tương tự, trên giấy Letter |
| **Giống kích thước ảnh** | Đúng hình dạng của ảnh | Lấp kín trang từ mép này sang mép kia, không có lề |

Với A4 và Letter, trang **tự chuyển sang nằm ngang** khi ảnh rộng hơn cao, nên hóa đơn chụp ngang hay ảnh chụp bảng tính khổ rộng không bị thu nhỏ trên một trang dọc.

Dùng **A4/Letter** khi PDF có thể được in hoặc người nhận chờ đợi các trang bình thường. Trang nào cũng ra cùng kích thước, bất kể ảnh chụp trông thế nào. Dùng **Giống kích thước ảnh** cho bản scan đã cắt gọn mà bạn không muốn có viền trắng. Trang được tính kích thước như thể ảnh hiển thị ở 96 DPI, nên bản scan 1240 × 1754 px thành trang 12,9 × 18,3 inch. Trên màn hình thì ổn, và khi in thì tùy chọn "vừa trang" sẽ lo việc đó.

### Chất lượng và dung lượng tệp

Ảnh JPG được **đưa vào PDF nguyên trạng**, từng byte một, không nén lại. Từ đó suy ra hai điều:

- **Các trang sắc nét đúng bằng ảnh của bạn.** Không bị mờ thêm hay nhiễu JPEG.
- **PDF nặng xấp xỉ tổng dung lượng tất cả ảnh của bạn.** Mười ảnh điện thoại 3 MB tạo ra PDF khoảng 30 MB. Như vậy là quá nặng với nhiều biểu mẫu tải lên, và vượt giới hạn tệp đính kèm 25 MB của Gmail cá nhân.

Để có PDF nhỏ hơn, hoặc thu nhỏ ảnh trước bằng [Nén ảnh](/compress-image) (ảnh chụp giấy tờ ở 1600 px cạnh dài thường vẫn đọc được), hoặc tạo PDF rồi chạy qua [Nén PDF](/compress-pdf), công cụ này kết xuất lại mọi trang ở độ phân giải thấp hơn.

Tệp PNG được đóng gói lại không mất dữ liệu, nên có thể nặng hơn hoặc nhẹ hơn PNG gốc, nhưng không bao giờ giảm chất lượng.

### Ảnh chụp bị nằm ngang

Điện thoại thường lưu ảnh nằm ngang trong tệp, kèm một cờ báo cho trình xem biết cần xoay. Công cụ đọc cờ đó (hướng EXIF) trên ảnh JPG và xoay trang cho khớp, vẫn không mã hóa lại. Nếu một trang vẫn bị nằm ngang, thì chính bức ảnh đã được chụp ngang. Hãy xoay ảnh bằng [Xoay & Lật ảnh](/rotate-image) rồi tạo lại PDF, hoặc xoay tệp hoàn chỉnh bằng [Xoay PDF](/rotate-pdf).

### Mẹo cho giấy tờ chụp bằng điện thoại

- **Cắt sát tờ giấy.** Mặt bàn, bàn tay hay bóng đổ quanh trang vừa phí chỗ vừa trông cẩu thả khi in. [Cắt ảnh](/crop-image) chỉ mất vài giây mỗi trang.
- **Chụp thẳng từ trên xuống** với ánh sáng đều. Công cụ không làm thẳng trang hay sửa phối cảnh.
- **Chữ sẽ không tìm kiếm được.** Công cụ tạo PDF chỉ có ảnh, không có OCR. Nếu người nhận cần sao chép chữ từ đó, cần một công cụ khác.

### Không chỉ JPG?

Hộp chọn tệp hiển thị JPG và PNG. Với WebP, GIF, ảnh HEIC từ iPhone, hoặc nhiều định dạng trộn lẫn trong một PDF, hãy dùng [Ảnh thành PDF](/image-to-pdf). Nó chạy trên cùng bộ xử lý nhưng chấp nhận mọi ảnh mà trình duyệt của bạn mở được.
