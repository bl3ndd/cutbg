---
title: "JPG, PNG, WebP hay AVIF: chọn định dạng ảnh nào"
updated: 2026-10-07
---

### Định dạng nào dùng cho việc gì

- **JPG** — ảnh chụp để chia sẻ, in hoặc tải lên bất cứ đâu. File nhỏ, mở được ở mọi nơi, không có nền trong suốt.
- **PNG** — ảnh chụp màn hình, logo, đồ họa có chữ, mọi thứ cần nền trong suốt. Không mất dữ liệu nên với ảnh chụp thì nặng.
- **WebP** — ảnh cho website. Nhẹ hơn JPG đáng kể ở chất lượng tương đương và hỗ trợ trong suốt. Mọi trình duyệt hiện nay đều hiển thị được, nhưng một số phần mềm cũ và biểu mẫu tải lên vẫn chưa nhận.
- **AVIF** — còn nhẹ hơn nữa, nhưng hỗ trợ mã hóa còn hạn chế và nhiều ứng dụng chưa mở được.
- **GIF** — định dạng cũ cho ảnh động đơn giản, tối đa 256 màu.

| Định dạng | Trong suốt | Dung lượng ảnh chụp | Mở được ở | Phù hợp cho |
|---|---|---|---|---|
| JPG | Không | Nhỏ | Mọi nơi | Ảnh chụp |
| PNG | Có | Lớn (không mất dữ liệu) | Mọi nơi | Đồ họa, ảnh màn hình, logo |
| WebP | Có | Nhỏ hơn JPG | Trình duyệt hiện đại, đa số ứng dụng | Website |
| AVIF | Có | Nhỏ nhất | Trình duyệt hiện đại, ít ứng dụng hơn | Website có hỗ trợ |
| GIF | Chỉ có/không | Lớn, 256 màu | Mọi nơi | Ảnh động đơn giản |

### Công cụ này xuất được định dạng nào

Bạn có thể chuyển sang JPG, PNG, WebP và AVIF. Việc mã hóa do trình duyệt của bạn thực hiện, nên lựa chọn phụ thuộc vào trình duyệt:

- **JPG và PNG** dùng được trên mọi trình duyệt.
- **WebP** dùng được trên Chrome, Edge và Firefox. Trên một số trình duyệt, nhất là Safari, tùy chọn này bị mờ đi vì trình duyệt không ghi được WebP.
- **AVIF** đa số trình duyệt xem được nhưng không tạo được, nên tùy chọn thường bị tắt và ghi là không hỗ trợ. Công cụ không bao giờ đưa bạn một file PNG chỉ đổi tên thành `.avif` — nếu trình duyệt không tạo được định dạng thật, bạn sẽ được báo.

Đầu vào là bất cứ gì trình duyệt mở được: JPG, PNG, WebP, GIF, BMP, SVG, ICO và AVIF. GIF động được chuyển từ khung hình đầu tiên. SVG được dựng với cạnh dài 2048 px. Với ảnh HEIC từ iPhone, hãy dùng công cụ riêng [HEIC sang JPG](/heic-to-jpg).

### Nền trong suốt

JPG không có nền trong suốt. Khi chuyển logo PNG hoặc ảnh đã tách nền sang JPG, vùng trong suốt sẽ thành **màu trắng** (không phải màu đen như ở một số công cụ khác). PNG, WebP và AVIF giữ nguyên độ trong suốt.

Nếu trước hết bạn cần nền trong suốt, hãy tạo bằng [Xóa phông nền](/remove-background) rồi lưu dạng PNG hoặc WebP.

### Chất lượng và chuyển đổi nhiều lần

JPG, WebP và AVIF là định dạng nén mất dữ liệu; công cụ lưu ở chất lượng 92%, ảnh vẫn sạch khi nhìn. Mỗi lần lưu lại kiểu mất dữ liệu sẽ bỏ đi thêm một chút, vì vậy hãy chuyển từ bản gốc tốt nhất, đừng từ bản sao của bản sao.

Chuyển JPG sang PNG không lấy lại chất lượng đã mất — chỉ làm file lớn gấp nhiều lần. Chỉ làm vậy khi phần mềm hoặc biểu mẫu bắt buộc PNG. Ngược lại, ảnh chụp lưu dạng PNG thường nhẹ đi rất nhiều khi chuyển sang JPG hoặc WebP.

Ở đây không có thanh chỉnh chất lượng. Nếu file phải dưới một giới hạn, hãy chuyển định dạng trước rồi dùng [Nén ảnh](/compress-image).

### Chuyển hàng loạt

Chọn nhiều file cùng lúc: tất cả được chuyển sang cùng một định dạng và tải về trong một file ZIP. File trùng tên được thêm số thay vì ghi đè lên nhau. Đổi định dạng đích sẽ xử lý lại toàn bộ.

### Giới hạn nên biết

- Ảnh lớn hơn khoảng 16,7 megapixel sẽ được thu nhỏ về kích thước đó (giới hạn canvas của Safari trên iPhone, áp dụng cho mọi thiết bị); khi đó sẽ có thông báo.
- Siêu dữ liệu EXIF — máy ảnh, ngày chụp, GPS — không được giữ lại. Muốn xóa có chủ đích mà không đổi định dạng, hãy dùng [Xóa metadata](/remove-metadata).
- Mọi thứ diễn ra trong trình duyệt; file không bao giờ được tải lên.

Với một cặp cố định, các trang riêng nhanh hơn: [PNG sang JPG](/convert-image), [JPG sang PNG](/convert-image), [WebP sang JPG](/convert-image), [JPG sang WebP](/convert-image), [AVIF sang JPG](/convert-image).
