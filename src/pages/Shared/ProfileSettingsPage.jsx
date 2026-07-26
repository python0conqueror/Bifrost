import React, { useState } from 'react';
import { User, Settings, Shield, Bell, Lock, Palette } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../components/feedback/Toast';

export const ProfileSettingsPage = () => {
  const { user, role } = useAuth();
  const { theme, roleThemes } = useTheme();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('profile');
  const [name, setName] = useState(user?.name || 'Alex Johnson');
  const [email, setEmail] = useState(user?.email || 'alex.johnson@bifrost.edu');
  const [password, setPassword] = useState('');

  const tabs = [
    { id: 'profile', label: 'Personal Info' },
    { id: 'theme', label: 'Theme & Appearance' },
    { id: 'security', label: 'Password & Security' },
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    addToast('Profile information updated successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      <Card className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-xl">
          {name.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-white">{name}</h1>
          <p className="text-xs text-gray-400">{email} • <span className="text-blue-400 font-bold uppercase">{role}</span></p>
        </div>
      </Card>

      <Tabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />

      {activeTab === 'profile' && (
        <Card space-y-4>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-blue-400" /> Account & Contact Info
          </h3>
          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs max-w-lg">
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="University Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button type="submit">Save Changes</Button>
          </form>
        </Card>
      )}

      {activeTab === 'theme' && (
        <Card space-y-4>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" /> Role Design Systems
          </h3>
          <p className="text-xs text-gray-400">Current Active System Accent Theme: <strong className="text-white capitalize">{role} Theme ({theme.accentColor})</strong></p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {Object.entries(roleThemes).map(([r, th]) => (
              <div key={r} className="p-3 rounded-2xl bg-gray-900 border border-white/10 space-y-2">
                <div className="w-full h-3 rounded-full" style={{ backgroundColor: th.cssVar }} />
                <span className="text-xs font-bold text-white capitalize block">{r} Theme</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'security' && (
        <Card space-y-4>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-rose-400" /> Security Settings
          </h3>
          <form onSubmit={(e) => { e.preventDefault(); addToast('Password changed successfully!', 'success'); }} className="space-y-4 text-xs max-w-lg">
            <Input label="Current Password" type="password" placeholder="••••••••" />
            <Input label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            <Button type="submit" variant="primary">Update Password</Button>
          </form>
        </Card>
      )}
    </div>
  );
};

export default ProfileSettingsPage;
