import { ApiError } from '../utils/ApiError.js';

export const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized access: User not authenticated'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, `Forbidden: ${req.user.role} is not authorized for this resource`));
    }

    next();
  };
};
