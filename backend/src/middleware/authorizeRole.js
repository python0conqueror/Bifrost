import { ApiError } from '../utils/ApiError.js';

export const authorizeRole = (...allowedRoles) => {
  const normalizedAllowed = allowedRoles.map((r) => r.toUpperCase());

  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new ApiError(401, 'Unauthorized access: User role missing'));
    }

    const userRole = req.user.role.toUpperCase();

    if (!normalizedAllowed.includes(userRole)) {
      return next(
        new ApiError(403, `Forbidden: Persona role '${req.user.role}' is not authorized to access this endpoint.`)
      );
    }

    next();
  };
};
