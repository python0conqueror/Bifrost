import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  className = '',
  onClick,
  ...props
}) => {
  const { theme } = useTheme();

  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0F19] disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5',
    icon: 'p-2 text-sm',
  };

  const variants = {
    primary: `${theme.accentClass.replace('text-', 'bg-')} text-white hover:opacity-90 shadow-lg shadow-black/40 border border-white/10 active:scale-[0.98]`,
    secondary: 'bg-gray-800/80 text-gray-200 hover:bg-gray-700/80 border border-white/10 active:scale-[0.98]',
    ghost: 'bg-transparent text-gray-300 hover:bg-white/5 hover:text-white',
    danger: 'bg-red-600/80 text-white hover:bg-red-500 border border-red-500/30 shadow-lg shadow-red-900/20 active:scale-[0.98]',
    outline: `bg-transparent border border-white/20 text-gray-200 hover:${theme.bgClass} hover:border-white/40`,
  };

  return (
    <button
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  );
};

export const IconButton = ({ icon: Icon, label, variant = 'ghost', size = 'md', className = '', ...props }) => (
  <Button variant={variant} size="icon" aria-label={label} className={`rounded-xl ${className}`} {...props}>
    <Icon className="w-4 h-4" />
  </Button>
);

export default Button;
