import { body } from 'express-validator';

export const registerValidator = [
  body('username').isLength({ min: 3, max: 32 }).withMessage('Username must be 3-32 characters'),
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

export const loginValidator = [
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').notEmpty().withMessage('Password is required'),
];
