import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2, Info } from 'lucide-react';

export const Alert = ({ type = 'info', title, message, actionLabel, onAction, className = '' }) => {
  const configs = {
    danger: {
      bg: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
      icon: AlertCircle,
      btn: 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 border-rose-500/40',
    },
    warning: {
      bg: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
      icon: AlertTriangle,
      btn: 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border-amber-500/40',
    },
    success: {
      bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
      icon: CheckCircle2,
      btn: 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border-emerald-500/40',
    },
    info: {
      bg: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
      icon: Info,
      btn: 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border-blue-500/40',
    },
  };

  const cfg = configs[type] || configs.info;
  const IconComponent = cfg.icon;

  return (
    <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 text-xs font-medium backdrop-blur-md ${cfg.bg} ${className}`}>
      <div className="flex items-center gap-3">
        <IconComponent className="w-4 h-4 shrink-0" />
        <div>
          {title && <h5 className="font-bold text-sm">{title}</h5>}
          <p className="opacity-90">{message}</p>
        </div>
      </div>

      {actionLabel && (
        <button
          onClick={onAction}
          className={`px-3 py-1.5 rounded-xl border font-semibold text-xs transition-colors shrink-0 ${cfg.btn}`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default Alert;
