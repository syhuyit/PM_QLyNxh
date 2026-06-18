import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import phieuXuatService from '../../services/phieuXuatService';
import TableCustom from '../../components/Common/Table';
import Button from '../../components/Common/Button';

function PhieuXuatList() {
  const [phieuXuats, setPhieuXuats] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await phieuXuatService.getAll();
      setPhieuXuats(res.data.reverse());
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
    { label: 'Đại lý' },
    { label: 'Ngày xuất' },
    { label: 'Số mặt hàng' },
    { label: 'Tổng tiền' }
  ];

  if (loading) return <div className="empty-state"><div className="empty-state-icon">⏳</div><div className="empty-state-text">Đang tải...</div></div>;

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📤 Quản Lý Xuất Hàng</h1>
        <p>Lịch sử các phiếu xuất hàng cho đại lý</p>
      </div>

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="glass-panel-title">Danh sách phiếu xuất</div>
            <span className="badge-custom badge-success">{phieuXuats.length} phiếu</span>
          </div>
          <Button variant="primary" icon="📝" onClick={() => navigate('/phieu-xuat/tao-moi')}>Tạo phiếu xuất</Button>
        </div>

        <TableCustom
          columns={columns}
          data={phieuXuats}
          emptyMessage="Chưa có phiếu xuất nào"
          renderRow={(item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td><span className="badge-custom badge-info">{item.maPhieuXuat}</span></td>
              <td style={{ fontWeight: 500 }}>{item.tenDaiLy}</td>
              <td>{new Date(item.ngayXuat).toLocaleDateString('vi-VN')}</td>
              <td><span className="badge-custom badge-warning">{item.chiTiet.length} mặt hàng</span></td>
              <td className="money">{formatMoney(item.tongTien)}</td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}

export default PhieuXuatList;
