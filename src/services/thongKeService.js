import api from './api';

const thongKeService = {
  getTopHangBanChay: async (tuNgay, denNgay) => {
    const response = await api.get('/phieuXuats');
    const allMH = await api.get('/matHangs');
    let phieuXuats = response.data;
    
    if (tuNgay && denNgay) {
      phieuXuats = phieuXuats.filter(px => {
        const ngay = new Date(px.ngayXuat);
        return ngay >= new Date(tuNgay) && ngay <= new Date(denNgay);
      });
    }
    
    const hangMap = {};
    phieuXuats.forEach(px => {
      px.chiTiet.forEach(ct => {
        if (!hangMap[ct.maMatHang]) {
          const mhInfo = allMH.data.find(m => m.maMatHang === ct.maMatHang);
          hangMap[ct.maMatHang] = {
            maMatHang: ct.maMatHang,
            tenMatHang: ct.tenMatHang,
            tongSoLuongXuat: 0,
            donViTinh: mhInfo ? mhInfo.donViTinh : 'Cái'
          };
        }
        hangMap[ct.maMatHang].tongSoLuongXuat += ct.soLuong;
      });
    });
    
    return Object.values(hangMap).sort((a, b) => b.tongSoLuongXuat - a.tongSoLuongXuat);
  },
  
  getTopDaiLy: async (tuNgay, denNgay) => {
    const response = await api.get('/phieuXuats');
    let phieuXuats = response.data;
    
    if (tuNgay && denNgay) {
      phieuXuats = phieuXuats.filter(px => {
        const ngay = new Date(px.ngayXuat);
        return ngay >= new Date(tuNgay) && ngay <= new Date(denNgay);
      });
    }
    
    const daiLyMap = {};
    phieuXuats.forEach(px => {
      if (!daiLyMap[px.maDaiLy]) {
        daiLyMap[px.maDaiLy] = {
          maDaiLy: px.maDaiLy,
          tenDaiLy: px.tenDaiLy,
          tongGiaTri: 0,
          soPhieuXuat: 0
        };
      }
      daiLyMap[px.maDaiLy].tongGiaTri += px.tongTien;
      daiLyMap[px.maDaiLy].soPhieuXuat += 1;
    });
    
    return Object.values(daiLyMap).sort((a, b) => b.tongGiaTri - a.tongGiaTri);
  }
};

export default thongKeService;
