import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const Card = ({ children, className = '', hover = false, onClick, ...props }) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-2xl p-5 border border-white/10 ${
        hover ? 'glass-card-hover cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const GlassCard = Card;

export const StatCard = ({ title, value, change, trend = 'up', icon: Icon, iconBg = 'bg-blue-500/10 text-blue-400 border-blue-500/20', subtitle, className = '' }) => {
  return (
    <Card className={`relative overflow-hidden ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${iconBg}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <h3 className="text-3xl font-extrabold text-white tracking-tight">{value}</h3>
        {change && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
              trend === 'up'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
            }`}
          >
            {change}
          </span>
        )}
      </div>

      {subtitle && <p className="text-xs text-gray-400 mt-2">{subtitle}</p>}
    </Card>
  );
};

export default Card;
