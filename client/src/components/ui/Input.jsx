import React, { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, icon: Icon, className = '', ...props }, ref) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-xs font-mono font-medium text-ink-mid uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-mid">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          ref={ref}
          className={`w-full bg-base-900/90 text-ink-high placeholder-ink-low text-sm rounded-xl border border-base-700 focus:border-cyan focus:ring-1 focus:ring-cyan focus:outline-none transition-all duration-200 ${
            Icon ? 'pl-10' : 'px-4'
          } py-2.5 ${error ? 'border-danger focus:border-danger focus:ring-danger' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-danger font-sans mt-1">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
