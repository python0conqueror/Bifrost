import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Lock, Mail, Shield, GraduationCap, User, Compass } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, PasswordInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Controls';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES, getDashboardRoute } from '../../config/routes';
import { ROLES } from '../../theme/roleThemes';

export const LoginPage = () => {
  const [email, setEmail] = useState('student@bifrost.edu');
  const [password, setPassword] = useState('Password123!');
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedRole, setSelectedRole] = useState(ROLES.STUDENT);
  const [errors, setErrors] = useState({});

  const { login, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const demoAccounts = [
    { role: ROLES.STUDENT, label: 'Student', email: 'student@bifrost.edu', icon: GraduationCap, color: 'border-blue-500/40 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20', btnBg: 'bg-blue-600 hover:bg-blue-500 shadow-blue-500/20' },
    { role: ROLES.FACULTY, label: 'Faculty', email: 'faculty@bifrost.edu', icon: User, color: 'border-purple-500/40 text-purple-400 bg-purple-500/10 hover:bg-purple-500/20', btnBg: 'bg-purple-600 hover:bg-purple-500 shadow-purple-500/20' },
    { role: ROLES.VISITOR, label: 'Visitor', email: 'visitor@bifrost.edu', icon: Compass, color: 'border-orange-500/40 text-orange-400 bg-orange-500/10 hover:bg-orange-500/20', btnBg: 'bg-orange-600 hover:bg-orange-500 shadow-orange-500/20' },
    { role: ROLES.ADMIN, label: 'Admin', email: 'admin@bifrost.edu', icon: Shield, color: 'border-red-500/40 text-red-400 bg-red-500/10 hover:bg-red-500/20', btnBg: 'bg-red-600 hover:bg-red-500 shadow-red-500/20' },
  ];

  const currentAcc = demoAccounts.find((a) => a.role === selectedRole) || demoAccounts[0];

  const handleSelectDemo = (acc) => {
    setSelectedRole(acc.role);
    setEmail(acc.email);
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
      navigate(getDashboardRoute(res.user.role));
    } catch (err) {
      addToast(err.message || 'Login failed. Please check your credentials.', 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 relative overflow-hidden transition-all duration-300">
        {/* Dynamic Role Accent Ambient Glow */}
        <div
          className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-colors duration-500"
          style={{
            backgroundColor:
              selectedRole === ROLES.ADMIN
                ? 'rgba(239, 68, 68, 0.25)'
                : selectedRole === ROLES.FACULTY
                ? 'rgba(168, 85, 247, 0.25)'
                : selectedRole === ROLES.VISITOR
                ? 'rgba(249, 115, 22, 0.25)'
                : 'rgba(59, 130, 246, 0.25)',
          }}
        />

        {/* Header Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black border border-white/20 flex items-center justify-center shadow-xl mx-auto mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Sign in to BIFROST</h2>
          <p className="text-xs text-gray-400 mt-1">Smart Campus Digital Twin Operating System</p>
        </div>

        {/* Demo Account Pills */}
        <div className="mb-6">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 text-center">
            Select Role Demo Persona
          </p>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc) => {
              const Icon = acc.icon;
              const isSelected = selectedRole === acc.role;
              return (
                <button
                  key={acc.label}
                  type="button"
                  onClick={() => handleSelectDemo(acc)}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                    isSelected ? `${acc.color} ring-2 ring-white/20 scale-[1.03] shadow-lg` : 'border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{acc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form */}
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

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            icon={ArrowRight}
            iconPosition="right"
            className={`mt-2 text-white font-bold transition-all shadow-lg ${currentAcc.btnBg}`}
          >
            {loading ? 'Authenticating...' : `Sign In as ${currentAcc.label}`}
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
