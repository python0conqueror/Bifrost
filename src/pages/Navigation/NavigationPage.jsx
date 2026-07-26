import React, { useState } from 'react';
import { Navigation, MapPin, Clock, ArrowRight, Compass, Shield } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { buildingsMockData } from '../../mockData/buildingsData';
import { navigationService } from '../../services/digital-twin/digitalTwinServices';
import { useToast } from '../../components/feedback/Toast';

export const NavigationPage = () => {
  const [fromBldg, setFromBldg] = useState('bldg-1');
  const [toBldg, setToBldg] = useState('bldg-2');
  const [activeRoute, setActiveRoute] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { addToast } = useToast();

  const handleCalculateRoute = async (e) => {
    e.preventDefault();
    if (fromBldg === toBldg) {
      addToast('Source and destination buildings cannot be identical.', 'warning');
      return;
    }
    setIsCalculating(true);
    const route = await navigationService.getWayfindingRoute(fromBldg, toBldg);
    setActiveRoute(route);
    setIsCalculating(false);
    addToast('Turn-by-turn campus route calculated!', 'success');
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Navigation className="w-6 h-6 text-blue-400" /> Dedicated Campus Navigation & Wayfinding
          </h1>
          <p className="text-xs text-gray-400 mt-1">Outdoor walking routes and indoor floorplan directions</p>
        </div>
      </Card>

      {/* Route Planner Card */}
      <Card space-y-4>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Compass className="w-4 h-4 text-blue-400" /> Plan Campus Route
        </h3>

        <form onSubmit={handleCalculateRoute} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <Select
            label="Starting Location"
            value={fromBldg}
            onChange={setFromBldg}
            options={buildingsMockData.map((b) => ({ label: `${b.name} (${b.code})`, value: b.id }))}
          />

          <Select
            label="Destination Location"
            value={toBldg}
            onChange={setToBldg}
            options={buildingsMockData.map((b) => ({ label: `${b.name} (${b.code})`, value: b.id }))}
          />

          <Button type="submit" disabled={isCalculating} icon={ArrowRight} iconPosition="right">
            {isCalculating ? 'Calculating...' : 'Find Route'}
          </Button>
        </form>
      </Card>

      {/* Active Route Result */}
      {activeRoute && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 space-y-4 border-blue-500/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Badge variant="blue">Active Wayfinding Path</Badge>
                <span className="text-xs text-gray-300 font-mono">Distance: {activeRoute.distance}</span>
              </div>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> ETA: {activeRoute.walkingTime}
              </span>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Turn-by-Turn Instructions</span>
              <div className="space-y-3 border-l-2 border-blue-500 pl-4">
                {activeRoute.steps.map((step, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="text-xs font-bold text-white">Step {idx + 1}: {step.instruction}</p>
                    <span className="text-[10px] text-gray-400 font-mono">Segment Distance: {step.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card space-y-3 className="flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Route Summary</h4>
              <p className="text-xs text-gray-300">Destination Room: <strong className="text-blue-400 font-mono">{activeRoute.destinationRoom}</strong></p>
              <p className="text-xs text-gray-400 mt-1">Covered Walkway: <strong className="text-emerald-400">Available (85% Weather Protected)</strong></p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => addToast('AR Wayfinding Preview loaded on mobile.', 'info')}>
              Launch AR Wayfinding
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

export default NavigationPage;
