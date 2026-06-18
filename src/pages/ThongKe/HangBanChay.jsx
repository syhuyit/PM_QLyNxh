import React, { useState, useEffect } from 'react';
import thongKeService from '../../services/thongKeService';
import Button from '../../components/Common/Button';

function HangBanChay() {
  const [data, setData] = useState([]);
  const [tuNgay, setTuNgay] = useState('');
  const [denNgay, setDenNgay] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const result = await thongKeService.getTopHangBanChay(tuNgay, denNgay);
      setData(result);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    loadData();
  };

  const maxValue = data.length > 0 ? Math.max(...data.map(d => d.tongSoLuongXuat)) : 1;
  const gradients = ['gradient-1', 'gradient-2', 'gradient-5', 'gradient-4', 'gradient-3'];

  return (
    <div>
      <div className="glass-panel" style={{ marginBottom: 20 }}>
        <div className="glass-panel-header">
          <div className="glass-panel-title">📅 Bộ lọc thời gian</div>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div>
            <label className="form-label-custom">Từ ngày</label>
            <input type="date" className="form-control-custom" value={tuNgay} onChange={(e) => setTuNgay(e.target.value)} />
          </div>
          <div>
            <label className="form-label-custom">Đến ngày</label>
            <input type="date" className="form-control-custom" value={denNgay} onChange={(e) => setDenNgay(e.target.value)} />
          </div>
          <Button variant="primary" icon="🔍" onClick={handleFilter}>Lọc dữ liệu</Button>
          <Button variant="outline" onClick={() => { setTuNgay(''); setDenNgay(''); setTimeout(loadData, 100); }}>↻ Xem tất cả</Button>
        </div>
      </div>

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div className="glass-panel-title">🔥 Top Sản Phẩm Bán Chạy</div>
          <span className="badge-custom badge-warning">{data.length} sản phẩm</span>
        </div>

        {loading ? (
          <div className="empty-state"><div className="empty-state-icon">⏳</div><div className="empty-state-text">Đang phân tích dữ liệu...</div></div>
        ) : data.length === 0 ? (
          <div className="empty-state"><div className="empty-state-icon">📊</div><div className="empty-state-text">Không có dữ liệu trong khoảng thời gian này</div></div>
        ) : (
          <>
            <div className="chart-container">
              {data.map((item, index) => (
                <div className="chart-bar-wrapper" key={item.maMatHang}>
                  <div className="chart-bar-rank">#{index + 1}</div>
                  <div className="chart-bar-label" title={item.tenMatHang}>{item.tenMatHang}</div>
                  <div className="chart-bar-track">
                    <div
                      className={`chart-bar-fill ${gradients[index % gradients.length]}`}
                      style={{ width: `${(item.tongSoLuongXuat / maxValue) * 100}%` }}
                    >
                      {item.tongSoLuongXuat}
                    </div>
                  </div>
                  <div className="chart-bar-value">{item.tongSoLuongXuat} {item.donViTinh}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 32 }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Hạng</th>
                    <th>Mã MH</th>
                    <th>Tên mặt hàng</th>
                    <th>Tổng SL đã xuất</th>
                    <th>ĐVT</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={item.maMatHang}>
                      <td>
                        <span style={{ fontSize: index < 3 ? '1.2rem' : '0.9rem' }}>
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                        </span>
                      </td>
                      <td><span className="badge-custom badge-info">{item.maMatHang}</span></td>
                      <td style={{ fontWeight: 500 }}>{item.tenMatHang}</td>
                      <td style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>{item.tongSoLuongXuat}</td>
                      <td>{item.donViTinh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default HangBanChay;
