1. Module Quản Lý Danh Mục Mặt Hàng (src/pages/MatHang/)
   Chức năng: Hỗ trợ người quản lý theo dõi toàn bộ thông tin hàng hóa trong kho.

Giao diện yêu cầu:

Có thanh tìm kiếm nhanh theo Mã mặt hàng hoặc Tên mặt hàng.

Nút "Thêm mặt hàng" mở ra một Form nhập liệu sạch sẽ.

Quy tắc kiểm tra (Validation):

Mã mặt hàng không được phép trùng lặp.

Khi tạo mới một mặt hàng, trường Số lượng tồn phải mặc định bằng 0 (vì chưa làm thủ tục nhập kho).

Trường Đơn giá bắt buộc phải là số dương lớn hơn 0.

2. Module Nghiệp Vụ Nhập Hàng (src/pages/PhieuNhap/)
   Chức năng: Thực hiện ghi nhận thông tin luân chuyển hàng hóa từ các Nhà cung cấp vào kho.

Luồng xử lý trên giao diện (TaoPhieuNhap.jsx):

Nhân viên chọn một Nhà cung cấp từ danh sách có sẵn.

Chọn các mặt hàng cần nhập, điền Số lượng nhập và Đơn giá nhập.

Giao diện phải tự động tính toán: Thành tiền = Số lượng nhập x Đơn giá nhập cho từng dòng sản phẩm và cộng dồn lại thành Tổng tiền của toàn bộ phiếu nhập đó.

Khi nhấn "Xác nhận nhập hàng": Hệ thống sẽ gọi đến phieuNhapService.js để đẩy dữ liệu về Back-end lưu trữ, đồng thời tự động cộng tăng số lượng tồn kho tương ứng của các mặt hàng vừa nhập.

3. Module Nghiệp Vụ Xuất Hàng (src/pages/PhieuXuat/)
   Chức năng: Xuất kho giao hàng cho các Đại lý.

Ràng buộc logic cốt lõi (Bắt buộc phải cài đặt để sửa lỗi thiết kế):

Khi nhân viên chọn một mặt hàng và điền số lượng cần xuất.

Giao diện Web phải lập tức đối chiếu số lượng nhập vào với trường soLuongTon hiện tại của mặt hàng đó.

Nếu Số lượng xuất > Số lượng tồn kho: Hệ thống phải chặn ngay lập tức, hiển thị thông báo lỗi màu đỏ (Ví dụ: "Số lượng hàng tồn kho không đủ để xuất! Hiện tại chỉ còn X sản phẩm"), đồng thời làm mờ hoặc vô hiệu hóa (disable) nút "Lưu phiếu".

Nếu số lượng hợp lệ, khi nhấn lưu, hệ thống sẽ thực hiện trừ giảm số lượng tồn kho của mặt hàng tương ứng.

4. Module Báo Cáo Thống Kê Chuyên Sâu (src/pages/ThongKe/)
   Thay vì chỉ hiển thị bảng tồn kho thô sơ, module này được chia làm các tiểu mục rõ ràng dựa trên yêu cầu quản trị cao cấp:

Báo cáo sản phẩm bán chạy (HangBanChay.jsx):

Giao diện cho phép chọn khoảng thời gian (Ví dụ: Từ ngày... Đến ngày...).

Hệ thống hiển thị danh sách (hoặc biểu đồ cột) sắp xếp từ cao xuống thấp của các mặt hàng dựa trên Tổng số lượng đã xuất kho trong khoảng thời gian đó. Giúp nhà quản lý biết sản phẩm nào đang được ưa chuộng để lên kế hoạch nhập thêm hàng.

Báo cáo Đại lý tiêu thụ mạnh (DaiLyTieuThu.jsx):

Hiển thị bảng xếp hạng các Đại lý theo thứ tự giảm dần dựa trên Tổng giá trị tiền hàng mà đại lý đó đã mua (đã xuất phiếu).

Hỗ trợ bộ lọc theo thời gian để đánh giá chính xác đại lý nào mang lại doanh thu lớn nhất cho doanh nghiệp để đưa ra chính sách chiết khấu, ưu đãi riêng.
