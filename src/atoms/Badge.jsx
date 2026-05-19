import React from 'react';

const Badge = ({ estado }) => {
  const esHecha = estado === 'hecha';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
      esHecha ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
    }`}>
      {esHecha ? '✓ Hecha' : '⏰ Pendiente'}
    </span>
  );
};
export default Badge;