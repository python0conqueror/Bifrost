import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDashboardRoute } from '../config/routes';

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
    return <Navigate to={getDashboardRoute(role)} replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
