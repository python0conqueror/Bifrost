import React from 'react';

export const Table = ({ headers = [], children, className = '' }) => {
  return (
    <div className={`w-full overflow-x-auto rounded-2xl border border-white/10 glass-card ${className}`}>
      <table className="w-full text-left text-sm text-gray-200 border-collapse">
        <thead className="text-xs uppercase bg-gray-900/90 text-gray-400 font-semibold tracking-wider border-b border-white/10">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-5 py-3.5">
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
    className={`hover:bg-white/5 transition-colors ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </tr>
);

export const TableCell = ({ children, className = '' }) => (
  <td className={`px-5 py-4 whitespace-nowrap text-xs font-medium ${className}`}>{children}</td>
);

export default Table;
