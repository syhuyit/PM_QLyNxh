import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Common/Sidebar';
import NavbarCustom from './components/Common/Navbar';
import Dashboard from './pages/Dashboard/Dashboard';
import MatHangList from './pages/MatHang/MatHangList';
import PhieuNhapList from './pages/PhieuNhap/PhieuNhapList';
import TaoPhieuNhap from './pages/PhieuNhap/TaoPhieuNhap';
import PhieuXuatList from './pages/PhieuXuat/PhieuXuatList';
import TaoPhieuXuat from './pages/PhieuXuat/TaoPhieuXuat';
import ThongKeKho from './pages/ThongKe/ThongKeKho';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <div className="main-wrapper">
          <NavbarCustom />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/mat-hang" element={<MatHangList />} />
              <Route path="/phieu-nhap" element={<PhieuNhapList />} />
              <Route path="/phieu-nhap/tao-moi" element={<TaoPhieuNhap />} />
              <Route path="/phieu-xuat" element={<PhieuXuatList />} />
              <Route path="/phieu-xuat/tao-moi" element={<TaoPhieuXuat />} />
              <Route path="/thong-ke" element={<ThongKeKho />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;