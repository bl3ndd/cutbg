---
title: "Lấy màu từ ảnh: HEX, RGB và vì sao giá trị lại khác nhau"
updated: 2026-11-13
---

### Công cụ lấy màu làm chính xác những gì

Thả một ảnh chụp, ảnh chụp màn hình hay logo vào rồi nhấp lên đó. Công cụ đọc **một điểm ảnh** — điểm nằm ngay dưới chỗ bạn nhấp — và hiển thị nó dưới dạng HEX (`#1e88e5`) và RGB (`rgb(30, 136, 229)`). Nút **Sao chép** đưa mã HEX vào khay nhớ tạm. Ngay sau khi tải ảnh, điểm ảnh ở chính giữa được chọn sẵn để bạn thấy giá trị ngay lập tức.

Mỗi màu mới được đưa vào một hàng gồm tối đa tám ô màu gần đây. Nhấp vào một ô màu sẽ hiện lại mã HEX và RGB của nó, nên bạn có thể lấy màu một nút bấm, viền của nó và nền trang, rồi quay lại màu nào bạn cần.

Những gì công cụ không làm, để bạn khỏi mất công tìm:

- **Không lấy trung bình.** Luôn là một điểm ảnh duy nhất, không phải trung bình 3×3 hay 5×5.
- **Không xuất HSL, CMYK hay Pantone** — chỉ HEX và RGB.
- **Không lấy màu bên ngoài ảnh.** Nó chỉ thấy tệp bạn đã thả vào, không thấy phần còn lại của màn hình.

Cách xử lý cho từng điểm có ở bên dưới. Thêm một chi tiết: ảnh lớn hơn khoảng 16,7 megapixel (ví dụ ảnh điện thoại 48 MP) sẽ được thu nhỏ khi tải, và có ghi chú báo điều đó. Với những ảnh này, mỗi điểm ảnh bạn nhấp vốn đã là hỗn hợp của vài điểm ảnh gốc.

### Một điểm ảnh hay mẫu lấy trung bình

Một điểm ảnh là hoàn toàn chính xác với đồ họa phẳng: logo, ảnh chụp giao diện, hình minh họa. Với ảnh chụp, nó có thể gây hiểu lầm, vì các điểm ảnh cạnh nhau khác nhau do nhiễu cảm biến, kết cấu bề mặt và nén JPEG. Hai lần nhấp cách nhau vài pixel trên một bức tường trơn thường trả về mã HEX lệch nhau vài đơn vị ở mọi kênh màu.

Nếu bạn muốn màu đặc trưng của một vùng thay vì một điểm ảnh:

1. Nhấp vào ba hoặc bốn điểm trong vùng đó và so sánh các ô màu; chọn ô nằm giữa khoảng.
2. Hoặc thu nhỏ ảnh trước bằng [Thay đổi kích thước ảnh](/resize-image) — thu nhỏ sẽ trộn các điểm ảnh lân cận với nhau, nên mỗi điểm ảnh của bản nhỏ thực chất là trung bình của một khối trong ảnh gốc. Sau đó lấy màu từ bản nhỏ.

Tránh các đường viền. Chữ và hình khối được khử răng cưa: các điểm ảnh dọc theo đường viền là hỗn hợp của tiền cảnh và nền, nên nhấp vào rìa một chữ cái sẽ cho ra một sắc độ trung gian không hề có trong thiết kế.

### HEX, RGB và HSL

Cả ba đều mô tả cùng một màu sRGB; chỉ là cách viết khác nhau.

| Định dạng | Ví dụ | Dùng ở đâu |
|---|---|---|
| HEX | `#1e88e5` | CSS, Figma, Canva, bộ nhận diện thương hiệu, cài đặt giao diện |
| RGB | `rgb(30, 136, 229)` | CSS, hộp thoại màu của Office, thanh trượt trong công cụ thiết kế |
| HSL | `hsl(208, 79%, 51%)` | CSS; tiện để tạo các biến thể sáng hơn/tối hơn |

Công cụ cho ra HEX và RGB. Để có HSL, dán mã HEX vào ô màu của Figma, Photoshop hoặc DevTools của trình duyệt và đổi định dạng ở đó. HSL đáng để thêm bước này khi bạn cần các sắc độ của màu thương hiệu: giữ nguyên sắc độ (hue) và độ bão hòa, chỉ thay đổi độ sáng.

### Vì sao màu lấy được có thể khác với màu bạn thấy

**Hồ sơ màu.** Ảnh được vẽ lên canvas trong không gian màu sRGB, mặc định của trình duyệt và cũng là không gian của mã HEX trong CSS. Nếu tệp mang hồ sơ màu khác, trình duyệt chuyển từng điểm ảnh sang sRGB trước khi công cụ đọc. Ảnh iPhone được gắn hồ sơ **Display P3**, còn ảnh chụp màn hình Mac mang hồ sơ của màn hình đã chụp (Display P3 trên các MacBook đời gần đây, hoặc hồ sơ riêng của màn hình rời).

Chúng tôi đã kiểm tra trên Chrome: một PNG tô giá trị `200, 60, 60` và gắn hồ sơ Display P3 đọc ra `#d92a34` (`217, 42, 52`), không phải `#c83c3c`. Cùng giá trị đó trong tệp không gắn hồ sơ đọc ra `#c83c3c`. Điều đó là đúng: `#d92a34` là mã sRGB của màu P3 đó khi hiển thị thực tế. Nhưng nó có nghĩa là mã HEX sẽ không khớp với các con số thô bên trong tệp, hay với những gì một ứng dụng hiểu P3 như Photoshop hiển thị khi đang làm việc trong P3.

**Màu nằm ngoài sRGB bị cắt bớt.** Display P3 chứa những sắc đỏ và xanh lá rực hơn mức sRGB mô tả được. Trong cùng phép thử, đỏ P3 thuần và đỏ sRGB thuần đều ra `#ff0000`, dù đỏ P3 trông đậm hơn rõ rệt trên màn hình P3. Nếu một màu rực trong ảnh trông mạnh hơn ô màu của nó, đó là lý do — không mã HEX sRGB nào tái tạo được nó.

**Điểm ảnh trong suốt.** Điểm ảnh trong suốt hoàn toàn đọc ra `#000000`. Điểm ảnh bán trong suốt cho ra màu của chính nó mà không có nền mà nó sẽ nằm lên — một màu xanh trong suốt 50% đọc ra đúng màu xanh đó, không phải màu pha nhạt hơn mà bạn thấy trên trang trắng. Hãy lấy màu từ phần đặc, nhìn thấy rõ của logo.

### Sao chép màu từ website, ứng dụng hoặc game

Chụp màn hình (Windows: **Win + Shift + S**; Mac: **Cmd + Shift + 4**; iPhone: nút sườn + tăng âm lượng; hầu hết điện thoại Android: nút nguồn + giảm âm lượng) rồi thả vào đây.

- Night Shift, Night Light và True Tone nhuộm màu những gì bạn *thấy*, nên ô màu có thể trông lệch so với bản gốc trên màn hình. Hãy so màu khi đã tắt các chế độ này.
- Chế độ tối của một website là một bộ màu hoàn toàn khác — hãy chụp đúng giao diện bạn muốn.
- Trong game, hãy lấy màu từ một thành phần giao diện phẳng (thanh máu, bảng menu), đừng lấy từ cảnh 3D: ánh sáng, sương mù và hậu kỳ làm màu thay đổi theo từng khung hình.
- Với website, giá trị chính xác nằm trong CSS. Nhấp chuột phải vào phần tử → **Kiểm tra** (Inspect) và đọc `color` hoặc `background-color` ở đó — giá trị đó chính xác tuyệt đối, còn ảnh chụp màn hình chỉ là một bản hiển thị của nó.

### Lấy màu bên ngoài ảnh

Chrome và Edge trên máy tính (phiên bản 95+) hỗ trợ **EyeDropper API**, cho phép trang web lấy bất kỳ điểm ảnh nào trên màn hình của bạn. Firefox, Safari và trình duyệt di động không hỗ trợ, và công cụ này không dùng nó. Bạn có thể dùng các cách sau:

- **DevTools của Chrome/Edge:** mở bất kỳ ô màu nào trong bảng Styles và dùng biểu tượng ống nhỏ giọt.
- **Windows:** **Color Picker** của PowerToys, phím tắt mặc định **Win + Shift + C**. Mặc định nó sao chép mã HEX và lưu lịch sử 20 màu.
- **Mac:** **Digital Color Meter** (Ứng dụng → Tiện ích). Đặt menu bật lên thành sRGB để giá trị khớp với CSS, và sao chép bằng **Shift + Cmd + C**.

### Kiểm tra độ tương phản cho khả năng tiếp cận

Nếu bạn đang chọn màu chữ và màu nền của nó, hãy kiểm tra cặp màu theo WCAG trước khi dùng:

| Cấp độ | Chữ thường | Chữ lớn (từ 18 pt, hoặc từ 14 pt in đậm) |
|---|---|---|
| AA | 4,5:1 | 3:1 |
| AAA | 7:1 | 4,5:1 |

Biểu tượng, viền ô nhập và các thành phần giao diện khác cần đạt 3:1 so với những gì nằm cạnh chúng. Các ngưỡng không được làm tròn, nên 4,49:1 là không đạt AA. Hãy lấy cả hai màu ở đây, dán hai mã HEX vào một công cụ kiểm tra độ tương phản, và nếu tỉ lệ còn thiếu, làm tối chữ bằng cách hạ độ sáng HSL vài điểm. Hãy lấy màu chữ từ giữa nét chữ, không phải ở rìa, nếu không khử răng cưa sẽ làm độ tương phản trông thấp hơn thực tế.

### Công cụ liên quan

- Tách chủ thể ra, rồi lấy màu mà không dính nền: [Xóa nền ảnh](/remove-background).
- Tách riêng một chi tiết nhỏ để dễ nhấp hơn: [Cắt ảnh](/crop-image).
- Dùng màu đã lấy làm nền biểu tượng Apple touch trong [Trình tạo favicon](/favicon-generator).
