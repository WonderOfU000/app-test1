import express from 'express';
import { createLfgPost, getAllLfgPosts, getLfgPostById, deleteLfgPost } from '../controllers/lfgController.js';
import authMiddleware from '../middleware/auth.js';
import { createLfgPostValidator, validate } from '../validators/lfgValidators.js';

const router = express.Router();

router.get('/', getAllLfgPosts);
router.get('/:id', getLfgPostById);
router.post('/', authMiddleware, createLfgPostValidator, validate, createLfgPost);
router.delete('/:id', authMiddleware, deleteLfgPost);

export default router;
