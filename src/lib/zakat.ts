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
  const marketValue = asset.value; // The market value is now calculated and stored in the form.

  // For non-compliant assets, zakatable value is 0.
  if (!asset.isCompliant) {
    return 0;
  }

  // Simple calculation if advanced rules are off
  if (!settings.useAdvancedRules) {
    return marketValue;
  }

  // Advanced calculation
  switch (asset.category) {
    case 'cash':
    case 'other':
      return marketValue;
    
    case 'gold':
    case 'silver':
      // Ref: Hanafi Fiqh allows exemption for personal use items if chosen.
      if (settings.fiqhSchool === 'Hanafi' && settings.exemptPersonalGold && asset.meta?.isPersonalUse) {
        return 0;
      }
      return marketValue;

    case 'stocks':
    case 'crypto':
      // Ref: AAOIFI Shari'ah Standard No. 21 - Financial Papers.
      if (settings.fiqhSchool === 'Hanafi') {
        // Hanafi view: Zakat is on the full market value for trading assets.
        return marketValue;
      }
      // Others: Differentiate between stocks for long-term investment vs. trading.
      // Modern scholars (e.g., Shafi'i, Hanbali interpretation) allow calculating on liquid assets.
      if (settings.stockZakatMethod === 'liquidAssets') {
        return marketValue * LIQUID_ASSETS_RATIO;
      }
      return marketValue;
    
    case 'sukuk':
        // Ref: AAOIFI Shari'ah Standard No. 35 - Zakah
        if (asset.meta?.holdingType === 'trade') {
            return asset.meta?.marketValue || marketValue;
        }
        if (settings.stockZakatMethod === 'liquidAssets') {
            return (asset.meta?.marketValue || marketValue) * LIQUID_ASSETS_RATIO;
        }
        return asset.meta?.marketValue || marketValue;

    case 'retirement':
      // Ref: Fiqh Council of North America resolutions on Zakat on 401k.
      if (asset.meta?.retirementStatus === 'post-retirement') {
        return asset.meta?.vestedAmount ?? marketValue;
      }
      // Pre-retirement
      const principal = asset.meta?.vestedAmount ?? marketValue;
      const penalty = asset.meta?.penaltyPercentage ?? 0;
      return principal * (1 - (penalty / 100));

    default:
      return 0;
  }
}

/**
 * Provides a description of the Zakat rule applied to an asset.
 */
export function getAppliedRuleDescription(asset: Asset, settings: Settings): string | null {
    if (!asset.isCompliant) return 'Non-Sharia-compliant assets are not zakatable. Gains should be purified via charity.';
    
    if (!settings.useAdvancedRules) {
        return 'Standard Rule: 100% of asset market value is considered zakatable.';
    }

    switch (asset.category) {
        case 'gold':
        case 'silver':
            if (settings.fiqhSchool === 'Hanafi' && settings.exemptPersonalGold && asset.meta?.isPersonalUse) {
                return 'Hanafi School Rule: Personal use gold/silver is exempt from Zakat.';
            }
            return 'Full market value is zakatable.';

        case 'stocks':
        case 'crypto':
            if (settings.fiqhSchool === 'Hanafi') {
                return 'Hanafi School Rule: Full market value is used for trading assets.';
            }
            if (settings.stockZakatMethod === 'liquidAssets') {
                return `Non-Hanafi Rule (25% Method): Zakat is calculated on an estimated 25% of the portfolio's value, representing underlying liquid assets.`;
            }
            return 'Non-Hanafi Rule (Full Value Method): Full market value is zakatable, assuming assets are held for growth/trading.';
        
        case 'sukuk':
            if (asset.meta?.holdingType === 'trade') {
                return 'Held for Trading: Zakat is due on the full current market value.';
            }
            if (asset.meta?.holdingType === 'investment') {
                return 'Held for Investment: Zakat is complex. A simplified method, similar to investment stocks, is applied here. Consult a scholar.';
            }
            return 'Full market value is considered zakatable.';

        case 'retirement':
            if (asset.meta?.retirementStatus === 'pre-retirement') {
                const penalty = asset.meta?.penaltyPercentage ?? 0;
                const vested = asset.meta?.vestedAmount ? 'vested' : 'total';
                return `Pre-Retirement Rule (FCNA): Zakat is due on the accessible portion of your ${vested} balance after deducting a ${penalty}% early withdrawal penalty.`;
            }
            return 'Post-Retirement Rule: You have full access to these funds, so Zakat is due on the entire vested balance.';
        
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
