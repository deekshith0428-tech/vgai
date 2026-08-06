import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Wrench, ShieldAlert } from 'lucide-react';

export const DetectionOverlay = ({ imageSrc, violations = [] }) => {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-base-700 bg-base-900 shadow-glass">
      <img
        src={imageSrc}
        alt="Analyzed Construction Inspection Target"
        className="w-full max-h-[500px] object-cover"
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {violations.map((violation, idx) => {
        const box = violation.boundingBox || {
          x: 15 + (idx * 25) % 60,
          y: 20 + (idx * 20) % 50,
          width: 25,
          height: 35,
        };

        const isCritical = violation.severity === 'Critical' || violation.severity === 'High';
        const borderColor = isCritical ? 'border-danger text-danger bg-danger/10' : 'border-amber text-amber bg-amber/10';

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + idx * 0.15, duration: 0.4 }}
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
            className={`absolute border-2 rounded-lg ${borderColor} backdrop-blur-[2px] transition-all duration-300 hover:z-30 hover:scale-105 pointer-events-auto group cursor-pointer shadow-lg`}
          >
            <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-current" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-current" />
            <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-current" />
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-current" />

            <div className="absolute -top-7 left-0 flex items-center space-x-1.5 px-2 py-0.5 rounded bg-base-950/90 border border-current text-[11px] font-mono font-semibold whitespace-nowrap shadow-md">
              <AlertTriangle className="w-3 h-3" />
              <span>[{violation.category || 'Structural'}] {violation.type}</span>
              <span className="opacity-75">({violation.confidence}%)</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
