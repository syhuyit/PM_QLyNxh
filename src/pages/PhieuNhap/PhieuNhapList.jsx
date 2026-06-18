import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import phieuNhapService from '../../services/phieuNhapService';
import TableCustom from '../../components/Common/Table';
import Button from '../../components/Common/Button';

function PhieuNhapList() {
  const [phieuNhaps, setPhieuNhaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await phieuNhapService.getAll();
      setPhieuNhaps(res.data.reverse());
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const columns = [
    { label: 'STT', style: { width: 50 } },
    { label: 'Mã phiếu' },
    { label: 'Nhà cung cấp' },
    { label: 'Ngày nhập' },
    { label: 'Số mặt hàng' },
    { label: 'Tổng tiền' }
  ];

  if (loading) return <div className="empty-state"><div className="empty-state-icon">⏳</div><div className="empty-state-text">Đang tải...</div></div>;

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📥 Quản Lý Nhập Hàng</h1>
        <p>Lịch sử các phiếu nhập hàng từ nhà cung cấp</p>
      </div>

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="glass-panel-title">Danh sách phiếu nhập</div>
            <span className="badge-custom badge-success">{phieuNhaps.length} phiếu</span>
          </div>
          <Button variant="primary" icon="📝" onClick={() => navigate('/phieu-nhap/tao-moi')}>Tạo phiếu nhập</Button>
        </div>

        <TableCustom
          columns={columns}
          data={phieuNhaps}
          emptyMessage="Chưa có phiếu nhập nào"
          renderRow={(item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td><span className="badge-custom badge-info">{item.maPhieuNhap}</span></td>
              <td style={{ fontWeight: 500 }}>{item.tenNCC}</td>
              <td>{new Date(item.ngayNhap).toLocaleDateString('vi-VN')}</td>
              <td><span className="badge-custom badge-warning">{item.chiTiet.length} mặt hàng</span></td>
              <td className="money">{formatMoney(item.tongTien)}</td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}

export default PhieuNhapList;
