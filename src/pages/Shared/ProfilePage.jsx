import React, { useState } from 'react';
import { User, Mail, Shield, GraduationCap, Check, Sparkles, CreditCard } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';

export const ProfilePage = () => {
  const { user, role, updateUser } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(user?.name || 'Alex Johnson');
  const [email, setEmail] = useState(user?.email || 'alex.johnson@bifrost.edu');
  const [phone, setPhone] = useState(user?.phone || '+91 98765-43210');

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({ name, email, phone });
    addToast('Profile updated! Changes saved to AuthContext.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header Profile Identity Card */}
      <Card className="flex flex-col sm:flex-row items-center gap-6 p-6 border-blue-500/30">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white font-black text-2xl flex items-center justify-center shadow-xl shadow-blue-500/20 border border-white/20">
          {name.charAt(0)}
        </div>

        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-extrabold text-white">{name}</h1>
            <Badge variant="blue">{role.toUpperCase()}</Badge>
          </div>
          <p className="text-xs text-gray-400">{email} • University Digital Identity</p>
          <p className="text-xs text-blue-400 font-mono">BIFROST ID: BIF-{user?.id || '991042'}</p>
        </div>
      </Card>

      {/* Edit Profile Form */}
      <Card space-y-4 className="max-w-2xl">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <User className="w-4 h-4 text-blue-400" /> Edit Personal Information
        </h3>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <Input
            label="Full Name"
            icon={User}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="University Email"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <Button type="submit" icon={Check}>
            Save Profile Changes
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ProfilePage;
