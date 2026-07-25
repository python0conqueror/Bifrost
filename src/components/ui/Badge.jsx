import React from 'react';

export const Badge = ({ children, variant = 'info', size = 'md', className = '' }) => {
  const variants = {
    info: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    orange: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    neutral: 'bg-gray-800 text-gray-300 border-white/10',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border tracking-wide uppercase ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
};

export const Chip = ({ label, active = false, onClick, icon: Icon, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 text-xs font-medium rounded-xl border transition-all duration-200 inline-flex items-center gap-1.5 ${
      active
        ? 'bg-white/15 text-white border-white/30 shadow-md'
        : 'bg-gray-900/60 text-gray-400 border-white/10 hover:bg-white/5 hover:text-gray-200'
    } ${className}`}
  >
    {Icon && <Icon className="w-3.5 h-3.5" />}
    {label}
  </button>
);

export const StatusDot = ({ status = 'active', label, className = '' }) => {
  const statusColors = {
    active: 'bg-emerald-500 shadow-emerald-500/50',
    limited: 'bg-amber-500 shadow-amber-500/50',
    blocked: 'bg-rose-500 shadow-rose-500/50',
    offline: 'bg-gray-500 shadow-gray-500/50',
  };

  return (
    <div className={`inline-flex items-center gap-2 text-xs text-gray-300 ${className}`}>
      <span className={`w-2 h-2 rounded-full shadow-sm ${statusColors[status] || statusColors.active}`} />
      {label && <span className="capitalize">{label}</span>}
    </div>
  );
};

export default Badge;
