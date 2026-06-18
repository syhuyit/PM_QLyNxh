import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const menuItems = [
  { section: 'TỔNG QUAN' },
  { path: '/', label: 'Dashboard', icon: '🏠' },
  { section: 'QUẢN LÝ' },
  { path: '/mat-hang', label: 'Mặt Hàng', icon: '📦' },
  { path: '/phieu-nhap', label: 'Nhập Hàng', icon: '📥' },
  { path: '/phieu-xuat', label: 'Xuất Hàng', icon: '📤' },
  { section: 'BÁO CÁO' },
  { path: '/thong-ke', label: 'Thống Kê', icon: '📊' },
];

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🏭</div>
        <h2>HỆ THỐNG<br/>QUẢN LÝ KHO</h2>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => {
          if (item.section) {
            return <div key={index} className="sidebar-section-title">{item.section}</div>;
          }
          const isActive = item.path === '/' 
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path);
          return (
            <div
              key={index}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;
