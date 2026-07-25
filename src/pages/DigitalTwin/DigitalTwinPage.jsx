import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Zap, Shield, Wifi, Users, Layers, Activity } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/Input';

import CampusMap from '../../components/digital-twin/CampusMap';
import BuildingInfoPanel from '../../components/digital-twin/BuildingInfoPanel';
import RoomInspector from '../../components/digital-twin/RoomInspector';
import NavigationPanel from '../../components/digital-twin/NavigationPanel';
import MapToolbar from '../../components/digital-twin/MapToolbar';

import {
  buildingService,
  navigationService,
  digitalTwinService,
} from '../../services/digital-twin/digitalTwinServices';
import { useToast } from '../../components/feedback/Toast';
import { useTheme } from '../../context/ThemeContext';

export const DigitalTwinPage = () => {
  const [buildings, setBuildings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [activeRoute, setActiveRoute] = useState(null);
  const [isRoomInspectorOpen, setIsRoomInspectorOpen] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const { theme } = useTheme();
  const { addToast } = useToast();

  const categories = ['All', 'Academic', 'Research', 'Events', 'Dining & Recreation', 'Administrative'];

  useEffect(() => {
    buildingService.getBuildings(searchQuery, selectedCategory).then(setBuildings);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    digitalTwinService.getLiveMetrics().then(setLiveMetrics);
  }, []);

  const handleSelectBuilding = (bldg) => {
    setSelectedBuilding(bldg);
  };

  const handleStartNavigation = async (targetBldg) => {
    // Navigate from Central Library (bldg-1) to target building
    const route = await navigationService.getWayfindingRoute('bldg-1', targetBldg.id);
    setActiveRoute(route);
    addToast(`Wayfinding path calculated to ${targetBldg.name} (${route.walkingTime} walk).`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">DIGITAL TWIN OPERATIONAL</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-400" /> Smart Campus Digital Twin
          </h1>
          <p className="text-xs text-gray-400 mt-1">Real-time IoT building telemetry, room availability, and campus wayfinding</p>
        </div>

        {/* Live Campus Telemetry Pill Bar */}
        {liveMetrics && (
          <div className="flex items-center gap-3 bg-gray-900/90 border border-white/10 p-2.5 rounded-2xl text-xs backdrop-blur-xl">
            <div className="flex items-center gap-1.5 px-2">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              <span>Occ: <strong className="text-white">{liveMetrics.occupancyPercentage}%</strong></span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1.5 px-2">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono text-gray-200">{liveMetrics.powerConsumption}</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="flex items-center gap-1.5 px-2">
              <Wifi className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-gray-200">{liveMetrics.networkBandwidth}</span>
            </div>
          </div>
        )}
      </Card>

      {/* Main Digital Twin Grid (3 Column System) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[640px]">
        {/* Left Column: Search & IoT Status (3 Cols) */}
        <div className="lg:col-span-3 space-y-4 flex flex-col justify-between">
          <Card className="space-y-3">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search buildings, labs..."
            />

            <div className="flex flex-wrap gap-1">
              {categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  active={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                />
              ))}
            </div>
          </Card>

          {/* Building Directory List */}
          <Card className="flex-1 overflow-y-auto space-y-2 max-h-80 lg:max-h-none">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Campus Buildings ({buildings.length})</h4>
            {buildings.map((b) => (
              <div
                key={b.id}
                onClick={() => handleSelectBuilding(b)}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                  selectedBuilding?.id === b.id
                    ? 'bg-blue-500/20 text-white border-blue-500/40 font-bold'
                    : 'bg-gray-900/60 text-gray-300 border-white/10 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                  <span className="truncate">{b.name}</span>
                </div>
                <span className="text-[10px] font-mono text-gray-400">{b.code}</span>
              </div>
            ))}
          </Card>
        </div>

        {/* Center Column: Interactive Map Engine Canvas (6 Cols or 9 Cols) */}
        <div className={`space-y-4 relative flex flex-col ${selectedBuilding ? 'lg:col-span-6' : 'lg:col-span-9'}`}>
          {/* Map Toolbar Overlay */}
          <div className="absolute top-4 right-4 z-30">
            <MapToolbar
              zoomLevel={zoomLevel}
              onZoomIn={() => setZoomLevel((z) => Math.min(z + 0.15, 1.4))}
              onZoomOut={() => setZoomLevel((z) => Math.max(z - 0.15, 0.7))}
              onResetView={() => setZoomLevel(1)}
            />
          </div>

          {/* Interactive Map Component Container */}
          <div className="flex-1 min-h-[450px]">
            <CampusMap
              buildings={buildings}
              selectedBuilding={selectedBuilding}
              onSelectBuilding={handleSelectBuilding}
              navigationRoute={activeRoute}
              zoomLevel={zoomLevel}
            />
          </div>

          {/* Active Navigation Wayfinding Panel */}
          {activeRoute && (
            <NavigationPanel route={activeRoute} onClose={() => setActiveRoute(null)} />
          )}
        </div>

        {/* Right Column: Building Details Panel (3 Cols) */}
        {selectedBuilding && (
          <div className="lg:col-span-3 h-full">
            <BuildingInfoPanel
              building={selectedBuilding}
              onClose={() => setSelectedBuilding(null)}
              onOpenNavigation={handleStartNavigation}
              onOpenRoomInspector={() => setIsRoomInspectorOpen(true)}
            />
          </div>
        )}
      </div>

      {/* Room Inspector Modal */}
      <RoomInspector
        building={selectedBuilding}
        isOpen={isRoomInspectorOpen}
        onClose={() => setIsRoomInspectorOpen(false)}
      />
    </div>
  );
};

export default DigitalTwinPage;
