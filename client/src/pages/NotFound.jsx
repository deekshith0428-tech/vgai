import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { MagneticButton } from '../components/motion/MagneticButton';
import { PageTransition } from '../components/motion/PageTransition';

export const NotFound = () => {
  return (
    <PageTransition>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/40 flex items-center justify-center text-danger shadow-danger-glow animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <h1 className="font-display font-bold text-6xl text-ink-high tracking-tight">404</h1>
        <p className="font-mono text-sm text-cyan uppercase tracking-widest">
          TERMINAL SIGNAL LOST — PAGE NOT FOUND
        </p>
        <p className="font-sans text-xs text-ink-mid max-w-sm">
          The safety control route you are trying to access does not exist or has been relocated.
        </p>

        <Link to="/dashboard">
          <MagneticButton variant="primary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Control Center</span>
          </MagneticButton>
        </Link>
      </div>
    </PageTransition>
  );
};
