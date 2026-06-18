import React, { useState, useEffect } from 'react';
import matHangService from '../../services/matHangService';
import TableCustom from '../../components/Common/Table';
import Button from '../../components/Common/Button';
import MatHangForm from './MatHangForm';

function MatHangList() {
  const [matHangs, setMatHangs] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredData(matHangs);
    } else {
      const keyword = searchTerm.toLowerCase();
      setFilteredData(matHangs.filter(mh =>
        mh.maMatHang.toLowerCase().includes(keyword) ||
        mh.tenMatHang.toLowerCase().includes(keyword)
      ));
    }
  }, [searchTerm, matHangs]);

  const loadData = async () => {
    try {
      const res = await matHangService.getAll();
      setMatHangs(res.data);
    } catch (error) {
      console.error('Error loading mat hang:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa mặt hàng "${item.tenMatHang}"?`)) {
      try {
        await matHangService.delete(item.id);
        showMessage('Xóa mặt hàng thành công!', 'success');
        loadData();
      } catch (error) {
        showMessage('Lỗi khi xóa mặt hàng!', 'danger');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const handleFormSubmit = async () => {
    await loadData();
    setShowForm(false);
    setEditingItem(null);
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const formatMoney = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const columns = [
    { label: 'STT', style: { width: 50 } },
    { label: 'Mã MH' },
    { label: 'Tên mặt hàng' },
    { label: 'Đơn giá' },
    { label: 'Tồn kho' },
    { label: 'ĐVT' },
    { label: 'Thao tác', style: { width: 150 } }
  ];

  if (loading) {
    return <div className="empty-state"><div className="empty-state-icon">⏳</div><div className="empty-state-text">Đang tải...</div></div>;
  }

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="page-header">
        <h1>📦 Quản Lý Mặt Hàng</h1>
        <p>Theo dõi và quản lý toàn bộ thông tin hàng hóa trong kho</p>
      </div>

      {message.text && (
        <div className={`alert-custom alert-${message.type}-custom`} style={{ marginBottom: 20 }}>
          {message.type === 'success' ? '✅' : '❌'} {message.text}
        </div>
      )}

      <div className="glass-panel">
        <div className="glass-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="glass-panel-title">Danh sách mặt hàng</div>
            <span className="badge-custom badge-info">{filteredData.length} mặt hàng</span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="search-bar">
              <span className="search-bar-icon">🔍</span>
              <input
                className="form-control-custom"
                style={{ paddingLeft: 40, minWidth: 280 }}
                placeholder="Tìm theo mã hoặc tên mặt hàng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="primary" icon="➕" onClick={handleAdd}>Thêm mặt hàng</Button>
          </div>
        </div>

        <TableCustom
          columns={columns}
          data={filteredData}
          emptyMessage="Không tìm thấy mặt hàng nào"
          renderRow={(item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td><span className="badge-custom badge-info">{item.maMatHang}</span></td>
              <td style={{ fontWeight: 500 }}>{item.tenMatHang}</td>
              <td className="money">{formatMoney(item.donGia)}</td>
              <td>
                <span className={`badge-custom ${item.soLuongTon > 20 ? 'badge-success' : item.soLuongTon > 5 ? 'badge-warning' : 'badge-danger'}`}>
                  {item.soLuongTon}
                </span>
              </td>
              <td>{item.donViTinh}</td>
              <td>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="outline" onClick={() => handleEdit(item)}>✏️</Button>
                  <Button variant="danger" onClick={() => handleDelete(item)}>🗑️</Button>
                </div>
              </td>
            </tr>
          )}
        />
      </div>

      {showForm && (
        <MatHangForm
          item={editingItem}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          existingCodes={matHangs.map(m => m.maMatHang)}
          showMessage={showMessage}
        />
      )}
    </div>
  );
}

export default MatHangList;
