import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Eye,
  Zap,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  Sparkles,
  Building2,
  Wrench,
} from 'lucide-react';
import { ParticleNetworkCanvas } from '../components/motion/ParticleNetworkCanvas';
import { SpotlightCursor } from '../components/motion/SpotlightCursor';
import { MagneticButton } from '../components/motion/MagneticButton';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion/StaggerReveal';

export const Landing = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <SpotlightCursor className="relative pt-16 pb-24 border-b border-base-700/60 overflow-hidden">
        <ParticleNetworkCanvas />
        
        <div className="max-w-7xl mx-auto px-6 relative z-20 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan/10 border border-cyan/40 text-xs font-mono text-cyan shadow-cyan-glow">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>CIVIL & STRUCTURAL ENGINEERING VISION AI ENGINE</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl tracking-tight max-w-4xl mx-auto leading-tight text-ink-high">
            AI Structural Inspection &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-cyan-dim to-indigo-400">
              Construction Quality Audit
            </span>
          </h1>

          <p className="font-sans text-lg sm:text-xl text-ink-mid max-w-2xl mx-auto">
            Behave like an expert Civil Engineer, Structural Auditor, & Quality Inspector. Upload any building, bridge, beam, column, slab, or foundation photo for instant structural hazard analysis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <Link to="/signup">
              <MagneticButton variant="primary" className="text-base px-8 py-4">
                <span>Start Structural Audit</span>
                <ArrowRight className="w-5 h-5" />
              </MagneticButton>
            </Link>
            <Link to="/login">
              <MagneticButton variant="secondary" className="text-base px-8 py-4">
                <span>Terminal Live Demo</span>
              </MagneticButton>
            </Link>
          </div>

          {/* Floating Glass Mockup Card */}
          <div className="pt-12 max-w-5xl mx-auto">
            <div className="sentinel-glass rounded-3xl p-4 md:p-6 border border-cyan/40 shadow-cyan-glow transform hover:rotate-1 transition-transform duration-500">
              <div className="flex items-center justify-between border-b border-base-700 pb-4 mb-4">
                <div className="flex items-center space-x-2 font-mono text-xs text-cyan">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-ping" />
                  <span>STRUCTURAL ANALYSIS PREVIEW — RC COLUMN AXIS C-3</span>
                </div>
                <div className="px-3 py-1 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-xs">
                  RISK TIER: POOR
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="md:col-span-2 relative rounded-xl overflow-hidden bg-base-900 border border-base-700">
                  <div className="h-64 sm:h-80 bg-base-900 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,229,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,229,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />
                    <div className="border-2 border-danger rounded-lg p-3 bg-danger/10 backdrop-blur-xs text-danger font-mono text-xs">
                      [!] SEVERE SHEAR CRACK DETECTED (95%)
                    </div>
                  </div>
                </div>

                <div className="space-y-4 font-sans">
                  <div className="p-4 rounded-xl bg-base-900/80 border border-base-700">
                    <span className="block font-mono text-xs text-ink-mid">Overall Score</span>
                    <span className="font-display text-4xl font-bold text-orange-400">62 / 100</span>
                  </div>
                  <div className="p-4 rounded-xl bg-base-900/80 border border-base-700 space-y-2">
                    <span className="block font-mono text-xs text-ink-mid">Key Observations</span>
                    <p className="text-xs text-ink-high">• Column Shear Cracks (Critical)</p>
                    <p className="text-xs text-ink-high">• Concrete Spalling & Rebar Rust</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCursor>

      {/* Stats Band with AnimatedCounters */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center p-8 rounded-3xl sentinel-glass border border-base-700">
          <div>
            <div className="text-4xl sm:text-5xl font-display font-bold text-cyan">
              <AnimatedCounter value={12500} suffix="+" />
            </div>
            <p className="font-mono text-xs text-ink-mid uppercase tracking-wider mt-2">
              Structures & Buildings Audited
            </p>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-display font-bold text-success">
              <AnimatedCounter value={98.8} suffix="%" />
            </div>
            <p className="font-mono text-xs text-ink-mid uppercase tracking-wider mt-2">
              Structural Crack Detection Accuracy
            </p>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-display font-bold text-amber">
              <AnimatedCounter value={85} suffix="%" />
            </div>
            <p className="font-mono text-xs text-ink-mid uppercase tracking-wider mt-2">
              Faster Engineering Reporting
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink-high">
            Comprehensive Structural Inspection Engine
          </h2>
          <p className="font-sans text-ink-mid max-w-xl mx-auto">
            Architected specifically for Civil Engineers, Chartered Structural Auditors, & Quality Inspectors.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StaggerItem>
            <div className="sentinel-glass p-8 rounded-2xl border border-base-700 sentinel-glass-hover space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-xl text-ink-high">Structural Crack & Deformation</h3>
              <p className="font-sans text-sm text-ink-mid">
                Instant identification of beam, column, slab, and foundation cracks, shear stress, spalling, exposed rebar, and settlement.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="sentinel-glass p-8 rounded-2xl border border-base-700 sentinel-glass-hover space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-xl text-ink-high">Construction & Material Quality</h3>
              <p className="font-sans text-sm text-ink-mid">
                Audits honeycombing, cold joints, concrete compaction, plaster quality, brick bonding, efflorescence, and rebar corrosion.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="sentinel-glass p-8 rounded-2xl border border-base-700 sentinel-glass-hover space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-xl text-ink-high">5-Score Engineering Matrix</h3>
              <p className="font-sans text-sm text-ink-mid">
                Automated 0-100 scoring for Overall Condition, Structural Integrity, Material Quality, Construction Quality, & Site Safety.
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Footer */}
      <footer className="border-t border-base-700 pt-16 max-w-7xl mx-auto px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-cyan" />
            <span className="font-display font-bold text-lg text-ink-high">VisionGuard AI</span>
          </div>
          <p className="font-mono text-xs text-ink-low">
            © 2026 VisionGuard AI Systems Inc. Civil & Structural Engineering Platform.
          </p>
        </div>
      </footer>
    </div>
  );
};
