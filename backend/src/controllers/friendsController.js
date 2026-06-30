import asyncHandler from '../utils/asyncHandler.js';
import * as friendsService from '../services/friendsService.js';

export const requestFriend = asyncHandler(async (req, res) => {
  const result = await friendsService.requestFriend({ senderId: req.user.id, receiverId: req.params.userId });
  res.status(201).json({ success: true, data: result });
});

export const acceptRequest = asyncHandler(async (req, res) => {
  const result = await friendsService.acceptRequest({ requestId: req.params.requestId, userId: req.user.id });
  res.status(200).json({ success: true, data: result });
});

export const rejectRequest = asyncHandler(async (req, res) => {
  const result = await friendsService.rejectRequest({ requestId: req.params.requestId, userId: req.user.id });
  res.status(200).json({ success: true, data: result });
});

export const getFriends = asyncHandler(async (req, res) => {
  const result = await friendsService.getFriends(req.user.id);
  res.status(200).json({ success: true, data: result });
});

export const getIncomingRequests = asyncHandler(async (req, res) => {
  const result = await friendsService.getIncomingRequests(req.user.id);
  res.status(200).json({ success: true, data: result });
});