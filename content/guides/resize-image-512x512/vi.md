---
title: "Ảnh 512×512: icon Google Play, sticker Telegram và icon PWA"
updated: 2026-11-23
---

### Trang này tạo ra gì

Một ảnh vuông đúng **512 × 512 pixel**.

- **Lấp đầy (cắt)**, mặc định, co giãn ảnh phủ kín hình vuông và cắt phần thừa hai bên, giữ **phần giữa**.
- **Vừa khít (không cắt)** giữ cả bức ảnh và đệm phần còn lại: **trong suốt** nếu kết quả là PNG hoặc WebP, **trắng** nếu là JPG.
- **Định dạng theo tệp của bạn**, và với 512 × 512 điều này quan trọng hơn ở bất kỳ đâu:
  - PNG vẫn là **PNG**, giữ độ trong suốt.
  - **SVG** và **GIF** ra thành PNG. SVG được vẽ trước ở 2048 px theo cạnh dài rồi mới thu nhỏ, nên logo vẫn sắc nét. GIF động chỉ giữ khung hình đầu tiên.
  - WebP vẫn là WebP nếu trình duyệt lưu được (Safari thì không: ở đó nó thành PNG nếu có trong suốt, JPG nếu không).
  - **JPG vẫn là JPG**, và HEIC của iPhone thành JPG. JPG không có độ trong suốt và không được các mục đích đòi PNG bên dưới chấp nhận.
- **Siêu dữ liệu bị xóa**; tệp được đặt tên kiểu `logo-512x512.png`.

Vậy nếu bạn cần PNG mà chỉ có JPG, hãy chuyển trước bằng [Chuyển đổi ảnh](/convert-image), rồi đổi kích thước ở đây.

### Ở đâu bắt buộc 512 × 512

Theo tài liệu chính thức, kiểm tra tháng 11/2026:

| Mục đích | Thông số chính thức | Nguồn |
|---|---|---|
| Icon ứng dụng trên Google Play | 512 × 512 px, PNG 32-bit có kênh alpha, tối đa 1024 KB | Play Console Help, "Add preview assets to showcase your app" |
| Thiết kế icon Google Play | sRGB; hình vuông đầy đủ, không bo góc hay đổ bóng trong tệp: Google Play tự áp mặt nạ (bán kính góc bằng 30% cỡ icon) và đổ bóng; vùng trong suốt hiện màu nền của giao diện Play | Android Developers, "Google Play icon design specifications" |
| Sticker tĩnh Telegram | một cạnh đúng 512 px, cạnh kia 512 px hoặc nhỏ hơn; PNG hoặc WEBP | core.telegram.org/stickers |
| Emoji tùy chỉnh Telegram | đúng 100 × 100 px (không phải cỡ này) | cùng trang |
| Ứng dụng web cài đặt được (PWA) | Chromium cần tối thiểu một icon 192 × 192 và một icon 512 × 512 trong manifest | web.dev, "Add a web app manifest" |
| Icon PWA dạng maskable | nội dung quan trọng nằm trong hình tròn ở giữa có bán kính 40% chiều rộng icon; phần mép ngoài có thể bị cắt | web.dev, "Adaptive icon support in PWAs with maskable icons" |

### Icon Google Play: cần để ý gì

- **Dùng Lấp đầy, hoặc bắt đầu từ ảnh vuông.** Vừa khít trên PNG để lại dải trong suốt, và Google nói vùng trong suốt sẽ hiện màu nền giao diện Play. Với Play, hình vuông nên được lấp kín từ mép đến mép.
- **Để góc vuông.** Đừng bo góc hay thêm đổ bóng; Play tự làm cả hai.
- **Dung lượng tệp.** Ảnh 512 × 512 có kênh alpha chưa nén là đúng 1.048.576 byte (512 × 512 × 4). Nén PNG làm phần lớn icon nhỏ hơn nhiều, nhưng một ảnh chụp nhiều nhiễu lưu thành PNG có thể sát mức 1024 KB. Thẻ kết quả hiện dung lượng tệp, nên hãy xem trước khi tải lên.

### Sticker Telegram: công thức chạy được

1. Chạy ảnh qua [Xóa nền ảnh](/remove-background). Bạn nhận PNG nền trong suốt, đúng như trang sticker của Telegram gợi ý để sticker nổi bật.
2. Thả PNG đó vào đây và chọn **Vừa khít**. Toàn bộ phần đã tách được giữ lại và khoảng trống còn lại trong suốt, nên kết quả là PNG 512 × 512. Cả hai cạnh đều 512, đáp ứng quy tắc "một cạnh đúng 512".
3. Tải lên một bộ sticker bằng mini app **@Stickers** của Telegram, mà cùng trang đó chỉ tới.

Lấp đầy cũng cho ra 512 × 512, nhưng nó cắt phần đã tách nếu không vuông. Vừa khít an toàn hơn cho sticker. Sticker động (.TGS) và sticker video (.WEBM) là định dạng khác, trang này không tạo chúng.

### Icon PWA: vùng an toàn

Ở 512 px, vùng an toàn maskable là hình tròn ở giữa đường kính khoảng 410 px (bán kính 40% = 204,8 px). Trang này không thêm lề đó giúp bạn được. Lấp đầy cắt về phía mép còn Vừa khít chỉ đệm cạnh ngắn. Nếu logo của bạn kín cả hình vuông, hãy thêm lề trong bản thiết kế trước khi đổi kích thước. Chrome DevTools hiển thị được vùng này: trong bảng **Application**, mục **Icons** có tùy chọn "Show only the minimum safe area for maskable icons".

Nếu bạn cần cả bộ cho một trang web, [Tạo favicon](/favicon-generator) làm từ một ảnh: các PNG 512 × 512 và 192 × 192, một tệp `site.webmanifest` trỏ tới chúng, và các icon tab 16–48 px.

### Lấp đầy cắt mất gì

Với ảnh nguồn không vuông, Lấp đầy giữ hình vuông ở giữa: ảnh 4:3 mất 25% chiều ngang, banner 16:9 mất 44%. Với logo có chữ, điều đó thường cắt mất chữ. Hãy dùng Vừa khít hoặc cắt về 1:1 trong [Cắt ảnh](/crop-image) trước. Ảnh nguồn nhỏ hơn 512 px sẽ bị phóng to, và các cạnh bị mềm. Với logo, hãy bắt đầu từ SVG hoặc bản PNG lớn nhất bạn có.

### Quyền riêng tư bạn tự kiểm tra được

Ảnh được đổi kích thước trên một canvas trong trình duyệt. Công cụ dành cho nhà phát triển → **Network**: thả một tệp và bạn sẽ không thấy yêu cầu tải lên nào. Khi trang đã mở, chế độ máy bay cũng không làm nó dừng (với JPG, PNG, WebP, SVG và GIF).
