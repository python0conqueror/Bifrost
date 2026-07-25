import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, Send, Mic, Paperclip, Trash2, Bot, X, RefreshCw } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { Modal } from '../feedback/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../feedback/Toast';
import { aiService, promptService, conversationService, contextService } from '../../services/ai/aiServices';

export const AIChatWindow = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const { user, role } = useAuth();
  const location = useLocation();
  const { addToast } = useToast();
  const messagesEndRef = useRef(null);

  const prompts = promptService.getSuggestedPrompts(location.pathname, role);

  useEffect(() => {
    const saved = conversationService.getHistory();
    if (saved.length > 0) {
      setMessages(saved);
    } else {
      setMessages([
        {
          id: 'welcome-1',
          role: 'assistant',
          text: `Hello ${user?.name || 'Alex'}! I am BIFROST Core AI. I have full context of your role (${role}) and current page (${location.pathname}). How can I assist you today?`,
          timestamp: 'Just now',
        },
      ]);
    }
  }, [location.pathname, role, user?.name]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const ctx = contextService.getCurrentContext(location.pathname, user);
      const aiReply = await aiService.sendMessage(text, ctx);

      setIsTyping(false);
      const updated = [...newHistory, aiReply];
      setMessages(updated);
      conversationService.saveHistory(updated);
    } catch {
      setIsTyping(false);
      addToast('Failed to connect to BIFROST AI engine', 'error');
    }
  };

  const handleClearHistory = () => {
    conversationService.clearHistory();
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        text: 'Conversation history cleared. How can I help you next?',
        timestamp: 'Just now',
      },
    ]);
    addToast('Chat history cleared', 'info');
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      addToast('Voice microphone active (mock listening...)', 'info');
      setTimeout(() => {
        setInput('Find an empty classroom with AC');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="BIFROST Core Intelligence AI"
      size="lg"
    >
      <div className="flex flex-col h-[520px]">
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-gray-300">
              Context: <strong className="text-blue-400">{role.toUpperCase()}</strong> @ {location.pathname}
            </span>
          </div>
          <button
            onClick={handleClearHistory}
            className="text-xs text-gray-400 hover:text-rose-400 flex items-center gap-1"
            title="Clear Chat History"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear History
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-2">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Pills */}
        <div className="pt-2 pb-3 border-t border-white/10">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
            Suggested Prompts for {location.pathname}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {prompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-xl bg-gray-900/90 border border-white/10 text-[11px] text-gray-300 hover:bg-white/10 hover:text-white transition-all text-left truncate max-w-full"
              >
                ⚡ {p}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input Bar */}
        <div className="relative flex items-center gap-2 pt-2 border-t border-white/10">
          <button
            onClick={handleVoiceInput}
            className={`p-2.5 rounded-xl border transition-all ${
              isListening ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse' : 'bg-gray-900 text-gray-400 border-white/10 hover:text-white'
            }`}
            title="Voice Input"
          >
            <Mic className="w-4 h-4" />
          </button>

          <button
            onClick={() => addToast('File upload attachment ready (Mock)', 'info')}
            className="p-2.5 rounded-xl bg-gray-900 border border-white/10 text-gray-400 hover:text-white"
            title="Attach Document"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask BIFROST AI anything about campus schedule, rooms, buses..."
            className="flex-1 bg-gray-900/90 text-gray-100 placeholder-gray-500 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-blue-500/50"
          />

          <button
            onClick={() => handleSend()}
            className="p-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AIChatWindow;
