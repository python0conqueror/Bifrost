import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Map, Calendar, BookOpen, AlertTriangle, Shield, X } from 'lucide-react';
import { ROUTES } from '../../config/routes';

export const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { title: 'Digital Twin Campus Map', path: ROUTES.STUDENT.DIGITAL_TWIN, icon: Map, category: 'Navigation' },
    { title: 'Room & Resource Bookings', path: ROUTES.STUDENT.BOOKINGS, icon: Calendar, category: 'Services' },
    { title: 'Campus Library Catalog', path: ROUTES.STUDENT.LIBRARY, icon: BookOpen, category: 'Services' },
    { title: 'Submit Campus Maintenance Complaint', path: ROUTES.STUDENT.COMPLAINTS, icon: AlertTriangle, category: 'Support' },
    { title: 'Admin Command & Security Center', path: ROUTES.ADMIN.DASHBOARD, icon: Shield, category: 'Admin' },
  ];

  const filtered = actions.filter((a) => a.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-xl bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search campus resources..."
            className="w-full bg-transparent text-gray-100 placeholder-gray-500 focus:outline-none text-sm"
          />
          <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action List */}
        <div className="p-2 max-h-80 overflow-y-auto divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-gray-500">No matching campus resources</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                className="w-full p-3 rounded-2xl flex items-center justify-between text-left hover:bg-white/10 text-gray-200 text-xs font-semibold"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-blue-400" />
                  <span>{item.title}</span>
                </div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">{item.category}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
