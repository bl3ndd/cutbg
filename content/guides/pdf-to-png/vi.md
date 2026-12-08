---
title: PDF sang PNG, kèm kích thước điểm ảnh chính xác cho slide, poster và mọi khổ trang
updated: 2026-11-13
---

### Trang này làm gì

Nó kết xuất mọi trang của một tệp PDF thành PNG, mỗi trang một ảnh. PNG được chọn mặc định, với chất lượng **Cao**. Một trang sẽ được tải về thành một tệp, còn từ hai trang trở lên sẽ thành `pages.zip` với tên như `deck-page-1.png`, `deck-page-2.png`. Khung xem trước hiển thị sáu trang đầu tiên.

Cùng bộ chuyển đổi này có thể xuất JPG từ menu Định dạng. Để biết định dạng nào nhỏ hơn với trang chữ và bản scan, cùng bảng kích thước chung cho khổ Letter và A4, hãy xem [hướng dẫn PDF sang JPG](/pdf-to-jpg). Trang này nói về khi nào PNG là lựa chọn đúng và kích thước bạn thật sự nhận được.

### Vì sao dùng PNG cho slide, sơ đồ và văn bản

PNG không mất dữ liệu. Mỗi điểm ảnh trong tệp giống hệt những gì trình kết xuất PDF đã vẽ. JPG ở chất lượng 92 thoạt nhìn thì giống, nhưng nó thay đổi điểm ảnh dọc theo mọi đường biên sắc, vì JPG lưu ảnh dưới dạng các khối 8 × 8 mượt mà, và đường biên sắc không hợp với mô hình đó.

Chúng tôi đã đo trên một slide 16:9 có tiêu đề, biểu đồ cột và nhãn. Chúng tôi kết xuất nó bằng chính bộ máy mà trang này dùng (pdf.js trên Chromium), rồi so từng điểm ảnh JPG với bản kết xuất PNG chính xác:

| Cài đặt | Dung lượng PNG | Dung lượng JPG | Điểm ảnh JPG lệch hơn 8 mức | Điểm ảnh lệch nhất |
|---|---|---|---|---|
| Tiêu chuẩn | 29 KB | 24 KB | 1,32% | 63 trên 255 |
| Cao | 79 KB | 53 KB | 0,66% | 63 trên 255 |
| Tối đa | 148 KB | 100 KB | 0,45% | 63 trên 255 |

Các điểm ảnh bị thay đổi nằm đúng ở chỗ quan trọng: mép chữ, cột biểu đồ và đường kẻ. Ở kích thước xem bình thường bạn sẽ không để ý. Bạn sẽ để ý khi:

- **Phóng to hoặc cắt một phần trang.** Những quầng mờ nhạt quanh chữ sẽ lộ ra.
- **Chỉnh sửa ảnh.** Đổi màu một cột, xóa một nhãn hay cắt riêng một sơ đồ chỉ gọn gàng khi các vùng phẳng thật sự phẳng.
- **Nén lại lần nữa sau này.** Mỗi thế hệ JPG lại thêm nhiễu. Bắt đầu từ PNG nghĩa là chỉ mất một lần thay vì hai.
- **Chạy OCR hoặc bước nhận dạng chữ** trên kết quả. Mép sạch thì dễ đọc hơn.

Mặt trái: PNG lớn hơn JPG ở mọi mức cài đặt, kể cả trên slide đơn giản này. Với ảnh chụp và trang scan, PNG lớn hơn nhiều. Hướng dẫn PDF sang JPG có số liệu cụ thể. Nếu một trang chủ yếu là ảnh chụp, hãy chọn JPG.

### Kích thước điểm ảnh chính xác

Trang PDF được đo bằng point (72 point mỗi inch). Tiêu chuẩn, Cao và Tối đa kết xuất ở 1×, 2× và 3× giá trị đó, tức 72, 144 và 216 DPI. Hướng dẫn PDF sang JPG đã liệt kê US Letter và A4. Đây là các khổ phổ biến khác:

| Trang | Tiêu chuẩn | Cao | Tối đa |
|---|---|---|---|
| Slide PowerPoint màn hình rộng (13,33 × 7,5 in) | 960 × 540 | **1920 × 1080** | 2880 × 1620 |
| Slide Google Slides 16:9 (10 × 5,625 in) | 720 × 405 | 1440 × 810 | 2160 × 1215 |
| US Legal | 612 × 1008 | 1224 × 2016 | 1836 × 3024 |
| Tabloid / Ledger (11 × 17 in) | 792 × 1224 | 1584 × 2448 | 2376 × 3672 |
| A3 | 841 × 1190 | 1683 × 2381 | 2525 × 3571 |
| Poster A2 | 1190 × 1683 | 2381 × 3367 | 3440 × 4866 (208 DPI) |
| Poster A1 | 1683 × 2383 | 3367 × 4767 | 3438 × 4868 (147 DPI) |
| Poster A0 | 2383 × 3370 | 3441 × 4865 (104 DPI) | 3441 × 4865 (104 DPI) |
| Bản vẽ Arch D (24 × 36 in) | 1728 × 2592 | 3341 × 5011 (139 DPI) | 3341 × 5011 (139 DPI) |

Có hai điều đáng chú ý:

- **Slide PowerPoint ở mức Cao ra đúng 1920 × 1080**, Full HD. Rất hợp cho phần mềm dựng video, màn hình quảng cáo kỹ thuật số hay khung hình YouTube. Bản trình chiếu xuất từ Google Slides có khổ trang nhỏ hơn, nên hãy chọn Tối đa để vượt quá 2000 px chiều rộng.
- **Trang lớn sẽ chạm trần.** Mỗi trang bị giới hạn khoảng 16,7 megapixel (và 16.384 px ở cạnh dài), vì đó là mức tối đa Safari trên iPhone vẽ được. Với poster và bản vẽ lớn, Cao và Tối đa cho ra cùng một ảnh. Ảnh kết xuất luôn đầy đủ, không bao giờ bị cắt. Chỉ là nó có ít điểm ảnh hơn mức cài đặt hứa hẹn. Để có ảnh sắc nét hơn của một phần bản vẽ lớn, tốt hơn hãy dùng chính tệp PDF phóng to trong trình đọc của bạn.

Các trang có kích thước hoặc góc xoay khác cũng tính theo cùng công thức: chiều rộng và chiều cao tính bằng point × 1, 2 hoặc 3.

### Nền trong suốt? Không, nền trắng

PDF thật ra không có màu trang. Hầu hết trình đọc vẽ trang trên nền trắng. Bộ chuyển đổi này cũng vậy, nên **mọi ảnh PNG đều có nền trắng đục**, kể cả khi trang PDF không được tô gì. Đó là điều bạn muốn với tài liệu. Một trang trong suốt sẽ hiện thành ô caro trong trình chỉnh sửa ảnh, hoặc tối đen trên nền tối.

Nếu bạn cần lấy logo hoặc sơ đồ từ PDF với nền trong suốt:

1. Chuyển trang đó ở đây với mức Tối đa.
2. Cắt riêng phần bạn cần bằng [Cắt ảnh](/crop-image).
3. Thử [Xóa nền ảnh](/remove-background) trên phần đã cắt. Cách này hiệu quả nhất khi vật thể nổi bật rõ trên nền trắng.

Với logo bạn sẽ phóng to, hãy xin tệp vector gốc (SVG, EPS hoặc PDF nguồn). Điểm ảnh đã kết xuất không thể phóng to mà vẫn sạch nét.

### Giảm dung lượng tệp

Trang chữ dạng PNG thường từ vài chục đến vài trăm KB, nhưng bản scan và ảnh chụp nặng lên rất nhanh. Nếu biểu mẫu tải lên có giới hạn dung lượng:

- Đổi menu Định dạng sang JPG và chuyển đổi lại. Vẫn là trang đó, nhưng nhỏ hơn nhiều với ảnh chụp.
- Hoặc chuyển riêng từng ảnh PNG sau đó bằng [PNG sang JPG](/convert-image).
- Để chỉ chuyển vài trang của một tài liệu dài, hãy tách chúng ra trước bằng [Tách PDF](/split-pdf). Trang này luôn chuyển đổi mọi trang.

### Chữ trong PNG chỉ là điểm ảnh

Ảnh PNG của một trang không tìm kiếm hay chọn chữ được, và liên kết không còn hoạt động. Để trích dẫn, hãy sao chép chữ từ chính tệp PDF. Để ghép các trang trở lại thành PDF, hãy dùng [Ảnh thành PDF](/image-to-pdf). PDF có mật khẩu bảo vệ hoàn toàn không mở được ở đây. Hãy lưu một bản đã mở khóa từ trình đọc của bạn trước.
