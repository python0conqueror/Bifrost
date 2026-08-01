import React from 'react';

export const Table = ({ headers = [], children, className = '' }) => {
  return (
    <div className={`w-full overflow-x-auto rounded-2xl border border-white/10 glass-card max-h-[500px] ${className}`}>
      <table className="w-full text-left text-xs text-gray-200 border-collapse">
        <thead className="text-[11px] uppercase bg-gray-950/90 backdrop-blur-md text-gray-400 font-semibold tracking-wider border-b border-white/10 sticky top-0 z-10">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">{children}</tbody>
      </table>
    </div>
  );
};

export const TableRow = ({ children, onClick, className = '' }) => (
  <tr
    onClick={onClick}
    className={`hover:bg-white/5 transition-colors duration-150 ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </tr>
);

export const TableCell = ({ children, className = '' }) => (
  <td className={`px-4 py-3.5 whitespace-nowrap text-xs font-medium ${className}`}>{children}</td>
);

export default Table;
