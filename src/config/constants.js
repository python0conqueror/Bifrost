export const APP_NAME = 'BIFROST';
export const APP_TAGLINE = 'AI-Powered Smart Campus Digital Twin';

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'bifrost_auth_token',
  USER_ROLE: 'bifrost_user_role',
  USER_DATA: 'bifrost_user_data',
  THEME_MODE: 'bifrost_theme_mode',
};

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  TIMEOUT: 10000,
};

export const DEFAULT_ROLE = 'student';
