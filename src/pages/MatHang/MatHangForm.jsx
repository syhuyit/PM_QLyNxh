import React, { useState } from 'react';
import matHangService from '../../services/matHangService';
import FormInput from '../../components/Form/FormInput';
import Button from '../../components/Common/Button';

function MatHangForm({ item, onClose, onSubmit, existingCodes, showMessage }) {
  const isEdit = !!item;
  const [formData, setFormData] = useState({
    maMatHang: item?.maMatHang || '',
    tenMatHang: item?.tenMatHang || '',
    donGia: item?.donGia || '',
    soLuongTon: item?.soLuongTon || 0,
    donViTinh: item?.donViTinh || 'Cái',
    moTa: item?.moTa || ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.maMatHang.trim()) newErrors.maMatHang = 'Mã mặt hàng không được để trống';
    else if (!isEdit && existingCodes.includes(formData.maMatHang.trim())) {
      newErrors.maMatHang = 'Mã mặt hàng đã tồn tại, vui lòng nhập mã khác';
    }
    if (!formData.tenMatHang.trim()) newErrors.tenMatHang = 'Tên mặt hàng không được để trống';
    if (!formData.donGia || Number(formData.donGia) <= 0) newErrors.donGia = 'Đơn giá phải là số dương lớn hơn 0';
    if (!formData.donViTinh.trim()) newErrors.donViTinh = 'Đơn vị tính không được để trống';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const data = {
        ...formData,
        donGia: Number(formData.donGia),
        soLuongTon: isEdit ? Number(formData.soLuongTon) : 0
      };
      if (isEdit) {
        await matHangService.update(item.id, data);
        showMessage('Cập nhật mặt hàng thành công!', 'success');
      } else {
        await matHangService.create(data);
        showMessage('Thêm mặt hàng thành công!', 'success');
      }
      onSubmit();
    } catch (error) {
      showMessage('Đã xảy ra lỗi, vui lòng thử lại!', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-custom" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-custom">
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{isEdit ? '✏️ Sửa Mặt Hàng' : '➕ Thêm Mặt Hàng Mới'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body-custom">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormInput
                label="Mã mặt hàng"
                name="maMatHang"
                value={formData.maMatHang}
                onChange={handleChange}
                placeholder="VD: MH009"
                error={errors.maMatHang}
                required
                disabled={isEdit}
              />
              <FormInput
                label="Đơn vị tính"
                name="donViTinh"
                value={formData.donViTinh}
                onChange={handleChange}
                placeholder="VD: Cái, Hộp, Thùng"
                error={errors.donViTinh}
                required
              />
            </div>
            <FormInput
              label="Tên mặt hàng"
              name="tenMatHang"
              value={formData.tenMatHang}
              onChange={handleChange}
              placeholder="Nhập tên mặt hàng"
              error={errors.tenMatHang}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormInput
                label="Đơn giá (VNĐ)"
                name="donGia"
                type="number"
                value={formData.donGia}
                onChange={handleChange}
                placeholder="Nhập đơn giá"
                error={errors.donGia}
                required
                min="1"
              />
              <FormInput
                label="Số lượng tồn"
                name="soLuongTon"
                type="number"
                value={isEdit ? formData.soLuongTon : 0}
                onChange={handleChange}
                disabled={!isEdit}
              />
            </div>
            <FormInput
              label="Mô tả"
              name="moTa"
              type="textarea"
              value={formData.moTa}
              onChange={handleChange}
              placeholder="Mô tả chi tiết về sản phẩm"
            />
            {!isEdit && (
              <div className="alert-custom alert-info-custom" style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', color: 'var(--accent-cyan)' }}>
                ℹ️ Số lượng tồn kho mặc định là 0 khi tạo mới. Sử dụng chức năng Nhập Hàng để tăng tồn kho.
              </div>
            )}
          </div>
          <div className="modal-footer-custom">
            <Button variant="outline" onClick={onClose}>Hủy</Button>
            <Button variant="primary" type="submit" disabled={submitting} icon={isEdit ? '💾' : '➕'}>
              {submitting ? 'Đang xử lý...' : (isEdit ? 'Cập nhật' : 'Thêm mới')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MatHangForm;
