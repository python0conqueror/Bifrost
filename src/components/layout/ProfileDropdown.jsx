import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, Shield, GraduationCap, ChevronDown, LogOut, Compass } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ROLES } from '../../theme/roleThemes';
import { ROUTES, getProfileRoute, getSettingsRoute } from '../../config/routes';

export const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, role, switchRole, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate(ROUTES.PUBLIC.LOGIN);
  };

  const isAdmin = user?.role === ROLES.ADMIN || role === ROLES.ADMIN || user?.originalRole === ROLES.ADMIN;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Trigger Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-gray-900/80 border border-white/10 hover:border-white/20 transition-all focus:outline-none"
      >
        <Avatar name={user?.name || 'Sophia Martinez'} size="sm" status="online" />
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-bold text-gray-100 leading-tight">{user?.name || 'Sophia Martinez'}</span>
          <span className="text-[10px] text-gray-400 capitalize">{role}</span>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${theme.badgeBg}`}>
          {theme.name}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Menu Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl p-2 z-50 backdrop-blur-2xl animate-in fade-in zoom-in-95 divide-y divide-white/10">
          {/* User Info Header */}
          <div className="p-3">
            <p className="text-xs font-bold text-gray-100">{user?.name || 'Sophia Martinez'}</p>
            <p className="text-[11px] text-gray-400">{user?.email || 'admin@bifrost.edu'}</p>
          </div>

          {/* Quick Links */}
          <div className="py-1.5 space-y-0.5">
            <button
              onClick={() => {
                navigate(getProfileRoute(role));
                setIsOpen(false);
              }}
              className="w-full px-3 py-2 text-xs font-medium text-left rounded-2xl flex items-center gap-2 text-gray-200 hover:bg-white/10"
            >
              <User className="w-4 h-4 text-blue-400" />
              <span>View Profile</span>
            </button>
            <button
              onClick={() => {
                navigate(getSettingsRoute(role));
                setIsOpen(false);
              }}
              className="w-full px-3 py-2 text-xs font-medium text-left rounded-2xl flex items-center gap-2 text-gray-200 hover:bg-white/10"
            >
              <Settings className="w-4 h-4 text-purple-400" />
              <span>Account Settings</span>
            </button>
          </div>

          {/* Admin-only Impersonation Options */}
          {isAdmin && (
            <div className="py-2 space-y-1">
              <p className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Impersonate Persona</p>
              <button
                onClick={() => {
                  switchRole(ROLES.STUDENT);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs font-medium text-left rounded-xl flex items-center justify-between ${
                  role === ROLES.STUDENT ? 'bg-blue-500/20 text-blue-300 font-bold' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5" /> Student</span>
                {role === ROLES.STUDENT && <span className="w-2 h-2 rounded-full bg-blue-400" />}
              </button>
              <button
                onClick={() => {
                  switchRole(ROLES.FACULTY);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs font-medium text-left rounded-xl flex items-center justify-between ${
                  role === ROLES.FACULTY ? 'bg-purple-500/20 text-purple-300 font-bold' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Faculty</span>
                {role === ROLES.FACULTY && <span className="w-2 h-2 rounded-full bg-purple-400" />}
              </button>
              <button
                onClick={() => {
                  switchRole(ROLES.VISITOR);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs font-medium text-left rounded-xl flex items-center justify-between ${
                  role === ROLES.VISITOR ? 'bg-orange-500/20 text-orange-300 font-bold' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2"><Compass className="w-3.5 h-3.5" /> Visitor</span>
                {role === ROLES.VISITOR && <span className="w-2 h-2 rounded-full bg-orange-400" />}
              </button>
              <button
                onClick={() => {
                  switchRole(ROLES.ADMIN);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs font-medium text-left rounded-xl flex items-center justify-between ${
                  role === ROLES.ADMIN ? 'bg-red-500/20 text-red-300 font-bold' : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2"><Shield className="w-3.5 h-3.5" /> Admin</span>
                {role === ROLES.ADMIN && <span className="w-2 h-2 rounded-full bg-red-400" />}
              </button>
            </div>
          )}

          {/* Logout */}
          <div className="pt-1.5">
            <button
              onClick={handleLogout}
              className="w-full px-3 py-2 text-xs font-medium text-left rounded-2xl flex items-center gap-2 text-rose-400 hover:bg-rose-500/10"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
