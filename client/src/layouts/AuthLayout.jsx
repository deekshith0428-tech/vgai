import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Shield, CheckCircle2, Cpu } from 'lucide-react';
import { ParticleNetworkCanvas } from '../components/motion/ParticleNetworkCanvas';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-base-950 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl sentinel-glass rounded-3xl border border-base-700 overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl">
        {/* Left Branded HUD Panel */}
        <div className="relative p-10 bg-base-900/90 flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-base-700">
          <ParticleNetworkCanvas />
          
          <div className="relative z-10">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/40 flex items-center justify-center text-cyan shadow-cyan-glow">
                <Shield className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl text-ink-high">
                VisionGuard <span className="text-cyan">AI</span>
              </span>
            </Link>
          </div>

          <div className="relative z-10 my-12 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-xs font-mono text-cyan">
              <Cpu className="w-3.5 h-3.5 animate-pulse" />
              <span>SENTINEL CONTROL CORE 1.5</span>
            </div>

            <h2 className="font-display font-bold text-3xl text-ink-high leading-tight">
              AI-Powered Workplace Safety & Visual Intelligence
            </h2>

            <div className="space-y-3 font-sans text-sm text-ink-mid">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan shrink-0" />
                <span>Instant Google Gemini 1.5 Vision PPE hazard detection</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan shrink-0" />
                <span>Automated OSHA safety score & structured risk reports</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-cyan shrink-0" />
                <span>Real-time high-risk alerting & site analytics dashboard</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-xs font-mono text-ink-low">
            © 2026 VisionGuard AI Systems. Enterprise Security Grade.
          </div>
        </div>

        {/* Right Form Card View */}
        <div className="p-8 md:p-12 flex items-center justify-center bg-base-950/60">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};
