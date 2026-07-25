import React from 'react';
import { useAuth } from '../context/AuthContext';

export const RoleGuard = ({ allowedRoles = [], children, fallback = null }) => {
  const { role } = useAuth();
  if (allowedRoles.includes(role)) {
    return <>{children}</>;
  }
  return fallback;
};

export default RoleGuard;
