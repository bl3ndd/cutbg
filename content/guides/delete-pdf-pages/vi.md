---
title: Cách xóa trang khỏi PDF mà không cần Acrobat
updated: 2026-11-13
---

### Cách hoạt động

1. Thả một tệp PDF vào ô phía trên. Bạn sẽ thấy tệp có bao nhiêu trang.
2. Trong ô **Xóa trang**, gõ những trang muốn bỏ, ví dụ `2,5-7`.
3. Nhấn **Xóa trang**. Công cụ dựng một PDF mới từ mọi trang bạn không liệt kê và cho biết còn lại bao nhiêu trang.
4. Tải `edited.pdf` về. Tệp gốc của bạn vẫn nguyên vẹn.

Số trang được đếm từ 1, giống như ô số trang trong trình đọc PDF của bạn. Con số đó không phải lúc nào cũng trùng với số in ở chân trang.

### Cách gõ các trang cần xóa

| Mục đích | Gõ (trong tệp 20 trang) |
|---|---|
| Bỏ trang bìa | `1` |
| Bỏ trang cuối | `20` |
| Bỏ ba trang đầu và trang cuối | `1-3,20` |
| Bỏ trang trắng sau mỗi chương | `6,11,17` |
| Bỏ một đoạn ở giữa | `8-12` |

Cách ô nhập đọc dữ liệu của bạn:

- Khoảng trắng không quan trọng, thứ tự cũng vậy (`7,2` giống hệt `2,7`). Khoảng gõ ngược, như `7-5`, vẫn được hiểu là trang 5 đến 7.
- Liệt kê một trang hai lần cũng không sao. Nó chỉ bị xóa một lần.
- Số trang vượt quá trang cuối sẽ báo lỗi kèm khoảng hợp lệ, nên bạn không bao giờ nhận về một tệp sửa dở dang.
- Bạn không thể xóa tất cả các trang. Hãy giữ lại ít nhất một trang.

### Xóa trang trắng

Công cụ không tự phát hiện trang trắng. Bạn phải cho nó biết trang nào cần bỏ. Cách nhanh để tìm là dải ảnh thu nhỏ trong trình đọc: trong Preview, chọn Xem → Hình thu nhỏ. Trong Acrobat Reader hoặc trình xem của trình duyệt, mở thanh bên. Ghi lại số của các trang trống, rồi gõ chúng thành danh sách.

Máy scan quét hai mặt thường thêm một mặt sau trống sau mỗi tờ. Với bản scan 10 tờ, các trang đó rơi vào trang chẵn, nên danh sách là `2,4,6,8,10,12,14,16,18,20`. Tuy vậy hãy kiểm tra ảnh thu nhỏ trước. Một mặt sau chỉ có một dòng chữ trông vẫn như trang trắng ở kích thước thu nhỏ.

### Dấu trang, liên kết và biểu mẫu sẽ ra sao

Tệp mới được dựng chỉ từ những trang bạn giữ, chứ không phải bằng cách cắt trang ra khỏi tệp cũ. Cách này cho kết quả gọn gàng, nhưng những gì thuộc về toàn bộ tài liệu sẽ không được mang theo:

| Thành phần của PDF | Trong `edited.pdf` |
|---|---|
| Nội dung trang: chữ, hình ảnh, bản scan | Không đổi, chữ vẫn bôi chọn được |
| Kích thước và hướng trang | Không đổi, theo từng trang |
| Dấu trang (mục lục bên) | Bị xóa, kể cả những dấu trỏ tới trang bạn giữ |
| Liên kết bấm được tới trang khác | Ngừng hoạt động, kể cả khi trang đích vẫn còn |
| Liên kết tới website | Vẫn hoạt động |
| Trường biểu mẫu điền được | Không còn là biểu mẫu hoạt động. Các ô có thể vẫn hiện nội dung đã gõ |
| Nhãn trang (i, ii, iii…) | Bị xóa. Trình xem chỉ đếm 1, 2, 3 |
| Tiêu đề và tác giả | Bị xóa |
| Chữ ký số | Mất. Hãy ký lại tài liệu đã rút gọn nếu cần |

Nếu bạn cần giữ biểu mẫu hoạt động hoặc dấu trang, hãy xóa trang trong Preview hoặc Acrobat. Các ứng dụng đó chỉnh sửa trực tiếp tài liệu hiện có.

### Xóa trang không phải là che thông tin

Những trang bạn xóa sẽ không xuất hiện trong kết quả. Nhưng công cụ sao chép mọi thứ mà các trang được giữ tham chiếu tới, nên có một điểm cần lưu ý. Nếu một trang được giữ có **liên kết bấm được tới trang bạn đã xóa**, như một mục trong mục lục, dữ liệu của trang đã xóa đó có thể bị chép vào tệp dưới dạng phần thừa ẩn. Nó không hiện trong trình đọc nào, nhưng ai đó lục lọi nội dung thô của tệp có thể tìm thấy.

Vì vậy nếu bạn xóa trang *chính vì* chúng là thông tin mật, và tài liệu có liên kết nội bộ (trang mục lục, liên kết "xem trang 12"), đừng chỉ xóa ở đây. Hãy tạo một bản sao phẳng trước bằng In → Lưu dưới dạng PDF, rồi xóa trang từ bản sao đó. Với nội dung mật nằm *trên* một trang bạn giữ lại, bạn cần che thông tin thực sự (redaction), không phải xóa trang.

### Làm bằng công cụ có sẵn trên thiết bị

- **Mac (Preview):** Xem → Hình thu nhỏ, chọn các trang (Command-click để chọn nhiều), nhấn Delete. Preview tự động lưu thay đổi, nên hãy nhân bản tệp trước nếu muốn giữ bản gốc.
- **iPhone/iPad (Tệp):** mở PDF, vuốt từ mép trái vào để hiện ảnh thu nhỏ, nhấn giữ một trang rồi chạm Xóa.
- **Windows:** không có trình chỉnh sửa trang tích hợp sẵn. Mẹo phổ biến là **In → Microsoft Print to PDF** và chỉ chọn những trang bạn muốn trong phạm vi trang. Cách này dùng được với tài liệu đơn giản, nhưng bản in sẽ mất liên kết, dấu trang và trường điền được, giống như công cụ này.

### Xóa, tách hay trích xuất?

- Bỏ vài trang và giữ lại một tệp: công cụ này.
- Chỉ giữ vài trang trong số rất nhiều trang: gõ những trang bạn *giữ* trong [Tách PDF](/split-pdf) (Trích xuất trang) dễ hơn là liệt kê mọi trang bạn bỏ đi.
- Chia một tệp thành nhiều tệp nhỏ hơn: cũng là [Tách PDF](/split-pdf).
- Sửa trang bị nằm ngang thay vì xóa chúng: [Xoay PDF](/rotate-pdf).

### Tệp bị khóa

Nếu PDF đã mã hóa, công cụ báo cho bạn ngay khi bạn chọn tệp, trước khi bạn gõ gì. Điều này áp dụng cả với tệp mở được không cần mật khẩu nhưng chặn chỉnh sửa. Hãy mở tệp trong một trình đọc hiển thị được nó, in ra một PDF mới, và xóa trang từ bản sao đó.

### Tệp có nhỏ đi không?

Thường là có, vì chỉ những phông chữ và hình ảnh mà các trang còn lại dùng mới được chép sang. Tuy nhiên điều đó phụ thuộc vào cách bản gốc được tạo ra, nên hãy kiểm tra dung lượng trước khi trông cậy vào nó. Nếu tệp vẫn quá nặng để gửi email, hãy chạy tiếp qua [Nén PDF](/compress-pdf).
