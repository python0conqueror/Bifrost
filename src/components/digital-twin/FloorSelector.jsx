import React from 'react';

export const FloorSelector = ({ selectedFloor = 0, onSelectFloor, totalFloors = 4, className = '' }) => {
  const floorLabels = ['Ground Floor', 'Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'];

  return (
    <div className={`inline-flex items-center p-1 bg-gray-900/90 border border-white/10 rounded-2xl backdrop-blur-xl ${className}`}>
      {Array.from({ length: Math.min(totalFloors, 5) }).map((_, idx) => {
        const isSelected = selectedFloor === idx;
        return (
          <button
            key={idx}
            onClick={() => onSelectFloor(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isSelected
                ? 'bg-blue-600 text-white shadow-lg border border-blue-400/40'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            {floorLabels[idx] || `Floor ${idx}`}
          </button>
        );
      })}
    </div>
  );
};

export default FloorSelector;
