---
title: "Cắt ảnh hình tròn: PNG tròn, nền trong suốt và kích thước ảnh đại diện"
updated: 2026-11-13
---

### Công cụ tạo ra gì

Thả một ảnh vào và bạn nhận được **PNG hình tròn với các góc trong suốt**. Không có tùy chỉnh nào: công cụ lấy hình vuông lớn nhất ở giữa ảnh, cắt một hình tròn từ đó với viền mịn (khử răng cưa), và làm trong suốt hoàn toàn mọi thứ bên ngoài hình tròn.

- **Kích thước:** đường kính bằng cạnh ngắn của ảnh. Ảnh điện thoại 4032 × 3024 thành 3024 × 3024; ảnh chụp màn hình 1080 × 1920 thành 1080 × 1080. Không có gì bị phóng to hay thu nhỏ.
- **Định dạng:** luôn là PNG, dù bạn tải lên gì (JPG, PNG, WebP, HEIC…), vì chỉ PNG giữ được các góc trong suốt.
- **Tên:** tên gốc kèm `-circle`, ví dụ `me-circle.png`.
- **Ảnh rất lớn** (trên khoảng 16,7 megapixel) được thu nhỏ trước, vì trình duyệt không vẽ được canvas lớn hơn. Sẽ có ghi chú báo khi điều đó xảy ra.

### Khi chủ thể không nằm giữa

Hình tròn luôn được căn giữa, nên khuôn mặt ở gần mép một ảnh nhóm sẽ bị cắt mất. Sửa bằng hai bước:

1. Mở ảnh trong [Cắt ảnh](/crop-image), chọn **1:1**, và kéo hình vuông sao cho khuôn mặt nằm giữa và có khoảng trống xung quanh.
2. Thả hình vuông đó vào đây. Vì nó đã vuông, hình tròn sẽ chạm đủ bốn cạnh vùng chọn của bạn — bạn đóng khung thế nào thì nhận được đúng như vậy.

Mọi thứ ở các góc hình vuông sẽ biến mất. Với ảnh chụp đầu và vai, hãy giữ đỉnh tóc và cằm nằm hẳn bên trong khung.

### Bạn có thực sự cần một tệp hình tròn?

Với hồ sơ mạng xã hội thì thường là không. Hầu hết nền tảng nhận ảnh tải lên **hình vuông** và tự áp mặt nạ riêng (hình tròn, hoặc hình vuông bo góc ở một số ứng dụng) khi hiển thị. Tải PNG tròn trong suốt lên đó chẳng được lợi gì và còn có thể gây ra vấn đề về nền được mô tả ở dưới.

PNG hình tròn là lựa chọn đúng khi *bạn* kiểm soát bố cục và không có gì tự áp mặt nạ cho bạn: chữ ký email, slide, tài liệu, trang "đội ngũ của chúng tôi", sticker và huy hiệu.

### Yêu cầu chính thức về ảnh đại diện (kiểm tra vào tháng 11 năm 2026)

Lấy từ trang trợ giúp của chính từng nền tảng. Nơi nào nền tảng không công bố kích thước pixel, chúng tôi không đoán.

| Nền tảng | Yêu cầu kích thước | Giới hạn tệp | Định dạng |
|---|---|---|---|
| LinkedIn (ảnh hồ sơ) | 400 × 400 đến 7680 × 4320 px | 8 MB | PNG, JPG (không nhận GIF) |
| LinkedIn (logo Trang công ty) | khuyến nghị 400 × 400, tối thiểu 268 × 268 | 3 MB | PNG, JPEG |
| X (Twitter) | khuyến nghị 400 × 400 | 2 MB | JPEG, GIF, PNG |
| YouTube | hiển thị ở 98 × 98 px | 15 MB | JPG, GIF, BMP, PNG (không nhận GIF động) |
| Trang Facebook | tải lên 320 × 320; hiển thị ở 176 × 176 (máy tính), 196 × 196 (điện thoại) | — | — |
| Slack | tối thiểu 512 × 512, tối đa 1024 × 1024 | — | — |
| GitHub | khuyến nghị khoảng 500 × 500, dưới 3000 × 3000 | 1 MB | PNG, JPG, GIF |

Hai điểm thực tế rút ra từ bảng này. Slack yêu cầu tối thiểu 512 × 512, nên ảnh đại diện tròn cắt từ ảnh 400 px là quá nhỏ ở đó. Và giới hạn 1 MB của GitHub rất dễ bị vượt với PNG tròn kích thước đầy đủ: một hình tròn độ phân giải đầy đủ cắt từ ảnh điện thoại, lưu dạng PNG, gần như chắc chắn nặng hơn 1 MB, nên hãy thu nhỏ bằng [Thay đổi kích thước ảnh](/resize-image) trước.

### Vì sao ảnh đại diện trong suốt lại hiện nền trắng hoặc đen

Bạn đã tạo được một PNG tròn hoàn hảo, tải lên, và giờ phía sau hình tròn lại có một ô vuông trắng hoặc đen. Các nguyên nhân thường gặp:

- **Nền tảng đã chuyển nó sang JPEG.** Các dịch vụ thường lưu lại ảnh đại diện được tải lên để tiết kiệm dung lượng, và JPEG không lưu được vùng trong suốt. Các góc trong suốt buộc phải được tô bằng *một màu nào đó*, và kết quả tùy phần mềm: có nơi tô trắng, có nơi tô đen. Chúng tôi đã thử bộ mã hóa JPEG có sẵn của trình duyệt: các góc trong suốt ra màu đen (`#040000`).
- **Nền tảng hiển thị nền riêng của họ.** Nếu khung ảnh đại diện là hình vuông bo góc hoặc ứng dụng vẽ ảnh của bạn lên một ô có màu, các góc trong suốt sẽ để lộ màu đó.
- **Do trình xem, không phải do tệp.** Một số thư viện ảnh, bản xem trước trong chat và trình quản lý tệp vẽ vùng trong suốt trên nền đen, xám hoặc trắng. Tệp vẫn trong suốt; hãy đặt nó lên một trang hoặc mở trong trình duyệt để kiểm tra.

Cách sửa thì như nhau trong mọi trường hợp: cho các góc một màu thật. Chạy ảnh qua [Xóa nền ảnh](/remove-background), chọn một màu nền đơn sắc ở đó, rồi hoặc tải trực tiếp hình vuông đó lên, hoặc cắt hình tròn sau đó. Khi ấy nền tảng không còn gì để tô nữa.

### PNG hay JPG cho ảnh đại diện tròn?

| | PNG (định dạng công cụ này xuất ra) | JPG |
|---|---|---|
| Góc trong suốt | Được giữ | Không thể — các góc bị tô một màu đặc |
| Dung lượng với ảnh chụp | Lớn | Nhỏ hơn vài lần |
| Phù hợp nhất cho | Chữ ký, slide, trang web có nền màu | Nền tảng vốn đã tự cắt thành hình tròn |

Nếu bạn cần JPG — chẳng hạn vì giới hạn tải lên khắt khe — hãy chuyển đổi bằng [PNG sang JPG](/convert-image): các góc sẽ thành màu trắng, không nhìn thấy trên trang trắng nhưng hiện thành ô vuông trắng trên nền tối hoặc nền màu. Trên website nền tối, hãy ưu tiên PNG.

### Để có kết quả sắc nét

Ảnh đại diện hiển thị nhỏ, nhưng màn hình mật độ điểm ảnh cao hiển thị chúng gấp hai đến ba lần kích thước pixel danh nghĩa. Hãy bắt đầu từ ảnh có ít nhất 400–500 px chi tiết thật quanh khuôn mặt. Vì công cụ này không bao giờ phóng to, ảnh nguồn nhỏ và mờ vẫn sẽ nhỏ — kết quả không thể sắc nét hơn phần giữa của ảnh gốc.

Với ảnh hồ sơ vuông đúng kích thước cho mạng xã hội, hãy dùng [mẫu Ảnh đại diện](/resize-image) (400 × 400) thay vì hình tròn; với các biểu tượng nhỏ dạng tròn, xem [Emoji Discord](/resize-image) (128 × 128) hoặc [Trình tạo favicon](/favicon-generator).
