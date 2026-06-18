import React, { useState } from 'react';
import HangBanChay from './HangBanChay';
import DaiLyTieuThu from './DaiLyTieuThu';

function ThongKeKho() {
  const [activeTab, setActiveTab] = useState('hangBanChay');

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📊 Báo Cáo Thống Kê</h1>
        <p>Phân tích dữ liệu kho hàng và doanh thu chi tiết</p>
      </div>

      <div className="tabs-custom">
        <button
          className={`tab-item ${activeTab === 'hangBanChay' ? 'active' : ''}`}
          onClick={() => setActiveTab('hangBanChay')}
        >
          🔥 Sản phẩm bán chạy
        </button>
        <button
          className={`tab-item ${activeTab === 'daiLyTieuThu' ? 'active' : ''}`}
          onClick={() => setActiveTab('daiLyTieuThu')}
        >
          🏆 Đại lý tiêu thụ mạnh
        </button>
      </div>

      {activeTab === 'hangBanChay' ? <HangBanChay /> : <DaiLyTieuThu />}
    </div>
  );
}

export default ThongKeKho;
