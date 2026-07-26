export const adminMockData = {
  profile: {
    name: 'Dr. Sarah Mitchell',
    title: 'Campus Director • Super Admin',
    role: 'Admin',
  },
  stats: [
    { title: 'Total Users', value: '12,458', change: '+2.4% this week', trend: 'up', subtitle: '10.2K Students • 1.4K Faculty • 800 Visitors' },
    { title: 'Active Now', value: '8,231', change: 'Live Telemetry', trend: 'up', subtitle: 'Across 142 campus buildings' },
    { title: 'Open Tickets', value: '47', change: '3 critical', trend: 'down', subtitle: 'Facilities & Security Maintenance' },
    { title: 'System Health', value: '99.9%', change: 'Uptime', trend: 'up', subtitle: 'Tier-3 Datacenter Active' },
  ],
  userManagement: [
    { id: 'u-1', name: 'Alex Johnson', role: 'Student', status: 'active', lastActive: 'Just now', avatar: null },
    { id: 'u-2', name: 'Prof. R. Kumar', role: 'Faculty', status: 'active', lastActive: '5 min ago', avatar: null },
    { id: 'u-3', name: 'James Carter', role: 'Visitor', status: 'limited', lastActive: '12 min ago', avatar: null },
    { id: 'u-4', name: 'M. Rathore', role: 'Staff', status: 'blocked', lastActive: '2 hrs ago', avatar: null },
  ],
  maintenanceQueue: [
    {
      id: 'mq-1',
      title: 'Unauthorized Access — Block D',
      category: 'Security Alert',
      actionText: 'Review',
      priority: 'critical',
    },
    {
      id: 'mq-2',
      title: 'HVAC Failure — Bldg 7, Floor 2',
      category: 'Facilities',
      actionText: 'Assign',
      priority: 'high',
    },
    {
      id: 'mq-3',
      title: 'Wi-Fi Down — Library 3F',
      category: 'IT Infrastructure',
      actionText: 'View',
      priority: 'medium',
    },
  ],
  rbacPermissions: [
    { role: 'Student', zones: '5 zones', percentage: 35, color: 'bg-blue-500' },
    { role: 'Faculty', zones: '11 zones', percentage: 75, color: 'bg-purple-500' },
    { role: 'Visitor', zones: '2 zones', percentage: 15, color: 'bg-orange-500' },
    { role: 'Admin', zones: 'All zones', percentage: 100, color: 'bg-violet-500' },
  ],
  analytics: {
    roomUtilization: '94%',
    energySaved: '32%',
    bookingsToday: '248',
    conflicts: '0',
    chartData: [
      { name: 'Mon', footfall: 6200, energy: 380, occupancy: 72 },
      { name: 'Tue', footfall: 7800, energy: 410, occupancy: 84 },
      { name: 'Wed', footfall: 8500, energy: 430, occupancy: 91 },
      { name: 'Thu', footfall: 8231, energy: 410, occupancy: 88 },
      { name: 'Fri', footfall: 7900, energy: 390, occupancy: 80 },
      { name: 'Sat', footfall: 3200, energy: 220, occupancy: 40 },
    ],
  },
  aiSuggestion: {
    text: 'Room 105 is unused Friday PM. Reschedule the dept meeting there to free up Auditorium A1.',
    actionText: 'Accept Recommendation',
  },
};
