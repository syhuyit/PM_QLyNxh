import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import phieuXuatService from '../../services/phieuXuatService';
import matHangService from '../../services/matHangService';
import FormInput from '../../components/Form/FormInput';
import Button from '../../components/Common/Button';

function TaoPhieuXuat() {
  const navigate = useNavigate();
  const [daiLys, setDaiLys] = useState([]);
  const [matHangs, setMatHangs] = useState([]);
  const [selectedDaiLy, setSelectedDaiLy] = useState('');
  const [ngayXuat, setNgayXuat] = useState(new Date().toISOString().split('T')[0]);
  const [chiTiet, setChiTiet] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [submitting, setSubmitting] = useState(false);
  const [stockErrors, setStockErrors] = useState({});

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [dlRes, mhRes] = await Promise.all([
        phieuXuatService.getDaiLys(),
        matHangService.getAll()
      ]);
      setDaiLys(dlRes.data);
      setMatHangs(mhRes.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAddRow = () => {
    setChiTiet([...chiTiet, { maMatHang: '', tenMatHang: '', soLuong: '', donGia: '', thanhTien: 0 }]);
  };

  const handleRemoveRow = (index) => {
    const updated = chiTiet.filter((_, i) => i !== index);
    setChiTiet(updated);
    const newErrors = { ...stockErrors };
    delete newErrors[index];
    setStockErrors(newErrors);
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

    // CRITICAL: Real-time stock validation
    const newErrors = { ...stockErrors };
    if (updated[index].maMatHang && soLuong > 0) {
      const mh = matHangs.find(m => m.maMatHang === updated[index].maMatHang);
      if (mh && soLuong > mh.soLuongTon) {
        newErrors[index] = `Số lượng hàng tồn kho không đủ để xuất! Hiện tại chỉ còn ${mh.soLuongTon} sản phẩm`;
      } else {
        delete newErrors[index];
      }
    } else {
      delete newErrors[index];
    }
    setStockErrors(newErrors);
    setChiTiet(updated);
  };

  const tongTien = chiTiet.reduce((sum, item) => sum + (item.thanhTien || 0), 0);
  const hasStockError = Object.keys(stockErrors).length > 0;

  const formatMoney = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const generateMaPhieu = () => {
    const now = Date.now();
    return `PX${String(now).slice(-6)}`;
  };

  const handleSubmit = async () => {
    if (hasStockError) return;
    if (!selectedDaiLy) {
      setMessage({ text: 'Vui lòng chọn đại lý!', type: 'danger' });
      return;
    }
    if (chiTiet.length === 0) {
      setMessage({ text: 'Vui lòng thêm ít nhất một mặt hàng!', type: 'danger' });
      return;
    }
    const invalidRows = chiTiet.filter(ct => !ct.maMatHang || !ct.soLuong || Number(ct.soLuong) <= 0);
    if (invalidRows.length > 0) {
      setMessage({ text: 'Vui lòng điền đầy đủ thông tin cho tất cả mặt hàng!', type: 'danger' });
      return;
    }

    setSubmitting(true);
    try {
      const dl = daiLys.find(d => d.maDaiLy === selectedDaiLy);
      const phieuXuat = {
        maPhieuXuat: generateMaPhieu(),
        maDaiLy: selectedDaiLy,
        tenDaiLy: dl?.tenDaiLy || '',
        ngayXuat,
        chiTiet: chiTiet.map(ct => ({
          maMatHang: ct.maMatHang,
          tenMatHang: ct.tenMatHang,
          soLuong: Number(ct.soLuong),
          donGia: Number(ct.donGia),
          thanhTien: ct.thanhTien
        })),
        tongTien
      };
      await phieuXuatService.create(phieuXuat);
      setMessage({ text: 'Tạo phiếu xuất thành công! Tồn kho đã được cập nhật.', type: 'success' });
      setTimeout(() => navigate('/phieu-xuat'), 1500);
    } catch (error) {
      setMessage({ text: error.message || 'Lỗi khi tạo phiếu xuất!', type: 'danger' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📝 Tạo Phiếu Xuất Hàng</h1>
        <p>Xuất kho giao hàng cho đại lý - Kiểm tra tồn kho tự động</p>
      </div>

      {message.text && (
        <div className={`alert-custom alert-${message.type}-custom`} style={{ marginBottom: 20 }}>
          {message.type === 'success' ? '✅' : '❌'} {message.text}
        </div>
      )}

      <div className="glass-panel" style={{ marginBottom: 20 }}>
        <div className="glass-panel-header">
          <div className="glass-panel-title">📋 Thông tin phiếu xuất</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          <FormInput
            label="Đại lý"
            type="select"
            name="daiLy"
            value={selectedDaiLy}
            onChange={(e) => setSelectedDaiLy(e.target.value)}
            placeholder="Chọn đại lý"
            required
            options={daiLys.map(d => ({ value: d.maDaiLy, label: `${d.maDaiLy} - ${d.tenDaiLy}` }))}
          />
          <FormInput
            label="Ngày xuất"
            type="date"
            name="ngayXuat"
            value={ngayXuat}
            onChange={(e) => setNgayXuat(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div className="glass-panel-title">📦 Chi tiết mặt hàng xuất</div>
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
                  <th style={{ width: 100 }}>Tồn kho</th>
                  <th style={{ width: 120 }}>Số lượng xuất</th>
                  <th style={{ width: 160 }}>Đơn giá</th>
                  <th style={{ width: 160 }}>Thành tiền</th>
                  <th style={{ width: 60 }}></th>
                </tr>
              </thead>
              <tbody>
                {chiTiet.map((ct, index) => {
                  const mh = matHangs.find(m => m.maMatHang === ct.maMatHang);
                  const hasError = !!stockErrors[index];
                  return (
                    <React.Fragment key={index}>
                      <tr style={hasError ? { background: 'rgba(244,63,94,0.05)' } : {}}>
                        <td>{index + 1}</td>
                        <td>
                          <select
                            className="form-control-custom form-select-custom"
                            value={ct.maMatHang}
                            onChange={(e) => handleRowChange(index, 'maMatHang', e.target.value)}
                          >
                            <option value="">Chọn mặt hàng</option>
                            {matHangs.map(m => (
                              <option key={m.id} value={m.maMatHang}>{m.maMatHang} - {m.tenMatHang}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          {mh ? (
                            <span className={`badge-custom ${mh.soLuongTon > 20 ? 'badge-success' : mh.soLuongTon > 5 ? 'badge-warning' : 'badge-danger'}`}>
                              {mh.soLuongTon}
                            </span>
                          ) : '-'}
                        </td>
                        <td>
                          <input
                            type="number"
                            className="form-control-custom"
                            value={ct.soLuong}
                            onChange={(e) => handleRowChange(index, 'soLuong', e.target.value)}
                            min="1"
                            placeholder="0"
                            style={hasError ? { borderColor: 'var(--accent-rose)', boxShadow: '0 0 0 3px rgba(244,63,94,0.15)' } : {}}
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
                            disabled
                          />
                        </td>
                        <td className="money">{formatMoney(ct.thanhTien)}</td>
                        <td>
                          <Button variant="danger" onClick={() => handleRemoveRow(index)}>✕</Button>
                        </td>
                      </tr>
                      {hasError && (
                        <tr>
                          <td colSpan="7" style={{ padding: '4px 16px 12px', borderBottom: '1px solid rgba(244,63,94,0.2)' }}>
                            <div className="alert-custom alert-danger-custom" style={{ margin: 0, padding: '8px 16px' }}>
                              ⚠️ {stockErrors[index]}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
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

      {hasStockError && (
        <div className="alert-custom alert-danger-custom" style={{ marginTop: 16 }}>
          ⛔ Không thể lưu phiếu: Một số mặt hàng có số lượng xuất vượt quá tồn kho. Vui lòng điều chỉnh lại.
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 20 }}>
        <Button variant="outline" onClick={() => navigate('/phieu-xuat')}>← Quay lại</Button>
        <Button
          variant="success"
          icon="✅"
          onClick={handleSubmit}
          disabled={submitting || chiTiet.length === 0 || hasStockError}
        >
          {submitting ? 'Đang xử lý...' : 'Lưu phiếu xuất'}
        </Button>
      </div>
    </div>
  );
}

export default TaoPhieuXuat;
