import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ticket,
  MapPin,
  Compass,
  PhoneCall,
  Navigation,
  Calendar,
  Clock,
  Bell,
  ShieldAlert,
  Info,
} from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { visitorService } from '../../services/dashboard/dashboardServices';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../config/routes';

export const VisitorDashboard = () => {
  const [data, setData] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    visitorService.getDashboardData().then(setData);
  }, []);

  if (!data) return null;

  // Visitor-only Quick Actions (Parking, AI Assistant, and Services removed per requirements)
  const quickActions = [
    { label: 'Request Gate Pass', path: ROUTES.VISITOR.VISITOR_PASS, icon: Ticket },
    { label: 'Campus Map', path: ROUTES.VISITOR.CAMPUS_MAP, icon: Navigation },
    { label: 'Indoor Navigation', path: ROUTES.VISITOR.NAVIGATION, icon: MapPin },
    { label: 'Public Events', path: ROUTES.VISITOR.EVENTS, icon: Calendar },
    { label: 'Visitor Profile', path: ROUTES.VISITOR.PROFILE, icon: Compass },
    { label: 'Guest Emergency', path: ROUTES.VISITOR.CAMPUS_GUIDE, icon: PhoneCall },
  ];

  // Visitor-only Notifications List
  const visitorNotifications = [
    { id: 1, title: 'Visitor Pass Status', message: 'Gate pass request VP-2026-9913 is pending administration review.', time: '10 mins ago', type: 'info' },
    { id: 2, title: 'Campus Security Advisory', message: 'Please wear or display your digital visitor pass at all checkpoints.', time: '30 mins ago', type: 'warning' },
    { id: 3, title: 'Public Event Today', message: 'Annual Robotics & Tech Summit starts at 2:00 PM in the Main Auditorium.', time: '2 hours ago', type: 'info' },
    { id: 4, title: 'Campus Gate Hours', message: 'Main Visitor Gate 1 remains open until 8:00 PM for guest exits.', time: 'Today', type: 'info' },
  ];

  const visitorName = user?.name || data.profile.name;

  return (
    <div className="space-y-6">
      {/* 1. Visitor Welcome Banner (Profile Reactive Sync) */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden bg-gradient-to-r from-orange-950/40 via-amber-950/30 to-gray-900/60 border-orange-500/20 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">GUEST VISITOR PORTAL</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-400">{data.profile.organization}</span>
              </div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                Welcome to BIFROST, {visitorName} 👋
              </h1>
              <p className="text-xs text-gray-300 mt-1">
                Active Gate Pass: <span className="font-mono text-orange-400 font-bold">{data.profile.passId}</span> • Valid: {data.profile.validUntil}
              </p>
            </div>

            <Button
              variant="primary"
              icon={Navigation}
              onClick={() => navigate(ROUTES.VISITOR.CAMPUS_MAP)}
              className="bg-orange-600 hover:bg-orange-500 shadow-lg shadow-orange-500/20 border-orange-400/30"
            >
              Explore Campus Map
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* 2. Visitor Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Gate Pass"
          value={data.profile.passId}
          subtitle="Gate 1 Checkpoint"
          icon={Ticket}
          iconBg="bg-orange-500/10 text-orange-400 border-orange-500/20"
        />
        <StatCard
          title="Pass Validity"
          value={data.profile.validUntil}
          subtitle="Guest Clearance"
          icon={Clock}
          iconBg="bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
        />
        <StatCard
          title="Campus Open Buildings"
          value="14/16"
          subtitle="Public Visitor Access"
          icon={MapPin}
          iconBg="bg-blue-500/10 text-blue-400 border-blue-500/20"
        />
        <StatCard
          title="Public Events Today"
          value="3 Events"
          subtitle="Open for Registration"
          icon={Calendar}
          iconBg="bg-purple-500/10 text-purple-400 border-purple-500/20"
        />
      </div>

      {/* 3. Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Digital Visitor Gate Pass Card */}
          <Card className="border-orange-500/30 bg-orange-950/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Ticket className="w-5 h-5 text-orange-400" />
                <h3 className="text-base font-bold text-white">Digital Gate Pass Ticket</h3>
              </div>
              <Badge variant="orange">Verified Guest</Badge>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-gray-900/90 border border-white/10">
              <div className="w-32 h-32 bg-white p-2 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                <div className="w-full h-full border-4 border-black border-dashed flex items-center justify-center font-mono font-bold text-black text-xs text-center">
                  QR PASS<br />{data.profile.passId}
                </div>
              </div>

              <div className="space-y-2 text-xs flex-1">
                <h4 className="text-sm font-bold text-white">{visitorName}</h4>
                <p className="text-gray-400">Organization: <span className="text-gray-200">{data.profile.organization}</span></p>
                <p className="text-gray-400">Entry Checkpoint: <span className="text-orange-400 font-bold">{data.profile.gateEntry}</span></p>
                <p className="text-gray-400">Validity: <span className="text-emerald-400 font-mono">{data.profile.validUntil}</span></p>
              </div>
            </div>
          </Card>

          {/* Visitor Quick Actions */}
          <Card>
            <h3 className="text-base font-bold text-white mb-4">Visitor Actions & Shortcuts</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    onClick={() => navigate(act.path)}
                    className="p-3 rounded-2xl glass-card border border-white/10 hover:border-orange-500/30 flex items-center gap-3 transition-all hover:bg-orange-500/10 text-left"
                  >
                    <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-gray-200">{act.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right 1 Col: Visitor-only Notifications & Security Helpdesk */}
        <div className="space-y-6">
          {/* Visitor-only Notifications Card */}
          <Card space-y-3>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2.5">
              <Bell className="w-4 h-4 text-orange-400" /> Visitor Announcements & Security
            </h3>

            <div className="space-y-2.5">
              {visitorNotifications.map((notif) => (
                <div key={notif.id} className="p-3 rounded-xl bg-gray-900/80 border border-white/10 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      {notif.type === 'warning' ? <ShieldAlert className="w-3.5 h-3.5 text-amber-400" /> : <Info className="w-3.5 h-3.5 text-orange-400" />}
                      {notif.title}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">{notif.time}</span>
                  </div>
                  <p className="text-gray-300 text-[11px] leading-relaxed">{notif.message}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Visitor Emergency Helpdesk */}
          <Card space-y-3>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-orange-400" /> Guest Emergency Contacts
            </h3>
            <div className="space-y-2">
              {data.emergencyContacts.map((c, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-gray-900/70 border border-white/10 flex justify-between items-center text-xs">
                  <span className="text-gray-300 font-medium">{c.label}</span>
                  <span className="font-mono text-orange-400 font-bold">{c.phone}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VisitorDashboard;
