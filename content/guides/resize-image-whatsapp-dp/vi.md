---
title: "Ảnh đại diện WhatsApp 500×500: ảnh vuông sắc nét, và điều WhatsApp không nói"
updated: 2026-11-23
---

### Trang này tạo ra gì

Một ảnh vuông đúng **500 × 500 pixel** để làm ảnh đại diện (DP) WhatsApp.

- **Lấp đầy (cắt)**, mặc định, co giãn ảnh phủ kín hình vuông và cắt phần thừa đều hai bên. Hình vuông được lấy từ **tâm ảnh**; không có nhận diện khuôn mặt.
- **Vừa khít (không cắt)** giữ cả bức ảnh và đệm phần còn lại của hình vuông: **trắng** nếu là JPG, **trong suốt** nếu là PNG hoặc WebP.
- **Định dạng theo tệp của bạn:** JPG vẫn là JPG (chất lượng 92%), PNG vẫn là PNG, HEIC của iPhone thành JPG. Trên Safari, WebP ra thành JPG, hoặc PNG nếu có trong suốt.
- **Dữ liệu vị trí và máy ảnh (EXIF, GPS) bị xóa** trước khi bạn tải về. Tệp được đặt tên kiểu `toi-whatsapp-dp.jpg`.

### 500 × 500 có phải kích thước chính thức của WhatsApp?

Không. Trung tâm trợ giúp WhatsApp ("How to edit your profile", kiểm tra tháng 11/2026 cho Android, iPhone và Web) giải thích cách chụp hoặc tải ảnh đại diện lên nhưng **không ghi kích thước pixel, dung lượng hay định dạng** nào. Tài liệu cho nhà phát triển về hồ sơ WhatsApp Business cũng không ghi.

500 × 500 đơn giản là một hình vuông an toàn: dư pixel cho ảnh thu nhỏ bên cạnh tên bạn trong khung chat, mà vẫn là tệp JPG nhẹ. Nếu ảnh gốc của bạn lớn và nét, một hình vuông lớn hơn cũng được. Bạn có thể nhập kích thước bất kỳ trong [Thay đổi kích thước ảnh](/resize-image). Điều quan trọng nhất là ảnh vuông và khuôn mặt nằm đúng chỗ bạn muốn, vì bạn không kiểm soát được ứng dụng làm gì với tệp sau khi tải lên.

### Còn Zalo thì sao?

Ở Việt Nam, Zalo phổ biến hơn WhatsApp nhiều: khảo sát Connected Consumer Q3 2024 của Decision Lab ghi tỷ lệ sử dụng Zalo là 85%, Facebook 59% và Messenger 52% (VnExpress International dẫn lại, tháng 2/2025). Chúng tôi chưa kiểm tra Zalo xử lý ảnh đại diện ra sao và không biết họ có công bố kích thước nào không, nên trang này không hứa gì cho Zalo. Một ảnh vuông với khuôn mặt ở giữa vẫn là điểm khởi đầu hợp lý cho bất kỳ ứng dụng nào hiển thị ảnh đại diện hình tròn hoặc vuông.

### Ai nhìn thấy ảnh

Trang trợ giúp về quyền riêng tư của WhatsApp nói rằng theo mặc định **bất kỳ người dùng nào cũng có thể xem ảnh đại diện của bạn**, không chỉ danh bạ. Bạn có thể đổi trong **Cài đặt → Quyền riêng tư → Ảnh đại diện**: Mọi người, Danh bạ của tôi, Danh bạ của tôi ngoại trừ…, hoặc Không ai.

Điều đó đáng biết trước khi chọn ảnh. Trang này xóa dữ liệu EXIF và GPS trong tệp. Nó không xóa được những gì nằm trong chính bức ảnh, như số nhà hay biển tên đường phía sau bạn.

### Đặt khuôn mặt vào đúng chỗ

Lấp đầy luôn cắt từ giữa. Với các ảnh nguồn thường gặp:

| Ảnh gốc | Lấp đầy giữ lại | Vừa khít cho ra |
|---|---|---|
| Ảnh selfie dọc 3024 × 4032 (3:4) | 75% chiều cao ở giữa; 12,5% bị cắt ở trên và dưới | ảnh 375 × 500, dải 62–63 px trái và phải |
| Ảnh ngang 4032 × 3024 (4:3) | 75% chiều ngang ở giữa | ảnh 500 × 375, dải 62–63 px trên và dưới |
| Story hoặc ảnh chụp màn hình 1080 × 1920 (9:16) | 56% chiều cao ở giữa | khoảng 281 × 500, dải 109 px trái và phải |

Trong ảnh selfie, khuôn mặt thường nằm ở nửa trên, nên 12,5% mà Lấp đầy cắt ở trên có thể làm mất tóc. Hai cách xử lý:

1. **Cắt trước.** Mở ảnh trong [Cắt ảnh](/crop-image), chọn **1:1** và đặt hình vuông sao cho khuôn mặt ở giữa, có khoảng trống phía trên đầu. Rồi thả hình vuông vào đây; Lấp đầy không còn gì để cắt.
2. **Dùng Vừa khít** nếu muốn giữ cả bức ảnh. Với JPG bạn có dải trắng, trông có chủ ý trên nền sáng. Dải trong suốt của PNG để ứng dụng hiển thị theo cách của nó, nên để kết quả chắc chắn, hãy chuyển PNG sang JPG trước bằng [Chuyển đổi ảnh](/convert-image).

Muốn xem ảnh trông thế nào khi thành hình tròn, hãy chạy hình vuông qua [Cắt ảnh hình tròn](/circle-crop). Hình tròn bỏ đi bốn góc, khoảng 21,5% diện tích hình vuông (1 − π/4). Đừng để gì quan trọng ở các góc. Nhưng hãy tải lên hình vuông, không phải PNG tròn: các góc trong suốt của PNG tròn sẽ bị ứng dụng tô bằng màu gì đó tùy nó.

### Muốn phông nền gọn hơn?

[Xóa nền ảnh](/remove-background) tách bạn ra khỏi nền và cho đặt một màu trơn phía sau. Rồi đưa ảnh đó vào đây.

### Từng bước

1. Thả ảnh vào (JPG, PNG, WebP hoặc HEIC). Trên điện thoại, trình chọn tệp mở thư viện ảnh.
2. Giữ **Lấp đầy**, hoặc chuyển sang **Vừa khít**. Xem bản xem trước.
3. Tải về. Dòng kích thước hiện `500 × 500 px` và dung lượng tệp.
4. Trong WhatsApp, mở ảnh đại diện trong Cài đặt, chọn tải ảnh lên và chọn tệp vừa tải về.

### Nếu vẫn trông không ổn

- **Mờ:** ảnh nguồn nhỏ hơn 500 px, ví dụ ảnh nhỏ lưu từ trang web hay ảnh chụp màn hình. Hãy dùng ảnh gốc trong thư viện ảnh.
- **Mất tóc hoặc cằm:** Lấp đầy lấy phần giữa của một ảnh mà khuôn mặt không ở giữa. Hãy tự cắt về hình vuông trước, như ở trên.
- **Màu lạ ở góc hoặc dải đệm:** tệp là PNG có trong suốt, và ứng dụng tự quyết định hiển thị gì ở đó. Dùng JPG, hoặc PNG có nền màu trơn.

### Quyền riêng tư bạn tự kiểm tra được

Ảnh không bao giờ rời khỏi thiết bị: nó được đổi kích thước trên một canvas trong trình duyệt. Mở công cụ dành cho nhà phát triển, vào **Network** và thả ảnh. Bạn sẽ không thấy yêu cầu tải lên nào. Chế độ máy bay cũng chạy: mở trang, bật chế độ máy bay, rồi đổi kích thước một ảnh JPG hoặc PNG.
