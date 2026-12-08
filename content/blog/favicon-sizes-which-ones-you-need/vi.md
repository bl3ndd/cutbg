---
title: 'Kích thước Favicon: Cái nào bạn thực sự cần trong năm 2025'
description: >-
  Hướng dẫn bằng tiếng Anh đơn giản về kích thước favicon: 16x16, 32x32,
  180x180, 192 và 512, cái nào các trình duyệt hiện đại sử dụng, và HTML để thêm
  vào.
date: '2026-10-12'
keyword: favicon size
tool: favicon-generator
---

Tìm kiếm "kích thước favicon" và bạn sẽ thấy một bức tường những con số mâu thuẫn: 16x16, 32x32, 48x48, 64, 180, 192, 256, 512. Hầu hết những danh sách đó được viết một thập kỷ trước và không bao giờ được cập nhật. Trên thực tế, một trang web hiện đại cần khoảng bốn tệp, và bạn có thể tạo tất cả chúng trong một lần với [trình tạo favicon](/favicon-generator) — nó chạy hoàn toàn trong trình duyệt của bạn, vì vậy logo của bạn không bao giờ rời khỏi máy của bạn.

Dưới đây là những gì mỗi kích thước thực sự dùng để làm, và những gì bạn có thể an toàn bỏ qua.

## Các kích thước vẫn còn quan trọng

### 16x16 và 32x32 — các tab trình duyệt và dấu trang

Đây là favicon cổ điển. 16x16 là những gì bạn thấy trong một dải tab đông đúc; 32x32 được sử dụng trên màn hình high-DPI, thanh dấu trang và một số giao diện thanh địa chỉ. Cả hai theo truyền thống được đóng gói trong một tệp `favicon.ico` duy nhất, có thể chứa nhiều độ phân giải cùng một lúc. Windows cũng kéo 48x48 từ `.ico` giống nhau cho các phím tắt trên máy tính để bàn, vì vậy việc bao gồm nó hầu như không tốn chi phí gì.

### 180x180 — biểu tượng Apple touch

Khi ai đó nhấn vào "Thêm vào Màn hình Chính" trên iPhone hoặc iPad, Safari tìm kiếm `apple-touch-icon.png` ở 180x180. Nếu nó không có, iOS chụp ảnh trang của bạn và sử dụng nó thay thế, có vẻ tệ hại. PNG duy nhất này bao gồm mọi thiết bị iOS hiện tại vì hệ thống thu nhỏ kích thước khi cần.

### 192x192 và 512x512 — Android và PWA

Android Chrome và các ứng dụng web có thể cài đặt đọc biểu tượng từ `site.webmanifest` của bạn. 192 là biểu tượng màn hình chính; 512 được sử dụng cho màn hình khởi động và danh sách ứng dụng. Nếu bạn muốn trang của mình có thể cài đặt được, bạn cần cả hai.

### SVG — tùy chọn nhưng tốt

Firefox và Chrome đều hỗ trợ favicon SVG, giữ hình ảnh sắc nét ở bất kỳ kích thước nào và có thể phản hồi với chế độ tối bằng media query bên trong tệp. Nó là một phần thưởng, không phải là thay thế — Safari và các trình duyệt cũ hơn vẫn muốn các phiên bản raster.

## Những cái bạn có thể bỏ qua

64x64, 96x96, 128x128, toàn bộ tập hợp các hình ảnh gạch Windows và hàng chục tệp `apple-touch-icon-76x76` cũ. Chúng là cần thiết cho các thiết bị đã phần lớn biến mất. Gửi hai mươi tệp biểu tượng làm phình kho lưu trữ của bạn và không đạt được bất cứ điều gì đo lường được.

## HTML

Thả các tệp vào thư mục gốc trang web của bạn và thêm điều này vào `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

Và trong manifest:

```json
"icons": [
  { "src": "/icon-192.png", "type": "image/png", "sizes": "192x192" },
  { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" }
]
```

## Thiết kế cho 16 pixel

Phần khó không phải là xuất, mà là một logo đầy đủ trở thành bột mì ở 16x16. Một vài điều giúp ích:

- **Sử dụng một đoạn, không phải toàn bộ logo.** Một chữ cái, một ký tự, một hình dạng. Wordmark không thể đọc được ở kích thước tab.
- **Bắt đầu vuông.** Nếu nguồn của bạn là logo rộng, [cắt nó thành hình vuông](/crop-image) trước tiên để trình tạo không phải thêm hộp thư với khoảng trống trống.
- **Giữ độ tương phản cao.** Các đường viền mỏng biến mất. Các hình dạng rắn tồn tại.
- **Quyết định về nền.** Một PNG trong suốt thích ứng với chrome trình duyệt sáng và tối; nếu dấu hiệu của bạn tối, hãy xem xét cung cấp cho nó một ô màu rắn thay thế. Bạn có thể [loại bỏ nền](/remove-background) từ ảnh chụp màn hình logo trong vài giây nếu bạn chỉ có JPG phẳng.
- **Ghi nhớ vùng an toàn.** Android che biểu tượng thành hình tròn và squircle, vì vậy hãy để khoảng 10% phần đệm xung quanh cạnh của tác phẩm 512 của bạn.

Nếu bạn khớp nền của favicon với màu thương hiệu của trang web, [bộ chọn màu hình ảnh](/color-picker) sẽ kéo hex chính xác từ ảnh chụp hiện có — cũng hữu ích cho thẻ meta `theme-color`.

## Tạo toàn bộ tập hợp cùng một lúc

Không tải lên: thả PNG hoặc SVG hình vuông vào [trình tạo favicon miễn phí dựa trên trình duyệt](/favicon-generator) và nó tạo ra `.ico`, biểu tượng Apple touch và 192/512 PNG cục bộ, trong tab của riêng bạn. Không có gì được gửi đến máy chủ, không có đăng ký, và không có bản sao logo chưa phát hành của bạn kết thúc lên ngồi trong bucket lưu trữ của người khác.

Sau đó phóng to trình duyệt của bạn, nhìn vào tab, và hỏi câu hỏi duy nhất quan trọng: bạn có thể nói nó là gì không?
