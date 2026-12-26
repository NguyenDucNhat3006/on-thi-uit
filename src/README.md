# Đăng nhập Google và đồng bộ tiến độ

Mỗi trình duyệt giữ dữ liệu khách riêng. Lần đầu đăng nhập, người học có thể chọn **Nhập tiến độ từ máy này**. Thao tác này bổ sung các mục còn thiếu trên tài khoản. Bản khách không bị xóa.

Dữ liệu được phân vùng theo UID của Firebase Authentication. Cloud Firestore lưu các nhóm môn học, lượt ôn gần nhất và từng bảng vẽ trong `students/{uid}/progress/{part}`. Trình duyệt chỉ đồng bộ các khóa được liệt kê trong `js/study-store.js`. Không đưa thông tin xác thực vào các bản ghi tiến độ.

Các thiết bị hợp nhất thay đổi theo từng dấu trang, ý tự luận, bài tập hoặc lượt thi. Nếu hai thiết bị cùng sửa một mục, phiên bản có thời gian chỉnh sửa mới hơn sẽ được giữ. Nên để đồng hồ thiết bị ở chế độ tự động. Khi đang làm bài, chọn **Cập nhật** để xem thay đổi từ thiết bị khác.

## Kích hoạt trên GitHub Pages

1. Tạo dự án Firebase dành riêng cho trang này. Đăng ký ứng dụng Web. Trong Authentication, bật Google và Anonymous, chọn email hỗ trợ và thêm `nguyenducnhat3006.github.io` vào danh sách miền được phép.
2. Tạo cơ sở dữ liệu Firestore Native mặc định của dự án. Từ thư mục gốc repo, triển khai quy tắc và cấu hình chỉ mục bằng `firebase deploy --only firestore --project PROJECT_ID`.
3. Điền các giá trị công khai `projectId`, `authDomain`, `apiKey` và `appId` của ứng dụng Web vào đối tượng `firebaseConfig` trong `js/firebase-config.js`. Không đưa khóa tài khoản dịch vụ, mã OAuth hay thông tin bí mật vào repo. Khi cấu hình còn trống, trang vẫn hoạt động ở chế độ khách.
4. Đưa phiên bản đã cấu hình lên nhánh `main` và xác minh đăng nhập với cùng tài khoản Google trên hai thiết bị. Kiểm tra việc tạo và bỏ dấu trang, mở lại bài thi và đăng xuất.

## Liên kết thiết bị

- Phiên trên máy mới dùng một ứng dụng Firebase riêng với Anonymous Auth và `browserSessionPersistence`. Chỉ lưu bài làm của phiên trong `sessionStorage`. Máy này không nhập bài làm ở chế độ khách hay nhận phiên Google của điện thoại.
- Điện thoại có Google đã xác minh cấp mã ở `pairCodes`. Máy mới gửi một yêu cầu cho đúng mã mà không được đọc bản ghi. Quy tắc `pairAttempts` giới hạn một lần thử mỗi 5 giây theo UID tạm. Với QR, camera mở URL có mã ngẫu nhiên 128 bit sau dấu #. Trình duyệt tự tạo hình QR.
- Chủ tài khoản xác nhận số đối chiếu. Giao dịch duyệt đánh dấu `pairRequests` đã dùng và tạo `students/{uid}/devices/{device}`. Quy tắc máy chủ kiểm tra thời hạn 5 phút cho mã và 8 giờ cho quyền truy cập. Chỉ chủ tài khoản được liệt kê và cấp quyền. Mỗi máy tạm chỉ đọc và hủy quyền của chính mình.
- Khi triển khai, phát hành `firestore.rules` trước bản web. Thời hạn hiệu lực do quy tắc kiểm tra độc lập với dọn dữ liệu. Bản ghi chờ bị bỏ dở hoặc tài khoản Anonymous có thể còn trên Firebase sau khi hết hạn. Không có tác vụ tính phí nào được bật để dọn dữ liệu.

## Kiểm thử và đóng gói

Chạy `npm ci` rồi `npm run build` trong thư mục `src` để tạo `js/firebase-driver.js` và các tệp đi kèm trong `js/cloud/`. Đưa các tệp này cùng giấy phép lên Git trong cùng một lần cập nhật. Trình duyệt chỉ tải mô-đun Firestore cho tài khoản đã đăng nhập. Để kiểm thử quy tắc, từ thư mục gốc chạy `firebase emulators:start --only auth,firestore --project demo-uit-study`. Chạy `npm test` trong thư mục `src` ở một cửa sổ khác. Các kiểm thử chỉ kết nối với trình giả lập cục bộ.
