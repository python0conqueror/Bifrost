import React from 'react';
import { Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const Checkbox = ({ checked, onChange, label, className = '' }) => {
  const { theme } = useTheme();
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-gray-200 ${className}`}>
      <div
        onClick={() => onChange(!checked)}
        className={`w-5 h-5 rounded-lg border transition-all flex items-center justify-center ${
          checked
            ? `${theme.accentClass.replace('text-', 'bg-')} border-white/20 text-white shadow-md`
            : 'bg-gray-900 border-white/20 hover:border-white/40'
        }`}
      >
        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </div>
      {label && <span>{label}</span>}
    </label>
  );
};

export const Radio = ({ checked, onChange, label, name, value, className = '' }) => {
  const { theme } = useTheme();
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-gray-200 ${className}`}>
      <div
        onClick={() => onChange(value)}
        className={`w-5 h-5 rounded-full border transition-all flex items-center justify-center ${
          checked ? `border-2 ${theme.borderClass} bg-gray-900` : 'bg-gray-900 border-white/20 hover:border-white/40'
        }`}
      >
        {checked && <div className={`w-2.5 h-2.5 rounded-full ${theme.accentClass.replace('text-', 'bg-')}`} />}
      </div>
      {label && <span>{label}</span>}
    </label>
  );
};

export const ToggleSwitch = ({ checked, onChange, label, className = '' }) => {
  const { theme } = useTheme();
  return (
    <label className={`inline-flex items-center gap-3 cursor-pointer select-none text-sm text-gray-200 ${className}`}>
      <div
        onClick={() => onChange(!checked)}
        className={`w-11 h-6 rounded-full transition-colors relative border border-white/10 ${
          checked ? theme.accentClass.replace('text-', 'bg-') : 'bg-gray-800'
        }`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </div>
      {label && <span>{label}</span>}
    </label>
  );
};

export default Checkbox;
