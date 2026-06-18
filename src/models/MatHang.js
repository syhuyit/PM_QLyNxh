export class MatHang {
  constructor(maMatHang = '', tenMatHang = '', donGia = 0, soLuongTon = 0, donViTinh = 'Cái', moTa = '') {
    this.maMatHang = maMatHang;
    this.tenMatHang = tenMatHang;
    this.donGia = donGia;
    this.soLuongTon = soLuongTon;
    this.donViTinh = donViTinh;
    this.moTa = moTa;
  }

  validate() {
    const errors = {};
    if (!this.maMatHang.trim()) errors.maMatHang = 'Mã mặt hàng không được để trống';
    if (!this.tenMatHang.trim()) errors.tenMatHang = 'Tên mặt hàng không được để trống';
    if (!this.donGia || this.donGia <= 0) errors.donGia = 'Đơn giá phải là số dương lớn hơn 0';
    if (!this.donViTinh.trim()) errors.donViTinh = 'Đơn vị tính không được để trống';
    return errors;
  }
}
