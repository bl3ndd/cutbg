---
title: Smallpdf và cutbg, và giới hạn hằng ngày gây khó ở đâu
updated: 2026-11-13
---

### Gói miễn phí thực sự giới hạn những gì

Gói miễn phí của Smallpdf cho bạn dùng hơn 30 công cụ, nhưng với "limited document downloads" (giới hạn lượt tải tài liệu). Trên trang bảng giá của họ (kiểm tra ngày 13 tháng 11 năm 2026), hầu hết công cụ miễn phí đều có **giới hạn lượt tải về hằng ngày**: gộp, tách, xoay, xóa trang, PDF sang ảnh, PDF sang Word, OCR, đánh số trang, thêm hình mờ, ký và nhiều công cụ khác. Trang này không ghi con số cụ thể, và các trang bên thứ ba đưa ra những con số khác nhau, nên chúng tôi sẽ không đoán.

Gói Pro gỡ bỏ các giới hạn và mở khóa chỉnh sửa chữ, OCR, nén **mạnh** và công cụ AI không giới hạn. Có bản dùng thử miễn phí 7 ngày, và nếu bạn hủy, tài khoản quay về gói miễn phí. Tài khoản miễn phí cũng được dùng Sign.com cho 2 tài liệu mỗi tháng.

cutbg không có gói nào và không có bộ đếm. Mọi công cụ PDF chạy trong trình duyệt của bạn, nên chẳng có gì để đếm.

### Khi nào Smallpdf là lựa chọn tốt hơn

Smallpdf làm được nhiều thứ cutbg không làm được, và nên nói cụ thể:

- **Sửa chữ bên trong PDF.** cutbg không thay đổi được chữ có sẵn.
- **PDF sang Word, Excel hoặc PowerPoint, và tệp Office sang PDF.** cutbg chỉ chuyển đổi giữa PDF và ảnh.
- **OCR trên bản scan,** để chữ tìm kiếm và sao chép được.
- **Nén PDF dạng văn bản.** Bộ nén của cutbg được làm cho bản scan (xem thêm bên dưới).
- **Yêu cầu ký.** Gửi tài liệu cho người khác ký, kèm bản ghi ai đã ký lúc nào, là việc của Sign.com. [Ký PDF](/sign-pdf) của cutbg đặt chữ ký *của chính bạn* đã vẽ, mỗi lần một trang.
- **Che thông tin, đặt mật khẩu, mở khóa, làm phẳng và điền biểu mẫu.** Smallpdf có công cụ cho từng việc. cutbg không có cái nào.
- **Tóm tắt bằng AI và trò chuyện với PDF,** giới hạn tệp 50 MB.
- **Lưu trữ đám mây và ứng dụng scan trên điện thoại.**

Nếu cả tuần của bạn toàn những việc đó, Smallpdf Pro mới là thứ bạn cần tìm, còn cutbg chỉ là công cụ phụ tiện tay.

### Khi nào cutbg là lựa chọn tốt hơn

Những việc hằng ngày chỉ sắp xếp lại hoặc kết xuất trang thì hoàn toàn không cần máy chủ:

| Công việc | Công cụ cutbg | Chi tiết đáng biết |
|---|---|---|
| Ghép tệp | [Gộp PDF](/merge-pdf) | Thứ tự theo lựa chọn của bạn. Đặt tên tệp `01`, `02`… để kiểm soát |
| Trích xuất trang | [Tách PDF](/split-pdf) | Khoảng trang như `1-3,7`, hoặc mỗi trang thành một tệp riêng trong ZIP |
| Bỏ trang | [Xóa trang PDF](/delete-pdf-pages) | Lưu thành `edited.pdf`. Bản gốc của bạn vẫn nguyên vẹn |
| Sửa hướng trang | [Xoay PDF](/rotate-pdf) | Không mất dữ liệu. Chỉ cờ xoay thay đổi |
| Thu nhỏ bản scan | [Nén PDF](/compress-pdf) | Bốn mức, từ 144 xuống 72 DPI |
| Tự ký | [Ký PDF](/sign-pdf) | Chữ ký vẽ tay, đặt vào một góc của trang bạn chọn |
| Trang thành ảnh | [PDF sang PNG](/pdf-to-png) hoặc [PDF sang JPG](/pdf-to-jpg) | 72, 144 hoặc 216 DPI |

Nếu những việc đó đủ cho ngày của bạn, chẳng có lý do gì để tiêu lượt tải hằng ngày vào chúng, hay trả tiền để gỡ giới hạn.

### Chuyện nén PDF

"Nén PDF" là lý do phổ biến nhất khiến người dùng chạm giới hạn của Smallpdf, nên đây là khác biệt thật sự. Bộ nén của cutbg kết xuất từng trang và lưu thành ảnh JPEG. Chúng tôi đã đo trên một bản scan kiểu văn phòng 10 MB gồm 5 trang: **1,81 MB** ở mức Ít, **0,87 MB** ở mức Khuyên dùng, **0,53 MB** ở mức Nhiều và **0,29 MB** ở mức Tối đa. Với bản scan, hóa đơn và ảnh chụp tài liệu bằng điện thoại, đó chính xác là điều bạn muốn.

Trên một PDF chỉ có chữ dung lượng 6 KB, cùng quy trình đó làm tệp lớn gấp một trăm lần, nên cutbg hiện thông báo "PDF này đã gọn" thay vì cho tải về. Nếu tệp của bạn là CV, sách hướng dẫn hay bất cứ thứ gì người khác cần tìm kiếm, đừng chuyển nó thành ảnh. Hãy dùng công cụ nén giữ lại chữ, hoặc ứng dụng Xem trước (Preview) trên Mac (Tệp → Xuất → Bộ lọc Quartz → Giảm kích thước tệp; tiếng Anh: File → Export → Quartz Filter → Reduce File Size).

### Công việc nào dùng công cụ nào

| Công việc | Lựa chọn tốt hơn |
|---|---|
| Tách một hợp đồng 40 trang và gửi trang 4–6 | cutbg |
| Đưa bộ hồ sơ scan xuống dưới giới hạn dung lượng của cổng thông tin | cutbg, Nén PDF |
| Gộp mười bản sao kê ngân hàng cho hồ sơ vay mua nhà | cutbg, không có gì bị tải lên |
| Biến PDF thành tệp Word chỉnh sửa được | Smallpdf |
| Làm bản scan tìm kiếm được | Smallpdf (OCR) |
| Thu nhỏ PDF dạng văn bản mà vẫn tìm kiếm được | Không phải cutbg. Xuất lại từ ứng dụng gốc, hoặc dùng công cụ nén phía máy chủ |
| Thu thập chữ ký từ ba người | Sign.com qua Smallpdf |

### Chuyển từ Smallpdf sang

- **Giữ Smallpdf cho việc chuyển đổi** và dùng cutbg để sắp xếp trang và xử lý bản scan. Khi đó lượt tải miễn phí hằng ngày sẽ dành cho những việc chỉ Smallpdf làm được.
- **Lưu lại các tệp đang lưu trữ.** Tệp trong kho lưu trữ đám mây của Smallpdf được giữ cho đến khi bạn xóa, nên hãy tải về máy mọi thứ bạn muốn giữ trước khi hủy gói.
- **PDF có mật khẩu bảo vệ** sẽ không mở được trong các công cụ của cutbg. Hãy mở tệp bằng mật khẩu, in ra một PDF mới, rồi dùng bản đó.
- **Dùng trên điện thoại.** Các công cụ chạy được trên trình duyệt di động. Bản scan rất lớn có thể chạm giới hạn bộ nhớ của điện thoại, nên với tệp lớn hãy chuyển sang máy tính.

### Khác biệt về quyền riêng tư, cụ thể

Trang "Is Smallpdf safe?" của Smallpdf (cập nhật ngày 14 tháng 7 năm 2026) nói tệp từ các công cụ miễn phí được "deleted after 1 hour" (xóa sau 1 giờ). Tệp lưu vào kho của tài khoản được "kept as long as you want" (giữ bao lâu tùy bạn) và bị xóa trong vòng một giờ sau khi bạn xóa chúng. Việc xử lý diễn ra trên máy chủ ở EU qua TLS, và công ty có chứng nhận ISO/IEC 27001. Đó là một hệ thống vững chắc. Nhưng nó vẫn là tải lên: trong ít nhất một giờ, một bản sao tài liệu của bạn nằm trên máy tính của người khác.

Các công cụ của cutbg đọc PDF trong trình duyệt của bạn và dựng tệp mới ngay tại đó. Không có gì được gửi lên máy chủ, nên chẳng có lịch xóa nào cần phải tin. Bạn có thể tự kiểm tra bằng cách mở một công cụ, bật chế độ máy bay rồi chạy thử.
