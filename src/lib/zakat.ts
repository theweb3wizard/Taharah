import type { Asset, Settings } from './types';

export const NISAB_GOLD_GRAMS = 85;
export const NISAB_SILVER_GRAMS = 595;
export const ZAKAT_RATE = 0.025;
const LIQUID_ASSETS_RATIO = 0.25; // 25% for Shafi'i/Maliki/Hanbali stock calculation

/**
 * Calculates the Nisab threshold.
 * Hanafi school uses the silver standard if advanced rules are on, while others typically use the gold standard.
 */
export function calculateNisab(settings: Settings): number {
  if (settings.fiqhSchool === 'Hanafi' && settings.useAdvancedRules) {
    // Ref: AAOIFI Shari'ah Standard No. 35 - Zakah. Hanafi school gives the option to use the silver standard which is more beneficial to the poor.
    return NISAB_SILVER_GRAMS * settings.silverPricePerGram;
  }
  // Ref: AAOIFI Shari'ah Standard No. 35 - Zakah. Gold is the standard for majority of scholars.
  return NISAB_GOLD_GRAMS * settings.goldPricePerGram;
}

/**
 * Determines the zakatable value of a single asset based on Fiqh rules.
 */
export function getZakatableValue(asset: Asset, settings: Settings): number {
  if (!settings.useAdvancedRules) {
    // Legacy simple calculation
    switch (asset.category) {
      case 'cash':
      case 'gold':
      case 'stocks':
      case 'crypto':
      case 'other':
      case 'retirement':
        return asset.value;
      default:
        return 0;
    }
  }

  // Advanced calculation
  switch (asset.category) {
    case 'cash':
    case 'other':
      return asset.value;
    
    case 'gold':
    case 'silver':
      // Ref: Hanafi Fiqh allows exemption for personal use items if chosen.
      if (settings.fiqhSchool === 'Hanafi' && settings.exemptPersonalGold && asset.meta?.isPersonalUse) {
        return 0;
      }
      return asset.value;

    case 'stocks':
      // Ref: AAOIFI Shari'ah Standard No. 21 - Financial Papers.
      if (settings.fiqhSchool === 'Hanafi') {
        // Hanafi view: Zakat is on the full market value for trading assets.
        return asset.value;
      }
      // Others: Differentiate between stocks for long-term investment vs. trading.
      // Modern scholars (e.g., Shafi'i, Hanbali interpretation) allow calculating on liquid assets.
      if (settings.stockZakatMethod === 'liquidAssets') {
        return asset.value * LIQUID_ASSETS_RATIO;
      }
      return asset.value;
    
    case 'crypto':
        // Crypto follows similar rules to stocks depending on intent (trading vs investment).
        // For simplicity, we apply the same rule as stocks.
        if (settings.fiqhSchool !== 'Hanafi' && settings.stockZakatMethod === 'liquidAssets') {
            return asset.value * LIQUID_ASSETS_RATIO;
        }
        return asset.value;

    case 'retirement':
      // Ref: Fiqh Council of North America resolutions on Zakat on 401k.
      if (asset.meta?.retirementStatus === 'pre-retirement') {
        const penalty = asset.meta?.penaltyPercentage || 0;
        const accessibleAmount = asset.value * (1 - (penalty / 100));
        return accessibleAmount;
      }
      // Post-retirement, funds are fully accessible.
      return asset.value;

    default:
      return 0;
  }
}

/**
 * Provides a description of the Zakat rule applied to an asset.
 */
export function getAppliedRuleDescription(asset: Asset, settings: Settings): string | null {
    if (!settings.useAdvancedRules) {
        return 'Standard Rule: 100% of asset value is considered zakatable.';
    }

    switch (asset.category) {
        case 'gold':
        case 'silver':
            if (settings.fiqhSchool === 'Hanafi' && settings.exemptPersonalGold && asset.meta?.isPersonalUse) {
                return 'Hanafi School: Personal use gold/silver is exempt from Zakat.';
            }
            return 'Full market value is zakatable.';

        case 'stocks':
        case 'crypto':
            if (settings.fiqhSchool === 'Hanafi') {
                return 'Hanafi School: Full market value is used for trading assets.';
            }
            if (settings.stockZakatMethod === 'liquidAssets') {
                return `Modern Ijtihad: Zakat calculated on estimated 25% of liquid assets.`;
            }
            return 'Full market value is zakatable (assumed for trading/growth).';
        
        case 'retirement':
            if (asset.meta?.retirementStatus === 'pre-retirement') {
                const penalty = asset.meta?.penaltyPercentage || 0;
                return `Pre-retirement: Value after ${penalty}% early withdrawal penalty is zakatable.`;
            }
            return 'Post-retirement: Full accessible value is zakatable.';
        
        default:
            return 'Standard Rule: 100% of asset value is considered zakatable.';
    }
}


/**
 * Calculates the total value of all zakatable assets.
 */
export function calculateTotalZakatableAssets(assets: Asset[], settings: Settings): number {
  return assets.reduce((total, asset) => {
    return total + getZakatableValue(asset, settings);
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
