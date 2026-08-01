import api from './axios';

export const aiApi = {
  postChat: (chatPayload) => api.post('/ai/chat', chatPayload),
};
