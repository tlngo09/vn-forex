import React, { useState, useEffect, useCallback } from 'react';
import { CurrencyCode, ForexResponse } from './types';
import { fetchForexRates } from './services/geminiService';
import { CurrencySelector } from './components/CurrencySelector';
import { RateTable } from './components/RateTable';
import { TrendChart } from './components/TrendChart';
import { Loader } from './components/Loader';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(CurrencyCode.USD);
  const [data, setData] = useState<ForexResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchForexRates(currentDate);
      setData(result);
    } catch (err) {
      setError("Không thể tải dữ liệu tỷ giá. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  }, [currentDate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const isToday = currentDate === new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">$</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">VN Forex Tracker</h1>
            </div>
            <div className="hidden sm:flex items-center text-sm text-gray-500 gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-emerald-400" style={{display: isToday ? 'inline-flex' : 'none'}}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${isToday ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
                </span>
                {isToday ? "Live Updates" : "Historical Data"}
            </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Tỷ giá ngoại tệ</h2>
                <p className="text-gray-500 text-sm mt-1">Cập nhật từ Vietcombank, ACB, MB và MSB</p>
            </div>
            <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
                <label htmlFor="date-picker" className="pl-3 text-sm text-gray-500 font-medium">Ngày:</label>
                <input 
                    type="date" 
                    id="date-picker"
                    value={currentDate}
                    max={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setCurrentDate(e.target.value)}
                    className="p-2 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"
                />
            </div>
        </div>

        <CurrencySelector selected={selectedCurrency} onSelect={setSelectedCurrency} />

        {loading ? (
            <Loader />
        ) : error ? (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-100 text-center">
                {error}
                <button onClick={loadData} className="block mx-auto mt-2 text-sm underline font-semibold">Thử lại</button>
            </div>
        ) : data ? (
            <div className="space-y-6">
                <RateTable data={data.banks} selectedCurrency={selectedCurrency} />
                <TrendChart currency={selectedCurrency} />
                <div className="bg-blue-50 rounded-lg p-4 text-xs text-blue-800 border border-blue-100">
                    <p className="font-semibold mb-1">Nguồn dữ liệu:</p>
                    <p className="mb-2">Dữ liệu được tổng hợp tự động bằng AI. Tỷ giá thực tế tại quầy có thể chênh lệch. Vui lòng liên hệ trực tiếp ngân hàng để có thông tin chính xác nhất.</p>
                    {data.groundingUrls && data.groundingUrls.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-blue-200">
                            <p className="font-semibold mb-1">Tham khảo từ:</p>
                            <ul className="list-disc pl-4 space-y-1">
                                {data.groundingUrls.map((url, idx) => (
                                    <li key={idx} className="truncate hover:text-blue-600">
                                        <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        ) : null}
      </main>
    </div>
  );
};
export default App;
