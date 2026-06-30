import * as lfgService from '../services/lfgService.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createLfgPost = asyncHandler(async (req, res) => {
  const post = await lfgService.createPost({ userId: req.user.id, ...req.body });
  res.status(201).json({ success: true, data: post });
});

export const getAllLfgPosts = asyncHandler(async (req, res) => {
  const posts = await lfgService.getAllPosts();
  res.status(200).json({ success: true, data: posts });
});

export const getLfgPostById = asyncHandler(async (req, res) => {
  const post = await lfgService.getPostById(req.params.id);
  if (!post) {
    const err = new Error('LFG post not found');
    err.status = 404;
    throw err;
  }

  res.status(200).json({ success: true, data: post });
});

export const deleteLfgPost = asyncHandler(async (req, res) => {
  const deleted = await lfgService.deletePost(req.params.id, req.user.id);
  if (!deleted) {
    const err = new Error('LFG post not found or unauthorized');
    err.status = 404;
    throw err;
  }

  res.status(200).json({ success: true, data: { deleted: true } });
});
