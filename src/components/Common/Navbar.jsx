import React from 'react';

function NavbarCustom({ title }) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="navbar-custom">
      <div className="navbar-brand">
        <span>📊</span>
        <span>{title || 'Quản Lý Kho Hàng'}</span>
      </div>
      <div className="navbar-info">
        <span>📅 {dateStr}</span>
        <span style={{ width: 1, height: 20, background: 'rgba(255,255,255,0.1)' }}></span>
        <span>👤 Admin</span>
      </div>
    </div>
  );
}

export default NavbarCustom;
