import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/**
 * ARCHITECTURE NOTE FOR FUTURE MAP REPLACEMENT:
 * This CampusMap component abstracts the map rendering layer.
 * To replace this vector canvas with Leaflet.js, Mapbox GL, SVG overlays, GeoJSON,
 * or CAD-derived plans in a future release, update ONLY this component file.
 * All parent pages, sidebars, room inspectors, and service calls will remain untouched.
 */
export const CampusMap = ({
  buildings = [],
  selectedBuilding,
  onSelectBuilding,
  navigationRoute,
  zoomLevel = 1,
}) => {
  const { theme } = useTheme();

  return (
    <div className="relative w-full h-full min-h-[500px] bg-[#070A11] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center select-none group">
      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Interactive Map Canvas Container */}
      <motion.div
        animate={{ scale: zoomLevel }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl aspect-[16/10] p-6"
      >
        {/* Navigation Wayfinding Path Lines (if active route exists) */}
        {navigationRoute && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <line
              x1="50%"
              y1="35%"
              x2="25%"
              y2="30%"
              stroke={theme.cssVar}
              strokeWidth="4"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
          </svg>
        )}

        {/* Building Markers Grid */}
        {buildings.map((bldg) => {
          const isSelected = selectedBuilding?.id === bldg.id;
          const IconComponent = Icons[bldg.icon] || Icons.Building;
          const occupancyPct = Math.round((bldg.occupancy / bldg.capacity) * 100);

          return (
            <motion.div
              key={bldg.id}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
              style={{ top: `${bldg.coordinates.y}%`, left: `${bldg.coordinates.x}%` }}
              onClick={() => onSelectBuilding(bldg)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 transition-all ${
                isSelected ? 'z-30' : ''
              }`}
            >
              {/* Building Node Block Card */}
              <div
                className={`px-3.5 py-2.5 rounded-2xl glass-card border backdrop-blur-xl flex items-center gap-2.5 transition-all shadow-xl ${
                  isSelected
                    ? `${theme.borderClass} ${theme.bgClass} shadow-2xl scale-110 accent-glow`
                    : 'border-white/15 hover:border-white/40 hover:bg-gray-900/90'
                }`}
              >
                <div
                  className="p-2 rounded-xl text-white flex items-center justify-center shadow-md"
                  style={{ backgroundColor: bldg.color }}
                >
                  <IconComponent className="w-4 h-4 shrink-0" />
                </div>

                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white tracking-tight">{bldg.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/40 text-gray-300 font-mono">
                      {bldg.code}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                    <span>Occ: {occupancyPct}%</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        occupancyPct > 80 ? 'bg-rose-500' : occupancyPct > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CampusMap;
