import React from 'react';

export const Skeleton = ({ className = '', variant = 'rectangular', width, height }) => {
  const baseClasses = 'animate-pulse bg-white/10 rounded-xl';
  const variantClasses = variant === 'circular' ? 'rounded-full' : variant === 'text' ? 'h-3 rounded' : 'rounded-2xl';

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={{ width, height }}
    />
  );
};

export const SkeletonCard = ({ className = '' }) => (
  <div className={`p-5 rounded-2xl glass-card border border-white/10 space-y-4 ${className}`}>
    <div className="flex items-center justify-between">
      <Skeleton width="40%" height="16px" />
      <Skeleton variant="circular" width="32px" height="32px" />
    </div>
    <Skeleton width="60%" height="24px" />
    <Skeleton width="80%" height="12px" />
  </div>
);

export const SkeletonTable = ({ rows = 4, className = '' }) => (
  <div className={`w-full p-4 rounded-2xl glass-card border border-white/10 space-y-3 ${className}`}>
    <div className="flex items-center justify-between pb-3 border-b border-white/10">
      <Skeleton width="25%" height="16px" />
      <Skeleton width="20%" height="16px" />
      <Skeleton width="15%" height="16px" />
    </div>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center justify-between py-2">
        <Skeleton width="30%" height="14px" />
        <Skeleton width="20%" height="14px" />
        <Skeleton width="15%" height="14px" />
      </div>
    ))}
  </div>
);

export const SkeletonChart = ({ height = 220, className = '' }) => (
  <div className={`p-5 rounded-2xl glass-card border border-white/10 space-y-4 ${className}`}>
    <div className="flex items-center justify-between">
      <Skeleton width="35%" height="18px" />
      <Skeleton width="15%" height="14px" />
    </div>
    <div className="w-full flex items-end justify-between gap-2 pt-4" style={{ height }}>
      {Array.from({ length: 7 }).map((_, i) => (
        <Skeleton
          key={i}
          className="w-full"
          height={`${Math.floor(30 + Math.random() * 60)}%`}
        />
      ))}
    </div>
  </div>
);

export const SkeletonList = ({ items = 3, className = '' }) => (
  <div className={`space-y-3 ${className}`}>
    {Array.from({ length: items }).map((_, i) => (
      <div key={i} className="p-4 rounded-2xl glass-card border border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Skeleton variant="circular" width="36px" height="36px" />
          <div className="space-y-1.5 flex-1">
            <Skeleton width="40%" height="14px" />
            <Skeleton width="70%" height="10px" />
          </div>
        </div>
        <Skeleton width="60px" height="24px" />
      </div>
    ))}
  </div>
);

export const SkeletonDashboard = () => (
  <div className="space-y-6 animate-fadeIn">
    <Skeleton className="w-full h-36 rounded-3xl" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <SkeletonTable rows={4} />
        <SkeletonChart height={220} />
      </div>
      <div className="space-y-6">
        <SkeletonList items={3} />
      </div>
    </div>
  </div>
);

export const SkeletonChat = () => (
  <div className="space-y-4 p-4">
    <div className="flex items-start gap-3">
      <Skeleton variant="circular" width="32px" height="32px" />
      <Skeleton width="60%" height="60px" />
    </div>
    <div className="flex items-start gap-3 flex-row-reverse">
      <Skeleton variant="circular" width="32px" height="32px" />
      <Skeleton width="45%" height="40px" />
    </div>
    <div className="flex items-start gap-3">
      <Skeleton variant="circular" width="32px" height="32px" />
      <Skeleton width="70%" height="80px" />
    </div>
  </div>
);

export default Skeleton;
