---
title: Nhiều định dạng khác nhau và ảnh iPhone trong cùng một PDF
updated: 2026-11-13
---

### Bất kỳ ảnh nào trình duyệt của bạn mở được

Trang này tạo một PDF với mỗi ảnh một trang, giống như [JPG sang PDF](/jpg-to-pdf). Điểm khác là những gì nó chấp nhận. Bạn có thể thả **HEIC, WebP, GIF, BMP, AVIF, PNG và JPG cùng lúc** trong một lượt, và mỗi tệp được chuyển sang dạng mà PDF chứa được, bạn không cần tự chuyển đổi gì trước.

Mỗi định dạng được xử lý như sau:

| Bạn thêm | Thứ được đưa vào PDF | Chất lượng |
|---|---|---|
| JPG | Chính tệp gốc, không thay đổi | Y hệt bản gốc |
| PNG | Cùng các điểm ảnh đó, đóng gói lại không mất dữ liệu | Y hệt, giữ vùng trong suốt |
| HEIC / HEIF (iPhone) | Giải mã trên thiết bị của bạn, rồi thành JPG hoặc PNG (xem bên dưới) | Nhìn như nhau |
| WebP, GIF, BMP, AVIF và các định dạng khác | Chuyển sang PNG trước | Không mất dữ liệu so với những gì trình duyệt giải mã được |

Việc chuyển đổi đi kèm vài giới hạn: **GIF** chỉ đóng góp khung hình đầu tiên. **WebP động** cũng vậy. Tệp mà trình duyệt không giải mã được (tệp RAW của máy ảnh, PSD, TIFF trên hầu hết trình duyệt) sẽ dừng quá trình tạo kèm thông báo lỗi chứ không để lại trang trắng. Hãy bỏ tệp đó ra, hoặc chuyển đổi nó bằng [Trình chuyển đổi ảnh](/convert-image) trước.

### Ảnh iPhone (HEIC) thẳng sang PDF

iPhone mặc định lưu ảnh dạng HEIC, và hầu hết công cụ PDF từ chối chúng hoặc bắt bạn chuyển sang JPG trước. Ở đây bạn có thể thả nguyên như vậy:

- **Trên Chrome, Edge và Firefox**, vốn không đọc được HEIC, trang giải mã từng ảnh bằng bộ giải mã tích hợp và chuyển thành JPG chất lượng cao (chất lượng 92) trước khi tạo PDF. Nó cũng đọc được các tệp HEIC kiểu HDR mới hơn mà iOS 18 trở lên tạo ra.
- **Trên Safari**, vốn đọc HEIC sẵn, ảnh được chuyển sang PNG không mất dữ liệu. Các trang trông như nhau, nhưng PDF có thể nặng hơn đáng kể so với trên Chrome.
- **Khung hình rất lớn sẽ bị thu nhỏ.** Trình duyệt giới hạn kích thước canvas, và trên iPhone giới hạn là khoảng 16,7 megapixel. Ảnh 48 MP từ iPhone đời mới sẽ được giảm còn khoảng 16,7 MP (chừng 4.700 × 3.500 px). Như vậy vẫn dư chi tiết so với nhu cầu của một trang A4.

Dù thế nào, PDF sẽ nặng hơn các tệp HEIC ban đầu. HEIC là định dạng rất hiệu quả, và PDF không lưu trực tiếp được nó. Nếu dung lượng quan trọng, xem phần cuối.

Chuyển đổi hàng chục tệp HEIC sẽ mất một chút thời gian, vì từng tệp được giải mã lần lượt để điện thoại không bị hết bộ nhớ. Lượt lớn vẫn chạy ổn, chỉ là không tức thì.

### Chọn khổ giấy

| Cài đặt | Kết quả |
|---|---|
| **A4** (mặc định) | Trang nào cũng là A4. Ảnh được đặt vừa trong lề 0,5″ và căn giữa |
| **US Letter** | Tương tự, trên trang 8,5 × 11 inch |
| **Giống kích thước ảnh** | Mỗi trang lấy hình dạng của chính ảnh trên đó, không có lề |

Khi bạn trộn nhiều nguồn, lựa chọn này quan trọng hơn bình thường. Một lượt gồm ảnh điện thoại dọc, ảnh chụp màn hình ngang và PNG vuông trên khổ **A4 hoặc Letter** cho ra tài liệu gọn gàng với mọi trang cùng kích thước. Ảnh ngang tự động được đặt trên trang nằm ngang, nên không bị thu nhỏ.

Với **Giống kích thước ảnh**, mỗi trang giữ tỉ lệ của ảnh, nên PDF trông như một album ảnh, và các trang sẽ khác kích thước nếu ảnh của bạn khác nhau. Trang được tính kích thước như thể ảnh hiển thị ở 96 DPI. Ảnh iPhone 4032 × 3024 tạo ra trang 42 × 31,5 inch. Xem trên màn hình thì ổn, nhưng hãy dùng A4 hoặc Letter nếu có ai đó sẽ in ra.

PNG trong suốt và logo được giữ nguyên vùng trong suốt, nên trên mọi trình xem, phía sau chúng sẽ là màu trắng của trang.

### Thứ tự và hướng xoay

Các trang theo thứ tự bạn chọn, và lần chọn mới sẽ thay thế lần trước chứ không cộng thêm vào. Không có màn hình sắp xếp lại, nên hãy đặt tên tệp `01`, `02`, `03`… và chọn chúng theo thứ tự tên.

Ảnh điện thoại bị nằm ngang được xoay thẳng dựa vào cờ hướng của ảnh. Nếu vẫn có trang bị nằm ngang, hãy sửa trong tệp hoàn chỉnh bằng [Xoay PDF](/rotate-pdf).

### Trên điện thoại

Trang hoạt động như nhau trên Safari iOS và Chrome Android. Chọn ảnh trực tiếp từ Ảnh hoặc Tệp, và PDF hoàn chỉnh sẽ vào thư mục Tải xuống. Nếu một lượt rất lớn bị lỗi trên điện thoại, hãy tạo thành hai hoặc ba phần rồi ghép lại bằng [Gộp PDF](/merge-pdf).

### Giữ PDF nhỏ gọn

PDF nặng xấp xỉ tổng dung lượng các ảnh bên trong, sau khi chuyển đổi. Để tiện gửi email:

1. **Thu nhỏ ảnh trước** bằng [Nén ảnh](/compress-image), chẳng hạn còn 2000 px ở cạnh dài. Như vậy là quá đủ cho một trang.
2. **Hoặc nén PDF hoàn chỉnh** bằng [Nén PDF](/compress-pdf). Nó kết xuất lại mọi trang thành JPEG, rất hợp với PDF chỉ toàn ảnh như thế này.

Nếu bạn chỉ cần ảnh dạng tệp JPG chứ không cần PDF, [Chuyển đổi HEIC sang JPG](/heic-to-jpg) là cách nhanh hơn.
