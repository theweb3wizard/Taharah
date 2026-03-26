export type AssetCategory = 'cash' | 'gold' | 'silver' | 'stocks' | 'crypto' | 'retirement' | 'other' | 'sukuk';

export type FiqhSchool = 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali';

export type StockZakatMethod = 'fullValue' | 'liquidAssets';
export type RetirementStatus = 'pre-retirement' | 'post-retirement';

export type Asset = {
  id: string;
  name: string;
  category: AssetCategory;
  value: number; // This is the final calculated market value
  isCompliant: boolean;
  meta?: {
    // For cash
    currency?: string;
    
    // For gold/silver
    isPersonalUse?: boolean;
    weightInGrams?: number;
    purity?: number; // e.g. 0.999 for 24k, 0.9167 for 22k
    pricePerGram?: number;

    // For stocks
    ticker?: string;
    shares?: number;
    pricePerShare?: number;
    costBasis?: number;

    // For crypto
    token?: string;
    quantity?: number;
    pricePerCoin?: number;
    isSpeculative?: boolean;

    // For retirement accounts
    retirementStatus?: RetirementStatus;
    penaltyPercentage?: number;
    accountType?: string; // e.g., '401k', 'IRA'
    vestedAmount?: number;

    // For Sukuk
    faceValue?: number;
    marketValue?: number; // Might be the same as 'value'
    holdingType?: 'trade' | 'investment';
    maturityDate?: string;
  }; 
};

export type Settings = {
  fiqhSchool: FiqhSchool;
  goldPricePerGram: number; // in USD
  silverPricePerGram: number; // in USD
  useAdvancedRules: boolean;
  stockZakatMethod: StockZakatMethod; // For non-Hanafi schools
  exemptPersonalGold: boolean; // For Hanafi school, if personal use items are exempt
};

export type CalculationSnapshot = {
  id: string;
  date: string; // ISO string
  assets: Asset[];
  settings: Settings;
  nisab: number;
  totalZakatableAssets: number;
  zakatDue: number;
};
