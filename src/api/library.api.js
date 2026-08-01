import api from './axios';

export const libraryApi = {
  getBooks: (params) => api.get('/library', { params }),
  getBookById: (id) => api.get(`/library/${id}`),
  createBook: (data) => api.post('/library', data),
  updateBook: (id, data) => api.put(`/library/${id}`, data),
  deleteBook: (id) => api.delete(`/library/${id}`),
  borrowBook: (id) => api.post(`/library/${id}/borrow`),
  returnBook: (id) => api.post(`/library/${id}/return`),
  reserveBook: (id) => api.post(`/library/${id}/reserve`),
};
