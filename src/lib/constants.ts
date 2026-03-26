import type { AssetCategory, FiqhSchool } from "./types";

export const FIQH_SCHOOLS: FiqhSchool[] = ['Hanafi', 'Shafi\'i', 'Maliki', 'Hanbali'];

export const ASSET_CATEGORIES: { value: AssetCategory, label: string }[] = [
  { value: 'cash', label: 'Cash & Bank Balances' },
  { value: 'gold', label: 'Gold' },
  { value: 'silver', label: 'Silver' },
  { value: 'stocks', label: 'Stocks & Shares' },
  { value: 'crypto', label: 'Cryptocurrency' },
  { value: 'retirement', label: 'Retirement Accounts (401k, IRA)' },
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
  'Who is eligible to receive Zakat?',
];
