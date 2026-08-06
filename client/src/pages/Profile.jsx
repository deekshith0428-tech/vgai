import React, { useState } from 'react';
import { User, Mail, Lock, ShieldCheck, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { MagneticButton } from '../components/motion/MagneticButton';
import { PageTransition } from '../components/motion/PageTransition';

export const Profile = () => {
  const { user, updateUserProfile } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [profileLoading, setProfileLoading] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Name cannot be empty.');
      return;
    }
    setProfileLoading(true);
    try {
      await updateUserProfile({ name: name.trim() });
    } catch (err) {
      // Toast handles error
    } finally {
      setProfileLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await api.put('/users/change-password', {
        currentPassword,
        newPassword,
      });
      if (res.success) {
        toast.success('Password changed successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      toast.error(err.message || 'Password change failed.');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="font-display font-bold text-3xl text-ink-high tracking-tight">
            Account Profile Settings
          </h1>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Manage your Sentinel operator credentials and security preferences
          </p>
        </div>

        {/* Profile Card Summary */}
        <Card className="flex items-center space-x-6 border-cyan/30">
          <div className="w-16 h-16 rounded-2xl bg-cyan/20 border border-cyan/50 flex items-center justify-center text-cyan font-display font-bold text-2xl shadow-cyan-glow">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div>
            <h3 className="font-display font-semibold text-xl text-ink-high">{user?.name}</h3>
            <p className="font-mono text-xs text-ink-mid">{user?.email}</p>
            <div className="inline-flex items-center space-x-1.5 mt-2 px-2.5 py-0.5 rounded bg-cyan/10 border border-cyan/30 font-mono text-[10px] text-cyan uppercase">
              <ShieldCheck className="w-3 h-3" />
              <span>ROLE: {user?.role || 'USER'}</span>
            </div>
          </div>
        </Card>

        {/* Edit Profile Form */}
        <Card className="space-y-6">
          <h3 className="font-display font-semibold text-lg text-ink-high border-b border-base-700 pb-3">
            Personal Credentials
          </h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-lg">
            <Input
              label="Full Name"
              type="text"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email Address (Read-Only)"
              type="email"
              icon={Mail}
              value={user?.email || ''}
              disabled
              className="opacity-60 cursor-not-allowed"
            />
            <MagneticButton type="submit" disabled={profileLoading} variant="primary">
              {profileLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Update Profile</span>}
            </MagneticButton>
          </form>
        </Card>

        {/* Change Password Form */}
        <Card className="space-y-6">
          <h3 className="font-display font-semibold text-lg text-ink-high border-b border-base-700 pb-3">
            Security & Authentication
          </h3>
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
            <Input
              label="Current Password"
              type="password"
              icon={Lock}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
            <Input
              label="New Password (Min 8 chars, 1 number, 1 special)"
              type="password"
              icon={Lock}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Input
              label="Confirm New Password"
              type="password"
              icon={Lock}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <MagneticButton type="submit" disabled={passwordLoading} variant="secondary">
              {passwordLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Change Password</span>}
            </MagneticButton>
          </form>
        </Card>
      </div>
    </PageTransition>
  );
};
