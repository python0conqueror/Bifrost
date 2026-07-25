import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Bus,
  AlertTriangle,
  Search,
  User,
  Utensils,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Bell,
  Navigation,
} from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/data/DataIndicators';
import AIAssistantWidget from '../../components/ai/AIAssistantWidget';
import { useToast } from '../../components/feedback/Toast';
import { studentMockData } from '../../mockData/studentData';
import { ROUTES } from '../../config/routes';

export const StudentDashboard = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const {
    profile,
    stats,
    todaySchedule,
    upcomingEvents,
    announcements,
    busStatus,
    librarySummary,
    recentActivity,
  } = studentMockData;

  const [registeredEvents, setRegisteredEvents] = useState(
    upcomingEvents.reduce((acc, ev) => ({ ...acc, [ev.id]: ev.registered }), {})
  );

  const toggleEventRegistration = (eventId, eventTitle) => {
    const nextState = !registeredEvents[eventId];
    setRegisteredEvents((prev) => ({ ...prev, [eventId]: nextState }));
    if (nextState) {
      addToast(`Successfully registered for "${eventTitle}"!`, 'success');
    } else {
      addToast(`Cancelled registration for "${eventTitle}".`, 'info');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const quickActions = [
    { label: 'Campus Map', path: ROUTES.STUDENT.DIGITAL_TWIN, icon: MapPin, color: 'text-blue-400 bg-blue-500/10' },
    { label: 'Book Room', path: ROUTES.STUDENT.BOOKINGS, icon: Calendar, color: 'text-purple-400 bg-purple-500/10' },
    { label: 'Library', path: ROUTES.STUDENT.LIBRARY, icon: BookOpen, color: 'text-emerald-400 bg-emerald-500/10' },
    { label: 'Bus Tracking', path: ROUTES.STUDENT.BUS, icon: Bus, color: 'text-amber-400 bg-amber-500/10' },
    { label: 'Canteen', path: ROUTES.STUDENT.CANTEEN, icon: Utensils, color: 'text-rose-400 bg-rose-500/10' },
    { label: 'Complaints', path: ROUTES.STUDENT.COMPLAINTS, icon: AlertTriangle, color: 'text-orange-400 bg-orange-500/10' },
    { label: 'Lost & Found', path: ROUTES.STUDENT.LOST_FOUND, icon: Search, color: 'text-cyan-400 bg-cyan-500/10' },
    { label: 'Profile', path: ROUTES.STUDENT.PROFILE, icon: User, color: 'text-indigo-400 bg-indigo-500/10' },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Card className="relative overflow-hidden bg-gradient-to-r from-blue-900/30 via-indigo-950/40 to-gray-900/60 border-blue-500/20 p-6 md:p-8">
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">STUDENT PORTAL</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-400">
                  {new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                {getGreeting()}, {profile.name.split(' ')[0]} 👋
              </h1>
              <p className="text-xs text-gray-300 mt-1">
                {profile.department} • <span className="text-blue-400 font-semibold">{profile.semester}</span> • ID: {profile.studentId}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                icon={Sparkles}
                onClick={() => navigate(ROUTES.STUDENT.DIGITAL_TWIN)}
                className="shadow-lg shadow-blue-500/20"
              >
                Launch Digital Twin
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* 2. Quick Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st, i) => (
          <motion.div
            key={st.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <StatCard
              title={st.title}
              value={st.value}
              change={st.change}
              trend={st.trend}
              subtitle={st.subtitle}
              icon={i === 0 ? Calendar : i === 1 ? Sparkles : i === 2 ? BookOpen : MapPin}
              iconBg={i === 0 ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-purple-500/10 text-purple-400 border-purple-500/20'}
            />
          </motion.div>
        ))}
      </div>

      {/* 3. Main Dashboard Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Timetable (Replicating Design Reference Screen 3) */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" /> Today's Timetable
                </h3>
                <p className="text-xs text-gray-400">Classes, labs, and seminars scheduled for today</p>
              </div>
              <span className="text-xs text-gray-400 font-mono">Mon, 15 Jan 2024</span>
            </div>

            <div className="space-y-3">
              {todaySchedule.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    item.status === 'now'
                      ? 'bg-blue-500/10 border-blue-500/40 shadow-lg shadow-blue-500/10'
                      : 'bg-gray-900/60 border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="text-xs font-mono font-bold text-gray-400 w-20 shrink-0">
                      {item.time}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.subject}</h4>
                      <p className="text-xs text-gray-400">
                        {item.faculty} • <span className="text-gray-300">{item.room}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {item.status === 'now' ? (
                      <Badge variant="info">Now Active</Badge>
                    ) : item.type === 'Lab' ? (
                      <Badge variant="purple">Lab</Badge>
                    ) : (
                      <Badge variant="neutral">{item.type}</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions Shortcuts */}
          <Card>
            <h3 className="text-base font-bold text-white mb-4">Quick Campus Services</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    onClick={() => navigate(act.path)}
                    className="p-3.5 rounded-2xl glass-card border border-white/10 hover:border-white/25 flex flex-col items-center justify-center gap-2 text-center transition-all hover:scale-[1.02] group"
                  >
                    <div className={`p-2.5 rounded-xl border border-white/10 ${act.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-gray-200">{act.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Upcoming Events & Workshops */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" /> Upcoming Campus Events
              </h3>
              <button onClick={() => navigate(ROUTES.STUDENT.EVENTS)} className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-medium">
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingEvents.map((ev) => {
                const isReg = registeredEvents[ev.id];
                return (
                  <div key={ev.id} className="p-4 rounded-2xl bg-gray-900/70 border border-white/10 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="purple">{ev.category}</Badge>
                        <span className="text-[10px] text-gray-400">{ev.date}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white leading-snug">{ev.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" /> {ev.location}
                      </p>
                    </div>

                    <Button
                      variant={isReg ? 'secondary' : 'primary'}
                      size="sm"
                      fullWidth
                      onClick={() => toggleEventRegistration(ev.id, ev.title)}
                    >
                      {isReg ? 'RSVP Confirmed ✓' : 'Register RSVP'}
                    </Button>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Announcements Banner */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" /> Official Announcements
              </h3>
            </div>
            <div className="space-y-3">
              {announcements.map((an) => (
                <div key={an.id} className="p-3.5 rounded-xl bg-gray-900/60 border border-white/10 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{an.title}</span>
                    {an.priority === 'urgent' && <Badge variant="danger">Urgent</Badge>}
                  </div>
                  <p className="text-xs text-gray-300">{an.content}</p>
                  <span className="text-[10px] text-gray-500 self-end mt-1">{an.date}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column (1 Col wide on desktop) */}
        <div className="space-y-6">
          {/* Omnipresent Campus AI Assistant Widget */}
          <AIAssistantWidget />

          {/* Today's Canteen Pre-Order Widget (Replicating Design Reference Screen 3) */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Utensils className="w-4 h-4 text-rose-400" /> Today's Canteen Specials
              </h3>
              <button onClick={() => navigate(ROUTES.STUDENT.CANTEEN)} className="text-xs text-blue-400 hover:underline font-medium">
                Menu
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { title: 'Special Thali', price: '₹149', emoji: '🍱' },
                { title: 'Fresh Salad', price: '₹99', emoji: '🥗' },
                { title: 'Cold Coffee', price: '₹49', emoji: '☕' },
                { title: 'Chocolate Dessert', price: '₹79', emoji: '🍰' },
              ].map((item) => (
                <div key={item.title} className="p-3 rounded-xl bg-gray-900/80 border border-white/10 text-center flex flex-col items-center justify-center">
                  <span className="text-2xl mb-1">{item.emoji}</span>
                  <span className="text-xs font-bold text-gray-200">{item.title}</span>
                  <span className="text-xs font-mono text-blue-400 mt-0.5">{item.price}</span>
                </div>
              ))}
            </div>

            <Button
              variant="primary"
              fullWidth
              onClick={() => {
                addToast('Order placed! Pre-order code #CN-882 sent to your phone.', 'success');
              }}
            >
              Pre-Order Lunch Now
            </Button>
          </Card>

          {/* Live Campus Bus Telemetry Card */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Bus className="w-4 h-4 text-amber-400" /> Campus Bus Telemetry
              </h3>
              <Badge variant="success">On Time</Badge>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-gray-900/80 border border-white/10 space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>{busStatus.routeName}</span>
                  <span className="text-amber-400 font-mono">ETA: {busStatus.eta}</span>
                </div>
                <p className="text-gray-400 text-[11px]">Next Stop: {busStatus.currentStop}</p>
              </div>

              <ProgressBar
                value={22}
                max={40}
                label="Seat Availability"
                subtext={busStatus.occupancy}
                color="bg-amber-500"
              />

              <Button
                variant="secondary"
                size="sm"
                fullWidth
                icon={Navigation}
                onClick={() => navigate(ROUTES.STUDENT.BUS)}
              >
                Track Bus Live Map
              </Button>
            </div>
          </Card>

          {/* Digital Library Loans Overview */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" /> Library Loans ({librarySummary.booksBorrowed.length})
              </h3>
              <button onClick={() => navigate(ROUTES.STUDENT.LIBRARY)} className="text-xs text-blue-400 hover:underline font-medium">
                Catalog
              </button>
            </div>

            <div className="space-y-2 mb-3">
              {librarySummary.booksBorrowed.map((bk) => (
                <div key={bk.id} className="p-2.5 rounded-xl bg-gray-900/60 border border-white/10 text-xs flex justify-between items-center">
                  <div className="truncate max-w-[170px]">
                    <p className="font-bold text-gray-200 truncate">{bk.title}</p>
                    <p className="text-[10px] text-gray-400">Due: {bk.dueDate}</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold shrink-0">
                    {bk.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Student Activity Log */}
          <Card>
            <h3 className="text-sm font-bold text-white mb-3">Recent Activity</h3>
            <div className="space-y-3 text-xs">
              {recentActivity.map((act) => (
                <div key={act.id} className="flex items-start gap-2.5 border-l-2 border-blue-500/40 pl-3">
                  <div>
                    <p className="font-semibold text-gray-200">{act.title}</p>
                    <span className="text-[10px] text-gray-500">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
