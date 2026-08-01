import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  // Placeholder authentication skeleton
  const authHeader = req.headers.authorization;
  const token = req.cookies?.token || (authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null);

  if (!token) {
    // Pass through or error out based on request requirement
    req.user = null;
    return next();
  }

  // Placeholder user payload until auth service is connected
  req.user = {
    id: 'placeholder-user-id',
    role: 'student',
  };

  next();
});
