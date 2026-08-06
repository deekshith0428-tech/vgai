import React from 'react';

export const SkeletonShimmer = ({ className = '', height = 'h-6', width = 'w-full', rounded = 'rounded-xl' }) => {
  return (
    <div
      className={`relative overflow-hidden bg-base-800/80 ${height} ${width} ${rounded} shimmer-gradient ${className}`}
    />
  );
};

export const DashboardCardSkeleton = () => {
  return (
    <div className="sentinel-glass p-6 rounded-2xl border border-base-700 space-y-4">
      <div className="flex items-center justify-between">
        <SkeletonShimmer height="h-4" width="w-28" />
        <SkeletonShimmer height="h-8" width="w-8" rounded="rounded-full" />
      </div>
      <SkeletonShimmer height="h-10" width="w-36" />
      <div className="flex items-center space-x-3">
        <SkeletonShimmer height="h-3" width="w-16" />
        <SkeletonShimmer height="h-8" width="w-24" />
      </div>
    </div>
  );
};
