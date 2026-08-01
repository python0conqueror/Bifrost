import api from './axios';

export const busApi = {
  getBuses: () => api.get('/bus'),
  getBusById: (id) => api.get(`/bus/${id}`),
  updateBusLocation: (id, locationData) => api.put(`/bus/${id}/location`, locationData),
};
