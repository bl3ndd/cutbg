---
title: Đưa ảnh xuống dưới 100 KB mà không làm hỏng ảnh
updated: 2026-11-23
---

### 100 KB chứa được bao nhiêu pixel: số liệu đo thực tế

Chúng tôi lấy hai ảnh thật 12 megapixel chụp bằng iPhone 13 Pro (4032 × 3024). Một ảnh là cảnh đường phố nhiều chi tiết, ảnh kia là một tấm biển trên bức tường trơn. Chúng tôi thu nhỏ từng ảnh và lưu thành JPG bằng bộ mã hóa canvas của Chromium, cũng là bộ mã hóa mà trang này dùng trên Chrome và Edge. Dung lượng tính bằng KB, mỗi KB là 1.000 byte. **In đậm** nghĩa là lọt dưới 100 KB.

**Cảnh đường phố nhiều chi tiết**

| Cạnh dài | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (gốc) | 3.398 | 1.864 | 1.152 | 830 |
| 1600 px | 561 | 341 | 223 | 166 |
| 1280 px | 377 | 231 | 151 | 112 |
| 1024 px | 250 | 154 | 101 | **75** |
| 800 px | 162 | **100** | **66** | **49** |
| 640 px | 108 | **67** | **44** | **33** |

**Tấm biển trên bức tường trơn**

| Cạnh dài | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 4032 px (gốc) | 3.116 | 1.468 | 821 | 556 |
| 1600 px | 396 | 225 | 142 | 107 |
| 1280 px | 261 | 151 | **99** | **74** |
| 1024 px | 173 | 103 | **69** | **52** |
| 800 px | 114 | **70** | **47** | **36** |
| 640 px | **78** | **49** | **33** | **25** |

Vậy câu trả lời cho "100 KB là bao nhiêu pixel" là khoảng **800–1.000 px ở cạnh dài với chất lượng tốt** cho một bức ảnh bình thường. Chi tiết dày đặc như tán lá, sỏi đá, đám đông hay mặt nước đẩy bạn về phía con số thấp. Các vùng phẳng như tường, bầu trời hay phông nền trơn cho phép bạn để lớn hơn. Safari và Firefox dùng bộ mã hóa JPEG khác, nên dung lượng sẽ hơi khác một chút.

### Trang này làm gì với một ảnh 12 MP

Mục tiêu là **100.000 byte**. Công cụ thử chất lượng 92% trước. Nếu vẫn quá lớn, nó tìm mức chất lượng cao nhất trong khoảng 92% đến 40% mà vừa giới hạn. Nếu ngay cả 40% cũng không vừa, nó thu nhỏ chiều rộng và chiều cao rồi tìm lại. Nó không bao giờ xuống dưới 40%, vì ở đó JPEG vỡ thành từng khối.

Với hai ảnh ở trên, cài đặt mặc định cho ra:

| Ảnh | Kết quả | Dung lượng |
|---|---|---|
| Cảnh đường phố | 1111 × 833 px ở chất lượng khoảng 48% | 99,3 KB |
| Tấm biển trên tường | 1416 × 1062 px ở chất lượng khoảng 48% | 99,9 KB |

Tức là nhiều pixel nhất có thể với chất lượng khá thấp. Nếu biểu mẫu dù sao cũng chỉ hiển thị ảnh nhỏ, hãy tự giới hạn kích thước và chất lượng sẽ tăng lên. Khi đặt *Cạnh tối đa (px)* là 1.000 px trong [Nén ảnh](/compress-image) (mục tiêu 100 KB), hai ảnh đó ra ở chất lượng **61%** và **80%**.

### Có tệp 100 KB sạch đẹp hơn

1. **Cắt** lấy phần quan trọng, như chỉ khuôn mặt hoặc chỉ tờ giấy tờ. Dùng [Cắt ảnh](/crop-image).
2. **Đổi kích thước** về khoảng 1.000 px ở cạnh dài bằng [Thay đổi kích thước ảnh](/resize-image), hoặc đặt *Cạnh tối đa (px)* trong [Nén ảnh](/compress-image).
3. **Sau đó nén** ở đây.

Hãy dùng JPG cho ảnh chụp. PNG không mất dữ liệu và hiếm khi đưa được ảnh chụp xuống dưới 100 KB ở kích thước dùng được.

### 100 KB hay 100 KiB?

Một kilobyte có thể là 1.000 byte hoặc 1.024 byte, và biểu mẫu tải lên gần như không bao giờ nói rõ là loại nào. Trang này nhắm tới 100.000 byte, con số nhỏ hơn trong hai, nên tệp đạt yêu cầu theo cả hai cách tính.

Đó cũng là lý do kết quả ghi **98 KB**. Công cụ hiển thị dung lượng theo đơn vị 1.024 byte, và 100.000 byte ÷ 1.024 = 97,7. File Explorer của Windows cũng đếm như vậy và hiển thị 98 KB. Finder trên macOS dùng đơn vị 1.000 byte, nên nó hiển thị cùng tệp đó là 100 KB. Tệp không có vấn đề gì cả.

### Giới hạn 100 KB xuất hiện ở đâu

Một ví dụ chúng tôi đã kiểm tra: các thông báo thi tuyển ngân hàng IBPS gần đây ở Ấn Độ (2025–26) yêu cầu **bản cam kết viết tay** dạng JPG 50–100 KB, khoảng 800 × 400 px ở 200 DPI. Cũng các thông báo đó yêu cầu ảnh chân dung 20–50 KB và chữ ký 10–20 KB. Với những mục này, hãy dùng [50 KB](/compress-image) và [20 KB](/compress-image-to-20kb).

Giới hạn thay đổi giữa các thông báo, nên hãy luôn làm theo thông báo của kỳ thi hoặc cổng nộp hồ sơ của bạn.

### Ảnh thẻ cho hồ sơ trực tuyến ở Việt Nam

Ở Việt Nam, văn bản chính thức chúng tôi đọc thường ghi số pixel hoặc cỡ in, không ghi KB (kiểm tra tháng 11/2026):

- **Thi tốt nghiệp THPT 2026:** Công văn 1257/BGDĐT-QLCL ngày 19/3/2026 yêu cầu ảnh thí sinh trên hệ thống có độ phân giải **tối thiểu 400 × 600 pixel**, chụp theo kiểu căn cước, không quá 6 tháng. Không ghi giới hạn KB.
- **Hộ chiếu phổ thông:** tờ khai TK01 kèm Thông tư 69/2026/TT-BCA ghi ảnh cỡ **4cm x 6cm**, phông nền trắng. Chúng tôi không xác minh được giới hạn dung lượng trên Cổng dịch vụ công Bộ Công an, nên hãy đọc dòng hướng dẫn ở ô tải ảnh.

Nếu cổng của bạn có giới hạn 100 KB, hãy làm theo thứ tự: đổi ảnh về [ảnh 4x6](/resize-image-4x6-cm) (472 × 709 px) trước, rồi nén ở đây. Theo bảng đo ở trên, ảnh có cạnh dài 800 px đã vừa 100 KB ở chất lượng 80% với cả hai ảnh thử, nên ảnh có cạnh dài 709 px thường vừa mà không phải giảm pixel. Dù vậy, hãy kiểm tra kích thước sau khi nén: nếu nó xuống dưới 400 × 600, hệ thống thi sẽ không nhận.

### "Từ 50 KB đến 100 KB"

Những khoảng như thế này rất phổ biến. Trang này nhắm ngay dưới giá trị trên, nên một ảnh lớn thường rơi vào mức hơi dưới 100 KB, nằm trong khoảng. Hãy để ý các trường hợp sau:

- **Tệp của bạn đã dưới giới hạn.** Nếu nó không có EXIF, GPS hay XMP, bạn nhận lại nguyên trạng. Nếu có, nó được lưu lại không kèm siêu dữ liệu, với dung lượng không lớn hơn bản gốc. Dù thế nào, tệp 30 KB vẫn ở quanh mức 30 KB. Nếu con số đó dưới mức tối thiểu, hãy thêm pixel bằng [Thay đổi kích thước ảnh](/resize-image) (nhiều pixel hơn nghĩa là nhiều byte hơn) rồi kiểm tra lại.
- **Biểu mẫu còn yêu cầu kích thước chính xác**, như 800 × 400 px. Hãy đổi kích thước về đúng con số đó trước. Ở kích thước nhỏ, ảnh thường vừa dưới 100 KB với chất lượng đầy đủ.

### Khi vẫn không được

- **Kết quả vẫn là PNG.** Ảnh của bạn có điểm ảnh trong suốt (thường gặp với chữ ký và logo), nên nó được giữ dạng PNG và chỉ thu nhỏ kích thước pixel. Nếu biểu mẫu không cần vùng trong suốt, hãy chuyển đổi bằng [PNG sang JPG](/convert-image) trước.
- **Biểu mẫu từ chối WebP.** Ở đây WebP vẫn là WebP. Hãy chuyển đổi bằng [WebP sang JPG](/convert-image).
- **Ảnh HEIC của iPhone** có thể đưa vào trực tiếp. Chúng được giải mã trên thiết bị của bạn và ra thành JPG.
- **Bạn cần giới hạn khác.** Thử [50 KB](/compress-image) hoặc [20 KB](/compress-image-to-20kb) cho giới hạn chặt hơn. [150 KB](/compress-image) hoặc [200 KB](/compress-image) giữ được nhiều chi tiết hơn rõ rệt.

Bạn có thể thả nhiều tệp cùng lúc. Mỗi tệp được xử lý riêng và bạn nhận về một tệp ZIP. GPS và dữ liệu máy ảnh bị xóa khỏi mọi tệp đầu ra.
