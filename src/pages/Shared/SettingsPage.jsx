import React, { useState, useEffect } from 'react';
import { Settings, Palette, Lock, Bell, Check } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PasswordInput } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { Checkbox } from '../../components/ui/Controls';
import { useTheme } from '../../context/ThemeContext';
import { roleThemes } from '../../theme/roleThemes';
import { useToast } from '../../components/feedback/Toast';

const NOTIF_STORAGE_KEY = 'bifrost_notification_settings';

export const SettingsPage = () => {
  const { theme, setCurrentRole } = useTheme();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('appearance');

  // Password & Security State
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passError, setPassError] = useState('');

  // Notification Preferences State (Persisted in localStorage)
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(NOTIF_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback default
      }
    }
    return {
      announcements: true,
      events: true,
      classReminders: true,
      bookingUpdates: true,
      aiAssistant: true,
      emergencyAlerts: true,
    };
  });

  const tabs = [
    { id: 'appearance', label: 'Theme & Appearance', icon: Palette },
    { id: 'security', label: 'Password & Security', icon: Lock },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
  ];

  // Theme Selector Handler
  const handleSelectTheme = (themeRoleKey) => {
    setCurrentRole(themeRoleKey);
    addToast(`Theme accent updated to ${themeRoleKey.toUpperCase()}.`, 'success');
  };

  // Password Update Form Handler
  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPassError('');

    if (!currentPass) {
      setPassError('Current password is required.');
      return;
    }
    if (!newPass) {
      setPassError('New password is required.');
      return;
    }
    if (newPass.length < 6) {
      setPassError('New password must be at least 6 characters long.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassError('Passwords do not match.');
      return;
    }

    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    addToast('Password updated successfully.', 'success');
  };

  // Toggle Notification Channel
  const handleToggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Save Notification Preferences
  const handleSaveNotifications = () => {
    localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(notifications));
    addToast('Notification preferences saved.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-purple-400" /> Account & System Settings
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage system theme appearance, password security, and notification alerts</p>
        </div>
      </Card>

      {/* Tabs Navigation */}
      <Tabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Tab 1: Theme & Appearance */}
      {activeTab === 'appearance' && (
        <Card space-y-4>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-purple-400" /> Theme Accent System
          </h3>
          <p className="text-xs text-gray-400">
            Current Active Theme: <strong className="text-white capitalize">{theme.name} ({theme.accentColor})</strong>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {Object.entries(roleThemes).map(([roleKey, th]) => {
              const isSelected = theme.cssVar === th.cssVar;
              return (
                <div
                  key={roleKey}
                  onClick={() => handleSelectTheme(roleKey)}
                  className={`p-4 rounded-2xl bg-gray-900 border cursor-pointer transition-all hover:scale-105 ${
                    isSelected ? 'border-white ring-2 ring-white/20 shadow-xl' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="w-full h-4 rounded-full mb-2" style={{ backgroundColor: th.cssVar }} />
                  <span className="text-xs font-bold text-white capitalize block">{th.name} Theme</span>
                  <span className="text-[10px] text-gray-400 font-mono">{th.accentColor}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Tab 2: Password & Security */}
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
              required
            />

            <PasswordInput
              label="New Password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="••••••••"
              required
            />

            <PasswordInput
              label="Confirm Password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="••••••••"
              required
            />

            {passError && (
              <p className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-xl">
                {passError}
              </p>
            )}

            <Button type="submit" icon={Check}>
              Save Password
            </Button>
          </form>
        </Card>
      )}

      {/* Tab 3: Notification Preferences */}
      {activeTab === 'notifications' && (
        <Card space-y-4 className="max-w-lg">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" /> Notification Channels
          </h3>

          <div className="space-y-3 pt-1">
            <Checkbox
              checked={notifications.announcements}
              onChange={() => handleToggleNotification('announcements')}
              label="Announcements"
            />
            <Checkbox
              checked={notifications.events}
              onChange={() => handleToggleNotification('events')}
              label="Events"
            />
            <Checkbox
              checked={notifications.classReminders}
              onChange={() => handleToggleNotification('classReminders')}
              label="Class Reminders"
            />
            <Checkbox
              checked={notifications.bookingUpdates}
              onChange={() => handleToggleNotification('bookingUpdates')}
              label="Booking Updates"
            />
            <Checkbox
              checked={notifications.aiAssistant}
              onChange={() => handleToggleNotification('aiAssistant')}
              label="AI Assistant"
            />
            <Checkbox
              checked={notifications.emergencyAlerts}
              onChange={() => handleToggleNotification('emergencyAlerts')}
              label="Emergency Alerts"
            />
          </div>

          <Button onClick={handleSaveNotifications} icon={Check}>
            Save Preferences
          </Button>
        </Card>
      )}
    </div>
  );
};

export default SettingsPage;
