import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Clock,
  BookOpen,
  Calendar,
  Sparkles,
  CheckCircle2,
  FileText,
  Megaphone,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/data/DataIndicators';
import AIAssistantWidget from '../../components/ai/AIAssistantWidget';
import { facultyService } from '../../services/dashboard/dashboardServices';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';

export const FacultyDashboard = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    facultyService.getDashboardData().then(setData);
  }, []);

  if (!data) return null;

  const quickActions = [
    { label: 'Take Attendance', path: ROUTES.FACULTY.STUDENTS, icon: Users },
    { label: 'Upload Notes', path: ROUTES.FACULTY.CLASSES, icon: FileText },
    { label: 'Book Room', path: ROUTES.FACULTY.BOOKINGS, icon: Calendar },
    { label: 'Post Notice', path: ROUTES.FACULTY.ANNOUNCEMENTS, icon: Megaphone },
    { label: 'Digital Twin', path: ROUTES.FACULTY.MAP, icon: Sparkles },
    { label: 'Library', path: ROUTES.FACULTY.RESOURCES, icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Faculty Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-gray-900/60 border-purple-500/20 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">FACULTY WORKSPACE</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-400">{data.profile.department}</span>
              </div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                Welcome, {data.profile.name} 👋
              </h1>
              <p className="text-xs text-gray-300 mt-1">
                {data.profile.title} • ID: <span className="font-mono text-purple-300">{data.profile.facultyId}</span>
              </p>
            </div>

            <Button
              variant="primary"
              icon={Sparkles}
              onClick={() => navigate(ROUTES.FACULTY.MAP)}
              className="bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-500/20 border-purple-400/30"
            >
              Faculty Digital Twin
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* 2. Quick Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.stats.map((st, i) => (
          <StatCard
            key={st.title}
            title={st.title}
            value={st.value}
            change={st.change}
            trend={st.trend}
            subtitle={st.subtitle}
            icon={i === 0 ? Clock : i === 1 ? FileText : i === 2 ? Sparkles : GraduationCap}
            iconBg="bg-purple-500/10 text-purple-400 border-purple-500/20"
          />
        ))}
      </div>

      {/* 3. Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Teaching Schedule */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-400" /> Today's Lecture Schedule
              </h3>
              <Badge variant="purple">4 Lectures</Badge>
            </div>

            <div className="space-y-3">
              {data.teachingSchedule.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    item.status === 'Active Now'
                      ? 'bg-purple-500/15 border-purple-500/40 shadow-lg shadow-purple-500/10'
                      : 'bg-gray-900/60 border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-purple-400">{item.time}</span>
                    <h4 className="text-sm font-bold text-white mt-0.5">{item.course}</h4>
                    <p className="text-xs text-gray-400">{item.room} • {item.students} Enrolled Students</p>
                  </div>
                  <Badge variant={item.status === 'Active Now' ? 'purple' : item.status === 'Completed' ? 'success' : 'neutral'}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Student Attendance Overview */}
          <Card>
            <h3 className="text-base font-bold text-white mb-4">Student Attendance Overview</h3>
            <div className="space-y-4">
              {data.attendanceSummary.map((att) => (
                <ProgressBar
                  key={att.course}
                  value={att.percentage}
                  max={100}
                  label={att.course}
                  subtext={`${att.percentage}% Average Attendance (${att.totalStudents} Students)`}
                  color="bg-purple-500"
                />
              ))}
            </div>
          </Card>

          {/* Quick Actions Shortcuts */}
          <Card>
            <h3 className="text-base font-bold text-white mb-4">Faculty Shortcuts</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.label}
                    onClick={() => navigate(act.path)}
                    className="p-3 rounded-2xl glass-card border border-white/10 hover:border-purple-500/30 flex items-center gap-3 transition-all hover:bg-purple-500/10"
                  >
                    <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-gray-200">{act.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right 1 Col */}
        <div className="space-y-6">
          <AIAssistantWidget />

          {/* Pending Assignment Reviews */}
          <Card space-y-3>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-400" /> Pending Evaluations
            </h3>
            <div className="space-y-3">
              {data.pendingEvaluations.map((ev) => (
                <div key={ev.id} className="p-3 rounded-xl bg-gray-900/70 border border-white/10 space-y-1">
                  <h4 className="text-xs font-bold text-gray-200">{ev.title}</h4>
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Submitted: {ev.submitted}</span>
                    <span className="text-amber-400 font-mono">Due: {ev.deadline}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    fullWidth
                    onClick={() => addToast(`Opening grading portal for ${ev.title}...`, 'info')}
                    className="mt-2 text-xs py-1"
                  >
                    Grade Submissions
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
