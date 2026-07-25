import React from 'react';
import { GraduationCap, Shield, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../theme/roleThemes';

export const RoleSwitcher = ({ className = '' }) => {
  const { role, switchRole } = useAuth();

  const roleConfigs = [
    { id: ROLES.STUDENT, label: 'Student', icon: GraduationCap, activeBg: 'bg-blue-500/20 text-blue-400 border-blue-500/40' },
    { id: ROLES.ADMIN, label: 'Admin', icon: Shield, activeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
    { id: ROLES.VISITOR, label: 'Visitor', icon: User, activeBg: 'bg-orange-500/20 text-orange-400 border-orange-500/40' },
  ];

  return (
    <div className={`inline-flex items-center p-1 bg-gray-900/90 border border-white/10 rounded-full backdrop-blur-md ${className}`}>
      {roleConfigs.map((item) => {
        const isActive = role === item.id;
        const IconComponent = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => switchRole(item.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
              isActive
                ? `${item.activeBg} border shadow-lg`
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <IconComponent className="w-3.5 h-3.5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default RoleSwitcher;
