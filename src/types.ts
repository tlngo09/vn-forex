export enum BankCode {
  VCB = 'VCB',
  ACB = 'ACB',
  MB = 'MB',
  MSB = 'MSB'
}

export enum CurrencyCode {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  GOLD_VN = 'GOLD_VN',
  GOLD_WORLD = 'GOLD_WORLD'
}

export interface ExchangeRate {
  currency: CurrencyCode;
  buyCash: number;
  buyTransfer: number;
  sell: number;
}

export interface BankData {
  code: BankCode;
  name: string;
  color: string;
  lastUpdated: string;
  rates: ExchangeRate[];
}

export interface ForexResponse {
  date: string;
  banks: BankData[];
  groundingUrls?: string[];
}

export interface ChartDataPoint {
  date: string;
  [key: string]: string | number;
}
