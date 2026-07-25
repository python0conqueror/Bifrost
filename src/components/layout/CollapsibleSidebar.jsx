import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { SIDEBAR_NAV } from '../../config/navigation';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const CollapsibleSidebar = ({ mobileOpen, onCloseMobile }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { role } = useAuth();
  const { theme } = useTheme();

  const navItems = SIDEBAR_NAV[role] || SIDEBAR_NAV.student;

  const sidebarContent = (
    <aside
      className={`glass-card border-r border-white/10 flex flex-col transition-all duration-300 z-30 h-full ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header Toggle */}
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {!collapsed && (
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
            {theme.name} Workspace
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex p-1.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-400 hover:text-white mx-auto"
        >
          {collapsed ? <Icons.ChevronRight className="w-4 h-4" /> : <Icons.ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const IconComponent = Icons[item.icon] || Icons.Circle;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? `${theme.bgClass} ${theme.accentClass} border ${theme.borderClass} shadow-md font-bold`
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                } ${collapsed ? 'justify-center' : ''}`
              }
            >
              <IconComponent className="w-4 h-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-4 border-t border-white/10 text-[10px] text-gray-500 text-center">
          BIFROST OS v1.0 • Smart Campus Digital Twin
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden md:block sticky top-16 h-[calc(100vh-4rem)]">
        {sidebarContent}
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-black/80 backdrop-blur-md flex">
          <div className="w-64 h-full relative">
            {sidebarContent}
          </div>
          <div className="flex-1" onClick={onCloseMobile} />
        </div>
      )}
    </>
  );
};

export default CollapsibleSidebar;
