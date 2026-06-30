import FriendModel from '../models/friendModel.js';
import UserModel from '../models/userModel.js';

export async function requestFriend({ senderId, receiverId }) {
  if (senderId === receiverId) {
    const err = new Error('You cannot send a friend request to yourself');
    err.status = 400;
    throw err;
  }

  const receiver = await UserModel.findById(receiverId);
  if (!receiver) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  const existing = await FriendModel.findActiveRelationship(senderId, receiverId);
  if (existing) {
    if (existing.status === 'accepted') {
      const err = new Error('You are already friends with this user');
      err.status = 400;
      throw err;
    }

    const err = new Error('A pending friend request already exists');
    err.status = 400;
    throw err;
  }

  return FriendModel.createRequest({ senderId, receiverId });
}

export async function acceptRequest({ requestId, userId }) {
  const request = await FriendModel.findById(requestId);
  if (!request) {
    const err = new Error('Friend request not found');
    err.status = 404;
    throw err;
  }

  if (request.receiver_id !== userId) {
    const err = new Error('You are not authorized to accept this request');
    err.status = 403;
    throw err;
  }

  if (request.status !== 'pending') {
    const err = new Error('This friend request is no longer pending');
    err.status = 400;
    throw err;
  }

  return FriendModel.updateStatus(requestId, 'accepted');
}

export async function rejectRequest({ requestId, userId }) {
  const request = await FriendModel.findById(requestId);
  if (!request) {
    const err = new Error('Friend request not found');
    err.status = 404;
    throw err;
  }

  if (request.receiver_id !== userId) {
    const err = new Error('You are not authorized to reject this request');
    err.status = 403;
    throw err;
  }

  if (request.status !== 'pending') {
    const err = new Error('This friend request is no longer pending');
    err.status = 400;
    throw err;
  }

  return FriendModel.updateStatus(requestId, 'rejected');
}

export async function getFriends(userId) {
  return FriendModel.getFriends(userId);
}

export async function getIncomingRequests(userId) {
  return FriendModel.getIncomingRequests(userId);
}
