---
title: Cách xoay PDF và lưu lại vĩnh viễn
updated: 2026-11-13
---

### Vì sao trang bạn xoay cứ bị trở lại như cũ

Có hai việc khác nhau mà một ứng dụng PDF có thể gọi là "xoay":

- **Xoay khung nhìn.** Ứng dụng chỉ xoay trang trên màn hình của bạn. Tệp không thay đổi gì, nên lần sau bạn (hoặc người khác) mở ra, trang lại nằm ngang.
- **Xoay chính trang.** Mỗi trang trong PDF có một mục `/Rotate`, là một con số luôn là bội số của 90. Nó cho mọi trình đọc biết phải xoay trang thế nào trước khi hiển thị. Đổi con số đó, lưu lại, và hướng mới sẽ đi theo tệp đến bất cứ đâu.

Khi người ta nói "tôi đã xoay rồi mà không lưu được", gần như lúc nào ứng dụng cũng đã làm việc thứ nhất. Công cụ này làm việc thứ hai. Nó đặt `/Rotate` cho các trang và ghi ra một tệp mới, `rotated.pdf`.

### Cách công cụ hoạt động

1. Thả một tệp PDF vào ô phía trên. Số trang hiện ra và tệp được xử lý ngay với mặc định **90° sang phải**.
2. Chọn hướng khác trong menu nếu cần: **90° sang phải**, **180°** hoặc **90° sang trái**. Mỗi lựa chọn đều làm lại từ tệp gốc của bạn, nên chuyển từ 90° sang 180° sẽ cho tổng cộng 180°, chứ không phải 270°.
3. Tải `rotated.pdf` về.

Vài chi tiết quan trọng:

- **Mọi trang đều xoay cùng một hướng.** Công cụ hiện chưa chọn được từng trang riêng lẻ (xem bên dưới để sửa một trang).
- **Góc xoay được cộng thêm vào góc đang có.** Nếu một trang vốn được lưu ở 90° và bạn chọn 90° sang phải, nó sẽ thành 180°. Đó là điều bạn muốn khi trình xem hiển thị trang bị ngang: cứ xoay theo hướng nó đang sai.
- **Không có gì bị kết xuất lại.** Chỉ con số góc xoay thay đổi. Chữ vẫn bôi chọn được, bản scan giữ nguyên độ phân giải, và bạn không mất chút chất lượng nào.

### Những gì được giữ lại trong tệp đã xoay

Công cụ chỉnh sửa trực tiếp PDF của bạn thay vì dựng lại, nên giữ được nhiều thứ hơn so với hầu hết các thao tác chỉnh sửa PDF khác:

| Thành phần của PDF | Sau khi xoay |
|---|---|
| Chữ, hình ảnh, đồ họa vector | Không đổi |
| Dấu trang (mục lục bên) | Được giữ |
| Trường biểu mẫu điền được | Được giữ |
| Nhãn trang (i, ii, iii…) | Được giữ |
| Tiêu đề và tác giả | Được giữ |
| Trường "Producer" | Đổi thành pdf-lib, thư viện lưu tệp |
| Chữ ký số | **Không còn hợp lệ.** Toàn bộ tệp được ghi lại, nên các byte đã ký bị thay đổi |

Nếu tài liệu cần chữ ký hợp lệ, hãy xoay trước rồi ký sau. Bạn có thể ký sau đó bằng [Ký PDF](/sign-pdf) nếu chữ ký vẽ tay là đủ.

PDF đã mã hóa bị từ chối kèm thông báo rõ ràng. Điều này bao gồm cả tệp mở được không cần mật khẩu nhưng có hạn chế "không cho chỉnh sửa", vì chúng cũng được mã hóa. Hãy in tệp ra một PDF mới trước, nhưng lưu ý: khi in sẽ mất liên kết, dấu trang và trường biểu mẫu.

### Các ứng dụng khác thực sự làm gì

| Ứng dụng | Nút xoay của nó làm gì |
|---|---|
| **Adobe Acrobat Reader (miễn phí)** | Chỉ xoay khung nhìn. Chính các câu trả lời trên diễn đàn của Adobe nói rằng xoay vĩnh viễn cần Acrobat trả phí (Organize Pages). |
| **Preview trên Mac** | Xoay chính các trang. Nhấn Xoay (Option-click để xoay sang phải). Với nhiều trang, chọn chúng trong Xem → Hình thu nhỏ trước. Preview tự động lưu thay đổi. |
| **Ứng dụng Tệp trên iPhone/iPad** | Mở PDF, vuốt từ mép trái vào để hiện ảnh thu nhỏ, nhấn giữ một trang và chọn Xoay trái hoặc Xoay phải. Thao tác áp dụng cho trang đó. |
| **Trình xem PDF của trình duyệt (Chrome, Edge, Firefox)** | Cách hoạt động tùy trình duyệt và phiên bản. Hãy coi là chỉ xoay khung nhìn cho đến khi phép thử mở lại bên dưới chứng minh điều ngược lại. |

Trên Mac hoặc iPhone có thể bạn hoàn toàn không cần công cụ này, và các ứng dụng đó xoay được từng trang riêng, điều mà công cụ này không làm được.

### Kiểm tra xem góc xoay đã thực sự được lưu chưa

Đừng tin vào màn hình ngay sau khi xoay. Hãy làm ba phép kiểm tra sau trên tệp đã tải về:

1. **Đóng rồi mở lại** trong cùng ứng dụng. Nếu chỉ xoay khung nhìn thì đến lúc này đã mất.
2. **Mở trong một ứng dụng khác**, như trình duyệt nếu bạn đã dùng trình đọc trên máy tính, hoặc ngược lại. Ứng dụng nào cũng đọc `/Rotate` theo cùng một cách.
3. **Gửi cho chính mình** và mở trên điện thoại. Nếu ở đó trang đứng thẳng, thì với người nhận nó cũng sẽ đứng thẳng.

Nếu tệp hiển thị đúng ở cả ba nơi, bạn đã xong.

### Chỉ một số trang bị nằm ngang

Máy scan thường làm lẫn lộn: phần lớn trang đứng thẳng, vài trang bảng biểu khổ ngang bị xoay nghiêng. Vì công cụ này xoay mọi trang, đây là cách xử lý:

1. Trong [Tách PDF](/split-pdf), trích xuất các trang bị nằm ngang thành tệp riêng (và phần còn lại thành tệp khác, hoặc theo từng khoảng).
2. Chỉ xoay tệp đó ở đây.
3. Ghép các phần lại bằng [Gộp PDF](/merge-pdf). Kiểm tra thứ tự tệp trong danh sách trước khi tải về.

Trên Mac hoặc iPhone, sửa những trang đó trong Preview hoặc Tệp như mô tả ở trên sẽ nhanh hơn.

### Khắc phục sự cố

- **Trang bị lộn ngược.** Chạy lại `rotated.pdf` với 180°, hoặc làm lại từ tệp gốc với hướng ngược lại.
- **Ở đây trông ổn nhưng sang ứng dụng khác lại bị ngang.** Có lẽ bạn đang xem tệp gốc, không phải `rotated.pdf`. Kiểm tra tên tệp trong thư mục Tải xuống.
- **Số trang bị nằm ở cạnh bên.** Hãy xoay trước, rồi dùng [Thêm số trang vào PDF](/add-page-numbers). Công cụ đặt số dựa trên cách trang hiển thị sau khi xoay, nên số sẽ nằm ở phía dưới trang như bạn nhìn thấy.
