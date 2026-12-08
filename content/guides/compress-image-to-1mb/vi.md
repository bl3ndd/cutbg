---
title: "Nén ảnh dưới 1 MB cho email, biểu mẫu và cổng nộp hồ sơ"
updated: 2026-11-23
---

### 1 MB đủ cho một ảnh điện thoại ở độ phân giải đầy đủ

1 MB nghe có vẻ chật so với một ảnh điện thoại 3–4 MB, nhưng phần lớn là đủ. Chúng tôi lưu hai ảnh đường phố 12 megapixel thật chụp bằng iPhone (4032 × 3024, từ Wikimedia Commons) thành JPG bằng bộ mã hóa canvas của Chromium 149, cũng là bộ mã hóa trang này dùng trên Chrome và Edge. Dung lượng tính bằng KB, mỗi KB là 1.000 byte. **In đậm** nghĩa là dưới 1 MB.

**Cảnh phố Shibuya, iPhone 12 Pro**

| Cạnh dài | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (gốc) | 3.266 | 1.777 | 1.128 | **833** |
| 3200 px | 1.890 | 1.130 | **741** | **560** |
| 2400 px | 1.158 | **706** | **471** | **358** |
| 2000 px | **841** | **521** | **350** | **266** |
| 1600 px | **580** | **364** | **246** | **187** |

**Phố Milwaukee, iPhone SE**

| Cạnh dài | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (gốc) | 2.873 | 1.616 | 1.026 | **759** |
| 3200 px | 1.742 | 1.024 | **665** | **497** |
| 2400 px | 1.055 | **627** | **412** | **309** |
| 2000 px | **756** | **457** | **302** | **227** |
| 1600 px | **514** | **313** | **208** | **156** |

Tóm lại: ở 1 MB, một ảnh 12 MP có thể giữ **toàn bộ pixel ở chất lượng trung bình**, hoặc khoảng **2.000–2.400 px ở cạnh dài với chất lượng cao**. Safari và Firefox dùng bộ mã hóa JPEG khác, nên con số sẽ hơi khác.

### Trang này làm gì với một ảnh 12 MP

Mục tiêu là **1.000.000 byte**. Biểu mẫu có thể tính 1 MB là 1.000.000 hoặc 1.048.576 byte, và tệp đạt cả hai. Công cụ thử chất lượng 92% trước, rồi tìm mức chất lượng cao nhất trong khoảng 92% đến 40% mà vừa giới hạn. Nó chỉ giảm chiều rộng và chiều cao nếu ngay cả 40% cũng quá lớn. Với một ảnh điện thoại bình thường ở mức 1 MB, chuyện đó không xảy ra.

| Ảnh | Kết quả | Dung lượng |
|---|---|---|
| Phố Shibuya | 4032 × 3024 px ở chất lượng khoảng 51% | 978.829 byte |
| Phố Milwaukee | 4032 × 3024 px ở chất lượng khoảng 58% | 981.812 byte |
| Chân dung studio (2400 × 3000, 7,2 MP) | 2400 × 3000 px ở chất lượng khoảng 87% | 969.112 byte |

Khung kết quả tính theo đơn vị 1.024 byte. Mọi tệp dưới 1.048.576 byte đều hiện bằng KB. Kết quả Shibuya của chúng tôi hiện **956 KB**, không phải "1 MB", và kể cả tệp đúng 1.000.000 byte cũng hiện 977 KB. File Explorer của Windows đếm giống vậy. Finder trên macOS dùng đơn vị 1.000 byte và hiện tệp Shibuya là 979 KB. Tệp không có vấn đề gì.

### Ít pixel hơn, chất lượng cao hơn

Cài đặt mặc định giữ mọi pixel ở mức chất lượng khá thấp. Cổng nộp hồ sơ và bản xem trước email thường hiển thị ảnh nhỏ hơn nhiều so với 4032 px, nên thường tốt hơn là bỏ bớt pixel để giữ chất lượng. Trong [Nén ảnh](/compress-image), đặt mục tiêu **1000 KB** và *Cạnh tối đa (px)*:

- **2400**: ảnh Shibuya ra ở chất lượng khoảng **89%** (984 KB), ảnh Milwaukee ở **90%** (950 KB)
- **2000**: cả hai vừa ở mức cao nhất, **92%**, với 841 KB và 756 KB

### Bạn gặp giới hạn 1 MB ở đâu

Một ví dụ chúng tôi đã kiểm tra (tháng 11/2026): cổng **e-Visa Ấn Độ** yêu cầu ảnh dạng **JPEG từ 10 KB đến 1 MB**, chiều cao và chiều rộng bằng nhau. Ảnh điện thoại là 4:3, nên hãy cắt về hình vuông bằng [Cắt ảnh](/crop-image) trước. Cùng cổng đó yêu cầu trang thông tin hộ chiếu dạng **PDF 10–300 KB**. Việc đó hãy dùng [Nén PDF](/compress-pdf).

Chúng tôi chưa xác minh được một cổng chính thức nào của Việt Nam ghi đúng giới hạn 1 MB. Giới hạn tệp đính kèm và tải lên khác nhau tùy trang và có thể thay đổi, nên hãy luôn theo con số mà biểu mẫu ghi.

### Đã dưới 1 MB rồi?

Ảnh lưu từ ứng dụng nhắn tin thường đã bị nén, nên hãy xem dung lượng trước. Một tệp JPG, PNG hoặc WebP dưới giới hạn và không có EXIF, GPS hay XMP sẽ được trả lại nguyên trạng. Nếu có siêu dữ liệu, nó được lưu lại không kèm siêu dữ liệu, không lớn hơn bản gốc. Dù thế nào nó cũng không bị phình lên gần 1 MB.

### Ảnh chụp màn hình PNG và bản scan

PNG không có thiết lập chất lượng, nên công cụ xử lý nó theo độ trong suốt:

- **Không có điểm ảnh trong suốt** (phần lớn ảnh chụp màn hình và bản scan): lưu thành JPG. Hãy nhìn kỹ chữ nhỏ, vì JPG có thể để lại vệt mờ quanh chữ.
- **Có trong suốt** (logo, ảnh đã tách nền): vẫn là PNG và chỉ thu nhỏ kích thước pixel đến khi vừa. Nếu trang nhận WebP, [PNG sang WebP](/convert-image) giữ được độ trong suốt trong tệp nhỏ hơn nhiều.

WebP vẫn là WebP ở đây. Nếu biểu mẫu chỉ nhận JPG, hãy chuyển bằng [WebP sang JPG](/convert-image). Ảnh HEIC của iPhone đưa vào trực tiếp được và ra thành JPG.

### Gửi cả loạt

Bạn có thể thả cả bộ ảnh cùng lúc. Mỗi ảnh được nén riêng xuống dưới 1 MB, và bạn tải về một tệp ZIP. Nhớ rằng giới hạn tính theo từng tệp. Nếu dịch vụ email giới hạn cả thư, mười ảnh 1 MB vẫn cộng lại thành 10 MB. Với nhiều trang giấy tờ, [Ảnh sang PDF](/image-to-pdf) gộp chúng thành một tài liệu. Cần nhiều hay ít chỗ hơn? Thử [2 MB](/compress-image-to-2mb), [250 KB](/compress-image-to-250kb), hoặc bất kỳ con số nào trong [Nén ảnh](/compress-image).

### Tệp của bạn ở lại trên thiết bị

Việc nén chạy trong trình duyệt, và bạn có thể tự kiểm tra. Mở DevTools (F12), vào thẻ **Network**, rồi chọn một tệp. Bạn sẽ không thấy yêu cầu tải lên nào. Khi trang đã tải xong, nó vẫn chạy ở chế độ máy bay với JPG, PNG và WebP. HEIC có thể cần tải bộ giải mã ở lần đầu. GPS và dữ liệu máy ảnh bị xóa khỏi mọi tệp đã nén.
