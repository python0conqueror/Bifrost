import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROLE_THEMES, ROLES } from '../theme/roleThemes';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(ROLES.STUDENT);
  const theme = ROLE_THEMES[currentRole] || ROLE_THEMES[ROLES.STUDENT];

  useEffect(() => {
    // Inject dynamic CSS variable for role primary accent color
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
