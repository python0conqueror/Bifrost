import React from 'react';
import { BarChart3, TrendingUp, Zap, Users, Shield, Cpu } from 'lucide-react';
import { Card, StatCard } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LineChart, BarChart } from '../../components/charts/Charts';
import { ProgressBar } from '../../components/data/DataIndicators';

export const AdminAnalyticsPage = () => {
  const footfallData = [
    { name: '08:00', footfall: 320, energy: 45 },
    { name: '10:00', footfall: 890, energy: 78 },
    { name: '12:00', footfall: 1450, energy: 110 },
    { name: '14:00', footfall: 1320, energy: 95 },
    { name: '16:00', footfall: 980, energy: 82 },
    { name: '18:00', footfall: 640, energy: 60 },
    { name: '20:00', footfall: 210, energy: 35 },
  ];

  const zoneOccupancy = [
    { zone: 'Academic Wing A', percentage: 88, details: '440 / 500 Seats' },
    { zone: 'Central Library', percentage: 68, details: '340 / 500 Seats' },
    { zone: 'Science & Engineering Labs', percentage: 92, details: '230 / 250 Seats' },
    { zone: 'Student Center & Canteen', percentage: 75, details: '300 / 400 Seats' },
    { zone: 'Innovation Incubator Hub', percentage: 60, details: '150 / 250 Seats' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-purple-400" /> BIFROST Campus Analytics & Telemetry
          </h1>
          <p className="text-xs text-gray-400 mt-1">Real-time footfall metrics, IoT node performance, and energy consumption intelligence</p>
        </div>
        <Badge variant="purple" className="px-3 py-1">Telemetry Stream Active</Badge>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Peak Daily Footfall" value="1,450" change="+12%" trend="up" subtitle="12:00 PM Peak" icon={Users} iconBg="bg-purple-500/10 text-purple-400" />
        <StatCard title="Average Energy Usage" value="410 kWh" change="-5%" trend="down" subtitle="Solar Grid Sync" icon={Zap} iconBg="bg-amber-500/10 text-amber-400" />
        <StatCard title="IoT Sensor Uptime" value="99.94%" change="+0.1%" trend="up" subtitle="1,240 Mesh Nodes" icon={Cpu} iconBg="bg-emerald-500/10 text-emerald-400" />
        <StatCard title="Security Gate Throughput" value="3,820" change="+8%" trend="up" subtitle="Daily Gate Scans" icon={Shield} iconBg="bg-blue-500/10 text-blue-400" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card space-y-3>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" /> Hourly Campus Footfall Trend
            </h3>
            <span className="text-xs font-mono text-purple-300">Live Scans</span>
          </div>
          <LineChart data={footfallData} dataKey="footfall" color="#A855F7" height={240} />
        </Card>

        <Card space-y-3>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" /> Building Energy Consumption (kWh)
            </h3>
            <span className="text-xs font-mono text-amber-300">Smart Meter Grid</span>
          </div>
          <BarChart data={footfallData} dataKey="energy" color="#F59E0B" height={240} />
        </Card>
      </div>

      {/* Zone Occupancy Breakdown */}
      <Card space-y-4>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Cpu className="w-4 h-4 text-purple-400" /> Live Zone Occupancy & Capacity Utilization
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {zoneOccupancy.map((zone) => (
            <div key={zone.zone} className="p-4 rounded-2xl bg-gray-900 border border-white/10 space-y-2">
              <ProgressBar
                value={zone.percentage}
                max={100}
                label={zone.zone}
                subtext={zone.details}
                color={zone.percentage > 85 ? 'bg-rose-500' : zone.percentage > 70 ? 'bg-amber-500' : 'bg-purple-500'}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminAnalyticsPage;
