import api from './axios';

export const visitorPassApi = {
  getVisitorPasses: (params) => api.get('/visitor-pass', { params }),
  getVisitorPassById: (id) => api.get(`/visitor-pass/${id}`),
  createVisitorPass: (data) => api.post('/visitor-pass', data),
  updateVisitorPass: (id, data) => api.put(`/visitor-pass/${id}`, data),
  deleteVisitorPass: (id) => api.delete(`/visitor-pass/${id}`),
};
