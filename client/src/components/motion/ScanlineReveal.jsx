import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';

const STATUS_MESSAGES = [
  'Initializing Civil & Structural Vision Engine...',
  'Scanning image for structural cracks (shear, flexural, hairline)...',
  'Evaluating load-bearing columns, beams, slabs, & foundations...',
  'Auditing concrete quality (spalling, honeycombing, cold joints)...',
  'Analyzing rebar exposure, corrosion, & moisture intrusion...',
  'Cross-referencing ACI / IS / Eurocode Civil Engineering standards...',
  'Synthesizing comprehensive structural inspection report...',
];

export const ScanlineReveal = ({ imagePreview, isAnalyzing }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (!isAnalyzing) return;
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-cyan/40 bg-base-900 shadow-cyan-glow">
      <img
        src={imagePreview}
        alt="Construction Structural Inspection Preview"
        className="w-full max-h-[480px] object-cover filter brightness-[0.85] contrast-[1.1]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,229,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,229,255,0.08)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {isAnalyzing && (
        <motion.div
          initial={{ top: '0%' }}
          animate={{ top: ['0%', '98%', '0%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-1 laser-scanline z-20 pointer-events-none"
        />
      )}

      <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 bg-base-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan/30 text-xs font-mono text-cyan">
        <span className="w-2 h-2 rounded-full bg-cyan animate-ping" />
        <span>STRUCTURAL VISION 1.5</span>
      </div>

      <div className="absolute top-4 right-4 z-20 font-mono text-xs text-ink-mid bg-base-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-base-700">
        CIVIL ENGINE | HIGH RES MESH
      </div>

      {isAnalyzing && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 w-[90%] max-w-lg">
          <div className="sentinel-glass px-6 py-4 rounded-xl border border-cyan/50 text-center shadow-cyan-glow">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <Cpu className="w-5 h-5 text-cyan animate-spin" />
              <span className="font-display font-semibold text-sm tracking-wide text-cyan uppercase">
                Structural AI Inspector Active
              </span>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="font-mono text-xs text-ink-high"
              >
                {STATUS_MESSAGES[messageIndex]}
              </motion.p>
            </AnimatePresence>

            <div className="w-full bg-base-700 h-1 rounded-full mt-3 overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-cyan to-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
