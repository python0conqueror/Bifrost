import React from 'react';
import { X, Navigation, Calendar, DoorOpen, Clock, ShieldCheck, Wifi, Zap, PhoneCall, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../data/DataIndicators';
import { useTheme } from '../../context/ThemeContext';

export const BuildingInfoPanel = ({
  building,
  onClose,
  onOpenNavigation,
  onOpenRoomInspector,
  onOpenBooking,
}) => {
  const { theme } = useTheme();

  if (!building) return null;

  const occupancyPct = Math.round((building.occupancy / building.capacity) * 100);

  return (
    <Card className="h-full flex flex-col justify-between space-y-4 overflow-y-auto border-l border-white/15 bg-gray-900/95 backdrop-blur-2xl">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: building.color }} />
            <Badge variant="purple">{building.category}</Badge>
            <span className="text-xs font-mono text-gray-400">[{building.code}]</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-xl text-gray-400 hover:text-white hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-xl font-extrabold text-white tracking-tight">{building.name}</h2>
        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{building.description}</p>
      </div>

      {/* Live IoT & Occupancy Telemetry */}
      <div className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 space-y-3 text-xs">
        <ProgressBar
          value={building.occupancy}
          max={building.capacity}
          label="Live Occupancy"
          subtext={`${building.occupancy} / ${building.capacity} (${occupancyPct}%)`}
          color={occupancyPct > 80 ? 'bg-rose-500' : 'bg-blue-500'}
        />

        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <span className="text-gray-400 block">HVAC Status</span>
            <span className="font-bold text-emerald-400">{building.hvacStatus}</span>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <span className="text-gray-400 block">Network Grid</span>
            <span className="font-bold text-blue-400">{building.networkStatus}</span>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <span className="text-gray-400 block">Power Usage</span>
            <span className="font-bold text-amber-400">{building.powerUsage}</span>
          </div>
          <div className="p-2 rounded-xl bg-black/40 border border-white/5">
            <span className="text-gray-400 block">Security Status</span>
            <span className="font-bold text-purple-400">{building.securityStatus}</span>
          </div>
        </div>
      </div>

      {/* Departments & Hours */}
      <div className="space-y-2 text-xs">
        <div className="flex items-center gap-2 text-gray-300">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span>Opening Hours: <strong className="text-white">{building.openingHours}</strong></span>
        </div>
        <div className="flex items-center gap-2 text-gray-300">
          <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
          <span>Emergency: <strong className="text-white">{building.emergencyContact}</strong></span>
        </div>
        <div className="pt-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Departments</span>
          <div className="flex flex-wrap gap-1">
            {building.departments.map((d, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-gray-800 border border-white/10 text-[10px] text-gray-300">
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
        <Button variant="primary" size="sm" icon={Navigation} onClick={() => onOpenNavigation(building)}>
          Navigate
        </Button>
        <Button variant="secondary" size="sm" icon={DoorOpen} onClick={() => onOpenRoomInspector(building)}>
          View Rooms ({building.floors} Floors)
        </Button>
      </div>
    </Card>
  );
};

export default BuildingInfoPanel;
