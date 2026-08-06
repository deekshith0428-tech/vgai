import React from 'react';

export const RiskPulse = ({ level = 'High', children }) => {
  const isDanger = level === 'High' || level === 'Critical';

  if (!isDanger) return <>{children}</>;

  return (
    <div className="relative inline-flex">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75" />
      <div className="relative shadow-danger-glow">{children}</div>
    </div>
  );
};
