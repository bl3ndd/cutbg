---
title: iLovePDF và cutbg, so sánh theo từng công việc
updated: 2026-11-13
---

### Hai kiểu công cụ khác nhau

iLovePDF là một dịch vụ PDF trọn gói. Tệp của bạn được gửi lên máy chủ của họ, xử lý ở đó rồi gửi trả về. Các công cụ PDF của cutbg chạy ngay trong trình duyệt của bạn bằng PDF.js và pdf-lib, cùng loại bộ máy mà trình xem PDF sử dụng. Cả hai cách đều dùng được. Điều quan trọng là mỗi bên làm tốt những việc gì, và bạn yên tâm để tài liệu của mình ở đâu.

Quy tắc chung: nếu công việc chỉ **sắp xếp lại, thêm vào hoặc kết xuất** các trang, cutbg làm được mà không cần tải lên. Nếu công việc phải **hiểu** nội dung tài liệu (chuyển thành Word chỉnh sửa được, đọc chữ từ bản scan, che thông tin theo nội dung), bạn cần một bộ công cụ trên máy chủ như iLovePDF.

### Giới hạn gói miễn phí, kiểm tra ngày 13 tháng 11 năm 2026

Lấy từ trang bảng giá của iLovePDF:

| | iLovePDF Free | iLovePDF Premium | cutbg |
|---|---|---|---|
| Giá | $0 | $4/tháng khi trả theo năm ($48), hoặc $7 khi trả theo tháng | Miễn phí |
| Gộp | 25 tệp, 100 MB mỗi tác vụ | 500 tệp, 4 GB | Không đặt giới hạn. Bộ nhớ thiết bị của bạn là giới hạn |
| Ảnh sang PDF | 20 tệp | 500 tệp | Không đặt giới hạn |
| Tách | 1 tệp mỗi tác vụ | 1 tệp mỗi tác vụ | 1 tệp mỗi lần chạy |
| OCR, PDF sang Word/Excel/PowerPoint có OCR, PDF/A | Không có | Có | Không cung cấp |
| Tài khoản | Không bắt buộc. Giới hạn phụ thuộc loại tài khoản | Bắt buộc | Không tồn tại |

Điều khoản của iLovePDF mô tả ba loại tài khoản miễn phí và trả phí, trong đó có cả dùng miễn phí không đăng ký, nên bạn có thể dùng thử mà không cần tạo tài khoản.

### Khi nào iLovePDF là lựa chọn tốt hơn

- **PDF sang Word, Excel hoặc PowerPoint.** cutbg hoàn toàn không có chuyển đổi sang Office. Nếu bạn cần sửa nội dung chữ của PDF trong Word, hãy dùng iLovePDF hoặc ứng dụng đã tạo ra tệp đó.
- **Tài liệu scan cần tìm kiếm được.** OCR biến ảnh chụp chữ thành chữ thật. cutbg không làm được việc đó. Lưu ý rằng trên iLovePDF, OCR là tính năng Premium.
- **Nén PDF dạng văn bản.** [Nén PDF](/compress-pdf) của cutbg vẽ lại mọi trang thành ảnh JPEG. Cách này rất tốt cho bản scan (một bản scan 10 MB gồm năm trang còn 0,87 MB trong thử nghiệm của chúng tôi), nhưng chữ không còn chọn được và liên kết ngừng hoạt động. Với PDF xuất từ Word, nó thậm chí có thể làm tệp lớn hơn. Với những tệp đó, hãy dùng công cụ nén khác hoặc xuất lại với ảnh nhỏ hơn.
- **Che thông tin, PDF/A để lưu trữ và yêu cầu ký qua iLoveSign.** iLovePDF có công cụ riêng cho những việc này. cutbg thì không.

### Khi nào cutbg là lựa chọn tốt hơn

- **Gộp hơn 25 tệp** hoặc hơn 100 MB mà không phải trả tiền.
- **Ký nhanh trên điện thoại.** [Ký PDF](/sign-pdf) cho bạn vẽ chữ ký bằng ngón tay và đặt nó vào góc trang bạn chọn. Đây là chữ ký điện tử theo nghĩa thông thường, không phải chữ ký số dựa trên chứng thư.
- **Tài liệu không nên tải lên**: tờ khai thuế, hồ sơ y tế, hợp đồng có thỏa thuận bảo mật (NDA), bản scan giấy tờ tùy thân, bất cứ thứ gì mà chính sách công ty cấm đưa lên máy chủ bên thứ ba.
- **Kết nối chậm hoặc tính phí theo dung lượng.** Một bản scan 50 MB không cần phải tải lên máy chủ rồi tải về lại.

### Các công cụ đặt cạnh nhau

| Công việc | Công cụ cutbg | Cần biết |
|---|---|---|
| Ghép các tệp PDF | [Gộp PDF](/merge-pdf) | Chọn tất cả tệp trong một lần. Thứ tự lấy theo hộp chọn tệp, và hiện chưa có kéo thả để sắp xếp lại |
| Lấy ra một số trang | [Tách PDF](/split-pdf) | Mỗi trang thành một PDF riêng (ZIP), hoặc một khoảng như `1-3,7` gộp vào một tệp |
| Xóa trang | [Xóa trang PDF](/delete-pdf-pages) | Nhập số trang. Không có tính năng phát hiện trang trắng |
| Sửa bản scan bị nằm ngang | [Xoay PDF](/rotate-pdf) | Đổi cờ xoay của trang, nên không có gì bị kết xuất lại |
| Đánh số trang | [Thêm số trang vào PDF](/add-page-numbers) | Cố định phông Helvetica 11 pt. Hiển thị `X / Y`, không phải "Trang X trên Y" |
| Trang thành ảnh | [PDF sang JPG](/pdf-to-jpg) | 72, 144 hoặc 216 DPI |
| Ảnh thành PDF | [JPG sang PDF](/jpg-to-pdf) | Mỗi ảnh một trang |

Mọi công cụ mở PDF đều từ chối tệp có mật khẩu bảo vệ và hướng dẫn cách tạo bản sao đã mở khóa.

### Chuyển từ iLovePDF sang

- **Gộp theo thứ tự định sẵn.** cutbg lấy thứ tự theo lựa chọn của bạn, và bạn không thể sắp xếp lại danh sách sau đó. Hãy đặt tên tệp là `01 …`, `02 …` và chọn chúng từ một thư mục được sắp xếp theo tên.
- **Gộp số lượng lớn.** Không có giới hạn 25 tệp, nhưng trình duyệt điện thoại giữ mọi thứ trong bộ nhớ. Với vài trăm trang scan, hãy dùng máy tính.
- **Hợp đồng đã ký.** Dịch vụ chữ ký của iLovePDF giữ tài liệu đã ký tới năm năm vì lý do pháp lý. Với cutbg, `signed.pdf` chỉ tồn tại ở nơi bạn lưu nó, nên hãy tự giữ một bản.
- **Vẫn lưu iLovePDF vào dấu trang** để chuyển đổi Office và OCR. Dùng cutbg cho những việc còn lại chẳng hề ngăn bạn làm vậy.

### Khác biệt về quyền riêng tư, cụ thể

Trang bảo mật của iLovePDF nói tệp được xử lý trên nền tảng của họ được "automatically and permanently deleted within two hours of being processed" (tự động xóa vĩnh viễn trong vòng hai giờ sau khi xử lý). Bạn cũng có thể tự xóa chúng từ màn hình tải về. Tài liệu đã ký là ngoại lệ và được giữ tới năm năm. Chọn khu vực xử lý tệp là tính năng Premium. Với phần lớn mọi người, đó là chính sách hợp lý. Nhưng nó vẫn có nghĩa là một bản sao tài liệu của bạn nằm trên máy chủ tới hai giờ, và quy định của công ty bạn có thể cấm đúng điều đó.

Các công cụ PDF của cutbg không bao giờ gửi tệp đi đâu. Tệp PDF được trình duyệt của bạn đọc, tệp mới được dựng trong bộ nhớ, và bản tải về đến thẳng từ thiết bị của bạn. Hãy mở trang, bật chế độ máy bay và gộp thử hai tệp để tự mình kiểm chứng.
