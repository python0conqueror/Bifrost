import React from 'react';
import { EmptyState } from '../components/data/DataIndicators';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { useTheme } from '../context/ThemeContext';
import { Layout } from 'lucide-react';

export const PlaceholderPage = ({ title, description, icon: Icon = Layout }) => {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl border ${theme.badgeBg}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">{title}</h1>
              <Badge variant="info">{theme.name}</Badge>
            </div>
            <p className="text-xs text-gray-400 mt-1">{description}</p>
          </div>
        </div>
      </Card>

      {/* Empty State Navigation Test Placeholder */}
      <EmptyState
        title={`${title} Module Scaffolded`}
        description="Navigation route is fully active and functional in the BIFROST Smart Campus OS framework. Feature business logic will be implemented in upcoming steps."
        icon={Icon}
      />
    </div>
  );
};

export default PlaceholderPage;
