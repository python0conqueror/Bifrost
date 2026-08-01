import { authApi } from '../../api/auth.api';
import { setAccessToken } from '../../api/axios';
import { STORAGE_KEYS } from '../../config/constants';
import { ROLES } from '../../theme/roleThemes';

export const MOCK_ACCOUNTS = {
  'student@bifrost.edu': {
    id: 'u-101',
    name: 'Alex Johnson',
    email: 'student@bifrost.edu',
    password: 'Password123!',
    role: ROLES.STUDENT,
    department: 'Computer Science & Engineering',
    avatar: null,
  },
  'faculty@bifrost.edu': {
    id: 'u-201',
    name: 'Dr. Sarah Connor',
    email: 'faculty@bifrost.edu',
    password: 'Password123!',
    role: ROLES.FACULTY,
    department: 'School of Artificial Intelligence',
    avatar: null,
  },
  'visitor@bifrost.edu': {
    id: 'u-301',
    name: 'Marcus Wright',
    email: 'visitor@bifrost.edu',
    password: 'Password123!',
    role: ROLES.VISITOR,
    department: 'Guest Delegate',
    avatar: null,
  },
  'admin@bifrost.edu': {
    id: 'u-401',
    name: 'System Administrator',
    email: 'admin@bifrost.edu',
    password: 'Password123!',
    role: ROLES.ADMIN,
    department: 'IT Command Center',
    avatar: null,
  },
};

export const authService = {
  async login(credentials) {
    try {
      const response = await authApi.login(credentials);
      const { user, accessToken } = response.data.data;
      setAccessToken(accessToken);
      localStorage.setItem(STORAGE_KEYS.USER_ROLE, user.role);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      return { user, token: accessToken };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
        const account = MOCK_ACCOUNTS[credentials.email.toLowerCase()];
        if (account && account.password === credentials.password) {
          const token = `bifrost_mock_jwt_${account.role}_${Date.now()}`;
          localStorage.setItem(STORAGE_KEYS.USER_ROLE, account.role);
          localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(account));
          return { user: account, token };
        }
      }
      throw new Error(errorMessage || 'Login failed.');
    }
  },

  async register(userData) {
    try {
      const payload = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: userData.role ? userData.role.toUpperCase() : 'STUDENT',
      };
      const response = await authApi.register(payload);
      const { user, accessToken } = response.data.data;
      setAccessToken(accessToken);
      localStorage.setItem(STORAGE_KEYS.USER_ROLE, user.role);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      return { user, token: accessToken };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage || 'Registration failed.');
    }
  },

  async restoreSession() {
    try {
      // 1. Refresh token flow to restore in-memory access token from HTTP-only cookie
      const refreshResponse = await authApi.refreshToken();
      const accessToken = refreshResponse.data?.data?.accessToken;

      if (accessToken) {
        setAccessToken(accessToken);
        // 2. Fetch authenticated user profile using active access token
        const meResponse = await authApi.getMe();
        const user = meResponse.data?.data?.user;
        if (user) {
          localStorage.setItem(STORAGE_KEYS.USER_ROLE, user.role);
          localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
          return user;
        }
      }
    } catch (err) {
      // Unauthenticated or guest session
    }

    setAccessToken(null);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    return null;
  },

  async getMe() {
    try {
      const response = await authApi.getMe();
      const user = response.data.data.user;
      localStorage.setItem(STORAGE_KEYS.USER_ROLE, user.role);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      return user;
    } catch (err) {
      return null;
    }
  },

  async forgotPassword(email) {
    try {
      const response = await authApi.forgotPassword(email);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage || 'Forgot password request failed.');
    }
  },

  async resetPassword(token, newPassword) {
    try {
      const response = await authApi.resetPassword({ token, newPassword });
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage || 'Password reset failed.');
    }
  },

  async verifyEmail(code) {
    try {
      const response = await authApi.verifyEmail(code);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage || 'Email verification failed.');
    }
  },

  getCurrentSession() {
    const rawUserData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!rawUserData) return null;
    try {
      return JSON.parse(rawUserData);
    } catch {
      return null;
    }
  },

  async logout() {
    try {
      await authApi.logout();
    } catch {
      // Ignore network errors on logout
    } finally {
      setAccessToken(null);
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    }
  },
};
