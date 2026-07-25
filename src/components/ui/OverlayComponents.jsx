import React, { useState, useRef, useEffect } from 'react';

export const Tooltip = ({ children, content, position = 'top' }) => {
  const [show, setShow] = useState(false);
  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div className="relative inline-block" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className={`absolute z-50 px-2.5 py-1 text-xs text-white bg-gray-900 border border-white/15 rounded-lg shadow-xl whitespace-nowrap pointer-events-none ${positions[position]}`}>
          {content}
        </div>
      )}
    </div>
  );
};

export const Dropdown = ({ trigger, items = [], className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-gray-900/95 border border-white/15 rounded-2xl shadow-2xl p-1.5 z-50 backdrop-blur-xl animate-in fade-in zoom-in-95">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                item.onClick?.();
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-xs font-medium text-left rounded-xl flex items-center gap-2 hover:bg-white/10 ${
                item.danger ? 'text-rose-400 hover:bg-rose-500/20' : 'text-gray-200'
              }`}
            >
              {item.icon && <item.icon className="w-3.5 h-3.5" />}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ContextMenu = ({ children, items = [] }) => {
  const [coords, setCoords] = useState(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setCoords({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    const handleClick = () => setCoords(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div onContextMenu={handleContextMenu}>
      {children}
      {coords && (
        <div
          style={{ top: coords.y, left: coords.x }}
          className="fixed z-50 w-44 bg-gray-900/95 border border-white/15 rounded-xl shadow-2xl p-1.5 backdrop-blur-xl"
        >
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={item.onClick}
              className="w-full px-3 py-2 text-xs text-left rounded-lg text-gray-200 hover:bg-white/10 flex items-center gap-2"
            >
              {item.icon && <item.icon className="w-3.5 h-3.5" />}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
