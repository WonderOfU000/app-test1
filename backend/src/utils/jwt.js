import jwt from 'jsonwebtoken';
import config from '../config/index.js';

export function sign(payload, options = {}) {
  if (!config.jwtSecret) {
    const err = new Error('Missing JWT_SECRET');
    err.status = 500;
    throw err;
  }
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d', ...options });
}

export function verify(token) {
  if (!config.jwtSecret) throw new Error('Missing JWT_SECRET');
  return jwt.verify(token, config.jwtSecret);
}
