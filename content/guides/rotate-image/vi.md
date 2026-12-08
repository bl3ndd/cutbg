---
title: Xoay hoặc lật ảnh, và vì sao ảnh bị nằm ngang sau khi tải lên
updated: 2026-11-13
---

### Các nút điều khiển

Thả một tấm ảnh vào và bạn sẽ có bốn nút:

- **Trái** và **Phải** xoay ảnh 90° ngược hoặc thuận chiều kim đồng hồ. Bấm hai lần để xoay 180°. Mỗi lần bấm, bản xem trước được vẽ lại và dòng kích thước phía trên cũng cập nhật (ảnh 4000 × 3000 sẽ thành 3000 × 4000 sau một lần xoay).
- **Lật ngang** soi gương ảnh từ trái sang phải. Đây là cách sửa ảnh selfie có chữ trên áo bị ngược.
- **Lật dọc** soi gương ảnh từ trên xuống dưới.

Hai nút lật bật/tắt được, nút đang bật sẽ được làm nổi bật. Bạn có thể kết hợp chúng với bất kỳ góc xoay nào.

Một điểm cần biết: nút lật hoạt động theo trục **gốc** của ảnh. Sau khi xoay 90° hoặc 270°, chúng đổi chỗ trên màn hình, tức là Lật ngang sẽ lật trên–dưới còn Lật dọc sẽ lật trái–phải. Nếu lật sai hướng, bấm lại nút đó để hủy rồi bấm nút còn lại.

Mỗi lần bấm đều bắt đầu lại từ ảnh bạn đã tải vào, không phải từ kết quả trước. Xoay phải bốn lần sẽ đưa ảnh về đúng như ban đầu, không mất chút chất lượng nào.

### Vì sao ảnh đứng thẳng trên điện thoại nhưng lại nằm ngang ở chỗ khác

Khi bạn cầm điện thoại dọc, camera thường không xoay các điểm ảnh. Nó lưu ảnh đúng như cảm biến nhìn thấy và thêm một thẻ EXIF tên là **Orientation** với nội dung "hiển thị ảnh này xoay 90° theo chiều kim đồng hồ". Ứng dụng Ảnh, các trình duyệt hiện đại và hầu hết mạng xã hội đọc thẻ này và hiển thị ảnh đứng thẳng.

Phần mềm bỏ qua thẻ này sẽ hiển thị điểm ảnh thô, và tấm ảnh chụp dọc của bạn nằm nghiêng. Lỗi cũng xảy ra khi một chương trình xóa siêu dữ liệu mà không áp dụng phép xoay trước. Khi đó chỉ dẫn biến mất, chỉ còn lại các điểm ảnh nằm ngang. Thủ phạm thường gặp là các biểu mẫu tải lên và script phía máy chủ dùng để thay đổi kích thước ảnh.

Thẻ Orientation có tám giá trị có thể có:

| Giá trị | Ý nghĩa với trình xem ảnh |
|---|---|
| 1 | Hiển thị như đã lưu (bình thường) |
| 3 | Xoay 180° |
| 6 | Xoay 90° theo chiều kim đồng hồ (điển hình khi cầm điện thoại dọc) |
| 8 | Xoay 270° theo chiều kim đồng hồ, tức 90° ngược chiều kim đồng hồ |
| 2, 4, 5, 7 | Các phiên bản soi gương của những giá trị trên, chủ yếu từ camera trước và máy quét |

Để xem ảnh của bạn có giá trị nào, hãy mở nó trong [Trình xem EXIF](/exif-viewer) và xem dòng Hướng.

### Công cụ này xử lý chuyện đó thế nào

Công cụ đọc thẻ này khi mở ảnh, giống như trình duyệt của bạn, nên bản xem trước ban đầu trông giống hệt ảnh trong thư viện. Phép xoay của bạn sau đó được áp dụng trực tiếp lên điểm ảnh, và tệp được lưu **không kèm** khối EXIF nào. Không còn thẻ Orientation thì cũng chẳng còn gì để chương trình khác đọc sai. Ảnh trông giống nhau trong mọi trình xem, trình tải lên và ứng dụng email.

Nhờ vậy đây cũng là cách sửa đáng tin cậy cho lỗi ảnh bị nằm ngang khi tải lên, kể cả khi bản xem trước đã đúng. Tải ảnh vào, không bấm gì cả, rồi tải về. Kết quả đã được "nướng" sẵn phép xoay vào điểm ảnh.

### Bạn nhận được gì

| Bạn tải vào | Bạn tải về | Ghi chú |
|---|---|---|
| JPG | JPG | Mã hóa lại ở chất lượng 92 |
| PNG | PNG | Không mất dữ liệu, giữ độ trong suốt |
| WebP | WebP | PNG hoặc JPG trên Safari, vì Safari không ghi được WebP |
| HEIC (iPhone) | JPG | Được giải mã trên thiết bị của bạn trước |
| GIF | PNG | Chỉ khung hình đầu tiên |

Tệp được đặt tên theo bản gốc kèm hậu tố `-rotated`, ví dụ `IMG_2041-rotated.jpg`.

Toàn bộ siêu dữ liệu bị xóa: vị trí GPS, dòng máy ảnh, ngày chụp. Điều đó tốt nếu bạn sắp đăng ảnh công khai. Nếu cần giữ ngày chụp để thư viện ảnh được sắp xếp đúng, hãy xoay một bản sao, hoặc dùng trình chỉnh sửa có sẵn trên điện thoại.

Ảnh lớn hơn khoảng 16,7 megapixel sẽ được thu nhỏ cho vừa, vì đó là ảnh lớn nhất mà Safari trên iPhone vẽ được. Khi điều này xảy ra, bạn sẽ thấy thông báo kèm kích thước cũ và mới. Nhiều điện thoại đời mới mặc định lưu ảnh 24 megapixel (ví dụ iPhone 15 trở lên), nên hãy chờ thông báo đó với ảnh kích thước đầy đủ từ những máy này.

### Không mất dữ liệu hay mã hóa lại

Trong trình duyệt, không thể xoay ảnh JPG 90° mà không giải mã rồi mã hóa lại. Ở chất lượng 92, sự khác biệt rất khó nhận ra, và vì mỗi lần bấm đều bắt đầu từ ảnh gốc nên bạn chỉ chịu cái giá đó một lần. Tuy nhiên, đừng cho cùng một tấm ảnh đi qua nhiều trình chỉnh sửa liên tiếp. Mỗi lần lưu lại JPG, chi tiết nhỏ lại mềm đi thêm một chút.

Nếu bạn cần xoay thật sự không mất dữ liệu, cho bản quét lưu trữ hay công việc chuyên nghiệp, hai công cụ dòng lệnh này làm được:

- **jpegtran** (thuộc libjpeg-turbo) di chuyển các khối JPG đã nén mà không giải mã chúng: `jpegtran -perfect -rotate 90 in.jpg > out.jpg`. Với `-perfect`, nó từ chối chạy trên ảnh có chiều rộng hoặc chiều cao không phải bội số của kích thước khối JPG, thay vì lặng lẽ cắt bớt một cạnh. Đừng thêm `-copy all` với ảnh điện thoại: tùy chọn đó sao chép cả thẻ Orientation cũ, và trình xem ảnh sẽ xoay ảnh thêm một lần nữa.
- **ExifTool** có thể đổi thẻ mà không đụng đến điểm ảnh: `exiftool -Orientation=6 -n photo.jpg`. Cách này tức thì và không mất dữ liệu, nhưng chỉ có tác dụng với chương trình đọc thẻ, nên không giải quyết được lỗi ảnh nằm ngang khi tải lên ở trên.

Với PNG và các định dạng không mất dữ liệu khác thì không phải đánh đổi gì. Ảnh PNG đã xoay từ công cụ này chính xác đến từng điểm ảnh.

### Những việc thường gặp

- **Trang quét hoặc hóa đơn bị lộn ngược.** Bấm Phải hai lần, tải về, xong.
- **Ảnh sản phẩm đăng lên sàn thương mại điện tử cứ bị nằm ngang.** Tải ảnh vào, kiểm tra bản xem trước, tải về. Kết quả đã "nướng" phép xoay sẽ hiển thị đúng ở mọi nơi.
- **Soi gương ảnh tài liệu hoặc bảng trắng chụp qua webcam.** Lật ngang.
- **Nhiều ảnh cùng lúc.** Trang này xử lý từng ảnh một. Với cả loạt ảnh, nút xoay trong ứng dụng thư viện ảnh (thường chỉ đổi thẻ) hoặc chạy `jpegtran` trong vòng lặp sẽ nhanh hơn.

### Công cụ liên quan

Các trang bị nằm ngang trong tệp PDF cần [Xoay PDF](/rotate-pdf), công cụ xoay trang mà không chuyển chúng thành ảnh. Nếu ảnh còn bị nghiêng vài độ hoặc có phần viền bạn muốn bỏ, hãy xoay ở đây trước, rồi cắt bằng [Cắt ảnh](/crop-image). Để kiểm tra hướng ảnh và các thẻ khác trước khi chia sẻ, hãy dùng [Trình xem EXIF](/exif-viewer).
