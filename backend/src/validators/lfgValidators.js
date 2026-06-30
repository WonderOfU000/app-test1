import { body, validationResult } from 'express-validator';

export const createLfgPostValidator = [
  body('game').trim().isLength({ min: 1, max: 80 }).withMessage('Game is required'),
  body('platform').trim().isLength({ min: 1, max: 50 }).withMessage('Platform is required'),
  body('rank').trim().isLength({ min: 1, max: 50 }).withMessage('Rank is required'),
  body('region').trim().isLength({ min: 1, max: 50 }).withMessage('Region is required'),
  body('players_needed').isInt({ min: 1, max: 10 }).withMessage('Players needed must be a number between 1 and 10'),
  body('description').trim().isLength({ min: 1, max: 300 }).withMessage('Description is required'),
  body('play_time').trim().isLength({ min: 1, max: 80 }).withMessage('Play time is required'),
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
