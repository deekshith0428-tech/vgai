import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const RadialSafetyGauge = ({ score = 0, size = 180, strokeWidth = 14, label = "Safety Score" }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Dynamic Color Interpolation
  let colorClass = '#00D68F'; // Success green
  let glowClass = 'rgba(0, 214, 143, 0.4)';
  if (score < 50) {
    colorClass = '#FF3B5C'; // Danger red
    glowClass = 'rgba(255, 59, 92, 0.4)';
  } else if (score < 80) {
    colorClass = '#FFB020'; // Amber yellow
    glowClass = 'rgba(255, 176, 32, 0.4)';
  }

  return (
    <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#1A2032"
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Animated Score Bar Circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colorClass}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0px 0px 8px ${glowClass})`,
          }}
        />
      </svg>

      {/* Score Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="font-display font-bold tracking-tight text-ink-high"
          style={{ fontSize: size * 0.24 }}
        >
          {score}
        </motion.span>
        <span className="font-mono text-[10px] tracking-wider uppercase text-ink-mid">
          {label}
        </span>
      </div>
    </div>
  );
};
