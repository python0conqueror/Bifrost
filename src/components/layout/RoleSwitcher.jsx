import React from 'react';
import { GraduationCap, Shield, User, Compass } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES, roleThemes } from '../../theme/roleThemes';

export const RoleSwitcher = ({ className = '' }) => {
  const { role, switchRole, user } = useAuth();
  const isAdmin = user?.role === ROLES.ADMIN || role === ROLES.ADMIN;

  const roleConfigs = [
    { id: ROLES.STUDENT, label: 'Student', icon: GraduationCap, activeBg: 'bg-blue-500/20 text-blue-400 border-blue-500/40' },
    { id: ROLES.FACULTY, label: 'Faculty', icon: User, activeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
    { id: ROLES.VISITOR, label: 'Visitor', icon: Compass, activeBg: 'bg-orange-500/20 text-orange-400 border-orange-500/40' },
    { id: ROLES.ADMIN, label: 'Admin', icon: Shield, activeBg: 'bg-red-500/20 text-red-400 border-red-500/40' },
  ];

  const currentTheme = roleThemes[role] || roleThemes[ROLES.STUDENT];

  // Role Isolation: Hide role switcher for non-admins
  if (!isAdmin) {
    return (
      <div className={`inline-flex items-center px-3 py-1 bg-gray-900/90 border border-white/10 rounded-full backdrop-blur-md text-xs font-semibold ${currentTheme.textClass} ${className}`}>
        <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: currentTheme.cssVar }} />
        <span>{role.toUpperCase()} PORTAL</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center p-1 bg-gray-900/90 border border-white/10 rounded-full backdrop-blur-md ${className}`}>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2">Impersonate:</span>
      {roleConfigs.map((item) => {
        const isActive = role === item.id;
        const IconComponent = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => switchRole(item.id)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-200 flex items-center gap-1.5 ${
              isActive
                ? `${item.activeBg} border shadow-lg`
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <IconComponent className="w-3 h-3" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default RoleSwitcher;
