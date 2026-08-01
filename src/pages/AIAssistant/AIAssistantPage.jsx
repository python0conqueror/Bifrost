import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Mic, Paperclip, Terminal, Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import MessageBubble from '../../components/ai/MessageBubble';
import TypingIndicator from '../../components/ai/TypingIndicator';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';
import { aiService, promptService, conversationService, contextService } from '../../services/ai/aiServices';

export const AIAssistantPage = () => {
  const { user, role } = useAuth();
  const { addToast } = useToast();
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const suggestedPrompts = promptService.getSuggestedPrompts('/student/ai-assistant', role);

  useEffect(() => {
    const saved = conversationService.getHistory();
    if (saved.length > 0) {
      setMessages(saved);
    } else {
      setMessages([
        {
          id: 'ws-welcome',
          role: 'assistant',
          text: `Hello ${user?.name || 'Alex'}! Welcome to the BIFROST AI Intelligence Terminal. I am synchronized with your ${role.toUpperCase()} persona permissions and live campus IoT telemetry. How can I assist your campus experience today?`,
          timestamp: 'Just now',
        },
      ]);
    }
  }, [role, user?.name]);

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
      const ctx = contextService.getCurrentContext('/student/ai-assistant', user);
      const aiReply = await aiService.sendMessage(text, ctx);

      setIsTyping(false);
      const updated = [...newHistory, aiReply];
      setMessages(updated);
      conversationService.saveHistory(updated);
    } catch {
      setIsTyping(false);
      addToast('Failed to connect to BIFROST AI Workspace engine.', 'error');
    }
  };

  const handleClearHistory = () => {
    conversationService.clearHistory();
    const resetState = [
      {
        id: 'ws-reset',
        role: 'assistant',
        text: `Conversation history cleared. How can I help you next, ${user?.name || 'Alex'}?`,
        timestamp: 'Just now',
      },
    ];
    setMessages(resetState);
    conversationService.saveHistory(resetState);
    addToast('Chat history cleared', 'info');
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      addToast('Voice microphone listening...', 'info');
      setTimeout(() => {
        setInput('Where is the nearest study lab?');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" /> BIFROST AI Command Workspace
          </h1>
          <p className="text-xs text-gray-400 mt-1">Dedicated academic, research, and smart campus AI intelligence terminal</p>
        </div>
        <Button size="sm" variant="secondary" icon={Trash2} onClick={handleClearHistory}>
          Clear History
        </Button>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[620px]">
        {/* Left Side: Prompts & Model Info */}
        <Card className="lg:col-span-4 space-y-5 flex flex-col justify-between p-5">
          <div>
            <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" /> Active AI Model & Persona
            </h3>
            <div className="p-3.5 rounded-2xl bg-gray-900 border border-white/10 text-xs space-y-1.5">
              <span className="text-gray-400">Model: <strong className="text-blue-400">BIFROST Neural Engine v4.2</strong></span>
              <span className="text-gray-400 block">Context Window: <strong className="text-white">128K Tokens</strong></span>
              <span className="text-gray-400 block">Active Persona: <strong className="text-emerald-400 uppercase">{role}</strong></span>
            </div>
          </div>

          {/* Suggested Questions Panel (PART 13 Readability Audit Fix) */}
          <div className="space-y-3 flex-1 flex flex-col justify-end">
            <span className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
              Suggested Questions
            </span>
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1.5">
              {suggestedPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="w-full py-3 px-3.5 rounded-2xl bg-gray-900/90 border border-white/10 text-xs font-medium text-gray-200 hover:text-white hover:bg-white/10 hover:border-blue-500/40 text-left transition-all leading-relaxed whitespace-normal break-words shadow-sm flex items-start gap-2"
                >
                  <span className="shrink-0 text-blue-400 mt-0.5">⚡</span>
                  <span>{p}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right Side: Full Screen Chat Stream */}
        <Card className="lg:col-span-8 flex flex-col justify-between p-5">
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 min-h-[420px]">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/10 mt-3">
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
              onClick={() => addToast('Attachment ready (Mock)', 'info')}
              className="p-2.5 rounded-xl bg-gray-900 border border-white/10 text-gray-400 hover:text-white"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask BIFROST AI anything about map, buses, library, canteen, passes..."
              className="flex-1 bg-gray-900 text-white border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-blue-500/50"
            />
            <Button onClick={() => handleSend()} icon={Send}>
              Send
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AIAssistantPage;
