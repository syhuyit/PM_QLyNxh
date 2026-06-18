import api from './api';
import matHangService from './matHangService';

const phieuXuatService = {
  getAll: () => api.get('/phieuXuats'),
  getById: (id) => api.get(`/phieuXuats/${id}`),
  create: async (phieuXuat) => {
    // Kiểm tra tồn kho trước khi xuất
    const allMH = await matHangService.getAll();
    for (const item of phieuXuat.chiTiet) {
      const mh = allMH.data.find(m => m.maMatHang === item.maMatHang);
      if (!mh || mh.soLuongTon < item.soLuong) {
        throw new Error(`Số lượng hàng tồn kho không đủ để xuất! ${item.tenMatHang} hiện tại chỉ còn ${mh ? mh.soLuongTon : 0} sản phẩm`);
      }
    }
    const response = await api.post('/phieuXuats', phieuXuat);
    // Trừ tồn kho
    for (const item of phieuXuat.chiTiet) {
      const mh = allMH.data.find(m => m.maMatHang === item.maMatHang);
      if (mh) {
        await matHangService.update(mh.id, {
          ...mh,
          soLuongTon: mh.soLuongTon - item.soLuong
        });
      }
    }
    return response;
  },
  getDaiLys: () => api.get('/daiLys')
};

export default phieuXuatService;
