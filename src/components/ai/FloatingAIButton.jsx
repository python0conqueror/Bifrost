import React from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const FloatingAIButton = ({ onClick, badgeText = 'Online' }) => {
  const { theme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      {/* Optional Status Bubble */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gray-900/90 border border-white/10 text-xs shadow-2xl backdrop-blur-xl">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">AI Active</span>
        <span className="text-xs font-bold text-gray-200">{badgeText}</span>
      </div>

      {/* Trigger Button */}
      <button
        onClick={onClick}
        aria-label="Open BIFROST AI Assistant"
        className={`w-12 h-12 rounded-2xl ${theme.accentClass.replace(
          'text-',
          'bg-'
        )} text-white flex items-center justify-center shadow-2xl shadow-blue-500/40 border border-white/20 hover:scale-105 active:scale-95 transition-all relative group`}
      >
        <Sparkles className="w-5 h-5 animate-pulse" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-[#0B0F19] rounded-full" />
      </button>
    </div>
  );
};

export default FloatingAIButton;
