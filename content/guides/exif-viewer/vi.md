---
title: Cách đọc dữ liệu EXIF, từng trường một, kể cả GPS
updated: 2026-11-13
---

### Trình xem hiển thị gì

Thả một tấm ảnh vào và bạn sẽ thấy một bản báo cáo ngắn bên cạnh bản xem trước. Mỗi dòng chỉ xuất hiện nếu tệp thật sự có dữ liệu đó:

| Dòng | Lấy từ | Cho bạn biết gì |
|---|---|---|
| **Kích thước** | Chính tấm ảnh | Chiều rộng × chiều cao tính bằng điểm ảnh, như khi hiển thị (đã áp dụng góc xoay) |
| **Máy ảnh** | `Make` + `Model` | Điện thoại hoặc máy ảnh, ví dụ "Apple iPhone 13 Pro" |
| **Ống kính** | `LensModel` | Ống kính đã chụp. Điện thoại ghi tên mô-đun, như "back triple camera 5.7mm f/1.5" |
| **Ngày chụp** | `DateTimeOriginal`, hoặc `CreateDate`, hoặc `ModifyDate` | Thời điểm bấm chụp, theo đồng hồ của máy ảnh |
| **Phơi sáng** | `FNumber`, `ExposureTime`, `ISO`, `FocalLength` | Hiển thị dạng `f/1.5 · 1/120s · ISO 50 · 6mm` |
| **Phần mềm** | `Software` | Phiên bản firmware (trên iPhone là phiên bản iOS) hoặc ứng dụng cuối cùng đã lưu tệp |
| **Hướng** | `Orientation` | Trình xem ảnh nên xoay điểm ảnh đã lưu thế nào, ví dụ "Rotate 90 CW" |
| **Tác giả / Bản quyền** | `Artist`, `Copyright` | Do nhiếp ảnh gia đặt trong máy ảnh hoặc trong Lightroom |
| **Vị trí GPS** | `GPSLatitude`, `GPSLongitude` | Nơi chụp ảnh, kèm liên kết bản đồ |

Ảnh HEIC từ iPhone cũng dùng được. Các thẻ được đọc từ tệp gốc, không phải từ bản đã chuyển đổi, nên không mất gì trên đường đi.

### Đọc các trường

**Ngày chụp** không có múi giờ. EXIF lưu ngày giờ đúng như đồng hồ máy ảnh hiển thị. Điện thoại đời mới có thêm một thẻ độ lệch múi giờ riêng, nhưng trình xem này không hiển thị nó. Ảnh chụp lúc 14:22 ở Paris sẽ hiện 14:22, dù bạn mở nó ở đâu. Nếu đồng hồ máy ảnh bị sai (chuyện thường gặp với máy ảnh sau khi thay pin hoặc sau một chuyến đi), ngày này cũng sai theo.

Trình xem sẽ dùng các ngày khác khi thiếu thời điểm chụp. Nếu tệp chỉ có ngày *sửa đổi*, dòng này sẽ hiện ngày đó, nên với tệp đã chỉnh sửa hoặc xuất ra, "ngày chụp" thực chất có thể là ngày tệp được lưu lần cuối.

**Phơi sáng** là "công thức" kỹ thuật:

- **Khẩu độ** (`f/1.5`): độ mở của ống kính. Số càng nhỏ, ánh sáng vào càng nhiều và hậu cảnh càng mờ.
- **Tốc độ màn trập** (`1/120s`): thời gian cảm biến được phơi sáng. Chậm hơn khoảng 1/30 giây, ảnh cầm tay dễ bị nhòe.
- **ISO** (`ISO 50`): độ khuếch đại của cảm biến. Giá trị cao (từ 1600 trở lên) nghĩa là thiếu sáng và nhiều nhiễu hơn.
- **Tiêu cự** (`6mm`): tiêu cự thực của ống kính, làm tròn đến milimét. Ống kính điện thoại rất nhỏ nên con số này chỉ vài milimét. Đây không phải con số "tương đương 26 mm" mà các hãng điện thoại quảng cáo.

**Hướng** giải thích rất nhiều lỗi kiểu "sao ảnh của tôi bị nằm ngang". Điện thoại thường lưu điểm ảnh nằm nghiêng và thêm thẻ này thay vì xoay ảnh. "Horizontal (normal)" nghĩa là không cần xoay. Hướng dẫn [Xoay & Lật ảnh](/rotate-image) giải thích các giá trị còn lại và cách "nướng" phép xoay vào ảnh.

**Phần mềm** có thể để lộ việc ảnh đã bị chỉnh sửa. Ảnh lấy thẳng từ điện thoại hiển thị phiên bản hệ thống. Ảnh đã qua trình chỉnh sửa thường hiện tên ứng dụng đó.

### Đọc tọa độ GPS

Vị trí được hiển thị dạng độ thập phân, vĩ độ trước:

```
48.85837, 2.29448
```

- **Vĩ độ dương** là phía bắc xích đạo, âm là phía nam.
- **Kinh độ dương** là phía đông kinh tuyến Greenwich, âm là phía tây. Phần lớn châu Mỹ mang giá trị âm.
- Trình xem hiển thị **5 chữ số thập phân**. Một đơn vị ở chữ số thập phân thứ năm tương đương khoảng 1,1 m theo hướng bắc–nam, chính xác hơn mức GPS điện thoại thường đạt được.

Để dán vào Google Maps hoặc Apple Maps, hãy sao chép cặp số đúng như hiển thị. Cả hai ứng dụng đều nhận độ thập phân. Nếu ai đó cần độ, phút và giây, hãy nhân phần thập phân với 60 để ra phút, và phần dư lại nhân 60 để ra giây: 48.85837 là 48° 51′ 30,1″ N.

**Xem trên bản đồ** mở điểm đó trên OpenStreetMap trong tab mới. Đó là lần duy nhất tọa độ rời khỏi thiết bị của bạn, và chỉ khi bạn bấm vào.

Hãy coi điểm này là "nơi điện thoại nghĩ là nó đang ở". Trong nhà và giữa các tòa nhà cao tầng, nó có thể lệch hàng chục mét. Ảnh chụp lại một màn hình hay một bản in mang vị trí của lần chụp thứ hai, không phải lần đầu. Và ứng dụng có thể ghi bất kỳ tọa độ nào chúng muốn, nên thẻ GPS là manh mối, không phải bằng chứng.

### Khi bạn chỉ thấy "Kích thước"

Nếu báo cáo chỉ có một dòng Kích thước, tệp không chứa EXIF đọc được. Có vài nguyên nhân có thể xảy ra:

- **Nó bị xóa trên đường đi.** Nhiều ứng dụng nhắn tin và mạng xã hội xóa siêu dữ liệu khi bạn gửi ảnh dưới dạng ảnh. Hướng dẫn [Xóa siêu dữ liệu ảnh](/remove-metadata) có bảng liệt kê những ứng dụng nào làm vậy.
- **Nó chưa bao giờ có.** Ảnh chụp màn hình, ảnh lưu từ website, ảnh do AI tạo và đồ họa xuất từ ứng dụng thiết kế thường không có dữ liệu máy ảnh.
- **Nó đã được làm sạch có chủ đích**, bằng công cụ xóa siêu dữ liệu hoặc tùy chọn "xuất không kèm siêu dữ liệu" của trình chỉnh sửa.
- **Định dạng không được đọc ở đây.** Trình xem đọc JPG, PNG, HEIC, AVIF và TIFF. Nó không đọc siêu dữ liệu từ **WebP** hay **GIF**, nên với những định dạng đó, báo cáo trống không chứng minh tệp đã sạch.

Thiếu dòng GPS nhưng vẫn có các dòng về máy ảnh thường nghĩa là định vị đã bị tắt cho camera, hoặc bị xóa khi chia sẻ.

### Trình xem này bỏ qua những gì

Nó hiển thị các trường người dùng hay lo lắng nhất, chứ không phải mọi thẻ trong tệp. Nó không hiển thị độ cao, hướng la bàn mà máy ảnh quay về, độ lệch múi giờ, số sê-ri máy ảnh, maker notes, chú thích IPTC, lịch sử chỉnh sửa XMP hay ảnh thu nhỏ nhúng kèm, kể cả khi chúng có mặt. Để xem danh sách đầy đủ, hãy dùng một trong các cách sau:

- **ExifTool**, mọi hệ điều hành: `exiftool -a -G1 -s photo.jpg` in ra mọi thẻ kèm khối dữ liệu chứa nó.
- **iPhone**: mở ảnh trong ứng dụng Ảnh và vuốt lên, hoặc chạm nút (i).
- **Mac**: mở ảnh trong Xem trước (Preview), chọn Công cụ → Hiển thị Bộ kiểm tra (Tools → Show Inspector), rồi chọn tab (i).
- **Windows**: nhấp chuột phải vào tệp, rồi chọn Properties → Details.

### Kiểm tra, làm sạch, kiểm tra lại

1. Xem ảnh ở đây trước khi chia sẻ. GPS và ngày chụp là hai thứ quan trọng nhất.
2. Nếu muốn xóa chúng, hãy cho ảnh qua [Xóa siêu dữ liệu ảnh](/remove-metadata). Công cụ này xóa mọi thẻ, không chỉ GPS.
3. Thả tệp đã làm sạch vào lại đây. Bạn sẽ chỉ còn thấy dòng Kích thước.

Hãy nhớ rằng siêu dữ liệu chỉ là một nửa câu chuyện. Số nhà hay biển số xe lộ ra trong ảnh cũng nói lên nhiều như GPS. Hãy che chúng bằng [Làm mờ & Pixel hóa ảnh](/pixelate-image), công cụ này cũng lưu tệp không kèm siêu dữ liệu.
