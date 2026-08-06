import React from 'react';
import { motion } from 'framer-motion';

export const ActiveIndicatorPill = ({ layoutId = 'active-nav-pill' }) => {
  return (
    <motion.div
      layoutId={layoutId}
      className="absolute inset-0 bg-cyan/10 border-l-2 border-cyan rounded-lg shadow-[0_0_15px_rgba(0,229,255,0.25)] pointer-events-none"
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
    />
  );
};
