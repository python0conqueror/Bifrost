import React from 'react';
import { AlertOctagon, RotateCcw, ShieldAlert, WifiOff, Lock, Clock } from 'lucide-react';
import { Button } from '../ui/Button';

export const ErrorState = ({
  type = '500',
  title,
  description,
  onRetry,
  className = '',
}) => {
  const getErrorDetails = () => {
    switch (type) {
      case '404':
        return {
          icon: AlertOctagon,
          defaultTitle: '404 — Page or Resource Not Found',
          defaultDesc: 'The campus resource, room, or page you requested does not exist or has been moved.',
        };
      case 'network':
        return {
          icon: WifiOff,
          defaultTitle: 'Network Connection Lost',
          defaultDesc: 'Unable to connect to BIFROST IoT telemetry servers. Please check your internet connection.',
        };
      case 'permission':
        return {
          icon: Lock,
          defaultTitle: 'Access Restricted (RBAC Alert)',
          defaultDesc: 'Your user role does not have permission to access this campus zone or administrative tool.',
        };
      case 'session':
        return {
          icon: Clock,
          defaultTitle: 'Session Expired',
          defaultDesc: 'Your security token has expired. Please log in again to continue accessing BIFROST.',
        };
      default:
        return {
          icon: ShieldAlert,
          defaultTitle: '500 — Internal System Exception',
          defaultDesc: 'An unexpected error occurred while communicating with campus core services.',
        };
    }
  };

  const details = getErrorDetails();
  const IconComponent = details.icon;

  return (
    <div className={`p-8 md:p-12 text-center glass-card border border-rose-500/20 bg-rose-950/10 rounded-3xl space-y-4 flex flex-col items-center justify-center ${className}`}>
      <div className="p-4 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 shadow-xl">
        <IconComponent className="w-8 h-8" />
      </div>

      <div className="max-w-md space-y-1">
        <h3 className="text-base font-bold text-white tracking-tight">{title || details.defaultTitle}</h3>
        <p className="text-xs text-gray-300 leading-relaxed">{description || details.defaultDesc}</p>
      </div>

      {onRetry && (
        <Button size="sm" variant="danger" icon={RotateCcw} onClick={onRetry} className="mt-2">
          Retry Connection
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
