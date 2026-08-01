import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';

export const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center text-gray-400 text-xs font-mono">
        Verifying BIFROST Security Credentials...
      </div>
    );
  }

  if (!user) {
    return <Navigate to={ROUTES.PUBLIC.LOGIN} replace />;
  }

  if (allowedRoles.length > 0) {
    const userRoleLower = (role || user.role || '').toLowerCase();
    const allowedLower = allowedRoles.map((r) => r.toLowerCase());

    if (!allowedLower.includes(userRoleLower)) {
      return <Navigate to={ROUTES.PUBLIC.UNAUTHORIZED} replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
