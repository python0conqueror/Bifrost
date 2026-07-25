import React, { useState } from 'react';
import { Bell, Check, Trash2, AlertTriangle, Info, Calendar } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Class Location Changed',
      message: 'CS301 Algorithms moved to Science Bldg Room 204.',
      time: '10 mins ago',
      type: 'info',
      unread: true,
    },
    {
      id: 2,
      title: 'HVAC Maintenance Alert',
      message: 'Scheduled maintenance in Block D, Floor 2.',
      time: '1 hour ago',
      type: 'warning',
      unread: true,
    },
    {
      id: 3,
      title: 'Library Book Due Tomorrow',
      message: '"Introduction to Machine Learning" is due.',
      time: '3 hours ago',
      type: 'info',
      unread: false,
    },
  ]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="w-80 md:w-96 bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl animate-in fade-in zoom-in-95">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-blue-400" />
          <h4 className="text-sm font-bold text-gray-100">Campus Alerts</h4>
          {unreadCount > 0 && <Badge variant="info">{unreadCount} New</Badge>}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button onClick={markAllRead} className="text-gray-400 hover:text-white flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Read All
          </button>
          <button onClick={clearAll} className="text-gray-400 hover:text-rose-400 p-1">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-white/5 p-1">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-xs text-gray-500">No active campus notifications</div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl transition-colors flex gap-3 ${
                item.unread ? 'bg-white/5' : 'hover:bg-white/5 opacity-75'
              }`}
            >
              {item.type === 'warning' ? (
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="text-xs font-bold text-gray-100">{item.title}</h5>
                  <span className="text-[10px] text-gray-500">{item.time}</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
