src/
├── assets/ # Chứa hình ảnh, logo, icons hệ thống
├── components/ # Các component dùng chung cho toàn bộ dự án
│ ├── Common/
│ │ ├── Navbar.jsx # Thanh điều hướng phía trên
│ │ ├── Sidebar.jsx # Menu điều hướng bên trái (gồm các mục chính)
│ │ ├── Button.jsx # Nút bấm chuẩn hóa
│ │ └── Table.jsx # Bảng hiển thị dữ liệu tái sử dụng
│ └── Form/ # Ô nhập liệu và validate lỗi dữ liệu đầu vào
├── context/ # Quản lý trạng thái toàn cục (ví dụ: Đăng nhập/Phân quyền)
├── models/ # Định nghĩa cấu trúc Object (Thực thể dữ liệu / DTO)
│ ├── MatHang.js # Thuộc tính mặt hàng
│ ├── PhieuNhap.js # Thuộc tính phiếu nhập & hàm tính tổng tiền nhập
│ ├── PhieuXuat.js # Thuộc tính phiếu xuất & hàm tính tổng tiền xuất
│ └── ThongKe.js # Định nghĩa cấu trúc dữ liệu cho dữ liệu Thống kê bán chạy/Tiêu thụ
├── pages/ # [VIEWS] Nơi chứa giao diện các trang chức năng
│ ├── Dashboard/ # Trang tổng quan (Hiển thị các chỉ số nhanh)
│ ├── MatHang/ # --- MODULE MẶT HÀNG ---
│ │ ├── MatHangList.jsx # Danh sách mặt hàng, bộ lọc tìm kiếm
│ │ └── MatHangForm.jsx # Form thêm mới / Sửa thông tin hàng hóa
│ ├── PhieuNhap/ # --- MODULE NHẬP HÀNG ---
│ │ ├── PhieuNhapList.jsx # Lịch sử danh sách các phiếu nhập
│ │ └── TaoPhieuNhap.jsx # Giao diện lập phiếu nhập mới (Chọn NCC, chọn hàng, tính tiền)
│ ├── PhieuXuat/ # --- MODULE XUẤT HÀNG ---
│ │ ├── PhieuXuatList.jsx # Lịch sử danh sách các phiếu xuất
│ │ └── TaoPhieuXuat.jsx # Giao diện lập phiếu xuất mới (Kiểm tra tồn kho nghiêm ngặt)
│ └── ThongKe/ # --- MODULE BÁO CÁO THỐNG KÊ ---
│ ├── ThongKeKho.jsx # Trang chính điều hướng các tab báo cáo
│ ├── HangBanChay.jsx # [MỚI] Giao diện/Biểu đồ danh sách sản phẩm bán chạy nhất
│ └── DaiLyTieuThu.jsx # [MỚI] Bảng xếp hạng các đại lý tiêu thụ mạnh nhất
├── services/ # [CONTROLLER] Chứa logic xử lý kết nối dữ liệu và gọi API Axios
│ ├── api.js # Cấu hình cơ sở cho Axios (Base URL, Interceptors)
│ ├── matHangService.js# API: Thêm, sửa, xóa, lấy danh sách mặt hàng
│ ├── phieuNhapService.js # API: Tạo phiếu nhập, cập nhật tăng tồn kho
│ ├── phieuXuatService.js # API: Tạo phiếu xuất, trừ tồn kho (Check lỗi vượt tồn)
│ └── thongKeService.js # [MỚI] API: Lấy dữ liệu Top hàng bán chạy & Top đại lý mạnh nhất
├── App.css # Quản lý CSS global cho giao diện
├── App.jsx # Cấu hình các tuyến đường di chuyển trang (React Router)
└── main.jsx # Điểm khởi chạy cấu hình ứng dụng
