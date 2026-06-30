import { verify } from '../utils/jwt.js';

export default function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const err = new Error('Authentication required');
    err.status = 401;
    return next(err);
  }

  const token = authHeader.split(' ')[1];

  try {
    req.user = verify(token);
    return next();
  } catch (error) {
    const err = new Error('Invalid or expired token');
    err.status = 401;
    return next(err);
  }
}
