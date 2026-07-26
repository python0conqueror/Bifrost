import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Users,
  Building,
  Activity,
  AlertTriangle,
  Zap,
  BarChart3,
  Lock,
  Sparkles,
  CheckCircle2,
  MoreVertical,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Table, TableRow, TableCell } from '../../components/data/Table';
import { ProgressBar } from '../../components/data/DataIndicators';
import { LineChart } from '../../components/charts/Charts';
import AIAssistantWidget from '../../components/ai/AIAssistantWidget';
import { adminService } from '../../services/dashboard/dashboardServices';
import { useToast } from '../../components/feedback/Toast';
import { ROUTES } from '../../config/routes';

export const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    adminService.getDashboardData().then(setData);
  }, []);

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* 1. Admin Command Center Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden bg-gradient-to-r from-purple-950/50 via-indigo-950/40 to-gray-900/60 border-purple-500/30 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">OPERATIONS COMMAND CENTER</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-400">Smart Campus OS v4.2</span>
              </div>
              <h1 className="text-3xl font-black text-white tracking-tight">
                Campus Operations Center
              </h1>
              <p className="text-xs text-gray-300 mt-1">
                {data.profile.name} • <span className="text-purple-300 font-medium">{data.profile.title}</span>
              </p>
            </div>

            <Button
              variant="primary"
              icon={Sparkles}
              onClick={() => navigate(ROUTES.ADMIN.MAP)}
              className="bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-500/20 border-purple-400/30"
            >
              Control Digital Twin
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* 2. Stat Cards Grid (4 Primary Stat Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.stats.map((st, i) => (
          <StatCard
            key={st.title}
            title={st.title}
            value={st.value}
            change={st.change}
            trend={st.trend}
            subtitle={st.subtitle}
            icon={i === 0 ? Users : i === 1 ? Activity : i === 2 ? AlertTriangle : Zap}
            iconBg="bg-purple-500/10 text-purple-400 border-purple-500/20"
          />
        ))}
      </div>

      {/* 3. AI Optimization Suggestion Banner (Matching screen reference) */}
      <Card className="border-blue-500/30 bg-blue-950/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-300 uppercase tracking-wider">AI Optimization Alert</h4>
            <p className="text-xs text-white font-medium mt-0.5">{data.aiSuggestion.text}</p>
          </div>
        </div>
        <Button
          size="sm"
          onClick={() => addToast('AI schedule optimization applied to Room 105.', 'success')}
          className="bg-blue-600 hover:bg-blue-500 shrink-0"
        >
          {data.aiSuggestion.actionText}
        </Button>
      </Card>

      {/* 4. Main Admin Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: User Management Table & Telemetry Chart */}
        <div className="lg:col-span-8 space-y-6">
          {/* User Management Table (Matching Screen 4) */}
          <Card space-y-4>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" /> User & Access Management
                </h3>
                <p className="text-xs text-gray-400">Live active sessions & RBAC roles</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => navigate(ROUTES.ADMIN.USERS)}>
                View All Users
              </Button>
            </div>

            <Table headers={['User Name', 'Role', 'Status', 'Last Active', 'Actions']}>
              {data.userManagement.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-bold text-white">{u.name}</TableCell>
                  <TableCell>
                    <Badge variant={u.role === 'Admin' ? 'purple' : u.role === 'Faculty' ? 'info' : u.role === 'Visitor' ? 'orange' : 'neutral'}>
                      {u.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`text-xs font-semibold capitalize ${u.status === 'active' ? 'text-emerald-400' : u.status === 'limited' ? 'text-amber-400' : 'text-rose-400'}`}>
                      ● {u.status}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-gray-400">{u.lastActive}</TableCell>
                  <TableCell className="text-right">
                    <button className="p-1 text-gray-400 hover:text-white">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </Table>
          </Card>

          {/* Campus Footfall Telemetry Chart */}
          <Card space-y-3>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-purple-400" /> Campus Load & Footfall Telemetry
              </h3>
              <Badge variant="purple">Live Data</Badge>
            </div>

            <LineChart
              data={data.analytics.chartData}
              dataKey="footfall"
              color="#A855F7"
              height={220}
            />
          </Card>
        </div>

        {/* Right 4 Cols: Maintenance Queue & RBAC Permissions */}
        <div className="lg:col-span-4 space-y-6">
          <AIAssistantWidget />

          {/* Maintenance Queue Card (Matching Screen 5) */}
          <Card space-y-3>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400" /> Maintenance Queue
              </h3>
              <Badge variant="danger">{data.maintenanceQueue.length} Alerts</Badge>
            </div>

            <div className="space-y-3">
              {data.maintenanceQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-gray-900/80 border border-white/10 space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-purple-400 uppercase">{item.category}</span>
                    <h4 className="text-xs font-bold text-white mt-0.5">{item.title}</h4>
                  </div>
                  <Button
                    size="sm"
                    variant={item.priority === 'critical' ? 'danger' : 'secondary'}
                    fullWidth
                    onClick={() => addToast(`Reviewing alert: ${item.title}`, 'info')}
                    className="text-xs py-1"
                  >
                    {item.actionText}
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* RBAC Zone Access Progress Bars */}
          <Card space-y-3>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-400" /> RBAC Zone Permissions
            </h3>

            <div className="space-y-3">
              {data.rbacPermissions.map((rbac) => (
                <ProgressBar
                  key={rbac.role}
                  value={rbac.percentage}
                  max={100}
                  label={rbac.role}
                  subtext={rbac.zones}
                  color={rbac.color}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
