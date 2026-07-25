import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Mail, ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, PasswordInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authService } from '../../services/auth/authService';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSubmitted(true);
      addToast('Reset link sent to your email!', 'success');
    } catch (err) {
      addToast(err.message || 'Email not found.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 relative overflow-hidden">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shadow-lg mx-auto mb-3">
            <KeyRound className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Forgot Password?</h2>
          <p className="text-xs text-gray-400 mt-1">Enter your registered email to receive a recovery link</p>
        </div>

        {submitted ? (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <p className="text-xs text-gray-300">
              We have sent password reset instructions to <strong className="text-white">{email}</strong>.
            </p>
            <Link to={ROUTES.PUBLIC.LOGIN}>
              <Button fullWidth variant="secondary" className="mt-4">
                Back to Sign In
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="University Email"
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@bifrost.edu"
              required
            />
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? 'Sending link...' : 'Send Recovery Link'}
            </Button>
            <div className="text-center pt-2">
              <Link to={ROUTES.PUBLIC.LOGIN} className="text-xs text-gray-400 hover:text-white flex items-center justify-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
};

export const ResetPasswordPage = () => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      addToast('Passwords do not match', 'error');
      return;
    }
    setLoading(true);
    try {
      await authService.resetPassword('token', password);
      addToast('Password updated successfully! Please sign in.', 'success');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-white">Reset Password</h2>
          <p className="text-xs text-gray-400 mt-1">Create a new secure password for your account</p>
        </div>
        <form onSubmit={handleReset} className="space-y-4">
          <PasswordInput label="New Password" icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <PasswordInput label="Confirm New Password" icon={Lock} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Updating...' : 'Update Password'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;
