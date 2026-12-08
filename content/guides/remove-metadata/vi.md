---
title: Siêu dữ liệu ảnh — những gì bị ẩn bên trong và cách xóa
updated: 2026-11-13
---

### Một bức ảnh điện thoại thật mang theo những gì

Đây là một ảnh JPG chụp đường phố thật từ iPhone 13 Pro, đọc bằng ExifTool:

- **14 thẻ GPS**: vĩ độ và kinh độ, cộng với độ cao (27,8 m), hướng la bàn mà camera đang chĩa tới, và ước tính độ chính xác của chính điện thoại (8,4 m). Như vậy đủ để tìm ra tòa nhà và cả phía bên nào của con đường.
- **Máy ảnh và thời gian**: mẫu máy, ống kính ("back triple camera 5.7mm f/1.5"), phiên bản iOS, và thời điểm chụp kèm độ lệch múi giờ.
- **25 thẻ maker note của Apple**: các trường riêng mà chỉ Apple có tài liệu mô tả.
- **Một ảnh thu nhỏ 160 × 120**: bản sao bé xíu của bức ảnh được lưu bên trong khối EXIF.
- **Một gain map HDR 2016 × 1512**: ảnh thứ hai mà iPhone dùng để làm sáng vùng sáng trên màn hình HDR.
- **Một hồ sơ màu Display P3.**

Các tệp khác còn có thể chứa **IPTC/XMP** (tác giả, bản quyền, chú thích, lịch sử chỉnh sửa từ Lightroom hoặc Photoshop) và **các khối văn bản PNG** (tên phần mềm, ghi chú, đôi khi cả câu lệnh của trình tạo ảnh AI).

### Cái bẫy ảnh thu nhỏ

Ảnh thu nhỏ nhúng bên trong là một tệp JPG nhỏ riêng biệt. Một số trình chỉnh sửa cắt hoặc làm mờ ảnh chính mà để nguyên ảnh thu nhỏ cũ. Trình theo dõi lỗi của GIMP và diễn đàn của XnView đều có báo cáo về đúng chuyện này, và nó thậm chí được xếp thành một loại lỗ hổng: một tệp JPEG đã chỉnh sửa mà ảnh thu nhỏ vẫn hiện phần đã bị cắt đi. Ai cũng có thể lấy nó ra chỉ bằng một lệnh:

```
exiftool -b -ThumbnailImage photo.jpg > thumb.jpg
```

Công cụ này không cố sửa hay dựng lại ảnh thu nhỏ. Nó bỏ hẳn ảnh thu nhỏ, cùng với mọi thứ khác.

### Công cụ làm sạch hoạt động thế nào

1. Thả một bức ảnh vào. Công cụ đọc mọi khối siêu dữ liệu và liệt kê những gì tìm thấy: tọa độ GPS, máy ảnh, ống kính, ngày chụp, phần mềm, phơi sáng, hướng và tác giả/bản quyền, mỗi mục đều được đánh dấu là đã xóa.
2. Nó vẽ lại các điểm ảnh lên một canvas trống và lưu thành tệp mới. Canvas chỉ chứa điểm ảnh, nên EXIF, GPS, maker note, ảnh thu nhỏ, XMP và IPTC không thể đi theo.
3. Tệp mới được phân tích lại một lần nữa. Nếu không còn gì, một dòng màu xanh lá xác nhận ảnh tải xuống chứa **0** thẻ siêu dữ liệu đọc được. Đây là phép kiểm tra trên chính tệp đầu ra.
4. Tải tệp về. Tệp được lưu với hậu tố `-clean`.

Việc làm sạch diễn ra trên thiết bị của bạn. Để kiểm chứng, hãy tải trang, bật chế độ máy bay, rồi thả một bức ảnh vào.

### Những gì thay đổi ngoài siêu dữ liệu

| Bạn tải lên | Bạn nhận được | Ghi chú |
|---|---|---|
| JPG | JPG | Lưu lại ở chất lượng 95% |
| PNG | PNG | Không mất dữ liệu, giữ vùng trong suốt |
| WebP | WebP | PNG hoặc JPG trên trình duyệt không ghi được WebP (Safari) |
| HEIC (iPhone) | JPG | Các thẻ được đọc từ tệp HEIC gốc trước, rồi ảnh được giải mã trên thiết bị của bạn |
| GIF | PNG | Chỉ khung hình đầu tiên |

Một số tác dụng phụ bạn nên biết:

- **Dung lượng tệp có thể tăng.** Ảnh JPG iPhone 3,76 MB kia ra thành 4,05 MB. iPhone lưu ở chất lượng thấp hơn 95%, và việc mã hóa lại không thu tệp nhỏ trở lại. Nếu cần nhỏ hơn, hãy nén bản đã làm sạch sau đó.
- **HDR mất đi.** Gain map bị bỏ, nên trên màn hình HDR ảnh trông như ảnh tiêu chuẩn (SDR).
- **Màu được chuyển sang sRGB.** Tệp đầu ra trên Chrome mang hồ sơ sRGB chung, không phải Display P3. Hầu hết ảnh trông như cũ. Màu đỏ và xanh lá rất rực có thể trông hơi nhạt đi.
- **Hướng ảnh được cố định vào ảnh.** Ảnh được lưu đúng như cách nó hiển thị, nên không cần thẻ hướng.
- **Ảnh lớn bị thu nhỏ.** Ảnh nào vượt khoảng 16,7 megapixel sẽ được thu nhỏ trước, vì trình duyệt (nhất là Safari trên iPhone) không vẽ được canvas lớn hơn. Công cụ sẽ báo khi điều đó xảy ra.

### Tôi có thể chỉ xóa GPS không?

Ở đây thì không. Hoặc tất cả, hoặc không gì cả: mọi thẻ đều bị xóa, kể cả bản quyền và thông tin máy ảnh. Nếu bạn muốn giữ phần còn lại:

- **iPhone, khi chia sẻ**: trong Ảnh, chọn ảnh, chạm Chia sẻ, rồi **Tùy chọn**, và tắt **Vị trí**. Dòng "Không bao gồm vị trí" sẽ hiện phía trên nút Tùy chọn. Apple lưu ý rằng siêu dữ liệu khác, như ngày và thiết bị, vẫn có thể được gửi đi.
- **iPhone, xóa vĩnh viễn**: mở ảnh, chạm nút **(i)**, rồi **Điều chỉnh → Điều chỉnh vị trí → Không có vị trí**.
- **Ảnh trên Mac**: chọn ảnh, rồi **Hình ảnh → Vị trí → Ẩn vị trí**.
- **Preview trên Mac**: **Công cụ → Hiển thị Bộ kiểm tra**, rồi tab **(i)**, rồi **GPS**, rồi **Xóa thông tin vị trí**, và lưu lại. Cách này chỉ xóa GPS. Tab EXIF vẫn giữ nguyên.
- **Windows**: nhấp chuột phải vào tệp, chọn **Properties → Details → Remove Properties and Personal Information** (Thuộc tính → Chi tiết → Loại bỏ Thuộc tính và Thông tin Cá nhân). Bạn có thể đánh dấu từng trường, hoặc tạo bản sao đã "xóa mọi thuộc tính có thể". Cách này áp dụng cho JPG, nhưng không phải định dạng nào cũng hỗ trợ, nên hãy kiểm tra kết quả.
- **ExifTool** (mọi hệ điều hành): `exiftool -gps:all= photo.jpg` chỉ xóa khối GPS.

Chạy kết quả qua [Trình xem EXIF](/exif-viewer) để xác nhận GPS thực sự đã biến mất.

### Ứng dụng có tự xóa giúp bạn không?

Chỉ một phần. Kiểm tra vào tháng 11 năm 2026, dựa trên các nguồn có ghi ngày:

| Kênh | Những gì đến nơi | Nguồn |
|---|---|---|
| Bảng chia sẻ của iPhone (Tin nhắn, Mail, AirDrop) | Có kèm vị trí, trừ khi bạn tắt trong Tùy chọn | Hướng dẫn An toàn cá nhân của Apple, tháng 9/2026 |
| WhatsApp, gửi ảnh thông thường | Khối EXIF bị xóa. Ảnh bị nén lại | Luận văn pháp y số, Đại học Colorado Denver, 2020 |
| WhatsApp gửi dạng "Tài liệu" | Tệp bạn chọn được gửi nguyên dạng tệp, không nén lại. Hãy coi như mọi siêu dữ liệu đi kèm theo | — |
| Tải lên Facebook | Phần lớn EXIF và toàn bộ XMP bị xóa. Một vài trường quyền (người tạo, bản quyền) được giữ | Thử nghiệm của IPTC, mùa xuân 2019 |
| Tệp đính kèm email, liên kết ổ đĩa đám mây | Đúng y tệp bạn đã đính kèm | — |

Với Telegram ("gửi dạng tệp" so với gửi ảnh), Discord và Instagram, chúng tôi không tìm thấy thử nghiệm có ghi ngày và lặp lại được, nên chúng tôi không đoán. Ứng dụng thay đổi cách hoạt động giữa các phiên bản, và mọi thứ gửi dưới dạng *tệp* hay *tài liệu* đều đi nguyên bản gốc. Làm sạch ảnh trước thì bạn không cần biết những chuyện đó.

### Xóa siêu dữ liệu không làm được gì

Nó không thay đổi những gì **nhìn thấy được** trong ảnh. Biển tên đường, số nhà, biển số xe, hình phản chiếu hay lá thư trên bàn có thể tiết lộ nhiều không kém GPS. Hãy che những vùng đó bằng [Làm mờ & Pixel hóa ảnh](/pixelate-image) trước khi chia sẻ.

Nó cũng không thể hoàn tác điều gì. Nếu ảnh gốc đã được đăng ở nơi giữ lại siêu dữ liệu, xóa nó ở đó là cách khắc phục duy nhất.

### Các công cụ khác cũng xóa siêu dữ liệu

[Thay đổi kích thước ảnh](/resize-image), [Cắt ảnh](/crop-image) và [Chuyển đổi HEIC sang JPG](/heic-to-jpg) cũng tạo ra tệp không có siêu dữ liệu, vì chúng vẽ lại ảnh theo cùng một cách. [Nén ảnh dưới 100 KB](/compress-image-to-100kb) cũng xóa, kể cả khi ảnh đã dưới giới hạn.

Để ảnh mới không bị gắn vị trí: trên iPhone, vào **Cài đặt → Quyền riêng tư & Bảo mật → Dịch vụ định vị → Camera → Không bao giờ**. Trên Android, tắt thẻ vị trí trong phần cài đặt của ứng dụng Camera (tên gọi khác nhau tùy hãng).
