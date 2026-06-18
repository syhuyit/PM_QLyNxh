import api from './api';
import matHangService from './matHangService';

const phieuNhapService = {
  getAll: () => api.get('/phieuNhaps'),
  getById: (id) => api.get(`/phieuNhaps/${id}`),
  create: async (phieuNhap) => {
    const response = await api.post('/phieuNhaps', phieuNhap);
    // Cập nhật tăng tồn kho
    for (const item of phieuNhap.chiTiet) {
      const allMH = await matHangService.getAll();
      const mh = allMH.data.find(m => m.maMatHang === item.maMatHang);
      if (mh) {
        await matHangService.update(mh.id, {
          ...mh,
          soLuongTon: mh.soLuongTon + item.soLuong
        });
      }
    }
    return response;
  },
  getNhaCungCaps: () => api.get('/nhaCungCaps')
};

export default phieuNhapService;
