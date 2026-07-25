import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/routes';
import { ROLES } from '../theme/roleThemes';

export const GuestRoute = () => {
  const { user, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center text-gray-400 text-xs font-mono">
        Authenticating BIFROST User...
      </div>
    );
  }

  if (user) {
    switch (role) {
      case ROLES.ADMIN:
        return <Navigate to={ROUTES.ADMIN.DASHBOARD} replace />;
      case ROLES.FACULTY:
        return <Navigate to={ROUTES.FACULTY.DASHBOARD} replace />;
      case ROLES.VISITOR:
        return <Navigate to={ROUTES.VISITOR.DASHBOARD} replace />;
      default:
        return <Navigate to={ROUTES.STUDENT.DASHBOARD} replace />;
    }
  }

  return <Outlet />;
};

export default GuestRoute;
