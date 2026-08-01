import { ENV } from './env.js';

export const JWT_CONFIG = {
  secret: ENV.JWT_SECRET,
  expiresIn: ENV.JWT_EXPIRES_IN,
  cookieExpiresIn: parseInt(ENV.JWT_COOKIE_EXPIRES_IN, 10),
};
