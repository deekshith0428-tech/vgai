import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const MagneticButton = ({ children, onClick, className = '', variant = 'primary', ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.25;
    const y = (clientY - (top + height / 2)) * 0.25;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center px-6 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-200 cursor-pointer overflow-hidden';
  
  const variants = {
    primary:
      'bg-cyan text-base-950 hover:bg-cyan/90 shadow-cyan-glow hover:shadow-[0_0_40px_-5px_rgba(0,229,255,0.6)] border border-cyan',
    secondary:
      'sentinel-glass text-ink-high hover:border-cyan/50 hover:text-cyan border border-base-700',
    danger:
      'bg-danger text-ink-high hover:bg-danger/90 shadow-danger-glow border border-danger',
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 250, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {/* Background Pulse Glow */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <span className="relative z-10 flex items-center space-x-2">{children}</span>
    </motion.button>
  );
};
