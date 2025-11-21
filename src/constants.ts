import { BankCode, CurrencyCode } from './types';

export const SUPPORTED_BANKS = [
  { code: BankCode.VCB, name: 'Vietcombank', color: '#005a3c', textColor: 'text-white' },
  { code: BankCode.ACB, name: 'ACB', color: '#0072bc', textColor: 'text-white' },
  { code: BankCode.MB, name: 'MB Bank', color: '#164194', textColor: 'text-white' },
  { code: BankCode.MSB, name: 'MSB', color: '#ea5220', textColor: 'text-white' },
];

export const SUPPORTED_CURRENCIES = [
  { code: CurrencyCode.USD, flag: '🇺🇸', name: 'US Dollar' },
  { code: CurrencyCode.EUR, flag: '🇪🇺', name: 'Euro' },
  { code: CurrencyCode.GBP, flag: '🇬🇧', name: 'British Pound' },
  { code: CurrencyCode.GOLD_VN, flag: '🇻🇳', name: 'Vàng SJC' },
  { code: CurrencyCode.GOLD_WORLD, flag: '🌍', name: 'Vàng Thế giới' },
];

export const MOCK_CHART_DATA = [
  { date: '2023-10-20', VCB: 24500, ACB: 24520, MB: 24510, MSB: 24530 },
  { date: '2023-10-21', VCB: 24510, ACB: 24530, MB: 24520, MSB: 24540 },
  { date: '2023-10-22', VCB: 24530, ACB: 24550, MB: 24540, MSB: 24560 },
  { date: '2023-10-23', VCB: 24550, ACB: 24540, MB: 24560, MSB: 24580 },
  { date: '2023-10-24', VCB: 24580, ACB: 24570, MB: 24590, MSB: 24600 },
  { date: '2023-10-25', VCB: 24600, ACB: 24610, MB: 24580, MSB: 24620 },
  { date: '2023-10-26', VCB: 24620, ACB: 24630, MB: 24610, MSB: 24650 },
];
