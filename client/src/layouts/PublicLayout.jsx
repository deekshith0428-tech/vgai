import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Shield, Eye, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/motion/MagneticButton';
import { useAuth } from '../context/AuthContext';

export const PublicLayout = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-base-950 text-ink-high flex flex-col selection:bg-cyan selection:text-base-950">
      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-50 sentinel-glass border-b border-base-700/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/40 flex items-center justify-center text-cyan shadow-cyan-glow group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-ink-high flex items-center gap-1">
                VisionGuard <span className="text-cyan font-mono text-xs px-2 py-0.5 rounded bg-cyan/10 border border-cyan/30">AI</span>
              </span>
              <span className="block text-[10px] font-mono text-ink-mid tracking-widest uppercase">
                Visual Intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 font-sans text-sm text-ink-mid">
            <a href="#features" className="hover:text-cyan transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-cyan transition-colors">Workflow</a>
            <a href="#testimonials" className="hover:text-cyan transition-colors">Testimonials</a>
          </nav>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <MagneticButton variant="primary">
                  <span>Open Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            ) : (
              <>
                <Link to="/login" className="font-mono text-xs text-ink-high hover:text-cyan transition-colors px-4 py-2">
                  Sign In
                </Link>
                <Link to="/signup">
                  <MagneticButton variant="primary">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
};
