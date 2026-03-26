export type AssetCategory = 'cash' | 'gold' | 'silver' | 'stocks' | 'crypto' | 'retirement' | 'other';

export type FiqhSchool = 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali';

export type StockZakatMethod = 'fullValue' | 'liquidAssets';
export type RetirementStatus = 'pre-retirement' | 'post-retirement';

export type Asset = {
  id: string;
  name: string;
  category: AssetCategory;
  value: number;
  isCompliant: boolean;
  // Custom metadata for specific asset types
  meta?: {
    // For gold/silver
    isPersonalUse?: boolean;
    // For retirement accounts
    retirementStatus?: RetirementStatus;
    penaltyPercentage?: number;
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
