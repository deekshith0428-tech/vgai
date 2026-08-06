import React, { useState } from 'react';
import { Sun, Moon, Bell, ShieldAlert, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/motion/PageTransition';

export const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const [emailAlerts, setEmailAlerts] = useState(
    user?.notificationPreferences?.emailAlerts ?? true
  );
  const [highRiskAlerts, setHighRiskAlerts] = useState(
    user?.notificationPreferences?.highRiskAlerts ?? true
  );

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved.');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to deactivate your Sentinel account? This action cannot be undone.')) {
      logout();
      toast.success('Account deactivated.');
    }
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight">
            System Settings
          </h1>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Configure theme aesthetics, notification dispatch rules, and account safety
          </p>
        </div>

        {/* Theme Settings */}
        <Card className="space-y-4">
          <div className="flex items-center space-x-3 border-b border-base-700 pb-3">
            <Sun className="w-5 h-5 text-cyan" />
            <h3 className="font-display font-semibold text-lg text-ink-high">Appearance & Interface Theme</h3>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-sans text-sm font-semibold text-ink-high">
                Sentinel Visual Interface Mode
              </p>
              <p className="font-sans text-xs text-ink-mid">
                Switch between Night-Vision HUD Dark Theme and Enterprise Light Theme
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-base-800 border border-base-700 font-mono text-xs text-cyan hover:border-cyan transition-colors"
            >
              {theme === 'light' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light Theme Active</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark Theme (Sentinel HUD)</span>
                </>
              )}
            </button>
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-base-700 pb-3">
            <Bell className="w-5 h-5 text-cyan" />
            <h3 className="font-display font-semibold text-lg text-ink-high">Notification Rules</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-sans text-sm font-semibold text-ink-high">Email Safety Digests</p>
                <p className="font-sans text-xs text-ink-mid">Receive weekly workplace hazard summary reports</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => {
                  setEmailAlerts(e.target.checked);
                  handleSaveNotifications();
                }}
                className="w-5 h-5 accent-cyan rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between border-t border-base-700 pt-4">
              <div>
                <p className="font-sans text-sm font-semibold text-ink-high">High Risk Hazard Instant Dispatch</p>
                <p className="font-sans text-xs text-ink-mid">Immediate push alerts on High/Critical violations</p>
              </div>
              <input
                type="checkbox"
                checked={highRiskAlerts}
                onChange={(e) => {
                  setHighRiskAlerts(e.target.checked);
                  handleSaveNotifications();
                }}
                className="w-5 h-5 accent-cyan rounded cursor-pointer"
              />
            </div>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="space-y-4 border-danger/40 bg-danger/5">
          <div className="flex items-center space-x-3 border-b border-danger/30 pb-3 text-danger">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-display font-semibold text-lg">Danger Zone</h3>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-sans text-sm font-semibold text-ink-high">Deactivate Operator Account</p>
              <p className="font-sans text-xs text-ink-mid">Permanently erase profile access and historical session records</p>
            </div>
            <button
              onClick={handleDeleteAccount}
              className="px-4 py-2 rounded-xl bg-danger text-ink-high font-mono text-xs hover:bg-danger/90 transition-colors shadow-danger-glow"
            >
              Deactivate Account
            </button>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};
