---
title: "Nén ảnh dưới 20 KB: ảnh thẻ và chữ ký cho biểu mẫu trực tuyến"
updated: 2026-11-23
---

### 20 KB chứa được gì: số liệu đo thực tế

Chúng tôi lưu ảnh thử thành JPG bằng bộ mã hóa canvas của Chromium 149, cũng là bộ mã hóa trang này dùng trên Chrome và Edge. Dung lượng tính bằng KB, mỗi KB là 1.000 byte. **In đậm** nghĩa là từ 20 KB trở xuống.

**Ảnh chân dung nửa người** (ảnh studio trên phông trơn, thuộc phạm vi công cộng, lấy từ Wikimedia Commons)

| Kích thước | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 200 × 230 px | **12,8** | **8,4** | **6,0** | **4,9** |
| 320 × 400 px | 26,7 | **16,8** | **11,6** | **9,1** |
| 400 × 500 px | 37,9 | 23,3 | **15,9** | **12,3** |
| 480 × 600 px | 50,4 | 30,4 | 20,4 | **15,6** |

**Chữ ký** (nét đen chúng tôi tự vẽ trên nền trắng tinh)

| Kích thước | Chất lượng 92% | 80% | 60% | 40% |
|---|---|---|---|---|
| 140 × 60 px | **2,3** | **1,9** | **1,6** | **1,4** |
| 709 × 236 px | **11,1** | **8,5** | **6,9** | **6,0** |
| 1400 × 600 px | 31,4 | 24,6 | **19,8** | **17,2** |

Ở mức 20 KB, ảnh khuôn mặt vẫn sạch ở khoảng **320 × 400 px**, hoặc **400 × 500 px** với chất lượng thấp hơn. Chữ ký của chúng tôi là trường hợp lý tưởng: ảnh chụp tờ giấy thật bằng điện thoại có hạt nhiễu và bóng đổ, và chúng tốn thêm byte.

### Ảnh thẻ 4×6 vừa 20 KB được không?

Ở Việt Nam, giới hạn hay gặp nhất không phải là KB mà là số pixel tối thiểu. Ví dụ: Công văn 1257/BGDĐT-QLCL ngày 19/3/2026 hướng dẫn Kỳ thi tốt nghiệp THPT 2026 yêu cầu ảnh của thí sinh trên hệ thống có **độ phân giải tối thiểu 400 × 600 pixel**, chụp theo kiểu căn cước, không quá 6 tháng trước khi nộp hồ sơ (theo Cổng thông tin Chính phủ, xaydungchinhsach.chinhphu.vn, kiểm tra tháng 11/2026). Văn bản không ghi giới hạn KB.

Nếu một cổng khác vừa đòi tối thiểu 400 × 600 px vừa đòi tối đa 20 KB, bảng trên cho thấy điều đó làm được: khung 400 × 600 nằm giữa hai dòng 400 × 500 và 480 × 600, và cả hai dòng đó đều dưới 20 KB ở chất lượng 40% (12,3 và 15,6 KB). Chúng tôi chưa đo đúng 400 × 600, nên hãy xem dung lượng hiện dưới kết quả.

Lưu ý thứ tự: trang này giữ càng nhiều pixel càng tốt nhưng có thể **giảm** kích thước nếu ảnh quá nặng. Vì vậy hãy đổi ảnh về đúng số pixel trước, ví dụ bằng mẫu [ảnh thẻ 4×6 cm](/resize-image-4x6-cm) (472 × 709 px), rồi nén, và kiểm tra lại kích thước sau đó. Nếu kích thước bị giảm dưới mức tối thiểu, hãy dùng [Nén ảnh](/compress-image) với mục tiêu lớn hơn.

Chúng tôi chưa tìm thấy cổng chính thức nào của Việt Nam ghi đúng giới hạn 20 KB. Các thông báo thi tuyển ở Ấn Độ thì có, và chúng cho thấy giới hạn này thường là một **khoảng**:

| Thông báo (Ấn Độ) | Ảnh | Chữ ký |
|---|---|---|
| SSC, CHSL 2025 | chụp trực tiếp trong biểu mẫu | JPEG, **10–20 KB**, khoảng 6,0 × 2,0 cm |
| IBPS, PO/MT-XV | **20–50 KB**, ưu tiên 200 × 230 px | **10–20 KB**, ưu tiên 140 × 60 px |

Với khoảng như vậy, mức tối thiểu cũng quan trọng như mức tối đa. Luôn đọc thông báo của kỳ thi hoặc cổng của bạn.

### Trang này đưa ảnh về 20.000 byte thế nào

Mục tiêu là **20.000 byte**, nên tệp đạt yêu cầu dù biểu mẫu tính 1 KB là 1.000 hay 1.024 byte. Trang hiển thị theo đơn vị 1.024 byte, nên kết quả thường ghi **19 hoặc 20 KB**.

Công cụ thử chất lượng 92% trước. Nếu vẫn quá lớn, nó tìm mức chất lượng cao nhất trong khoảng 92% đến 40% mà vừa giới hạn. Nếu ngay cả 40% cũng không vừa, nó giảm chiều rộng và chiều cao rồi tìm lại. Nó không bao giờ xuống dưới 40%.

Kết quả với cài đặt mặc định:

| Ảnh | Kết quả | Chất lượng |
|---|---|---|
| Chân dung, 2400 × 3000 | 553 × 691 px, 19.941 byte | khoảng 43% |
| Ảnh đường phố 12 MP (iPhone, 4032 × 3024) | 395 × 296 px | khoảng 50% |
| Ảnh đường phố 12 MP thứ hai | 487 × 365 px | khoảng 41% |
| Chữ ký, 2800 × 1200 | 1456 × 624 px | khoảng 53% |

Công cụ giữ nhiều pixel nhất có thể, nên chất lượng nằm gần mức sàn. Biểu mẫu dù sao cũng hiển thị ảnh nhỏ, nên bạn có thể đổi bớt pixel lấy chất lượng. Trong [Nén ảnh](/compress-image), đặt mục tiêu 20 KB và *Cạnh tối đa (px)* là 600. Cùng ảnh chân dung đó ra 480 × 600 px ở chất lượng khoảng **58%**.

### Khi 20 KB là đáp án sai

- **Chữ ký 10–20 KB:** trang này phù hợp. Một bản scan lớn rơi ngay dưới 20.000 byte, nằm trong khoảng. Đừng dùng trang [10 KB](/compress-image-to-10kb): nó dừng ở hoặc ngay dưới 10.000 byte, nên có thể trượt mức tối thiểu.
- **Ảnh 20–50 KB:** đừng dùng trang này. Nó cho ra *dưới* 20.000 byte, nên trượt mức tối thiểu 20 KB. Trong [Nén ảnh](/compress-image), hãy nhập mục tiêu 40 hoặc 50 KB.
- **Ảnh đúng 200 × 230 px:** ảnh chân dung của chúng tôi chỉ 12,8 KB ở kích thước đó, kể cả ở 92%. Nếu biểu mẫu chỉ "ưu tiên" kích thước này nhưng đòi tối thiểu 20 KB, một ảnh lớn hơn, khoảng 320 × 400 px, mới đạt.
- **Chữ ký 140 × 60 px với tối thiểu 10 KB:** ở 140 × 60 chỉ khoảng 2 KB. Nén không thêm được byte, nhưng thêm pixel thì được. Dùng [Thay đổi kích thước ảnh](/resize-image) để đưa về khoảng 709 × 236, rồi quay lại đây nếu tệp vượt 20 KB.

### Chuẩn bị chữ ký để được chấp nhận

1. **Ký bằng bút đen trên giấy trắng trơn.** Cả hai thông báo SSC và IBPS ở trên đều yêu cầu như vậy.
2. **Scan, hoặc chụp dưới ánh sáng ban ngày** mà không để bóng của bạn đổ lên giấy.
3. **Cắt sát** bằng [Cắt ảnh](/crop-image), để chữ ký lấp đầy khung. Chữ ký nằm lọt thỏm giữa tờ giấy trắng to sẽ thành chữ ký tí hon sau khi nén.
4. **Nén ở đây.** Nếu biểu mẫu ghi số pixel chính xác, hãy [đổi kích thước](/resize-image) về đúng số đó trước.

### Khi vẫn không được

- **Kết quả là PNG nhưng biểu mẫu đòi JPG.** Chữ ký từ ứng dụng vẽ thường có nền trong suốt. Những tệp đó được giữ dạng PNG ở đây và chỉ thu nhỏ kích thước pixel. Hãy chuyển trước bằng [PNG sang JPG](/convert-image), công cụ này đặt chữ ký lên nền trắng.
- **Biểu mẫu báo tệp quá nhỏ.** Tệp của bạn có lẽ đã dưới 20 KB từ trước. Nếu không có EXIF, GPS hay XMP, bạn nhận lại nguyên trạng. Nếu có, nó được lưu lại không kèm siêu dữ liệu, không lớn hơn bản gốc. Dù thế nào nó cũng không to ra, nên hãy thêm pixel bằng [Thay đổi kích thước ảnh](/resize-image).
- **Ảnh bị vỡ khối.** Giới hạn kích thước bằng *Cạnh tối đa (px)* trong [Nén ảnh](/compress-image), như ở trên.
- **Ảnh HEIC từ iPhone** có thể đưa vào trực tiếp và ra thành JPG.

Bạn có thể thả ảnh và chữ ký cùng lúc. Mỗi tệp được nén riêng và bạn nhận một tệp ZIP. Hãy kiểm tra để tải đúng tệp vào đúng ô trên biểu mẫu.

### Tệp của bạn ở lại trên thiết bị

Đây là giấy tờ tùy thân, nên đáng để tự kiểm tra. Mở DevTools (F12), vào thẻ **Network**, rồi chọn một tệp. Bạn sẽ không thấy yêu cầu tải lên nào, vì việc nén chạy trong trình duyệt. Khi trang đã tải xong, bạn có thể bật chế độ máy bay và nó vẫn nén được JPG, PNG và WebP. HEIC có thể cần tải bộ giải mã ở lần đầu. Dữ liệu EXIF và GPS bị xóa khỏi mọi tệp đã nén.
