import React, { useState, useEffect } from 'react';
import matHangService from '../../services/matHangService';
import phieuNhapService from '../../services/phieuNhapService';
import phieuXuatService from '../../services/phieuXuatService';

function Dashboard() {
  const [stats, setStats] = useState({
    tongMatHang: 0,
    tongPhieuNhap: 0,
    tongPhieuXuat: 0,
    tongGiaTriKho: 0,
    tongTonKho: 0,
    tongNhap: 0,
    tongXuat: 0
  });
  const [recentNhap, setRecentNhap] = useState([]);
  const [recentXuat, setRecentXuat] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [mhRes, pnRes, pxRes] = await Promise.all([
        matHangService.getAll(),
        phieuNhapService.getAll(),
        phieuXuatService.getAll()
      ]);

      const matHangs = mhRes.data;
      const phieuNhaps = pnRes.data;
      const phieuXuats = pxRes.data;

      const tongGiaTriKho = matHangs.reduce((sum, mh) => sum + (mh.donGia * mh.soLuongTon), 0);
      const tongTonKho = matHangs.reduce((sum, mh) => sum + mh.soLuongTon, 0);
      const tongNhap = phieuNhaps.reduce((sum, pn) => sum + pn.tongTien, 0);
      const tongXuat = phieuXuats.reduce((sum, px) => sum + px.tongTien, 0);

      setStats({
        tongMatHang: matHangs.length,
        tongPhieuNhap: phieuNhaps.length,
        tongPhieuXuat: phieuXuats.length,
        tongGiaTriKho,
        tongTonKho,
        tongNhap,
        tongXuat
      });

      setRecentNhap(phieuNhaps.slice(-3).reverse());
      setRecentXuat(phieuXuats.slice(-3).reverse());
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  if (loading) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⏳</div>
        <div className="empty-state-text">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📊 Tổng Quan Hệ Thống</h1>
        <p>Bảng điều khiển tổng hợp thông tin kho hàng</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-stripe" style={{ background: 'var(--gradient-1)' }}></div>
          <div className="stat-card-icon" style={{ background: 'rgba(0,212,255,0.15)' }}>📦</div>
          <div className="stat-card-value">{stats.tongMatHang}</div>
          <div className="stat-card-label">Mặt hàng trong kho</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-stripe" style={{ background: 'var(--gradient-2)' }}></div>
          <div className="stat-card-icon" style={{ background: 'rgba(16,185,129,0.15)' }}>📥</div>
          <div className="stat-card-value">{stats.tongPhieuNhap}</div>
          <div className="stat-card-label">Phiếu nhập hàng</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-stripe" style={{ background: 'var(--gradient-5)' }}></div>
          <div className="stat-card-icon" style={{ background: 'rgba(155,81,224,0.15)' }}>📤</div>
          <div className="stat-card-value">{stats.tongPhieuXuat}</div>
          <div className="stat-card-label">Phiếu xuất hàng</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-stripe" style={{ background: 'var(--gradient-4)' }}></div>
          <div className="stat-card-icon" style={{ background: 'rgba(245,158,11,0.15)' }}>💰</div>
          <div className="stat-card-value" style={{ fontSize: '1.25rem' }}>{formatMoney(stats.tongGiaTriKho)}</div>
          <div className="stat-card-label">Tổng giá trị kho</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 20, marginBottom: 30 }}>
        <div className="glass-panel" style={{ marginBottom: 0 }}>
          <div className="glass-panel-header">
            <div className="glass-panel-title">📥 Phiếu Nhập Gần Đây</div>
            <span className="badge-custom badge-info">{formatMoney(stats.tongNhap)}</span>
          </div>
          {recentNhap.length === 0 ? (
            <div className="empty-state"><div className="empty-state-text">Chưa có phiếu nhập</div></div>
          ) : (
            recentNhap.map(pn => (
              <div key={pn.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{pn.maPhieuNhap}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{pn.tenNCC} • {pn.ngayNhap}</div>
                  </div>
                  <div className="money">{formatMoney(pn.tongTien)}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="glass-panel" style={{ marginBottom: 0 }}>
          <div className="glass-panel-header">
            <div className="glass-panel-title">📤 Phiếu Xuất Gần Đây</div>
            <span className="badge-custom badge-success">{formatMoney(stats.tongXuat)}</span>
          </div>
          {recentXuat.length === 0 ? (
            <div className="empty-state"><div className="empty-state-text">Chưa có phiếu xuất</div></div>
          ) : (
            recentXuat.map(px => (
              <div key={px.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{px.maPhieuXuat}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{px.tenDaiLy} • {px.ngayXuat}</div>
                  </div>
                  <div className="money">{formatMoney(px.tongTien)}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="stats-grid">
        <div className="glass-panel" style={{ margin: 0 }}>
          <div className="stat-card-label" style={{ marginBottom: 8 }}>📊 Tổng số lượng tồn kho</div>
          <div className="stat-card-value">{stats.tongTonKho.toLocaleString('vi-VN')} <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>sản phẩm</span></div>
        </div>
        <div className="glass-panel" style={{ margin: 0 }}>
          <div className="stat-card-label" style={{ marginBottom: 8 }}>💵 Tổng tiền nhập</div>
          <div className="stat-card-value money" style={{ fontSize: '1.4rem' }}>{formatMoney(stats.tongNhap)}</div>
        </div>
        <div className="glass-panel" style={{ margin: 0 }}>
          <div className="stat-card-label" style={{ marginBottom: 8 }}>💸 Tổng tiền xuất</div>
          <div className="stat-card-value money" style={{ fontSize: '1.4rem' }}>{formatMoney(stats.tongXuat)}</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
