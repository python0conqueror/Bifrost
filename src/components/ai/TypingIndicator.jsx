import React from 'react';
import { Bot } from 'lucide-react';

export const TypingIndicator = () => (
  <div className="flex items-center gap-3 mb-3">
    <div className="w-7 h-7 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
      <Bot className="w-4 h-4" />
    </div>
    <div className="px-4 py-3 rounded-2xl bg-gray-800/80 border border-white/10 text-xs flex items-center gap-1.5">
      <span className="text-gray-400 text-xs">BIFROST AI is thinking</span>
      <div className="flex items-center gap-1 ml-1">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

export default TypingIndicator;
