import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { MagneticButton } from '../components/motion/MagneticButton';
import { PageTransition } from '../components/motion/PageTransition';

export const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};
    if (!name || name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!email) newErrors.email = 'Valid email address is required';
    if (!password || password.length < 8) newErrors.password = 'Min 8 chars, 1 number & 1 special character required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await signup(name, email, password, role);
      navigate('/dashboard');
    } catch (err) {
      // Toast handles message
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h2 className="font-display font-bold text-2xl text-ink-high">Create Sentinel Account</h2>
          <p className="font-sans text-xs text-ink-mid mt-1">
            Register your safety inspection operator credentials.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="Sarah Miller"
            icon={User}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />

          <Input
            label="Work Email"
            type="email"
            placeholder="sarah.m@factorysafety.io"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-mono font-medium text-ink-mid uppercase tracking-wider">
              Account Role
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('user')}
                className={`py-2 px-3 rounded-xl border font-sans text-xs flex items-center justify-center space-x-2 transition-all ${
                  role === 'user'
                    ? 'border-cyan bg-cyan/10 text-cyan font-semibold'
                    : 'border-base-700 bg-base-900 text-ink-mid hover:text-ink-high'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Safety Inspector</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`py-2 px-3 rounded-xl border font-sans text-xs flex items-center justify-center space-x-2 transition-all ${
                  role === 'admin'
                    ? 'border-cyan bg-cyan/10 text-cyan font-semibold'
                    : 'border-base-700 bg-base-900 text-ink-mid hover:text-ink-high'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>EHS Administrator</span>
              </button>
            </div>
          </div>

          <div className="pt-2">
            <MagneticButton
              type="submit"
              disabled={loading}
              className="w-full py-3 text-sm"
              variant="primary"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Registering Credentials...</span>
                </>
              ) : (
                <>
                  <span>Initialize Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </MagneticButton>
          </div>
        </form>

        <div className="text-center font-sans text-xs text-ink-mid pt-2 border-t border-base-700">
          Already registered?{' '}
          <Link to="/login" className="text-cyan font-mono hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};
