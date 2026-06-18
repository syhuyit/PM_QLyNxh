export class PhieuXuat {
  constructor(maPhieuXuat = '', maDaiLy = '', tenDaiLy = '', ngayXuat = '', chiTiet = []) {
    this.maPhieuXuat = maPhieuXuat;
    this.maDaiLy = maDaiLy;
    this.tenDaiLy = tenDaiLy;
    this.ngayXuat = ngayXuat;
    this.chiTiet = chiTiet;
    this.tongTien = this.tinhTongTien();
  }

  tinhTongTien() {
    return this.chiTiet.reduce((sum, item) => sum + (item.soLuong * item.donGia), 0);
  }

  kiemTraTonKho(matHangData) {
    const errors = [];
    this.chiTiet.forEach(item => {
      const mh = matHangData.find(m => m.maMatHang === item.maMatHang);
      if (mh && item.soLuong > mh.soLuongTon) {
        errors.push(`${item.tenMatHang}: Tồn kho chỉ còn ${mh.soLuongTon}, không đủ xuất ${item.soLuong}`);
      }
    });
    return errors;
  }
}
