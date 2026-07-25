import React from 'react';
import {
  ResponsiveContainer,
  LineChart as ReLineChart,
  Line,
  AreaChart as ReAreaChart,
  Area,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Card } from '../ui/Card';

const customTooltipStyle = {
  backgroundColor: 'rgba(11, 15, 25, 0.95)',
  borderColor: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '12px',
  color: '#F3F4F6',
  fontSize: '12px',
};

export const LineChart = ({ title, data = [], dataKey = 'value', xAxisKey = 'name', color = '#3B82F6', height = 220 }) => (
  <Card>
    {title && <h4 className="text-sm font-bold text-gray-100 mb-4">{title}</h4>}
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <ReLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey={xAxisKey} stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <Tooltip contentStyle={customTooltipStyle} />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} dot={{ r: 4, fill: color }} />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export const AreaChart = ({ title, data = [], dataKey = 'value', xAxisKey = 'name', color = '#A855F7', height = 220 }) => (
  <Card>
    {title && <h4 className="text-sm font-bold text-gray-100 mb-4">{title}</h4>}
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <ReAreaChart data={data}>
          <defs>
            <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey={xAxisKey} stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <Tooltip contentStyle={customTooltipStyle} />
          <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={1} fill={`url(#grad-${dataKey})`} strokeWidth={2} />
        </ReAreaChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export const BarChart = ({ title, data = [], dataKey = 'value', xAxisKey = 'name', color = '#3B82F6', height = 220 }) => (
  <Card>
    {title && <h4 className="text-sm font-bold text-gray-100 mb-4">{title}</h4>}
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <ReBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey={xAxisKey} stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
          <Tooltip contentStyle={customTooltipStyle} />
          <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} />
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export const DonutChart = ({ title, data = [], colors = ['#3B82F6', '#A855F7', '#F97316', '#10B981'], height = 220 }) => (
  <Card>
    {title && <h4 className="text-sm font-bold text-gray-100 mb-4">{title}</h4>}
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <RePieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke="rgba(0,0,0,0.5)" />
            ))}
          </Pie>
          <Tooltip contentStyle={customTooltipStyle} />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export const PieChart = DonutChart;

export default LineChart;
