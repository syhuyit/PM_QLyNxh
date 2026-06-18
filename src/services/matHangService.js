import api from './api';

const matHangService = {
  getAll: () => api.get('/matHangs'),
  getById: (id) => api.get(`/matHangs/${id}`),
  create: (data) => api.post('/matHangs', data),
  update: (id, data) => api.put(`/matHangs/${id}`, data),
  delete: (id) => api.delete(`/matHangs/${id}`),
  search: (keyword) => api.get(`/matHangs?q=${keyword}`)
};

export default matHangService;
