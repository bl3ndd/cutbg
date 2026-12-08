---
title: "Nén ảnh dưới 10 KB: giữ được gì và mất gì"
updated: 2026-11-23
---

### 10 KB chứa được gì: số liệu đo thực tế

10 KB là cỡ ảnh thu nhỏ. Để xem đó là bao nhiêu hình ảnh, chúng tôi lưu ảnh thử thành JPG bằng bộ mã hóa canvas của Chromium 149, cũng là bộ mã hóa trang này dùng trên Chrome và Edge. Dung lượng tính bằng KB, mỗi KB là 1.000 byte. **In đậm** nghĩa là tệp dưới 10 KB.

**Ảnh chân dung nửa người** (ảnh studio trên phông trơn, thuộc phạm vi công cộng, lấy từ Wikimedia Commons)

| Kích thước | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 184 × 230 px | 12,0 | **7,9** | **5,7** | **4,5** |
| 240 × 300 px | 17,6 | 11,4 | **8,0** | **6,4** |
| 320 × 400 px | 26,7 | 16,8 | 11,6 | **9,1** |
| 400 × 500 px | 37,9 | 23,3 | 15,9 | 12,3 |

**Chữ ký** (nét đen chúng tôi tự vẽ trên nền trắng tinh)

| Kích thước | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 140 × 60 px | **2,3** | **1,9** | **1,6** | **1,4** |
| 350 × 150 px | **5,6** | **4,4** | **3,6** | **3,1** |
| 709 × 304 px | 12,9 | 10,1 | **8,1** | **7,0** |
| 1400 × 600 px | 31,4 | 24,6 | 19,8 | 17,2 |

Quy tắc ước lượng: ở 10 KB, ảnh khuôn mặt vẫn ổn ở khoảng **240 × 300 px**, còn chữ ký có thể rộng khoảng **700 px**. Chữ ký của chúng tôi là trường hợp lý tưởng. Ảnh chụp tờ giấy thật bằng điện thoại có hạt nhiễu và bóng đổ, và chúng tốn thêm byte ở cùng kích thước.

### Cái gì không giữ được

Cả một khung cảnh. Công cụ ép hai ảnh đường phố 12 megapixel chụp bằng iPhone (4032 × 3024, từ Wikimedia Commons) xuống còn **264 × 199** và **302 × 226 px**. Đó là ảnh xem trước, không còn là bức ảnh. Một trang giấy tờ scan cũng không được. Ở chiều rộng khoảng 300 px, chữ thường chỉ cao vài pixel nên không đọc được. Nếu biểu mẫu cần giấy tờ đọc được, có lẽ giới hạn cao hơn 10 KB, hoặc họ muốn PDF. Hãy kiểm tra trước khi thu nhỏ.

Ví dụ ở Việt Nam: hệ thống đăng ký thi tốt nghiệp THPT 2026 yêu cầu ảnh thí sinh có độ phân giải tối thiểu **400 × 600 pixel** (Công văn 1257/BGDĐT-QLCL ngày 19/3/2026, kiểm tra tháng 11/2026). Theo bảng trên, ảnh chân dung cỡ đó không thể xuống dưới 10 KB mà không bị thu nhỏ, nên trang này không hợp với ảnh thẻ cho những hệ thống như vậy. Hãy dùng [ảnh 4x6](/resize-image-4x6-cm) rồi nén ở mức cao hơn, như [100 KB](/compress-image-to-100kb).

### Trang này đưa ảnh về 10.000 byte thế nào

Mục tiêu là **10.000 byte**, nên tệp đạt yêu cầu dù trang web tính 1 KB là 1.000 hay 1.024 byte. Kết quả hiện khoảng **10 KB** vì trang tính theo đơn vị 1.024 byte.

Công cụ thử chất lượng 92% trước. Nếu tệp vẫn quá lớn, nó tìm mức chất lượng cao nhất trong khoảng 92% đến 40% mà vừa giới hạn. Nếu ngay cả 40% cũng không vừa, nó thu nhỏ chiều rộng và chiều cao rồi tìm lại. Nó không bao giờ xuống dưới 40%. Dưới mức đó JPEG vỡ thành khối thấy rõ, và một ảnh nhỏ sạch tốt hơn một ảnh lớn lem nhem.

Kết quả với cài đặt mặc định trên ảnh thử:

| Ảnh | Kết quả | Chất lượng |
|---|---|---|
| Chân dung, 2400 × 3000 | 325 × 406 px, 9.980 byte | khoảng 45% |
| Ảnh đường phố 1 | 264 × 199 px | khoảng 50% |
| Ảnh đường phố 2 | 302 × 226 px | khoảng 48% |
| Chữ ký, 2800 × 1200 | 944 × 405 px | khoảng 40% |

Công cụ giữ nhiều pixel nhất có thể, nên chất lượng nằm gần mức sàn. Nếu biểu mẫu chỉ hiển thị ảnh nhỏ, hãy tự giới hạn kích thước. Trong [Nén ảnh](/compress-image), đặt mục tiêu 10 KB và *Cạnh tối đa (px)* là 300. Bảng trên cho thấy ảnh chân dung 240 × 300 vừa ở 60% nhưng không vừa ở 80%, nên kết quả sẽ nằm giữa hai mức đó.

### "10–20 KB" không phải việc của trang này

Nhiều biểu mẫu đưa ra một khoảng, và mức tối thiểu cũng quan trọng. Ví dụ từ các thông báo chính thức ở Ấn Độ mà chúng tôi kiểm tra tháng 11/2026:

- **SSC**, thông báo CHSL 2025: chữ ký dạng JPEG **10 đến 20 KB**, khoảng 6,0 × 2,0 cm.
- **IBPS**, thông báo PO/MT-XV: chữ ký **10–20 KB**, ưu tiên 140 × 60 px.
- **e-Visa Ấn Độ**: ảnh dạng JPEG **10 KB đến 1 MB**.

Trang này dừng ở hoặc ngay dưới 10.000 byte, nên có thể trượt yêu cầu "tối thiểu 10 KB". Với những khoảng đó, hãy dùng [20 KB](/compress-image-to-20kb): nó cho ra ngay dưới 20 KB, nằm an toàn trong khoảng. Với ảnh e-Visa, [1 MB](/compress-image-to-1mb) giữ được nhiều chi tiết hơn hẳn.

Khi 10 KB thật sự đủ: bản tin CSIR NET tháng 12/2025 của NTA (Ấn Độ) yêu cầu chữ ký dạng JPG **4–30 KB**, nên tệp 10 KB vừa. Ảnh trong cùng bản tin phải **10–200 KB**, nên đừng dùng trang này cho ảnh.

### Chuẩn bị chữ ký cho mức 10 KB

1. **Ký bằng bút đen trên giấy trắng trơn.** Đó là yêu cầu của thông báo SSC và IBPS, và nền trắng sạch là thứ rẻ nhất để nén.
2. **Chụp hoặc scan dưới ánh sáng đều.** Bóng đổ và giấy ngả xám thêm byte mà không đem lại gì.
3. **Cắt sát** bằng [Cắt ảnh](/crop-image). Lề trống không tốn nhiều byte nhưng chiếm pixel. Công cụ thu nhỏ cả bức ảnh, nên chính chữ ký sẽ nhỏ đi.
4. **Rồi nén ở đây.**

### Khi không được

- **Biểu mẫu đòi 140 × 60 px và tối thiểu 10 KB.** Chữ ký sạch của chúng tôi ở 140 × 60 chỉ khoảng 2 KB, kể cả ở 92%. Nén không thêm được byte. Chỉ thêm pixel mới được. Phóng to bằng [Thay đổi kích thước ảnh](/resize-image) (bản 709 × 304 của chúng tôi là 12,9 KB ở 92%), rồi dùng trang 20 KB nếu vượt.
- **Kết quả vẫn là PNG.** Ảnh của bạn có điểm ảnh trong suốt, thường gặp với chữ ký từ ứng dụng vẽ. Nó được giữ dạng PNG và chỉ thu nhỏ kích thước pixel. Nếu biểu mẫu đòi JPG, hãy chuyển trước bằng [PNG sang JPG](/convert-image).
- **"Không thể đưa ảnh này dưới 10 KB kể cả ở kích thước rất nhỏ."** Bạn đã nhận được tệp nhỏ nhất công cụ làm được. Điều này hiếm gặp với JPG, vì công cụ cứ thu nhỏ đến khi vừa. Nếu gặp, khả năng cao tệp là PNG trong suốt, hãy chuyển sang JPG rồi thử lại.
- **Tệp của bạn đã dưới 10 KB.** Nếu không có EXIF, GPS hay XMP, bạn nhận lại nguyên trạng. Nếu có, nó được lưu lại không kèm siêu dữ liệu, không lớn hơn bản gốc.
- **HEIC từ iPhone** đưa vào trực tiếp được và ra thành JPG.

Bạn có thể thả nhiều tệp cùng lúc. Mỗi tệp được tìm mức nén riêng, và bạn tải về một tệp ZIP.

### Tệp của bạn ở lại trên thiết bị

Việc nén chạy trong trình duyệt. Muốn kiểm tra? Mở DevTools (F12), vào thẻ **Network**, rồi chọn một tệp. Bạn sẽ không thấy yêu cầu tải lên nào. Khi trang đã tải xong, bạn thậm chí có thể bật chế độ máy bay và vẫn nén được JPG, PNG hay WebP. HEIC là ngoại lệ: lần đầu nó có thể cần tải bộ giải mã. Dữ liệu máy ảnh và GPS bị xóa khỏi mọi tệp đã nén.
