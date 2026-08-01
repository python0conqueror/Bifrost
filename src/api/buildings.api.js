import api from './axios';

export const buildingsApi = {
  getBuildings: () => api.get('/buildings'),
  getBuildingById: (id) => api.get(`/buildings/${id}`),
  createBuilding: (data) => api.post('/buildings', data),
  updateBuilding: (id, data) => api.put(`/buildings/${id}`, data),
  deleteBuilding: (id) => api.delete(`/buildings/${id}`),
};
