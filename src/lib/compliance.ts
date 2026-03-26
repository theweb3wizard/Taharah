import type { AssetCategory } from './types';

export type ComplianceSeverity = 'warning' | 'error';

export type ComplianceInfo = {
  short: string;
  long: string;
  severity: ComplianceSeverity;
} | null;

const complianceDB: Partial<Record<AssetCategory, Omit<ComplianceInfo, 'severity' | 'short'> & { short_warning: string, short_error: string }>> = {
    stocks: {
        short_warning: 'Ensure stocks are in Sharia-compliant companies.',
        short_error: 'Non-compliant stocks have been indicated.',
        long: 'Guidance: Zakat is due on the underlying halal assets of a business. If a company has mixed activities, scholars advise calculating the proportion of its non-compliant revenue or assets and excluding that portion from your Zakat calculation. Any dividends from impure sources should be given to charity. Consultation with a scholar is recommended.'
    },
    crypto: {
        short_warning: 'Compliance of crypto is debated; assess each token.',
        short_error: 'Potentially non-compliant crypto has been indicated.',
        long: 'Guidance: Assess each cryptocurrency. Tokens representing tangible, halal assets are generally zakatable. Currencies with high volatility, no clear utility, or anonymous features may be non-compliant. If held for trading, they are treated like inventory; if held as a long-term store of value, treatment may vary.'
    },
    retirement: {
        short_warning: 'Zakat on retirement funds depends on accessibility.',
        short_error: 'Note on retirement fund compliance.', // a generic error message as it's more about zakatability
        long: 'Guidance: Zakat on retirement accounts (e.g., 401k, IRA) is complex. Key factors include your level of control, ownership, and the nature of the underlying investments. Some scholars say Zakat is due annually on the accessible, sharia-compliant portion, while others say it is due only upon withdrawal. Professional advice is strongly suggested.'
    }
};

export function getComplianceInfo(
  category: AssetCategory,
  isCompliant: boolean,
): ComplianceInfo {
    const info = complianceDB[category];

    if (!isCompliant) {
        // If marked as not compliant, show an error message
        return {
            short: info?.short_error || 'This asset has been marked as non-compliant.',
            long: info?.long || 'Zakat is not paid on haram wealth. Any gains from such assets should be purified by donating them to charity. Please consult a scholar.',
            severity: 'error',
        }
    }
    
    if (info) {
        // If in a risky category but marked compliant, show a warning
        return {
            short: info.short_warning,
            long: info.long,
            severity: 'warning'
        }
    }

    return null;
}
