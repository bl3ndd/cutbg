---
title: "Ảnh bài đăng LinkedIn 1200×627: xem trước liên kết, bài đăng ảnh và ảnh bị mờ"
updated: 2026-11-13
---

### Mẫu kích thước này tạo ra gì

Một ảnh đúng **1200 × 627 pixel** — khung ngang tỉ lệ 1,91:1 mà LinkedIn dùng cho bản xem trước liên kết và bài đăng có liên kết.

- **Lấp đầy (cắt)** — mặc định. Ảnh được co giãn để phủ kín toàn khung, phần thừa bị cắt đều ở hai bên (với hầu hết ảnh là phía trên và phía dưới).
- **Vừa khít (không cắt)** — toàn bộ ảnh được co giãn để nằm gọn trong khung và phần còn lại được đệm: **trắng** với kết quả JPG, **trong suốt** với PNG và WebP.
- **Định dạng theo tệp của bạn:** JPG vẫn là JPG ở chất lượng 92%, PNG vẫn là PNG, HEIC của iPhone thành JPG. Trên Safari, WebP ra thành JPG (hoặc PNG nếu có vùng trong suốt), vì Safari không lưu được WebP.
- **Siêu dữ liệu bị xóa** (EXIF, GPS) và tệp được đặt tên kiểu `slide-linkedin-post.jpg`.

### Bạn thực sự cần kích thước LinkedIn nào?

LinkedIn có quy định khác nhau cho từng loại ảnh. Đây là những gì các trang trợ giúp của họ nêu (kiểm tra vào tháng 11 năm 2026):

| Mục đích | Thông số của LinkedIn | Giới hạn tệp |
|---|---|---|
| Xem trước liên kết (`og:image` trên website của bạn) | tối thiểu 1200 × 627, tỉ lệ khuyến nghị 1,91:1 | 5 MB |
| Ảnh trong bài đăng có URL trên Trang công ty | 1,91:1 (1200 × 627), rộng hơn 200 px | 3 MB, PNG hoặc JPEG |
| Ảnh tải lên bài đăng cá nhân | tối thiểu 552 × 276; khuyến nghị rộng 1080 px; tỉ lệ từ 3:1 đến 4:5 | 5 MB |
| Quảng cáo một ảnh được tài trợ | 1200 × 628 ngang, 1200 × 1200 vuông, 720 × 900 dọc (4:5) | 5 MB, JPG/PNG/GIF |

Trên thực tế điều này có nghĩa là:

- **Chia sẻ liên kết, hoặc đặt ảnh xem trước cho website hay blog của chính bạn?** 1200 × 627 là kích thước đúng — đó là mức tối thiểu LinkedIn công bố cho `og:image`. Mẫu này được làm cho việc đó.
- **Tải ảnh trực tiếp lên bài đăng?** 1200 × 627 được chấp nhận (1,91:1 nằm trong khoảng 3:1–4:5), nhưng đó là khung thấp nhất trên bảng tin. Ảnh vuông và ảnh dọc chiếm nhiều chiều cao màn hình hơn, nhất là trên điện thoại. Để có ảnh vuông hoặc dọc 4:5 rộng 1080 px, các mẫu [1080 × 1080](/resize-image-instagram-post) và [1080 × 1350](/resize-image) tạo ra đúng các kích thước đó — tên ghi Instagram, nhưng số pixel mới là điều quan trọng.
- **Ảnh bìa hồ sơ?** Đó là một khung khác: [Banner LinkedIn, 1584 × 396](/resize-image).

Ảnh nằm ngoài khoảng 3:1–4:5 sẽ bị LinkedIn căn giữa và cắt cho vừa. Cũng lưu ý rằng sau khi đăng, ảnh không thể chỉnh sửa hay đổi kích thước — hãy sửa ảnh trước khi đăng.

### Xem trước liên kết và ảnh tải lên

Hai thứ này hoạt động khác nhau, và nhầm lẫn giữa chúng là nguyên nhân của hầu hết các phàn nàn "sai ảnh".

**Xem trước liên kết.** Khi bạn dán một URL, LinkedIn tải trang đó và đọc các thẻ Open Graph. Ảnh lấy từ `og:image` của website, không phải từ máy tính của bạn. Để thay đổi, chủ website phải thay ảnh đó (lý tưởng là 1200 × 627, dưới 5 MB) — rồi bạn làm mới bản lưu của LinkedIn bằng **Post Inspector**: nhập URL và kiểm tra bản xem trước. Việc làm mới chỉ ảnh hưởng tới bài đăng mới; bài đăng cũ vẫn giữ bản xem trước cũ. Nếu ảnh đúng vẫn không hiện, LinkedIn cho biết có thể website đang chặn họ tải ảnh, hoặc ảnh nằm trong thư mục được bảo vệ.

**Ảnh tải lên.** Khi bạn đính kèm một bức ảnh, chính tệp đó sẽ hiển thị, với kích thước và khung hình bạn đã tải lên (trong giới hạn tỉ lệ của LinkedIn). Mẫu này dùng được cho cả hai trường hợp, nhưng chỉ ảnh tải lên là bạn kiểm soát trực tiếp.

### Lấp đầy cắt mất gì của ảnh

1,91:1 là khung rộng, nên hầu hết ảnh đều mất đi một phần:

| Ảnh gốc | Lấp đầy (cắt) | Vừa khít (không cắt) |
|---|---|---|
| Slide hoặc ảnh chụp màn hình 1920 × 1080 (16:9) | cắt khoảng 7% chiều cao | 1115 × 627, viền khoảng 43 px mỗi bên |
| Ảnh điện thoại 4032 × 3024 (4:3) | cắt 30% chiều cao | 836 × 627, viền 182 px mỗi bên |
| Ảnh dọc 3024 × 4032 | cắt 61% chiều cao | 470 × 627, viền 365 px mỗi bên |
| Ảnh vuông 1080 × 1080 | cắt 48% chiều cao | 627 × 627, viền 287 px mỗi bên |

Với slide và ảnh chụp màn hình 16:9, Lấp đầy gần như không mất gì. Với ảnh dọc, Lấp đầy chỉ giữ lại một dải ở giữa, còn Vừa khít để lại viền rất lớn. Tốt hơn: cắt phần bạn muốn trong [Cắt ảnh](/crop-image) trước (16:9 là tỉ lệ có sẵn gần nhất ở đó; Lấp đầy sẽ cắt nốt phần dư nhỏ), hoặc đăng ảnh ở dạng dọc.

Viền từ Vừa khít có màu trắng trong JPG. Trên thẻ bảng tin màu trắng thì trông như cố ý; ở chế độ tối thì không. Nếu điều đó làm bạn khó chịu, hãy bắt đầu từ PNG — viền giữ trong suốt — hoặc cắt ảnh thay vì đệm.

### Vì sao ảnh LinkedIn bị mờ

- **Ảnh gốc quá nhỏ.** Chính trang trợ giúp của LinkedIn lưu ý rằng ảnh nhỏ, độ phân giải thấp có thể hiển thị với chất lượng kém. Mẫu này sẽ phóng ảnh nhỏ lên 1200 × 627, nhưng phóng to chỉ kéo giãn điểm ảnh — không thể thêm chi tiết. Hãy bắt đầu từ ảnh rộng ít nhất 1200 px.
- **Chữ nhỏ.** Slide và infographic có chữ li ti sẽ không đọc được trên điện thoại, nơi ảnh chỉ hiển thị bằng một phần nhỏ của 1200 px. Ít chữ hơn, cỡ chữ lớn hơn.
- **Lưu đi lưu lại nhiều lần.** Ảnh chụp màn hình của ảnh chụp màn hình, hay JPG được nhiều ứng dụng lưu lại, sẽ tích tụ nhiễu nén. Hãy xuất thẳng slide hoặc thiết kế gốc sang PNG hoặc JPG, rồi đổi kích thước một lần.
- **Sai khung hình.** Nếu ảnh không khớp với khung nơi nó hiển thị, LinkedIn sẽ cắt hoặc co giãn lại lần nữa. Tải lên đúng kích thước sẽ tránh được lần đổi kích thước thứ hai.

Một ảnh JPG 1200 × 627 ở chất lượng 92% nằm dưới mọi giới hạn trong bảng trên khá xa. PNG kích thước đó cũng không thể vượt 5 MB (không nén, 1200 × 627 RGBA khoảng 3 MB), dù một ảnh chụp nhiều hạt nhiễu lưu dạng PNG có thể gần chạm giới hạn 3 MB của Trang — hãy dùng JPG cho ảnh chụp. Nếu cần nhỏ hơn nữa, [Nén ảnh](/compress-image) giảm dung lượng tệp mà không đổi kích thước.

Ảnh được xử lý trong trình duyệt của bạn và không bao giờ được tải lên.
