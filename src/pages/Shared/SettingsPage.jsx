import React, { useState } from 'react';
import { Settings, Palette, Lock, Bell, Check, Shield } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, PasswordInput } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { Checkbox } from '../../components/ui/Controls';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { roleThemes } from '../../theme/roleThemes';
import { useToast } from '../../components/feedback/Toast';

export const SettingsPage = () => {
  const { role, switchRole } = useAuth();
  const { theme, setCurrentRole } = useTheme();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('appearance');
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);

  const tabs = [
    { id: 'appearance', label: 'Theme & Appearance' },
    { id: 'security', label: 'Password & Security' },
    { id: 'notifications', label: 'Notification Preferences' },
  ];

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!newPass) {
      addToast('Please enter a new password.', 'error');
      return;
    }
    setCurrentPass('');
    setNewPass('');
    addToast('Security password updated successfully!', 'success');
  };

  const handleSelectTheme = (themeRoleKey) => {
    setCurrentRole(themeRoleKey);
    addToast(`Theme preview set to ${themeRoleKey.toUpperCase()} accent.`, 'info');
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-purple-400" /> Account & System Settings
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage system theme appearance, password security, and notification alerts</p>
        </div>
      </Card>

      <Tabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />

      {activeTab === 'appearance' && (
        <Card space-y-4>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" /> Theme Accent System
          </h3>
          <p className="text-xs text-gray-400">Current Theme Accent: <strong className="text-white capitalize">{theme.name} ({theme.accentColor})</strong></p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {Object.entries(roleThemes).map(([roleKey, th]) => (
              <div
                key={roleKey}
                onClick={() => handleSelectTheme(roleKey)}
                className={`p-4 rounded-2xl bg-gray-900 border cursor-pointer transition-all hover:scale-105 ${
                  theme.cssVar === th.cssVar ? 'border-white ring-2 ring-white/20 shadow-xl' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className="w-full h-4 rounded-full mb-2" style={{ backgroundColor: th.cssVar }} />
                <span className="text-xs font-bold text-white capitalize block">{th.name} Theme</span>
                <span className="text-[10px] text-gray-400 font-mono">{th.accentColor}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'security' && (
        <Card space-y-4 className="max-w-lg">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-rose-400" /> Change Security Password
          </h3>

          <form onSubmit={handlePasswordChange} className="space-y-4 text-xs">
            <PasswordInput
              label="Current Password"
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              placeholder="••••••••"
            />

            <PasswordInput
              label="New Password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="••••••••"
            />

            <Button type="submit" icon={Check}>
              Update Password
            </Button>
          </form>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card space-y-4 className="max-w-lg">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" /> Notification Channels
          </h3>

          <div className="space-y-3 pt-1">
            <Checkbox checked={emailNotifs} onChange={setEmailNotifs} label="Email Broadcasts & Class Notices" />
            <Checkbox checked={smsNotifs} onChange={setSmsNotifs} label="SMS Security & Emergency Alerts" />
          </div>

          <Button onClick={() => addToast('Notification preferences saved.', 'success')} icon={Check}>
            Save Preferences
          </Button>
        </Card>
      )}
    </div>
  );
};

export default SettingsPage;
