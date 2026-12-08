---
title: PDF sang JPG, kèm độ phân giải đằng sau mỗi mức chất lượng
updated: 2026-11-13
---

### Bạn nhận được gì

Mỗi trang của PDF được kết xuất thành một ảnh, JPG hoặc PNG. Một trang thì tải về thành một ảnh duy nhất. Từ hai trang trở lên thì nhận về `pages.zip`, với tên tệp theo tên PDF của bạn: `report-page-1.jpg`, `report-page-2.jpg`, cứ thế tiếp tục. Khung kết quả cho xem trước sáu trang đầu, để bạn kiểm tra trước khi tải về.

Công cụ biến **toàn bộ trang** thành ảnh, cả chữ lẫn hình. Nó không trích xuất các ảnh nhúng bên trong PDF ở độ phân giải gốc của chúng.

### "Tiêu chuẩn", "Cao" và "Tối đa" nghĩa là gì

Trang PDF được đo bằng point, 72 point mỗi inch. Mức chất lượng nhân con số đó lên, nên mỗi mức tương ứng một DPI cố định:

| Mức | DPI | Trang US Letter | Trang A4 |
|---|---|---|---|
| Tiêu chuẩn | 72 | 612 × 792 px | 595 × 841 px |
| **Cao** (mặc định) | 144 | 1224 × 1584 px | 1190 × 1683 px |
| Tối đa | 216 | 1836 × 2376 px | 1785 × 2525 px |

Nên chọn mức nào:

- **Tiêu chuẩn (72 DPI):** ảnh thu nhỏ, xem trước trong tin nhắn hay trên slide, hoặc xem nhanh một trang trên điện thoại. Chữ nhỏ sẽ bị mờ.
- **Cao (144 DPI):** lựa chọn hằng ngày. Chữ thân bài đọc rõ khi xem toàn màn hình, phù hợp với biểu mẫu tải lên yêu cầu "ảnh chụp giấy tờ" và để dán một trang vào bài thuyết trình.
- **Tối đa (216 DPI):** phóng to chữ nhỏ, bảng biểu và bản vẽ, cắt riêng một phần của trang, hoặc in ở nhà với kích thước vừa phải.

Không có tùy chọn 300 DPI. Để in chuyên nghiệp, hãy gửi chính tệp PDF. Nó in ra sắc nét hơn bất kỳ ảnh nào tạo từ nó.

Đổi định dạng hoặc chất lượng sẽ kết xuất lại toàn bộ tài liệu ngay lập tức.

### JPG hay PNG?

JPG được lưu ở chất lượng 92, mức cao mà nhiễu nén khó nhận ra. PNG không mất dữ liệu. Không định dạng nào giữ vùng trong suốt: cả hai đều có nền trang trắng như trình đọc PDF hiển thị.

Chúng tôi đo cả hai định dạng trên hai loại trang, trong Chromium với cùng đoạn mã kết xuất mà trang này dùng. Một là trang chữ đánh máy dày đặc, hai là bản scan kiểu văn phòng ở 300 DPI, cả hai đều khổ US Letter:

| Mức | Trang chữ: JPG | Trang chữ: PNG | Trang scan: JPG | Trang scan: PNG |
|---|---|---|---|---|
| Tiêu chuẩn | 196 KB | 209 KB | 163 KB | 835 KB |
| Cao | 532 KB | 537 KB | 561 KB | 3,1 MB |
| Tối đa | 970 KB | 932 KB | 1,4 MB | 6,9 MB |

Kết luận:

- Với **bản scan và trang ảnh chụp**, JPG nhỏ hơn 4 đến 6 lần mà không thấy khác biệt. Hãy dùng JPG.
- Với **chữ, biểu đồ và ảnh chụp slide**, dung lượng gần như nhau, và PNG giữ nét chữ sắc hoàn hảo. Hãy chọn PNG nếu bạn sẽ chỉnh sửa hoặc phóng to ảnh. [PDF sang PNG](/pdf-to-png) là cùng công cụ chuyển đổi nhưng xuất ra PNG.
- Hầu hết biểu mẫu tải lên yêu cầu "chỉ JPG" đều chấp nhận JPG mức Cao. Nếu biểu mẫu giới hạn dung lượng, hãy so với bảng trên. Một ảnh JPG mức Cao của một trang tài liệu bình thường thường dưới 1 MB khá nhiều.

### Chỉ chuyển một số trang

Công cụ luôn chuyển đổi mọi trang. Để lấy một trang trong tài liệu dài, trước tiên hãy cắt nó ra bằng [Tách PDF](/split-pdf) (dùng *Trích xuất trang*, gõ số trang), rồi chuyển đổi tệp nhỏ đó. Cách này cũng nhanh hơn, vì một tài liệu 200 trang ở mức Tối đa có thể mất khá lâu trong trình duyệt, nhất là trên điện thoại.

### Để có kết quả sạch đẹp

- **Chữ trong ảnh bị mờ?** Chuyển sang Tối đa, hoặc kiểm tra xem PDF có phải vốn là bản scan độ phân giải thấp không. Kết xuất không thể thêm chi tiết vốn không có.
- **Ảnh bị nằm ngang?** Trang giữ đúng góc xoay như trong trình đọc PDF của bạn. Hãy sửa PDF bằng [Xoay PDF](/rotate-pdf) trước, hoặc xoay ảnh sau đó bằng [Xoay & Lật ảnh](/rotate-image).
- **"Không thể hiển thị trang N."** Trình duyệt giới hạn kích thước ảnh (khoảng 16,7 megapixel trên iPhone). Các trang quá khổ như poster, bản đồ và bản vẽ CAD được tự động thu nhỏ cho vừa. Nếu vẫn có trang lỗi, thiết bị đã hết bộ nhớ. Hãy thử mức thấp hơn hoặc dùng máy tính.
- **PDF có mật khẩu?** Không mở được ở đây. Mở nó bằng mật khẩu trong trình đọc của bạn, lưu một bản sao không khóa bằng In → Lưu dưới dạng PDF, rồi chuyển đổi bản đó.
- **Thiếu phông chữ hoặc ký tự lạ?** Bộ kết xuất đi kèm phông chữ tiêu chuẩn và bảng ký tự châu Á, nên tài liệu tiếng Trung, Nhật hoặc Hàn hiển thị đúng ngay cả khi phông chữ không được nhúng.

### Trên điện thoại

Trên iPhone, tệp tải về nằm ở Tệp → Tải về. Chạm vào tệp ZIP ở đó để giải nén, rồi chia sẻ ảnh sang Ảnh nếu bạn muốn chúng có trong thư viện. Trên Android, mọi thứ vào thư mục Tải xuống.

### Chiều ngược lại

Đã chỉnh sửa ảnh và cần lại PDF? [JPG sang PDF](/jpg-to-pdf) ghép chúng lại, mỗi ảnh một trang. Để làm nhỏ một PDF nhiều bản scan mà không chuyển đổi, hãy dùng [Nén PDF](/compress-pdf).
