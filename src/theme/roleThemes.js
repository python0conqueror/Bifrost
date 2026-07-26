export const ROLES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  VISITOR: 'visitor',
  ADMIN: 'admin',
};

export const roleThemes = {
  [ROLES.STUDENT]: {
    name: 'Student',
    accentColor: '#3B82F6', // Blue
    accentName: 'blue',
    bgClass: 'bg-blue-600',
    textClass: 'text-blue-400',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    glowColor: 'rgba(59, 130, 246, 0.3)',
    accentClass: 'text-blue-400',
    cssVar: '#3B82F6',
  },
  [ROLES.FACULTY]: {
    name: 'Faculty',
    accentColor: '#A855F7', // Purple
    accentName: 'purple',
    bgClass: 'bg-purple-600',
    textClass: 'text-purple-400',
    borderClass: 'border-purple-500/30',
    glowClass: 'shadow-purple-500/20',
    badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    glowColor: 'rgba(168, 85, 247, 0.3)',
    accentClass: 'text-purple-400',
    cssVar: '#A855F7',
  },
  [ROLES.VISITOR]: {
    name: 'Visitor',
    accentColor: '#F97316', // Orange
    accentName: 'orange',
    bgClass: 'bg-orange-600',
    textClass: 'text-orange-400',
    borderClass: 'border-orange-500/30',
    glowClass: 'shadow-orange-500/20',
    badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    glowColor: 'rgba(249, 115, 22, 0.3)',
    accentClass: 'text-orange-400',
    cssVar: '#F97316',
  },
  [ROLES.ADMIN]: {
    name: 'Admin',
    accentColor: '#EF4444', // Red Accent
    accentName: 'red',
    bgClass: 'bg-red-600',
    textClass: 'text-red-400',
    borderClass: 'border-red-500/30',
    glowClass: 'shadow-red-500/20',
    badgeBg: 'bg-red-500/10 text-red-400 border-red-500/20',
    glowColor: 'rgba(239, 68, 68, 0.3)',
    accentClass: 'text-red-400',
    cssVar: '#EF4444',
  },
};

export const ROLE_THEMES = roleThemes;
