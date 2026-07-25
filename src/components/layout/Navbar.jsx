import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Command, Bell, Menu } from 'lucide-react';
import RoleSwitcher from './RoleSwitcher';
import ProfileDropdown from './ProfileDropdown';
import NotificationPanel from './NotificationPanel';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../config/routes';

export const Navbar = ({ onOpenCommandPalette, onToggleMobileSidebar }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef(null);
  const { role } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDashboardPath = () => {
    switch (role) {
      case 'admin':
        return ROUTES.ADMIN.DASHBOARD;
      case 'faculty':
        return ROUTES.FACULTY.DASHBOARD;
      case 'visitor':
        return ROUTES.VISITOR.DASHBOARD;
      default:
        return ROUTES.STUDENT.DASHBOARD;
    }
  };

  const navLinks = [
    { label: 'Home', path: ROUTES.PUBLIC.LANDING },
    { label: 'Dashboard', path: getDashboardPath() },
    { label: 'Map', path: role === 'visitor' ? ROUTES.VISITOR.CAMPUS_MAP : ROUTES.STUDENT.DIGITAL_TWIN },
    { label: 'AI', path: role === 'faculty' ? ROUTES.FACULTY.AI_ASSISTANT : ROUTES.STUDENT.AI_ASSISTANT },
    { label: 'Services', path: role === 'admin' ? ROUTES.ADMIN.RESOURCES : ROUTES.STUDENT.BOOKINGS },
  ];

  return (
    <header className="h-16 px-4 md:px-6 glass-nav sticky top-0 z-40 flex items-center justify-between">
      {/* Mobile Drawer Trigger & Brand Logo */}
      <div className="flex items-center gap-3 md:gap-6">
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden p-2 rounded-xl bg-gray-900 border border-white/10 text-gray-400 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link to={ROUTES.PUBLIC.LANDING} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
            CampusOS <span className="hidden sm:inline text-[10px] text-gray-400 font-mono font-normal">BIFROST</span>
          </span>
        </Link>

        {/* Role Switcher Pill Bar */}
        <div className="hidden sm:block">
          <RoleSwitcher />
        </div>
      </div>

      {/* Center Nav Links */}
      <nav className="hidden lg:flex items-center gap-1 bg-gray-900/60 p-1 rounded-full border border-white/10">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.label}
              to={link.path}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
                isActive
                  ? 'bg-white/15 text-white shadow-md border border-white/20'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Right Controls: Command Search, Notification Bell, User Profile Dropdown */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900/80 border border-white/10 text-xs text-gray-400 hover:text-gray-200 hover:border-white/20 transition-all"
        >
          <Command className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Quick Search...</span>
          <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] bg-black/40 rounded border border-white/10 text-gray-400 font-mono">
            ⌘K
          </kbd>
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-full bg-gray-900/80 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 z-50">
              <NotificationPanel />
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default Navbar;
