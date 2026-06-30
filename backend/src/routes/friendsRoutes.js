import express from 'express';
import authMiddleware from '../middleware/auth.js';
import { requestFriend, acceptRequest, rejectRequest, getFriends, getIncomingRequests } from '../controllers/friendsController.js';
import { validateUserId, validateRequestId, validate } from '../validators/friendsValidators.js';

const router = express.Router();

router.get('/', authMiddleware, getFriends);
router.get('/requests', authMiddleware, getIncomingRequests);
router.post('/request/:userId', authMiddleware, validateUserId, validate, requestFriend);
router.post('/accept/:requestId', authMiddleware, validateRequestId, validate, acceptRequest);
router.post('/reject/:requestId', authMiddleware, validateRequestId, validate, rejectRequest);

export default router;