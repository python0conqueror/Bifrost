import React, { useState } from 'react';
import { Search, Eye, EyeOff, X } from 'lucide-react';

export const Input = ({
  label,
  required = false,
  error,
  icon: Icon,
  helperText,
  className = '',
  containerClassName = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label className="text-xs font-semibold text-gray-300 tracking-wide flex items-center gap-1">
          {label}
          {required && <span className="text-rose-400 font-bold">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && <Icon className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />}
        <input
          className={`w-full bg-gray-900/80 text-gray-100 placeholder-gray-500 border border-white/10 rounded-xl text-xs transition-all duration-200 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/30 ${
            Icon ? 'pl-10 pr-4' : 'px-3.5'
          } py-2.5 ${error ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <span className="text-[11px] text-rose-400 font-medium">{error}</span>}
      {helperText && !error && <span className="text-[11px] text-gray-400">{helperText}</span>}
    </div>
  );
};

export const SearchInput = ({ value, onChange, onClear, placeholder = 'Search campus resources, users...', className = '', ...props }) => (
  <div className="relative flex items-center w-full">
    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-gray-900/80 text-gray-100 placeholder-gray-500 border border-white/10 rounded-xl pl-10 pr-9 py-2 text-xs focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/30 ${className}`}
      {...props}
    />
    {value && (
      <button
        onClick={onClear}
        aria-label="Clear search text"
        className="absolute right-3 text-gray-400 hover:text-white p-0.5 rounded-lg focus:outline-none"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

export const PasswordInput = ({ label, required, ...props }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative flex flex-col gap-1.5">
      <Input label={label} required={required} type={show ? 'text' : 'password'} {...props} />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-3.5 bottom-2.5 text-gray-400 hover:text-white focus:outline-none"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
};

export const Textarea = ({ label, required = false, error, className = '', ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-xs font-semibold text-gray-300 tracking-wide flex items-center gap-1">
        {label}
        {required && <span className="text-rose-400 font-bold">*</span>}
      </label>
    )}
    <textarea
      className={`w-full bg-gray-900/80 text-gray-100 placeholder-gray-500 border border-white/10 rounded-xl p-3 text-xs focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/30 resize-y min-h-[90px] ${
        error ? 'border-rose-500/60' : ''
      } ${className}`}
      {...props}
    />
    {error && <span className="text-[11px] text-rose-400">{error}</span>}
  </div>
);

export default Input;
