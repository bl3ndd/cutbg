---
title: Cắt ảnh online — tỉ lệ, kích thước và lưu ý
updated: 2026-10-07
---

### Cắt ảnh khác với thay đổi kích thước

Hai việc này hay bị nhầm lẫn. **Cắt ảnh** (crop) là bỏ đi một phần bức ảnh: bạn giữ lại một hình chữ nhật gồm các điểm ảnh gốc và loại bỏ phần còn lại. **Thay đổi kích thước** (resize) giữ nguyên toàn bộ bức ảnh nhưng đổi số điểm ảnh. Nếu biểu mẫu yêu cầu "1080 × 1080", thường bạn cần cả hai: cắt đúng hình dạng (1:1), rồi resize về đúng số điểm ảnh.

Công cụ này làm phần đầu, và không lấy mẫu lại: các điểm ảnh trong khung được sao chép nguyên vẹn, nên vùng cắt sắc nét y như ảnh gốc.

### Cách cắt ảnh ở đây

1. Thả ảnh JPG, PNG, WebP hoặc HEIC từ iPhone vào.
2. Chọn tỉ lệ: **Tự do**, **1:1**, **4:3**, **3:2** hoặc **16:9**.
3. Kéo bên trong khung để di chuyển; kéo tay nắm tròn ở góc dưới bên phải để phóng to hoặc thu nhỏ. Khi đã chọn tỉ lệ, khung giữ nguyên hình dạng.
4. Để ý dòng chữ dưới ảnh: nó hiển thị vùng chọn theo điểm ảnh thật của ảnh gốc, ví dụ `2400×1800 px`.
5. Bấm **Cắt**, xem trước rồi tải về. File được thêm hậu tố `-cropped`.

Khung không thể nhỏ hơn 5% chiều rộng ảnh — một mảnh tí hon của bức ảnh khổng lồ đằng nào cũng sẽ mờ khi xem ở kích thước bình thường.

### Tỉ lệ nào cho việc gì

| Tỉ lệ | Công dụng thường gặp |
|---|---|
| 1:1 | Ảnh đại diện, ảnh hồ sơ, bài đăng vuông, ảnh thu nhỏ sản phẩm |
| 4:3 | Phần lớn ảnh điện thoại vốn đã là 4:3; máy chiếu đời cũ |
| 3:2 | Ảnh in 10×15 cm, ảnh từ máy ảnh DSLR |
| 16:9 | Ảnh thu nhỏ video, slide màn hình rộng, hình nền, banner website |
| Tự do | Bỏ viền, giữ lại một cửa sổ trong ảnh chụp màn hình, tài liệu |

Các tỉ lệ có sẵn đều là ngang (rộng hơn cao). Với khổ dọc như 4:5 hay 9:16, hãy chọn **Tự do** và chỉnh khung theo số điểm ảnh — với 4:5, chiều cao phải bằng 1,25 lần chiều rộng. Nếu cần đúng kích thước điểm ảnh, các mẫu resize sẽ cắt giúp bạn: [Instagram dọc](/resize-image) (1080 × 1350) và [Instagram Story](/resize-image-instagram-story) (1080 × 1920) lấp đầy khung từ chính giữa.

### Định dạng và chất lượng thay đổi ra sao

- **JPG vẫn là JPG**, lưu lại ở chất lượng 92%. Lưu một lần ở mức này không thấy khác biệt; nhưng tránh cắt cùng một file JPG mười lần liên tiếp.
- **PNG vẫn là PNG**, không mất chất lượng, vùng trong suốt vẫn trong suốt.
- **WebP vẫn là WebP** trên trình duyệt ghi được định dạng này; Safari sẽ lưu PNG (nếu có vùng trong suốt) hoặc JPG.
- **HEIC** được giải mã trong trình duyệt và lưu thành JPG.

Vì ảnh được vẽ lại trên canvas, file sau khi cắt không còn dữ liệu EXIF hay vị trí GPS. Ảnh rất lớn (trên khoảng 16,7 megapixel) sẽ được thu nhỏ khi mở, vì trình duyệt không vẽ được canvas lớn hơn; khi đó sẽ có thông báo.

### Mẹo để cắt ảnh đẹp hơn

- **Quy tắc một phần ba.** Đặt mắt, đường chân trời hoặc chủ thể chính cách mép khoảng một phần ba thay vì chính giữa — thường trông tự nhiên hơn.
- **Chừa khoảng trống cho ảnh đại diện.** Nhiều trang hiển thị ảnh hồ sơ dạng tròn, cắt mất các góc. Giữ khuôn mặt ở giữa và chừa chút khoảng trống xung quanh.
- **Cắt trước, nén sau.** Ít điểm ảnh hơn nghĩa là file nhỏ hơn, nên cắt trước giúp dễ đạt mức như [50 KB](/compress-image) mà không bị vỡ ảnh.
- **Xoay thẳng trước.** Nếu ảnh bị nằm ngang, hãy sửa bằng [Xoay ảnh](/rotate-image) trước khi cắt.

### Công cụ liên quan

- [Thay đổi kích thước ảnh](/resize-image) — đặt chính xác chiều rộng và chiều cao sau khi cắt.
- [Cắt ảnh hình tròn](/circle-crop) — ảnh đại diện tròn với góc trong suốt; cắt 1:1 ở đây trước để chọn phần nằm trong vòng tròn.
- [Xóa nền ảnh](/remove-background) — tách chủ thể ra thay vì cắt xung quanh nó.
- [Làm mờ & Pixel hóa ảnh](/pixelate-image) — che chi tiết không thể cắt bỏ.
- [Lưới Instagram](/instagram-grid) — chia một ảnh ngang rộng thành các ô cho trang cá nhân.
