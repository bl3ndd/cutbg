---
title: Chuyển HEIC sang JPG — những điều cần biết
updated: 2026-10-07
---

### HEIC là gì và vì sao ảnh của bạn ở định dạng này

Từ iOS 11, iPhone mặc định lưu ảnh ở định dạng **HEIC** (High Efficiency Image Container). Cùng một bức ảnh nhưng dung lượng chỉ bằng khoảng một nửa JPG, và file còn chứa được những thứ JPG không lưu được: màu 10-bit, bản đồ độ sâu của chế độ Chân dung, các khung hình của Live Photo và, trên iPhone đời mới, dữ liệu HDR.

Vấn đề là khả năng tương thích. Windows cần cài thêm codec mới mở được HEIC, nhiều trang web và biểu mẫu tải lên không nhận định dạng này, điện thoại Android cũ không hiển thị được, và hầu như mọi biểu mẫu yêu cầu "ảnh dưới 200 KB" đều chờ một file JPG. Lúc đó bạn cần chuyển đổi.

### Cách chuyển đổi ở đây

1. Kéo một hoặc nhiều file `.heic` hoặc `.heif` vào ô phía trên — chuyển hàng loạt cũng được.
2. Chọn JPG (nhẹ hơn, mở được ở mọi nơi) hoặc PNG (không mất chất lượng, nặng hơn).
3. Tải từng file, hoặc tải tất cả trong một file ZIP.

Việc giải mã diễn ra **ngay trong trình duyệt** bằng bản WebAssembly của libheif — bộ giải mã mã nguồn mở mà các phần mềm máy tính cũng dùng. Ảnh của bạn không bị tải lên máy chủ nào. Với HEIC điều này càng quan trọng, vì ảnh chụp bằng iPhone thường chứa vị trí GPS nơi chụp.

### Ảnh iPhone nào chuyển được, ảnh nào không

| Loại ảnh | Chuyển được? | Ghi chú |
|---|---|---|
| Ảnh thường (iOS 11–17) | Có | Trường hợp phổ biến nhất |
| Ảnh HDR từ iOS 18 trở lên | Có | Chuyển sang JPG dải động tiêu chuẩn |
| Chế độ Chân dung | Có | Bản đồ độ sâu bị bỏ, hiệu ứng xóa phông vẫn giữ |
| Live Photo | Có | Bạn nhận ảnh tĩnh; đoạn video ngắn không nằm trong file HEIC |
| Chụp liên tục | Có | Mỗi khung hình là một file riêng |
| ProRAW (`.dng`) | Không | Đó là định dạng khác, không phải HEIC |

### Chọn JPG hay PNG?

Hãy chọn **JPG** cho gần như mọi việc: chia sẻ, gửi email, tải lên biểu mẫu, in ảnh. Một bức ảnh 12 MP từ iPhone ở JPG chất lượng cao thường nặng 2–4 MB. Chỉ chọn **PNG** khi bạn còn định chỉnh sửa tiếp và không muốn bất kỳ vết nén nào — file sẽ lớn gấp 3 đến 5 lần.

Nếu kết quả vẫn quá nặng để nộp, hãy [nén ảnh](/compress-image) hoặc nén thẳng về dung lượng cố định như [100 KB](/compress-image-to-100kb).

### Lỗi thường gặp

- **"Ảnh bị xoay sau khi chuyển."** HEIC lưu thông tin hướng xoay riêng; công cụ này áp dụng thông tin đó nên ảnh JPG ra đúng chiều. Nếu công cụ khác hiển thị ảnh bị nằm ngang, đó là do nó bỏ qua thông tin hướng.
- **"Màu trông hơi nhạt hơn."** Ảnh HDR từ iOS 18 trở lên phải được chuyển về dải tiêu chuẩn để vừa với JPG. Điều này là bình thường; ảnh sẽ trông giống như trên màn hình không hỗ trợ HDR.
- **"Tôi muốn xóa vị trí trước khi chia sẻ."** Khi chuyển đổi, ảnh đã được mã hóa lại mà không kèm metadata gốc. Muốn kiểm tra còn lại gì, hãy dùng [trình xem EXIF](/exif-viewer), hoặc [xóa metadata](/remove-metadata) khỏi bất kỳ ảnh nào.

### Không cho iPhone lưu ảnh HEIC nữa

Trên iPhone: **Cài đặt → Camera → Định dạng → Tương thích nhất**. Ảnh mới sẽ được lưu dạng JPG. Ảnh đã chụp trước đó vẫn là HEIC — công cụ này dành cho chúng. Ngoài ra, **Cài đặt → Ảnh → Truyền về máy Mac hoặc PC → Tự động** giúp iPhone tự chuyển sang JPG khi bạn chép ảnh qua cáp.
