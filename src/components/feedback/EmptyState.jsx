import React from 'react';
import { PackageOpen, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const EmptyState = ({
  icon: IconComponent = PackageOpen,
  title = 'No Data Available',
  description = 'There are currently no items to display in this view.',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`p-8 md:p-12 text-center glass-card border border-white/10 rounded-3xl space-y-4 flex flex-col items-center justify-center ${className}`}>
      <div className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 text-gray-400 shadow-xl">
        <IconComponent className="w-8 h-8 text-blue-400" />
      </div>

      <div className="max-w-md space-y-1">
        <h3 className="text-base font-bold text-white tracking-tight">{title}</h3>
        <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Button size="sm" icon={Sparkles} onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
