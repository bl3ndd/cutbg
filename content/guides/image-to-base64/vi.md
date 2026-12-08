---
title: Ảnh thành Base64 data URI, kèm chi phí dung lượng thực tế và đoạn mã sẵn để dán
updated: 2026-11-13
---

### Bạn nhận được gì

Thả một tấm ảnh vào và ô kết quả sẽ hiện một **data URI** hoàn chỉnh, sẵn sàng để dán:

```
data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...
```

Nó gồm ba phần:

- `data:` báo cho trình duyệt biết ảnh nằm ngay tại chỗ, không phải ở một URL.
- `image/png` là kiểu MIME của tệp, lấy từ chính tệp đó: `image/jpeg`, `image/webp`, `image/svg+xml`, `image/gif`, v.v.
- Sau `;base64,` là các byte của tệp, được mã hóa thành văn bản.

Tệp không bị nén lại, đổi kích thước hay làm sạch. Chuỗi Base64 là bản sao chính xác các byte bạn đã thả vào, nên mọi siêu dữ liệu trong đó, kể cả GPS, vẫn nằm trong chuỗi. Nếu điều này quan trọng, hãy cho ảnh qua [Xóa siêu dữ liệu ảnh](/remove-metadata) trước.

Có một ngoại lệ. Ảnh **HEIC** từ iPhone sẽ được chuyển sang JPG trước trên Chrome, Firefox và Edge, nên bạn nhận được `data:image/jpeg`. Safari đọc HEIC trực tiếp và mã hóa nguyên trạng, cho ra `data:image/heic`, thứ chỉ Safari hiển thị được. Nếu chuỗi sẽ được dùng ở nơi khác, hãy chuyển ảnh bằng [Chuyển đổi HEIC sang JPG](/heic-to-jpg) trước.

Kích thước hiển thị phía trên ô (`Base64 · 12.4 KB`) là độ dài của toàn bộ chuỗi, tính cả tiền tố, theo kilobyte văn bản.

### Chỉ cần phần Base64 thô?

Nhiều API và trường JSON chỉ cần phần đã mã hóa, không kèm tiền tố `data:...;base64,`. Hãy xóa mọi thứ cho đến hết dấu phẩy đầu tiên. Trong JavaScript: `uri.split(',')[1]`.

### Nó lớn thêm bao nhiêu

Base64 biến mỗi 3 byte thành 4 ký tự, nên văn bản **lớn hơn 33%** so với tệp, cộng thêm vài chục ký tự tiền tố. Chúng tôi đã kiểm tra trên tệp thật:

| Tệp | Gốc | Văn bản Base64 | Base64 sau gzip |
|---|---|---|---|
| Ảnh chụp, JPG | 49,0 KB | 65,4 KB (+33%) | 48,4 KB |
| Cùng ảnh đó, PNG | 190,8 KB | 254,3 KB (+33%) | 191,4 KB |
| Logo, SVG | 403 byte | 540 byte (+34%) | 333 byte |

Cột cuối mới là điều bất ngờ. Nếu máy chủ của bạn nén HTML và CSS bằng gzip hoặc Brotli, như phần lớn máy chủ vẫn làm, thì 33% dư thừa gần như biến mất khi truyền qua mạng đối với JPG và PNG. Base64 chỉ có 64 ký hiệu, và bộ nén ép phần lãng phí đó ra lại.

Vì vậy dung lượng truyền tải không phải chi phí chính. Chi phí chính là:

- **Không được lưu đệm riêng.** Một tệp ảnh được tải một lần và lưu vào bộ nhớ đệm. Ảnh nhúng trực tiếp thì được tải lại cùng mỗi bản HTML hoặc CSS chứa nó, và nếu cùng một biểu tượng xuất hiện trên 50 trang, nó nằm trong cả 50 trang.
- **Nó chặn trang.** Một stylesheet phải tải xong hoàn toàn trước khi trang hiển thị, nên một ảnh nền 200 KB nhúng vào CSS sẽ làm chậm mọi thứ, không chỉ riêng tấm ảnh.
- **Khó bảo trì hơn.** Bạn không thể đổi ảnh mà không sửa mã, và các bản diff đầy những đoạn văn bản không đọc được.

### Khi nào nên nhúng trực tiếp

- **Biểu tượng nhỏ và sprite giao diện** dưới vài KB, dùng trên một trang hoặc trong một component. Bớt được một request đáng giá hơn số byte.
- **Một tệp HTML duy nhất tự chứa mọi thứ** cần chạy offline hoặc gửi dưới dạng một tệp đính kèm: báo cáo, bản demo, bản mockup.
- **Ảnh giữ chỗ.** Một bản xem trước mờ, rất nhỏ, hiển thị trong lúc ảnh thật đang tải.
- **Dữ liệu kiểm thử và mã mẫu**, khi một tệp bên ngoài sẽ gây phiền phức.
- **Payload JSON hoặc API** chỉ chấp nhận ảnh dưới dạng văn bản.

### Khi nào không nên

- **Ảnh chụp và mọi thứ lớn hơn khoảng 10 đến 20 KB.** Hãy phục vụ chúng dưới dạng tệp, với `loading="lazy"` và cấu hình lưu đệm hợp lý.
- **Ảnh dùng trên nhiều trang.** Lưu đệm thắng.
- **Bản tin email, khi chưa thử trước.** Mức hỗ trợ ảnh data URI trong các ứng dụng email rất khác nhau, và các bài kiểm tra tương thích được trích dẫn nhiều nhất (caniemail.com) đã có từ năm 2020. Ảnh lưu trên máy chủ hoặc tệp đính kèm CID là lựa chọn thường dùng. Nếu vẫn nhúng trực tiếp, hãy kiểm tra kết quả trong Gmail, Outlook và Apple Mail trước khi gửi.
- **Ảnh chia sẻ mạng xã hội** (`og:image`). Mạng xã hội cần một URL thật để tải về.

### Đoạn mã sẵn để dán

**HTML:**

```html
<img src="data:image/png;base64,iVBORw0KGgo..." width="24" height="24" alt="Settings">
```

Luôn đặt `width` và `height`. Trình duyệt không thể biết kích thước trước khi giải mã, và trang sẽ bị giật khi nó giải mã xong.

**Ảnh nền CSS:**

```css
.icon-search {
  background: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0i...") no-repeat center / 16px 16px;
}
```

**Favicon không cần tệp:**

```html
<link rel="icon" href="data:image/png;base64,iVBORw0KGgo...">
```

Với một website thật, một bộ tệp biểu tượng đầy đủ sẽ tốt hơn. [Trình tạo favicon](/favicon-generator) làm việc đó cho bạn.

**Markdown:** `![logo](data:image/png;base64,...)`. Có trình hiển thị cho xem, có trình loại bỏ vì lý do bảo mật, nên hãy xem trước ở đúng nơi nó sẽ được đọc.

### SVG: bỏ qua Base64 nếu có thể

SVG vốn đã là văn bản, nên mã hóa sang Base64 chỉ làm nó lớn hơn. Thay vào đó, hãy mã hóa phần trăm (percent-encode) vài ký tự làm hỏng URL:

```css
background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E...%3C/svg%3E");
```

Đổi dấu nháy kép bên trong SVG thành nháy đơn, và mã hóa `<`, `>`, `#` và `%`. Logo 403 byte của chúng tôi theo cách này còn 465 ký tự, so với 540 khi dùng Base64. Sau gzip là 238 byte, so với 333. Công cụ này chỉ tạo Base64, nên bạn hãy làm bước đó bằng tay hoặc bằng công cụ build.

### Hãy làm ảnh nhỏ lại trước

Vì chuỗi lớn lên theo tệp, hãy thu nhỏ ảnh trước khi mã hóa. Đổi về đúng kích thước sẽ hiển thị bằng [Thay đổi kích thước ảnh](/resize-image), rồi cho qua [Nén ảnh](/compress-image). Một biểu tượng 512 px hiển thị ở 24 px chứa nhiều điểm ảnh gấp khoảng 450 lần so với những gì người xem thấy được.
