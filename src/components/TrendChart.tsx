import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_CHART_DATA, SUPPORTED_BANKS } from '../constants';
import { CurrencyCode } from '../types';
interface Props { currency: CurrencyCode; }
export const TrendChart: React.FC<Props> = ({ currency }) => {
  let factor = 1;
  if (currency === 'EUR') factor = 1.08;
  if (currency === 'GBP') factor = 1.24;
  if (currency === 'GOLD_VN') factor = 3300;
  if (currency === 'GOLD_WORLD') factor = 0.1;
  const data = MOCK_CHART_DATA.map(d => ({
    ...d,
    VCB: Math.round(Number(d.VCB) * factor),
    ACB: Math.round(Number(d.ACB) * factor),
    MB: Math.round(Number(d.MB) * factor),
    MSB: Math.round(Number(d.MSB) * factor),
  }));
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Biến động {currency === 'GOLD_VN' ? 'Giá Vàng VN' : currency === 'GOLD_WORLD' ? 'Giá Vàng Thế giới' : `Tỷ giá ${currency}`} (7 ngày gần nhất)</h3>
      <div className="h-[300px] w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#9ca3af" tick={{fill: '#6b7280'}} tickLine={false} axisLine={false} />
            <YAxis domain={['auto', 'auto']} stroke="#9ca3af" tick={{fill: '#6b7280'}} tickLine={false} axisLine={false} tickFormatter={(val) => { if (val >= 1000000) return `${(val/1000000).toFixed(1)}M`; if (val >= 1000) return `${(val/1000).toFixed(0)}k`; return val; }} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} formatter={(value: number) => new Intl.NumberFormat('vi-VN').format(value)} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            {SUPPORTED_BANKS.map(bank => (
              <Line key={bank.code} type="monotone" dataKey={bank.code} stroke={bank.color} strokeWidth={2} dot={{ r: 3, strokeWidth: 0 }} activeDot={{ r: 6 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center italic">* Biểu đồ mô phỏng xu hướng</p>
    </div>
  );
};
