import React, { useState } from 'react';
import { Sparkles, Bot, Send, Mic, Paperclip, MessageSquare, Terminal } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import MessageBubble from '../../components/ai/MessageBubble';
import TypingIndicator from '../../components/ai/TypingIndicator';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';
import { aiService, contextService } from '../../services/ai/aiServices';

export const AIAssistantPage = () => {
  const { user, role } = useAuth();
  const { addToast } = useToast();

  const [messages, setMessages] = useState([
    {
      id: 'ws-1',
      role: 'assistant',
      text: `Hello ${user?.name || 'Alex'}! Welcome to the BIFROST Core AI Command Workspace. I am synced with your ${role} role permissions and IoT telemetry. How can I assist your academic workspace today?`,
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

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
      setMessages([...newHistory, aiReply]);
    } catch {
      setIsTyping(false);
      addToast('Failed to connect to BIFROST AI Workspace engine.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" /> BIFROST AI Command Workspace
          </h1>
          <p className="text-xs text-gray-400 mt-1">Dedicated academic, research, and campus AI intelligence terminal</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[580px]">
        {/* Left Side: Prompts & Model Info */}
        <Card className="lg:col-span-4 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" /> Active AI Persona Model
            </h3>
            <div className="p-3 rounded-2xl bg-gray-900 border border-white/10 text-xs space-y-1">
              <span className="text-gray-400">Model: <strong className="text-blue-400">BIFROST Neural Engine v4.2</strong></span>
              <span className="text-gray-400 block">Context Window: <strong className="text-white">128K Tokens</strong></span>
              <span className="text-gray-400 block">Role Synced: <strong className="text-emerald-400 capitalize">{role}</strong></span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Quick Terminal Commands</span>
            {[
              'Find empty study rooms near Science Block',
              'Summarize my upcoming deadlines and exams',
              'Check live campus transit ETA at Gate 1',
              'Report a maintenance complaint for Block D',
            ].map((cmd, i) => (
              <button
                key={i}
                onClick={() => handleSend(cmd)}
                className="w-full p-2.5 rounded-xl bg-gray-900/90 border border-white/10 text-xs text-gray-300 hover:text-white hover:bg-white/5 text-left transition-all truncate"
              >
                ⚡ {cmd}
              </button>
            ))}
          </div>
        </Card>

        {/* Right Side: Full Screen Chat Stream */}
        <Card className="lg:col-span-8 flex flex-col justify-between p-4">
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isTyping && <TypingIndicator />}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/10">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask BIFROST AI workspace anything..."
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
