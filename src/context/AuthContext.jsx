import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS } from '../config/constants';
import { ROLES } from '../theme/roleThemes';
import { authService } from '../services/auth/authService';
import { useTheme } from './ThemeContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { setCurrentRole } = useTheme();
  const [user, setUser] = useState(() => authService.getCurrentSession());
  const [role, setRoleState] = useState(() => {
    const session = authService.getCurrentSession();
    return session ? session.role : ROLES.STUDENT;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initSession = async () => {
      try {
        const restoredUser = await authService.restoreSession();
        if (isMounted) {
          if (restoredUser) {
            setUser(restoredUser);
            setRoleState(restoredUser.role);
            setCurrentRole(restoredUser.role);
          } else {
            setUser(null);
            setRoleState(ROLES.STUDENT);
            setCurrentRole(ROLES.STUDENT);
          }
        }
      } catch (err) {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initSession();

    return () => {
      isMounted = false;
    };
  }, [setCurrentRole]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authService.login(credentials);
      setUser(data.user);
      setRoleState(data.user.role);
      setCurrentRole(data.user.role);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const data = await authService.register(userData);
      setUser(data.user);
      setRoleState(data.user.role);
      setCurrentRole(data.user.role);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setRoleState(ROLES.STUDENT);
      setCurrentRole(ROLES.STUDENT);
      setLoading(false);
    }
  };

  const updateUser = (newUserData) => {
    const updatedUser = { ...user, ...newUserData };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(updatedUser));
  };

  const switchRole = (newRole) => {
    setRoleState(newRole);
    setCurrentRole(newRole);
    localStorage.setItem(STORAGE_KEYS.USER_ROLE, newRole);
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, role, login, register, logout, switchRole, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
