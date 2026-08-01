import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  Trash2,
  AlertTriangle,
  Info,
  ShieldAlert,
  CheckCircle2,
  AlertOctagon,
  Search,
  BookOpen,
  Bus,
  Ticket,
  Activity,
  ArrowRight,
  Circle,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../config/routes';

export const NotificationPanel = () => {
  const { user, role } = useAuth();
  const currentRole = (user?.role || role || 'student').toLowerCase();
  const navigate = useNavigate();

  // Role-Specific Mock Notifications (PART 1)
  const notificationsByRole = {
    student: [
      { id: 'st-1', title: 'Attendance Alert', message: 'CS301 Algorithms attendance is 92%. Safe above 75% threshold.', time: '10 mins ago', type: 'success', category: 'Academic', path: ROUTES.STUDENT.DASHBOARD },
      { id: 'st-2', title: 'Library Book Due Tomorrow', message: '"Artificial Intelligence: Modern Approach" due in 24h.', time: '1 hour ago', type: 'warning', category: 'Library', path: ROUTES.STUDENT.LIBRARY },
      { id: 'st-3', title: 'Campus Bus Delay', message: 'Route 4 North Express delayed by 5 mins at Gate 2.', time: '2 hours ago', type: 'info', category: 'Transport', path: ROUTES.STUDENT.BUS },
      { id: 'st-4', title: 'Hackathon Event Tomorrow', message: 'Annual Robotics Summit registration confirmed.', time: '3 hours ago', type: 'info', category: 'Events', path: ROUTES.STUDENT.EVENTS },
      { id: 'st-5', title: 'Facilities Ticket Updated', message: 'HVAC repair ticket #TICK-402 set to In Progress.', time: '1 day ago', type: 'info', category: 'Facilities', path: ROUTES.STUDENT.COMPLAINTS },
    ],
    faculty: [
      { id: 'fc-1', title: 'Upcoming Class Lecture', message: 'CS301 Algorithms scheduled @ Room 204 at 10:00 AM.', time: '15 mins ago', type: 'info', category: 'Classes', path: ROUTES.FACULTY.DASHBOARD },
      { id: 'fc-2', title: 'Resource Approval Granted', message: 'HPC GPU Cluster access approved for AI Research Lab.', time: '2 hours ago', type: 'success', category: 'Resources', path: ROUTES.FACULTY.RESOURCES },
      { id: 'fc-3', title: 'Department Faculty Meeting', message: 'Computer Science HOD meeting @ Admin Conference Room 3.', time: '4 hours ago', type: 'warning', category: 'Notices', path: ROUTES.FACULTY.ANNOUNCEMENTS },
    ],
    visitor: [
      { id: 'vs-1', title: 'Gate Pass Status Pending', message: 'Visitor Pass VP-2026-9913 is pending admin clearance.', time: '5 mins ago', type: 'warning', category: 'Pass', path: ROUTES.VISITOR.VISITOR_PASS },
      { id: 'vs-2', title: 'Campus Event Today', message: 'Robotics Tech Summit open to visitors @ Main Auditorium.', time: '1 hour ago', type: 'info', category: 'Events', path: ROUTES.VISITOR.EVENTS },
      { id: 'vs-3', title: 'Security Gate Clearance', message: 'Please wear visitor badge at all checkpoints.', time: 'Today', type: 'info', category: 'Security', path: ROUTES.VISITOR.CAMPUS_MAP },
    ],
    admin: [
      { id: 'ad-1', title: 'Visitor Pass Review Queue', message: '3 new visitor gate pass applications await admin approval.', time: 'Just now', type: 'warning', category: 'Approvals', path: ROUTES.ADMIN.DASHBOARD },
      { id: 'ad-2', title: 'System Health Optimal', message: 'Datacenter server load at 34%. 10 Gbps mesh active.', time: '30 mins ago', type: 'success', category: 'System', path: ROUTES.ADMIN.ANALYTICS },
      { id: 'ad-3', title: 'Critical Maintenance Ticket', message: 'High priority HVAC outage reported in Block D.', time: '1 hour ago', type: 'error', category: 'Facilities', path: ROUTES.ADMIN.COMPLAINTS },
      { id: 'ad-4', title: 'Security Perimeter Notice', message: 'Unrecognized RFID scan attempt at West Gate 2.', time: '2 hours ago', type: 'emergency', category: 'Security', path: ROUTES.ADMIN.DASHBOARD },
    ],
  };

  const initialList = notificationsByRole[currentRole] || notificationsByRole.student;

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(`bifrost_notifications_${currentRole}`);
      return saved ? JSON.parse(saved) : initialList;
    } catch {
      return initialList;
    }
  });

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('alerts');

  useEffect(() => {
    localStorage.setItem(`bifrost_notifications_${currentRole}`, JSON.stringify(notifications));
  }, [notifications, currentRole]);

  // Recent Activity Feed Timeline Data (PART 4)
  const activityFeed = [
    { id: 1, title: 'Visitor Gate Pass Submitted', detail: 'Request #VP-2026-9913 pending review', time: '10 mins ago', icon: Ticket, color: 'text-amber-400' },
    { id: 2, title: 'Library Textbook Reserved', detail: '"AI: Modern Approach" reserved for pickup', time: '1 hour ago', icon: BookOpen, color: 'text-blue-400' },
    { id: 3, title: 'Campus Bus Telemetry Synced', detail: 'Route 4 North Express ETA updated', time: '2 hours ago', icon: Bus, color: 'text-emerald-400' },
  ];

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleDeleteNotif = (id, e) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (item) => {
    handleMarkRead(item.id);
    if (item.path) {
      navigate(item.path);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.message.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || n.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const unreadCount = notifications.filter((n) => n.unread !== false).length;

  return (
    <div className="w-80 md:w-96 bg-gray-900/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl animate-in fade-in zoom-in-95">
      {/* Header & Tabs */}
      <div className="p-4 border-b border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-400" />
            <h4 className="text-sm font-bold text-gray-100 uppercase tracking-wider">{currentRole} Smart Alerts</h4>
            {unreadCount > 0 && <Badge variant="purple">{unreadCount} New</Badge>}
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

        {/* Alerts / Activity Tab Switcher */}
        <div className="flex rounded-xl bg-black/40 p-1 border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex-1 py-1 text-center font-bold rounded-lg transition-all ${
              activeTab === 'alerts' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Notifications ({filteredNotifications.length})
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`flex-1 py-1 text-center font-bold rounded-lg transition-all ${
              activeTab === 'activity' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            Activity Feed
          </button>
        </div>

        {activeTab === 'alerts' && (
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="w-full bg-black/40 text-white text-[11px] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 focus:outline-none focus:border-purple-500/50"
            />
          </div>
        )}
      </div>

      {/* Content Stream */}
      <div className="max-h-80 overflow-y-auto divide-y divide-white/5 p-1">
        {activeTab === 'alerts' ? (
          filteredNotifications.length === 0 ? (
            <div className="p-6 text-center text-xs text-gray-400 space-y-1">
              <p className="font-bold text-white">You're all caught up.</p>
              <p className="text-[11px] text-gray-500">No new campus updates available.</p>
            </div>
          ) : (
            filteredNotifications.map((item) => (
              <div
                key={item.id}
                onClick={() => handleNotificationClick(item)}
                className={`p-3.5 rounded-2xl transition-all cursor-pointer flex gap-3 group ${
                  item.unread !== false ? 'bg-white/10 border-l-2 border-l-purple-400' : 'hover:bg-white/5 opacity-75'
                }`}
              >
                {item.type === 'emergency' ? (
                  <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
                ) : item.type === 'error' ? (
                  <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                ) : item.type === 'warning' ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                ) : item.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                )}

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="text-xs font-bold text-gray-100 flex items-center gap-1.5">
                      {item.title}
                      {item.category && <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-mono">{item.category}</span>}
                    </h5>
                    <span className="text-[10px] text-gray-500 font-mono">{item.time}</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed group-hover:text-white">{item.message}</p>
                </div>

                <button
                  onClick={(e) => handleDeleteNotif(item.id, e)}
                  className="text-gray-500 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )
        ) : (
          /* Activity Feed View */
          <div className="p-3 space-y-3">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block mb-1">Live Campus Activity Feed</span>
            {activityFeed.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="p-3 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <div className={`p-2 rounded-xl bg-gray-900 border border-white/10 ${act.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">{act.title}</h5>
                    <p className="text-[11px] text-gray-400">{act.detail}</p>
                    <span className="text-[10px] text-gray-500 font-mono block mt-0.5">{act.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
