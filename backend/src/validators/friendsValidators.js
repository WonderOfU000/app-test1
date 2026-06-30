import { param, validationResult } from 'express-validator';

export const validateUserId = [
  param('userId').isUUID().withMessage('User ID must be a valid UUID'),
];

export const validateRequestId = [
  param('requestId').isUUID().withMessage('Request ID must be a valid UUID'),
];

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error(errors.array()[0]?.msg || 'Validation failed');
    err.status = 422;
    return next(err);
  }

  return next();
};