# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A31
- Mã lớp: CĐ-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào: 
+ Nội dung văn bản của người dùng nhập vào ô TextInput.
+ Thao tác nhấn nút Lưu hoặc xóa.
+ Nội dung nhập vào sẽ được xử lý bằng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối trước khi lưu.
- Những kết quả giao diện cần được hiển thị: 
+ Ô nhập nội dung văn bản.
+ Nút Lưu và nút Xóa.
+ Vùng hiển thị nội dung đã lưu sau khi loại bỏ khoảng trắng đầu/cuối.
+ Hiển thị "Chưa lưu nội dung" khi chưa nhập nội dung hoặc sau khi nhấn Xóa.
+ Nếu nội dung rỗng hoặc chỉ có khoảng trắng thì vẫn giữ nguyên kết quả cũ.

### 1.2. Các state và vai trò

2 giá trị state chính cần quản lý: 
- State INPUT TEXT (Nội dung đang nhập): Dùng để lưu trữ và quản lý nội dung văn bản mà người dùng đang nhập vào ô Text Input. State này thay đổi mỗi khi người dùng nhập hoặc chỉnh sửa nội dung.
- State SAVED TEXT (Nội dung đã lưu): Dùng để lưu trữ nội dung đã được xử lý (loại bỏ khoảng trắng ở đầu và cuối) và hiển thị kết quả lên giao diện. Chỉ cập nhật khi nội dung hợp lệ và giữ nguyên kết quả cũ khi người dùng nhập rỗng hoặc chỉ chứa khoảng trắng .

### 1.3. Luồng nhập / Lưu / Xóa

Các bước xử lý khi Nhập, Lưu và Xóa: 
1. Khi Nhập nội dung:
- Người dùng cần nhập văn bản vào ô Text Input.
- State input Text sẽ cập nhật theo nội dung vừa nhập.
2. Khi nhấn nút Lưu: 
- Lấy nội dung từ input Text.
- Sử dụng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối.
- Kiểm tra nội dung sau khi xử lý: 
+ Rỗng: Không cập nhật và giữ kết quả cũ.
+ Hợp lệ: Lưu vào state saved Text và hiển thị giao diện. 
3. Khi nhấn nút Xóa: 
- Sẽ đưa inputText về chuỗi rỗng.
- Đưa savedText về trạng thái ban đầu " Chưa lưu nội dung ".
- Giao diện sẽ cập nhật và hiển thị lại như ban đầu .

### 1.4. Đầu vào không hợp lệ và cách xử lý

- Tình huống: Có 2 ô Nhập họ và tên. Người dùng để trống ô nhập họ và tên hoặc chỉ nhập khoảng trắng rồi nhất nút Lưu. 
- Cách xử lý: Sử dụng hàm trim() để kiểm tra nội dung ô nhập. Nếu để nội dung ô Họ và tên rỗng thì sẽ không lưu, không ghi đè lên kết quả cũ và giữ nguyên nội dung hiển thị.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@vkt-109/ghi-nho-nhanh

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

- onPress là yêu cầu truyền vào 1 hàm để xử lý sự kiện.
- Nhưng "increase()" lại gọi hàm ngay khi component được render.
- Điều này khiến count liên tục tăng khi giao diện cập nhật, có thể gây lỗi vòng lặp render vô hạn.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase}/>

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả hiển thị "Chưa lưu nội dung"

**Hành động:**

Nhập "xin chào" và nhấn nút Lưu

**Kết quả mong đợi:**

Ô kết quả hiển thị " Nội dung đã lưu: xin chào "

**Kết quả quan sát:**

Đúng như kết quả mong đợi

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô kết quả đang hiển thị " Nội dung đã lưu: xin chào "

**Hành động:**

Xóa nội dung trong ô nhập chỉ nhập khoảng trắng và nhấn nút Lưu

**Kết quả mong đợi:**

Giữ nguyên kết quả " Nội dung đã lưu: xin chào "

**Kết quả quan sát:**

Ô kết quả vẫn giữ nguyên kết quả cũ

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả hiển thị "Chưa lưu nội dung"

**Hành động:**

Nhập "    hello   " và nhấn nút Lưu

**Kết quả mong đợi:**

Ô kết quả hiển thị " Nội dung đã lưu: hello "

**Kết quả quan sát:**

Khoảng trắng ở đầu và cuối được loại bỏ bằng trim()

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập hiển thị " hello ", ô kết quả hiển thị " Nội dung đã lưu: hello "

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Ô nhập trống và ô kết quả hiển thị " Chưa lưu nội dung "

**Kết quả quan sát:**

Giao diện inputText và savedText được cập nhật và hiển thị lại như ban đầu

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/VoKimTruc-109/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
