import type { Asset, FiqhSchool, Settings } from './types';

export const NISAB_GOLD_GRAMS = 85;
export const NISAB_SILVER_GRAMS = 595;
export const ZAKAT_RATE = 0.025;

/**
 * Calculates the Nisab threshold.
 * Hanafi school uses the silver standard, while others typically use the gold standard.
 */
export function calculateNisab(settings: Settings): number {
  if (settings.fiqhSchool === 'Hanafi') {
    return NISAB_SILVER_GRAMS * settings.silverPricePerGram;
  }
  return NISAB_GOLD_GRAMS * settings.goldPricePerGram;
}

/**
 * Determines the zakatable value of a single asset.
 */
function getZakatableValue(asset: Asset): number {
  switch (asset.category) {
    case 'cash':
    case 'gold':
    case 'stocks':
    case 'crypto':
    case 'other':
      return asset.value;
    case 'retirement':
      // Example: For retirement accounts, only a portion might be zakatable.
      // We'll use a simplified 100% rule for now, but this could be configured.
      // A more detailed implementation could use `asset.meta.zakatablePercentage`.
      return asset.value;
    default:
      return 0;
  }
}

/**
 * Calculates the total value of all zakatable assets.
 */
export function calculateTotalZakatableAssets(assets: Asset[]): number {
  return assets.reduce((total, asset) => {
    return total + getZakatableValue(asset);
  }, 0);
}

/**
 * Calculates the final Zakat due.
 */
export function calculateZakatDue(totalZakatableAssets: number, nisab: number): number {
  if (totalZakatableAssets >= nisab) {
    return totalZakatableAssets * ZAKAT_RATE;
  }
  return 0;
}
