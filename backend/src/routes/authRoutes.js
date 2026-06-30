import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
import { registerValidator, loginValidator } from '../validators/authValidators.js';
import { validationResult } from 'express-validator';

const router = express.Router();

const handleValidation = (req, res, next) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(422).json({ errors: errors.array() });
	}
	next();
};

router.post('/register', registerValidator, handleValidation, registerUser);
router.post('/login', loginValidator, handleValidation, loginUser);

export default router;
