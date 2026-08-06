import React from 'react';

export const Card = ({ children, className = '', hoverGlow = false, ...props }) => {
  return (
    <div
      className={`sentinel-glass rounded-2xl p-6 ${
        hoverGlow ? 'sentinel-glass-hover' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
