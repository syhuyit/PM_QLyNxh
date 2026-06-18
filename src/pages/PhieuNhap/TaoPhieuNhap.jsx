import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import phieuNhapService from '../../services/phieuNhapService';
import matHangService from '../../services/matHangService';
import FormInput from '../../components/Form/FormInput';
import Button from '../../components/Common/Button';

function TaoPhieuNhap() {
  const navigate = useNavigate();
  const [nhaCungCaps, setNhaCungCaps] = useState([]);
  const [matHangs, setMatHangs] = useState([]);
  const [selectedNCC, setSelectedNCC] = useState('');
  const [ngayNhap, setNgayNhap] = useState(new Date().toISOString().split('T')[0]);
  const [chiTiet, setChiTiet] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [nccRes, mhRes] = await Promise.all([
        phieuNhapService.getNhaCungCaps(),
        matHangService.getAll()
      ]);
      setNhaCungCaps(nccRes.data);
      setMatHangs(mhRes.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAddRow = () => {
    setChiTiet([...chiTiet, { maMatHang: '', tenMatHang: '', soLuong: '', donGia: '', thanhTien: 0 }]);
  };

  const handleRemoveRow = (index) => {
    setChiTiet(chiTiet.filter((_, i) => i !== index));
  };

  const handleRowChange = (index, field, value) => {
    const updated = [...chiTiet];
    updated[index][field] = value;

    if (field === 'maMatHang') {
      const mh = matHangs.find(m => m.maMatHang === value);
      if (mh) {
        updated[index].tenMatHang = mh.tenMatHang;
        updated[index].donGia = mh.donGia;
      }
    }

    const soLuong = Number(updated[index].soLuong) || 0;
    const donGia = Number(updated[index].donGia) || 0;
    updated[index].thanhTien = soLuong * donGia;

    setChiTiet(updated);
  };

  const tongTien = chiTiet.reduce((sum, item) => sum + (item.thanhTien || 0), 0);

  const formatMoney = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const generateMaPhieu = () => {
    const now = Date.now();
    return `PN${String(now).slice(-6)}`;
  };

  const handleSubmit = async () => {
    if (!selectedNCC) {
      setMessage({ text: 'Vui lòng chọn nhà cung cấp!', type: 'danger' });
      return;
    }
    if (chiTiet.length === 0) {
      setMessage({ text: 'Vui lòng thêm ít nhất một mặt hàng!', type: 'danger' });
      return;
    }
    const invalidRows = chiTiet.filter(ct => !ct.maMatHang || !ct.soLuong || Number(ct.soLuong) <= 0 || !ct.donGia || Number(ct.donGia) <= 0);
    if (invalidRows.length > 0) {
      setMessage({ text: 'Vui lòng điền đầy đủ thông tin cho tất cả mặt hàng!', type: 'danger' });
      return;
    }

    setSubmitting(true);
    try {
      const ncc = nhaCungCaps.find(n => n.maNCC === selectedNCC);
      const phieuNhap = {
        maPhieuNhap: generateMaPhieu(),
        maNCC: selectedNCC,
        tenNCC: ncc?.tenNCC || '',
        ngayNhap,
        chiTiet: chiTiet.map(ct => ({
          maMatHang: ct.maMatHang,
          tenMatHang: ct.tenMatHang,
          soLuong: Number(ct.soLuong),
          donGia: Number(ct.donGia),
          thanhTien: ct.thanhTien
        })),
        tongTien
      };
      await phieuNhapService.create(phieuNhap);
      setMessage({ text: 'Tạo phiếu nhập thành công! Tồn kho đã được cập nhật.', type: 'success' });
      setTimeout(() => navigate('/phieu-nhap'), 1500);
    } catch (error) {
      setMessage({ text: 'Lỗi khi tạo phiếu nhập!', type: 'danger' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📝 Tạo Phiếu Nhập Hàng</h1>
        <p>Ghi nhận thông tin nhập hàng từ nhà cung cấp vào kho</p>
      </div>

      {message.text && (
        <div className={`alert-custom alert-${message.type}-custom`} style={{ marginBottom: 20 }}>
          {message.type === 'success' ? '✅' : '❌'} {message.text}
        </div>
      )}

      <div className="glass-panel" style={{ marginBottom: 20 }}>
        <div className="glass-panel-header">
          <div className="glass-panel-title">📋 Thông tin phiếu nhập</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <FormInput
            label="Nhà cung cấp"
            type="select"
            name="ncc"
            value={selectedNCC}
            onChange={(e) => setSelectedNCC(e.target.value)}
            placeholder="Chọn nhà cung cấp"
            required
            options={nhaCungCaps.map(n => ({ value: n.maNCC, label: `${n.maNCC} - ${n.tenNCC}` }))}
          />
          <FormInput
            label="Ngày nhập"
            type="date"
            name="ngayNhap"
            value={ngayNhap}
            onChange={(e) => setNgayNhap(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div className="glass-panel-title">📦 Chi tiết mặt hàng nhập</div>
          <Button variant="primary" icon="➕" onClick={handleAddRow}>Thêm dòng</Button>
        </div>

        {chiTiet.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <div className="empty-state-text">Chưa có mặt hàng nào. Nhấn "Thêm dòng" để bắt đầu.</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th style={{ width: 50 }}>STT</th>
                  <th>Mặt hàng</th>
                  <th style={{ width: 120 }}>Số lượng</th>
                  <th style={{ width: 160 }}>Đơn giá nhập</th>
                  <th style={{ width: 160 }}>Thành tiền</th>
                  <th style={{ width: 60 }}></th>
                </tr>
              </thead>
              <tbody>
                {chiTiet.map((ct, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <select
                        className="form-control-custom form-select-custom"
                        value={ct.maMatHang}
                        onChange={(e) => handleRowChange(index, 'maMatHang', e.target.value)}
                      >
                        <option value="">Chọn mặt hàng</option>
                        {matHangs.map(mh => (
                          <option key={mh.id} value={mh.maMatHang}>{mh.maMatHang} - {mh.tenMatHang}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control-custom"
                        value={ct.soLuong}
                        onChange={(e) => handleRowChange(index, 'soLuong', e.target.value)}
                        min="1"
                        placeholder="0"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="form-control-custom"
                        value={ct.donGia}
                        onChange={(e) => handleRowChange(index, 'donGia', e.target.value)}
                        min="1"
                        placeholder="0"
                      />
                    </td>
                    <td className="money">{formatMoney(ct.thanhTien)}</td>
                    <td>
                      <Button variant="danger" onClick={() => handleRemoveRow(index)}>✕</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {chiTiet.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-color)', gap: 16 }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Tổng tiền:</span>
            <span className="money" style={{ fontSize: '1.4rem' }}>{formatMoney(tongTien)}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 20 }}>
        <Button variant="outline" onClick={() => navigate('/phieu-nhap')}>← Quay lại</Button>
        <Button variant="success" icon="✅" onClick={handleSubmit} disabled={submitting || chiTiet.length === 0}>
          {submitting ? 'Đang xử lý...' : 'Xác nhận nhập hàng'}
        </Button>
      </div>
    </div>
  );
}

export default TaoPhieuNhap;
