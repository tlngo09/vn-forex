import React from 'react';
import { SUPPORTED_CURRENCIES } from '../constants';
import { CurrencyCode } from '../types';
interface Props { selected: CurrencyCode; onSelect: (code: CurrencyCode) => void; }
export const CurrencySelector: React.FC<Props> = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {SUPPORTED_CURRENCIES.map((curr) => (
        <button
          key={curr.code}
          onClick={() => onSelect(curr.code)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selected === curr.code ? 'bg-emerald-600 text-white shadow-md transform scale-105' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
        >
          <span className="text-lg">{curr.flag}</span>
          <span>{curr.code}</span>
        </button>
      ))}
    </div>
  );
};
