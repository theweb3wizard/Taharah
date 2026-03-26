import type { AssetCategory, FiqhSchool } from "./types";

export const FIQH_SCHOOLS: FiqhSchool[] = ['Hanafi', 'Shafi\'i', 'Maliki', 'Hanbali'];

export const ASSET_CATEGORIES: { value: AssetCategory, label: string }[] = [
  { value: 'cash', label: 'Cash & Bank Balances' },
  { value: 'gold', label: 'Gold' },
  { value: 'silver', label: 'Silver' },
  { value: 'stocks', label: 'Stocks & Shares' },
  { value: 'crypto', label: 'Cryptocurrency' },
  { value: 'retirement', label: 'Retirement Accounts' },
  { value: 'sukuk', label: 'Sukuk (Islamic Bonds)' },
  { value: 'other', label: 'Other Zakatable Assets' },
];

export const ZAKAT_TOPICS: string[] = [
  'General Zakat Principles',
  'Nisab Threshold Calculation',
  'Zakat on Cash and Savings',
  'Zakat on Gold and Silver',
  'Zakat on Stocks and Investments',
  'Zakat on Cryptocurrency',
  'Zakat on Retirement Accounts',
  'Zakat on Business Assets',
  'Zakat on Sukuk',
  'Who is eligible to receive Zakat?',
];

export const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF'];

export const GOLD_PURITIES = [
  { label: '24K (99.9%)', value: 0.999 },
  { label: '22K (91.7%)', value: 0.9167 },
  { label: '21K (87.5%)', value: 0.875 },
  { label: '18K (75.0%)', value: 0.750 },
];

export const RETIREMENT_ACCOUNTS = ['401(k)', 'IRA', 'Roth IRA', 'SEP IRA', 'Pension', 'Other'];
