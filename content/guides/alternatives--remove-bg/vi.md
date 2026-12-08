---
title: remove.bg và cutbg, cùng những gì thay đổi từ ngày 1/12/2026
updated: 2026-11-25
---

### <span class="rbg-open">remove.bg sắp đóng cửa trang web riêng</span><span class="rbg-closed">remove.bg đã đóng cửa trang web riêng từ ngày 1/12/2026</span>

Điều này quan trọng hơn mọi so sánh tính năng. Chính trang FAQ của remove.bg cho biết từ **ngày 1 tháng 12 năm 2026, lúc 9:00 sáng giờ CET**, trang web độc lập này "will no longer be available" (sẽ không còn hoạt động). Đây là những gì FAQ nói sẽ xảy ra với từng phần:

| Thứ bạn đang dùng | Điều gì xảy ra |
|---|---|
| Trang web và tài khoản của bạn | Biến mất sau thời điểm ngừng. Hãy xuất hóa đơn và báo cáo sử dụng credit trước đó |
| Credit trả theo lượt dùng | Credit chưa dùng hết hạn vào ngày 1 tháng 12 |
| Gói thuê bao tháng hoặc năm | Hoạt động đến thời điểm ngừng rồi kết thúc. Gói năm được hoàn tiền theo tỉ lệ thời gian còn lại |
| API tự phục vụ | Ngừng nhận yêu cầu. API chuyển sang Leonardo.Ai, cũng thuộc sở hữu của Canva |
| Plugin Photoshop, ứng dụng máy tính, các tích hợp khác | Bị ngừng |
| Hợp đồng API doanh nghiệp | Không bị ảnh hưởng |

remove.bg hướng người dùng trang web sang Background Remover của Canva. Trước khi chuyển, hãy biết rằng trung tâm trợ giúp của Canva liệt kê Background Remover là tính năng của gói trả phí, không có trong Canva Free, và mô tả giới hạn 9 MB mỗi ảnh, với kết quả trên 10 megapixel bị thu nhỏ về 10 MP. Vì vậy "dùng Canva thay thế" thường có nghĩa là "trả tiền cho Canva Pro".

(Thông tin được kiểm tra trên remove.bg/faq và trung tâm trợ giúp của remove.bg vào ngày 13 tháng 11 năm 2026.)

### Khi nào remove.bg (hoặc các dịch vụ kế nhiệm) là lựa chọn tốt hơn

Hãy thành thật với chính mình về công việc cần làm:

- **Bạn cần hơn 16 megapixel.** Kết quả trả phí của remove.bg lên tới 50 MP (khoảng 5774 × 8660). cutbg thu nhỏ mọi ảnh vượt 4096 px ở cạnh dài hoặc 16 MP trước khi tách nền. Với biển quảng cáo hay bản in khổ lớn, đó là giới hạn thật sự.
- **Bạn xử lý tự động hàng trăm ảnh.** API phía máy chủ trong một script hoặc hệ thống quản trị cửa hàng là công cụ đúng. cutbg xử lý từng ảnh một, bằng tay, trong một tab trình duyệt. Sau ngày 1 tháng 12, API đó nằm ở Leonardo.Ai.
- **Bạn muốn đặt ảnh đã tách vào một thiết kế.** Nếu bước tiếp theo đằng nào cũng là làm poster hay bài đăng mạng xã hội trên Canva, xóa nền ngay ở đó giúp bạn bớt một lần tải về và một lần tải lên.

### Độ phân giải, bằng con số cụ thể

| | Miễn phí | Trả phí |
|---|---|---|
| Trang web remove.bg | 0,25 MP (khoảng 625 × 400) | Tối đa 50 MP, ảnh đầu vào 22 MB |
| cutbg | Tối đa 16 MP và 4096 px ở cạnh dài | Không có gói trả phí |

Một ảnh điện thoại 12 MP điển hình (4032 × 3024) nằm dưới cả hai giới hạn, nên cutbg trả về đúng kích thước đầy đủ. Ảnh 48 MP sẽ trả về khoảng 4096 × 3072. Ở gói miễn phí của remove.bg, cùng tấm ảnh đó trả về khoảng 577 × 433 điểm ảnh, đủ dùng cho ảnh thu nhỏ và không hơn.

### Bản thân việc tách nền khác nhau thế nào

- **Chạy ở đâu.** remove.bg tải ảnh lên rồi gửi trả kết quả. cutbg chạy mô hình phân đoạn IS-Net ngay trong trình duyệt của bạn. Lần đầu, nó tải khoảng 56 MB tệp mô hình. Sau đó trình duyệt lưu đệm chúng, nên các lần sau khởi động nhanh hơn.
- **Tốc độ.** Máy chủ của remove.bg nhanh và không quan tâm điện thoại của bạn cũ đến đâu. cutbg mất vài giây trên laptop và lâu hơn trên điện thoại đời cũ, và ảnh rất lớn có thể làm trình duyệt điện thoại hết bộ nhớ.
- **Kết quả.** cutbg luôn trả về ảnh PNG tên `yourphoto-nobg.png`, với nền trong suốt, trắng, đen hoặc màu tùy chỉnh. Không có tùy chọn đặt ảnh khác phía sau chủ thể hay thêm bóng đổ.
- **Chủ thể khó.** Kính, khói, lông mịn trên nền rối và ảnh nhóm đều khó với mọi mô hình tự động. Nếu kết quả chưa ưng, hãy thử cắt sát quanh chủ thể trước bằng [Cắt ảnh](/crop-image) rồi chạy lại.

### Công việc nào dùng công cụ nào

| Công việc | Lựa chọn tốt hơn |
|---|---|
| Một ảnh sản phẩm cho tin đăng trên sàn thương mại điện tử | cutbg, nền trắng |
| Ảnh đại diện hoặc avatar | cutbg, rồi [Cắt ảnh hình tròn](/circle-crop) |
| Ảnh giấy tờ tùy thân, ảnh trẻ em hoặc không gian riêng tư | cutbg, vì không có gì được tải lên |
| Ảnh studio 50 MP để in khổ lớn | remove.bg trả phí cho đến ngày 1 tháng 12, sau đó Canva Pro hoặc phần mềm chỉnh sửa trên máy tính |
| 500 ảnh danh mục sản phẩm mỗi tuần | Một API (Leonardo.Ai sau khi chuyển đổi) |
| Xóa nền như một bước trong thiết kế Canva | Canva |

### Chuyển từ remove.bg sang

- **Dùng hết credit trước.** Credit trả theo lượt dùng hết hạn vào ngày 1 tháng 12 và không được hoàn tiền. Hãy dùng chúng cho những việc ảnh lớn hoặc số lượng nhiều mà cutbg không làm được.
- **Tải lịch sử của bạn về.** Hóa đơn và báo cáo sử dụng credit không thể tải về sau thời điểm ngừng.
- **Thói quen xử lý hàng loạt.** cutbg cố ý xử lý từng ảnh một, vì mô hình nặng và điện thoại dễ hết bộ nhớ. Với vài chục tấm ảnh thì vẫn ổn. Nhiều hơn thế, API mới là câu trả lời thật lòng.
- **Dung lượng tệp sau khi tách nền.** PNG trong suốt khá nặng. Nếu bạn đã chọn nền đặc, hãy chuyển nó bằng [PNG sang JPG](/convert-image) và thu nhỏ bằng [Nén ảnh](/compress-image) để dùng cho biểu mẫu tải lên.

### Khác biệt về quyền riêng tư, cụ thể

Chính sách quyền riêng tư của remove.bg nói ảnh tải lên được xử lý và gửi trả, và công ty sẽ "delete them shortly after" (xóa chúng ngay sau đó). Không có thời gian cụ thể. Cũng chính sách đó cho phép họ phân tích hoạt động tài khoản và ảnh tải lên để huấn luyện mô hình. Hộp thoại góp ý của họ cũng hỏi bạn có muốn đóng góp ảnh để cải thiện AI không. Đó là tự nguyện chọn tham gia, nhưng nghĩa là ảnh thật sự được giữ lại khi người dùng đồng ý.

Với cutbg, không có bước tải lên nào để cần đến chính sách. Ảnh được giải mã và tách nền ngay trong tab trình duyệt, và kết quả được tạo trên thiết bị của bạn. Bạn có thể tự kiểm tra: khi mô hình đã tải xong, hãy bật chế độ máy bay và chạy một ảnh khác.
