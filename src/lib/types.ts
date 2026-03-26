export type AssetCategory = 'cash' | 'gold' | 'stocks' | 'crypto' | 'retirement' | 'other';

export type FiqhSchool = 'Hanafi' | 'Shafi\'i' | 'Maliki' | 'Hanbali';

export type Asset = {
  id: string;
  name: string;
  category: AssetCategory;
  value: number;
  isCompliant: boolean;
  // Custom metadata for specific asset types, e.g., zakatable percentage for retirement accounts
  meta?: Record<string, any>; 
};

export type Settings = {
  fiqhSchool: FiqhSchool;
  goldPricePerGram: number; // in USD
  silverPricePerGram: number; // in USD
};
