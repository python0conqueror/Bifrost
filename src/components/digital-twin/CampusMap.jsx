import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const CampusMap = ({
  buildings = [],
  selectedBuilding,
  onSelectBuilding,
  navigationRoute,
  zoomLevel = 1,
}) => {
  const { theme } = useTheme();

  // Helper map positioning for standard building IDs
  const buildingCoordinates = {
    'bldg-1': { x: 700, y: 160, labelX: '70%', labelY: '24%' }, // Central Library
    'bldg-2': { x: 530, y: 160, labelX: '53%', labelY: '24%' }, // Engineering Block
    'bldg-3': { x: 700, y: 310, labelX: '70%', labelY: '47%' }, // Innovation Hub
    'bldg-4': { x: 420, y: 310, labelX: '42%', labelY: '47%' }, // Main Auditorium
    'bldg-5': { x: 530, y: 460, labelX: '53%', labelY: '70%' }, // Student Center & Cafeteria
    'bldg-6': { x: 420, y: 160, labelX: '42%', labelY: '24%' }, // Sports Complex
    'bldg-7': { x: 530, y: 310, labelX: '53%', labelY: '47%' }, // Admin Building
  };

  return (
    <div className="relative w-full h-full min-h-[550px] bg-[#090D16] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center select-none group">
      {/* Interactive Map Canvas Container with Zoom/Scale transform */}
      <motion.div
        animate={{ scale: zoomLevel }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full flex items-center justify-center p-2"
      >
        <svg viewBox="0 0 1000 650" className="w-full h-full rounded-2xl">
          <defs>
            {/* Ambient Gradients */}
            <linearGradient id="lawnGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#062e1e" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#0b422a" stopOpacity="0.7" />
            </linearGradient>

            <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.6" />
            </linearGradient>

            <radialGradient id="fountainGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#0284c7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
            </radialGradient>

            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>
          </defs>

          {/* Grid Background */}
          <rect width="1000" height="650" fill="url(#grid)" />

          {/* Green Lawns & Quads */}
          {/* Central Lawn Quad */}
          <rect x="350" y="90" width="380" height="440" rx="30" fill="url(#lawnGradient)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2" />
          
          {/* North West Sports Quad */}
          <rect x="80" y="80" width="230" height="230" rx="20" fill="url(#lawnGradient)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.5" />

          {/* South West Water Park Lawn */}
          <rect x="80" y="340" width="230" height="210" rx="20" fill="url(#lawnGradient)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.5" />

          {/* South East Parking & Lawn */}
          <rect x="750" y="340" width="180" height="210" rx="20" fill="url(#lawnGradient)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.5" />

          {/* Sports Track & Field (North-West) */}
          <rect x="110" y="100" width="170" height="90" rx="45" fill="none" stroke="#f43f5e" strokeWidth="4" />
          <rect x="135" y="120" width="120" height="50" rx="25" fill="#047857" fillOpacity="0.5" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
          
          {/* Tennis / Basketball Courts */}
          <rect x="110" y="210" width="80" height="75" rx="6" fill="#1e3a8a" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="200" y="210" width="80" height="75" rx="6" fill="#1e3a8a" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" />

          {/* Organic Water Body / Pond (South-West) */}
          <path
            d="M 120,480 C 140,420 220,410 260,460 C 290,500 240,540 180,530 C 130,520 100,500 120,480 Z"
            fill="url(#waterGradient)"
            stroke="#0284c7"
            strokeWidth="2"
          />
          {/* Fountain Circular Quad (Center) */}
          <circle cx="530" cy="310" r="45" fill="url(#fountainGlow)" />
          <circle cx="530" cy="310" r="20" fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="530" cy="310" r="6" fill="#e0f2fe" />

          {/* Parking Stall Area (South-East) */}
          <g>
            <rect x="770" y="440" width="140" height="90" rx="8" fill="#1f2937" fillOpacity="0.8" stroke="#4b5563" strokeWidth="1.5" />
            {/* Parking Stall Lines */}
            <path d="M 785 450 L 785 520 M 805 450 L 805 520 M 825 450 L 825 520 M 845 450 L 845 520 M 865 450 L 865 520 M 885 450 L 885 520" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 4" />
          </g>

          {/* Main Road Network */}
          <g>
            {/* Perimeter Main Ring Road */}
            <rect x="50" y="50" width="900" height="530" rx="40" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="14" />
            <rect x="50" y="50" width="900" height="530" rx="40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="10 8" />

            {/* Central Avenue Cross Roads */}
            {/* Vertical Main Avenue */}
            <line x1="530" y1="50" x2="530" y2="580" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
            <line x1="530" y1="50" x2="530" y2="580" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="8 6" />

            {/* Horizontal Main Avenue */}
            <line x1="50" y1="310" x2="950" y2="310" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
            <line x1="50" y1="310" x2="950" y2="310" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="8 6" />
          </g>

          {/* Thin Glowing Footpaths */}
          <g stroke="rgba(59, 130, 246, 0.35)" strokeWidth="2" strokeDasharray="4 4" fill="none">
            <path d="M 420 160 Q 475 160 530 160" />
            <path d="M 530 160 Q 615 160 700 160" />
            <path d="M 420 310 Q 475 310 530 310" />
            <path d="M 530 310 Q 615 310 700 310" />
            <path d="M 530 310 Q 530 385 530 460" />
            <path d="M 300 150 C 350 150 420 160 420 160" />
            <path d="M 700 460 L 770 460" />
          </g>

          {/* Small Trees Clusters */}
          {[
            { x: 370, y: 110 }, { x: 390, y: 120 }, { x: 670, y: 110 }, { x: 690, y: 120 },
            { x: 370, y: 510 }, { x: 390, y: 500 }, { x: 670, y: 510 }, { x: 690, y: 500 },
            { x: 100, y: 320 }, { x: 120, y: 320 }, { x: 280, y: 320 }, { x: 300, y: 320 },
            { x: 740, y: 320 }, { x: 760, y: 320 }, { x: 900, y: 320 }, { x: 920, y: 320 },
          ].map((t, i) => (
            <g key={i}>
              <circle cx={t.x} cy={t.y} r="7" fill="#059669" fillOpacity="0.8" stroke="#10b981" strokeWidth="1" />
              <circle cx={t.x - 2} cy={t.y - 2} r="3" fill="#34d399" />
            </g>
          ))}

          {/* Active Navigation Route Overlay Line */}
          {navigationRoute && (
            <line
              x1="530"
              y1="310"
              x2="700"
              y2="160"
              stroke={theme.cssVar}
              strokeWidth="5"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
          )}

          {/* 3D Isometric Building Footprints */}
          {buildings.map((bldg) => {
            const coords = buildingCoordinates[bldg.id] || { x: 500, y: 300 };
            const isSelected = selectedBuilding?.id === bldg.id;

            return (
              <g
                key={bldg.id}
                onClick={() => onSelectBuilding(bldg)}
                className="cursor-pointer transition-transform hover:opacity-90"
              >
                {/* Building Footprint Base Shadow */}
                <rect
                  x={coords.x - 38}
                  y={coords.y - 23}
                  width="76"
                  height="46"
                  rx="10"
                  fill="rgba(0,0,0,0.5)"
                  className="transition-all"
                />

                {/* Building Footprint Body */}
                <rect
                  x={coords.x - 40}
                  y={coords.y - 25}
                  width="80"
                  height="50"
                  rx="10"
                  fill={isSelected ? '#1e293b' : '#0f172a'}
                  stroke={isSelected ? theme.cssVar : bldg.color || 'rgba(255,255,255,0.3)'}
                  strokeWidth={isSelected ? '3' : '1.5'}
                  className="transition-all"
                />

                {/* Inner Architectural Roof Detail */}
                <rect
                  x={coords.x - 28}
                  y={coords.y - 15}
                  width="56"
                  height="30"
                  rx="6"
                  fill="rgba(255,255,255,0.05)"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </svg>

        {/* Outer Gates Badges */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gray-900/90 border border-white/20 text-[10px] font-bold text-gray-200 shadow-lg flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>North Gate</span>
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gray-900/90 border border-white/20 text-[10px] font-bold text-gray-200 shadow-lg flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>South Gate</span>
        </div>

        {/* Compass Rose Widget (Top Right) */}
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-900/90 border border-white/20 flex items-center justify-center text-[10px] font-bold text-gray-300 font-mono shadow-xl backdrop-blur-md">
          <div className="relative w-full h-full flex items-center justify-center">
            <span className="absolute top-0.5 text-blue-400 font-extrabold text-[9px]">N</span>
            <span className="absolute bottom-0.5 text-gray-500 text-[8px]">S</span>
            <span className="absolute left-1 text-gray-500 text-[8px]">W</span>
            <span className="absolute right-1 text-gray-500 text-[8px]">E</span>
          </div>
        </div>

        {/* Additional Non-Building Facility Markers */}
        {/* Parking Area Marker */}
        <div className="absolute top-[72%] left-[84%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-xl bg-amber-500/90 border border-amber-300 text-black font-bold text-[10px] shadow-lg flex items-center gap-1">
            <span className="font-extrabold font-mono">P</span> Parking Area
          </span>
        </div>

        {/* Health Center Marker */}
        <div className="absolute top-[70%] left-[24%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-xl bg-cyan-600/90 border border-cyan-300 text-white font-bold text-[10px] shadow-lg flex items-center gap-1">
            ✚ Health Center
          </span>
        </div>

        {/* Residential Block Marker */}
        <div className="absolute top-[47%] left-[84%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-xl bg-indigo-600/90 border border-indigo-300 text-white font-bold text-[10px] shadow-lg flex items-center gap-1">
            🏢 Residential Block
          </span>
        </div>

        {/* Interactive Floating Building Pills/Badges */}
        {buildings.map((bldg) => {
          const coords = buildingCoordinates[bldg.id] || { labelX: `${bldg.coordinates.x}%`, labelY: `${bldg.coordinates.y}%` };
          const isSelected = selectedBuilding?.id === bldg.id;
          const IconComponent = Icons[bldg.icon] || Icons.Building;

          return (
            <motion.div
              key={bldg.id}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              style={{ top: coords.labelY, left: coords.labelX }}
              onClick={() => onSelectBuilding(bldg)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 transition-all ${
                isSelected ? 'z-30' : ''
              }`}
            >
              <div
                className={`px-3 py-1.5 rounded-2xl glass-card border backdrop-blur-xl flex items-center gap-2 transition-all shadow-xl ${
                  isSelected
                    ? `${theme.borderClass} ${theme.bgClass} shadow-2xl scale-110 ring-2 ring-white`
                    : 'border-white/20 hover:border-white/40 hover:bg-gray-900/90'
                }`}
              >
                <div
                  className="p-1 rounded-lg text-white flex items-center justify-center shrink-0 shadow-md"
                  style={{ backgroundColor: bldg.color }}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-white whitespace-nowrap">{bldg.name}</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CampusMap;
