---
title: Làm vỡ hạt hoặc làm mờ một phần ảnh sao cho nó thật sự được che kín
updated: 2026-11-13
---

### Cách che một vùng

1. Thả một tấm ảnh vào. Một khung màu xanh lá sẽ xuất hiện ở giữa ảnh.
2. Kéo khung đến chỗ bạn muốn che. Kéo tay nắm tròn ở góc dưới bên phải để đổi kích thước khung. Khung không thể nhỏ hơn 5% chiều rộng hoặc chiều cao của ảnh.
3. Chọn **Làm vỡ hạt** hoặc **Làm mờ**, rồi đặt **Mức độ** (từ 4 đến 40, mặc định là 14).
4. Bấm **Áp dụng**. Kết quả hiện ra bên dưới kèm nút tải về. Tệp giữ tên gốc cộng thêm hậu tố `-censored`.

Mỗi lần Áp dụng đều bắt đầu lại từ ảnh bạn đã tải vào, nên **mỗi kết quả chỉ có một khung**. Di chuyển khung rồi bấm Áp dụng lần nữa sẽ thay thế vùng trước đó, chứ không thêm vùng thứ hai. Để che hai thứ (ví dụ một khuôn mặt và một biển số), hãy tải kết quả đầu tiên về, mở lại tệp đó bằng *Đổi ảnh khác*, rồi che vùng thứ hai.

Hãy để khung rộng hơn vật cần che một chút. Chỉ một dải điểm ảnh chưa bị xử lý ở mép biển số hay thẻ tên cũng có thể đủ để đọc ra một hai ký tự.

### Mức độ tính bằng bao nhiêu điểm ảnh

Mức độ được tính theo điểm ảnh của **ảnh kích thước đầy đủ**, không phải bản xem trước trên màn hình.

- **Làm vỡ hạt:** mức 14 nghĩa là các khối khoảng 14 × 14 điểm ảnh, mỗi khối được tô một màu phẳng lấy từ vùng đó.
- **Làm mờ:** mức 14 là bán kính làm mờ tính bằng điểm ảnh.

Vì vậy cùng một mức sẽ mạnh trên ảnh chụp màn hình nhỏ nhưng yếu trên ảnh 12 megapixel. Điều quan trọng là có bao nhiêu khối phủ lên vật cần che:

| Vật cần che, chiều rộng trong ảnh | Mức 14 | Mức 40 (tối đa) |
|---|---|---|
| Khuôn mặt, 120 px | khoảng 9 khối theo chiều ngang | 3 khối |
| Khuôn mặt, 400 px | khoảng 29 khối | 10 khối |
| Dòng chữ, chữ cao 20 px | khoảng 1,5 khối trên chiều cao một chữ | dưới 1 khối |

Từ hai mươi khối trở lên trên một khuôn mặt vẫn là một bức khảm nhận ra được. Hãy nhắm tới chỉ vài khối. Nếu mức tối đa vẫn để lại quá nhiều khối, hãy làm khung lớn hơn khuôn mặt. Việc này không làm tăng số khối, nhưng che được đường viền khuôn mặt và chân tóc. Hoặc thu nhỏ cả tấm ảnh trước bằng [Thay đổi kích thước ảnh](/resize-image): khi chiều rộng còn một nửa, cùng một mức độ sẽ tạo ra khối lớn gấp đôi so với khuôn mặt.

### Làm vỡ hạt hay làm mờ?

Cả hai đều phá hủy chi tiết nhỏ. Không cái nào là một thanh đen đặc, và sự khác biệt có ý nghĩa với một số mục đích:

| | Làm vỡ hạt | Làm mờ |
|---|---|---|
| Trông như | Những ô vuông màu lớn | Một vệt nhòe mềm |
| Che được | Chi tiết nhỏ bên trong mỗi khối | Chi tiết nhỏ trong phạm vi bán kính |
| Để lại | Màu trung bình, hình dạng thô | Màu tổng thể, đường viền khi mức độ thấp |
| Phù hợp cho | Chữ, số, tài liệu, biển số xe | Khuôn mặt và hậu cảnh, nơi chấp nhận được vẻ mềm mại hơn |

Ở cùng mức độ, làm vỡ hạt thường xóa được nhiều chi tiết đọc được của chữ hơn, vì mỗi khối thành một màu phẳng. Làm mờ với bán kính nhỏ có thể khiến chữ vẫn đoán được, nhất là chữ to và đậm.

### Có thể đảo ngược việc làm vỡ hạt hay làm mờ không?

Không theo kiểu "phóng to và làm nét" trong phim. Chi tiết đã mất khỏi các điểm ảnh, và công cụ này chỉ lưu bản đã che. Nhưng có hai kiểu tấn công hiệu quả hơn nhiều người nghĩ:

- **So khớp với các phương án đoán.** Nếu ai đó đoán được thứ nằm dưới lớp khảm, họ có thể làm vỡ hạt từng phương án đoán theo cùng cách rồi so sánh. Depix, một bản thử nghiệm mã nguồn mở, khôi phục chữ từ ảnh chụp màn hình bị làm vỡ hạt theo cách này. Nó dựng chữ ứng viên với cùng phông và cỡ chữ rồi so khớp từng khối một. Chữ gõ máy với phông đã biết (mật khẩu, số thẻ, tin nhắn chat) là trường hợp rủi ro nhất. Chuỗi ngắn với ít giá trị khả dĩ, như mã 4 chữ số, còn dễ hơn nữa.
- **Nhận diện, không phải khôi phục.** Trong một nghiên cứu năm 2016 (McPherson, Shokri và Shmatikov), một mạng nơ-ron được huấn luyện trên một nhóm người đã biết đã nhận diện khuôn mặt qua lớp khảm và kiểu làm mờ của YouTube tốt hơn hẳn đoán ngẫu nhiên. Với khối 16 × 16 điểm ảnh trên ảnh khuôn mặt 92 × 112 điểm ảnh, tức chỉ khoảng 6 đến 7 khối theo chiều ngang, nó vẫn chọn đúng người 96% số lần trong 40 người. Cũng bài báo đó cho thấy khối 8 × 8 trên chữ số viết tay vẫn để mạng nơ-ron đọc được 83% số lần.

Quy tắc thực tế: **làm vỡ hạt che được khỏi người xem bình thường, chứ không che được khỏi người đã có sẵn một danh sách ngắn những gì có thể nằm bên dưới.** Với bất cứ thứ gì gây hại thật sự nếu bị đọc (số thẻ đầy đủ, mật khẩu, địa chỉ nhà), hãy cắt hẳn nó khỏi ảnh bằng [Cắt ảnh](/crop-image). Với giấy tờ quan trọng, đừng chia sẻ ảnh đó luôn.

### Nên che gì trước khi đăng

- **Biển số xe**, kể cả biển số chỉ lộ một phần và biển số phản chiếu trên kính cửa hàng.
- **Khuôn mặt** của trẻ em, người qua đường và bất kỳ ai chưa đồng ý bị đăng lên.
- **Số nhà, biển tên đường và cảnh nhìn từ cửa sổ nhà bạn.** Người ta tìm ra vị trí từ những thứ này suốt.
- **Giấy tờ và màn hình:** thẻ lên máy bay (mã vạch chứa thông tin đặt chỗ của bạn), vé, thẻ căn cước, đơn thuốc, thư từ trên bàn, màn hình laptop, và các thông báo trên ảnh chụp màn hình điện thoại.
- **Thẻ tên, huy hiệu, đồng phục trường** có logo.
- **Mã QR và mã vạch.** Chúng vẫn đọc được dù rất nhỏ. Hãy che kín hoàn toàn.

### Siêu dữ liệu trong kết quả

Tệp kết quả **không chứa siêu dữ liệu nào**. Ảnh được vẽ lại trên canvas và lưu mới, nên vị trí GPS, dòng máy ảnh và ngày chụp từ bản gốc không đi kèm. Điều này quan trọng, vì che số nhà cũng vô ích nếu thẻ GPS của ảnh chỉ đúng vào ngôi nhà đó. Để kiểm tra ảnh bất kỳ xem còn sót thẻ nào không, hãy dùng [Trình xem EXIF](/exif-viewer). Để xóa siêu dữ liệu mà không chỉnh sửa ảnh, hãy dùng [Xóa siêu dữ liệu ảnh](/remove-metadata).

Định dạng được giữ nguyên khi có thể. JPG trả về JPG (chất lượng 92). PNG vẫn là PNG, giữ độ trong suốt. WebP vẫn là WebP, trừ trên Safari, vốn không lưu được WebP nên sẽ cho bạn PNG hoặc JPG. HEIC từ iPhone trả về JPG. Ảnh lớn hơn khoảng 16,7 megapixel được thu nhỏ cho vừa giới hạn canvas của trình duyệt, và trang sẽ báo cho bạn khi điều đó xảy ra.

### Khi nào đây không phải công cụ phù hợp

- **Che thông tin trong PDF.** Làm vỡ hạt ảnh chụp màn hình một trang không xóa lớp văn bản khỏi tệp PDF gốc. Chỉ chia sẻ ảnh thôi, hoặc dùng tính năng che thông tin (redaction) thật sự trong trình chỉnh sửa PDF.
- **Video.** Công cụ này chỉ xử lý ảnh tĩnh.
- **Nhiều ảnh.** Mỗi lần chỉ xử lý một ảnh và một vùng.
