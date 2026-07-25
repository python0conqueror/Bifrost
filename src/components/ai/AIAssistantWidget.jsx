import React, { useState } from 'react';
import { Bot, Send, Sparkles, Calendar, Utensils, Navigation } from 'lucide-react';
import { Card } from '../ui/Card';
import { useTheme } from '../../context/ThemeContext';

export const ChatBubble = ({ role = 'assistant', message, suggestions = [], onSelectSuggestion }) => {
  const isAI = role === 'assistant';
  return (
    <div className={`flex flex-col gap-2 ${isAI ? 'items-start' : 'items-end'} mb-3`}>
      <div
        className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
          isAI
            ? 'bg-gray-800/80 text-gray-100 border border-white/10 rounded-tl-sm'
            : 'bg-blue-600 text-white shadow-lg rounded-tr-sm'
        }`}
      >
        {message}
      </div>

      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSuggestion?.(s)}
              className="px-2.5 py-1 text-[11px] font-medium rounded-xl bg-gray-900/90 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1.5"
            >
              {s.icon && <s.icon className="w-3 h-3 text-blue-400" />}
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const AIAssistantWidget = ({ className = '' }) => {
  const { theme } = useTheme();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hey Alex! Your CS301 class starts in 15 minutes in Room 204. Want me to get directions?',
      suggestions: [
        { label: 'My Schedule', icon: Calendar },
        { label: 'Canteen', icon: Utensils },
        { label: 'Directions', icon: Navigation },
      ],
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const newMsgs = [...messages, { role: 'user', text }];
    setMessages(newMsgs);
    if (!textToSend) setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `BIFROST Intelligence: Routing requested information for "${text}".`,
        },
      ]);
    }, 600);
  };

  return (
    <Card className={`flex flex-col gap-3 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl border ${theme.badgeBg}`}>
            <Bot className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-100">Campus AI</h4>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Online</span>
            </div>
          </div>
        </div>
        <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
      </div>

      {/* Messages */}
      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <ChatBubble
            key={i}
            role={m.role}
            message={m.text}
            suggestions={m.suggestions}
            onSelectSuggestion={(s) => handleSend(s.label)}
          />
        ))}
      </div>

      {/* Prompt Input Bar */}
      <div className="relative flex items-center pt-2 border-t border-white/10">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask Campus AI anything..."
          className="w-full bg-gray-900/90 text-gray-100 placeholder-gray-500 border border-white/10 rounded-xl pl-3 pr-10 py-2 text-xs focus:outline-none focus:border-blue-500/50"
        />
        <button
          onClick={() => handleSend()}
          className="absolute right-2 p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </Card>
  );
};

export default AIAssistantWidget;
