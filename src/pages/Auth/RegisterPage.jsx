import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, User, Mail, Lock, Shield, GraduationCap, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, PasswordInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';
import { ROLES } from '../../theme/roleThemes';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(ROLES.STUDENT);
  const [errors, setErrors] = useState({});

  const { register, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: 'bg-gray-800' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[\W_]/.test(pwd)) score += 1;

    if (score <= 2) return { score: 25, label: 'Weak', color: 'bg-rose-500' };
    if (score <= 4) return { score: 65, label: 'Medium', color: 'bg-amber-500' };
    return { score: 100, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(password);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) newErrors.email = 'University email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Please provide a valid email address';

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/[a-z]/.test(password)) {
      newErrors.password = 'Password must contain at least one lowercase letter';
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = 'Password must contain at least one number';
    } else if (!/[\W_]/.test(password)) {
      newErrors.password = 'Password must contain at least one special character';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        role: role.toUpperCase(),
      });
      addToast('Account registered successfully! Please sign in.', 'success');
      navigate(ROUTES.PUBLIC.LOGIN);
    } catch (err) {
      addToast(err.message || 'Registration failed.', 'error');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4 my-6">
      <Card className="w-full max-w-lg p-8 relative overflow-hidden">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 mx-auto mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Create BIFROST Account</h2>
          <p className="text-xs text-gray-400 mt-1">Register your Smart Campus Account</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="mb-6">
          <label className="text-xs font-semibold text-gray-300 block mb-2">Select Account Role</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: ROLES.STUDENT, label: 'Student', icon: GraduationCap },
              { id: ROLES.FACULTY, label: 'Faculty', icon: User },
              { id: ROLES.VISITOR, label: 'Visitor', icon: Shield },
            ].map((r) => {
              const Icon = r.icon;
              const isSelected = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    isSelected
                      ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-lg'
                      : 'bg-gray-900/60 text-gray-400 border-white/10 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            icon={User}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Johnson"
            error={errors.name}
          />

          <Input
            label="University Email"
            type="email"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@bifrost.edu"
            error={errors.email}
          />

          <PasswordInput
            label="Password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.password}
          />

          {password && (
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold text-gray-400">
                <span>Password Strength</span>
                <span className={strength.score >= 65 ? 'text-emerald-400' : 'text-amber-400'}>
                  {strength.label}
                </span>
              </div>
              <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden border border-white/10">
                <div className={`h-full transition-all duration-300 ${strength.color}`} style={{ width: `${strength.score}%` }} />
              </div>
            </div>
          )}

          <PasswordInput
            label="Confirm Password"
            icon={Lock}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.confirmPassword}
          />

          <Button type="submit" fullWidth disabled={loading} className="mt-4" icon={ArrowRight} iconPosition="right">
            {loading ? 'Creating Identity...' : 'Register Account'}
          </Button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-400">
          Already have an account?{' '}
          <Link to={ROUTES.PUBLIC.LOGIN} className="text-blue-400 hover:underline font-bold">
            Sign In
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;
