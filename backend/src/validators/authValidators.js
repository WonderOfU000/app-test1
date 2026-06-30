import { body, validationResult } from 'express-validator';

export const registerValidator = [
  body('username').isLength({ min: 3, max: 32 }).withMessage('Username must be 3-32 characters'),
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

export const loginValidator = [
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error(errors.array()[0]?.msg || 'Validation failed');
    err.status = 422;
    err.details = errors.array();
    return next(err);
  }

  return next();
};
