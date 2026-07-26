import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROLE_THEMES, ROLES } from '../theme/roleThemes';

const THEME_STORAGE_KEY = 'bifrost_active_theme_role';
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState(() => {
    return localStorage.getItem(THEME_STORAGE_KEY) || ROLES.STUDENT;
  });

  const theme = ROLE_THEMES[currentRole] || ROLE_THEMES[ROLES.STUDENT];

  const setCurrentRole = (roleKey) => {
    if (ROLE_THEMES[roleKey]) {
      setCurrentRoleState(roleKey);
      localStorage.setItem(THEME_STORAGE_KEY, roleKey);
    }
  };

  useEffect(() => {
    // Inject dynamic CSS variables for role primary accent color & glow
    document.documentElement.style.setProperty('--role-accent', theme.cssVar);
    document.documentElement.style.setProperty('--role-glow', theme.glowColor);
  }, [currentRole, theme]);

  return (
    <ThemeContext.Provider value={{ currentRole, setCurrentRole, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
