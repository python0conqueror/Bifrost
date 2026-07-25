import React, { useState, useEffect } from 'react';
import { Bus, Navigation, Clock, Users, MapPin, RefreshCw } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/data/DataIndicators';
import { busService } from '../../services/bus/busService';
import { useToast } from '../../components/feedback/Toast';

export const BusPage = () => {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const { addToast } = useToast();

  useEffect(() => {
    busService.getRoutes().then((data) => {
      setRoutes(data);
      if (data.length > 0) setSelectedRoute(data[0]);
    });
  }, []);

  const handleRefresh = () => {
    addToast('Bus telemetry refreshed with live GPS feeds.', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Bus className="w-6 h-6 text-amber-400" /> Campus Transit & Bus Tracking
          </h1>
          <p className="text-xs text-gray-400 mt-1">Real-time GPS bus positions, route schedules, and seat availability</p>
        </div>
        <Button size="sm" variant="secondary" icon={RefreshCw} onClick={handleRefresh}>
          Refresh Telemetry
        </Button>
      </Card>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route List Column */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Campus Routes</h3>
          {routes.map((rt) => {
            const isSelected = selectedRoute?.id === rt.id;
            return (
              <Card
                key={rt.id}
                hover
                onClick={() => setSelectedRoute(rt)}
                className={`transition-all ${isSelected ? 'border-amber-500/50 bg-amber-500/10' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{rt.name}</span>
                  <Badge variant={rt.status === 'On Time' ? 'success' : 'warning'}>{rt.status}</Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{rt.busNumber} • {rt.driver}</span>
                  <span className="font-mono text-amber-400 font-bold">ETA: {rt.eta}</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Selected Route Detailed View */}
        {selectedRoute && (
          <div className="lg:col-span-2 space-y-4">
            <Card className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h2 className="text-lg font-bold text-white">{selectedRoute.name}</h2>
                  <p className="text-xs text-gray-400">Assigned Fleet: {selectedRoute.busNumber} (Driver: {selectedRoute.driver})</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400">Live Speed</span>
                  <p className="text-sm font-mono font-bold text-amber-400">{selectedRoute.speed}</p>
                </div>
              </div>

              {/* Stop Progress Bar */}
              <div className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="text-gray-400">Current Stop:</span>
                    <p className="font-bold text-white flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {selectedRoute.currentStop}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400">Next Stop:</span>
                    <p className="font-bold text-amber-400 flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5" /> {selectedRoute.nextStop}
                    </p>
                  </div>
                </div>

                <ProgressBar
                  value={selectedRoute.occupancy}
                  max={selectedRoute.maxCapacity}
                  label="Seat Capacity"
                  subtext={`${selectedRoute.occupancy} / ${selectedRoute.maxCapacity} Seats Occupied`}
                  color="bg-amber-500"
                />
              </div>

              {/* Schedule Timetable */}
              <div>
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">Daily Departure Schedule</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedRoute.schedule.map((t, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-gray-900 border border-white/10 text-xs font-mono text-gray-300">
                      ⏰ {t}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusPage;
