import React from 'react';
import { BankData, CurrencyCode } from '../types';
import { SUPPORTED_BANKS } from '../constants';
interface Props { data: BankData[]; selectedCurrency: CurrencyCode; }
export const RateTable: React.FC<Props> = ({ data, selectedCurrency }) => {
  const isGold = selectedCurrency === CurrencyCode.GOLD_VN || selectedCurrency === CurrencyCode.GOLD_WORLD;
  const isWorldGold = selectedCurrency === CurrencyCode.GOLD_WORLD;
  const isVNGold = selectedCurrency === CurrencyCode.GOLD_VN;
  let unit = 'VNĐ';
  if (isVNGold) unit = 'VNĐ/lượng';
  if (isWorldGold) unit = 'USD/oz';
  const buyLabel = isGold ? 'Mua vào' : 'Mua tiền mặt';
  const sellLabel = isGold ? 'Bán ra' : 'Bán ra';
  const getRate = (bankCode: string) => {
    const bank = data.find(b => b.code === bankCode);
    return bank?.rates.find(r => r.currency === selectedCurrency);
  };
  let bestBuy = 0;
  let bestSell = 99999999999; 
  SUPPORTED_BANKS.forEach(bankMeta => {
    const r = getRate(bankMeta.code);
    if (r) {
        const buyVal = isGold ? r.buyCash : r.buyTransfer;
        if (buyVal > bestBuy && buyVal > 0) bestBuy = buyVal;
        if (r.sell < bestSell && r.sell > 0) bestSell = r.sell;
    }
  });
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold">Ngân hàng</th>
              <th className="px-6 py-4 text-right text-emerald-700">{buyLabel} <span className="text-[10px] normal-case opacity-70">({unit})</span></th>
              {!isGold && (<th className="px-6 py-4 text-right text-emerald-700">Mua chuyển khoản <span className="text-[10px] normal-case opacity-70">({unit})</span></th>)}
              <th className="px-6 py-4 text-right text-red-600">{sellLabel} <span className="text-[10px] normal-case opacity-70">({unit})</span></th>
            </tr>
          </thead>
          <tbody>
            {SUPPORTED_BANKS.map((bankMeta) => {
              const rate = getRate(bankMeta.code);
              const buyVal = isGold ? rate?.buyCash : rate?.buyTransfer;
              const isBestBuy = buyVal === bestBuy;
              const isBestSell = rate && rate.sell === bestSell;
              return (
                <tr key={bankMeta.code} className="bg-white border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold shadow-sm" style={{ backgroundColor: bankMeta.color, color: 'white' }}>{bankMeta.code}</div>
                    <div className="flex flex-col"><span>{bankMeta.name}</span><span className="text-xs text-gray-400 font-normal">Cập nhật: {data.find(d => d.code === bankMeta.code)?.lastUpdated || '--'}</span></div>
                  </td>
                  <td className={`px-6 py-4 text-right font-mono font-medium ${isBestBuy && !isWorldGold ? 'text-emerald-600 bg-emerald-50 rounded-lg' : 'text-gray-700'}`}>{rate?.buyCash?.toLocaleString('vi-VN') || '-'}{isBestBuy && !isWorldGold && <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Cao nhất</span>}</td>
                  {!isGold && (<td className={`px-6 py-4 text-right font-mono font-medium ${isBestBuy ? 'text-emerald-600 bg-emerald-50 rounded-lg' : 'text-gray-700'}`}>{rate?.buyTransfer?.toLocaleString('vi-VN') || '-'}{isBestBuy && <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Cao nhất</span>}</td>)}
                  <td className={`px-6 py-4 text-right font-mono font-medium ${isBestSell && !isWorldGold ? 'text-red-600 bg-red-50 rounded-lg' : 'text-gray-700'}`}>{rate?.sell?.toLocaleString('vi-VN') || '-'}{isBestSell && !isWorldGold && <span className="ml-2 text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">Thấp nhất</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
