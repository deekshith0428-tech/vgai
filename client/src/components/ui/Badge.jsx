import React from 'react';

export const Badge = ({ children, variant = 'info', className = '' }) => {
  const variants = {
    Excellent: 'bg-success/15 text-success border-success/30 shadow-[0_0_12px_rgba(0,214,143,0.2)]',
    Good: 'bg-cyan/15 text-cyan border-cyan/30 shadow-cyan-glow',
    Moderate: 'bg-amber/15 text-amber border-amber/30 shadow-[0_0_12px_rgba(255,176,32,0.2)]',
    Poor: 'bg-orange-500/15 text-orange-400 border-orange-500/30 shadow-[0_0_12px_rgba(249,115,22,0.2)]',
    Critical: 'bg-danger/25 text-danger border-danger shadow-danger-glow font-bold animate-pulse',
    // Fallbacks
    Low: 'bg-success/15 text-success border-success/30',
    Medium: 'bg-amber/15 text-amber border-amber/30',
    High: 'bg-danger/25 text-danger border-danger animate-pulse',
    info: 'bg-cyan/15 text-cyan border-cyan/30 shadow-cyan-glow',
    muted: 'bg-base-700 text-ink-mid border-base-600',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[11px] font-medium tracking-wide uppercase ${
        variants[variant] || variants.info
      } ${className}`}
    >
      {children}
    </span>
  );
};
