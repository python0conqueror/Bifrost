import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Lock, Mail, Shield, GraduationCap, User } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, PasswordInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Controls';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';
import { ROLES } from '../../theme/roleThemes';

export const LoginPage = () => {
  const [email, setEmail] = useState('student@bifrost.edu');
  const [password, setPassword] = useState('Password123!');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const { login, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const demoAccounts = [
    { label: 'Student', email: 'student@bifrost.edu', icon: GraduationCap, color: 'border-blue-500/30 text-blue-400 bg-blue-500/10' },
    { label: 'Faculty', email: 'faculty@bifrost.edu', icon: User, color: 'border-purple-500/30 text-purple-400 bg-purple-500/10' },
    { label: 'Visitor', email: 'visitor@bifrost.edu', icon: User, color: 'border-orange-500/30 text-orange-400 bg-orange-500/10' },
    { label: 'Admin', email: 'admin@bifrost.edu', icon: Shield, color: 'border-purple-500/30 text-purple-400 bg-purple-500/10' },
  ];

  const handleSelectDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Password123!');
    setErrors({});
  };

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await login({ email, password, rememberMe });
      addToast(`Welcome back, ${res.user.name}!`, 'success');

      switch (res.user.role) {
        case ROLES.ADMIN:
          navigate(ROUTES.ADMIN.DASHBOARD);
          break;
        case ROLES.FACULTY:
          navigate(ROUTES.FACULTY.DASHBOARD);
          break;
        case ROLES.VISITOR:
          navigate(ROUTES.VISITOR.DASHBOARD);
          break;
        default:
          navigate(ROUTES.STUDENT.DASHBOARD);
      }
    } catch (err) {
      addToast(err.message || 'Login failed. Please check your credentials.', 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 relative overflow-hidden">
        {/* Glow backdrop effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 mx-auto mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Sign in to BIFROST</h2>
          <p className="text-xs text-gray-400 mt-1">Smart Campus OS Digital Twin Portal</p>
        </div>

        {/* Demo Credentials Switcher Pills */}
        <div className="mb-6">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 text-center">
            Quick Demo Auto-Fill
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc) => {
              const Icon = acc.icon;
              return (
                <button
                  key={acc.label}
                  type="button"
                  onClick={() => handleSelectDemo(acc.email)}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all hover:scale-[1.02] ${acc.color}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{acc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="University Email"
            type="email"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="username@bifrost.edu"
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

          <div className="flex items-center justify-between pt-1">
            <Checkbox checked={rememberMe} onChange={setRememberMe} label="Remember me" />
            <Link to={ROUTES.PUBLIC.FORGOT_PASSWORD} className="text-xs text-blue-400 hover:underline font-medium">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" fullWidth disabled={loading} className="mt-2" icon={ArrowRight} iconPosition="right">
            {loading ? 'Authenticating...' : 'Sign In to Campus'}
          </Button>
        </form>

        {/* Footer Link */}
        <div className="mt-6 text-center text-xs text-gray-400">
          New to BIFROST?{' '}
          <Link to={ROUTES.PUBLIC.REGISTER} className="text-blue-400 hover:underline font-bold">
            Create an Account
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;
