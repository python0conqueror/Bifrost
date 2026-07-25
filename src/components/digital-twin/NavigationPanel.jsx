import React from 'react';
import { Navigation, Clock, MapPin, X, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const NavigationPanel = ({ route, onClose }) => {
  if (!route) return null;

  return (
    <Card className="p-4 space-y-3 bg-gray-900/95 border-blue-500/30 backdrop-blur-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-blue-400 animate-pulse" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Campus Navigation Active</h4>
        </div>
        <button onClick={onClose} className="p-1 text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
        <div>
          <span className="text-gray-400 block text-[10px]">Estimated Walking Time</span>
          <span className="font-bold text-white text-sm">{route.walkingTime}</span>
        </div>
        <div className="text-right">
          <span className="text-gray-400 block text-[10px]">Distance</span>
          <span className="font-bold text-blue-400 text-sm">{route.distance}</span>
        </div>
      </div>

      {/* Turn-by-Turn Steps */}
      <div className="space-y-2 text-xs">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Wayfinding Steps</span>
        <div className="space-y-2 border-l-2 border-blue-500/40 pl-3">
          {route.steps.map((st, idx) => (
            <div key={idx} className="space-y-0.5">
              <p className="font-medium text-gray-200">{st.instruction}</p>
              <span className="text-[10px] text-gray-500 font-mono">Distance: {st.distance}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default NavigationPanel;
