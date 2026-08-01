import { Router } from 'express';
import {
  registerController,
  loginController,
  logoutController,
  refreshTokenController,
  forgotPasswordController,
  resetPasswordController,
  verifyEmailController,
  getMeController,
} from '../controllers/auth.controller.js';
import {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  verifyEmailValidation,
} from '../validators/auth.validator.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

// In-Memory Rate Limiting for Login Endpoint (5 attempts per minute per IP)
const loginAttemptsMap = new Map();

const rateLimitLogin = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxAttempts = 5;

  const record = loginAttemptsMap.get(ip) || { count: 0, resetTime: now + windowMs };

  if (now > record.resetTime) {
    record.count = 1;
    record.resetTime = now + windowMs;
  } else {
    record.count += 1;
  }

  loginAttemptsMap.set(ip, record);

  if (record.count > maxAttempts) {
    return res.status(429).json({
      statusCode: 429,
      success: false,
      message: 'Too many failed login attempts. Please wait 1 minute before trying again.',
    });
  }

  next();
};

// Authentication Endpoints
router.post('/register', registerValidation, registerController);
router.post('/login', rateLimitLogin, loginValidation, loginController);
router.post('/logout', logoutController);
router.post('/refresh', refreshTokenController);
router.post('/forgot-password', forgotPasswordValidation, forgotPasswordController);
router.post('/reset-password', resetPasswordValidation, resetPasswordController);
router.post('/verify-email', verifyEmailValidation, verifyEmailController);
router.get('/me', authenticate, getMeController);

export default router;
