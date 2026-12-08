---
title: Cách gộp tệp PDF — thứ tự, khổ trang và những gì bị mất
updated: 2026-11-13
---

### Cách hoạt động

1. Chọn tất cả các PDF bạn muốn ghép **trong một lần**: Shift- hoặc Command/Ctrl-click chúng trong hộp chọn tệp, hoặc kéo tất cả vào ô cùng lúc.
2. Công cụ liệt kê chúng kèm số thứ tự (1., 2., 3.…) và gộp ngay theo thứ tự đó.
3. Xem dòng chữ dưới nút tải về: nó cho biết có bao nhiêu PDF được đưa vào và ra bao nhiêu trang. Tải `merged.pdf` về.

Hai điều khiến nhiều người bất ngờ:

- **Mỗi lần chọn mới sẽ thay thế lần cũ.** Bạn không thể thêm tệp thứ tư vào ba tệp đã chọn. Hãy chọn lại cả bốn cùng nhau. Nếu tệp nằm ở các thư mục khác nhau, hãy chép chúng vào cùng một thư mục trước.
- **Tệp không phải PDF bị bỏ qua mà không báo.** Nếu bạn thả ba PDF và một ảnh JPG, bạn sẽ nhận được ba PDF đã gộp. Để đưa cả ảnh vào, hãy chuyển chúng thành PDF trước bằng [JPG sang PDF](/jpg-to-pdf) hoặc [Ảnh thành PDF](/image-to-pdf), rồi gộp.

### Sắp đúng thứ tự

Danh sách đánh số *chính là* thứ tự của tệp đã gộp. Trang 1 của tệp 1 đứng đầu, rồi toàn bộ tệp 1, rồi đến tệp 2, cứ thế tiếp tục. Thứ tự lấy từ hộp chọn tệp hoặc từ thao tác kéo thả. Hiện chưa có tính năng kéo thả để sắp xếp lại trong danh sách.

Nếu danh sách ra sai thứ tự:

- Đổi tên tệp để chúng sắp xếp theo ý bạn: `01 cover.pdf`, `02 report.pdf`, `03 appendix.pdf`. Số 0 ở đầu giúp `10` không bị xếp trước `2`.
- Chọn lại từ thư mục sắp xếp theo tên và kiểm tra danh sách.
- Hoặc gộp theo từng đợt: gộp hai tệp đầu, rồi chọn kết quả đó cùng với tệp tiếp theo.

Luôn liếc qua danh sách đánh số trước khi tải về. Đó là nơi duy nhất hiển thị thứ tự.

### Trang khác kích thước

Công cụ không thay đổi kích thước gì cả. Mỗi trang giữ kích thước và hướng riêng, nên một báo cáo A4, một biểu mẫu US Letter và một bản in bảng tính nằm ngang sẽ nằm chung một tệp với kích thước gốc. Trình đọc hiển thị chúng đúng như vậy. Khi in, hãy kiểm tra tùy chọn co giãn trong hộp thoại in để các trang lệch khổ vừa với giấy.

Thường thì đó đúng là điều bạn muốn, vì không có gì bị bóp méo hay cắt xén. Nếu một tệp ra khỏi máy scan bị nằm ngang, hãy sửa bằng [Xoay PDF](/rotate-pdf) trước khi gộp. Công cụ xoay sẽ xoay mọi trang trong tệp, nên hãy làm khi các trang bị ngang vẫn còn nằm trong tệp riêng của chúng.

### Những gì bị mất khi gộp PDF

Tệp đã gộp là một PDF mới được ráp từ các trang trong tệp của bạn. Các trang được giữ nguyên vẹn, nhưng những gì thuộc về toàn bộ từng tài liệu sẽ bị bỏ lại:

| Thành phần của PDF | Trong `merged.pdf` |
|---|---|
| Chữ, hình ảnh, bản scan | Không đổi. Chữ vẫn bôi chọn được, không có gì bị nén lại |
| Kích thước và hướng trang | Giữ theo từng trang |
| Liên kết tới website | Vẫn hoạt động |
| Liên kết nhảy tới trang khác | Ngừng hoạt động |
| Dấu trang (mục lục bên) | Không được đưa vào |
| Trường biểu mẫu điền được | Không còn điền được. Nội dung đã gõ có thể vẫn hiện trên trang |
| Nhãn trang (i, ii, iii…) | Không được đưa vào. Các trang được đếm từ 1 đến N |
| Tiêu đề, tác giả và các thuộc tính khác | Không được đưa vào |
| Chữ ký số | Không được đưa vào, và tệp đã ký sẽ không còn "được ký" sau khi gộp |

Vì vậy **hãy điền biểu mẫu và ký tài liệu sau cùng**, sau khi đã ráp xong tệp cuối cùng. Nếu bạn buộc phải giữ dấu trang hoặc biểu mẫu hoạt động qua lần gộp, hãy dùng Preview trên Mac hoặc một trình chỉnh sửa PDF trên máy tính có khả năng gộp mục lục và trường biểu mẫu.

### Tệp có mật khẩu

Mọi tệp đều được kiểm tra trước khi gộp. Nếu có một tệp đã mã hóa, việc gộp dừng lại và thông báo lỗi nêu tên tệp đó. Nhờ vậy bạn biết cần sửa tệp nào thay vì nhận về một tệp gộp có trang trắng. Tệp mở được không cần mật khẩu nhưng chặn chỉnh sửa cũng bị tính là đã mã hóa.

Để khắc phục, hãy mở tệp bị khóa trong trình đọc (nhập mật khẩu nếu được hỏi), in ra một PDF mới (**Lưu dưới dạng PDF** trên Mac, **Microsoft Print to PDF** trên Windows), và gộp bản sao đó. Bản in sẽ mất liên kết và trường biểu mẫu của chính nó, nhưng với một bản sao kê hay một lá thư đã scan thì điều đó không quan trọng.

### Giới hạn

Công cụ không giới hạn số tệp hay số trang. Mọi thứ chạy trong bộ nhớ của trình duyệt, nên giới hạn thực sự là thiết bị của bạn. Điện thoại có thể hết bộ nhớ với các bản scan rất lớn. Nếu bị treo, hãy gộp theo nhóm nhỏ hơn rồi gộp các kết quả lại, hoặc thu nhỏ những tệp nặng nhất bằng [Nén PDF](/compress-pdf) trước.

Các trang được chép nguyên trạng, không nén lại, nên đừng mong tệp đã gộp nhỏ hơn tổng các tệp gốc cộng lại.

### Gộp trên Mac không cần website

Trong Preview, mở các PDF, chọn Xem → Hình thu nhỏ ở mỗi tệp, và kéo ảnh thu nhỏ từ thanh bên này sang thanh bên kia. Để thêm cả một tệp, kéo biểu tượng của nó từ Finder vào thanh bên. Preview lưu thay đổi vào tệp mà bạn thả vào, nên hãy nhân bản tệp đó trước nếu muốn giữ bản gốc.

### Sau khi gộp

- Thêm một dãy số liên tục cho toàn bộ tệp đã ghép: [Thêm số trang vào PDF](/add-page-numbers). Gộp trước, đánh số sau.
- Bỏ những trang không cần trong tệp đã ghép: [Xóa trang PDF](/delete-pdf-pages).
- Chỉ cần gửi một phần? [Tách PDF](/split-pdf).
