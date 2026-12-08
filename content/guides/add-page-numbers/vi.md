---
title: Cách thêm số trang vào PDF
updated: 2026-11-13
---

### Công cụ cho phép bạn chỉnh những gì

Thả một tệp PDF vào ô phía trên và tệp được đánh số ngay với cài đặt mặc định: giữa dưới, bắt đầu từ 1. Khi bạn đổi bất kỳ tùy chọn nào, công cụ đánh số lại từ tệp gốc của bạn, nên một trang sẽ không bao giờ bị in chồng hai số. Tải kết quả về dưới tên `numbered.pdf`.

| Tùy chọn | Lựa chọn |
|---|---|
| **Vị trí** | Giữa dưới, góc dưới phải, góc dưới trái, giữa trên, góc trên phải, góc trên trái |
| **Bắt đầu từ** | Bất kỳ số nguyên nào từ 0 trở lên. Để trống thì bắt đầu từ 1 |
| **Hiện tổng số (1 / N)** | Tắt: `1`, `2`, `3`. Bật: `1 / 12`, `2 / 12`, `3 / 12` |

Những gì bạn không đổi được: số trang luôn là chữ Helvetica 11 pt màu xám đậm, cách mép khoảng 1 cm (28 pt). Không có tiền tố "Trang", không có kiểu chữ "Trang X / Y" bằng lời (tổng số hiện dưới dạng `X / Y`), và không có tùy chọn chọn phông hay màu. Nếu khách hàng nhất quyết đòi đúng dòng chữ "Page 3 of 12", công cụ này không làm được.

### Số trang được đặt như thế nào

- **Trang nào cũng có số**, kể cả trang đầu tiên. Xem bên dưới để biết cách để trang bìa không có số.
- **Mỗi trang được đo riêng.** Trong tệp trộn lẫn trang A4, Letter và trang ngang, "góc dưới phải" sẽ nằm ở góc dưới bên phải của từng trang, chứ không cố định ở một chỗ lấy theo trang đầu.
- **Trang bị xoay và bị cắt vẫn được xử lý đúng.** Công cụ tính xem trang thực sự trông thế nào trong trình đọc (sau khi áp dụng góc xoay và vùng cắt đã lưu trong tệp) rồi đặt số đứng thẳng ở cạnh bạn chọn. Nếu một bản scan ngang được lưu thành trang dọc bị xoay, số vẫn hiện ở phía dưới khi bạn đọc.
- **Số trang là văn bản thật** được vẽ lên trên trang. Bạn có thể tìm kiếm và bôi chọn nó, và nó được in đè lên những gì đã có sẵn. Không có ô trắng nào phía sau.

Điểm cuối này quan trọng nếu trang đã có chân trang. Hãy chọn vị trí đang trống trên hầu hết các trang (góc trên thường trống), nếu không số mới sẽ đè lên chữ ở chân trang cũ. Trên trang nền tối, như slide nền đen, số màu xám sẽ khó đọc.

### Bắt đầu từ một số khác

**Bắt đầu từ** đặt số cho trang đầu tiên. Nó không bỏ qua trang nào. Vài trường hợp thường gặp:

- **Tệp là phần 2 của một tài liệu dài hơn.** Phần 1 kết thúc ở trang 40, vậy bắt đầu từ 41. Khi bật *Hiện tổng số*, số thứ hai là số của trang cuối cùng chứ không phải tổng số trang: tệp 20 trang bắt đầu từ 41 sẽ hiện `41 / 60`, `42 / 60` … `60 / 60`.
- **Trang bìa được tính nhưng không hiện số.** Công cụ không bỏ qua được trang nào, nên hãy tách trang bìa ra, đánh số phần còn lại bắt đầu từ 2, rồi ghép lại. Các bước ở bên dưới.
- **Bạn muốn trang bìa là trang 0.** Bắt đầu từ 0. Trang bìa hiện `0` và trang kế tiếp là `1`. Đây là cách duy nhất để có "trang nội dung đầu tiên là 1" mà không phải tách tệp, nhưng trang bìa sẽ có số 0 hiện rõ.

### Để trang đầu tiên không có số

1. Mở [Tách PDF](/split-pdf) và dùng *Trích xuất trang* hai lần: một lần cho `1` (trang bìa), một lần cho `2-N` (toàn bộ phần còn lại).
2. Đánh số tệp thứ hai ở đây. Bắt đầu từ 1 nếu trang bìa không được tính, hoặc từ 2 nếu có tính.
3. Ghép trang bìa và tệp đã đánh số trong [Gộp PDF](/merge-pdf). Kiểm tra trang bìa đứng đầu danh sách trước khi tải về.

Bỏ qua mục lục hay phụ lục cũng làm tương tự: tách phần không cần đánh số ra, đánh số phần còn lại, rồi ghép lại.

### Gộp trước, đánh số sau

Nếu bạn ghép nhiều tệp thành một tài liệu, hãy gộp chúng **trước khi** đánh số. Đánh số từng tệp riêng sẽ cho ra nhiều dãy số, dãy nào cũng bắt đầu từ 1. Đánh số tệp đã gộp sẽ cho một dãy liên tục. Nếu sau này bạn thêm hoặc bớt trang, các số đã đóng lên sẽ không tự cập nhật. Hãy xóa trang bằng [Xóa trang PDF](/delete-pdf-pages) trên bản chưa đánh số, rồi đánh số lại.

### Số đóng lên trang và nhãn trang

PDF còn có thể chứa **nhãn trang** (page labels): một thiết lập ẩn cho trình đọc biết phải hiển thị gì trong ô số trang, ví dụ `i, ii, iii` cho phần mở đầu và `1, 2, 3` sau đó. Công cụ này không động đến chúng. Nó vẽ số hiển thị lên trang và giữ nguyên các nhãn đang có. Vì vậy chuyện ô số trang của trình đọc ghi `iv` trong khi trên trang hiện `4` là bình thường. Bản in và người đọc trên giấy chỉ thấy số đã đóng lên.

### Còn đánh số Bates thì sao?

Đánh số Bates là cách đánh số trang của giới pháp lý. Mỗi trang trong một bộ tài liệu (ví dụ một bộ hồ sơ cung cấp trong giai đoạn thu thập chứng cứ) nhận một mã riêng, thường là tiền tố của vụ việc hoặc của bên liên quan cộng với một số có thêm các số 0 ở đầu như `SMITH000123`. Dãy số chạy xuyên suốt mọi tài liệu trong bộ, không đếm lại theo từng tệp.

Công cụ này không thêm được tiền tố hay số 0 ở đầu, nên nó không tạo ra số Bates thực thụ. Điều nó *có thể* làm là duy trì một dãy số đơn giản qua nhiều tệp: đánh số tệp đầu tiên từ 1, ghi lại số cuối cùng của nó, và cho tệp tiếp theo bắt đầu từ số lớn hơn một đơn vị. Hoặc gộp tất cả trước rồi đánh số một lần. Với bộ hồ sơ pháp lý thật, hãy dùng công cụ có chức năng Bates đúng nghĩa, vì định dạng thường do tòa án hoặc phía bên kia quy định.

### Trước khi gửi đi

- Cuộn qua `numbered.pdf` một lượt. Tìm những trang mà số trang đè lên chữ có sẵn.
- Nếu bạn cũng cần xoay trang, hãy xoay trước bằng [Xoay PDF](/rotate-pdf), rồi mới đánh số. Số được đóng trước khi xoay sẽ xoay theo trang và nằm lệch sang một bên.
- Dấu trang (bookmark), trường biểu mẫu, nhãn trang và tiêu đề vẫn được giữ trong tệp đã đánh số. Chữ ký số thì không: mọi thay đổi trên tệp đã ký đều làm chữ ký mất hiệu lực, nên hãy đánh số trước khi ký.
- PDF đã mã hóa sẽ bị từ chối, kể cả những tệp mở được không cần mật khẩu nhưng chặn chỉnh sửa. Hãy in tệp ra một PDF mới và đánh số trên bản sao đó.
