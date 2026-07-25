import React from 'react';
import { ChevronLeft, ChevronRight, Inbox, Loader2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ProgressBar = ({ value = 0, max = 100, label, subtext, color, className = '' }) => {
  const { theme } = useTheme();
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {(label || subtext) && (
        <div className="flex justify-between text-xs font-semibold text-gray-300">
          <span>{label}</span>
          <span className="text-gray-400 font-mono">{subtext || `${Math.round(percentage)}%`}</span>
        </div>
      )}
      <div className="w-full h-2 rounded-full bg-gray-900 border border-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            color || theme.accentClass.replace('text-', 'bg-')
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export const Pagination = ({ currentPage = 1, totalPages = 5, onPageChange }) => (
  <div className="flex items-center justify-between py-3 px-4 border-t border-white/10 text-xs text-gray-400">
    <span>Page {currentPage} of {totalPages}</span>
    <div className="flex items-center gap-1">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

export const EmptyState = ({ title = 'No Data Found', description = 'There are no records to display at this moment.', actionLabel, onAction, icon: Icon = Inbox }) => (
  <div className="flex flex-col items-center justify-center p-10 text-center glass-card rounded-2xl border border-white/10 my-4">
    <div className="w-12 h-12 rounded-2xl bg-gray-800/80 border border-white/10 flex items-center justify-center text-gray-400 mb-3">
      <Icon className="w-6 h-6" />
    </div>
    <h4 className="text-base font-bold text-gray-200">{title}</h4>
    <p className="text-xs text-gray-400 max-w-sm mt-1 mb-4">{description}</p>
    {actionLabel && (
      <button onClick={onAction} className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors">
        {actionLabel}
      </button>
    )}
  </div>
);

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return <Loader2 className={`animate-spin text-blue-400 ${sizes[size]} ${className}`} />;
};

export const LoadingSkeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-white/5 rounded-xl ${className}`} />
);

export const Timeline = ({ events = [] }) => (
  <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
    {events.map((evt, idx) => (
      <div key={idx} className="relative">
        <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-blue-500 border-2 border-[#0B0F19]" />
        <h5 className="text-xs font-bold text-gray-200">{evt.title}</h5>
        <span className="text-[10px] text-gray-400">{evt.time}</span>
        <p className="text-xs text-gray-300 mt-1">{evt.description}</p>
      </div>
    ))}
  </div>
);

export default ProgressBar;
