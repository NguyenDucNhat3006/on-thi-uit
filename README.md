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

1. Trên thiết bị đang có bài làm, mở [trang chủ](https://nguyenducnhat3006.github.io/on-thi-uit/) và chọn **Đăng nhập bằng Google**. Nếu đang ở trong một môn, bấm mã môn để mở menu tài khoản.
2. Nếu đã ôn trên trang web ở chế độ khách, chọn **Nhập tiến độ từ máy này**. Bản khách vẫn còn trên máy. Nếu một mục đã có trên tài khoản, trang sẽ giữ bản đó.
3. Chờ trạng thái **Đã đồng bộ** rồi mở trang trên thiết bị khác và đăng nhập cùng tài khoản. Nếu đang làm bài, chọn **Cập nhật** khi có thay đổi từ thiết bị khác.

Bản HTML mở trực tiếp từ máy lưu riêng với trang GitHub Pages. Mỗi trình duyệt có dữ liệu khách riêng. Khi thi thử, đồng hồ vẫn chạy nếu bạn chuyển trang. Trên máy dùng chung, hãy đăng xuất sau khi học.

[Xem cách lưu và đồng bộ dữ liệu](src/README.md)

## Chạy trên máy

Từ thư mục repo, chạy lệnh sau rồi mở [localhost](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Triển khai

GitHub Pages xuất bản trực tiếp từ thư mục gốc của nhánh `main`. Mỗi trang HTML dùng các tệp trong `css/` và `js/`. Thư mục `assets/` chứa sơ đồ và slide theo môn. Các liên kết học liệu bên ngoài có thể yêu cầu đăng nhập UIT.

Tài liệu ôn tập cá nhân, dùng để tham khảo và đối chiếu với nội dung giảng viên cung cấp.
