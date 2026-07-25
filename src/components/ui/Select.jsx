import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, X } from 'lucide-react';

export const Select = ({ label, options = [], value, onChange, placeholder = 'Select option...', className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`flex flex-col gap-1.5 relative ${className}`} ref={dropdownRef}>
      {label && <label className="text-xs font-semibold text-gray-300">{label}</label>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-900/80 text-gray-100 border border-white/10 rounded-xl px-4 py-2.5 text-sm flex items-center justify-between focus:outline-none focus:border-blue-500/50"
      >
        <span className={selectedOption ? 'text-gray-100' : 'text-gray-500'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900/95 border border-white/15 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2.5 text-sm text-left flex items-center justify-between hover:bg-white/10 ${
                opt.value === value ? 'bg-blue-500/20 text-blue-400 font-medium' : 'text-gray-200'
              }`}
            >
              <span>{opt.label}</span>
              {opt.value === value && <Check className="w-4 h-4 text-blue-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const MultiSelect = ({ label, options = [], value = [], onChange, placeholder = 'Select multiple...' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleOption = (val) => {
    if (value.includes(val)) {
      onChange(value.filter((item) => item !== val));
    } else {
      onChange([...value, val]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
      {label && <label className="text-xs font-semibold text-gray-300">{label}</label>}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[42px] bg-gray-900/80 text-gray-100 border border-white/10 rounded-xl p-2 text-sm flex items-center justify-between flex-wrap gap-1.5 cursor-pointer"
      >
        {value.length === 0 ? (
          <span className="text-gray-500 px-2">{placeholder}</span>
        ) : (
          value.map((val) => {
            const opt = options.find((o) => o.value === val);
            return (
              <span key={val} className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                {opt ? opt.label : val}
                <X className="w-3 h-3 hover:text-white cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleOption(val); }} />
              </span>
            );
          })
        )}
        <ChevronDown className="w-4 h-4 text-gray-400 ml-auto shrink-0" />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900/95 border border-white/15 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl max-h-60 overflow-y-auto">
          {options.map((opt) => {
            const selected = value.includes(opt.value);
            return (
              <div
                key={opt.value}
                onClick={() => toggleOption(opt.value)}
                className={`px-4 py-2.5 text-sm text-left flex items-center justify-between hover:bg-white/10 cursor-pointer ${
                  selected ? 'bg-blue-500/15 text-blue-400' : 'text-gray-200'
                }`}
              >
                <span>{opt.label}</span>
                {selected && <Check className="w-4 h-4 text-blue-400" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Select;
