---
title: "Mã QR không bao giờ hết hạn: các loại mã, kích thước in và bên trong mã có gì"
updated: 2026-11-30
---

### Công cụ tạo được những gì

Chọn một loại, điền vào các ô và bản xem trước sẽ vẽ lại ngay khi bạn gõ. Có sáu loại:

- **Liên kết** — một địa chỉ web. Nếu bạn gõ `example.com` mà không có `https://`, phần này sẽ được thêm giúp bạn; nếu không, camera của nhiều điện thoại sẽ hiển thị mã như văn bản thường thay vì đề nghị mở nó.
- **Văn bản** — mọi thứ còn lại, được mã hóa đúng như bạn gõ: một ghi chú, một số sê-ri, một tin nhắn ngắn.
- **Wi-Fi** — tên mạng, mật khẩu và kiểu bảo mật. Điện thoại sẽ đề nghị kết nối vào mạng mà không ai phải gõ mật khẩu.
- **Liên hệ** — một danh thiếp liên hệ (vCard 3.0): tên, điện thoại, email, công ty, chức danh, trang web, địa chỉ. Điện thoại sẽ đề nghị lưu thành liên hệ mới.
- **Email** — mở một email mới đã điền sẵn địa chỉ, và nếu muốn, cả tiêu đề lẫn nội dung.
- **SMS** — mở một tin nhắn gửi đến một số điện thoại, có thể kèm nội dung viết sẵn.

Bạn có thể tải về **PNG** (1024 × 1024 px) hoặc **SVG**, loại giữ nét ở mọi kích thước. Bạn có thể đổi màu mã và màu nền, lề và mức sửa lỗi, và thêm logo ở giữa.

Những gì công cụ không làm, để bạn khỏi mất công tìm:

- **Không có mã động.** Bạn không thể đổi nơi mã trỏ đến sau khi đã in (lý do ở bên dưới).
- **Không có thống kê lượt quét.** Không ai đếm lượt quét — không phải chúng tôi, cũng không có liên kết theo dõi nào.
- **Không tạo hàng loạt** hàng trăm mã từ một bảng tính. Mỗi lần một mã.

### Mã tĩnh và mã động: vì sao các mã này không bao giờ hết hạn

Có hai loại mã QR. Mã **tĩnh** chứa chính nội dung: liên kết, mật khẩu Wi-Fi hay danh thiếp liên hệ được ghi thẳng vào họa tiết đen trắng. Mã **động** chứa một liên kết rút gọn đến một dịch vụ, và dịch vụ đó chuyển hướng tới địa chỉ thật của bạn. Chính bước chuyển hướng đó cho phép bạn sửa đích đến về sau và đếm lượt quét — và cũng chính vì nó mà mã ngừng hoạt động nếu dịch vụ đóng cửa, hoặc nếu bản dùng thử miễn phí kết thúc và việc chuyển hướng bị tắt.

Mọi mã ở đây đều là mã tĩnh. Không có gì nằm giữa mã và nội dung của nó, nên mã còn dùng được chừng nào nội dung còn tồn tại: mã liên kết hoạt động khi trang còn trực tuyến, mã Wi-Fi hoạt động cho đến khi bạn đổi mật khẩu. Mặt trái là một lỗi gõ sẽ nằm đó mãi. Hãy quét bản xem trước bằng điện thoại trước khi in hàng loạt.

### Bên trong mỗi loại mã thực sự có gì

Các định dạng là định dạng chuẩn mà camera điện thoại hiểu được, nên bạn có thể kiểm tra mã chứa gì:

| Loại | Được mã hóa thành |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Liên hệ | `BEGIN:VCARD` … `END:VCARD`, phiên bản 3.0 |
| Email | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

Vài chi tiết giúp mã quét đúng:

- Trong mã Wi-Fi, các ký tự `\ ; , : "` trong tên mạng hoặc mật khẩu được thoát bằng dấu gạch chéo ngược. Nếu không, một mật khẩu như `cafe;2024` sẽ bị cắt ở dấu chấm phẩy, và điện thoại sẽ thử sai mật khẩu.
- **Mạng ẩn** thêm `H:true` để điện thoại tìm một mạng không phát tên của nó.
- Mạng mở (bảo mật "Không có") hoàn toàn không có mật khẩu.
- Các ô liên hệ để trống sẽ được bỏ qua, giúp mã nhỏ hơn. Dấu cách, gạch ngang và dấu ngoặc bị xóa khỏi số điện thoại.

### Mã lớn đến mức nào

Bạn mã hóa càng nhiều thì mã càng cần nhiều ô vuông (module). Số đo trên chính công cụ này:

| Nội dung | Dung lượng | L | M | Q | H |
|---|---|---|---|---|---|
| Liên kết ngắn | 23 byte | 25 | 25 | 29 | 29 |
| Liên kết trang | 39 byte | 29 | 29 | 33 | 37 |
| Liên kết có tham số theo dõi | 108 byte | 41 | 45 | 49 | 57 |
| Mạng Wi-Fi | 44 byte | 29 | 33 | 33 | 37 |
| Liên hệ có tên, công ty, điện thoại, email, trang web | 157 byte | 49 | 53 | 61 | 69 |

Các con số là số module trên mỗi cạnh, không tính lề. Một mã chứa được tối đa 2.953 byte ở mức L và 1.273 byte ở mức H. Vượt quá mức đó, công cụ sẽ báo dữ liệu quá dài.

Chữ ngoài bảng chữ cái Latinh chiếm nhiều chỗ hơn: một ký tự tiếng Thái hay tiếng Nhật là 3 byte, nên một câu tiếng Thái tạo ra mã dày đặc hơn một câu tiếng Anh cùng độ dài.

### In ấn: kích thước, lề, độ tương phản

**Quy tắc ước lượng 10:1.** Điện thoại có thể quét từ khoảng cách gấp chừng mười lần chiều rộng của mã. Mã được quét từ 30 cm (danh thiếp, thực đơn) cần khoảng 3 cm; từ 1 m (áp phích), khoảng 10 cm; từ 3 m (cửa kính cửa hàng), khoảng 30 cm. Đó là mức tối thiểu. Khi thiếu sáng hoặc với điện thoại đời cũ, hãy in to hơn.

**Kích thước module quan trọng hơn kích thước mã.** Ở chiều rộng 3 cm, một mã liên kết 29 module có module khoảng 1 mm, rất an toàn. Một danh thiếp liên hệ 69 module ở mức H chỉ còn module khoảng 0,43 mm, sát giới hạn với máy in rẻ tiền. Nếu mã liên hệ ra quá dày, hãy bỏ các ô không cần, giảm mức sửa lỗi hoặc in to hơn.

**PNG hay SVG.** PNG rộng 1024 px, đủ cho màn hình và cho bản in đến khoảng 8,7 cm ở 300 dpi. Với kích thước lớn hơn, hoặc khi nhà in yêu cầu file vector, hãy dùng SVG.

**Chừa lề.** Tiêu chuẩn yêu cầu một viền trống rộng bốn module quanh mã, và đó là mặc định ở đây. Máy quét dựa vào nó để tìm cạnh của mã. Cắt mất lề, hoặc đặt chữ hay khung sát vào mã, là lý do phổ biến khiến mã in ra không quét được. Chỉ đặt lề về 0 nếu bạn sẽ tự chừa khoảng trắng trong bố cục.

**Tối trên nền sáng.** Máy quét so sánh độ sáng, không phải sắc màu. Công cụ sẽ cảnh báo khi mã sáng hơn nền (mã đảo màu mà nhiều máy quét không đọc được) hoặc khi độ tương phản dưới 3:1. Mã xanh navy trên nền trắng thì ổn. Mã xanh dương trung bình trên nền xám trung bình thì không, dù bằng mắt bạn thấy vẫn đọc được.

### Sửa lỗi và logo

Sửa lỗi là dữ liệu dự phòng giúp máy quét dựng lại phần mã bị hỏng hoặc bị che: khoảng **7% ở mức L, 15% ở M, 25% ở Q và 30% ở H**. Sửa lỗi càng nhiều thì mã càng dày. M là mặc định vì nó chịu được hao mòn thông thường mà không làm mã quá dày đặc.

Khi bạn thêm logo, logo chiếm 20% chiều rộng của mã và nằm trên một tấm nền cùng màu nền. Khi đó mức sửa lỗi chuyển sang **H** và giữ nguyên cho đến khi bạn xóa logo. Logo được cắt thành hình vuông từ chính giữa. Một logo có nền riêng thường trông đẹp hơn nếu trước đó bạn [xóa phông nền](/remove-background) hoặc làm một [phiên bản tròn](/circle-crop).

Logo dùng hết một phần "ngân sách" sửa lỗi, nên phần còn lại cho vết bẩn, nếp gấp và lóa sáng sẽ ít hơn. Luôn quét thử mã đã in, không chỉ trên màn hình.

### Quyền riêng tư

Mọi thứ diễn ra trong trình duyệt của bạn. Mật khẩu Wi-Fi, số điện thoại và liên kết không được gửi đi đâu cả: không có máy chủ nào tạo mã và không có tài khoản.

Để đặt nhiều mã lên một trang in, hãy tải chúng về dưới dạng PNG rồi ghép lại bằng [chuyển ảnh sang PDF](/image-to-pdf).
