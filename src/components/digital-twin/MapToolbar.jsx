import React from 'react';
import { Plus, Minus, RotateCcw, Layers } from 'lucide-react';

export const MapToolbar = ({ zoomLevel, onZoomIn, onZoomOut, onResetView, className = '' }) => {
  return (
    <div className={`flex items-center gap-1 p-1 bg-gray-900/90 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl ${className}`}>
      <button
        onClick={onZoomIn}
        className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
        title="Zoom In"
      >
        <Plus className="w-4 h-4" />
      </button>
      <button
        onClick={onZoomOut}
        className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
        title="Zoom Out"
      >
        <Minus className="w-4 h-4" />
      </button>
      <div className="w-px h-4 bg-white/10 mx-1" />
      <button
        onClick={onResetView}
        className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
        title="Reset View"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
};

export default MapToolbar;
