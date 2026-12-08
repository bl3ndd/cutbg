---
title: Nén ảnh xuống 2 MB mà vẫn giữ nguyên độ phân giải
updated: 2026-10-07
---

### 2 MB thường đủ cho cả bức ảnh

Khác với giới hạn nhỏ như 100 KB, mức 2 MB hiếm khi khiến bạn mất pixel. Một ảnh điện thoại 12 megapixel thông thường (4.000 × 3.000) lưu dạng JPG chất lượng cao nặng khoảng 2,5–5 MB; đưa nó xuống dưới 2 MB thường chỉ cần giảm chất lượng JPG một chút, khó nhận ra nếu không phóng to 100%.

Những gì có thể kỳ vọng, đại khái:

- **Ảnh điện thoại 12 MP**: phần lớn trường hợp giữ được độ phân giải đầy đủ, chất lượng khoảng 70–85%
- **Ảnh máy ảnh 24 MP** (6.000 × 4.000): thường vẫn giữ kích thước gốc với chất lượng thấp hơn; ảnh rất nhiều chi tiết sẽ bị thu nhỏ đôi chút
- **Chế độ 48–200 MP của điện thoại**: ảnh nào vượt khoảng 16,7 megapixel sẽ được thu nhỏ về giới hạn canvas của trình duyệt trước (khoảng 4.700 × 3.500 với ảnh 4:3), rồi mới nén
- **Trang scan và ảnh chụp màn hình**: dạng JPG dễ dàng dưới 2 MB, kể cả ở độ phân giải cao

Tất cả chỉ là ước lượng: ảnh rừng rậm cần nhiều byte hơn ảnh chân dung đứng trước bức tường.

### Giới hạn 2 MB thường gặp ở đâu

Đây là mức mặc định rất phổ biến trong biểu mẫu tải lên: cổng nộp hồ sơ, đơn đăng ký yêu cầu bản scan CCCD hoặc bằng cấp, phiếu hỗ trợ, nền tảng học tập và công việc, file đính kèm trên diễn đàn và ứng dụng chat, một số ô ảnh đại diện. Các hệ thống này thường lưu file gốc, nên một ảnh độ phân giải đầy đủ được nén gọn gàng tốt hơn ảnh bị thu nhỏ quá mức.

### Trang này nén ảnh xuống 2 MB thế nào

- Mục tiêu là **2.000.000 byte**, tức 2 MB tính theo đơn vị thập phân. File vừa cả với trang tính 1 MB đúng bằng 1.000.000 byte, và càng dư với trang tính 1.048.576 byte. Bảng kết quả dùng đơn vị 1.024 byte, nên file như vậy hiện khoảng **1,91 MB** — điều đó là bình thường.
- Công cụ thử các mức chất lượng từ 92% xuống 40% và giữ mức cao nhất còn vừa. Kích thước chỉ bị giảm nếu ở 40% vẫn quá nặng — điều hiếm xảy ra ở mức 2 MB.
- Ảnh JPG, PNG hoặc WebP đã dưới giới hạn được trả lại nguyên vẹn.

### Chọn định dạng

- **JPG** là lựa chọn đúng cho ảnh chụp và bản scan. Được chấp nhận ở mọi nơi và dễ dàng vừa 2 MB.
- **PNG** là định dạng hay gây rắc rối. Ảnh chụp màn hình Full HD hay bản scan lớn ở dạng PNG dễ vượt 2 MB. Nếu không có nền trong suốt, trang này tự động lưu thành JPG. Nếu có, nó vẫn là PNG và có thể bị thu nhỏ — nếu trang chấp nhận WebP, [PNG sang WebP](/convert-image) giữ được nền trong suốt trong file nhỏ hơn.
- **HEIC** từ iPhone: chuyển trước bằng [HEIC sang JPG](/heic-to-jpg); nhiều biểu mẫu vốn không nhận HEIC.

### Cần file PDF dưới 2 MB?

Cổng nộp hồ sơ thường yêu cầu PDF thay vì ảnh. Hãy nén bản scan hoặc ảnh ở đây trước, rồi gộp lại bằng [JPG sang PDF](/jpg-to-pdf). Ảnh JPG được đưa vào PDF nguyên trạng, không nén lại, nên các trang đã nén sẽ cho ra một file PDF nhỏ. Nếu đã có sẵn PDF nặng, hãy dùng [Nén PDF](/compress-pdf).

### Có thể "tăng" file lên 2 MB không?

Không. Những tìm kiếm như "ảnh 2 MB" đôi khi xuất phát từ biểu mẫu yêu cầu dung lượng *tối thiểu*, nhưng nén chỉ làm file nhỏ đi. File dưới 2 MB được trả lại như cũ. Muốn file lớn hơn, hãy tăng kích thước pixel bằng [Thay đổi kích thước ảnh](/resize-image), hoặc lưu thành PNG bằng [JPG sang PNG](/convert-image) — PNG luôn nặng hơn JPG.

### Các mức giới hạn gần đó

Nếu biểu mẫu cho phép ít hơn, [1 MB](/compress-image-to-1mb) vẫn giữ phần lớn ảnh sắc nét ở kích thước màn hình. Nếu cho phép nhiều hơn, [3 MB](/compress-image) hoặc [5 MB](/compress-image-to-5mb) giúp bạn giữ chất lượng cao nhất. Nén hàng loạt hoạt động giống nhau ở mọi trang, cuối cùng nhận một file ZIP, và không có gì được tải lên — việc nén diễn ra trên thiết bị của bạn.
