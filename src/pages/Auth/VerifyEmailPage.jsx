import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';

export const VerifyEmailPage = () => {
  const [code, setCode] = useState('789012');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Email verified successfully!', 'success');
      navigate(ROUTES.STUDENT.DASHBOARD);
    }, 600);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shadow-lg mx-auto mb-3">
          <MailCheck className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-black text-white">Verify Your Email</h2>
        <p className="text-xs text-gray-400 mt-1 mb-6">
          We have sent a 6-digit confirmation code to your university inbox.
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <Input
            label="Verification Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="123456"
            className="text-center font-mono text-lg tracking-widest"
          />
          <Button type="submit" fullWidth disabled={loading} icon={ArrowRight} iconPosition="right">
            {loading ? 'Verifying...' : 'Verify Email & Continue'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default VerifyEmailPage;
