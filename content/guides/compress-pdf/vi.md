---
title: Công cụ nén PDF này hoạt động thế nào, và khi nào nó không giúp được
updated: 2026-11-13
---

### Điều gì thực sự xảy ra với tệp của bạn

Hầu hết công cụ nén PDF cố ép nhỏ các hình ảnh bên trong PDF và để nguyên phần còn lại. Công cụ này làm khác, và bạn nên biết điều đó trước khi gửi kết quả cho ai:

1. Mỗi trang được vẽ ("kết xuất") thành một bức ảnh ở độ phân giải tùy theo mức nén bạn chọn.
2. Bức ảnh đó được lưu thành JPEG.
3. Một PDF mới được dựng lại với mỗi trang là một ảnh JPEG, đúng bằng kích thước trang của bản gốc.

Vì vậy kết quả là một PDF gồm **các ảnh chụp trang**. Với tài liệu scan thì không mất gì cả, vì các trang vốn đã là ảnh. Với tài liệu gõ trong Word hoặc xuất từ Google Docs, bản chất của tệp thay đổi: chữ biến thành điểm ảnh.

### Bốn mức nén qua các con số

Trang PDF được đo bằng point (72 point mỗi inch), nên tỉ lệ kết xuất quy đổi thẳng ra DPI.

| Mức | Độ phân giải kết xuất | Chất lượng JPEG | Phù hợp cho |
|---|---|---|---|
| Ít (chất lượng tốt hơn) | 144 DPI | 82 | Bản scan có thể in lại, chữ nhỏ, bản vẽ |
| **Khuyên dùng** (mặc định) | 108 DPI | 65 | Đọc trên màn hình, email, cổng nộp hồ sơ |
| Nhiều | 86 DPI | 50 | Lọt xuống dưới giới hạn dung lượng khắt khe |
| Tối đa | 72 DPI | 40 | Phương án cuối cùng. Chữ nhỏ trở nên khó đọc |

Đổi mức nén là tệp được nén lại ngay lập tức, nên bạn có thể thử hết và giữ bản nhỏ nhất mà vẫn đọc tốt. Phóng to lên 100% và kiểm tra phần chữ nhỏ nhất trên trang, như chú thích cuối trang, con dấu và số liệu trong bảng. Đó là chỗ các mức nén thấp hỏng đầu tiên.

### Dung lượng bạn có thể kỳ vọng

Chúng tôi đo trên một tệp thử nghiệm được tạo giống một bản scan văn phòng điển hình: 5 trang US Letter scan ở 300 DPI trên giấy hơi ngà, lưu dạng JPEG, tổng cộng **10,0 MB**. Chúng tôi chạy nó qua đúng đoạn mã mà trang này dùng, trên Chromium:

| Mức | Kết quả | Tiết kiệm |
|---|---|---|
| Ít | 1,81 MB | −82% |
| Khuyên dùng | 0,87 MB | −91% |
| Nhiều | 0,53 MB | −95% |
| Tối đa | 0,29 MB | −97% |

Tức là kết quả rơi vào khoảng 60 đến 380 KB mỗi trang, tùy mức nén. Trang có ảnh chụp hoặc nhiều hạt nhiễu nằm ở đầu cao của mỗi khoảng, còn trang chữ đen trên nền trắng sạch thì ở đầu thấp. Con số của bạn sẽ khác, nhưng bản scan thường nhỏ đi vài lần.

Cùng phép thử trên một PDF 5 trang **chỉ có chữ** (6 KB) cho kết quả ngược lại. Tệp đầu ra nặng 0,46 đến 2,1 MB, *lớn hơn* cả trăm lần, vì ảnh chụp một trang nặng hơn rất nhiều so với vài ký tự dùng để mô tả nó.

### "PDF này đã gọn"

Nếu tệp nén ra có dung lượng bằng hoặc lớn hơn bản gốc, bạn sẽ thấy thông báo này thay vì nút tải về. Hầu như lúc nào điều đó cũng có nghĩa là PDF dạng văn bản, hoặc đã được nén tốt từ trước. Những cách không giúp được gì:

- **Mức nén mạnh hơn.** Nếu mức Tối đa không nhỏ hơn bản gốc thì không mức nào ở đây làm được.
- **Chạy hai lần.** Lần thứ hai kết xuất lại ảnh của một bức ảnh. Nó làm giảm chất lượng mà tiết kiệm chẳng bao nhiêu.

Những cách hiệu quả với PDF nhiều chữ mà vẫn quá nặng:

- **Xuất lại từ ứng dụng đã tạo ra nó.** Word, Pages và Google Docs đều xuất được PDF. PDF văn bản mà nặng thường là do có ảnh chụp rất lớn nhúng bên trong, nên hãy thu nhỏ chúng trước bằng [Nén ảnh](/compress-image) rồi xuất lại.
- **Trên Mac, dùng bộ lọc của Preview:** Tệp → Xuất → Bộ lọc Quartz → *Reduce File Size* (Giảm kích thước tệp). Apple cảnh báo kết quả có thể kém chất lượng hơn bản gốc, nên hãy kiểm tra lại các hình ảnh.
- **Tách tệp.** Nếu vấn đề là giới hạn tệp đính kèm (Gmail cá nhân cho phép 25 MB), gửi hai nửa được tạo bằng [Tách PDF](/split-pdf) thường dễ hơn.

### Bạn mất gì trong tệp đã nén

Khi tải về có một cảnh báo về điều này, và đây là danh sách đầy đủ:

- **Không thể chọn, tìm kiếm hay sao chép chữ.** Ctrl+F không tìm thấy gì, và trình đọc màn hình không có gì để đọc.
- **Liên kết ngừng hoạt động**, cả liên kết web lẫn liên kết "đi tới trang" trong mục lục.
- **Trường biểu mẫu bị làm phẳng.** Nội dung đã gõ vào vẫn hiển thị, nhưng bạn không chỉnh sửa được nữa.
- **Dấu trang, tệp đính kèm và thông tin tài liệu** (tiêu đề, tác giả) không được mang sang, vì tệp mới được dựng lại từ đầu.
- **Chữ ký số biến mất.** Chữ ký bằng chứng thư không thể tồn tại qua một tệp được dựng lại, nên đừng bao giờ nén PDF có chữ ký cần giữ hiệu lực.

Những gì được giữ lại: số lượng và thứ tự trang, kích thước và hướng của từng trang, và mọi thứ *trông* như thế nào, kể cả phần tô sáng và ghi chú vốn hiển thị trên trang.

### Khi nào không nên dùng công cụ này

- **CV nộp đơn xin việc online.** Hệ thống sàng lọc hồ sơ (ATS) đọc lớp văn bản, mà CV đã chuyển thành ảnh thì không có lớp đó.
- **Hợp đồng và sách hướng dẫn mà người ta cần tìm kiếm**, hoặc biểu mẫu mà ai đó vẫn còn phải điền.
- **Bất cứ thứ gì để in chuyên nghiệp.** 108 DPI ổn trên màn hình nhưng bị mờ trên giấy. Nếu buộc phải dùng, hãy chọn *Ít* (144 DPI).

Với bản scan, tài liệu chụp bằng camera điện thoại, brochure nhiều hình ảnh và album ảnh chuyển thành PDF, đây đúng là công cụ phù hợp.

### Các lỗi bạn có thể gặp

- **PDF có mật khẩu.** Công cụ không mở được tệp đã mã hóa. Mở tệp bằng mật khẩu trong trình đọc PDF của bạn, dùng In → Lưu dưới dạng PDF để tạo một bản sao không khóa, rồi nén bản đó.
- **"Không thể hiển thị trang N."** Trình duyệt giới hạn kích thước tối đa của canvas (khoảng 16,7 megapixel trên iPhone). Các trang rất lớn như poster và bản vẽ kỹ thuật được kết xuất ở độ phân giải thấp hơn cho vừa, và trên điện thoại ít bộ nhớ thì một trang vẫn có thể bị lỗi. Hãy thử trên máy tính.

Tệp được tải về với tên `compressed.pdf`. Mọi xử lý đều diễn ra trong tab trình duyệt của bạn, nên không có gì được tải lên.

### Công cụ liên quan

- Thu nhỏ ảnh *trước khi* đưa vào PDF: [Nén ảnh](/compress-image)
- Tạo PDF từ ảnh chụp hoặc bản scan: [JPG sang PDF](/jpg-to-pdf)
- Cắt bỏ những trang không cần trước: [Xóa trang PDF](/delete-pdf-pages)
