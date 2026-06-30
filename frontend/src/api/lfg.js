import request from './client';

export const lfgApi = {
  getPosts: () => request('/api/lfg'),
  getPostById: (id) => request(`/api/lfg/${id}`),
  createPost: (payload, token) =>
    request('/api/lfg', {
      method: 'POST',
      body: payload,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
  deletePost: (id, token) =>
    request(`/api/lfg/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
};
