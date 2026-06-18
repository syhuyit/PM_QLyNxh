export class PhieuNhap {
  constructor(maPhieuNhap = '', maNCC = '', tenNCC = '', ngayNhap = '', chiTiet = []) {
    this.maPhieuNhap = maPhieuNhap;
    this.maNCC = maNCC;
    this.tenNCC = tenNCC;
    this.ngayNhap = ngayNhap;
    this.chiTiet = chiTiet;
    this.tongTien = this.tinhTongTien();
  }

  tinhTongTien() {
    return this.chiTiet.reduce((sum, item) => sum + (item.soLuong * item.donGia), 0);
  }
}
