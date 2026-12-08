---
title: "Instagram Story 1080×1920: cho ảnh lấp đầy màn hình 9:16"
updated: 2026-11-23
---

### Trang này tạo ra gì

Một ảnh đúng **1080 × 1920 pixel**: tỷ lệ 9:16, đúng hình dạng màn hình điện thoại cầm dọc.

- **Lấp đầy (cắt)**, mặc định, co giãn ảnh phủ kín khung và cắt phần thừa đều hai bên, giữ **phần giữa**.
- **Vừa khít (không cắt)** giữ cả bức ảnh trong khung và đệm phần còn lại: **trắng** nếu là JPG, **trong suốt** nếu là PNG hoặc WebP.
- **Định dạng theo tệp của bạn:** JPG vẫn là JPG ở chất lượng 92%, PNG vẫn là PNG, HEIC của iPhone thành JPG. Safari không lưu được WebP, nên ở đó WebP thành JPG (hoặc PNG nếu có trong suốt).
- **Siêu dữ liệu (EXIF, GPS) bị xóa**; tệp được đặt tên kiểu `chuyen-di-instagram-story.jpg`.
- Ảnh nhỏ hơn sẽ được **phóng to** để lấp đầy 1080 × 1920. Phóng to không thêm được chi tiết.

### Meta thực sự công bố gì về kích thước Story

Kiểm tra tháng 11/2026:

| Nguồn | Nội dung |
|---|---|
| Trung tâm trợ giúp Instagram, "Image resolution of photos you share on Instagram" | ảnh được tải lên với chiều rộng tối đa 1080 px (trang này nói về ảnh nói chung và không nhắc đến Story) |
| Meta for Developers, Instagram Ads API, yêu cầu về media, "Instagram Story Ads" | khuyến nghị 9:16 cho ảnh và video; 1,91:1, 4:5 và mọi tỷ lệ ở giữa cũng được hỗ trợ; chiều rộng tối thiểu 600 px |
| Cùng trang, quy tắc cắt cho **quảng cáo** Story | ảnh rộng hơn 1,91:1 bị cắt về 1,91:1; ảnh nằm giữa 4:5 và 9:16 không kèm thông số cắt sẽ bị cắt về 4:5 |

Trung tâm trợ giúp Instagram không công bố kích thước pixel cho Story thông thường (không phải quảng cáo). 1080 × 1920 là 9:16 ở cùng chiều rộng 1080 px mà trang độ phân giải ảnh dùng, nên nó là mục tiêu phổ biến: khung khớp với hình dạng màn hình, và Instagram không có gì để thu nhỏ.

Cùng tệp 1080 × 1920 đó cũng hợp với các khổ dọc toàn màn hình khác, như hình nền điện thoại. Nó là khung [1920 × 1080](/resize-image-1920x1080) xoay dọc.

### Lấp đầy hay Vừa khít cho Story

Khung Story cao và hẹp, nên phần lớn ảnh mất khá nhiều khi dùng Lấp đầy:

| Ảnh gốc | Lấp đầy (cắt) | Vừa khít (không cắt) |
|---|---|---|
| Ảnh điện thoại dọc 3024 × 4032 (3:4) | cắt 25% chiều ngang, mỗi bên 12,5% | 1080 × 1440, dải 240 px trên và dưới |
| Ảnh chụp màn hình iPhone 1170 × 2532 | cắt khoảng 18% chiều cao, ở trên và dưới | khoảng 887 × 1920, dải 96 px trái và phải |
| Bài đăng bảng tin 1080 × 1350 (4:5) | cắt khoảng 30% chiều ngang | 1080 × 1350, dải 285 px trên và dưới |
| Ảnh vuông 1080 × 1080 | cắt 44% chiều ngang, phóng to 1,78 lần | 1080 × 1080, dải 420 px trên và dưới |
| Ảnh điện thoại ngang 4032 × 3024 (4:3) | cắt 58% chiều ngang | 1080 × 810, dải 555 px trên và dưới |

Cách chọn:

- **Ảnh dọc và ảnh chụp màn hình:** Lấp đầy. Chúng đã gần 9:16, phần cắt nhỏ.
- **Ảnh vuông và ảnh ngang:** Vừa khít, trừ khi chủ thể là một dải dọc hẹp ở giữa. Lấp đầy trên ảnh ngang chỉ giữ 42% chiều ngang ở giữa, còn ảnh vuông bị kéo 1,78 lần để phủ chiều cao, nên trông mờ.
- **Dải đệm làm nền:** với JPG, dải đệm màu trắng, cho bạn khung sạch để viết chữ trong trình chỉnh sửa Story. Dải đệm của PNG trong suốt phụ thuộc vào cách ứng dụng vẽ vùng trong suốt, nên nếu muốn màu chắc chắn, hãy bắt đầu từ JPG hoặc chuyển trước bằng [Chuyển đổi ảnh](/convert-image).

Nếu chủ thể không ở giữa, hãy cắt trước. [Cắt ảnh](/crop-image) không có mẫu 9:16 (các tỷ lệ của nó đều là ngang), nên chọn **Tự do** và kéo khung sao cho chiều cao gấp 16/9 ≈ 1,78 lần chiều rộng, dựa vào số pixel hiển thị. Rồi thả ảnh đã cắt vào đây: phần còn thừa sau khi cắt chỉ là một lát mỏng.

Đừng đặt chữ hay khuôn mặt quan trọng sát mép trên và mép dưới. Trình xem Story vẽ các nút điều khiển của nó đè lên những vùng đó.

### Từng bước

1. Thả một ảnh JPG, PNG, WebP hoặc HEIC.
2. Chọn **Lấp đầy** hoặc **Vừa khít**. Bản xem trước cập nhật ngay khi bạn chuyển.
3. Xem dòng dưới bản xem trước: `1080 × 1920 px` và dung lượng tệp.
4. Tải về, rồi thêm vào Story từ thư viện ảnh.

### Lỗi thường gặp

- **Story bị mờ.** Ảnh nguồn quá nhỏ, hoặc ảnh vuông bị Lấp đầy kéo giãn. Một bài đăng 1080 × 1080 bị lấp đầy lên 1920 px chiều cao chỉ có 1080 hàng chi tiết thật. Dùng Vừa khít, hoặc bắt đầu từ ảnh gốc thay vì bản đã tải về.
- **Mất đầu.** Lấp đầy lấy phần giữa; chủ thể của bạn nằm gần mép. Hãy cắt trước như ở trên.
- **Dải mỏng trên ảnh chụp màn hình.** Màn hình điện thoại đời mới cao hơn 9:16. Vừa khít để lại dải hẹp hai bên, Lấp đầy cắt một chút ở trên và dưới. Cả hai đều không sai.
- **Tệp quá lớn cho ứng dụng khác.** Dùng [Nén ảnh](/compress-image); nó giảm dung lượng mà không đổi kích thước 1080 × 1920.

### Quyền riêng tư bạn tự kiểm tra được

Ảnh được vẽ lên một canvas trong trình duyệt và lưu từ đó. Mở công cụ dành cho nhà phát triển → **Network**, thả một ảnh và xem: không có gì chứa ảnh của bạn được gửi đi. Bạn cũng có thể mở trang, bật chế độ máy bay và đổi kích thước một ảnh JPG hoặc PNG; nó vẫn chạy như thường.
