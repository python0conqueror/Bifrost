import React, { useState } from 'react';
import { Bot, User, Copy, Star, Trash2, RotateCw, Check } from 'lucide-react';
import ActionCard from './ActionCard';
import { useToast } from '../feedback/Toast';

export const MessageBubble = ({ message, onRegenerate, onDelete }) => {
  const [copied, setCopied] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const { addToast } = useToast();
  const isAI = message.role === 'assistant';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    addToast('Copied to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex items-start gap-3 mb-4 ${isAI ? '' : 'flex-row-reverse'}`}>
      {/* Avatar Icon */}
      <div
        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
          isAI
            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
            : 'bg-gray-800 text-gray-200 border border-white/10'
        }`}
      >
        {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>

      {/* Bubble Container */}
      <div className={`max-w-[85%] space-y-1 ${isAI ? 'items-start' : 'items-end flex flex-col'}`}>
        <div
          className={`p-4 rounded-2xl text-xs leading-relaxed ${
            isAI
              ? 'bg-gray-800/80 text-gray-100 border border-white/10 rounded-tl-sm'
              : 'bg-blue-600 text-white shadow-lg rounded-tr-sm'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
          {message.actionCard && <ActionCard cardData={message.actionCard} />}
        </div>

        {/* Timestamp & Toolbar */}
        <div className="flex items-center gap-2 text-[10px] text-gray-500 px-1">
          <span>{message.timestamp || 'Just now'}</span>

          {isAI && (
            <div className="flex items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
              <button onClick={handleCopy} className="p-1 hover:text-white" title="Copy text">
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              </button>
              <button onClick={() => setIsFav(!isFav)} className="p-1 hover:text-amber-400" title="Favorite message">
                <Star className={`w-3 h-3 ${isFav ? 'text-amber-400 fill-amber-400' : ''}`} />
              </button>
              {onRegenerate && (
                <button onClick={() => onRegenerate(message)} className="p-1 hover:text-white" title="Regenerate response">
                  <RotateCw className="w-3 h-3" />
                </button>
              )}
              {onDelete && (
                <button onClick={() => onDelete(message.id)} className="p-1 hover:text-rose-400" title="Delete message">
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
