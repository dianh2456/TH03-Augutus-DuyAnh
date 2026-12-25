# AUGUTUS – QUẢN LÝ CÔNG VIỆC CÁ NHÂN

> Làm chủ thời gian – Kiến tạo thành công.

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Bài thực hành: TH03
- Tên ứng dụng: AUGUTUS
- Nội dung: Xây dựng ứng dụng quản lý công việc sử dụng SQLite
- Nền tảng: React Native và Expo

## 2. Giới thiệu ứng dụng

AUGUTUS là ứng dụng quản lý công việc cá nhân, giúp người dùng
sắp xếp nhiệm vụ học tập, công việc và sinh hoạt hằng ngày.

Em thiết kế ứng dụng theo phong cách sang trọng với hai màu
chủ đạo là đen và vàng kim. Giao diện được bố trí rõ ràng,
dễ sử dụng và phù hợp với thiết bị di động.

Ứng dụng sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên
thiết bị, không cần máy chủ hoặc kết nối Internet để thực
hiện các thao tác quản lý công việc khi ứng dụng đang chạy.

## 3. Mục tiêu bài thực hành

- Hiểu cách sử dụng cơ sở dữ liệu SQLite trong React Native.
- Thực hiện các thao tác thêm, sửa, xóa và đọc dữ liệu.
- Quản lý trạng thái bằng React Hooks.
- Hiển thị danh sách bằng FlatList.
- Kiểm tra và xử lý dữ liệu đầu vào.
- Lưu trữ dữ liệu khi đóng và mở lại ứng dụng.
- Kiểm tra khả năng hoạt động khi không có Internet.

## 4. Các chức năng chính

| STT | Chức năng |
| --- | --- |
| 1 | Hiển thị danh sách công việc |
| 2 | Thêm công việc mới |
| 3 | Chỉnh sửa thông tin công việc |
| 4 | Xóa công việc có xác nhận |
| 5 | Tìm kiếm công việc |
| 6 | Đánh dấu công việc hoàn thành |
| 7 | Lọc công việc theo trạng thái |
| 8 | Phân loại công việc theo danh mục |
| 9 | Thiết lập mức độ ưu tiên |
| 10 | Thống kê tiến độ hoàn thành |
| 11 | Kiểm tra tên công việc trùng lặp |
| 12 | Lưu trữ dữ liệu bằng SQLite |
| 13 | Quản lý công việc khi không có Internet |

## 5. Công nghệ sử dụng

| Công nghệ | Vai trò |
| --- | --- |
| React Native | Xây dựng giao diện ứng dụng |
| Expo | Phát triển và chạy ứng dụng |
| JavaScript | Xử lý logic chương trình |
| expo-sqlite | Quản lý cơ sở dữ liệu cục bộ |
| React Hooks | Quản lý trạng thái và dữ liệu |
| FlatList | Hiển thị danh sách công việc |
| React Native SVG | Thiết kế logo và đồ họa |
| Vector Icons | Hiển thị biểu tượng |
| GitHub | Quản lý và nộp mã nguồn |

## 6. Cấu trúc thư mục

    th03-task-sqlite/
    ├── src/
    │   ├── components/
    │   │   ├── RoyalLogo.js
    │   │   ├── ProgressCard.js
    │   │   ├── TaskCard.js
    │   │   └── TaskForm.js
    │   ├── database/
    │   │   └── database.js
    │   ├── hooks/
    │   │   └── useTasks.js
    │   ├── screens/
    │   │   └── HomeScreen.js
    │   └── theme.js
    ├── images/
    ├── App.js
    ├── index.js
    ├── app.json
    ├── package.json
    ├── .gitignore
    └── README.md

## 7. Thiết kế cơ sở dữ liệu

Tên cơ sở dữ liệu: augutus.db

### Bảng tasks

| Trường | Kiểu dữ liệu | Ý nghĩa |
| --- | --- | --- |
| id | INTEGER | Mã công việc |
| title | TEXT | Tên công việc |
| title_key | TEXT | Tên chuẩn hóa, chống trùng lặp |
| description | TEXT | Nội dung công việc |
| category | TEXT | Danh mục |
| priority | TEXT | Mức độ ưu tiên |
| completed | INTEGER | Trạng thái hoàn thành |
| created_at | TEXT | Ngày tạo |
| updated_at | TEXT | Ngày cập nhật |

Trạng thái completed:

- 0: Chưa hoàn thành.
- 1: Đã hoàn thành.

Trường title_key có ràng buộc UNIQUE để ngăn chặn
việc lưu công việc trùng tên.

Bảng settings được sử dụng để quản lý trạng thái
khởi tạo dữ liệu mẫu.

## 8. Nguyên lý hoạt động

Khi ứng dụng khởi động, chương trình mở cơ sở dữ liệu
SQLite và tạo bảng nếu chưa tồn tại.

Module database.js chịu trách nhiệm thực hiện các
thao tác với cơ sở dữ liệu.

Hook useTasks.js quản lý dữ liệu và cập nhật trạng thái
sau mỗi thao tác thêm, sửa, xóa hoặc hoàn thành công việc.

HomeScreen.js hiển thị danh sách và thống kê tiến độ.

Các truy vấn sử dụng tham số để hạn chế lỗi khi xử lý
dữ liệu do người dùng nhập.

## 9. Hướng dẫn cài đặt và chạy

### Yêu cầu môi trường

- Node.js
- npm
- Visual Studio Code
- Expo Go tương thích với phiên bản Expo của dự án
- Điện thoại Android hoặc iOS

### Cài đặt thư viện

    npm install

### Khởi động ứng dụng

    npx expo start

Nếu điện thoại và máy tính không cùng mạng:

    npx expo start --tunnel -c

Mở Expo Go hoặc Camera trên iPhone để quét mã QR
và truy cập ứng dụng.

## 10. Hình ảnh minh chứng

### Ảnh 01 – Giao diện trang chủ

![Trang chủ](images/01-trang-chu.png)

### Ảnh 02 – Thêm công việc

![Thêm công việc](images/02-them-cong-viec.png)

### Ảnh 03 – Thêm công việc thành công

![Thêm thành công](images/03-them-thanh-cong.png)

### Ảnh 04 – Chỉnh sửa công việc

![Chỉnh sửa](images/04-sua-cong-viec.png)

### Ảnh 05 – Xác nhận xóa công việc

![Xóa công việc](images/05-xoa-cong-viec.png)

### Ảnh 06 – Tìm kiếm công việc

![Tìm kiếm](images/06-tim-kiem.png)

### Ảnh 07 – Đánh dấu hoàn thành

![Hoàn thành](images/07-hoan-thanh.png)

### Ảnh 08 – Lọc trạng thái

![Lọc trạng thái](images/08-loc-trang-thai.png)

### Ảnh 09 – Kiểm tra lỗi trùng lặp

![Lỗi trùng lặp](images/09-loi-trung-lap.png)

### Ảnh 10 – Lưu trữ dữ liệu SQLite

![Lưu dữ liệu](images/10-luu-du-lieu.png)

### Ảnh 11 – Kiểm tra hoạt động Offline

![Kiểm thử Offline](images/11-offline.png)

## 11. Bảng kiểm thử

| Mã | Nội dung kiểm thử | Kết quả mong đợi | Minh chứng |
| --- | --- | --- | --- |
| TC01 | Mở ứng dụng | Hiển thị danh sách | Ảnh 01 |
| TC02 | Thêm công việc | Công việc được lưu | Ảnh 02, 03 |
| TC03 | Sửa công việc | Thông tin được cập nhật | Ảnh 04 |
| TC04 | Xóa công việc | Xóa sau khi xác nhận | Ảnh 05 |
| TC05 | Tìm kiếm | Hiển thị dữ liệu phù hợp | Ảnh 06 |
| TC06 | Hoàn thành | Cập nhật trạng thái và tiến độ | Ảnh 07 |
| TC07 | Lọc trạng thái | Hiển thị đúng nhóm công việc | Ảnh 08 |
| TC08 | Nhập tên trùng | Hiển thị lỗi và không lưu | Ảnh 09 |
| TC09 | Đóng và mở lại | Dữ liệu vẫn được giữ nguyên | Ảnh 10 |
| TC10 | Tắt Internet | Vẫn thêm và lưu được công việc | Ảnh 11 |

## 12. Xử lý lỗi

Ứng dụng kiểm tra các trường hợp:

- Không nhập tên công việc.
- Tên công việc đã tồn tại.
- Tên hoặc nội dung vượt quá độ dài cho phép.
- Lỗi khi thao tác với cơ sở dữ liệu.

Khi người dùng thực hiện thao tác xóa, ứng dụng hiển thị
hộp thoại xác nhận để tránh xóa nhầm dữ liệu.

## 13. Khả năng hoạt động Offline

SQLite lưu dữ liệu trực tiếp trên thiết bị nên các thao
tác quản lý công việc không phụ thuộc vào REST API.

Người dùng có thể thêm, sửa, xóa, tìm kiếm và cập nhật
trạng thái công việc khi ứng dụng đang chạy mà không
có kết nối Internet.

Trong môi trường phát triển, Expo Go có thể cần kết nối
mạng để tải mã nguồn khi khởi động lại ứng dụng.

## 14. Kiến thức đạt được

Qua bài thực hành này, em hiểu thêm về cách tổ chức
cơ sở dữ liệu SQLite trong ứng dụng di động.

Em biết cách tách phần xử lý dữ liệu khỏi giao diện,
sử dụng React Hooks để cập nhật trạng thái và kiểm tra
dữ liệu trước khi lưu.

Em cũng hiểu sự khác biệt giữa việc lấy dữ liệu từ
REST API và lưu dữ liệu trực tiếp trên thiết bị.

## 15. Hướng phát triển

- Bổ sung thời hạn hoàn thành công việc.
- Thêm thông báo nhắc nhở.
- Sao lưu và khôi phục cơ sở dữ liệu.
- Thống kê công việc theo tuần và tháng.
- Đồng bộ dữ liệu giữa nhiều thiết bị.

## 16. Kết luận

AUGUTUS được xây dựng nhằm đáp ứng các yêu cầu của
bài thực hành TH03 về quản lý dữ liệu cục bộ bằng SQLite.

Thông qua ứng dụng, em có thể vận dụng kiến thức React
Native, quản lý trạng thái, thiết kế giao diện và thao
tác với cơ sở dữ liệu vào một sản phẩm thực tế.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**AUGUTUS – Làm chủ thời gian, kiến tạo thành công.**
