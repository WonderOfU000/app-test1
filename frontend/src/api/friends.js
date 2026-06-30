import request from './client';

export const friendsApi = {
  getFriends: (token) =>
    request('/api/friends', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getIncomingRequests: (token) =>
    request('/api/friends/requests', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  sendRequest: (userId, token) =>
    request(`/api/friends/request/${userId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }),
  acceptRequest: (requestId, token) =>
    request(`/api/friends/accept/${requestId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }),
  rejectRequest: (requestId, token) =>
    request(`/api/friends/reject/${requestId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }),
};
