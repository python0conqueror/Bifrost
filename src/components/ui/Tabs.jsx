import React from 'react';

export const Tabs = ({ tabs = [], activeTab, onChange, onChangeTab, className = '' }) => {
  const handleChange = onChange || onChangeTab;
  return (
    <div className={`flex items-center gap-1.5 p-1 bg-gray-900/80 border border-white/10 rounded-2xl backdrop-blur-md ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => handleChange?.(tab.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-2 ${
              isActive
                ? 'bg-white/15 text-white shadow-lg border border-white/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            {tab.icon && <tab.icon className="w-3.5 h-3.5" />}
            {tab.label}
            {tab.count !== undefined && (
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-400'}`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const Accordion = ({ items = [], className = '' }) => {
  const [openIdx, setOpenIdx] = React.useState(null);

  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="glass-card rounded-2xl border border-white/10 overflow-hidden">
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full p-4 text-left font-semibold text-sm text-gray-100 flex items-center justify-between hover:bg-white/5"
            >
              <span>{item.title}</span>
              <span className="text-gray-400 font-bold">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="p-4 pt-0 text-xs text-gray-300 border-t border-white/5 leading-relaxed">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
};

export const Divider = ({ label, className = '' }) => (
  <div className={`relative flex items-center my-4 ${className}`}>
    <div className="flex-grow border-t border-white/10" />
    {label && <span className="flex-shrink mx-4 text-xs font-medium text-gray-500 uppercase tracking-widest">{label}</span>}
    <div className="flex-grow border-t border-white/10" />
  </div>
);

export default Tabs;
