# PRE-TEST E1 – REACT NATIVE (E1-A)

## 1. Thông tin bài thực hành

- **Họ và tên:** Võ Kim Trúc
- **Mã sinh viên:** CDCNTT18A31
- **Lớp:** CD-CNTT18A
- **Môi trường phát triển:** Expo Snack
- **Ngôn ngữ:** JavaScript
- **Loại ứng dụng:** React Native

## 2. Tổng quan ứng dụng

**Ghi nhớ nhanh** là ứng dụng hỗ trợ người dùng nhập và lưu trữ nội dung văn bản đơn giản. Ứng dụng sử dụng State để quản lý dữ liệu và tự động cập nhật giao diện khi có sự thay đổi.

Các chức năng chính:

- Nhập nội dung thông qua TextInput.
- Theo dõi và cập nhật nội dung đang nhập.
- Lưu nội dung sau khi loại bỏ khoảng trắng ở đầu và cuối.
- Kiểm tra dữ liệu, không cho phép lưu nội dung rỗng hoặc chỉ chứa khoảng trắng.
- Giữ nguyên kết quả đã lưu nếu dữ liệu nhập không hợp lệ.
- Xóa nội dung và khôi phục trạng thái ban đầu.

## 3. Công nghệ và thành phần sử dụng

| Công nghệ / Thành phần | Chức năng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| JavaScript | Xử lý logic chương trình |
| Expo Snack | Môi trường chạy ứng dụng |
| useState | Quản lý trạng thái dữ liệu |
| TextInput | Nhập nội dung văn bản |
| Button | Thực hiện thao tác Lưu và Xóa |
| Text | Hiển thị nội dung và kết quả |
| View | Tổ chức bố cục giao diện |

## 4. Cấu trúc thư mục dự án

```text
react-native-pretest/
│
├── App.js
├── README.md
├── TRA_LOI.md
│
└── evidence/
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```

**Mô tả các tệp:**

- `App.js`: Chứa mã nguồn chính của ứng dụng.
- `README.md`: Giới thiệu và hướng dẫn sử dụng dự án.
- `TRA_LOI.md`: Trình bày nội dung phân tích và trả lời câu hỏi.
- `evidence/`: Lưu hình ảnh minh chứng kết quả thực hiện.

## 5. Cách khởi chạy chương trình

**Bước 1: Truy cập Expo Snack**

Mở trình duyệt và truy cập:

https://snack.expo.dev/

**Bước 2: Nhập mã nguồn**

- Mở tệp `App.js` trên Expo Snack.
- Sao chép mã nguồn đã hoàn thiện vào trình soạn thảo.
- Kiểm tra các thành phần và thư viện sử dụng.

**Bước 3: Khởi chạy ứng dụng**

- Chọn thiết bị xem trước trên Expo Snack.
- Chờ hệ thống biên dịch và tải ứng dụng.
- Quan sát giao diện hiển thị.

**Bước 4: Thử nghiệm chức năng**

- Nhập một đoạn văn bản bất kỳ.
- Nhấn **Lưu** để kiểm tra kết quả.
- Thử nhập văn bản có khoảng trắng ở đầu và cuối.
- Thử lưu nội dung rỗng hoặc chỉ chứa khoảng trắng.
- Nhấn **Xóa** để kiểm tra khả năng khôi phục trạng thái ban đầu.

## 6. Hình ảnh kết quả thực hiện

Các hình ảnh dưới đây được sử dụng để minh họa hoạt động của ứng dụng và được lưu trong thư mục `evidence/`.

| Tên hình ảnh | Nội dung minh chứng |
|---|---|
| ![Ketqua](evidence/KetQua_Luu.png) | Giao diện sau khi nhập và lưu nội dung thành công |
| ![Ketqua](evidence/KetQua_Xoa.png) | Giao diện sau khi nhấn Xóa và trở về trạng thái ban đầu |

## 7. Tài liệu phân tích bài tập

File `TRA_LOI.md` bao gồm các nội dung:

- 1.1. Xác định dữ liệu đầu vào và kết quả giao diện.
- 1.2. Xác định các State và vai trò của từng State.
- 1.3. Mô tả luồng xử lý khi nhập, lưu và xóa.
- 1.4. Xác định tình huống đầu vào không hợp lệ và cách xử lý.
- Phát hiện và sửa lỗi xử lý sự kiện.
- Đề xuất các trường hợp kiểm thử ứng dụng.

**Kết luận:** Bài thực hành giúp vận dụng kiến thức React Native, quản lý State, xử lý sự kiện và kiểm soát dữ liệu đầu vào để xây dựng một ứng dụng có tính tương tác cơ bản.
