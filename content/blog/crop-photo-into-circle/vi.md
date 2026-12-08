---
title: 'Cách cắt một bức ảnh thành hình tròn (Miễn phí, không cần tải lên)'
description: >-
  Cần ảnh hồ sơ tròn hoặc logo? Dưới đây là cách cắt một bức ảnh thành hình tròn
  trong trình duyệt của bạn, miễn phí, không cần tải lên và không cần đăng ký.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Ảnh hồ sơ tròn có ở khắp nơi — Slack, Zoom, Teams, tài khoản Google, WhatsApp, avatar tác giả WordPress, hầu hết các trang đội ngũ trang web. Vì vậy, khi ai đó hỏi cách cắt một bức ảnh thành hình tròn, câu trả lời trung thực thường làm họ ngạc nhiên: **bạn hầu như không bao giờ cần một tệp hình tròn.** Bạn cần một hình vuông hoàn hảo với chủ đề ở giữa, và ứng dụng sẽ vẽ hình tròn cho bạn.

Dưới đây là cách cắt đúng hình vuông đó, và phải làm gì trong trường hợp hiếm khi bạn thực sự cần một hình ảnh tròn với các góc trong suốt.

## Tại sao cách cắt hình vuông là câu trả lời 90% thời gian

Các ứng dụng hiển thị avatar tròn không lưu trữ hình ảnh tròn. Họ lưu trữ tải lên hình vuông (hoặc hình chữ nhật) của bạn và áp dụng một mặt nạ CSS hình tròn ở trên cùng. Một vòng tròn nội tiếp trong một hình vuông chạm vào giữa mỗi cạnh, do đó vùng nhìn thấy được là hình vuông trừ đi bốn góc — khoảng 21% của hình ảnh sẽ bị ẩn.

Đó là phần mà mọi người làm sai. Nếu bạn tải lên một bức ảnh có đầu của bạn lấp đầy khung từ cạnh này sang cạnh khác, mặt nạ hình tròn sẽ cắt tẩu phần trên tóc của bạn và cả hai tai. Cắt cho hình tròn, không phải cho hình vuông.

## Từng bước: cắt hình vuông có tâm

1. Mở [công cụ cắt](/crop-image) trong trình duyệt của bạn. Không có gì tải lên — hình ảnh được xử lý trên thiết bị của riêng bạn, vì vậy ảnh khuôn mặt của bạn không bao giờ rời khỏi máy tính xách tay của bạn.
2. Kéo một lựa chọn **hình vuông 1:1**. Khóa tỷ lệ khung hình nếu công cụ cung cấp nó, vì vậy bạn không kết thúc 4 pixel và nhận được một avatar bị nén.
3. Định vị lựa chọn sao cho nội dung quan trọng nằm ở phần ba giữa. Đối với ảnh đầu: mắt khoảng một phần ba xuống, và một khoảng trống nền có thể nhìn thấy ở trên đầu và cả hai bên.
4. Xuất, sau đó kiểm tra kết quả bằng cách tưởng tượng một vòng tròn được vẽ bên trong nó. Bất cứ điều gì chạm vào một góc sẽ biến mất.
5. Nếu tệp lớn hơn bạn cần, chạy nó qua [thay đổi kích thước](/resize-image) — 400×400 hoặc 512×512 là đủ cho hầu hết mọi vị trí avatar — và sau đó [nén](/compress-image) nếu có giới hạn kích thước tải lên.

Một bài kiểm tra sáng suốt nhanh chóng: giữ ngón cái của bạn trên mỗi góc của hình ảnh được xuất. Nếu không có gì quan trọng dưới ngón cái của bạn, cách cắt hình tròn sẽ trông tốt.

### Logo và hình ảnh sản phẩm

Logo là trường hợp khó nhất, bởi vì một dấu hiệu từ rộng và một vòng tròn thì không. Đừng thu nhỏ toàn bộ logo cho đến khi nó vừa với vòng tròn — nó sẽ trông nhỏ xíu. Thay vào đó, hãy cắt phần biểu tượng hoặc monogram, có tâm, với không gian thở. Nếu logo nằm trên nền bạn không muốn, [xóa nền](/remove-background) trước tiên và lưu dưới dạng PNG để vùng trong suốt hòa vào bất kỳ màu nào nền tảng sử dụng.

## Khi bạn thực sự cần một hình ảnh tròn

Có một vài trường hợp khi một hình vuông sẽ không hoạt động: đặt một bức ảnh đầu tròn trên một slide có màu, một tờ rơi in, hoặc chữ ký email nơi không có mặt nạ CSS tồn tại. Các tùy chọn, dễ nhất trước tiên:

- **PowerPoint / Google Slides / Canva:** chèn hình ảnh hình vuông của bạn, sau đó sử dụng hình dạng cắt ("Cắt theo hình dạng → Hình bầu dục"). Vì hình ảnh của bạn đã là hình vuông, hình bầu dục trở thành một hình tròn hoàn hảo.
- **Trang web:** giữ tệp hình vuông và thêm `border-radius: 50%` trong CSS. Một dòng, không chỉnh sửa hình ảnh, và tệp vẫn nhỏ hơn.
- **Word hoặc chữ ký email:** chèn ảnh, sau đó Định dạng ảnh → Cắt theo hình dạng → Hình bầu dục.

Trong mọi trường hợp, bắt đầu từ một cách cắt hình vuông có tâm thích hợp là những gì làm cho kết quả trông có ý định thay vì bị cắt đầu vô tình.

## Lưu dưới dạng PNG nếu có độ trong suốt

Nếu hình ảnh tròn của bạn sẽ có các góc trong suốt, nó phải là PNG — JPG không có kênh alpha và sẽ lấp đầy các góc bằng màu trắng. Nếu bạn cần chuyển định dạng, [bộ chuyển đổi hình ảnh](/convert-image) xử lý PNG, JPG và WebP trong trình duyệt.

Một lưu ý cuối cùng về quyền riêng tư: ảnh hồ sơ là cá nhân, và hầu hết các trang web "cắt vòng tròn miễn phí" tải tệp của bạn lên máy chủ để xử lý nó. Mọi công cụ cutbg chạy hoàn toàn trong trình duyệt của bạn — không tải lên, không tài khoản, không có bản sao khuôn mặt của bạn nằm trong xô lưu trữ của ai đó. Đóng tab và nó đã biến mất.
