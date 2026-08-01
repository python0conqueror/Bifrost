import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Clock, ArrowLeft } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ROUTES, getDashboardRoute } from '../../config/routes';
import { useAuth } from '../../context/AuthContext';

export const UnauthorizedPage = () => {
  const { user } = useAuth();

  const safeTarget = user ? getDashboardRoute(user.role) : ROUTES.PUBLIC.LOGIN;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center border-rose-500/30">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white">Access Restricted</h2>
        <p className="text-xs text-gray-400 mt-2 mb-6">
          You do not have the required RBAC permissions to access this campus zone or administrative tool.
        </p>
        <Link to={safeTarget}>
          <Button variant="secondary" fullWidth icon={ArrowLeft}>
            Return to Safe Zone
          </Button>
        </Link>
      </Card>
    </div>
  );
};

export const SessionExpiredPage = () => (
  <div className="min-h-[80vh] flex items-center justify-center p-4">
    <Card className="w-full max-w-md p-8 text-center border-amber-500/30">
      <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto mb-4">
        <Clock className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-black text-white">Session Expired</h2>
      <p className="text-xs text-gray-400 mt-2 mb-6">
        Your security session has timed out due to inactivity. Please sign in again.
      </p>
      <Link to={ROUTES.PUBLIC.LOGIN}>
        <Button fullWidth>Sign In Again</Button>
      </Link>
    </Card>
  </div>
);

export default UnauthorizedPage;
