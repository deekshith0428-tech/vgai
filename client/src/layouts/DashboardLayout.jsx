import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Eye,
  History,
  User,
  Settings,
  ShieldAlert,
  LogOut,
  Bell,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ActiveIndicatorPill } from '../components/motion/ActiveIndicatorPill';

export const DashboardLayout = () => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'New Inspection', path: '/inspection', icon: Eye },
    { label: 'History', path: '/history', icon: History },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  if (isAdmin) {
    navItems.push({ label: 'Admin Panel', path: '/admin', icon: ShieldAlert });
  }

  return (
    <div className="min-h-screen bg-base-950 text-ink-high flex flex-col md:flex-row selection:bg-cyan selection:text-base-950">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-base-900 border-r border-base-700/80 p-6 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Brand Header */}
          <Link to="/dashboard" className="flex items-center space-x-3 mb-8 group">
            <div className="w-9 h-9 rounded-xl bg-cyan/10 border border-cyan/40 flex items-center justify-center text-cyan shadow-cyan-glow">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-ink-high">
                VisionGuard <span className="text-cyan">AI</span>
              </span>
              <span className="block text-[9px] font-mono text-ink-mid tracking-widest uppercase">
                Sentinel Dashboard
              </span>
            </div>
          </Link>

          {/* Navigation Links with ActiveIndicatorPill sliding motion */}
          <nav className="space-y-1 relative">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center space-x-3 px-4 py-3 rounded-xl font-sans text-sm font-medium transition-colors ${
                    isActive ? 'text-cyan font-semibold' : 'text-ink-mid hover:text-ink-high'
                  }`}
                >
                  {isActive && <ActiveIndicatorPill layoutId="active-sidebar-pill" />}
                  <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'text-cyan' : 'text-ink-mid'}`} />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout Bottom */}
        <div className="pt-6 border-t border-base-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-cyan/20 border border-cyan/50 flex items-center justify-center text-cyan font-display font-bold text-sm">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="overflow-hidden">
                <span className="block font-sans text-xs font-semibold text-ink-high truncate">
                  {user?.name || 'Operator'}
                </span>
                <span className="block font-mono text-[10px] text-ink-mid uppercase">
                  {user?.role || 'User'}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              className="p-2 rounded-lg text-ink-mid hover:text-danger hover:bg-danger/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar Header */}
        <header className="h-20 bg-base-900/60 backdrop-blur-md border-b border-base-700/80 px-8 flex items-center justify-between sticky top-0 z-40">
          {/* Global Search Bar */}
          <div className="relative w-72 hidden sm:block">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 transform -translate-y-1/2 text-ink-mid" />
            <input
              type="text"
              placeholder="Search inspections, violations..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  navigate(`/history?search=${encodeURIComponent(e.target.value.trim())}`);
                }
              }}
              className="w-full bg-base-950 border border-base-700 text-ink-high placeholder-ink-low text-xs rounded-xl pl-9 pr-4 py-2 focus:border-cyan focus:outline-none"
            />
          </div>

          {/* Right Topbar Controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-base-800 border border-base-700 text-ink-mid hover:text-cyan transition-colors"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Notifications Bell with Glowing Dot */}
            <button className="relative p-2 rounded-xl bg-base-800 border border-base-700 text-ink-mid hover:text-cyan transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
            </button>

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 rounded-xl bg-base-800 border border-base-700 hover:border-cyan/40 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-cyan/20 flex items-center justify-center text-cyan font-bold text-xs">
                  {user?.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-ink-mid" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 sentinel-glass rounded-xl border border-base-700 py-2 shadow-2xl z-50">
                  <div className="px-4 py-2 border-b border-base-700">
                    <p className="text-xs font-semibold text-ink-high">{user?.name}</p>
                    <p className="text-[10px] font-mono text-ink-mid truncate">{user?.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setUserDropdownOpen(false)}
                    className="block px-4 py-2 text-xs text-ink-mid hover:text-cyan hover:bg-base-700"
                  >
                    Account Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setUserDropdownOpen(false)}
                    className="block px-4 py-2 text-xs text-ink-mid hover:text-cyan hover:bg-base-700"
                  >
                    System Settings
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-xs text-danger hover:bg-danger/10"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content View */}
        <main className="p-6 md:p-8 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
