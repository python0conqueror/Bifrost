import { STORAGE_KEYS } from '../../config/constants';
import { ROLES } from '../../theme/roleThemes';

// Mock Account Database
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
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const { email, password } = credentials;
    const account = MOCK_ACCOUNTS[email.toLowerCase()];

    if (!account || account.password !== password) {
      throw new Error('Invalid email address or password.');
    }

    const token = `bifrost_mock_jwt_${account.role}_${Date.now()}`;
    
    // Save session metadata
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER_ROLE, account.role);
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(account));

    return {
      user: account,
      token,
    };
  },

  async register(userData) {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (MOCK_ACCOUNTS[userData.email.toLowerCase()]) {
      throw new Error('An account with this email address already exists.');
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role || ROLES.STUDENT,
      department: userData.department || 'General Campus',
      avatar: null,
    };

    MOCK_ACCOUNTS[newUser.email.toLowerCase()] = newUser;

    const token = `bifrost_mock_jwt_${newUser.role}_${Date.now()}`;
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER_ROLE, newUser.role);
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(newUser));

    return { user: newUser, token };
  },

  async forgotPassword(email) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (!MOCK_ACCOUNTS[email.toLowerCase()]) {
      throw new Error('No registered account found with this email address.');
    }
    return { success: true, message: 'Password reset link sent to your university inbox.' };
  },

  async resetPassword(token, newPassword) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { success: true, message: 'Your password has been updated successfully.' };
  },

  async verifyEmail(code) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, message: 'Your email address has been verified.' };
  },

  getCurrentSession() {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const rawUserData = localStorage.getItem(STORAGE_KEYS.USER_DATA);

    if (!token || !rawUserData) {
      return null;
    }

    try {
      return JSON.parse(rawUserData);
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },
};
