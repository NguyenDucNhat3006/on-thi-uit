# Ôn thi UIT · Học kỳ 5

[Chọn môn học](https://nguyenducnhat3006.github.io/on-thi-uit/)

Trên điện thoại, dùng thanh dưới cùng để chuyển giữa **Chọn môn**, **Tiến độ** và **Đã lưu**. Nút cạnh tiêu đề **Chọn môn học** chuyển giữa danh sách gọn và thẻ minh họa. Trình duyệt ghi nhớ lựa chọn riêng cho từng kích thước màn hình.

Tìm bằng tiếng Việt có dấu hoặc không dấu. Trên máy tính, nhấn **Ctrl K** để tìm nhanh. Khi kết quả hoặc dấu trang thuộc nhiều môn, dùng bộ lọc để chọn một môn. Trong bài học, vuốt trở lên để hiện thanh điều hướng và bấm mã môn để chuyển môn.

| Môn | Nội dung |
| --- | --- |
| [EC229](https://nguyenducnhat3006.github.io/on-thi-uit/ec229.html) | Pháp luật trong thương mại điện tử |
| [IS336](https://nguyenducnhat3006.github.io/on-thi-uit/is336.html) | Hoạch định nguồn lực doanh nghiệp |
| [CS114](https://nguyenducnhat3006.github.io/on-thi-uit/cs114.html) | Máy học |
| [EC312](https://nguyenducnhat3006.github.io/on-thi-uit/ec312.html) | Thiết kế hệ thống thương mại điện tử |
| [EC213](https://nguyenducnhat3006.github.io/on-thi-uit/ec213.html) | Quản trị quan hệ khách hàng và nhà cung cấp (CRM) |

## Lưu tiến độ

1. Trên thiết bị đang có bài làm, mở [trang chủ](https://nguyenducnhat3006.github.io/on-thi-uit/) và chọn **Đăng nhập → Đăng nhập bằng Google**. Nếu đang ở trong một môn, bấm mã môn để mở menu tài khoản.
2. Nếu đã ôn trên trang web ở chế độ khách, chọn **Nhập tiến độ từ máy này**. Bản khách vẫn còn trên máy. Nếu một mục đã có trên tài khoản, trang sẽ giữ bản đó.
3. Khi làm bài, **Đã lưu tạm** nghĩa là thay đổi đã lưu trong trình duyệt và đang chờ gửi. Khi có mạng, trang tự gửi theo đợt trong tối đa 2 phút với tài khoản Google hoặc 45 giây với máy liên kết. Khi nộp bài hoặc chuyển thẻ, trang yêu cầu đồng bộ ngay.
4. Trước khi đổi thiết bị, mở tài khoản, bấm **Đồng bộ ngay** và chờ **Đã đồng bộ**. Trên thiết bị kia, chọn **Cập nhật** nếu đang mở bài. Tránh sửa cùng một đề trên hai máy cùng lúc.

Bản HTML mở trực tiếp từ máy lưu riêng với trang GitHub Pages. Mỗi trình duyệt có dữ liệu khách riêng. Khi thi thử, đồng hồ vẫn chạy nếu bạn chuyển trang. Trên máy dùng chung, hãy đăng xuất sau khi học.

## Học trên máy dùng chung

Trên máy mới, bấm **Đăng nhập** và chọn một trong hai cách sau.

- **Nhập mã 6 số**. Trên điện thoại đã đăng nhập Google, bấm vào tài khoản, chọn **Liên kết thiết bị** và giữ màn hình đó mở. Nhập mã vào máy mới rồi bấm **Tiếp tục**.
- **Hiện mã QR**. Dùng camera điện thoại quét mã trên máy mới. Mở liên kết trong trình duyệt đã đăng nhập Ôn thi UIT trên điện thoại.

Mã có hiệu lực trong 5 phút. Đối chiếu số trên hai màn hình và chỉ bấm **Trùng khớp, cho phép** nếu bạn đang ở trước máy đó. Máy được xác nhận có thể đọc và sửa bài làm cả 5 môn trong thẻ hiện tại, tối đa 8 giờ.

Trước khi rời máy, chờ **Đã đồng bộ** rồi chọn **Máy tạm → Ngắt kết nối**. Nếu đã rời máy, mở tài khoản trên điện thoại, tìm **Thiết bị đã liên kết** và bấm **Ngắt**. Máy đang ngoại tuyến sẽ nhận thông báo thu hồi khi kết nối lại. Trình duyệt có thể khôi phục thẻ đã đóng nên hãy ngắt kết nối chủ động trên máy dùng chung.

[Xem cách lưu và đồng bộ dữ liệu](src/README.md)

## Chạy trên máy

Từ thư mục repo, chạy lệnh sau rồi mở [localhost](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Triển khai

GitHub Pages xuất bản trực tiếp từ thư mục gốc của nhánh `main`. Mỗi trang HTML dùng các tệp trong `css/` và `js/`. Thư mục `assets/` chứa sơ đồ và slide theo môn. Các liên kết học liệu bên ngoài có thể yêu cầu đăng nhập UIT.

Tài liệu ôn tập cá nhân, dùng để tham khảo và đối chiếu với nội dung giảng viên cung cấp.
